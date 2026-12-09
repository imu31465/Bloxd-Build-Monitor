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
| bloxd.io | 2026-12-10T00:49:16+09:00 | pj3onf.6e808522 | `bundles/bloxd.io/main.js` · 3.86 MB · `1d8009436825…` |
| preprod.bloxd.io | 2026-12-10T00:49:16+09:00 | 8wx45.6e265ffb | `bundles/preprod.bloxd.io/main.js` · 3.96 MB · `6f0d6dd3f949…` |
| staging.bloxd.io | 2026-12-10T00:50:08+09:00 | pj3onf.6e808522 | `bundles/staging.bloxd.io/main.js` · 3.86 MB · `1d8009436825…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/pj3onf.main.6e808522.js
  - file: `bundles/bloxd.io/main.js` · 4,045,027 bytes (3.86 MB)
  - sha256: `1d80094368251db61ed664a77cbe772eac712bf135c1979b11153e415a3de659`
  - archived build files: 831 (58.88 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.10 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/8wx45.main.6e265ffb.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,154,161 bytes (3.96 MB)
  - sha256: `6f0d6dd3f94940ca18185e451333cefaf143b6e05c287e306b0f1f750f850b9c`
  - archived build files: 836 (59.38 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.28 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/pj3onf.main.6e808522.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,045,027 bytes (3.86 MB)
  - sha256: `1d80094368251db61ed664a77cbe772eac712bf135c1979b11153e415a3de659`
  - archived build files: 831 (58.88 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.10 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
