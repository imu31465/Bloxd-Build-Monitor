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
| bloxd.io | 2026-12-16T01:14:48+09:00 | bgtm8b.a4ed267c | `bundles/bloxd.io/main.js` · 4.04 MB · `1c3f93439284…` |
| preprod.bloxd.io | 2026-12-16T01:14:49+09:00 | f5x29.8b65fa83 | `bundles/preprod.bloxd.io/main.js` · 4.10 MB · `96f59b856fa8…` |
| staging.bloxd.io | 2026-12-16T01:15:35+09:00 | bgtm8b.a4ed267c | `bundles/staging.bloxd.io/main.js` · 4.04 MB · `1c3f93439284…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/bgtm8b.main.a4ed267c.js
  - file: `bundles/bloxd.io/main.js` · 4,240,272 bytes (4.04 MB)
  - sha256: `1c3f9343928440b6a034393c8d3dbba6d1b0c102ac7f2726080c619f84bd2a7c`
  - archived build files: 793 (55.38 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.59 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/f5x29.main.8b65fa83.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,301,715 bytes (4.10 MB)
  - sha256: `96f59b856fa8f7d8e60396e136f13a01be523ca787236e1ab3283d8e7046f9c6`
  - archived build files: 810 (56.29 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.71 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/bgtm8b.main.a4ed267c.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,240,272 bytes (4.04 MB)
  - sha256: `1c3f9343928440b6a034393c8d3dbba6d1b0c102ac7f2726080c619f84bd2a7c`
  - archived build files: 793 (55.38 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.59 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
