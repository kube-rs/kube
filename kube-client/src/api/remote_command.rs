use std::time::Duration;

use bytes::Bytes;
use k8s_openapi::apimachinery::pkg::apis::meta::v1::Status;

use futures::{
    FutureExt, SinkExt, StreamExt,
    channel::{mpsc, oneshot},
};
use serde::{Deserialize, Serialize};
use thiserror::Error;
use tokio::{
    io::{AsyncWriteExt, ReadHalf, SimplexStream, WriteHalf},
    select, time,
};
use tokio_tungstenite::tungstenite as ws;

use crate::client::Connection;

use super::AttachParams;

type StatusReceiver = oneshot::Receiver<Status>;
type StatusSender = oneshot::Sender<Status>;

type TerminalSizeReceiver = mpsc::Receiver<TerminalSize>;
type TerminalSizeSender = mpsc::Sender<TerminalSize>;

/// TerminalSize define the size of a terminal
// also gated here (not just the module) so rustdoc shows the ws requirement on `kube` re-exports
#[cfg(feature = "ws")]
#[derive(Debug, Serialize, Deserialize)]
#[cfg_attr(docsrs, doc(cfg(feature = "ws")))]
#[serde(rename_all = "PascalCase")]
pub struct TerminalSize {
    /// width of the terminal
    pub width: u16,
    /// height of the terminal
    pub height: u16,
}

