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
| bloxd.io | 2026-12-19T01:30:53+09:00 | wnn0nb.b9159c50 | `bundles/bloxd.io/main.js` · 4.17 MB · `189fea212940…` |
| preprod.bloxd.io | 2026-12-19T01:30:54+09:00 | wnn0nb.b9159c50 | `bundles/preprod.bloxd.io/main.js` · 4.17 MB · `189fea212940…` |
| staging.bloxd.io | 2026-12-19T01:31:19+09:00 | wnn0nb.b9159c50 | `bundles/staging.bloxd.io/main.js` · 4.17 MB · `189fea212940…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/wnn0nb.main.b9159c50.js
  - file: `bundles/bloxd.io/main.js` · 4,377,008 bytes (4.17 MB)
  - sha256: `189fea212940d63bd0bd6c9d90fba86bca6b8d16c469e786b8b2463cd8f6f57c`
  - archived build files: 817 (57.58 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.95 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/wnn0nb.main.b9159c50.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,377,008 bytes (4.17 MB)
  - sha256: `189fea212940d63bd0bd6c9d90fba86bca6b8d16c469e786b8b2463cd8f6f57c`
  - archived build files: 817 (57.58 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.95 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/wnn0nb.main.b9159c50.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,377,008 bytes (4.17 MB)
  - sha256: `189fea212940d63bd0bd6c9d90fba86bca6b8d16c469e786b8b2463cd8f6f57c`
  - archived build files: 817 (57.58 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.95 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
