# Bloxd Build Monitor

Latest Bloxd build per environment, detected by the external Cloudflare Worker in `cloudflare/` (one poll per minute). GitHub Actions is dispatched only when a bundle changes; its built-in schedule is a six-hour fallback.
Every bundle is beautified and archived under stable logical paths: main.js, main.css, chunks/js/<chunk-id-or-name>.js, and matching CSS paths. Original CDN file names, URLs, and hashes are retained in .monitor-state.json.
This keeps each Webpack chunk on the same Git path across builds, so GitHub shows a normal file modification instead of delete/add. Every build update is a new commit; previous build snapshots remain accessible in Git history and are never squashed or force-pushed.
`CHANGES.md` summarizes the latest update and links to fixed diff reports (`changes/added.md`, `changes/removed.md`, `changes/changed.md` + `changes/changed/part-NNN.md`) and the cumulative build log (`HISTORY.md`).
Each report is updated in place on every build and links directly to immutable GitHub file diffs, hunk anchors, and before/after source lines; JavaScript comparison masks only two-character identifiers.

## Reports & History

- [`CHANGES.md`](CHANGES.md) — Latest build update summary
- [`changes/added.md`](changes/added.md) — Newly added bundle files and code insertions
- [`changes/removed.md`](changes/removed.md) — Removed bundle files and code deletions
- [`changes/changed.md`](changes/changed.md) — Paginated index of all fine-grained code modifications (`changes/changed/part-NNN.md`)
- [`HISTORY.md`](HISTORY.md) — Cumulative history of all detected builds across environments
- [`wasm/`](wasm/README.md) — Per-build WebAssembly analysis of every `.wasm` module referenced by the bundle (sections, imports/exports, function statistics)

| Environment | Checked at (JST) | Build | Main bundle |
|---|---|---|---|
| bloxd.io | 2026-12-05T02:35:49+09:00 | 03psyh.04fd175c | `bundles/bloxd.io/main.js` · 3.82 MB · `c9edf6f9c80d…` |
| preprod.bloxd.io | 2026-12-05T02:36:45+09:00 | tjvbl.ddc90569 | `bundles/preprod.bloxd.io/main.js` · 3.73 MB · `f5f9e34b34fb…` |
| staging.bloxd.io | 2026-12-05T02:36:46+09:00 | 03psyh.04fd175c | `bundles/staging.bloxd.io/main.js` · 3.82 MB · `c9edf6f9c80d…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/03psyh.main.04fd175c.js
  - file: `bundles/bloxd.io/main.js` · 4,000,786 bytes (3.82 MB)
  - sha256: `c9edf6f9c80da089edbb29915a4ba4eae837e95680d922ce7946cdac1feca821`
  - archived build files: 819 (58.60 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.53 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/tjvbl.main.ddc90569.js
  - file: `bundles/preprod.bloxd.io/main.js` · 3,910,337 bytes (3.73 MB)
  - sha256: `f5f9e34b34fb23aa40ddf280710d053beb2ead6dc62d1ebd117464273206ec2f`
  - archived build files: 819 (58.54 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.53 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/03psyh.main.04fd175c.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,000,786 bytes (3.82 MB)
  - sha256: `c9edf6f9c80da089edbb29915a4ba4eae837e95680d922ce7946cdac1feca821`
  - archived build files: 819 (58.60 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.53 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
