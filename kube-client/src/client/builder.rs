use bytes::Bytes;
use http::{Request, Response, header::HeaderMap};
use hyper::{
    body::Incoming,
    rt::{Read, Write},
};
use hyper_timeout::TimeoutConnector;

use hyper_util::{
    client::legacy::connect::{Connection, HttpConnector},
    rt::TokioExecutor,
};

use jiff::Timestamp;
use std::{pin::Pin, time::Duration};
use tower::{BoxError, Layer, Service, ServiceBuilder, ServiceExt as _, retry::RetryLayer, util::BoxService};
use tower_http::{ServiceExt as _, classify::ServerErrorsFailureClass, trace::TraceLayer};
use tracing::Span;

use super::body::Body;
use crate::{
    Client, Config, Error, Result,
    client::{ConfigExt, retry::RetryPolicy},
};

/// HTTP body of a dynamic backing type.
///
/// The suggested implementation type is [`crate::client::Body`].
pub type DynBody = dyn http_body::Body<Data = Bytes, Error = BoxError> + Send + Unpin;

/// Builder for [`Client`] instances with customized [tower](`Service`) middleware.
pub struct ClientBuilder<Svc> {
    service: Svc,
    default_ns: String,
    valid_until: Option<Timestamp>,
}

impl<Svc> ClientBuilder<Svc> {
    /// Construct a [`ClientBuilder`] from scratch with a fully custom [`Service`] stack.
    ///
    /// This method is only intended for advanced use cases, most users will want to use [`ClientBuilder::try_from`] instead,
    /// which provides a default stack as a starting point.
    pub fn new(service: Svc, default_namespace: impl Into<String>) -> Self
    where
        Svc: Service<Request<Body>>,
    {
        Self {
            service,
            default_ns: default_namespace.into(),
            valid_until: None,
        }
    }

    /// Add a [`Layer`] to the current [`Service`] stack.
    pub fn with_layer<L: Layer<Svc>>(self, layer: &L) -> ClientBuilder<L::Service> {
        let Self {
            service: stack,
            default_ns,
            valid_until,
        } = self;
        ClientBuilder {
            service: layer.layer(stack),
            default_ns,
            valid_until,
        }
    }

    /// Sets an expiration timestamp for the client.
    pub fn with_valid_until(self, valid_until: Option<Timestamp>) -> Self {
        ClientBuilder {
            service: self.service,
            default_ns: self.default_ns,
            valid_until,
        }
    }

    /// Build a [`Client`] instance with the current [`Service`] stack.
    pub fn build<B>(self) -> Client
    where
        Svc: Service<Request<Body>, Response = Response<B>> + Send + 'static,
        Svc::Future: Send + 'static,
        Svc::Error: Into<BoxError>,
        B: http_body::Body<Data = bytes::Bytes> + Send + 'static,
        B::Error: Into<BoxError>,
    {
        Client::new(self.service, self.default_ns).with_valid_until(self.valid_until)
    }
}

pub type GenericService = BoxService<Request<Body>, Response<Box<DynBody>>, BoxError>;

/// Builds a `Basic` auth header value from a URI userinfo component.
///
/// `http::Uri` never decodes percent-escapes, so credentials containing
/// characters that had to be percent-encoded in the proxy URL (e.g. `@`,
/// `:`, `%`) are decoded here first — otherwise they'd reach the proxy
/// still escaped, which any proxy that isn't also skipping decoding will
/// reject as wrong credentials.
#[cfg(feature = "http-proxy")]
fn proxy_basic_auth_value(userinfo: &str) -> String {
    use base64::Engine;

    format!(
        "Basic {}",
        base64::engine::general_purpose::STANDARD
            .encode(percent_encoding::percent_decode_str(userinfo).collect::<Vec<u8>>())
    )
}

