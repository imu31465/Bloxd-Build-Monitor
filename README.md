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
| bloxd.io | 2026-12-10T21:19:44+09:00 | usu52f.2792ba6c | `bundles/bloxd.io/main.js` · 3.96 MB · `28693773b5dc…` |
| preprod.bloxd.io | 2026-12-10T21:20:35+09:00 | 8wx45.6e265ffb | `bundles/preprod.bloxd.io/main.js` · 3.96 MB · `6f0d6dd3f949…` |
| staging.bloxd.io | 2026-12-10T21:20:36+09:00 | usu52f.2792ba6c | `bundles/staging.bloxd.io/main.js` · 3.96 MB · `28693773b5dc…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/usu52f.main.2792ba6c.js
  - file: `bundles/bloxd.io/main.js` · 4,154,517 bytes (3.96 MB)
  - sha256: `28693773b5dca5dc3c2d05186ad4c5297f483517e700197e77681733d5bd7163`
  - archived build files: 836 (59.32 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.28 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/8wx45.main.6e265ffb.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,154,161 bytes (3.96 MB)
  - sha256: `6f0d6dd3f94940ca18185e451333cefaf143b6e05c287e306b0f1f750f850b9c`
  - archived build files: 836 (59.38 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.28 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/usu52f.main.2792ba6c.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,154,517 bytes (3.96 MB)
  - sha256: `28693773b5dca5dc3c2d05186ad4c5297f483517e700197e77681733d5bd7163`
  - archived build files: 836 (59.32 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.28 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
