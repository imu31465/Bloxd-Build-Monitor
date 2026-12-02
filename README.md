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
| bloxd.io | 2026-12-03T00:31:50+09:00 | 31brog.767ccb17 | `bundles/bloxd.io/main.js` · 3.64 MB · `d4e06b1ea31d…` |
| preprod.bloxd.io | 2026-12-03T00:31:51+09:00 | rnibpp.06cc369f | `bundles/preprod.bloxd.io/main.js` · 3.66 MB · `57509d6c4d0a…` |
| staging.bloxd.io | 2026-12-03T00:32:56+09:00 | 31brog.767ccb17 | `bundles/staging.bloxd.io/main.js` · 3.64 MB · `d4e06b1ea31d…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/31brog.main.767ccb17.js
  - file: `bundles/bloxd.io/main.js` · 3,821,206 bytes (3.64 MB)
  - sha256: `d4e06b1ea31d1ec435b9c26921225e8e300e4c95680e38e9ae4d60f7b72c7af4`
  - archived build files: 792 (56.51 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.58 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/rnibpp.main.06cc369f.js
  - file: `bundles/preprod.bloxd.io/main.js` · 3,837,235 bytes (3.66 MB)
  - sha256: `57509d6c4d0af52bfdc1ecbdfcee1c1dd9effa4a614db9212a41418e5667bd5d`
  - archived build files: 815 (57.92 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.42 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/31brog.main.767ccb17.js
  - file: `bundles/staging.bloxd.io/main.js` · 3,821,206 bytes (3.64 MB)
  - sha256: `d4e06b1ea31d1ec435b9c26921225e8e300e4c95680e38e9ae4d60f7b72c7af4`
  - archived build files: 792 (56.51 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.58 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
