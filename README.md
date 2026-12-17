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
| bloxd.io | 2026-12-18T01:10:00+09:00 | awn0ps.888c7eee | `bundles/bloxd.io/main.js` · 4.14 MB · `c0a01a9d1663…` |
| preprod.bloxd.io | 2026-12-18T01:10:01+09:00 | kq0h7.48001e13 | `bundles/preprod.bloxd.io/main.js` · 4.16 MB · `0ada10e5f2f0…` |
| staging.bloxd.io | 2026-12-18T01:11:05+09:00 | awn0ps.888c7eee | `bundles/staging.bloxd.io/main.js` · 4.14 MB · `c0a01a9d1663…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/awn0ps.main.888c7eee.js
  - file: `bundles/bloxd.io/main.js` · 4,341,574 bytes (4.14 MB)
  - sha256: `c0a01a9d1663d0c60de210ffc793b8c641b5a52156b765d60c232903ab7f6599`
  - archived build files: 820 (57.44 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.86 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/kq0h7.main.48001e13.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,362,192 bytes (4.16 MB)
  - sha256: `0ada10e5f2f0b028e2d52b02e4cdc8a87e141b138a2cf4f7bf5f2bdefb89c164`
  - archived build files: 813 (57.41 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.91 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/awn0ps.main.888c7eee.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,341,574 bytes (4.14 MB)
  - sha256: `c0a01a9d1663d0c60de210ffc793b8c641b5a52156b765d60c232903ab7f6599`
  - archived build files: 820 (57.44 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.86 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