#[cfg(feature = "http-proxy")]
fn with_proxy_basic_auth<C>(
    proxy_url: &http::Uri,
    mut connector: hyper_util::client::legacy::connect::proxy::Tunnel<C>,
) -> hyper_util::client::legacy::connect::proxy::Tunnel<C> {
    if let Some(authority) = proxy_url.authority()
        && let Some((userinfo, _)) = authority.as_str().split_once('@')
    {
        use http::HeaderValue;

        if let Ok(header) = HeaderValue::from_str(&proxy_basic_auth_value(userinfo)) {
            connector = connector.with_auth(header);
        }
    }

    connector
}

#[cfg(all(test, feature = "http-proxy"))]
mod proxy_auth_tests {
    use super::proxy_basic_auth_value;
    use base64::Engine;

    fn basic_auth(plain: &str) -> String {
        format!(
            "Basic {}",
            base64::engine::general_purpose::STANDARD.encode(plain)
        )
    }

    #[test]
    fn decodes_percent_escapes_before_basic_auth_encoding() {
        // password containing '@' and ':' had to be percent-encoded in the proxy URL
        assert_eq!(
            proxy_basic_auth_value("user:pa%40ss%3Aword"),
            basic_auth("user:pa@ss:word")
        );
    }

    #[test]
    fn leaves_plain_userinfo_unchanged() {
        assert_eq!(proxy_basic_auth_value("user:pass"), basic_auth("user:pass"));
    }

    #[test]
    fn passes_through_invalid_escape_with_sign_prefix() {
        // a leading '+' after '%' is not a valid percent-escape and must not be
        // treated as one (a naive hex parser like `u8::from_str_radix` would
        // otherwise accept "+A" as 0x0A instead of passing "%+A" through)
        assert_eq!(proxy_basic_auth_value("user:pass%+A"), basic_auth("user:pass%+A"));
    }
}

impl TryFrom<Config> for ClientBuilder<GenericService> {
    type Error = Error;

    /// Builds a default [`ClientBuilder`] stack from a given configuration.
    ///
    /// By default, the client builder builds an HTTP client that relies on a
    /// [`TokioExecutor`] to spawn background tasks. To install an executor
    /// that propagates [`tracing`] spans, use
    /// `<ClientBuilder<Svc> as TryFrom<(Config, E)>>::try_from()`.
    ///
    /// # Examples
    ///
    /// ```no_run
    /// use kube_client::{client::ClientBuilder, config::Config};
    ///
    /// #[tokio::main]
    /// async fn main() {
    ///     let config = Config::infer().await.unwrap();
    ///     let builder = ClientBuilder::try_from(config).unwrap();
    ///     let client = builder.build();
    /// }
    /// ```
    fn try_from(config: Config) -> Result<Self> {
        let executor = TokioExecutor::new();
        Self::try_from((config, executor))
    }
}

