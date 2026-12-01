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
| bloxd.io | 2026-12-02T00:21:36+09:00 | 2goem.1258214c | `bundles/bloxd.io/main.js` · 3.51 MB · `79c81bac0eea…` |
| preprod.bloxd.io | 2026-12-02T00:21:37+09:00 | pvr3rl.a3e107be | `bundles/preprod.bloxd.io/main.js` · 3.61 MB · `5e893aec3504…` |
| staging.bloxd.io | 2026-12-02T00:22:27+09:00 | 2goem.1258214c | `bundles/staging.bloxd.io/main.js` · 3.51 MB · `79c81bac0eea…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/2goem.main.1258214c.js
  - file: `bundles/bloxd.io/main.js` · 3,675,801 bytes (3.51 MB)
  - sha256: `79c81bac0eea6fd4edf6e8e64167072c3e77cd51219737f9e4ed9cc501faf72e`
  - archived build files: 776 (55.09 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.18 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/pvr3rl.main.a3e107be.js
  - file: `bundles/preprod.bloxd.io/main.js` · 3,785,606 bytes (3.61 MB)
  - sha256: `5e893aec350469317835792da7328c0f461db246023e40e02dfe062cd443fc1a`
  - archived build files: 792 (56.51 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.58 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/2goem.main.1258214c.js
  - file: `bundles/staging.bloxd.io/main.js` · 3,675,801 bytes (3.51 MB)
  - sha256: `79c81bac0eea6fd4edf6e8e64167072c3e77cd51219737f9e4ed9cc501faf72e`
  - archived build files: 776 (55.09 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.18 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
