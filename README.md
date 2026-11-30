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
| bloxd.io | 2026-12-01T00:51:53+09:00 | rsoc6a.fa9d956b | `bundles/bloxd.io/main.js` · 3.44 MB · `c955b69951d3…` |
| preprod.bloxd.io | 2026-12-01T00:51:53+09:00 | u1vbvt.471173eb | `bundles/preprod.bloxd.io/main.js` · 3.48 MB · `46bc75c84cbc…` |
| staging.bloxd.io | 2026-12-01T00:53:09+09:00 | rsoc6a.fa9d956b | `bundles/staging.bloxd.io/main.js` · 3.44 MB · `c955b69951d3…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/rsoc6a.main.fa9d956b.js
  - file: `bundles/bloxd.io/main.js` · 3,604,345 bytes (3.44 MB)
  - sha256: `c955b69951d38f18cf4d2e1faf57a8f0eca96c52af191f360e5d2c1bb1eb07ae`
  - archived build files: 770 (54.40 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (17.68 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/u1vbvt.main.471173eb.js
  - file: `bundles/preprod.bloxd.io/main.js` · 3,644,094 bytes (3.48 MB)
  - sha256: `46bc75c84cbce772db6b83816479e28bf12eaf62101904091aefef08ace43048`
  - archived build files: 776 (55.02 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (18.18 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/rsoc6a.main.fa9d956b.js
  - file: `bundles/staging.bloxd.io/main.js` · 3,604,345 bytes (3.44 MB)
  - sha256: `c955b69951d38f18cf4d2e1faf57a8f0eca96c52af191f360e5d2c1bb1eb07ae`
  - archived build files: 770 (54.40 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (17.68 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
