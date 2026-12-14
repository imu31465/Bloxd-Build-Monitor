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
| bloxd.io | 2026-12-14T23:22:56+09:00 | bvbs3a.145410a6 | `bundles/bloxd.io/main.js` · 3.99 MB · `7a8500280cf4…` |
| preprod.bloxd.io | 2026-12-14T23:22:56+09:00 | li2brt.08939313 | `bundles/preprod.bloxd.io/main.js` · 4.02 MB · `78d8b33c440d…` |
| staging.bloxd.io | 2026-12-14T23:24:00+09:00 | bvbs3a.145410a6 | `bundles/staging.bloxd.io/main.js` · 3.99 MB · `7a8500280cf4…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/bvbs3a.main.145410a6.js
  - file: `bundles/bloxd.io/main.js` · 4,181,798 bytes (3.99 MB)
  - sha256: `7a8500280cf4958e3f430dd28b88947a8a1641bc0d470e3eef7f72d6d450d0b2`
  - archived build files: 758 (54.36 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.47 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/li2brt.main.08939313.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,211,744 bytes (4.02 MB)
  - sha256: `78d8b33c440d18f8be9fd291f70a0f395b76af127a248cd1aad044fdcadd8b55`
  - archived build files: 770 (54.81 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.59 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/bvbs3a.main.145410a6.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,181,798 bytes (3.99 MB)
  - sha256: `7a8500280cf4958e3f430dd28b88947a8a1641bc0d470e3eef7f72d6d450d0b2`
  - archived build files: 758 (54.36 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.47 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