impl<E> TryFrom<(Config, E)> for ClientBuilder<GenericService>
where
    E: hyper::rt::Executor<Pin<Box<dyn Future<Output = ()> + Send>>> + Send + Sync + Clone + 'static,
{
    type Error = Error;

    /// Builds a default [`ClientBuilder`] stack from a given configuration.
    ///
    /// # Examples
    ///
    /// Install a tracing executor that propagates [`tracing`] spans to
    /// spawned tasks.
    ///
    /// ```no_run
    /// # #[cfg(feature = "hyper-util-tracing")]
    /// # {
    /// use hyper_util::rt::{CurrentSpanExecutor, TokioExecutor};
    /// use kube_client::{client::ClientBuilder, config::Config};
    ///
    /// #[tokio::main]
    /// async fn main() {
    ///     let config = Config::infer().await.unwrap();
    ///     let executor = CurrentSpanExecutor::new(TokioExecutor::new());
    ///     let builder = ClientBuilder::try_from((config, executor)).unwrap();
    ///     let client = builder.build();
    /// }
    /// # }
    /// ```
    fn try_from((config, executor): (Config, E)) -> Result<Self> {
        let mut connector = HttpConnector::new();
        connector.enforce_http(false);

        #[cfg(all(feature = "aws-lc-rs", feature = "rustls-tls"))]
        {
            if rustls::crypto::CryptoProvider::get_default().is_none() {
                // the only error here is if it's been initialized in between: we can ignore it
                // since our semantic is only to set the default value if it does not exist.
                let _ = rustls::crypto::aws_lc_rs::default_provider().install_default();
            }
        }

        match config.proxy_url.as_ref() {
            // SocksV5 sends hostnames to the proxy by default, so socks5 already resolves DNS
            // remotely like socks5h. Go's net/http treats the two schemes the same way.
            Some(proxy_url) if matches!(proxy_url.scheme_str(), Some("socks5" | "socks5h")) => {
                #[cfg(feature = "socks5")]
                {
                    let connector = hyper_util::client::legacy::connect::proxy::SocksV5::new(
                        proxy_url.clone(),
                        connector,
                    );
                    make_generic_builder(executor, connector, config)
                }

                #[cfg(not(feature = "socks5"))]
                Err(Error::ProxyProtocolDisabled {
                    proxy_url: Box::new(proxy_url.clone()),
                    protocol_feature: "kube/socks5",
                })
            }

            Some(proxy_url) if proxy_url.scheme_str() == Some("http") => {
                #[cfg(feature = "http-proxy")]
                {
                    let connector =
                        hyper_util::client::legacy::connect::proxy::Tunnel::new(proxy_url.clone(), connector);
                    let connector = with_proxy_basic_auth(proxy_url, connector);

                    make_generic_builder(executor, connector, config)
                }

                #[cfg(not(feature = "http-proxy"))]
                Err(Error::ProxyProtocolDisabled {
                    proxy_url: Box::new(proxy_url.clone()),
                    protocol_feature: "kube/http-proxy",
                })
            }

            Some(proxy_url) if proxy_url.scheme_str() == Some("https") => {
                #[cfg(all(feature = "http-proxy", any(feature = "rustls-tls", feature = "openssl-tls")))]
                {
                    #[cfg(feature = "rustls-tls")]
                    let proxy_connector = config.rustls_https_connector_with_connector(connector)?;
                    #[cfg(all(not(feature = "rustls-tls"), feature = "openssl-tls"))]
                    let proxy_connector = config.openssl_https_connector_with_connector(connector)?;

                    let connector = hyper_util::client::legacy::connect::proxy::Tunnel::new(
                        proxy_url.clone(),
                        proxy_connector,
                    );
                    let connector = with_proxy_basic_auth(proxy_url, connector);

                    make_generic_builder(executor, connector, config)
                }

                #[cfg(all(
                    feature = "http-proxy",
                    not(any(feature = "rustls-tls", feature = "openssl-tls"))
                ))]
                return Err(Error::TlsRequired);

                #[cfg(not(feature = "http-proxy"))]
                Err(Error::ProxyProtocolDisabled {
                    proxy_url: Box::new(proxy_url.clone()),
                    protocol_feature: "kube/http-proxy",
                })
            }

            Some(proxy_url) => Err(Error::ProxyProtocolUnsupported {
                proxy_url: Box::new(proxy_url.clone()),
            }),

            None => make_generic_builder(executor, connector, config),
        }
    }
}

