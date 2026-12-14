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
| bloxd.io | 2026-12-15T07:40:09+09:00 | v5qzeo.0542a4bb | `bundles/bloxd.io/main.js` · 4.03 MB · `e343660b792c…` |
| preprod.bloxd.io | 2026-12-15T07:40:46+09:00 | wzxp2c.0107583b | `bundles/preprod.bloxd.io/main.js` · 4.05 MB · `e95419de4c0c…` |
| staging.bloxd.io | 2026-12-15T07:40:46+09:00 | v5qzeo.0542a4bb | `bundles/staging.bloxd.io/main.js` · 4.03 MB · `e343660b792c…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/v5qzeo.main.0542a4bb.js
  - file: `bundles/bloxd.io/main.js` · 4,228,484 bytes (4.03 MB)
  - sha256: `e343660b792c290122075ebbf618808e60e6fc934ac39d84937099bf50963266`
  - archived build files: 793 (55.39 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.59 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/wzxp2c.main.0107583b.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,249,566 bytes (4.05 MB)
  - sha256: `e95419de4c0c810c01b95db876f454cd0c7ceea50c1cb26650d7125962e953e7`
  - archived build files: 793 (55.37 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.59 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/v5qzeo.main.0542a4bb.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,228,484 bytes (4.03 MB)
  - sha256: `e343660b792c290122075ebbf618808e60e6fc934ac39d84937099bf50963266`
  - archived build files: 793 (55.39 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.59 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