/// Errors from attaching to a pod.
#[derive(Debug, Error)]
pub enum Error {
    /// Failed to read from stdin
    #[error("failed to read from stdin: {0}")]
    ReadStdin(#[source] std::io::Error),

    /// Failed to send stdin data to the pod
    #[error("failed to send a stdin data: {0}")]
    SendStdin(#[source] ws::Error),

    /// Failed to write to stdout
    #[error("failed to write to stdout: {0}")]
    WriteStdout(#[source] std::io::Error),

    /// Failed to write to stderr
    #[error("failed to write to stderr: {0}")]
    WriteStderr(#[source] std::io::Error),

    /// Failed to receive a WebSocket message from the server.
    #[error("failed to receive a WebSocket message: {0}")]
    ReceiveWebSocketMessage(#[source] ws::Error),

    // Failed to complete the background task
    #[error("failed to complete the background task: {0}")]
    Spawn(#[source] tokio::task::JoinError),

    /// Failed to send close message.
    #[error("failed to send a WebSocket close message: {0}")]
    SendClose(#[source] ws::Error),

    /// Failed to send ping message.
    #[error("failed to send a WebSocket ping message: {0}")]
    SendPing(#[source] ws::Error),

    /// Failed to deserialize status object
    #[error("failed to deserialize status object: {0}")]
    DeserializeStatus(#[source] serde_json::Error),

    /// Failed to send status object
    #[error("failed to send status object")]
    SendStatus,

    /// Fail to serialize Terminalsize object
    #[error("failed to serialize TerminalSize object: {0}")]
    SerializeTerminalSize(#[source] serde_json::Error),

    /// Fail to send terminal size message
    #[error("failed to send terminal size message: {0}")]
    SendTerminalSize(#[source] ws::Error),

    /// Failed to set terminal size, tty need to be true to resize the terminal
    #[error("failed to set terminal size, tty need to be true to resize the terminal")]
    TtyNeedToBeTrue,
}

const MAX_BUF_SIZE: usize = 1024;

/// Represents an attached process in a container for [`attach`] and [`exec`].
///
/// Provides access to `stdin`, `stdout`, and `stderr` if attached.
///
/// Use [`AttachedProcess::join`] to wait for the process to terminate.
///
/// [`attach`]: crate::Api::attach
/// [`exec`]: crate::Api::exec
// also gated here (not just the module) so rustdoc shows the ws requirement on `kube` re-exports
#[cfg(feature = "ws")]
#[cfg_attr(docsrs, doc(cfg(feature = "ws")))]
pub struct AttachedProcess {
    has_stdin: bool,
    has_stdout: bool,
    has_stderr: bool,
    stdin_writer: Option<WriteHalf<SimplexStream>>,
    stdout_reader: Option<ReadHalf<SimplexStream>>,
    stderr_reader: Option<ReadHalf<SimplexStream>>,
    status_rx: Option<StatusReceiver>,
    terminal_resize_tx: Option<TerminalSizeSender>,
    task: Option<tokio::task::JoinHandle<Result<(), Error>>>,
}

impl Drop for AttachedProcess {
    fn drop(&mut self) {
        if let Some(task) = &self.task {
            task.abort();
        }
    }
}

impl AttachedProcess {
    pub(crate) fn new(connection: Connection, ap: &AttachParams) -> Self {
        // To simplify the implementation, always create a pipe for stdin.
        // The caller does not have access to it unless they had requested.
        let (stdin_reader, stdin_writer) = tokio::io::simplex(ap.max_stdin_buf_size.unwrap_or(MAX_BUF_SIZE));
        let (stdout_reader, stdout_writer) = if ap.stdout {
            let (w, r) = tokio::io::simplex(ap.max_stdout_buf_size.unwrap_or(MAX_BUF_SIZE));
            (Some(w), Some(r))
        } else {
            (None, None)
        };
        let (stderr_reader, stderr_writer) = if ap.stderr {
            let (w, r) = tokio::io::simplex(ap.max_stderr_buf_size.unwrap_or(MAX_BUF_SIZE));
            (Some(w), Some(r))
        } else {
            (None, None)
        };
        let (status_tx, status_rx) = oneshot::channel();
        let (terminal_resize_tx, terminal_resize_rx) = if ap.tty {
            let (w, r) = mpsc::channel(10);
            (Some(w), Some(r))
        } else {
            (None, None)
        };

        let task = tokio::spawn(start_message_loop(
            connection,
            stdin_reader,
            OutputPipes {
                stdout: stdout_writer,
                stderr: stderr_writer,
            },
            status_tx,
            terminal_resize_rx,
        ));

        AttachedProcess {
            has_stdin: ap.stdin,
            has_stdout: ap.stdout,
            has_stderr: ap.stderr,
            task: Some(task),
            stdin_writer: Some(stdin_writer),
            stdout_reader,
            stderr_reader,
            terminal_resize_tx,
            status_rx: Some(status_rx),
        }
    }

    /// Async writer to stdin.
    /// ```no_run
    /// # use kube_client::api::AttachedProcess;
    /// # use tokio::io::{AsyncReadExt, AsyncWriteExt};
    /// # async fn wrapper() -> Result<(), Box<dyn std::error::Error>> {
    /// # let attached: AttachedProcess = todo!();
    /// let mut stdin_writer = attached.stdin().unwrap();
    /// stdin_writer.write(b"foo\n").await?;
    /// # Ok(())
    /// # }
    /// ```
    /// Only available if [`AttachParams`](super::AttachParams) had `stdin`.
    ///
    /// Dropping the writer does not close stdin. Call
    /// [`shutdown`](tokio::io::AsyncWriteExt::shutdown) on it to signal EOF to the process.
    /// With `v5.channel.k8s.io` this closes the stdin stream; older protocols close the whole
    /// connection, so output that has not arrived yet can be lost.
    ///
    /// The writer does not notice when the process ends: writes succeed until the pipe buffer
    /// (`max_stdin_buf_size`, 1024 bytes by default) is full, and then wait forever. A caller
    /// that keeps writing should also watch for the end of stdout or for the status, and stop
    /// writing then.
    pub fn stdin(&mut self) -> Option<WriteHalf<SimplexStream>> {
        if !self.has_stdin {
            return None;
        }
        self.stdin_writer.take()
    }

    /// Async reader for stdout outputs.
    /// ```no_run
    /// # use kube_client::api::AttachedProcess;
    /// # use tokio::io::{AsyncReadExt, AsyncWriteExt};
    /// # async fn wrapper() -> Result<(), Box<dyn std::error::Error>> {
    /// # let attached: AttachedProcess = todo!();
    /// let mut stdout_reader = attached.stdout().unwrap();
    /// let mut buf = [0u8; 4];
    /// stdout_reader.read_exact(&mut buf).await?;
    /// # Ok(())
    /// # }
    /// ```
    /// Only available if [`AttachParams`](super::AttachParams) had `stdout`.
    pub fn stdout(&mut self) -> Option<ReadHalf<SimplexStream>> {
        if !self.has_stdout {
            return None;
        }
        self.stdout_reader.take()
    }

    /// Async reader for stderr outputs.
    /// ```no_run
    /// # use kube_client::api::AttachedProcess;
    /// # use tokio::io::{AsyncReadExt, AsyncWriteExt};
    /// # async fn wrapper() -> Result<(), Box<dyn std::error::Error>> {
    /// # let attached: AttachedProcess = todo!();
    /// let mut stderr_reader = attached.stderr().unwrap();
    /// let mut buf = [0u8; 4];
    /// stderr_reader.read_exact(&mut buf).await?;
    /// # Ok(())
    /// # }
    /// ```
    /// Only available if [`AttachParams`](super::AttachParams) had `stderr`.
    pub fn stderr(&mut self) -> Option<ReadHalf<SimplexStream>> {
        if !self.has_stderr {
            return None;
        }
        self.stderr_reader.take()
    }

    /// Abort the background task, causing remote command to fail.
    #[inline]
    pub fn abort(&self) {
        if let Some(task) = &self.task {
            task.abort();
        }
    }

    /// Waits for the remote command task to complete.
    ///
    /// If stdin was requested but never taken with [`stdin`](Self::stdin), it is closed first.
    ///
    /// Output on stdout or stderr that was never taken with [`stdout`](Self::stdout) or
    /// [`stderr`](Self::stderr) is discarded. A reader that was taken must be read to the end:
    /// dropping it does not unblock the task once the pipe buffer is full
    /// (`max_stdout_buf_size` / `max_stderr_buf_size`, 1024 bytes by default), and `join` then
    /// waits forever.
    ///
    /// Dropping the returned future before it completes (for example on a timeout) aborts the
    /// task.
    pub async fn join(mut self) -> Result<(), Error> {
        // Without a requested stdin there is nothing to close, and on v4 closing it would
        // close the whole connection before the output arrives.
        if self.has_stdin
            && let Some(stdin) = &mut self.stdin_writer
        {
            let _ = stdin.shutdown().await;
        }
        self.terminal_resize_tx = None;
        let stdout = self.stdout_reader.take();
        let stderr = self.stderr_reader.take();
        // The handle stays in self.task, so dropping this future still aborts the task.
        let Some(task) = self.task.as_mut() else {
            return Ok(());
        };
        // Drain the readers that were never taken. Dropping a SimplexStream reader does not
        // unblock a writer waiting on a full pipe, so the task and join() would wait on each
        // other. The drain ends when the task closes the pipes on exit.
        let (res, (), ()) = tokio::join!(task, drain(stdout), drain(stderr));
        self.task = None;
        res.unwrap_or_else(|e| Err(Error::Spawn(e)))
    }

    /// Take a future that resolves with any status object or when the sender is dropped.
    ///
    /// Returns `None` if called more than once.
    pub fn take_status(&mut self) -> Option<impl Future<Output = Option<Status>> + use<>> {
        self.status_rx.take().map(|recv| recv.map(|res| res.ok()))
    }

    /// Async writer to change the terminal size
    /// ```no_run
    /// # use kube_client::api::{AttachedProcess, TerminalSize};
    /// # use tokio::io::{AsyncReadExt, AsyncWriteExt};
    /// # use futures::SinkExt;
    /// # async fn wrapper() -> Result<(), Box<dyn std::error::Error>> {
    /// # let attached: AttachedProcess = todo!();
    /// let mut terminal_size_writer = attached.terminal_size().unwrap();
    /// terminal_size_writer.send(TerminalSize{
    ///     height: 100,
    ///     width: 200,
    /// }).await?;
    /// # Ok(())
    /// # }
    /// ```
    /// Only available if [`AttachParams`](super::AttachParams) had `tty`.
    pub fn terminal_size(&mut self) -> Option<TerminalSizeSender> {
        self.terminal_resize_tx.take()
    }
}

// theses values come from here: https://github.com/kubernetes/kubernetes/blob/master/staging/src/k8s.io/apimachinery/pkg/util/remotecommand/constants.go#L57
const STDIN_CHANNEL: u8 = 0;
const STDOUT_CHANNEL: u8 = 1;
const STDERR_CHANNEL: u8 = 2;
// status channel receives `Status` object on exit.
const STATUS_CHANNEL: u8 = 3;
// resize channel is use to send TerminalSize object to change the size of the terminal
const RESIZE_CHANNEL: u8 = 4;
/// Used to signal that a channel has reached EOF. Only works on V5 of the protocol.
const CLOSE_CHANNEL: u8 = 255;

async fn drain(reader: Option<ReadHalf<SimplexStream>>) {
    if let Some(mut reader) = reader {
        let _ = tokio::io::copy(&mut reader, &mut tokio::io::sink()).await;
    }
}

/// Writers for stdout and stderr that close their pipes when dropped.
///
/// A dropped `SimplexStream` writer does not close the pipe, so a reader would wait for EOF
/// forever. The message loop owns the writers through this guard, so readers see EOF on every
/// exit path: normal end, errors, and abort or drop of the task. The guard is created outside
/// the task, so it also runs when the task is aborted before its first poll.
struct OutputPipes {
    stdout: Option<WriteHalf<SimplexStream>>,
    stderr: Option<WriteHalf<SimplexStream>>,
}

impl Drop for OutputPipes {
    fn drop(&mut self) {
        for writer in [&mut self.stdout, &mut self.stderr].into_iter().flatten() {
            // SimplexStream::poll_shutdown is always ready.
            let _ = writer.shutdown().now_or_never();
        }
    }
}

async fn start_message_loop(
    connection: Connection,
    stdin: ReadHalf<SimplexStream>,
    mut output: OutputPipes,
    status_tx: StatusSender,
    mut terminal_size_rx: Option<TerminalSizeReceiver>,
) -> Result<(), Error> {
    let supports_stream_close = connection.supports_stream_close();
    let stream = connection.into_stream();
    let mut stdin_stream = tokio_util::io::ReaderStream::new(stdin);
    let (mut server_send, raw_server_recv) = stream.split();
    // Work with filtered messages to reduce noise.
    let mut server_recv = raw_server_recv.filter_map(filter_message).boxed();
    let mut have_terminal_size_rx = terminal_size_rx.is_some();

    // True until we reach EOF for stdin.
    let mut stdin_is_open = true;

    let mut ping_interval = time::interval(Duration::from_secs(60));
    ping_interval.set_missed_tick_behavior(time::MissedTickBehavior::Delay);
    ping_interval.reset();

    loop {
        let terminal_size_next = async {
            match terminal_size_rx.as_mut() {
                Some(tmp) => Some(tmp.next().await),
                None => None,
            }
        };

        select! {
            _ = ping_interval.tick() => {
                // send a ping to keep an idle connection alive
                server_send
                    .send(ws::Message::Ping(Bytes::new()))
                    .await
                    .map_err(Error::SendPing)?;
            },

            server_message = server_recv.next() => {
                match server_message {
                    Some(Ok(Message::Stdout(bin))) => {
                        if let Some(stdout) = output.stdout.as_mut() {
                            stdout.write_all(&bin[1..]).await.map_err(Error::WriteStdout)?;
                        }
                    },
                    Some(Ok(Message::Stderr(bin))) => {
                        if let Some(stderr) = output.stderr.as_mut() {
                            stderr.write_all(&bin[1..]).await.map_err(Error::WriteStderr)?;
                        }
                    },
                    Some(Ok(Message::Status(bin))) => {
                        let status = serde_json::from_slice::<Status>(&bin[1..]).map_err(Error::DeserializeStatus)?;
                        // The status is optional for the caller; nobody may be waiting for it.
                        let _ = status_tx.send(status);
                        break
                    },
                    Some(Err(err)) => {
                        return Err(Error::ReceiveWebSocketMessage(err));
                    },
                    None => {
                        // Connection closed properly
                        break
                    },
                }
            },
            stdin_message = stdin_stream.next(), if stdin_is_open => {
                match stdin_message {
                    Some(Ok(bytes)) => {
                        if !bytes.is_empty() {
                            let mut vec = Vec::with_capacity(bytes.len() + 1);
                            vec.push(STDIN_CHANNEL);
                            vec.extend_from_slice(&bytes[..]);
                            server_send
                                .send(ws::Message::binary(vec))
                                .await
                                .map_err(Error::SendStdin)?;
                        }
                    },
                    Some(Err(err)) => {
                        return Err(Error::ReadStdin(err));
                    }
                    None => {
                        // Stdin closed (writer half shut down; dropping it does not close the pipe).
                        // Let the server know we reached the end of stdin.
                        if supports_stream_close {
                            // Signal stdin has reached EOF.
                            // See: https://github.com/kubernetes/kubernetes/blob/master/staging/src/k8s.io/apimachinery/pkg/util/httpstream/wsstream/conn.go#L346
                            let vec = vec![CLOSE_CHANNEL, STDIN_CHANNEL];
                            server_send
                                .send(ws::Message::binary(vec))
                                .await
                                .map_err(Error::SendStdin)?;
                        } else {
                            // Best we can do is trigger the whole websocket to close.
                            // We may miss out on any remaining stdout data that has not
                            // been sent yet.
                            server_send.close().await.map_err(Error::SendClose)?;
                        }

                        // Do not check stdin_stream for data in future loops.
                        stdin_is_open = false;
                    }
                }
            },
            Some(terminal_size_message) = terminal_size_next, if have_terminal_size_rx => {
                match terminal_size_message {
                    Some(new_size) => {
                        let new_size = serde_json::to_vec(&new_size).map_err(Error::SerializeTerminalSize)?;
                        let mut vec = Vec::with_capacity(new_size.len() + 1);
                        vec.push(RESIZE_CHANNEL);
                        vec.extend_from_slice(&new_size[..]);
                        server_send.send(ws::Message::Binary(vec.into())).await.map_err(Error::SendTerminalSize)?;
                    },
                    None => {
                        have_terminal_size_rx = false;
                    }
                }
            },
        }
    }

    // `output` closes the stdout and stderr pipes when dropped here.
    Ok(())
}

/// Channeled messages from the server.
enum Message {
    /// To Stdout channel (1)
    Stdout(Vec<u8>),
    /// To stderr channel (2)
    Stderr(Vec<u8>),
    /// To error/status channel (3)
    Status(Vec<u8>),
}

// Filter to reduce all the possible WebSocket messages into a few we expect to receive.
async fn filter_message(wsm: Result<ws::Message, ws::Error>) -> Option<Result<Message, ws::Error>> {
    match wsm {
        // The protocol only sends binary frames.
        // Message of size 1 (only channel number) is sent on connection.
        Ok(ws::Message::Binary(bin)) if bin.len() > 1 => match bin[0] {
            STDOUT_CHANNEL => Some(Ok(Message::Stdout(bin.into()))),
            STDERR_CHANNEL => Some(Ok(Message::Stderr(bin.into()))),
            STATUS_CHANNEL => Some(Ok(Message::Status(bin.into()))),
            // We don't receive messages to stdin and resize channels.
            _ => None,
        },
        // Ignore any other message types.
        // We can ignore close message because the server never sends anything special.
        // The connection terminates on `None`.
        Ok(_) => None,
        // Fatal errors. `WebSocketStream` turns `ConnectionClosed` and `AlreadyClosed` into `None`.
        // So these are unrecoverables.
        Err(err) => Some(Err(err)),
    }
}

#[cfg(test)]
mod tests {
    use std::time::Duration;

    use futures::{SinkExt, StreamExt};
    use k8s_openapi::api::core::v1::Pod;
    use tokio::{
        io::AsyncReadExt,
        net::{TcpListener, TcpStream},
    };
    use tokio_tungstenite::WebSocketStream;

    use super::{Error, STATUS_CHANNEL, STDOUT_CHANNEL, ws};
    use crate::{Api, Client, Config, api::AttachParams};

    const V4: &str = "v4.channel.k8s.io";
    const V5: &str = "v5.channel.k8s.io";

    /// Serves one exec connection speaking `protocol` with `server`.
    async fn fake_apiserver<F, Fut>(protocol: &'static str, server: F) -> Api<Pod>
    where
        F: FnOnce(WebSocketStream<TcpStream>) -> Fut + Send + 'static,
        Fut: Future<Output = ()> + Send + 'static,
    {
        let listener = TcpListener::bind("127.0.0.1:0").await.unwrap();
        let addr = listener.local_addr().unwrap();
        tokio::spawn(async move {
            let (tcp, _) = listener.accept().await.unwrap();
            // the error type is fixed by tungstenite's handshake Callback trait
            #[allow(clippy::result_large_err)]
            let callback = |_: &ws::handshake::server::Request, mut res: ws::handshake::server::Response| {
                res.headers_mut().insert(
                    http::header::SEC_WEBSOCKET_PROTOCOL,
                    http::HeaderValue::from_static(protocol),
                );
                Ok(res)
            };
            let ws = tokio_tungstenite::accept_hdr_async(tcp, callback).await.unwrap();
            server(ws).await;
        });
        let config = Config::new(format!("http://{addr}").parse().unwrap());
        Api::namespaced(Client::try_from(config).unwrap(), "default")
    }

    fn frame(channel: u8, data: &[u8]) -> ws::Message {
        ws::Message::binary([&[channel], data].concat())
    }

    fn status_success() -> ws::Message {
        frame(STATUS_CHANNEL, br#"{"metadata":{},"status":"Success"}"#)
    }

    const TIMEOUT: Duration = Duration::from_secs(5);

    // #1978: stdout not taken and more output than the pipe buffer holds.
    #[tokio::test]
    async fn join_with_unread_stdout_does_not_hang() {
        let pods = fake_apiserver(V5, |mut ws| async move {
            ws.send(frame(STDOUT_CHANNEL, &[b'x'; 4096])).await.unwrap();
            ws.send(status_success()).await.unwrap();
            ws.close(None).await.unwrap();
            futures::future::pending::<()>().await;
        })
        .await;
        let attached = pods
            .exec("p", vec!["big"], &AttachParams::default().stderr(false))
            .await
            .unwrap();
        let res = tokio::time::timeout(TIMEOUT, attached.join()).await;
        assert!(matches!(res, Ok(Ok(()))), "join returned {res:?}");
    }

    // The Success status arrives after join() started, and nobody waits for it.
    #[rstest::rstest]
    #[case::not_taken(false)]
    #[case::taken_and_dropped(true)]
    #[tokio::test]
    async fn join_with_unwanted_status_is_ok(#[case] take_and_drop_status: bool) {
        let pods = fake_apiserver(V5, |mut ws| async move {
            tokio::time::sleep(Duration::from_millis(200)).await;
            ws.send(status_success()).await.unwrap();
            ws.close(None).await.unwrap();
            futures::future::pending::<()>().await;
        })
        .await;
        let mut attached = pods
            .exec("p", vec!["true"], &AttachParams::default().stderr(false))
            .await
            .unwrap();
        if take_and_drop_status {
            drop(attached.take_status().unwrap());
        }
        let res = tokio::time::timeout(TIMEOUT, attached.join()).await;
        assert!(matches!(res, Ok(Ok(()))), "join returned {res:?}");
    }

    // Pre-existing since #1978: join() closed stdin even when it was not requested, which
    // closes the whole connection on v4 before the output arrives.
    #[tokio::test]
    async fn join_keeps_output_on_v4_without_stdin() {
        let pods = fake_apiserver(V4, |mut ws| async move {
            let output_ready = tokio::time::sleep(Duration::from_millis(200));
            tokio::pin!(output_ready);
            loop {
                tokio::select! {
                    msg = ws.next() => match msg {
                        // like the apiserver, stop when the client closes the connection
                        Some(Ok(ws::Message::Close(_))) | None => {
                            // reading on sends the close reply
                            while ws.next().await.is_some() {}
                            return;
                        }
                        _ => {}
                    },
                    _ = &mut output_ready => break,
                }
            }
            ws.send(frame(STDOUT_CHANNEL, b"slow-out")).await.unwrap();
            ws.send(status_success()).await.unwrap();
            ws.close(None).await.unwrap();
            futures::future::pending::<()>().await;
        })
        .await;
        let mut attached = pods
            .exec("p", vec!["x"], &AttachParams::default().stderr(false))
            .await
            .unwrap();
        let mut stdout = attached.stdout().unwrap();
        let read = tokio::spawn(async move {
            let mut out = vec![];
            stdout.read_to_end(&mut out).await.map(|_| out)
        });
        let res = tokio::time::timeout(TIMEOUT, attached.join()).await;
        assert!(matches!(res, Ok(Ok(()))), "join returned {res:?}");
        let out = tokio::time::timeout(TIMEOUT, read)
            .await
            .unwrap()
            .unwrap()
            .unwrap();
        assert_eq!(out, b"slow-out");
    }

    // Pre-existing since #1978: a cancelled join() detached the task instead of aborting it.
    #[tokio::test]
    async fn cancelled_join_aborts_the_task() {
        let pods = fake_apiserver(V5, |mut ws| async move {
            loop {
                if ws.send(frame(STDOUT_CHANNEL, b"tick")).await.is_err() {
                    return;
                }
                tokio::time::sleep(Duration::from_millis(20)).await;
            }
        })
        .await;
        let mut attached = pods
            .exec("p", vec!["x"], &AttachParams::default().stderr(false))
            .await
            .unwrap();
        let mut stdout = attached.stdout().unwrap();
        let mut buf = [0; 4];
        stdout.read_exact(&mut buf).await.unwrap();
        let res = tokio::time::timeout(Duration::from_millis(100), attached.join()).await;
        assert!(res.is_err(), "join returned {res:?}");
        let mut rest = vec![];
        let read = tokio::time::timeout(TIMEOUT, stdout.read_to_end(&mut rest)).await;
        assert!(matches!(read, Ok(Ok(_))), "read_to_end returned {read:?}");
    }

    #[tokio::test]
    async fn stdout_reaches_eof_when_the_connection_breaks() {
        let pods = fake_apiserver(V5, |mut ws| async move {
            ws.send(frame(STDOUT_CHANNEL, b"partial")).await.unwrap();
            tokio::time::sleep(Duration::from_millis(100)).await;
            // TCP closed without a websocket close handshake
            drop(ws);
        })
        .await;
        let mut attached = pods
            .exec("p", vec!["x"], &AttachParams::default().stderr(false))
            .await
            .unwrap();
        let mut stdout = attached.stdout().unwrap();
        let mut out = vec![];
        let read = tokio::time::timeout(TIMEOUT, stdout.read_to_end(&mut out)).await;
        assert!(matches!(read, Ok(Ok(7))), "read_to_end returned {read:?}");
        assert_eq!(out, b"partial");
        let res = tokio::time::timeout(TIMEOUT, attached.join()).await;
        assert!(
            matches!(res, Ok(Err(Error::ReceiveWebSocketMessage(_)))),
            "join returned {res:?}"
        );
    }

    #[tokio::test]
    async fn stdout_reaches_eof_after_abort() {
        let pods = fake_apiserver(V5, |mut ws| async move {
            ws.send(frame(STDOUT_CHANNEL, b"partial")).await.unwrap();
            futures::future::pending::<()>().await;
        })
        .await;
        let mut attached = pods
            .exec("p", vec!["x"], &AttachParams::default().stderr(false))
            .await
            .unwrap();
        let mut stdout = attached.stdout().unwrap();
        let mut buf = [0; 7];
        stdout.read_exact(&mut buf).await.unwrap();
        attached.abort();
        let mut rest = vec![];
        let read = tokio::time::timeout(TIMEOUT, stdout.read_to_end(&mut rest)).await;
        assert!(matches!(read, Ok(Ok(0))), "read_to_end returned {read:?}");
    }

    // The task is aborted before its first poll, so its body never runs.
    #[tokio::test]
    async fn stdout_reaches_eof_when_dropped_right_away() {
        let pods = fake_apiserver(V5, |_ws| futures::future::pending()).await;
        let mut attached = pods
            .exec("p", vec!["x"], &AttachParams::default().stderr(false))
            .await
            .unwrap();
        let mut stdout = attached.stdout().unwrap();
        drop(attached);
        let mut out = vec![];
        let read = tokio::time::timeout(TIMEOUT, stdout.read_to_end(&mut out)).await;
        assert!(matches!(read, Ok(Ok(0))), "read_to_end returned {read:?}");
    }
}