/// Helper function for implementation of [`TryFrom<Config>`] for [`ClientBuilder`].
/// Ignores [`Config::proxy_url`], which at this point is already handled.
fn make_generic_builder<E, H>(
    executor: E,
    connector: H,
    config: Config,
) -> Result<ClientBuilder<GenericService>, Error>
where
    H: 'static + Clone + Send + Sync + Service<http::Uri>,
    H::Response: 'static + Connection + Read + Write + Send + Unpin,
    H::Future: 'static + Send,
    H::Error: 'static + Send + Sync + std::error::Error,
    E: hyper::rt::Executor<Pin<Box<dyn Future<Output = ()> + Send>>> + Send + Sync + Clone + 'static,
{
    let default_ns = config.default_namespace.clone();
    let auth_layer = config.auth_layer()?;

    let client: hyper_util::client::legacy::Client<_, Body> = {
        // Current TLS feature precedence when more than one are set:
        // 1. rustls-tls
        // 2. openssl-tls
        // Create a custom client to use something else.
        // If TLS features are not enabled, http connector will be used.
        #[cfg(feature = "rustls-tls")]
        let connector = config.rustls_https_connector_with_connector(connector)?;
        #[cfg(all(not(feature = "rustls-tls"), feature = "openssl-tls"))]
        let connector = config.openssl_https_connector_with_connector(connector)?;
        #[cfg(all(not(feature = "rustls-tls"), not(feature = "openssl-tls")))]
        if config.cluster_url.scheme() == Some(&http::uri::Scheme::HTTPS) {
            // no tls stack situation only works with http scheme
            return Err(Error::TlsRequired);
        }

        let mut connector = TimeoutConnector::new(connector);

        // Set the timeouts for the client
        connector.set_connect_timeout(config.connect_timeout);
        connector.set_read_timeout(config.read_timeout);
        connector.set_write_timeout(config.write_timeout);
        connector.set_reset_reader_on_write(config.reset_reader_on_write);

        hyper_util::client::legacy::Builder::new(executor)
            .pool_timer(hyper_util::rt::TokioTimer::new())
            .build(connector)
    };

    let stack = ServiceBuilder::new().layer(config.base_uri_layer()).into_inner();
    #[cfg(feature = "gzip")]
    let stack = ServiceBuilder::new()
        .layer(stack)
        .layer(
            tower_http::decompression::DecompressionLayer::new()
                .no_br()
                .no_deflate()
                .no_zstd()
                .gzip(!config.disable_compression),
        )
        .into_inner();

    let service = ServiceBuilder::new()
        .layer(stack)
        .option_layer(
            config
                .default_retry
                .then_some(RetryLayer::new(RetryPolicy::server_retry())),
        )
        .option_layer(auth_layer)
        .layer(config.extra_headers_layer()?)
        .layer(
            // Attribute names follow [Semantic Conventions].
            // [Semantic Conventions]: https://github.com/open-telemetry/opentelemetry-specification/blob/main/specification/trace/semantic_conventions/http.md
            TraceLayer::new_for_http()
                .make_span_with(|req: &Request<Body>| {
                    tracing::debug_span!(
                        "HTTP",
                         http.method = %req.method(),
                         http.url = %req.uri(),
                         http.status_code = tracing::field::Empty,
                         otel.name = req.extensions().get::<&'static str>().unwrap_or(&"HTTP"),
                         otel.kind = "client",
                         otel.status_code = tracing::field::Empty,
                    )
                })
                .on_request(|_req: &Request<Body>, _span: &Span| {
                    tracing::debug!("requesting");
                })
                .on_response(|res: &Response<Incoming>, _latency: Duration, span: &Span| {
                    let status = res.status();
                    span.record("http.status_code", status.as_u16());
                    if status.is_client_error() || status.is_server_error() {
                        span.record("otel.status_code", "ERROR");
                    }
                })
                // Explicitly disable `on_body_chunk`. The default does nothing.
                .on_body_chunk(())
                .on_eos(|_: Option<&HeaderMap>, _duration: Duration, _span: &Span| {
                    tracing::debug!("stream closed");
                })
                .on_failure(|ec: ServerErrorsFailureClass, _latency: Duration, span: &Span| {
                    // Called when
                    // - Calling the inner service errored
                    // - Polling `Body` errored
                    // - the response was classified as failure (5xx)
                    // - End of stream was classified as failure
                    span.record("otel.status_code", "ERROR");
                    match ec {
                        ServerErrorsFailureClass::StatusCode(status) => {
                            span.record("http.status_code", status.as_u16());
                            tracing::error!("failed with status {}", status)
                        }
                        ServerErrorsFailureClass::Error(err) => {
                            tracing::error!("failed with error {}", err)
                        }
                    }
                }),
        )
        .map_err(BoxError::from)
        .service(client);

    let (_, expiration) = config.exec_identity_pem();

    let client = ClientBuilder::new(
        service
            .map_response_body(|body| {
                Box::new(http_body_util::BodyExt::map_err(body, BoxError::from)) as Box<DynBody>
            })
            .boxed(),
        default_ns,
    )
    .with_valid_until(expiration);

    Ok(client)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn socks5h_proxy_is_handled_like_socks5() {
        let mut config = Config::new("http://kube.invalid".parse().unwrap());
        for scheme in ["socks5", "socks5h"] {
            config.proxy_url = Some(format!("{scheme}://127.0.0.1:1080").parse().unwrap());
            let result = ClientBuilder::try_from(config.clone());
            #[cfg(feature = "socks5")]
            assert!(result.is_ok(), "{scheme}: {:?}", result.err());
            #[cfg(not(feature = "socks5"))]
            assert!(
                matches!(
                    result,
                    Err(Error::ProxyProtocolDisabled {
                        protocol_feature: "kube/socks5",
                        ..
                    })
                ),
                "{scheme}"
            );
        }
    }

    #[cfg(all(feature = "gzip", feature = "rustls-tls"))]
    #[tokio::test]
    async fn test_no_accept_encoding_header_sent_when_compression_disabled()
    -> Result<(), Box<dyn std::error::Error>> {
        use http::Uri;
        use std::net::SocketAddr;
        use tokio::net::{TcpListener, TcpStream};

        // make_generic_builder skips the provider install in TryFrom<Config>
        #[cfg(feature = "aws-lc-rs")]
        let _ = rustls::crypto::aws_lc_rs::default_provider().install_default();

        // setup a server that echoes back any encoding header value
        let addr: SocketAddr = ([127, 0, 0, 1], 0).into();
        let listener = TcpListener::bind(addr).await?;
        let local_addr = listener.local_addr()?;
        let uri: Uri = format!("http://{}", local_addr).parse()?;

        tokio::spawn(async move {
            use http_body_util::Full;
            use hyper::{server::conn::http1, service::service_fn};
            use hyper_util::rt::{TokioIo, TokioTimer};
            use std::convert::Infallible;

            loop {
                let (tcp, _) = listener.accept().await.unwrap();
                let io: TokioIo<TcpStream> = TokioIo::new(tcp);

                tokio::spawn(async move {
                    http1::Builder::new()
                        .timer(TokioTimer::new())
                        .serve_connection(
                            io,
                            service_fn(|req| async move {
                                let response = req
                                    .headers()
                                    .get(http::header::ACCEPT_ENCODING)
                                    .map(|b| Bytes::copy_from_slice(b.as_bytes()))
                                    .unwrap_or_default();
                                Ok::<_, Infallible>(Response::new(Full::new(response)))
                            }),
                        )
                        .await
                        .unwrap();
                });
            }
        });

        // confirm gzip echoed back with default config
        let config = Config { ..Config::new(uri) };
        let client =
            make_generic_builder(TokioExecutor::new(), HttpConnector::new(), config.clone())?.build();
        let response = client.request_text(http::Request::default()).await?;
        assert_eq!(&response, "gzip");

        // now disable and check empty string echoed back
        let config = Config {
            disable_compression: true,
            ..config
        };
        let client = make_generic_builder(TokioExecutor::new(), HttpConnector::new(), config)?.build();
        let response = client.request_text(http::Request::default()).await?;
        assert_eq!(&response, "");

        Ok(())
    }
}
