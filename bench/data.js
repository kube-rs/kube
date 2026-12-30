window.BENCHMARK_DATA = {
  "lastUpdate": 1798625506200,
  "repoUrl": "https://github.com/kube-rs/kube",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx93",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "58cf5a6d762d49e101c304ec060ef60bec2769c3",
          "message": "Add memory benchmark CI workflow (#1937)\n\n* feat(memory): add memory benchmark for kube-runtime watcher/reflector\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* feat(memory): enhance memory benchmarks with structured result collection\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* feat(memory): add GitHub Actions workflow for memory benchmarking\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* style(memory): format output for better readability in memory benchmark results\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* feat(memory): add caching for benchmark data and update comparison step\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* feat(ci): trigger memory benchmark workflow on push to main branch\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* feat(ci): limit memory benchmark workflow to specific paths on push and pull request\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* feat(ci): use gh-pages for baseline, add permissions, apply review feedback\n\n- Switch PR comparison from actions/cache to gh-pages branch\n- Add permissions (contents: write, pull-requests: write) for\n  alert comments and gh-pages auto-push\n- Lower alert threshold to 110%\n- Restrict to github.repository == 'kube-rs/kube'\n\nSigned-off-by: doxxx <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nSigned-off-by: doxxx <doxxx93@gmail.com>",
          "timestamp": "2026-02-20T09:42:30+09:00",
          "tree_id": "bf6215ea664faeccebf74c0c63d6612b736fbb94",
          "url": "https://github.com/kube-rs/kube/commit/58cf5a6d762d49e101c304ec060ef60bec2769c3"
        },
        "date": 1771548268859,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "10092581+NickLarsenNZ@users.noreply.github.com",
            "name": "Nick",
            "username": "NickLarsenNZ"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1320643f8ce7f8189e03496ff1329d678d76224c",
          "message": "fix: Produce valid CRDs containing flattened untagged enums (#1942)\n\n* test(kube-derive): Add failing test for a flattened and untagged enum\n\nNote: This comes from #1839, with some modifications (an extra field to the B variant, and change comments to indicate untagged variant descriptions should not leak into fields).\n\nCo-authored-by: Sebastian Bernauer <sebastian.bernauer@stackable.tech>\n\nSigned-off-by: Nick Larsen <nick.larsen@stackable.tech>\n\n* fix(kube-core): Remove lingering type and description fields from variants without fields\n\nSigned-off-by: Nick Larsen <nick.larsen@stackable.tech>\n\n* fix(kube-core/schema): Only push variant descriptions into properties for oneOf\n\nNote: variant descriptions are meaningless for untagged enums - they don't correspond to the fields inside struct variants.\n\nSigned-off-by: Nick Larsen <nick.larsen@stackable.tech>\n\n* chore(kube-core/schema): Adjust comment and move higher\n\nSigned-off-by: Nick Larsen <nick.larsen@stackable.tech>\n\n---------\n\nSigned-off-by: Nick Larsen <nick.larsen@stackable.tech>",
          "timestamp": "2026-02-24T13:51:36Z",
          "tree_id": "9b23e92a22ef2d4d35445d035939d601457892a1",
          "url": "https://github.com/kube-rs/kube/commit/1320643f8ce7f8189e03496ff1329d678d76224c"
        },
        "date": 1771941234322,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "143583906+Immortal-Beyond-Oblivion@users.noreply.github.com",
            "name": "Amar4staz",
            "username": "Immortal-Beyond-Oblivion"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90975fdb5e0832d7d0baed5e5c2408eb6453e7b1",
          "message": "feat(kube-core): add optionalOldSelf to CEL Rule (#1947)\n\n* feat(kube-core): add optionalOldSelf to CEL Rule\n\nSigned-off-by: Immortal-Beyond-Oblivion <yourlimitisyourknowledge@gmail.com>\n\n* address reviewer feedback: fix CEL optional type and doc nits\n\nSigned-off-by: Immortal-Beyond-Oblivion <yourlimitisyourknowledge@gmail.com>\n\n* doc(cel): clarify optionalOldSelf behavior and update tests\n\nSigned-off-by: Immortal-Beyond-Oblivion <yourlimitisyourknowledge@gmail.com>\n\n---------\n\nSigned-off-by: Immortal-Beyond-Oblivion <yourlimitisyourknowledge@gmail.com>",
          "timestamp": "2026-03-02T15:28:01Z",
          "tree_id": "c777409dca6686118214c81ebcca0fb62be27c8e",
          "url": "https://github.com/kube-rs/kube/commit/90975fdb5e0832d7d0baed5e5c2408eb6453e7b1"
        },
        "date": 1772466455434,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gauravgahlot0107@gmail.com",
            "name": "Gaurav Gahlot",
            "username": "gauravgahlot"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc318bc037c8ffd411589254918594e0e62b3dc2",
          "message": "chore: fix a few typos across the repository (#1949)\n\nSigned-off-by: Gaurav Gahlot <gaurav.gahlot@ionos.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-03-02T16:00:00Z",
          "tree_id": "73725eea1daa70cd38731c19ace499edb07a9190",
          "url": "https://github.com/kube-rs/kube/commit/bc318bc037c8ffd411589254918594e0e62b3dc2"
        },
        "date": 1772469088632,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ab9040edbfeffb2584d77fa0edfd02eff8f60d2b",
          "message": "fix(runtime): add doc_cfg and remove stale unstable feature notes (#1958)\n\nchore(runtime): remove outdated references to unstable feature flags\n- Cleaned up documentation across multiple modules to remove mentions\n  of deprecated or unnecessary `unstable` feature flags.\n- Added `doc_cfg` feature guard to ensure consistent documentation behavior.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-03-10T13:52:10Z",
          "tree_id": "32fdadb320c10f4f5c85e026d6d576408d2bf6ec",
          "url": "https://github.com/kube-rs/kube/commit/ab9040edbfeffb2584d77fa0edfd02eff8f60d2b"
        },
        "date": 1773150928261,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@goenning.net",
            "name": "Guilherme Oenning",
            "username": "goenning"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ad27a9691948d90c27e687cec6bf4a499112ef8",
          "message": "Re-add support for auth in Proxy (#1959)\n\nadd proxy auth\n\nSigned-off-by: goenning <me@goenning.net>",
          "timestamp": "2026-03-15T23:19:07Z",
          "tree_id": "0a77072fa68889857f0fc5e5dd524419ae320b1f",
          "url": "https://github.com/kube-rs/kube/commit/9ad27a9691948d90c27e687cec6bf4a499112ef8"
        },
        "date": 1773616864722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "5624864+blakelawson@users.noreply.github.com",
            "name": "Blake Lawson",
            "username": "blakelawson"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7424ee37d2cf77026a9ec2ecedbc909278c31601",
          "message": "fix(kube-client): Avoid blocking tokio worker during exec auth token refresh (#1950)\n\n* fix(kube-client): avoid blocking tokio worker during exec auth token refresh\n\nWhen exec-based auth (e.g. aws eks get-token, gcp cmd-path) refreshes its\ntoken, std::process::Command::output() was called synchronously inside an\nasync future's poll, blocking the tokio worker thread for the duration of\nthe exec command (~500ms-2s).\n\nWrap the Auth::try_from call in RefreshableToken::to_header with\ntokio::task::spawn_blocking so the exec command runs on the blocking\nthreadpool instead. The tokio::sync::Mutex guard is held across the await,\ncorrectly serializing concurrent refreshes. Client-construction callers\nremain sync — this only affects the per-request refresh path.\n\nAlso add \"rt\" to tokio features explicitly (already relied on transitively\nvia tokio::spawn usage elsewhere in the crate).\n\nSigned-off-by: Blake Lawson <blake@anthropic.com>\nSigned-off-by: blake <blake@anthropic.com>\n\n* Add tests for async token refresh.\n\nPreviously, there was no test coverage for this code, so this commit\nalso adds a basic correctness test.\n\nSigned-off-by: blake <blake@anthropic.com>\n\n---------\n\nSigned-off-by: Blake Lawson <blake@anthropic.com>\nSigned-off-by: blake <blake@anthropic.com>",
          "timestamp": "2026-03-15T23:41:39Z",
          "tree_id": "88bf607acbd5cc939bc1c0fd30ae9f0f3022600b",
          "url": "https://github.com/kube-rs/kube/commit/7424ee37d2cf77026a9ec2ecedbc909278c31601"
        },
        "date": 1773618152180,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "committer": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "distinct": true,
          "id": "a3a111c5b07093aad1a2e229827280f6c47fbd27",
          "message": "release 3.1.0",
          "timestamp": "2026-03-17T11:01:47Z",
          "tree_id": "0038b85a41bf58211a5dbf86248ad6fcbd130640",
          "url": "https://github.com/kube-rs/kube/commit/a3a111c5b07093aad1a2e229827280f6c47fbd27"
        },
        "date": 1773745501264,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alexeylapuka@gmail.com",
            "name": "Alex Lapuka",
            "username": "alex-lapuka"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0019e54c981f99f7e0a0775be1d7022016f171ae",
          "message": "feat: add typed kubeconfig fields for client-go parity (#1965)\n\nAdd explicitly typed fields to AuthInfo and ExecConfig that are present\nin the upstream client-go v1 kubeconfig types but were previously\nmissing from kube-rs.\n\nNew typed fields:\n- AuthInfo.impersonate_uid (as-uid)\n- AuthInfo.impersonate_user_extra (as-user-extra)\n- AuthInfo.extensions (extensions)\n- ExecConfig.install_hint (installHint)\n\nThese fields are standard in client-go's\ntools/clientcmd/api/v1/types.go and commonly appear in kubeconfig files\ngenerated by cloud providers (e.g. GKE's installHint for\ngke-gcloud-auth-plugin).\n\nSigned-off-by: Alexey Lapuka <alexey@twingate.com>",
          "timestamp": "2026-03-27T11:48:36Z",
          "tree_id": "1e818fd360578fefb8948499375126ad550a49b6",
          "url": "https://github.com/kube-rs/kube/commit/0019e54c981f99f7e0a0775be1d7022016f171ae"
        },
        "date": 1774612231663,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alexeylapuka@gmail.com",
            "name": "Alex Lapuka",
            "username": "alex-lapuka"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cfa38f21f238e16c7b6b65135c42cf1161d4e510",
          "message": "preserve unknown kubeconfig fields via serde(flatten) (#1964)\n\n* feat: preserve unknown kubeconfig fields via serde(flatten)\n\nAdd `#[serde(flatten)] pub other: BTreeMap<String, serde_json::Value>`\nto all kubeconfig structs (Kubeconfig, Cluster, AuthInfo, ExecConfig,\nContext, Preferences, AuthProviderConfig, and Named* wrappers) so that\nunmodeled fields survive deserialization and can be serialized back\nwithout data loss.\n\nAlso derive Default for ExecConfig, Preferences, and AuthProviderConfig.\n\nUpdate Kubeconfig::merge() to merge extra fields with first-wins-per-key\nsemantics. Add a round-trip test verifying unknown fields are preserved\nacross deserialize/serialize cycles.\n\nSigned-off-by: Alexey Lapuka <alexey@twingate.com>\n\n* Update documentation on all 'other' field catch-alls to suggest that consumers relying on standard client-go fields should submit PRs to add them as typed fields rather than using the generic fallback.\nAlso update the round-trip test to use only non-standard field names to avoid collision when standard fields like installHint are later added as typed fields.\n\nSigned-off-by: Alexey Lapuka <alexey@twingate.com>\n\n---------\n\nSigned-off-by: Alexey Lapuka <alexey@twingate.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-03-27T11:59:22Z",
          "tree_id": "94cc5fe07965b0c4b77ab052ac5cba83fa61231b",
          "url": "https://github.com/kube-rs/kube/commit/cfa38f21f238e16c7b6b65135c42cf1161d4e510"
        },
        "date": 1774612811100,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8cb0d011d63ab106baa01bc6f95dc679cc645bc5",
          "message": "Remove global read_timeout default, add watcher-level idle timeout (#1945)\n\n* fix: remove default read timeout to support long-lived connections\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* test(watcher): add tests for idle timeout behavior with streams\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* fix(watcher): update timeout parameter naming for clarity\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-03-27T17:58:42Z",
          "tree_id": "f2a3e3b48c51f286cb053318dc74849ad3a57aa1",
          "url": "https://github.com/kube-rs/kube/commit/8cb0d011d63ab106baa01bc6f95dc679cc645bc5"
        },
        "date": 1774634372176,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "561a95e1d3e714176293b74cf1d116325f4f456f",
          "message": "Update tokio-tungstenite requirement from 0.28.0 to 0.29.0 (#1963)\n\nUpdates the requirements on [tokio-tungstenite](https://github.com/snapview/tokio-tungstenite) to permit the latest version.\n- [Changelog](https://github.com/snapview/tokio-tungstenite/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/snapview/tokio-tungstenite/compare/v0.28.0...v0.29.0)\n\n---\nupdated-dependencies:\n- dependency-name: tokio-tungstenite\n  dependency-version: 0.29.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-03-27T23:20:24Z",
          "tree_id": "79c113efe572c753229e70f8b559bbbe5204f22a",
          "url": "https://github.com/kube-rs/kube/commit/561a95e1d3e714176293b74cf1d116325f4f456f"
        },
        "date": 1774653678544,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "cristei.g772@gmail.com",
            "name": "gabriela cristei",
            "username": "cristeigabriela"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "796b90d7a5f75d7f104dd2e5cda3eb337efe4ad1",
          "message": "fix: feature-flag CREATE_NO_WINDOW to not break stderr inheritance (#1971)\n\nSigned-off-by: gabriela <gabrielac@metalbear.co>",
          "timestamp": "2026-04-13T16:11:35+01:00",
          "tree_id": "2a9b0810b8458dd7096591a3d4012ae20e64fa97",
          "url": "https://github.com/kube-rs/kube/commit/796b90d7a5f75d7f104dd2e5cda3eb337efe4ad1"
        },
        "date": 1776093210323,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e7060a8713aabaa209cb004f49f1ab4d13ff2226",
          "message": "convert from serde-yaml to serde-saphyr (#1975)\n\n* Use serde-saphyr in kube-client\n\nSigned-off-by: John Vandenberg <jayvdb@gmail.com>\n\n* Update deny.toml\n\nSigned-off-by: John Vandenberg <jayvdb@gmail.com>\n\n* Apply suggestion from @clux\n\nSigned-off-by: Eirik A <sszynrae@gmail.com>\n\n* convert stray examples to saphyr\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* minimal versions\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* deny fix\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* fmt + example test\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* box big saphyr error\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* actually don't need the boxed_from\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* source does not add anything here\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n---------\n\nSigned-off-by: John Vandenberg <jayvdb@gmail.com>\nSigned-off-by: Eirik A <sszynrae@gmail.com>\nSigned-off-by: clux <sszynrae@gmail.com>\nCo-authored-by: John Vandenberg <jayvdb@gmail.com>",
          "timestamp": "2026-05-01T16:42:00+01:00",
          "tree_id": "36dd23f6fa0dffa44a53895d15b15bd58cb03705",
          "url": "https://github.com/kube-rs/kube/commit/e7060a8713aabaa209cb004f49f1ab4d13ff2226"
        },
        "date": 1777650249370,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@goenning.net",
            "name": "Guilherme Oenning",
            "username": "goenning"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21b0f61aa9e72cc24e3a90073a78dfb31abccebd",
          "message": "Remove silent error when client-key/client-certificate is malformed (#1966)\n\n* fix silent err\n\nSigned-off-by: goenning <me@goenning.net>\n\n* remove unused\n\nSigned-off-by: goenning <me@goenning.net>\n\n* fix unit tests\n\nSigned-off-by: goenning <me@goenning.net>\n\n* fix openssl compile error\n\nSigned-off-by: goenning <me@goenning.net>\n\n---------\n\nSigned-off-by: goenning <me@goenning.net>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-05-04T10:20:01+01:00",
          "tree_id": "9194d705dc9ac7c910f0bc857e232a4bb0e2a8bb",
          "url": "https://github.com/kube-rs/kube/commit/21b0f61aa9e72cc24e3a90073a78dfb31abccebd"
        },
        "date": 1777886464171,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mattklein123@gmail.com",
            "name": "Matt Klein",
            "username": "mattklein123"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26a42f2b95d7276ee11e95de0d68a7776748b321",
          "message": "features: making client tracing opt-in (#1972)\n\nDue to https://github.com/tokio-rs/tracing/issues/3521 I would like to\nrequest that this feature be opt-in.\n\nSigned-off-by: Matt Klein <mklein@bitdrift.io>",
          "timestamp": "2026-05-04T10:21:08+01:00",
          "tree_id": "816d808d1cdb7caad6d08f445e385d01a0e82d60",
          "url": "https://github.com/kube-rs/kube/commit/26a42f2b95d7276ee11e95de0d68a7776748b321"
        },
        "date": 1777886519148,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "17420369+chrnorm@users.noreply.github.com",
            "name": "Chris Norman",
            "username": "chrnorm"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "819d08abb6311c5426993adc0290835aa43d47e6",
          "message": "client: reload in-cluster CA bundle on rotation (rustls-tls) (#1962)\n\nfeat(client): reload in-cluster CA bundle on rotation (rustls-tls)\n\nConfig::incluster() reads /var/run/secrets/kubernetes.io/serviceaccount/ca.crt\nonce and bakes the bytes into a RootCertStore. After CA rotation, new TLS\nhandshakes fail until the process restarts.\n\nTokenFile already re-reads the sibling token file in that same projected\nvolume every 60s. This adds the symmetric piece for ca.crt:\n\n- Config.root_cert_file: Option<PathBuf>, set by Config::incluster()\n- ReloadingVerifier: ServerCertVerifier that rebuilds an inner\n  WebPkiServerVerifier on a 60s timer, keeps stale roots on reload failure\n- rustls-tls only; openssl-tls unchanged\n\nConfig is now #[non_exhaustive] so this field addition (and future ones)\ndoesn't break downstream struct literals again.\n\nCloses #1953\n\nSigned-off-by: Chris Norman <chrisnorman@anthropic.com>\nSigned-off-by: Eirik A <sszynrae@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-05-04T19:37:53+01:00",
          "tree_id": "807cc1937055695abcd9e91b6c5282261b70f829",
          "url": "https://github.com/kube-rs/kube/commit/819d08abb6311c5426993adc0290835aa43d47e6"
        },
        "date": 1777919938812,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "969a70e0e0fb1cb51a3527ee10a1ef88a9212fd9",
          "message": "Remove naked unwrap in new ReloadingVerifier (#1976)\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-05-06T15:56:53+01:00",
          "tree_id": "b536c5c5fd899d0eb8d7c675139b1bddcce57981",
          "url": "https://github.com/kube-rs/kube/commit/969a70e0e0fb1cb51a3527ee10a1ef88a9212fd9"
        },
        "date": 1778079589293,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "SebTardif@ncf.ca",
            "name": "Sebastien Tardif",
            "username": "SebTardif"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fdaf064401ffa7294848b95911331701317d4071",
          "message": "Fix AttachedProcess task leak on drop and join() deadlock (#1978)\n\nTwo related issues in AttachedProcess:\n\n1. Dropping without calling join() or abort() detaches the background\n   task, which continues holding the WebSocket connection and sending\n   pings every 60 seconds indefinitely. Add a Drop impl that aborts\n   the task, matching the CancelableJoinHandle pattern used elsewhere\n   in kube-runtime.\n\n2. join() awaits the background task without first dropping the\n   DuplexStream halves (stdin_writer, stdout_reader, stderr_reader).\n   If stdout/stderr is enabled but the caller has not taken and\n   drained the reader, the background task blocks when the 1024-byte\n   DuplexStream buffer fills, while join() blocks waiting for the\n   task -- a deadlock. Fix by clearing all streams before awaiting,\n   matching the pattern in Portforwarder::join() which already does\n   this correctly.\n\nThe task field is changed to Option<JoinHandle> so that join() can\ntake ownership of the handle while still allowing Drop to abort it\nwhen join() is not called.\n\nSigned-off-by: Sebastien Tardif <sebtardif@ncf.ca>",
          "timestamp": "2026-05-11T14:42:13+01:00",
          "tree_id": "7fd6b6f320cc4738dc05b29c482494f81e988663",
          "url": "https://github.com/kube-rs/kube/commit/fdaf064401ffa7294848b95911331701317d4071"
        },
        "date": 1778507010256,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "89284aade8c96f8c228fbecf437c457d3b6d87a5",
          "message": "Chore(deps): Update serde-saphyr requirement from 0.0.25 to 0.0.26 (#1979)\n\nUpdates the requirements on [serde-saphyr](https://github.com/bourumir-wyngs/serde-saphyr) to permit the latest version.\n- [Release notes](https://github.com/bourumir-wyngs/serde-saphyr/releases)\n- [Commits](https://github.com/bourumir-wyngs/serde-saphyr/compare/0.0.25...0.0.26)\n\n---\nupdated-dependencies:\n- dependency-name: serde-saphyr\n  dependency-version: 0.0.26\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-11T14:43:54+01:00",
          "tree_id": "3045e47df9b4da712353fe33da63b235cecfb26e",
          "url": "https://github.com/kube-rs/kube/commit/89284aade8c96f8c228fbecf437c457d3b6d87a5"
        },
        "date": 1778507116938,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "SebTardif@ncf.ca",
            "name": "Sebastien Tardif",
            "username": "SebTardif"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "360c3db6fdf30368dcd2fd3df84d1d019f6acc9f",
          "message": "Handle RwLock write poisoning in ReloadingVerifier (#1977)\n\nPR #1976 fixed the read lock in ReloadingVerifier::current() to\ngracefully handle poisoning via unwrap_or_else, but the write lock\non line 156 was left as a bare .unwrap(). If any thread panics while\nholding the lock, subsequent CA bundle reload attempts cascade-panic\ninstead of recovering.\n\nApply the same unwrap_or_else(|e| e.into_inner()) pattern already\nused by the read lock five lines above.\n\nSigned-off-by: Sebastien Tardif <sebtardif@ncf.ca>",
          "timestamp": "2026-05-11T14:44:57+01:00",
          "tree_id": "61ac7304bb2808b77bdb812aae1b7165bd010e84",
          "url": "https://github.com/kube-rs/kube/commit/360c3db6fdf30368dcd2fd3df84d1d019f6acc9f"
        },
        "date": 1778507178295,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2299d763fede95fd814bb39a133232f83fa887df",
          "message": "Drop failing stdin writer ws test (#1981)\n\n* Drop failing stdin writer ws test\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* link to issue\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n---------\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-05-12T11:04:38+01:00",
          "tree_id": "59fbc1d89bf70521fe02c7684f2e381d09aff8c3",
          "url": "https://github.com/kube-rs/kube/commit/2299d763fede95fd814bb39a133232f83fa887df"
        },
        "date": 1778580360454,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "67e46715b4bf2697c83ffdac9ece022f7e45259b",
          "message": "Add CEL validation via kube-cel re-export (#1954)\n\n* feat(kube-core): add CEL validation via kube-cel re-export\n\nRe-export the kube-cel crate through kube-core::cel behind the `cel`\nfeature flag (Option D from #1670). This gives users access to CEL\ncompilation, validation, and all Kubernetes CEL extension functions\nvia `kube::core::cel::*`.\n\n- Convert `cel.rs` → `cel/mod.rs` with `pub use kube_cel::*` re-export\n- Add `kube-cel = \"0.4\"` optional dependency with `validation` feature\n- Propagate `cel` feature through kube umbrella crate\n- Add RUSTSEC-2024-0436 ignore in deny.toml (paste via cel, pending cel 0.13)\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* feat(cargo): update kube-cel to version 0.5 and clean up deny.toml\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-05-12T11:14:30+01:00",
          "tree_id": "e5289ccd6382d12f432c5e3aa4739e03b2311620",
          "url": "https://github.com/kube-rs/kube/commit/67e46715b4bf2697c83ffdac9ece022f7e45259b"
        },
        "date": 1778580952330,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f0cb937884ad88fd13c139d86ef12cb473327a2",
          "message": "Api<PartialObjectMeta<K>> should opportunistically degrade to metadata requests (#1952)\n\n* feat(kube-core): add metadata_api() to Resource trait\n\nAdd `fn metadata_api() -> bool` to the `Resource` trait (default false),\noverridden to return true for `PartialObjectMeta<K>`. This allows\ndownstream code to detect metadata-only types at compile time and\nautomatically switch to efficient metadata-optimized API requests.\n\nRef: #1614\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* feat(kube-client): auto-use metadata headers for PartialObjectMeta\n\nApi methods get, list, watch, and patch now branch on\nResource::metadata_api() to automatically use metadata-optimized\nAccept headers when K = PartialObjectMeta<_>, so the API server\nreturns only metadata instead of the full object.\n\nRef: #1614\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* refactor(kube-runtime): deprecate metadata_watcher\n\nWith Api<PartialObjectMeta<K>> now automatically using metadata-only\nrequests, metadata_watcher is no longer needed. Users can use\nwatcher(Api::<PartialObjectMeta<K>>::all(client), config) instead.\n\nSimplify the dynamic_watcher example to remove the runtime branching\nand focus on dynamic resource watching.\n\nRef: #1614\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* test(kube-client): verify PartialObjectMeta uses metadata headers\n\nAdd mock-based tests verifying that Api<PartialObjectMeta<Pod>>\nsends the correct metadata-only Accept headers for get, list, watch,\nand patch operations.\n\nRef: #1614\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* refactor: cache metadata_api on Api to avoid tightening method bounds\n\nPR review feedback (clux): the original PR added `K: Resource` to\n`impl<K> Api<K>` in core_methods.rs (so it could call `K::metadata_api()`\nper request), which forced the same bound onto `ApiMode for FullObject<K>`\nand `ApiMode for MetaOnly<K>` in watcher.rs. This goes against the spirit\nof #1393 by tightening method-level bounds beyond what the corresponding\nApi/watcher constructors already require.\n\nCache the flag on `Api<K>` itself in the existing `impl<K: Resource> Api<K>`\nconstructors, then read `self.metadata_api` from the per-method code paths.\nThe Resource bound stays exactly where it was before this PR (Api\nconstructors and the public `watcher`/`metadata_watcher` signatures),\nno user-visible API change.\n\nSee https://github.com/kube-rs/kube/pull/1952#discussion_r3174134422\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-05-12T15:01:41+01:00",
          "tree_id": "65c3fdf7641d0bb6e504b8ef20f766df24dd1d55",
          "url": "https://github.com/kube-rs/kube/commit/0f0cb937884ad88fd13c139d86ef12cb473327a2"
        },
        "date": 1778594561389,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniil.grigorev.dev@gmail.com",
            "name": "Danil Grigorev",
            "username": "Danil-Grigorev"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f5a46b48cd69288ee3fa1423e8662237f7e60e9",
          "message": "fix and re-enable exec test (#1987)\n\nre-enable exec test with added wait on container readiness\n\nSigned-off-by: Danil-Grigorev <daniil.grigorev.dev@gmail.com>",
          "timestamp": "2026-05-24T07:52:51+01:00",
          "tree_id": "493269bd6f5f61fcc3ed43c48de711e3741dbce3",
          "url": "https://github.com/kube-rs/kube/commit/1f5a46b48cd69288ee3fa1423e8662237f7e60e9"
        },
        "date": 1779605640217,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d291bd5f9d74ad3c151a5eef80485bb719560e53",
          "message": "feat(core): add AdmissionRequest::to_cel_request() for VAP CEL bridging (#1991)\n\n* feat(core): add AdmissionRequest::to_cel_request() for VAP CEL bridging\n\nBridges kube_core::admission::AdmissionRequest<T> to\nkube_cel::vap::AdmissionRequest behind the `cel` feature, so webhook\nhandlers can feed admission requests into client-side VAP evaluation.\n\nRefs kube-rs/kube-cel#4\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* fix(core): require kube-cel 0.5.1 for vap module\n\nThe vap module that to_cel_request() projects into was added in\nkube-cel 0.5.1; the prior \"0.5\" requirement allowed 0.5.0 and broke\nthe minimal-versions check.\n\nRefs kube-rs/kube-cel#4\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-05-27T15:51:15+01:00",
          "tree_id": "5655f2f3feddfeae9f47950c5310e32c70064e67",
          "url": "https://github.com/kube-rs/kube/commit/d291bd5f9d74ad3c151a5eef80485bb719560e53"
        },
        "date": 1779893619854,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alexander.lvov.git@gmail.com",
            "name": "Alexander Lvov",
            "username": "Alvov1"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b442d5885f166d21b6d93e6f383b5ffb1440af7b",
          "message": "feat(runtime): implement Store::state_with and Store::state_filtered (#1998)\n\n* feat(runtime): implement Store::state_with and Store::state_filtered\n\nAdds two new methods on Store<K> for filtering the local cache:\n- state_with(predicate) for arbitrary predicate-based filtering\n- state_filtered(selector) as a convenience wrapper using label Selector\n\nCloses #970\n\nSigned-off-by: Alexander Lvov <alexander.lvov.git@gmail.com>\n\n* docs(runtime): add doc-test for state_filtered\n\nSigned-off-by: Alexander Lvov <alexander.lvov.git@gmail.com>\n\n---------\n\nSigned-off-by: Alexander Lvov <alexander.lvov.git@gmail.com>",
          "timestamp": "2026-06-09T22:55:45+01:00",
          "tree_id": "3c2586484ef19fff23f2c69b047773e25b214ead",
          "url": "https://github.com/kube-rs/kube/commit/b442d5885f166d21b6d93e6f383b5ffb1440af7b"
        },
        "date": 1781042275174,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b07d250ad289fa2cd896aa0d9749b64fdff5c536",
          "message": "Chore(deps): Update serde-saphyr requirement from 0.0.26 to 0.0.27 (#1992)\n\nUpdates the requirements on [serde-saphyr](https://github.com/bourumir-wyngs/serde-saphyr) to permit the latest version.\n- [Release notes](https://github.com/bourumir-wyngs/serde-saphyr/releases)\n- [Commits](https://github.com/bourumir-wyngs/serde-saphyr/compare/0.0.26...0.0.27)\n\n---\nupdated-dependencies:\n- dependency-name: serde-saphyr\n  dependency-version: 0.0.27\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: doxxx <doxxx93@gmail.com>",
          "timestamp": "2026-06-11T00:55:57Z",
          "tree_id": "b7d1ca279f41ecc779eb38c86eb968c8ac430cd4",
          "url": "https://github.com/kube-rs/kube/commit/b07d250ad289fa2cd896aa0d9749b64fdff5c536"
        },
        "date": 1781139409554,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "info@orangecms.org",
            "name": "Daniel Maslowski",
            "username": "orangecms"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3103370bbca96d5cc56c78f668c40175f00f98c9",
          "message": "feat(runtime): add wait::conditions::is_created helper (#2000)\n\nThis is the counterpart to is_deleted.\n\nSigned-off-by: Jiji Freya Daniel Maslowski <info@orangecms.org>",
          "timestamp": "2026-06-11T16:37:14+01:00",
          "tree_id": "277a9fb4dff94743919d0255bf4e9ecdbfa7dd8c",
          "url": "https://github.com/kube-rs/kube/commit/3103370bbca96d5cc56c78f668c40175f00f98c9"
        },
        "date": 1781192419010,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aviram@metalbear.com",
            "name": "Aviram Hassan",
            "username": "aviramha"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec8190f3960e0130bad03bf6312fc44edcc532a2",
          "message": "support auth exec yaml output (#2003)\n\nSigned-off-by: Aviram Hassan <aviram@metalbear.com>",
          "timestamp": "2026-06-11T23:33:04+01:00",
          "tree_id": "0bf5084db205f27d6d175d37a90e818afe77ed73",
          "url": "https://github.com/kube-rs/kube/commit/ec8190f3960e0130bad03bf6312fc44edcc532a2"
        },
        "date": 1781217255920,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "84204691+dgunzy@users.noreply.github.com",
            "name": "dgunzy",
            "username": "dgunzy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b64ad83edbd7ef3c1f2148495d1b5431d1db88f4",
          "message": "fix(client): apply tls-server-name on the openssl-tls path (#1993)\n\n* fix(client): apply tls-server-name on the openssl-tls path\n\nSigned-off-by: Daniel Guns <danbguns@gmail.com>\n\n* test(client): cover IP tls-server-name and accept_invalid_certs paths\n\nSigned-off-by: Daniel Guns <danbguns@gmail.com>\n\n---------\n\nSigned-off-by: Daniel Guns <danbguns@gmail.com>",
          "timestamp": "2026-06-12T23:51:03+01:00",
          "tree_id": "a144976b94dbee6daa27c58463f0544991bfd250",
          "url": "https://github.com/kube-rs/kube/commit/b64ad83edbd7ef3c1f2148495d1b5431d1db88f4"
        },
        "date": 1781304765071,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "alexander.lvov.git@gmail.com",
            "name": "Alexander Lvov",
            "username": "Alvov1"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c266576bc847c75bc0de9edb713fe73d934f745",
          "message": "refactor(runtime): rename Store::state_with/state_filtered per review feedback (#2002)\n\n* refactor(runtime): rename Store::state_with/state_filtered per review feedback\n\n- state_with -> state_filter (mirrors Iterator::filter naming)\n- state_filtered -> state_filter_selector\n- add doc note that read lock is held during the predicate evaluation\n\nSigned-off-by: Alexander Lvov <alexander.lvov.git@gmail.com>\n\n* refactor(runtime): use is_some_and in store test predicate\n\nSigned-off-by: Alexander Lvov <alexander.lvov.git@gmail.com>\n\n---------\n\nSigned-off-by: Alexander Lvov <alexander.lvov.git@gmail.com>",
          "timestamp": "2026-06-13T13:02:34+01:00",
          "tree_id": "64b4c0189673bbb4b0967b1d91769df1a9db69e0",
          "url": "https://github.com/kube-rs/kube/commit/6c266576bc847c75bc0de9edb713fe73d934f745"
        },
        "date": 1781352260852,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c261d787af68af60616bcde3ffac5d2ee51297f9",
          "message": "deps: bump kube-cel to 0.6.1 (validation surface flattened) (#2005)\n\nkube-cel 0.6 flattened its validation surface: the `vap` module is now\nprivate and its types (`AdmissionRequest`, `GroupVersionKind`,\n`GroupVersionResource`) are re-exported flat at the crate root. Update\n`AdmissionRequest::to_cel_request` to use the new flat paths.\n\nBREAKING CHANGE (kube-core `cel` surface): `to_cel_request` now returns\n`kube_cel::AdmissionRequest` instead of `kube_cel::vap::AdmissionRequest`,\nand the module-qualified paths `kube::core::cel::vap::*` /\n`...::compilation::*` are gone in 0.6. The flat type names re-exported\nthrough `kube_core::cel` keep working.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-06-13T15:23:45+01:00",
          "tree_id": "35525502e77424a0ff167c8edbd7f48d93b695a4",
          "url": "https://github.com/kube-rs/kube/commit/c261d787af68af60616bcde3ffac5d2ee51297f9"
        },
        "date": 1781360723444,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3dd76bc096be66bb6d90dfd269fddc6ff1e81a2c",
          "message": "bump k8s-openapi to 0.28 (#2009)\n\n* bump k8s-openapi to 0.28\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* actually bump\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* minimal version syntax\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* minor breaking changes in TokenRequest / TokenReview\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* bump more refs\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* find one more version failing to bump\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n---------\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-06-15T15:02:02+01:00",
          "tree_id": "863669a1badd0aa561e2d58895b33db77880faee",
          "url": "https://github.com/kube-rs/kube/commit/3dd76bc096be66bb6d90dfd269fddc6ff1e81a2c"
        },
        "date": 1781532195722,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3dd76bc096be66bb6d90dfd269fddc6ff1e81a2c",
          "message": "bump k8s-openapi to 0.28 (#2009)\n\n* bump k8s-openapi to 0.28\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* actually bump\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* minimal version syntax\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* minor breaking changes in TokenRequest / TokenReview\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* bump more refs\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* find one more version failing to bump\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n---------\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-06-15T15:02:02+01:00",
          "tree_id": "863669a1badd0aa561e2d58895b33db77880faee",
          "url": "https://github.com/kube-rs/kube/commit/3dd76bc096be66bb6d90dfd269fddc6ff1e81a2c"
        },
        "date": 1781532449651,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a5b4f3fb9729d7317a3f4521a37481193772a19c",
          "message": "Box a large runtime error in ReconcilerErr (#1880)\n\n* Box some runtime erorrs for clippy\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* remove misleading _ prefix in example\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* make it clear what allow directive goes away\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n---------\n\nSigned-off-by: clux <sszynrae@gmail.com>\nSigned-off-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-06-15T17:30:49+01:00",
          "tree_id": "eb1a90c5ec7ac65049e6d8f1b8399cbfe69ec3f2",
          "url": "https://github.com/kube-rs/kube/commit/a5b4f3fb9729d7317a3f4521a37481193772a19c"
        },
        "date": 1781541474166,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniil.grigorev.dev@gmail.com",
            "name": "Danil Grigorev",
            "username": "Danil-Grigorev"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8d617848ef5095fe0798bdc94f6b6f1a2245ce65",
          "message": "Enable `RetryPolicy::server_retry` by default for `Client` (#2007)\n\n* Enable RetryPolicy::server_retry by default for Client\n\nSigned-off-by: Danil-Grigorev <daniil.grigorev.dev@gmail.com>\n\n* switch form with_retry to default_retry\n\nSigned-off-by: Danil-Grigorev <daniil.grigorev.dev@gmail.com>\n\n---------\n\nSigned-off-by: Danil-Grigorev <daniil.grigorev.dev@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-06-16T09:23:12Z",
          "tree_id": "eb74174ada856b9f57bc8d1871c9fec78c2c622a",
          "url": "https://github.com/kube-rs/kube/commit/8d617848ef5095fe0798bdc94f6b6f1a2245ce65"
        },
        "date": 1781601859840,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2310a068599f8d2d94336ebc491b14376dbd4dd9",
          "message": "feat(derive): client-side CEL validation via #[kube(cel)] / #[x_kube(cel)] (#2011)\n\n* feat(derive): client-side CEL validation via #[kube(cel)] / #[x_kube(cel)]\n\nGenerate client-side CEL validation methods so users can evaluate the same\nx-kubernetes-validations rules locally, without an apiserver (issue #1670).\n\n- `#[kube(cel)]` on a CustomResource generates `Foo::validate_cel(&self)`\n  (creation rules) and `Foo::validate_cel_update(&self, old)` (transition rules).\n  Forces the KubeSchema derive; rejected at compile time with `schema = \"manual\"`\n  since a manual schema carries no validations.\n- `#[x_kube(cel)]` on any KubeSchema struct generates a static\n  `T::validate_cel(value, old)` usable on a serialized fragment in unit tests.\n\nThe sub-struct method regenerates the schema with the same openAPIV3 settings and\nstructural transforms the CRD path uses, so the schema kube-cel walks matches what\nan apiserver would validate (`schemars::schema_for!` alone is not walkable).\nValidation is per-call (Validator::new().validate); caching can follow.\n\nRequires the downstream crate to enable `kube/cel`, since the generated code\nreferences `kube::core::cel`.\n\nAdds runtime integration tests, a compile-fail test for `schema = \"manual\"` + cel,\na doctest, and the `crd_derive_cel` example.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* feat(derive): validate_cel returns Result<(), ValidationErrors>\n\nAddress review feedback (#2011): returning `Vec<ValidationError>` forced callers\nto check `is_empty()`, inverting the idiomatic `validate()?` flow.\n\nkube-cel 0.7.0 flipped its validation entry points to `Result<(), ValidationErrors>`,\nso the generated `validate_cel` / `validate_cel_update` (root) and the static\nsub-struct `validate_cel` now mirror that: `Ok(())` on success, the aggregated\nfailures otherwise. Bumps the kube-cel floor 0.6.1 -> 0.7.0 (kube-core).\n\nUpdates the doctest, the crd_derive_cel example, and the integration tests to\n`is_ok()` / `is_err()`.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* refactor(derive): delegate CEL validation bodies to kube-core helpers\n\nMove the client-side CEL validation logic out of the proc-macro output and\ninto kube-core free functions, so it is compiled once instead of being\nre-expanded (and re-parsed) at every derive site.\n\n- kube-core::cel::{validate_cel, validate_cel_update} (cfg(cel)): read the\n  schema from <T as CustomResourceExt>::crd(), so no schemars at runtime and\n  no schema feature needed.\n- kube-core::cel::validate_cel_schema (cfg(all(cel, schema))): runs the\n  schemars openapi3 settings + kube_core::schema transforms for the\n  #[x_kube(cel)] sub-struct path.\n\nThe derives still emit the same inherent methods, now one-line delegations,\nso the macro stays the opt-in gatekeeper and the schema = \"manual\"\ncompile_error guard is unchanged. Call-site feature requirements are\nidentical to the previous inline bodies.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-06-16T16:43:47+01:00",
          "tree_id": "5353da7c055468204464605a6af09cd1aae056e4",
          "url": "https://github.com/kube-rs/kube/commit/2310a068599f8d2d94336ebc491b14376dbd4dd9"
        },
        "date": 1781624710545,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "committer": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "distinct": true,
          "id": "b4f0cc4d7b4ce00ac7fa2d85c0120bbd38fa6210",
          "message": "re-hook cel feature and move dev-dep pin\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-06-16T18:29:01+01:00",
          "tree_id": "88af9c118fb09d1bfebe176f6f31be77f4709330",
          "url": "https://github.com/kube-rs/kube/commit/b4f0cc4d7b4ce00ac7fa2d85c0120bbd38fa6210"
        },
        "date": 1781631065915,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@goenning.net",
            "name": "Guilherme Oenning",
            "username": "goenning"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f065f91ddac4d8b36a1eae1816200967aff904df",
          "message": "add support for https proxy (#2013)\n\nSigned-off-by: goenning <me@goenning.net>",
          "timestamp": "2026-06-18T10:38:56+01:00",
          "tree_id": "ce5d3ad69a04028a36743d1efac52ea1eb3cb3c4",
          "url": "https://github.com/kube-rs/kube/commit/f065f91ddac4d8b36a1eae1816200967aff904df"
        },
        "date": 1781775633688,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@goenning.net",
            "name": "Guilherme Oenning",
            "username": "goenning"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4dcfd94c1c0c886abf0bc6f432563bb25888d2ab",
          "message": "fix cargo hack on https proxy feature (#2014)\n\nSigned-off-by: goenning <me@goenning.net>",
          "timestamp": "2026-06-18T14:30:39+01:00",
          "tree_id": "edc8b7253f3d167f66a22fe31d50c074a121ce8b",
          "url": "https://github.com/kube-rs/kube/commit/4dcfd94c1c0c886abf0bc6f432563bb25888d2ab"
        },
        "date": 1781789539676,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a795e7e925eca034d43ad519b446548bad44db64",
          "message": "Chore(deps): Update kube-cel requirement from 0.7.0 to 0.8.0 (#2017)\n\nUpdates the requirements on [kube-cel](https://github.com/kube-rs/kube-cel) to permit the latest version.\n- [Release notes](https://github.com/kube-rs/kube-cel/releases)\n- [Changelog](https://github.com/kube-rs/kube-cel/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/kube-rs/kube-cel/compare/v0.7.0...v0.8.0)\n\n---\nupdated-dependencies:\n- dependency-name: kube-cel\n  dependency-version: 0.8.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-22T08:22:10+01:00",
          "tree_id": "41401cbda46593f4cf1eba060969b42f00382083",
          "url": "https://github.com/kube-rs/kube/commit/a795e7e925eca034d43ad519b446548bad44db64"
        },
        "date": 1782113050743,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "git@vini.cat",
            "name": "Vinicius Deolindo",
            "username": "iniw"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c983e5b6c5574572a0af1c6e22d2a9031d29607e",
          "message": "client: include sources in `CommitError`'s error message (#2020)\n\n# Context\n\nA user report left us with logs that essentially boiled down to a `CommitError` message:\n\n> failed to save object\n\nThat made the failure look generic and sent me down a couple-hour long debug session.\n\nThe actual cause was pretty simple, and once I eventually managed to reproduce it I saw that the inner `kube::Error` contained a pretty clear message for the actual problem and I thought \"Damn, having that information would've made this so much easier\" - so this change is to help future me :)\n\n# Summary\n\nThis PR just appends the existing error messages with `: {0}`, which is a pattern already present in other places such as the top-level `kube::Error` type.\n\nSigned-off-by: Vinicius Deolindo <git@vini.cat>",
          "timestamp": "2026-06-26T11:40:16+01:00",
          "tree_id": "67eadaffddba260583256f95a28448b08dce295d",
          "url": "https://github.com/kube-rs/kube/commit/c983e5b6c5574572a0af1c6e22d2a9031d29607e"
        },
        "date": 1782470533325,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb5f04d65a088e71b713a4f60071be1b2aac807a",
          "message": "Include error sources in Display messages at client, core, runtime (#2021)\n\nclient, core, runtime: include error sources in Display messages\n\nSeveral error variants carried a #[source]/#[from] field that the\n#[error(...)] message never interpolated, so the underlying cause was\ndropped from plain Display/log output and only visible by walking\n.source(). Append \": {0}\" to surface it, matching the convention the\ntop-level kube::Error already follows.\n\nNote: controller::Error and runner::Error now require Display on their\ngeneric params for the generated Display impl (already implied by the\nexisting #[source] Error bound).\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-06-26T23:42:01+01:00",
          "tree_id": "6b3c0152c12ef83673cdb7376ada868e63522645",
          "url": "https://github.com/kube-rs/kube/commit/fb5f04d65a088e71b713a4f60071be1b2aac807a"
        },
        "date": 1782513766721,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0937801d56def7938d2e8a6814b573475a463cd",
          "message": "chore(ci): widen clippy to all targets, fix surfaced lints (#2023)\n\n* chore(ci): widen clippy to all targets, fix surfaced lints\n\n`just clippy` (and the CI job that now calls it) skipped test/example/bench\ncode (no --all-targets) and only ran --all-features on the kube facade.\nWiden to two passes, with no hardcoded feature list so features added later\nare linted automatically:\n\n    cargo clippy --workspace --all-features --all-targets --exclude e2e\n    cargo clippy --workspace --all-targets\n\ne2e is excluded from the --all-features pass because it enables both\nk8s-openapi `latest` and `mk8sv`, panicking the build script; the default\npass lints it and the `#[cfg(not(feature))]` paths instead.\n\nFixes the lints this surfaced in previously-unlinted code:\n- kube-client: box ProviderToken::Oidc (large_enum_variant); the enum is\n  private, so this is not a public API change\n- kube-core: drop a redundant `&` in a panic! arg\n- kube-runtime: drop redundant `as u64` casts; vec! for a >16KB test array\n- allow(dead_code) on intentional test/example fixtures\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* chore(ci): lint via rs-clippy-check action, not `run: just clippy`\n\nKeep the clippy action so it still annotates the diff (it's good at getting\ncontributors to fix lints unprompted), running both `just clippy` passes\nthrough it. Gating is unchanged: a non-zero clippy exit (deny-level lint)\nfails the job, warnings stay advisory.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-06-27T14:38:38+01:00",
          "tree_id": "504d2016ebd934bee60b9d645ffdb6618dc78e5b",
          "url": "https://github.com/kube-rs/kube/commit/f0937801d56def7938d2e8a6814b573475a463cd"
        },
        "date": 1782567573625,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "bojidar.marinov.bg@gmail.com",
            "name": "Bojidar Marinov",
            "username": "bojidar-bg"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8e2c23ea2083dab5f2a6889796711bb0b47e921a",
          "message": "Remove extraneous Sync bound in Controller::reconcile_all_on (#2029)\n\nSigned-off-by: Bozhidar Marinov <bozhidar.marinov1@digits.schwarz>",
          "timestamp": "2026-07-01T10:37:13+01:00",
          "tree_id": "e411a594a9653b93a167b4928e344e2c05385558",
          "url": "https://github.com/kube-rs/kube/commit/8e2c23ea2083dab5f2a6889796711bb0b47e921a"
        },
        "date": 1782898756792,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aviram@metalbear.com",
            "name": "Aviram Hassan",
            "username": "aviramha"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ae49cce192b85db3d734d290a6031aa2d9ac60e0",
          "message": "client: fall back to OS-native cert store via rustls-platform-verifier (#2030)\n\n* client: fall back to OS-native cert store via rustls-platform-verifier\n\nWhen no certificate-authority is configured in the kubeconfig, client-go\ndefers TLS verification to the platform trust store. Add an opt-in\nrustls-platform-verifier feature that does the same for the rustls\nbackend, using the OS-native verifier (macOS Security framework, Windows\nCryptoAPI, native roots on Linux) instead of the webpki/native-roots\nfallback. Behaviour is unchanged by default and when a CA is configured.\n\nCloses #2028\n\nSigned-off-by: Aviram Hassan <aviram@metalbear.com>\n\n* make platform verifier the default rustls no-CA path\n\nFold rustls-platform-verifier into the rustls-tls feature and use it by\ndefault when no CA is configured, replacing the with_native_roots()\nfallback (which it supersedes, including removing the Android/iOS panic).\nwebpki-roots remains an explicit opt-in override for the bundled Mozilla\nroots.\n\nSigned-off-by: Aviram Hassan <aviram@metalbear.com>\n\n* reuse AddRootCertificate variant for platform verifier errors\n\nKeep the public rustls_tls::Error enum unchanged by mapping the\nrustls::Error from with_platform_verifier() into the existing\ntype-erased AddRootCertificate variant, and restore NoValidNativeRootCA\nrather than removing it.\n\nSigned-off-by: Aviram Hassan <aviram@metalbear.com>\n\n* cargo-deny: allow CDLA-Permissive-2.0 for webpki-root-certs\n\nPulled in transitively via rustls-platform-verifier, now the default\nno-CA trust source on the rustls-tls stack.\n\nSigned-off-by: Aviram Hassan <aviram@metalbear.com>\n\n---------\n\nSigned-off-by: Aviram Hassan <aviram@metalbear.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-07-02T15:39:48+01:00",
          "tree_id": "3ee94e5ffd6fa76dc544e651b8fea56651f6f45c",
          "url": "https://github.com/kube-rs/kube/commit/ae49cce192b85db3d734d290a6031aa2d9ac60e0"
        },
        "date": 1783003249606,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0bcb4c78e9c8387963c49f07e5e7742f6487c028",
          "message": "bump msrv to 1.89 (#2035)\n\nbump msrv\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-07-06T11:46:16+01:00",
          "tree_id": "94c013dcd33fdbce8596a5540c99a530ccb9b439",
          "url": "https://github.com/kube-rs/kube/commit/0bcb4c78e9c8387963c49f07e5e7742f6487c028"
        },
        "date": 1783334857045,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "660966eb316a16a31fcb6a2233176438829bb505",
          "message": "Chore(deps): Update serde-saphyr requirement from 0.0.27 to 0.0.29 (#2032)\n\nUpdates the requirements on [serde-saphyr](https://github.com/bourumir-wyngs/serde-saphyr) to permit the latest version.\n- [Release notes](https://github.com/bourumir-wyngs/serde-saphyr/releases)\n- [Commits](https://github.com/bourumir-wyngs/serde-saphyr/compare/0.0.27...0.0.29)\n\n---\nupdated-dependencies:\n- dependency-name: serde-saphyr\n  dependency-version: 0.0.29\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-07-06T12:12:17+01:00",
          "tree_id": "93b5ea2a8cf76f42b037a17d69a2c22a3543e41c",
          "url": "https://github.com/kube-rs/kube/commit/660966eb316a16a31fcb6a2233176438829bb505"
        },
        "date": 1783336438599,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5afcf191a16d1ebd2e63e6e1589686b7dcd5a466",
          "message": "Avoid deep-cloning ObjectMeta per event in trigger_owners (#2039)\n\ntrigger_owners cloned the whole ObjectMeta (labels, annotations, managedFields)\nto read only namespace and owner_references. obj is owned in the mapper, so take\nthe metadata with std::mem::take instead of deep-cloning it on every owned-child\nevent.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-07-16T09:48:35+01:00",
          "tree_id": "1800012367c9174975b5e10457c8eb3b8f8854e0",
          "url": "https://github.com/kube-rs/kube/commit/5afcf191a16d1ebd2e63e6e1589686b7dcd5a466"
        },
        "date": 1784191830734,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe44fa25f7368fe6d771d43e2141cd282e9921bf",
          "message": "Amortize PredicateFilter cache eviction across polls (#2040)\n\nPredicateFilter::poll_next scanned and evicted the entire cache on every poll,\nincluding when the inner stream returns Pending, an O(cache) walk per wakeup.\nReclaim expired entries only once per TTL and enforce per-entry freshness at\nlookup, so the set of emitted events is unchanged. Also collapse the get+insert\ndouble lookup into a single entry() probe.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-07-16T10:13:59Z",
          "tree_id": "950997d21016b418590ef9e203bfe3bd06d6eef2",
          "url": "https://github.com/kube-rs/kube/commit/fe44fa25f7368fe6d771d43e2141cd282e9921bf"
        },
        "date": 1784196888863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "d4udts@gmail.com",
            "name": "Deepu K Sasidharan",
            "username": "deepu105"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0328f7d9915c90db4479aa694344d5b9fc1423f",
          "message": "config: resolve relative exec plugin command paths (#2037)\n\n* config: resolve relative exec plugin command paths\n\nkube-rs remaps relative certificate, key, and token-file paths to absolute\nagainst the kubeconfig directory, but leaves exec plugin commands untouched.\nclient-go resolves a relative exec command (one containing a path separator)\nagainst the kubeconfig directory too, so a config that works with kubectl\nfails here when the process is launched from another directory.\n\nResolve relative exec commands the same way, guarding on a path separator so\nbare PATH lookups like `aws` stay untouched.\n\nFixes: https://github.com/kdash-rs/kdash/issues/541\nSigned-off-by: Deepu K Sasidharan <d4udts@gmail.com>\n\n* config: use MAIN_SEPARATOR in relative exec command test\n\nBuild the test's relative command from MAIN_SEPARATOR so it contains the\nplatform separator on every OS (the resolution guard checks MAIN_SEPARATOR,\nwhich is a backslash on Windows). Keeps the test passing cross-platform.\n\nSigned-off-by: Deepu K Sasidharan <d4udts@gmail.com>\n\n---------\n\nSigned-off-by: Deepu K Sasidharan <d4udts@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-07-20T20:12:50Z",
          "tree_id": "5da108f3f38710b2b2d8ff67ade7f4f74ea25e47",
          "url": "https://github.com/kube-rs/kube/commit/d0328f7d9915c90db4479aa694344d5b9fc1423f"
        },
        "date": 1784578499342,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "committer": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "distinct": true,
          "id": "526f1f2cfa996ed0e92510feabb2d2327df5e49f",
          "message": "release 4.2.0",
          "timestamp": "2026-07-22T09:40:53+01:00",
          "tree_id": "e55d621fc6e8c54cdc146f94a60bc89aeb7b62f1",
          "url": "https://github.com/kube-rs/kube/commit/526f1f2cfa996ed0e92510feabb2d2327df5e49f"
        },
        "date": 1784709904562,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "git@techassi.dev",
            "name": "Techassi",
            "username": "Techassi"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f8a8d474784a40716a5198aa81b36dc8ff1912be",
          "message": "derive: Run integration tests locally and in CI (#2052)\n\n* derive: Run integration tests for kube-derive via just test\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* derive: Run integration tests for kube-derive in CI\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* client: Install rustls crypto provider\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* client: Remove rustls crypto provider\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* client: Gate unit test with rustls feature\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n---------\n\nSigned-off-by: Techassi <git@techassi.dev>",
          "timestamp": "2026-07-24T13:00:01+01:00",
          "tree_id": "6ab0a1e5e805a5d8efd558576c472f7fe542e0ec",
          "url": "https://github.com/kube-rs/kube/commit/f8a8d474784a40716a5198aa81b36dc8ff1912be"
        },
        "date": 1784894459544,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai.wohlfahrt@gmail.com",
            "name": "Kai Wohlfahrt",
            "username": "kwohlfahrt"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b60b81c88d37ab1f1f0d1ff7d42ab0ca268b4221",
          "message": "Allow PredicateFilter to work with dynamic objects (#2054)\n\n* Remove the default trait bound on predicate filter\n\nThis allows the predicate filter to work with dynamic resources.\n\nSigned-off-by: Kai Wohlfahrt <kai.wohlfahrt@gmail.com>\n\n* Add test to cover dynamic object\n\nSigned-off-by: Kai Wohlfahrt <kai.wohlfahrt@gmail.com>\n\n* Remove redundant test\n\nSigned-off-by: Kai Wohlfahrt <kai.wohlfahrt@gmail.com>\n\n* Further reduce type bounds\n\nSigned-off-by: Kai Wohlfahrt <kai.wohlfahrt@gmail.com>\n\n---------\n\nSigned-off-by: Kai Wohlfahrt <kai.wohlfahrt@gmail.com>",
          "timestamp": "2026-07-28T15:42:27+01:00",
          "tree_id": "ca7ff05c670f817ba4b69eead6138b34601343ec",
          "url": "https://github.com/kube-rs/kube/commit/b60b81c88d37ab1f1f0d1ff7d42ab0ca268b4221"
        },
        "date": 1785254377033,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "43983236+meowjesty@users.noreply.github.com",
            "name": "meowjesty",
            "username": "meowjesty"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e3403ab6c2d4580a9e83ac044ef9e2fed57e32f7",
          "message": "Derive ordering for label selector expressions (#2058)\n\nSigned-off-by: meowjesty <meowjesty_nyan@outlook.com>",
          "timestamp": "2026-08-04T19:49:16+01:00",
          "tree_id": "47601f6f71a9bc5505fcd2ecd835954d69cac7b1",
          "url": "https://github.com/kube-rs/kube/commit/e3403ab6c2d4580a9e83ac044ef9e2fed57e32f7"
        },
        "date": 1785870890088,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7a4641d4cc2f693b2dee97b9fc15fadb96d7f62e",
          "message": "Handle API errors in watch responses (#2062)\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-08-29T14:08:33+01:00",
          "tree_id": "0d10380a9ebcd462820f8a2ba7508e969d696c16",
          "url": "https://github.com/kube-rs/kube/commit/7a4641d4cc2f693b2dee97b9fc15fadb96d7f62e"
        },
        "date": 1788009041443,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aregak2005@gmail.com",
            "name": "MintSoup",
            "username": "MintSoup"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb2e548219fc30824c96512bc514c20276ba2357",
          "message": "Expose concrete types in functions that return `impl AsyncRead/AsyncWrite` (#2059)\n\nExpose concrete types in functions that return impl AsyncRead/AsyncWrite\n\nSigned-off-by: MintSoup <aregak2005@gmail.com>",
          "timestamp": "2026-09-04T02:32:54+01:00",
          "tree_id": "c5179faa17a7d22bf2eb040e2ace15fef40cabee",
          "url": "https://github.com/kube-rs/kube/commit/bb2e548219fc30824c96512bc514c20276ba2357"
        },
        "date": 1788485675393,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "serendipity9210@gmail.com",
            "name": "Jesik Min",
            "username": "jessemin"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f2774b13d66910a8a0fe456cc8e6e52414eb1d0e",
          "message": "resolve an Api's ApiResource directly from a DynamicObject/TypeMeta via Discovery (#2031)\n\nAdd Discovery::resolve_typemeta(&TypeMeta) and Discovery::resolve_object(&DynamicObject),\nthin wrappers over the existing GroupVersionKind::try_from(&TypeMeta) + resolve_gvk, so\ncallers can go from a dynamic object to its ApiResource without hand-assembling a GVK.\n\nCloses #1430\n\nSigned-off-by: Jesik Min <serendipity9210@gmail.com>",
          "timestamp": "2026-09-05T22:51:50+01:00",
          "tree_id": "a13dd417a1e040f2cfa6dd41f4b54381f84875fb",
          "url": "https://github.com/kube-rs/kube/commit/f2774b13d66910a8a0fe456cc8e6e52414eb1d0e"
        },
        "date": 1788645230974,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "info@accountr.eu",
            "name": "Julius F",
            "username": "daemonfire300"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20caeb96084ae488b095232954de76731869a9e9",
          "message": "runtime: improvement/test struct for api mode watcher (#2022)\n\n* snapshot, it is too damn hot outside to work on this in the evening\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* tests(runtime): proof of concept for #1528\n\nIssue: https://github.com/kube-rs/kube/issues/1528\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* remove unused inputs\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* chore: cargo fmt\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* fix clippy\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* fmt\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* clippy\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* clippy\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* clippy (this time I hope I got it right)\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* quality of life changes\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* revert justfile changes to keep PR smaller (was experimental anyway)\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* remove Cargo.lock workarounds and replace with simpler solution\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* remove nix files to avoid confusion\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* move into dedicated mod,\n\n * intentionally did not put it into the util dir/mod to stop this\n   becoming sink for everything unrelated\n * refactor to have ergonomic ResultPage struct\nfor tests\n * Removed Sequence::Empty because it made no sense and replaced it with\n   Sequence::Terminate\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* safe-guard/align TestStream behavior by calling fuse() on it\n\n\"terminated\" streams should continue to return None\n`fuse()` is a helper to achive this\n\nsee [https://docs.rs/futures/0.3.33/futures/stream/trait.StreamExt.html#method.fuse]\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* continue rework of TestStream\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* fix: Sequence::Wait behaviour would be stuck because it did not register\nits waker\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* fix: bug in TestMode watch, we were popping a complete SequenceStep::List and only every returning the first entry discarding the rest\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* add SequenceStep::Wait test and use tokio time advance\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* introduce helper to check step/step_trampoline result\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* clippy/fmt\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* stash\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* fix: return Poll::Ready(None) on Sequence end instead of Err Seq exhausted\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* test: update streaming list resync watch calls\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* test: update watch list watch calls\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* lint: add exception for test\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* chore: remove outdated comments/unused values\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* minor(review): improve stub watcher ergonomics\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n---------\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>",
          "timestamp": "2026-09-11T12:48:31+01:00",
          "tree_id": "9ff599efcac02f4f68544e41453809308909ab74",
          "url": "https://github.com/kube-rs/kube/commit/20caeb96084ae488b095232954de76731869a9e9"
        },
        "date": 1789127372640,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e57895bf3764c9a0bb528c755d9300c9a6c23ca",
          "message": "Opt watch streams out of gzip compression (#2080)\n\n* Opt watch streams out of gzip compression\n\nKubernetes 1.37 enables WatchListCompression by default and closes the gzip\nstream on every flush, so a compressed watch arrives as one gzip member per\nevent. tower-http 0.6.8 disabled multiple_members on its gzip decoder, so we\ndecode the first event and then fail with \"there are extra bytes after body has\nbeen decompressed\".\n\nSet Accept-Encoding: identity on watch requests. tower-http only inserts its own\nheader when the entry is vacant, so ours wins, and entry().or_insert() still\nlets a caller opt back in. LIST keeps gzip, since large list responses are a\nsingle member.\n\nFixes #2079\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Point the watch identity header at its upstream removal condition\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-09-17T10:41:29+01:00",
          "tree_id": "d0330c25e0dbbd912b38ceb1f53d04aa9ad23635",
          "url": "https://github.com/kube-rs/kube/commit/3e57895bf3764c9a0bb528c755d9300c9a6c23ca"
        },
        "date": 1789638209641,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3619c349faebb4af25df013498af5f2bb85d1f5",
          "message": "Extend Api with a kubectl style namespace constraint (#2067)\n\n* Extend Api with a kubectl style namespace constraint\n\n`Api::dynamic(client, &ar, &scope)` builds the cluster wide url and keeps the\n`Scope` on a new `Option<Scope>` field, so `Api::constrain(ns)` can apply\n`namespaces/<ns>/` to a namespaced kind and skip a cluster scoped one, the way\n`kubectl get nodes -n whatever` drops the flag rather than erroring.\n`constrain_default()` is the no `-n` case, taking the namespace off the client\nthe `Api` already holds. An empty namespace is the k8s spelling of \"every\nnamespace\", so it drops the constraint and doubles as the inverse.\n\nFolds the three hand-rolled branches on `ApiCapabilities.scope` in the tree\nonto it: `examples/kubectl.rs`, `examples/dynamic_api.rs`, and the discovery\ntest in `kube/src/lib.rs`.\n\nThe existing constructors record no scope; there `constrain` applies the\nnamespace unconditionally, as `namespaced_with` would, since a url the\napiserver rejects beats quietly widening the request to every namespace.\nThis is also the answer to the `// TODO: inspect dyntype scope to verify\nsomehow?` on `namespaced_with`: the scope is not on the dyntype, so it is\npassed in.\n\nRefs #1430\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Drop the url splicing and offer constrain on typed namespaced kinds\n\nAddresses the review on #2067.\n\n`Api` kept only the finished url, so `constrain` had to find the namespace\nsegment in it and splice a new one in - a second copy of the path format next\nto `Resource::url_path`, and it turned out `client_ext` already held a third,\na verbatim copy of that body taking an `ApiResource`. Keep the type-erased\n`ApiResource` on the `Api` and rebuild from it instead, and route `client_ext`\nthrough the trait, leaving one url formatter in the workspace. `ApiResource`\nis not generic, so this needs no bound on the struct, the same reason\n`metadata_api` is cached as a bool. An empty namespace also stops being a\nspecial case: it is just the `None` that `url_path` already takes.\n\nThat storage then makes the typed half free, so `constrain` is no longer\ndynamic-only. `NamespaceScope` moves out of `client_ext` into `kube-core` as a\npublic marker over `NamespaceResourceScope` and `DynamicResourceScope`, and\nbounds `constrain`. `Api::namespaced(client, \"ns1\").constrain(\"ns2\")` now\nswitches namespace without building a second `Api`, and\n`Api::<Node>::all(client).constrain(..)` is a compile error rather than a url\nthe apiserver rejects.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Trim the constrain docs and add unconstrain\n\nReview follow-up on #2067.\n\nDocs: drop the paragraphs on how the url is rebuilt and on when the runtime\nscope is consulted, move the note on why `Api::dynamic` takes a scope into an\ninternal comment, and cut `constrain_default` down to the suggested four lines.\nThe `TODO` on `namespaced_with` is answered, so it says what the answer is\ninstead of asking.\n\n`constrain`'s summary said it does nothing for a cluster scoped kind while the\nexample below it was a `compile_fail`, which are the typed and the dynamic case\nrespectively. They are separate paragraphs now, and the kubectl aside about an\nempty namespace is gone.\n\n`unconstrain` is the explicit inverse, which is what the empty namespace was\ndoing implicitly and the reason that paragraph read ambivalently. The stored\nresource makes it two assignments.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-09-19T00:08:22+01:00",
          "tree_id": "ca094ede02d1ff08462c91188d2ec184fed227aa",
          "url": "https://github.com/kube-rs/kube/commit/f3619c349faebb4af25df013498af5f2bb85d1f5"
        },
        "date": 1789772969639,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "git@techassi.dev",
            "name": "Techassi",
            "username": "Techassi"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6c56f829fddb7b60eacd0bb5de5796af119a13b6",
          "message": "client: Add support for NO_PROXY/no_proxy (#2075)\n\n* feat(client): Add support for NO_PROXY/no_proxy\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* chore(examples): Enable http-proxy support for kube\n\nThis enables HTTP proxy support (including NO_PROXY/no_porxy) for\nall examples. This is especially useful for the kubectl example.\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* chore(client): Add some missing doc comments\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* chore(client): Adjust doc comment about env var precedence\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* feat: Add wrapper \"proxy\" feature gate\n\nThis feature gate enables both socks5 and HTTP proxy support.\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* feat(client): Gate NO_PROXY support behind feature gates\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* test(client): Add more unit tests for NoProxy\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* chore: Add runtime::watcher::Error to ignored large error list\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* feat(client): Further harden NoProxy parsing\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* test(client): Add more unit tests for invalid and wildcard inputs\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* chore: Add kube_client::error::Error to ignored large error list\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n* chore: Add more errors to ignored large error list\n\n- kube_runtime::finalizer::Error\n- kube_runtime::wait::delete::Error\n- kube_runtime::wait::Error\n\nSigned-off-by: Techassi <git@techassi.dev>\n\n---------\n\nSigned-off-by: Techassi <git@techassi.dev>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-09-21T14:54:50+01:00",
          "tree_id": "4f015c55faec72496cf46c630f9d5def5afafc0f",
          "url": "https://github.com/kube-rs/kube/commit/6c56f829fddb7b60eacd0bb5de5796af119a13b6"
        },
        "date": 1790000491009,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "git@techassi.dev",
            "name": "Techassi",
            "username": "Techassi"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "96ee324151ba09b115547f724c0c88d4e9c3dc2d",
          "message": "client: Add unit tests for NoProxy to increase coverage (#2083)\n\nSigned-off-by: Techassi <git@techassi.dev>",
          "timestamp": "2026-09-22T10:15:18+01:00",
          "tree_id": "35dd45304de2fedd29f26aa9e5354029c39474f2",
          "url": "https://github.com/kube-rs/kube/commit/96ee324151ba09b115547f724c0c88d4e9c3dc2d"
        },
        "date": 1790068572469,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anant1234466@gmail.com",
            "name": "anant",
            "username": "antcybersec"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01754fc17f4380cd329c1e3bf5aa6fad1c893b6e",
          "message": "runtime: move controller trigger functions to dedicated module and unify stream bounds (#2076)\n\n* runtime: move controller trigger fns to own module and unify shared variants\n\nMoves `trigger_with`, `trigger_self`, `trigger_others` and `trigger_owners` out of\n`controller/mod.rs` into `controller/trigger.rs`, and replaces the\n`unstable-runtime-subscribe` `*_shared` copies with a single `S::Ok: Borrow<K>`\nbound, so each relation is written once for both `K` and `Arc<K>` streams.\nAdds unit tests for each mapper.\n\n`trigger_owners` gains an explicit child type parameter\n(`trigger_owners::<KOwner, K, S>`), which is a breaking change for callers\nusing turbofish.\n\nRefs #2073\n\nSigned-off-by: anant <170962632+antcybersec@users.noreply.github.com>\n\n* ci: retrigger flaky k3d download and events test\n\nSigned-off-by: anant <170962632+antcybersec@users.noreply.github.com>\n\n* runtime: keep `trigger_owners` signature and restore `mem::take`\n\nAddresses review: `trigger_owners` goes back to its 2-param signature\n(`S::Ok: Resource`) and moves metadata out with `mem::take` again (#2039),\nso the PR is no longer breaking. The `Arc` path gets a crate-private\n`trigger_owners_shared` that clones only `namespace` and `owner_references`.\n\nSigned-off-by: anant <170962632+antcybersec@users.noreply.github.com>\n\n---------\n\nSigned-off-by: anant <170962632+antcybersec@users.noreply.github.com>\nCo-authored-by: anant <170962632+antcybersec@users.noreply.github.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-09-23T09:40:33Z",
          "tree_id": "54e76fc9f29ec5e2b0fb98c730b5917da8f527cc",
          "url": "https://github.com/kube-rs/kube/commit/01754fc17f4380cd329c1e3bf5aa6fad1c893b6e"
        },
        "date": 1790156481130,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7625b042eb8bbda75e97588047870778d56fbc2",
          "message": "Install rustls crypto provider in gzip builder test (#2085)\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-09-23T15:10:47+01:00",
          "tree_id": "9fd628cff5f9ed85f938018be421263e89681f6f",
          "url": "https://github.com/kube-rs/kube/commit/b7625b042eb8bbda75e97588047870778d56fbc2"
        },
        "date": 1790172697034,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "902946+zap0xfce2@users.noreply.github.com",
            "name": "Zap0xfce2",
            "username": "zap0xfce2"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a4d12c8909d17a2f30da7b539e4ce6baae6dee1",
          "message": "Percent-decode proxy userinfo before Basic auth encoding (#2078)\n\n* fix(client): percent-decode proxy userinfo before Basic auth encoding\n\nkube reads HTTPS_PROXY/http_proxy into Config::proxy_url and, when the URL\ncontains userinfo, sends it as a Proxy-Authorization: Basic header via\nwith_proxy_basic_auth. That function base64-encodes the raw userinfo slice\nfrom http::Uri, which never decodes percent-escapes.\n\nIf a proxy username or password contains a character that had to be\npercent-encoded in the URL (e.g. @ as %40, : as %3A), the client sends the\nstill-escaped literal string as the credential instead of the actual bytes,\nso the proxy rejects the connection with 407 Proxy Authentication Required.\n\nPercent-decode userinfo before encoding it. No new dependency: the decoder\nis ~15 lines (% + two hex digits -> byte, everything else passed through).\n\nTested against a real corporate HTTP proxy with a percent-encoded password;\nconnections that previously failed with \"tunnel error: proxy authorization\nrequired\" now succeed.\n\nSigned-off-by: Zap0xfce2 <902946+zap0xfce2@users.noreply.github.com>\n\n* fix(client): use percent-encoding crate for proxy userinfo decoding\n\nAddress review feedback on the previous commit:\n\n- the hand-rolled percent_decode helper wasn't gated behind the\n  http-proxy feature, so a default build (which doesn't enable it)\n  warned \"function percent_decode is never used\"\n- u8::from_str_radix accepts a leading '+', so the hand-rolled decoder\n  turned an invalid escape like \"%+A\" into 0x0A instead of passing it\n  through unchanged\n\nSwitch to percent_encoding::percent_decode_str, which is already in the\ndependency tree transitively (via form_urlencoded) and implements\npercent-decoding correctly. The new proxy_basic_auth_value helper that\nwraps it is properly cfg-gated behind http-proxy, and the tests now\nexercise it directly, including the %+A case.\n\nSigned-off-by: Zap0xfce2 <902946+zap0xfce2@users.noreply.github.com>\n\n---------\n\nSigned-off-by: Zap0xfce2 <902946+zap0xfce2@users.noreply.github.com>",
          "timestamp": "2026-09-23T16:19:46+01:00",
          "tree_id": "b5f30fec65a5e4d6aa7f7663d1a43385b96ed38f",
          "url": "https://github.com/kube-rs/kube/commit/9a4d12c8909d17a2f30da7b539e4ce6baae6dee1"
        },
        "date": 1790176837077,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "020ffda1707c6b2ec3dc4e82373b5e6d17446417",
          "message": "fix minor cargo + clippy lints (#2087)\n\n* fix minor cargo lints\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* obivously needed\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* fmt\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* guess this is too ambitious\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* ok this as also\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n---------\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-09-24T09:12:11+01:00",
          "tree_id": "b10d88ebc4eeb6a7fb5d6b89dd5372836ecc9275",
          "url": "https://github.com/kube-rs/kube/commit/020ffda1707c6b2ec3dc4e82373b5e6d17446417"
        },
        "date": 1790237574441,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "jesse@szwedko.me",
            "name": "Jesse Szwedko",
            "username": "jszwedko"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "237386c1b9384f4e674a48178907d9cd4f11b0a0",
          "message": "Update serde-saphyr requirement from 0.0.29 to 1.3.0 (#2086)\n\nUpdate serde-saphyr requirement from 0.0.29 to 1.0.0\n\nUpdating serde-saphry to relax the constraint on smallvec.\n\nNote that serde_saphyr::Error is exposed in kube-client's public API\n(KubeconfigError::Parse and auth::Error::AuthExecParse).\n\nSigned-off-by: Jesse Szwedko <jesse.szwedko@datadoghq.com>",
          "timestamp": "2026-09-26T05:22:47+01:00",
          "tree_id": "533b09c86414f04375b3625948c22eb0b9c26276",
          "url": "https://github.com/kube-rs/kube/commit/237386c1b9384f4e674a48178907d9cd4f11b0a0"
        },
        "date": 1790396639913,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roguestar191@comcast.net",
            "name": "centerionware",
            "username": "centerionware"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fc4669caab4a99999d3809ffa036ec8b8a2a97d5",
          "message": "core: allow watch timeouts above five minutes (#2069)\n\n* fix(core): allow watch timeouts above five minutes\n\nRemove the stale client-side validation and issue reference while preserving kube-rs’s existing 290-second default for unset watch timeouts.\n\nSigned-off-by: centerionware <centerionware@users.noreply.github.com>\n\n* Update kube-core/src/params.rs\n\nCo-authored-by: doxxx <me@doxxx.dev>\nSigned-off-by: centerionware <roguestar191@comcast.net>\n\n* Update kube-runtime/src/watcher.rs\n\nCo-authored-by: doxxx <me@doxxx.dev>\nSigned-off-by: centerionware <roguestar191@comcast.net>\n\n---------\n\nSigned-off-by: centerionware <centerionware@users.noreply.github.com>\nSigned-off-by: centerionware <roguestar191@comcast.net>\nCo-authored-by: centerionware <centerionware@users.noreply.github.com>\nCo-authored-by: doxxx <me@doxxx.dev>",
          "timestamp": "2026-09-28T10:58:36+01:00",
          "tree_id": "4b35cd893a51abafd647019bf5f5b40f0969f160",
          "url": "https://github.com/kube-rs/kube/commit/fc4669caab4a99999d3809ffa036ec8b8a2a97d5"
        },
        "date": 1790589637710,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "roguestar191@comcast.net",
            "name": "centerionware",
            "username": "centerionware"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "800ad33859cdb1b6050ee3c5b2b9dc426c00edc3",
          "message": "fix(runtime): honor zero watch timeout without idle watchdog (#2068)\n\n* fix(runtime): honor zero watch timeout without idle watchdog\n\nSigned-off-by: centerionware <centerionware@users.noreply.github.com>\n\n* docs(runtime): clarify zero watch timeout behavior\n\nSigned-off-by: centerionware <roguestar191@comcast.net>\n\n---------\n\nSigned-off-by: centerionware <centerionware@users.noreply.github.com>\nSigned-off-by: centerionware <roguestar191@comcast.net>\nCo-authored-by: centerionware <centerionware@users.noreply.github.com>",
          "timestamp": "2026-09-29T12:53:33+09:00",
          "tree_id": "ab1ae3659f89ab84ce63021994d242f0d9e9416c",
          "url": "https://github.com/kube-rs/kube/commit/800ad33859cdb1b6050ee3c5b2b9dc426c00edc3"
        },
        "date": 1790654097318,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c724be6eb51d6892e6d531386adf7d6611ee341b",
          "message": "Deprecate ListParams::timeout (#2093)\n\nListParams::timeout has not been sent with list requests since\nListParams and WatchParams were split in #1162, but its docs still\ndescribed a list/watch timeout defaulting to 290s.\n\nRefs #334\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-09-29T10:28:08+01:00",
          "tree_id": "3a358cc5584963e3d776b6c1b8f4b37e33661492",
          "url": "https://github.com/kube-rs/kube/commit/c724be6eb51d6892e6d531386adf7d6611ee341b"
        },
        "date": 1790674146670,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anant1234466@gmail.com",
            "name": "anant",
            "username": "antcybersec"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6752745d6d4cc8b8209c622c9b113a0df52ec294",
          "message": "client: log non-JSON error bodies at debug, not warn (#2070)\n\n* client: log non-JSON error bodies at debug, not warn\n\n`handle_api_errors` falls back to reconstructing a `Status` whenever\nthe error body it gets back isn't valid JSON. This is expected rather\nthan exceptional: a non-existent API path (e.g. probing whether a CRD\nis installed yet) or a proxy/ingress in front of the apiserver will\noften return a plain-text or HTML 404 instead of a JSON `Status`.\nLogging this at `warn` makes routine 404s noisy for no actionable\nreason, and is inconsistent with the parsed-JSON branch right above it,\nwhich already logs at `debug`.\n\nAlso trim the raw body text before using it as the reconstructed\n`Status` message, since these bodies commonly end in a trailing\nnewline (e.g. `\"404 page not found\\n\"`) that otherwise leaks into the\nerror.\n\nCloses #1604\n\nSigned-off-by: anant <170962632+antcybersec@users.noreply.github.com>\n\n* client: fix handle_api_errors doc comment\n\nDrop the \"probably a bug if encountered\" line, which contradicts the new\ninline comment explaining that non-JSON error bodies are routine, and fix\nthe \"someohow\" typo just above it.\n\nSigned-off-by: anant <170962632+antcybersec@users.noreply.github.com>\n\n---------\n\nSigned-off-by: anant <170962632+antcybersec@users.noreply.github.com>\nCo-authored-by: anant <170962632+antcybersec@users.noreply.github.com>\nCo-authored-by: doxxx <doxxx93@gmail.com>",
          "timestamp": "2026-09-29T10:42:33+01:00",
          "tree_id": "cb4de86c8be2b87ad4f4acf3bbc70d46365a3d3e",
          "url": "https://github.com/kube-rs/kube/commit/6752745d6d4cc8b8209c622c9b113a0df52ec294"
        },
        "date": 1790675027095,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mvanhorn@users.noreply.github.com",
            "name": "Matt Van Horn",
            "username": "mvanhorn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd6b7cc312dcc50f8545726def01315575baa58c",
          "message": "Recover watch streams after nested unexpected EOF (#2084)\n\n* fix: recover watch streams after nested unexpected EOF\n\nFixes #1915\n\nSigned-off-by: Matt Van Horn <455140+mvanhorn@users.noreply.github.com>\n\n* fix: keep the eof cause in the watch log and drop the non-watch test\n\nLog the `eof in poll` error with its Debug form so a missing\nclose_notify stays visible in the source chain. Drop the request_stream\ntest, since that path is not changed here.\n\nSigned-off-by: Matt Van Horn <455140+mvanhorn@users.noreply.github.com>\n\n---------\n\nSigned-off-by: Matt Van Horn <455140+mvanhorn@users.noreply.github.com>\nCo-authored-by: Matt Van Horn <455140+mvanhorn@users.noreply.github.com>",
          "timestamp": "2026-09-30T17:27:10+09:00",
          "tree_id": "1c22b18926d0a1eef869b650ecb76cc6f6a16d6a",
          "url": "https://github.com/kube-rs/kube/commit/bd6b7cc312dcc50f8545726def01315575baa58c"
        },
        "date": 1790756885435,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "SebTardif@ncf.ca",
            "name": "Sebastien Tardif",
            "username": "SebTardif"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86b33d7266b856be8f181326a765c38c7175ae87",
          "message": "Surface upgrade HTTP errors as Error::Api (#1984)\n\nA 4xx/5xx on exec/attach/portforward now goes through handle_api_errors, so the Status message is kept instead of a bare ProtocolSwitch status code.\n\nFixes #1405\n\nSigned-off-by: Sebastien Tardif <SebTardif@ncf.ca>",
          "timestamp": "2026-09-30T23:27:59+09:00",
          "tree_id": "9ad92969cab9ff5aab5473230b0368e0dea1a385",
          "url": "https://github.com/kube-rs/kube/commit/86b33d7266b856be8f181326a765c38c7175ae87"
        },
        "date": 1790778543362,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d22d799cce551d07e5301ee4ca994691d9ae7c29",
          "message": "Bump syn to 3 along with darling, prettyplease and educe (#2095)\n\ndarling 0.24 moves to syn 3 and adds NestedMeta::NameValueInvalidExpr, which the printcolumn and scale parsers now report with darling's stored parse error. runtime-macros uses syn 2 full APIs without enabling the feature, so the kube-derive dev-deps turn it on now that darling and prettyplease no longer do. educe 0.8 is also on syn 3 and needs quote 1.0.44, so the quote floor moves up for minimal-versions.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-09-30T14:38:59Z",
          "tree_id": "1197d246dd73643d6e947c956c9f8a3740cf94cb",
          "url": "https://github.com/kube-rs/kube/commit/d22d799cce551d07e5301ee4ca994691d9ae7c29"
        },
        "date": 1790779216526,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "162c73a53568934116a62d63c83dec8f34e0c02d",
          "message": "Box large error payloads to keep kube::Error under 128 bytes (#2096)\n\n`kube::Error` was 136 bytes with all features, over clippy's\n`result_large_err` threshold, and was only silenced by the temporary\n`large-error-ignored` list in clippy.toml. That list does not cover\ndownstream types wrapping `kube::Error` (e.g. examples/secret_syncer.rs).\n\nBox the large payloads at the field level, as already done for\n`Error::Api(Box<Status>)` and `KubeconfigError::Parse`:\n\n- `AuthError::AuthExecParse(Box<serde_saphyr::Error>)`\n- `AuthError::AuthExecRun { out: Box<std::process::Output> }`\n- `Error::ProxyProtocolUnsupported/ProxyProtocolDisabled { proxy_url: Box<Uri> }`\n- `NoProxyError::NoHost { uri: Box<Uri> }`\n- `InferConfigError`'s private `in_cluster` field (not `kubeconfig`, which\n  is the `#[source]` and would otherwise stop downcasting to\n  `KubeconfigError`)\n\n`kube::Error` goes from 136 to 72 bytes (64 with default features), and\nthe kube-runtime error types from 144 to 80. Drop the\n`large-error-ignored` list.\n\nRefs #2081\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-09-30T14:52:43Z",
          "tree_id": "8e627f5f99168eed0b7a3e880df6f1e560b961d6",
          "url": "https://github.com/kube-rs/kube/commit/162c73a53568934116a62d63c83dec8f34e0c02d"
        },
        "date": 1790780040074,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a9789ece01c31101a3564c09faf896841c37c1f9",
          "message": "Fix Retry-After overflow panic in the default retry policy (#2097)\n\nFix Retry-After overflow panic in RetryPolicy\n\nA 429/503/504 with a Retry-After too large for Instant + Duration panicked\nin the default client retry layer. Use tokio::time::Instant with\nchecked_add and fall back to the normal backoff on overflow.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-09-30T19:23:35Z",
          "tree_id": "c5ecb160c0658f9ad132b847ca893b921f99353a",
          "url": "https://github.com/kube-rs/kube/commit/a9789ece01c31101a3564c09faf896841c37c1f9"
        },
        "date": 1790796300567,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "info@accountr.eu",
            "name": "Julius F",
            "username": "daemonfire300"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "885b2648424ddebd6e20bb169c5a98fd925d7e8c",
          "message": "Document predicate pitfalls around deletes and finalizers (#2092)\n\n* docs: predicates, deleted events, finalizers\n\n * Be more verbose/precise\n * Highlight potential pitfalls/incorrect assumptions users might make\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* Update kube-runtime/src/finalizer.rs\n\nCo-authored-by: doxxx <me@doxxx.dev>\nSigned-off-by: Julius F <info@accountr.eu>\n\n* Update kube-runtime/src/utils/predicate.rs\n\nCo-authored-by: doxxx <me@doxxx.dev>\nSigned-off-by: Julius F <info@accountr.eu>\n\n* docs: add suggestion\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n* docs: apply suggestions and highlight when generation predicate is not useful\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\n\n---------\n\nSigned-off-by: Julius Foitzik <info@accountr.eu>\nSigned-off-by: Julius F <info@accountr.eu>\nCo-authored-by: doxxx <me@doxxx.dev>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-10-02T10:58:25Z",
          "tree_id": "4eb84818e05b16e62b7b41fcc84d1e3df4e0362e",
          "url": "https://github.com/kube-rs/kube/commit/885b2648424ddebd6e20bb169c5a98fd925d7e8c"
        },
        "date": 1790938807186,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e9b29f7bd43cc6b22d7079b8bfd8f72895381a60",
          "message": "Warm PR caches from main and avoid k3d API rate limits (#2102)\n\n* Warm PR rust-cache from main\n\nThe test workflow only ran on pull_request, so main never held a\nrust-cache entry and every new PR started cold. Run it on push to main\nand only save the cache there, so PRs restore from main instead of\nfilling the 10GB quota with per-PR entries.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Cancel superseded PR runs in every workflow\n\nAdd concurrency cancellation to clippy, lint and coverage, and key all\ngroups on the PR number instead of head_ref, so fork PRs that share a\nbranch name no longer cancel each other.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Remove unused dev-dependencies\n\nschemars in kube-client, serde-saphyr in kube and backon in examples have no references in their crates.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Fail just test on the first failing step\n\nThe bash recipe had no set -e, so it exited 0 whenever the last command passed, even if an earlier one failed.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Resolve k3s through release channels in k3d setup\n\nsetup-k3d-k3s looks up `version:` through the GitHub releases API anonymously, which intermittently fails with 403 rate limits. With `channel:` k3d resolves the image via update.k3s.io and the API is never called, so the commented-out token is no longer relevant.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Import images into k3d in direct mode\n\nThe default tools-node mode intermittently loses its tarball (ctr: open /k3d/images/...tar: no such file or directory) yet still reports success, so the e2e job later fails with image can't be pulled (k3d-io/k3d#1484). Direct mode loads images straight into the nodes without the intermediate file.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Keep re-runs from cancelling the newest run\n\nA re-run of an older run joins the same concurrency group and, with cancel-in-progress: true, cancels the newest run for the PR. Only cancel on first attempts so re-runs queue instead. The comparison has to be against the string '1'; == 1 evaluates false and disables cancellation altogether.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-10-02T13:19:18Z",
          "tree_id": "dba7069964f82fca9e0318a02509fb7fa6aa609e",
          "url": "https://github.com/kube-rs/kube/commit/e9b29f7bd43cc6b22d7079b8bfd8f72895381a60"
        },
        "date": 1790947214774,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a3804dd82a53b86af76e3a0337fcf8bbeb39df5f",
          "message": "Use local pinning in runner and scheduler tests (#2115)\n\nNightly clippy (1.101.0-nightly 2026-10-19) adds clippy::unnecessary_box_pin to clippy::all, which kube-runtime denies, so these three test sites now fail CI. They are only polled through as_mut(), so pin! is enough.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-10-29T23:16:48Z",
          "tree_id": "fdc415fd5a8a4fe94e7f3b7e30f62ed14f7f326c",
          "url": "https://github.com/kube-rs/kube/commit/a3804dd82a53b86af76e3a0337fcf8bbeb39df5f"
        },
        "date": 1793315896290,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "git@katelyn.world",
            "name": "katelyn martin",
            "username": "cratelyn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "03cdd718890b5302bb26ca84778e31eacbe20b89",
          "message": "feat(client): allow customizable `hyper::rt::Executor` (#2103)\n\n* feat(client): allow customizable `hyper::rt::Executor<F>`\n\nfixes #1775.\n\nin https://github.com/hyperium/hyper-util/pull/166,\n`hyper_util::rt::TokioExecutor` began propagating tracing spans to\nspawned tasks if the `tracing` feature was enabled.\nhttps://github.com/kube-rs/kube/pull/1734 connected this to kube-rs so\nthat this tracing functionality can be enabled in the executor used by a\n`kube_client::Client`. in https://github.com/kube-rs/kube/pull/1972,\nthis was made opt-in.\n\ndifferent tracing subscriber implementations, particularly those that\nexport spans to OpenTelemetry, have different semantics regarding the\nlifecycle of distributed tracing spans, however. this meant that\npropagating spans caused issues for some users, because traces would not\nbe visible until long-lived connections were disposed of. see\nhttps://github.com/kube-rs/kube/issues/1775 for more information.\n\nin hyper-util v0.1.21, spans are no longer propagated to futures spawned\nby `TokioExecutor`, even when the `tracing` feature is active. a new set\nof executors in `hyper_util::rt::tracing` are now available to users\nthat wish to instrument background tasks for a hyper client. see\nhttps://github.com/hyperium/hyper-util/pull/323 for more information.\nsee the module-level docs at\nhttps://docs.rs/hyper-util/latest/hyper_util/rt/tracing/index.html#choosing-an-executor\nfor examples.\n\nas a _temporary_ workaround, hyper-util dependents can enable the\n`rt-tracing-exec-force` feature to preserve the behavior from v0.1.20\nand prior. note that this feature may be removed in the future.\n\nbecause `kube` users should select a `hyper::rt::Executor`\nimplementation that meets their particular needs, this branch introduces\na way to provide an executor to the client builder.\n\n`ClientBuilder<Svc>` can be constructed from a `Config`, via\n`std::convert::TryFrom<T>`. this implementation will continue to use\n`TokioExecutor` as before.\n\nthis branch introduces an additional `TryFrom<(Config, E)>`\nimplementation, for users that wish to propagate the current tracing\nspan to spawned futures, or mark causal relationships between spans.\n\n```rust\n use hyper_util::rt::{CurrentSpanExecutor, TokioExecutor};\n use kube_client::{client::ClientBuilder, config::Config};\n\n #[tokio::main]\n async fn main() {\n     let config = Config::infer().await.unwrap();\n     let executor = CurrentSpanExecutor::new(TokioExecutor::new());\n     let builder = ClientBuilder::try_from((config, executor)).unwrap();\n     let client = builder.build();\n }\n```\n\nas part of this change, the hyper-util version is lifted to v0.1.21, and\nthe hyper version is lifted to 1.9.0. to enable code examples\ndemonstrating this to be added to the crate's documentation, the\n`hyper-util/tracing` feature is enabled for docs.rs builds.\n\n---\n\n**related**\n\n* https://github.com/kube-rs/kube/issues/1775\n* https://github.com/hyperium/hyper/issues/3904\n* https://github.com/hyperium/hyper-util/pull/322\n* https://github.com/hyperium/hyper-util/pull/323\n* https://github.com/hyperium/hyper-util/pull/166\n* https://github.com/kube-rs/kube/pull/1734\n* https://github.com/kube-rs/kube/pull/1972\n\nSigned-off-by: katelyn martin <git@katelyn.world>\n\n* doc(kube): update feature flag comment\n\nhttps://github.com/kube-rs/kube/pull/2103#pullrequestreview-5397177687\n\nSigned-off-by: katelyn martin <git@katelyn.world>\n\n* doc: remove stray \"when\" from Cargo.toml comment\n\nSigned-off-by: katelyn martin <git@katelyn.world>\n\n* doc: add link to `hyper-util::rt::tracing` docs\n\nSigned-off-by: katelyn martin <git@katelyn.world>\n\n---------\n\nSigned-off-by: katelyn martin <git@katelyn.world>\nCo-authored-by: doxxx <doxxx93@gmail.com>",
          "timestamp": "2026-10-30T20:29:14Z",
          "tree_id": "d23a1c16133166e0f1bda8fd79710a9b3593c678",
          "url": "https://github.com/kube-rs/kube/commit/03cdd718890b5302bb26ca84778e31eacbe20b89"
        },
        "date": 1793392216786,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8f9cba700137b5c6810c85d2d8c10eb9a0cd601a",
          "message": "Chore(deps): Update serde-saphyr requirement from 1.0.0 to 2.0.0 (#2114)\n\nUpdates the requirements on [serde-saphyr](https://github.com/bourumir-wyngs/serde-saphyr) to permit the latest version.\n- [Release notes](https://github.com/bourumir-wyngs/serde-saphyr/releases)\n- [Changelog](https://github.com/bourumir-wyngs/serde-saphyr/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/bourumir-wyngs/serde-saphyr/compare/1.0.0...2.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: serde-saphyr\n  dependency-version: 2.0.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-30T21:14:13Z",
          "tree_id": "c12fb22027642a7a69694e65f9e909dcda276682",
          "url": "https://github.com/kube-rs/kube/commit/8f9cba700137b5c6810c85d2d8c10eb9a0cd601a"
        },
        "date": 1793394908025,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9bbdb28d6c88ffbf8c473b0e2928aa9e5e565136",
          "message": "Chore(deps): Update base64 requirement from 0.22.1 to 0.23.1 (#2108)\n\nUpdates the requirements on [base64](https://github.com/marshallpierce/rust-base64) to permit the latest version.\n- [Changelog](https://github.com/marshallpierce/rust-base64/blob/master/RELEASE-NOTES.md)\n- [Commits](https://github.com/marshallpierce/rust-base64/compare/v0.22.1...v0.23.1)\n\n---\nupdated-dependencies:\n- dependency-name: base64\n  dependency-version: 0.23.1\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-10-30T21:36:59Z",
          "tree_id": "859d6d742023b11b1ac6d20006d0cbb90c785a16",
          "url": "https://github.com/kube-rs/kube/commit/9bbdb28d6c88ffbf8c473b0e2928aa9e5e565136"
        },
        "date": 1793396269775,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd537a98b70c4cae1d3c317fe858e07414551c7e",
          "message": "Chore(deps): Update pem requirement from 3.0.1 to 4.0.0 (#2107)\n\nUpdates the requirements on [pem](https://github.com/jcreekmore/pem-rs) to permit the latest version.\n- [Changelog](https://github.com/jcreekmore/pem-rs/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/jcreekmore/pem-rs/compare/v3.0.1...v4.0.0)\n\n---\nupdated-dependencies:\n- dependency-name: pem\n  dependency-version: 4.0.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-10-30T22:01:31Z",
          "tree_id": "302b6bf3d5d949fc791a5b237bc794d2220782ce",
          "url": "https://github.com/kube-rs/kube/commit/bd537a98b70c4cae1d3c317fe858e07414551c7e"
        },
        "date": 1793397756146,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fb0e4846a307f112cc8c4707e1b253322b2fe68e",
          "message": "Chore(deps): Update tokio-tungstenite requirement from 0.29.0 to 0.30.0 (#2038)\n\nUpdates the requirements on [tokio-tungstenite](https://github.com/snapview/tokio-tungstenite) to permit the latest version.\n- [Changelog](https://github.com/snapview/tokio-tungstenite/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/snapview/tokio-tungstenite/compare/v0.29.0...v0.30.0)\n\n---\nupdated-dependencies:\n- dependency-name: tokio-tungstenite\n  dependency-version: 0.30.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-10-30T22:13:34Z",
          "tree_id": "579725c9be3d804595d866e8207d3e33e02ed087",
          "url": "https://github.com/kube-rs/kube/commit/fb0e4846a307f112cc8c4707e1b253322b2fe68e"
        },
        "date": 1793398472064,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9e5299e38f1b08081c25a52873ecf40310971c0",
          "message": "Chore(deps): Update tower-http requirement from 0.6.4 to 0.7.0 (#2019)\n\nUpdates the requirements on [tower-http](https://github.com/tower-rs/tower-http) to permit the latest version.\n- [Release notes](https://github.com/tower-rs/tower-http/releases)\n- [Commits](https://github.com/tower-rs/tower-http/compare/tower-http-0.6.4...tower-http-0.7.0)\n\n---\nupdated-dependencies:\n- dependency-name: tower-http\n  dependency-version: 0.7.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-10-30T22:38:24Z",
          "tree_id": "d8e8c22f177abbc3f3b5cb22941465a8d5d782a0",
          "url": "https://github.com/kube-rs/kube/commit/f9e5299e38f1b08081c25a52873ecf40310971c0"
        },
        "date": 1793399971639,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mvanhorn@users.noreply.github.com",
            "name": "Matt Van Horn",
            "username": "mvanhorn"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "debe79e4a00a86a22fef9d1b483be125f944c178",
          "message": "fix: emit Event::Init when a StreamingList initial watch opens (#2118)\n\nFixes #2110\n\nSigned-off-by: Matt Van Horn <455140+mvanhorn@users.noreply.github.com>\nCo-authored-by: Matt Van Horn <455140+mvanhorn@users.noreply.github.com>\nCo-authored-by: doxxx <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-10-30T22:58:45Z",
          "tree_id": "6d9126a130c422e78e368f6ee1f90f2020497772",
          "url": "https://github.com/kube-rs/kube/commit/debe79e4a00a86a22fef9d1b483be125f944c178"
        },
        "date": 1793401186706,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1f316bb72e40c9e09748cea03a89a2e1b25bbc68",
          "message": "Drop redundant status field from AuthError::AuthExecRun (#2099)\n\n`AuthExecRun` carried `status: ExitStatus` next to `out: Box<Output>`,\nand both construction sites set it to `out.status`. Remove the field and\nread the status from `out` in the error message, which stays the same.\n\nFollow-up to #2096, which already changed this variant for 5.0.0.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-10-30T23:05:46Z",
          "tree_id": "653f271c5ab8a759faad153565066a6e054a401f",
          "url": "https://github.com/kube-rs/kube/commit/1f316bb72e40c9e09748cea03a89a2e1b25bbc68"
        },
        "date": 1793401611263,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "gabor@materialize.com",
            "name": "Gábor E. Gévay",
            "username": "ggevay"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "80de5bf5174e1c444fa0cd901aa2878776351936",
          "message": "Expose `hyper-timeout`'s `reset_reader_on_write` config (#2111)\n\nExpose hyper-timeout's reset_reader_on_write config\n\nSigned-off-by: Gabor Gevay <gabor@materialize.com>\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-10-31T09:00:01Z",
          "tree_id": "f539a5bad2814eb30dd2731d7b04154f0f97e745",
          "url": "https://github.com/kube-rs/kube/commit/80de5bf5174e1c444fa0cd901aa2878776351936"
        },
        "date": 1793437263020,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "tremwil@gmail.com",
            "name": "William Tremblay",
            "username": "tremwil"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4610180667161d2ead83e96f3e4e6d2bd6ff8b79",
          "message": "fix(config): populate missing impersonation headers (#2116)\n\n* fix(config): populate impersonate_user_extra headers\n\nSigned-off-by: William Tremblay <tremwil@gmail.com>\n\n* fix(config): populate impersonate-uid header\n\nSigned-off-by: William Tremblay <tremwil@gmail.com>\n\n* fix(config): percent-encode impersonate-extra keys\n\nSigned-off-by: William Tremblay <tremwil@gmail.com>\n\n* fix(config): fix typo in percent-encode set, add roundtrip test\n\nSigned-off-by: William Tremblay <tremwil@gmail.com>\n\n---------\n\nSigned-off-by: William Tremblay <tremwil@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-10-31T09:07:27Z",
          "tree_id": "75d52c35d9c27a84a662652c19cc4eb30a286602",
          "url": "https://github.com/kube-rs/kube/commit/4610180667161d2ead83e96f3e4e6d2bd6ff8b79"
        },
        "date": 1793437710319,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b19476355428deffec0281278372ea34944a9df3",
          "message": "update k8s-openapi to 0.29 (#2120)\n\n* update k8s-openapi to 0.29\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* undo self-breakage of justfile\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* fix compile errors\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* undo more dmg\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* actually no this is right\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* remove old k8s_if_ge_1_33 checks\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* account for two sets of types\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n---------\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-10-31T16:14:58Z",
          "tree_id": "b16c39d3638971347cb221a2d1b02fb5dc6caf01",
          "url": "https://github.com/kube-rs/kube/commit/b19476355428deffec0281278372ea34944a9df3"
        },
        "date": 1793463353184,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "28e3d13a7290ade6204666580fc98df1a556c6f6",
          "message": "Attach the event cache test to a different object (#2123)\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-10-31T16:27:03Z",
          "tree_id": "a265cf7fcd2936a67f50c92333f491933aadb599",
          "url": "https://github.com/kube-rs/kube/commit/28e3d13a7290ade6204666580fc98df1a556c6f6"
        },
        "date": 1793464074455,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "212d7181df3bd5bf41f1b16247119bd74a968166",
          "message": "Remove deprecated alias for EventFlated (#2124)\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-10-31T20:42:25Z",
          "tree_id": "c4268b6ad395755081d470d315a126b5fee1b710",
          "url": "https://github.com/kube-rs/kube/commit/212d7181df3bd5bf41f1b16247119bd74a968166"
        },
        "date": 1793479409194,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "committer": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "distinct": true,
          "id": "54a3128acbd51aae51bf5c4af4e1d19146fc66bd",
          "message": "release 5.0.0",
          "timestamp": "2026-11-01T16:13:19Z",
          "tree_id": "e16a2a624db57a99f1231c71ab1b88d8fb2bf66f",
          "url": "https://github.com/kube-rs/kube/commit/54a3128acbd51aae51bf5c4af4e1d19146fc66bd"
        },
        "date": 1793549785172,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "p-alik@users.noreply.github.com",
            "name": "Alexei Pastuchov",
            "username": "p-alik"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9ad462c0920687c688e15fbf78c58d8bab6d337b",
          "message": "kube-core: add generic owner-reference and finalizer helpers (#2048)\n\n* kube-core: add generic owner-reference and finalizer helpers\n\nAdds set_owner_reference/set_controller_reference/has_owner_reference\nand ResourceExt::has_finalizer/add_finalizer/remove_finalizer, ported\nfrom controller-runtime's controllerutil, so that reconcilers no\nlonger need to hand-roll scan-and-mutate logic for these common\nmetadata patterns.\n\nCloses kube-rs/kube#428\n\nSigned-off-by: Alexei Pastuchov <info@maximka.de>\n\n* examples: add owner_finalizer_demo exercising the new kube-core helpers\n\nRuns set_controller_reference/AlreadyOwnedError and\nadd_finalizer/remove_finalizer against a real apiserver, verifying\nowner-reference conflict detection, garbage-collector cascade delete,\nand finalizer-blocked deletion end to end.\n\nSigned-off-by: Alexei Pastuchov <info@maximka.de>\n\n* examples: mention owner_finalizer_demo in examples/README.md\n\nSigned-off-by: Alexei Pastuchov <info@maximka.de>\n\n* kube-core: make finalizer helpers free functions\n\nMove has_finalizer/add_finalizer/remove_finalizer out of ResourceExt\ninto a new kube_core::finalizers module, re-exported from the crate\nroot like the owner-reference helpers. ResourceExt is blanket-impl'd\nfor every Resource, so new methods on it collide (E0034) with\ndownstream extension traits that already define these names.\n\nAlso document that the helpers only mutate the object in memory and\npoint reconcilers at kube_runtime::finalizer, which persists the\nfinalizer before any work starts.\n\nSigned-off-by: Alexei Pastuchov <info@maximka.de>\n\n* kube-core: expose finalizer helpers as a FinalizerExt trait\n\nReplace the has_finalizer/add_finalizer/remove_finalizer free functions\nwith a FinalizerExt extension trait, blanket-impl'd for every Resource\nand re-exported from the crate root, so users can import a single trait\nand call the helpers as methods.\n\nThe trait is deliberately separate from ResourceExt and not part of\nkube::prelude, so it only comes into scope when imported explicitly and\ndoes not collide with downstream extension traits defining the same\nmethod names.\n\nSigned-off-by: Alexei Pastuchov <info@maximka.de>\n\n* kube-core: expose owner helpers as an OwnerRefExt trait\n\nMove free functions has_owner_reference, set_owner_reference and\nset_controller_reference to methods on the trait OwnerRefExt, which\nis implemented for every Resource with the controlled object as receiver.\nOwnerRefExt is not exported by kube::prelude.\n\nSigned-off-by: Alexei Pastuchov <info@maximka.de>\n\n---------\n\nSigned-off-by: Alexei Pastuchov <info@maximka.de>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-11-01T20:58:01Z",
          "tree_id": "4d5e858e9a68733398f07bba363a6808a1a46d64",
          "url": "https://github.com/kube-rs/kube/commit/9ad462c0920687c688e15fbf78c58d8bab6d337b"
        },
        "date": 1793566746022,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2be5a96c2ce8b37fd1545969bc70ec1e4a78df50",
          "message": "Chore(deps): Update rstest requirement from 0.27.0 to 0.28.0 (#2133)\n\nUpdates the requirements on [rstest](https://github.com/la10736/rstest) to permit the latest version.\n- [Release notes](https://github.com/la10736/rstest/releases)\n- [Changelog](https://github.com/la10736/rstest/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/la10736/rstest/compare/v0.27.0...v0.28.0)\n\n---\nupdated-dependencies:\n- dependency-name: rstest\n  dependency-version: 0.28.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-02T09:54:42Z",
          "tree_id": "f5eb8ae42fd31b6174f1d3f1221e5e3c1488e152",
          "url": "https://github.com/kube-rs/kube/commit/2be5a96c2ce8b37fd1545969bc70ec1e4a78df50"
        },
        "date": 1793613355570,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "Eirik A",
            "username": "clux"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "39a9c2608164900ff3e8f9208d9fe6b9ebe639b8",
          "message": "bump msrv to 1.95 (#2134)\n\n* bump msrv to 1.95\n\nrequired for parking_lot 0.13\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* try trixie\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* back to bookworm\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n* clippy\n\nSigned-off-by: clux <sszynrae@gmail.com>\n\n---------\n\nSigned-off-by: clux <sszynrae@gmail.com>",
          "timestamp": "2026-11-02T22:02:38+09:00",
          "tree_id": "b110b79378e5cc755d1b339ff835622dea0cd7d0",
          "url": "https://github.com/kube-rs/kube/commit/39a9c2608164900ff3e8f9208d9fe6b9ebe639b8"
        },
        "date": 1793624627035,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d956e12ae744ed81b4acd58df0d0cc6d91210983",
          "message": "Chore(deps): Update parking_lot requirement from 0.12.0 to 0.13.0 (#2132)\n\nUpdates the requirements on [parking_lot](https://github.com/Amanieu/parking_lot) to permit the latest version.\n- [Release notes](https://github.com/Amanieu/parking_lot/releases)\n- [Changelog](https://github.com/Amanieu/parking_lot/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/Amanieu/parking_lot/compare/parking_lot-v0.12.4...parking_lot-v0.13.0)\n\n---\nupdated-dependencies:\n- dependency-name: parking_lot\n  dependency-version: 0.13.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>\nCo-authored-by: doxxx <doxxx93@gmail.com>",
          "timestamp": "2026-11-02T13:06:46Z",
          "tree_id": "4b86f7b57f56ddc4b9b12d0399bd4356d28d03bc",
          "url": "https://github.com/kube-rs/kube/commit/d956e12ae744ed81b4acd58df0d0cc6d91210983"
        },
        "date": 1793624869235,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "p-alik@users.noreply.github.com",
            "name": "Alexei Pastuchov",
            "username": "p-alik"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1fa58766fc3bd7e4e959edeac54d10ef413598a5",
          "message": "kube-client: report dropped log stream connections as UnexpectedEof (#2127)\n\nTurns out `Client::request_stream` was hiding useful error information.\nWhen a log stream connection dropped, callers got a generic\n`io::Error::other` with no way to tell what happened.\n\nNow request_stream reuses the error classification from request_events.\nDropped connections show up as `io::ErrorKind::UnexpectedEof`, so the\ncaller can check `e.kind()` directly and resume with `since_time`.\nWatch behaviour unchanged.\n\nFixes #1075\n\nSigned-off-by: Alexei Pastuchov <info@maximka.de>\nCo-authored-by: doxxx <doxxx93@gmail.com>",
          "timestamp": "2026-11-04T09:09:36Z",
          "tree_id": "40eccb942162b9795cdfa3f30e090a11d0d81b24",
          "url": "https://github.com/kube-rs/kube/commit/1fa58766fc3bd7e4e959edeac54d10ef413598a5"
        },
        "date": 1793783466265,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e737551c7ec21a73b91ec947b8bd921bc68e95ef",
          "message": "Round down LogParams::since_time to the second (#2136)\n\njiff's default HalfExpand rounding sent 10.7s as 11s, so logs written in the rest of that second were skipped. Round down instead, matching client-go and the pre-jiff chrono behaviour.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-11-04T09:43:44Z",
          "tree_id": "d2180193e49891cd9703b7fbda2951cca3ce432c",
          "url": "https://github.com/kube-rs/kube/commit/e737551c7ec21a73b91ec947b8bd921bc68e95ef"
        },
        "date": 1793785514400,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "764294cdcd92a8a1490b4e127a28afaba8c9fb09",
          "message": "Fall back to the status code when Status::reason is not a known reason (#2139)\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-11-05T13:15:48Z",
          "tree_id": "23a4af87a44871e65d48082827ba304d677fd1a5",
          "url": "https://github.com/kube-rs/kube/commit/764294cdcd92a8a1490b4e127a28afaba8c9fb09"
        },
        "date": 1793884635665,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "p-alik@users.noreply.github.com",
            "name": "Alexei Pastuchov",
            "username": "p-alik"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4edd4d600822bf42e2b078683e3dba4fa7a6bde4",
          "message": "kube-client: introduce delete_opt (#2137)\n\nLike delete, delete_opt provides a possibility to determine if deletion\nis ongoing, completed or failed. But for a missing object it returns\nNone instead of an error.\n\nAs proposed in #1107 delete_opt returns\n* Some(Left(obj)): deletion has started\n* Some(Right(status)): the object was removed straight away\n* None: the object was already gone\n* Err: any other error, including precondition conflicts from\n  DeleteParams\n\nTest coverage by four mock-client tests.\nexamples/secret_syncer.rs cleanup now calls delete_opt instead of\nignoring the 404.\n\nSigned-off-by: Alexei Pastuchov <info@maximka.de>\nCo-authored-by: doxxx <doxxx93@gmail.com>",
          "timestamp": "2026-11-05T16:29:24Z",
          "tree_id": "68dda9fd0e6dd10bfa4f07c30f33658f2530e918",
          "url": "https://github.com/kube-rs/kube/commit/4edd4d600822bf42e2b078683e3dba4fa7a6bde4"
        },
        "date": 1793896250812,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "info@orangecms.org",
            "name": "Jiji Freya Daniel Maslowski",
            "username": "orangecms"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "12a544c83b18efbcd2e5d706998813b38b0cc210",
          "message": "fix parse error messages for LabelSelectorRequirement into Expression (#2143)\n\nThe second 'In' looks like a copy-paste error, fixed to mitigate confusion.\n\nMake clear that an expression operator might also be missing, because the\ndeserializer in k8s-openapi would turn it into an empty string:\n<https://github.com/Arnavion/k8s-openapi/blob/ec1be51e4ca5fbb3254ef91d978f1b97fab004b5/src/v1_37/apimachinery/pkg/apis/meta/v1/label_selector_requirement.rs#L70>\n\nSigned-off-by: Jiji Freya Daniel Maslowski <info@orangecms.org>",
          "timestamp": "2026-11-05T16:30:34Z",
          "tree_id": "0715de746d3287fe7b46d7eaba608343c3e5327a",
          "url": "https://github.com/kube-rs/kube/commit/12a544c83b18efbcd2e5d706998813b38b0cc210"
        },
        "date": 1793896318028,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "660c438cbf8335347f4647116998ea2934f8529f",
          "message": "Show missing feature requirements on kube-client items in docs (#2141)\n\n* Show the ws feature requirement on ws-only kube-client re-exports\n\nAttachedProcess, TerminalSize, Portforwarder and UpgradeConnectionError were\ndocumented as needing only the client feature on docs.rs, in kube-client,\nin kube, or both.\n\nSame-crate inlined re-exports only pick up doc(cfg) from the pub use, so\nannotate those. The kube facade only sees a plain #[cfg] on the item\ndefinition (docs.rs passes --cfg docsrs to rustdoc, not to rustc for\ndependencies), so gate the items themselves rather than only their module.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Export Ephemeral without the ws feature\n\nThe trait and the Api ephemeral container methods it bounds are not ws-gated,\nonly its re-export was. Move it to the ungated re-export so it can be named\nwithout ws, and so kube and kube-client docs agree it needs only client.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Show the oauth and ws feature requirement on OAuthError and Api::portforward\n\nOAuthError lived in an oauth-gated module without an item-level cfg, so the\nkube re-export showed client only. The portforward Api impl and the Portforward\nimpl for Pod lacked the doc(cfg) that the attach and exec impls carry, so\nkube-client showed no ws banner on Api::portforward.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-11-05T16:34:22Z",
          "tree_id": "c6ffa07950ade283b8fee69e6b907935e4d5de09",
          "url": "https://github.com/kube-rs/kube/commit/660c438cbf8335347f4647116998ea2934f8529f"
        },
        "date": 1793896544924,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21494befcc2b81acfaa1c64becc55d979baaaf64",
          "message": "Make kube-client modules visible to rustfmt (#2145)\n\n* Make kube-client modules visible to rustfmt\n\nDeclare feature-gated modules outside the cfg macros so cargo fmt can follow their source files. Preserve the macros' cfg and doc(cfg) attributes on every declaration and keep the re-exports and Result alias in the macros.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Format kube-client modules with nightly rustfmt\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-11-06T17:19:37+09:00",
          "tree_id": "c7ef87c78a83a5fce2fb8829e9a776b816d980ee",
          "url": "https://github.com/kube-rs/kube/commit/21494befcc2b81acfaa1c64becc55d979baaaf64"
        },
        "date": 1793953242091,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "690b1ce1ce998aab9936ce21c7a1743e699efad1",
          "message": "Match NO_PROXY against the apiserver instead of the proxy (#2144)\n\nNO_PROXY was matched against the proxy URI instead of the cluster URL,\nand a host matcher without a port never matched a target whose port\ncomes from the scheme. Match against the cluster URL and let a matcher\nwithout a port match any port.\n\nFixes #2142\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-11-06T20:21:44+09:00",
          "tree_id": "0cb4565d69ad632c7edeec26abd2082c5b508c8f",
          "url": "https://github.com/kube-rs/kube/commit/690b1ce1ce998aab9936ce21c7a1743e699efad1"
        },
        "date": 1793964171196,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f0b9c4430119b1d2844879a5534560e2aa3e02fc",
          "message": "Fix nightly clippy and rustdoc warnings (#2146)\n\nMove the test modules in tls.rs and params.rs below the prod code so nightly\nclippy's items_after_test_module stops firing. Fix the 30 unresolved intra-doc\nlinks across the published crates, and make the doc job and `just doc` document\nthe whole workspace minus e2e and kube-examples with\nrustdoc::broken_intra_doc_links denied.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-11-06T22:33:32+09:00",
          "tree_id": "4bff3cdcb98c0cc8337f3e08226a56f082e360b0",
          "url": "https://github.com/kube-rs/kube/commit/f0b9c4430119b1d2844879a5534560e2aa3e02fc"
        },
        "date": 1793972072376,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cf0a4087689989261e8acb9d6efa3327910563fa",
          "message": "Use reflect_shared in shared stream Controller doc examples (#2138)\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-11-11T11:35:43Z",
          "tree_id": "76d959937b7c01f0cbdfa04120d155918ee5f7a2",
          "url": "https://github.com/kube-rs/kube/commit/cf0a4087689989261e8acb9d6efa3327910563fa"
        },
        "date": 1794397042277,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "224f8434b48139f0bce9b587965ec8b6e618b4a7",
          "message": "Bound watch startup with the watcher idle timeout (#2149)\n\nFixes #2148\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-11-11T11:43:16Z",
          "tree_id": "a18192cd0b17dc34c11c6163bdaefcaba0e5895c",
          "url": "https://github.com/kube-rs/kube/commit/224f8434b48139f0bce9b587965ec8b6e618b4a7"
        },
        "date": 1794397529551,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b659d267efea057ef23222720a7eeab7b331461a",
          "message": "Merge untagged enums of unit enums into a single structural enum (#2098)\n\n* Merge untagged enums of plain enums into a single enum in structural schemas\n\nAn untagged enum whose variants all wrap plain (unit) enums is generated\nby schemars as an anyOf of string enums, which Kubernetes rejects as\nnon-structural. StructuralSchemaRewriter now merges such anyOf branches\ninto one enum of the shared type, dropping branch descriptions and\nduplicate values. Any other anyOf is left untouched.\n\nFixes #1622\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Collapse enum unions with a plain branch and unwrap their Option wrapper\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-11-11T21:17:37+09:00",
          "tree_id": "6945ea3ce4917a202a214945837bbb05799557a4",
          "url": "https://github.com/kube-rs/kube/commit/b659d267efea057ef23222720a7eeab7b331461a"
        },
        "date": 1794399517301,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniil.grigorev.dev@gmail.com",
            "name": "Danil Grigorev",
            "username": "Danil-Grigorev"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b970938d0a96b5a71e292b181f1a8217127d70be",
          "message": "Propagate delete events in shared streams (#1673)",
          "timestamp": "2026-11-11T23:24:39+09:00",
          "tree_id": "e11aeec48b7b427669c287e1d7cbb375fa31a1a5",
          "url": "https://github.com/kube-rs/kube/commit/b970938d0a96b5a71e292b181f1a8217127d70be"
        },
        "date": 1794407127971,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "116661525+hugoponthieu@users.noreply.github.com",
            "name": "Hugo Ponthieu",
            "username": "hugoponthieu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91a67c884ba39f8b16ad85e15272b48a25e120d8",
          "message": "Wait for pod resize (#1922)\n\n* feat(runtime): wait for pod resize completion\n\nSigned-off-by: Hugo Ponthieu <hugoponthieu@proton.me>\n\n* feat(examples): demonstrate waiting for pod resize\n\nSigned-off-by: Hugo Ponthieu <hugoponthieu@proton.me>\n\n* feat(runtime): wait for init container resize\n\nSigned-off-by: Hugo Ponthieu <hugoponthieu@proton.me>\n\n* feat(runtime): compare quantity with parsed values\n\nSigned-off-by: Hugo Ponthieu <hugoponthieu@proton.me>\n\n* feat(runtime): resize check condition presence on pod\n\nSigned-off-by: Hugo Ponthieu <hugoponthieu@proton.me>\n\n---------\n\nSigned-off-by: Hugo Ponthieu <hugoponthieu@proton.me>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-11-11T23:24:36Z",
          "tree_id": "1a401a96124d79f6524270285119717ffe73c04d",
          "url": "https://github.com/kube-rs/kube/commit/91a67c884ba39f8b16ad85e15272b48a25e120d8"
        },
        "date": 1794439537982,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kylekosic@gmail.com",
            "name": "Kyle Kosic",
            "username": "kykosic"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d207fbc1b5ba9cfbb718d2651bae22131b153d6c",
          "message": "fix: correct eviction deleteOptions key (#2152)\n\nfix(kube-core): send eviction deleteOptions under its API field name\n\nRequest::evict built the Eviction body with the key `delete_options`.\nThe Eviction API field is `deleteOptions`, so the apiserver dropped it\nas an unknown field and every eviction ignored its preconditions,\ngracePeriodSeconds, dryRun and propagationPolicy. With a UID\nprecondition, a controller holding a stale view could evict a\nrecreated pod of the same name.\n\nRename the key and add a test that asserts the serialized body.\n\nSigned-off-by: Kyle Kosic <kyle@river.ai>",
          "timestamp": "2026-11-12T11:11:52Z",
          "tree_id": "f5e25e1bcbab0a19649cfdea3ab247da6917699b",
          "url": "https://github.com/kube-rs/kube/commit/d207fbc1b5ba9cfbb718d2651bae22131b153d6c"
        },
        "date": 1794481966863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "committer": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "distinct": true,
          "id": "c1decf9c415561f877b51325ada024b0b8139eac",
          "message": "release 5.1.0",
          "timestamp": "2026-11-12T11:14:25Z",
          "tree_id": "070250f775939d17d944caf3648adae7b52d4ba1",
          "url": "https://github.com/kube-rs/kube/commit/c1decf9c415561f877b51325ada024b0b8139eac"
        },
        "date": 1794482256811,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andreas.metsala@dalinjun.com",
            "name": "Andreas Metsälä",
            "username": "verokarhu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e0961a12c228b2024b161c4bd1a8ce6a6894af69",
          "message": "move tokio's signal feature to kube-runtime (#2161)\n\nSigned-off-by: Andreas Metsälä <andreas.metsala@dalinjun.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-11-21T10:42:08Z",
          "tree_id": "23505c93d4f4015b59dd48fe513b09be1408eb39",
          "url": "https://github.com/kube-rs/kube/commit/e0961a12c228b2024b161c4bd1a8ce6a6894af69"
        },
        "date": 1795257851619,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5744361ca54e60a5104aa472d90721f0a479b225",
          "message": "Use tokio::time::Instant for the predicate filter TTL (#2140)\n\nPredicateFilter's TTL cache used std::time::Instant, so it ignored\ntokio::time::pause/advance. Switch it and the remaining std Instant users\n(ResetTimerBackoff, ReloadingVerifier, an auth test) to tokio::time::Instant,\nand disallow std::time::Instant via clippy so it does not creep back.\n\nThe TTL eviction test now runs with paused time and expires the entry\nvia tokio::time::advance instead of a real sleep.\n\nPart of #840\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-11-21T10:48:29Z",
          "tree_id": "b9b77fae06b42525fa8868648bc88924f0269f1b",
          "url": "https://github.com/kube-rs/kube/commit/5744361ca54e60a5104aa472d90721f0a479b225"
        },
        "date": 1795258147051,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6f9fddb246804bad9c2d9d9f7b989c8d2a4e6652",
          "message": "Accept socks5h proxy URLs (#2153)\n\nRoute socks5h to the existing SocksV5 connector. hyper-util's SocksV5 already resolves hostnames on the proxy, so socks5 and socks5h behave the same, matching Go's net/http.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-11-21T11:19:30Z",
          "tree_id": "a7b2118bc4beefc28fd7b1a354fd70db90175b0f",
          "url": "https://github.com/kube-rs/kube/commit/6f9fddb246804bad9c2d9d9f7b989c8d2a4e6652"
        },
        "date": 1795260019927,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andreas.metsala@dalinjun.com",
            "name": "Andreas Metsälä",
            "username": "verokarhu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "df9ea51bc71c7de240919b1e0cfb9ec1bcab265d",
          "message": "scope hyper-rustls's native-tokio feature to oauth and oidc (#2163)\n\nSigned-off-by: Andreas Metsälä <andreas.metsala@dalinjun.com>",
          "timestamp": "2026-11-23T11:12:00Z",
          "tree_id": "cd509f32a5937eeaefb410a1107921754695b46f",
          "url": "https://github.com/kube-rs/kube/commit/df9ea51bc71c7de240919b1e0cfb9ec1bcab265d"
        },
        "date": 1795432367234,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8fa058eda75f3883b02c75614d940c0998c824b",
          "message": "Skip removed objects in ReflectHandle instead of stalling (#2151)\n\n* Skip removed objects in ReflectHandle instead of stalling\n\nWhen a received ObjectRef no longer resolved in the store, poll_next\nreturned Pending without a registered waker, so the handle stopped\nreading. Its unread refs then filled the shared buffer and blocked the\nroot reflector. Skip such refs and poll the receiver again.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Correct the Dispatcher comment on events without active receivers\n\nWith await_active(false), async-broadcast returns an error when only the\ninactive receiver exists, and broadcast ignores it, so the event is\ndropped rather than buffered.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-11-23T13:05:48Z",
          "tree_id": "238a2149819474b9c8acc348bbb25361a68e7417",
          "url": "https://github.com/kube-rs/kube/commit/d8fa058eda75f3883b02c75614d940c0998c824b"
        },
        "date": 1795439199017,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "daniil.grigorev.dev@gmail.com",
            "name": "Danil Grigorev",
            "username": "Danil-Grigorev"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6a339634fa81c1c68b5b3f289d4dd1699279a740",
          "message": "attach id for ReflectHandle to eliminate drop clash chance (#2162)\n\n* attach id for ReflectHandle to eliminate drop clash chance\n\nSigned-off-by: Danil-Grigorev <daniil.grigorev.dev@gmail.com>\n\n* move subscriber id logic to separate package\n\nSigned-off-by: Danil Grigorev <daniil.grigorev.dev@gmail.com>\n\n* clippy fixes\n\nSigned-off-by: Danil Grigorev <daniil.grigorev.dev@gmail.com>\n\n* fmt fixes\n\nSigned-off-by: Danil-Grigorev <daniil.grigorev.dev@gmail.com>\n\n---------\n\nSigned-off-by: Danil-Grigorev <daniil.grigorev.dev@gmail.com>\nSigned-off-by: Danil Grigorev <daniil.grigorev.dev@gmail.com>",
          "timestamp": "2026-11-23T14:25:04Z",
          "tree_id": "b34381ee01eb8f344aab35b94ce302ce687f893d",
          "url": "https://github.com/kube-rs/kube/commit/6a339634fa81c1c68b5b3f289d4dd1699279a740"
        },
        "date": 1795443951845,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andreas.metsala@dalinjun.com",
            "name": "Andreas Metsälä",
            "username": "verokarhu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54278b033e6a71dc8df802f8a26b5f6a65e0d66b",
          "message": "disable hostname crate on unsupported targets (#2166)\n\nSigned-off-by: Andreas Metsälä <andreas.metsala@dalinjun.com>",
          "timestamp": "2026-11-24T11:26:46Z",
          "tree_id": "eab2173aa49e7788b342bb8b5c86db5903a4831a",
          "url": "https://github.com/kube-rs/kube/commit/54278b033e6a71dc8df802f8a26b5f6a65e0d66b"
        },
        "date": 1795519658059,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andreas.metsala@dalinjun.com",
            "name": "Andreas Metsälä",
            "username": "verokarhu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6ed29aa029a5d9231e4e21ec1478f6e73b47c243",
          "message": "bump async-broadcast version to wasm-compatible one (#2167)\n\nSigned-off-by: Andreas Metsälä <andreas.metsala@dalinjun.com>",
          "timestamp": "2026-11-24T11:50:23Z",
          "tree_id": "ae86f6bd2ec9768e778ab5ad106ab7993b495aa4",
          "url": "https://github.com/kube-rs/kube/commit/6ed29aa029a5d9231e4e21ec1478f6e73b47c243"
        },
        "date": 1795521066606,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andreas.metsala@dalinjun.com",
            "name": "Andreas Metsälä",
            "username": "verokarhu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e127c011e76d154f4edb99d8c7812f1f97bbc665",
          "message": "disable tokio signal on platforms that are not supported by it (#2168)\n\nSigned-off-by: Andreas Metsälä <andreas.metsala@dalinjun.com>",
          "timestamp": "2026-11-24T19:40:57Z",
          "tree_id": "949ea3bcc76faa6feae36e8650662040398a707a",
          "url": "https://github.com/kube-rs/kube/commit/e127c011e76d154f4edb99d8c7812f1f97bbc665"
        },
        "date": 1795549311303,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bc27fdc58380d8ba78347145999193e00fe1b030",
          "message": "Merge commit from fork\n\nWhen root certificates are configured, install a certificate store that\nholds only those certificates instead of adding them to the store that\nSslConnector::builder loads from OpenSSL's default verify paths. This\nmatches the rustls-tls path and client-go. Without configured roots the\ndefault verify paths are still used.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-11-24T21:23:12Z",
          "tree_id": "ad30f295fe678979e985bdaf1553f9aadc5976fa",
          "url": "https://github.com/kube-rs/kube/commit/bc27fdc58380d8ba78347145999193e00fe1b030"
        },
        "date": 1795555434366,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "committer": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "distinct": true,
          "id": "1ee3fa83430941e75615c21474f5ab1a244202cd",
          "message": "release 5.2.0",
          "timestamp": "2026-11-24T21:29:40Z",
          "tree_id": "1e691ded98a42e1941df0d09688f2d8c0193256c",
          "url": "https://github.com/kube-rs/kube/commit/1ee3fa83430941e75615c21474f5ab1a244202cd"
        },
        "date": 1795555950350,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "andreas.metsala@dalinjun.com",
            "name": "Andreas Metsälä",
            "username": "verokarhu"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1579115091cb2a69800ad323736aa2db3ec9dfbf",
          "message": "upgrade ahash to 0.8.14 (#2174)\n\nSigned-off-by: Andreas Metsälä <andreas.metsala@dalinjun.com>",
          "timestamp": "2026-11-25T19:54:28Z",
          "tree_id": "6b9b06724b6d2f40306071be70612f9a9566a04a",
          "url": "https://github.com/kube-rs/kube/commit/1579115091cb2a69800ad323736aa2db3ec9dfbf"
        },
        "date": 1795636512868,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1de148cca436a266c9e2b90336b68e14cf58413f",
          "message": "Keep exec plugin env and args out of AuthExecRun errors (#2172)\n\n* Keep exec plugin env and args out of AuthExecRun errors\n\nAuthExecRun.cmd for exec plugins was built with Command's Debug output,\nwhich on Unix prints every variable set with env()/envs() as\nKEY=\"value\". A failing exec plugin therefore put the kubeconfig exec env\nvalues and KUBERNETES_EXEC_INFO (cluster CA data, extension config) into\nthe error's Display and Debug, and from there into logs. The gcp\nauth-provider cmd-path error included cmd-args the same way.\n\nName only the configured program in both places, as client-go does for\nexec plugins. Args are left out since some plugins take tokens as\narguments.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Split the AuthExecRun regression test per call site\n\nOne test per site, so a regression in one does not hide the other.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-11-25T22:05:21Z",
          "tree_id": "737053781909d3975c7d8564a70d2bc40fdf1e1c",
          "url": "https://github.com/kube-rs/kube/commit/1de148cca436a266c9e2b90336b68e14cf58413f"
        },
        "date": 1795644372509,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "63845775+aloneangel45@users.noreply.github.com",
            "name": "Aloneangel20",
            "username": "aloneangel45"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "45bb874b3737d43dca7e4bd61cef85e5614a1f1d",
          "message": "schema: hoist uniform scalar type from anyOf branches (#2165)\n\n* fix(schema): hoist uniform scalar type from anyOf branches\n\nSigned-off-by: aloneangel45 <aloneangel45@users.noreply.github.com>\n\n* fix(schema): clear metadata on hoisted anyOf branches and add docs\n\nSigned-off-by: aloneangel45 <aloneangel45@users.noreply.github.com>\n\n---------\n\nSigned-off-by: aloneangel45 <aloneangel45@users.noreply.github.com>\nCo-authored-by: aloneangel45 <aloneangel45@users.noreply.github.com>\nCo-authored-by: doxxx <doxxx93@gmail.com>",
          "timestamp": "2026-11-26T09:58:07+09:00",
          "tree_id": "97d0dfecf9103bd07fb0088e705573fa55b37359",
          "url": "https://github.com/kube-rs/kube/commit/45bb874b3737d43dca7e4bd61cef85e5614a1f1d"
        },
        "date": 1795654722294,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "kai@proximabio.com",
            "name": "Kai Wohlfahrt",
            "username": "kwohlfahrt"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b5747ab0672af0e21b3118c7835a173f56d1e094",
          "message": "fix(runtime): fix graceful shutdown before store is ready (#2183)\n\n* fix(runtime): fix graceful shutdown before store is ready\n\nFixes #2176. Adds a unit test for the runner behaviour, and a top-level\nregression test for the issue reproducer.\n\nSigned-off-by: Kai Wohlfahrt <kai@proximabio.com>\n\n* test(runtime): test tasks started during shutdown\n\nThis was previously broken as `slots.len()` was only computed at the\nstart of the poll, instead of on every loop.\n\nSigned-off-by: Kai Wohlfahrt <kai@proximabio.com>\n\n* Clarify what graceful_shutdown_on does to the watches\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: Kai Wohlfahrt <kai@proximabio.com>\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-12-01T00:39:30+09:00",
          "tree_id": "ab88c1891d6d636a8108d7b55ac72cadfe9de2a4",
          "url": "https://github.com/kube-rs/kube/commit/b5747ab0672af0e21b3118c7835a173f56d1e094"
        },
        "date": 1796053262924,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5abc4991d2151a179b6ca13fcb37fb6926b411b3",
          "message": "Return errors instead of panicking when parsing Duration (#2187)\n\nf64::from_str accepts a sign on every number, so \"1s-1s\" reached\nDuration::mul_f64 with a negative value and panicked. Values too large\nfor std::time::Duration also panicked in mul_f64 or in +=. Since\nDeserialize goes through FromStr, a CR field holding such a string\npanicked the watcher while decoding.\n\nReject a sign before any number other than the leading one, as Go's\ntime.ParseDuration does, and use try_from_secs_f64 and checked_add.\nTwo variants are added to the non_exhaustive ParseError.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-12-01T09:54:07Z",
          "tree_id": "bc24a25c68d624a664b9b0582a9bc88e7964729c",
          "url": "https://github.com/kube-rs/kube/commit/5abc4991d2151a179b6ca13fcb37fb6926b411b3"
        },
        "date": 1796118905680,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e4fac1b5d5d6c438ac7d8ba9d1ca4482d2a6c9f3",
          "message": "Fix exec and attach hangs after the switch to simplex pipes (#2185)\n\n* Close exec output pipes on every exit and fix join() with untaken streams\n\nSince #2059 the stdout/stderr pipes are SimplexStream halves, which do\nnot close the pipe on drop. The message loop shut the writers down only\non its normal exit, so after an error, abort() or a drop of\nAttachedProcess a stdout reader never saw EOF. join() relied on dropping\nuntaken readers to unblock the task, which no longer works, bringing\nback the #1978 deadlock. join() also dropped the status receiver first,\nso a successful command returned Err(SendStatus).\n\nOwn the writers through a guard that shuts them down on drop, drain\nuntaken readers in join() instead of dropping them, and keep the status\nreceiver alive until the task ends. Document that dropping the stdin\nwriter does not send EOF; shutdown() does.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Fix exec join() stdin close and cancellation, ignore unwanted status\n\njoin() shut stdin down even when stdin was not requested. On\nv4.channel.k8s.io that closes the whole connection, so output that had\nnot arrived yet was lost while join() returned Ok. Only close stdin when\nit was requested.\n\njoin() moved the task handle out before awaiting it, so dropping the\njoin() future (a timeout or select!) detached the task instead of\naborting it. Keep the handle in AttachedProcess while awaiting.\n\nA caller that took the status future and dropped it still got\nErr(SendStatus) for a successful command. The status is an optional\nnotification, so ignore the send failure.\n\nDocument that taken stdout/stderr readers must be read to the end and\nthat the stdin writer does not notice when the process ends.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Shut down exec stdin explicitly in pod_cp and pod_shell examples\n\nDropping the stdin writer does not send EOF. pod_shell left the remote\nsh waiting after local EOF, and pod_cp dropped the AttachedProcess right\nafter writing, which aborts the transfer. Shut stdin down and, in\npod_cp, join() before moving on.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-12-01T10:28:57Z",
          "tree_id": "8d46c38065c1d28e49f42b3379104685bb24300b",
          "url": "https://github.com/kube-rs/kube/commit/e4fac1b5d5d6c438ac7d8ba9d1ca4482d2a6c9f3"
        },
        "date": 1796120990037,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pan93412@gmail.com",
            "name": "Yi-Jyun Pan",
            "username": "pan93412"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2b3ca6ccb273be6736067db2b29d18b3aa5aec55",
          "message": "core: validate and encode object name properly (#2179)\n\n* core: validate and encode properly\n\nSigned-off-by: Yi-Jyun Pan <me@pan93.com>\n\n* core: don't encode subresource name\n\nSigned-off-by: Yi-Jyun Pan <me@pan93.com>\n\n---------\n\nSigned-off-by: Yi-Jyun Pan <me@pan93.com>",
          "timestamp": "2026-12-02T15:25:51Z",
          "tree_id": "5ef0b479eaba84b2393a75c1553848f14a65fd17",
          "url": "https://github.com/kube-rs/kube/commit/2b3ca6ccb273be6736067db2b29d18b3aa5aec55"
        },
        "date": 1796225214353,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "21fde4bc6564ae41a7575c7c3c91eaaaac5ccf5b",
          "message": "Forward all ListParams query parameters in delete_collection (#2186)\n\n* Forward all ListParams query parameters in delete_collection\n\nRequest::delete_collection only sent fieldSelector and labelSelector,\nso limit, continue, resourceVersion and resourceVersionMatch were\ndropped and the apiserver deleted every matching object. Validate and\npopulate the query the same way as Request::list, which matches\nclient-go sending the full ListOptions.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Ignore empty continue token when building list query\n\nListParams::populate_qp treated continue_token(\"\") as a token, so it\nsent only continue= and dropped resourceVersion/resourceVersionMatch.\nThe apiserver treats an empty continue as unset, so an Exact list or\ndelete_collection lost its snapshot. Only a non-empty token now takes\nprecedence over the version parameters.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>",
          "timestamp": "2026-12-02T16:41:49Z",
          "tree_id": "0e23a01e35f2744495a3838e02c253eaf8f42d7d",
          "url": "https://github.com/kube-rs/kube/commit/21fde4bc6564ae41a7575c7c3c91eaaaac5ccf5b"
        },
        "date": 1796229769315,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "49699333+dependabot[bot]@users.noreply.github.com",
            "name": "dependabot[bot]",
            "username": "dependabot[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6028088226918902603a171677d3c43e293e84c5",
          "message": "Chore(deps): Update rstest requirement from 0.28.0 to 0.29.0 (#2182)\n\nUpdates the requirements on [rstest](https://github.com/la10736/rstest) to permit the latest version.\n- [Release notes](https://github.com/la10736/rstest/releases)\n- [Changelog](https://github.com/la10736/rstest/blob/master/CHANGELOG.md)\n- [Commits](https://github.com/la10736/rstest/compare/v0.28.0...v0.29.0)\n\n---\nupdated-dependencies:\n- dependency-name: rstest\n  dependency-version: 0.29.0\n  dependency-type: direct:production\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-02T16:42:06Z",
          "tree_id": "584ed74ea97f461b340b40569e40de3f513153ab",
          "url": "https://github.com/kube-rs/kube/commit/6028088226918902603a171677d3c43e293e84c5"
        },
        "date": 1796229777438,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194619,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715088,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578023,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381202,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519220,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799021,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797302,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518628,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189035,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298836,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865000,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298020,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853452,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895000,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058021,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "matthewjhamrick@gmail.com",
            "name": "Matt Hamrick",
            "username": "diminishedprime"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d7ae199cb0e6eb0f71379d93a2a15b69dea54438",
          "message": "fix(runtime): wake all readers waiting on a store's readiness (#2184)\n\nSigned-off-by: Matt Hamrick <matthewjhamrick@gmail.com>",
          "timestamp": "2026-12-03T18:45:55Z",
          "tree_id": "36e080f023646fec5cf56b02e97c09f05de57e86",
          "url": "https://github.com/kube-rs/kube/commit/d7ae199cb0e6eb0f71379d93a2a15b69dea54438"
        },
        "date": 1796323612734,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194723,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715192,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578025,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381306,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519324,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799023,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797406,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518732,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189037,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298940,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865104,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298022,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853556,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895104,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058023,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "me@pan93.com",
            "name": "Yi-Jyun Pan",
            "username": "pan93412"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ca441a45717c0280f642125b702bbe9c5d50cdc0",
          "message": "client: close idle connections without further requests (#2188)\n\nConfigure a Tokio timer for the default hyper-util connection pool so\nexpired idle connections are evicted even when no new requests arrive.\n\nSigned-off-by: Yi-Jyun Pan <me@pan93.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-12-04T19:14:04Z",
          "tree_id": "fcce4f746308c6858c979d1e173a663f5ed663be",
          "url": "https://github.com/kube-rs/kube/commit/ca441a45717c0280f642125b702bbe9c5d50cdc0"
        },
        "date": 1796411719537,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194723,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715192,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578025,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381306,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519324,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799023,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797406,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518732,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189037,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298940,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865104,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298022,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853556,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895104,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058023,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "doxxx93@gmail.com",
            "name": "doxxx",
            "username": "doxxx93"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2edfb04c2302f0843d3608938252c86bf4e700d8",
          "message": "Release pending scheduler items in FIFO order (#2173)\n\n* Release pending scheduler items in FIFO order\n\nWith a concurrency limit and sustained load, held messages were picked\nin HashSet iteration order, so keys in early buckets were picked again\nand again while others never ran. Keep the canonical pending messages\nin a VecDeque and take the oldest takeable one, like client-go's\nworkqueue. The HashSet now only holds the queue's copies for lookups.\n\nThis also fixes hold() keeping the queue's copy instead of the\ncanonical message from `scheduled`, which released an older version of\na message that had been replaced by an earlier request.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Test scheduler release order directly\n\nReplace the timing-based runner test with a scheduler test that checks\nthe order held messages are released in, including a requeued message\ngoing to the back of the line. On main the requeued key is released\nagain first.\n\nDrop the lossy Clone test, which guarded a property main already had.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Cover more pending paths in scheduler tests\n\nRun the soonest-version test through both ways a message becomes\npending: hold(), and hold_unless with a predicate that refuses it.\n\nExtend the release-order test so that a refused message at the front\nof pending does not block the ones behind it, and a message that is\ndue but not pending yet waits behind the pending ones.\n\nEach of these survived a mutation before (swapped push_pending\narguments, checking only the front, checking the queue first).\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Describe which reason a merged ReconcileRequest keeps\n\n\"Only the first reason is stored\" was not what the scheduler does: a\nrequest that is due no later than the scheduled one replaces it,\nreason included, and requests for an already pending object are\ndropped.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n* Split scheduler test cases with rstest\n\nRun the hold() and refusing hold_unless() paths as separate rstest cases, and assert the first release on its own so the expected order only lists what comes after the requeue.\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\n\n---------\n\nSigned-off-by: doxxx93 <doxxx93@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-12-05T09:50:01Z",
          "tree_id": "0ff35469e1beace4bb0cae5a95314bc4a4ea8509",
          "url": "https://github.com/kube-rs/kube/commit/2edfb04c2302f0843d3608938252c86bf4e700d8"
        },
        "date": 1796464292541,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194723,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715192,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578025,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381306,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519324,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799023,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797406,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518732,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189037,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298940,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865104,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298022,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853556,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895104,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058023,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "committer": {
            "email": "sszynrae@gmail.com",
            "name": "clux",
            "username": "clux"
          },
          "distinct": true,
          "id": "24f900ab1dc4f0372bc6fa9ebf17f93590a23026",
          "message": "release 5.3.0",
          "timestamp": "2026-12-05T18:27:51Z",
          "tree_id": "40a0e9874c3924b1326f3a5058dd8a5275c201b2",
          "url": "https://github.com/kube-rs/kube/commit/24f900ab1dc4f0372bc6fa9ebf17f93590a23026"
        },
        "date": 1796495315649,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194723,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715192,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578025,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381306,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519324,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799023,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797406,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518732,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189037,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298940,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865104,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298022,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853556,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895104,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058023,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "simon@swine.de",
            "name": "Christian Simon",
            "username": "simonswine"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5bb9cab313edacde5242169204b859354b786180",
          "message": "fix(core): Handle null verbs in aggregated API discovery (#2194)\n\nHandle null collections in aggregated API discovery\n\nSigned-off-by: Christian Simon <simon@swine.de>",
          "timestamp": "2026-12-16T20:15:32Z",
          "tree_id": "c3670d2ea7f4901ef6dfa7aaff07379515767bda",
          "url": "https://github.com/kube-rs/kube/commit/5bb9cab313edacde5242169204b859354b786180"
        },
        "date": 1797452231565,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194739,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715208,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578025,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381306,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519324,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799023,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797406,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518732,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189037,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298940,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865104,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298022,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853556,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895104,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058023,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "82106086+Otterpohl@users.noreply.github.com",
            "name": "Tristan Otterpohl",
            "username": "Otterpohl"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e80cf52a1f6b67e3172a0b9c1d68b7111223040e",
          "message": "fix(oidc): trim trailing slash from idp-issuer-url before building the discovery URL (#2203)\n\n* fix(oidc): trim trailing slash from idp-issuer-url before building the discovery URL\n\nAn idp-issuer-url configured with a trailing slash produced a discovery\nURL like https://host//.well-known/openid-configuration, which IdPs such\nas Dex answer with 404, breaking id-token refresh. Trim exactly one\ntrailing slash, matching client-go's strings.TrimSuffix behavior.\n\nFixes kube-rs/kube#2202\n\nSigned-off-by: Tristan Otterpohl <tristan.otterpohl@outlook.com>\n\n* fix(oidc): shorten discovery URL comments per review\n\nSigned-off-by: Tristan Otterpohl <tristan.otterpohl@outlook.com>\n\n---------\n\nSigned-off-by: Tristan Otterpohl <tristan.otterpohl@outlook.com>",
          "timestamp": "2026-12-30T09:58:44Z",
          "tree_id": "0555a7e39939a2561ad8c0b96227cf59b55f0f1f",
          "url": "https://github.com/kube-rs/kube/commit/e80cf52a1f6b67e3172a0b9c1d68b7111223040e"
        },
        "date": 1798624835786,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194739,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715208,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578025,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381306,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519324,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799023,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797406,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518732,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189037,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298940,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865104,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298022,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853556,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895104,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058023,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "48749100+jjongguet@users.noreply.github.com",
            "name": "Kyeongmin Kim",
            "username": "jjongguet"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26cebc7d652bd32284c9fca3dadf9f7ec3fd65b4",
          "message": "fix(runtime): require non-empty ingress list for LB wait conditions (#2200)\n\nSigned-off-by: jjongguet <digzect@gmail.com>",
          "timestamp": "2026-12-30T10:02:33Z",
          "tree_id": "b6186b01daac4aaa0342b5e202bc3f427fa4c2b5",
          "url": "https://github.com/kube-rs/kube/commit/26cebc7d652bd32284c9fca3dadf9f7ec3fd65b4"
        },
        "date": 1798625007486,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194739,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715208,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578025,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381306,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519324,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799023,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797406,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518732,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189037,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298940,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865104,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298022,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853556,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895104,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058023,
            "unit": "allocations"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "48749100+jjongguet@users.noreply.github.com",
            "name": "Kyeongmin Kim",
            "username": "jjongguet"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ea6bd87e331768b0c3dfe51942ba1a5c75403c8b",
          "message": "fix(config): return InvalidData on odd-byte UTF-16 kubeconfig (#2201)\n\nfix(config): return InvalidData instead of panicking on odd-byte UTF-16 kubeconfig\n\nSigned-off-by: jjongguet <digzect@gmail.com>\nCo-authored-by: Eirik A <sszynrae@gmail.com>",
          "timestamp": "2026-12-30T10:10:43Z",
          "tree_id": "e546bc38d3401fc1f978727e1645e4bbd10568c5",
          "url": "https://github.com/kube-rs/kube/commit/ea6bd87e331768b0c3dfe51942ba1a5c75403c8b"
        },
        "date": 1798625504834,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "init_listwatch - peak_bytes",
            "value": 55194739,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - total_allocated",
            "value": 76715208,
            "unit": "bytes"
          },
          {
            "name": "init_listwatch - alloc_count",
            "value": 578025,
            "unit": "allocations"
          },
          {
            "name": "steady_state - peak_bytes",
            "value": 71381306,
            "unit": "bytes"
          },
          {
            "name": "steady_state - total_allocated",
            "value": 109519324,
            "unit": "bytes"
          },
          {
            "name": "steady_state - alloc_count",
            "value": 799023,
            "unit": "allocations"
          },
          {
            "name": "relist - peak_bytes",
            "value": 99797406,
            "unit": "bytes"
          },
          {
            "name": "relist - total_allocated",
            "value": 174518732,
            "unit": "bytes"
          },
          {
            "name": "relist - alloc_count",
            "value": 1189037,
            "unit": "allocations"
          },
          {
            "name": "init_without_modify - peak_bytes",
            "value": 141298940,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - total_allocated",
            "value": 205865104,
            "unit": "bytes"
          },
          {
            "name": "init_without_modify - alloc_count",
            "value": 1298022,
            "unit": "allocations"
          },
          {
            "name": "init_with_modify - peak_bytes",
            "value": 134853556,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - total_allocated",
            "value": 162895104,
            "unit": "bytes"
          },
          {
            "name": "init_with_modify - alloc_count",
            "value": 1058023,
            "unit": "allocations"
          }
        ]
      }
    ]
  }
}