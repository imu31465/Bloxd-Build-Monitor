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
| bloxd.io | 2026-12-09T00:41:49+09:00 | i61msn.7a9e44af | `bundles/bloxd.io/main.js` · 3.87 MB · `6ed970be727a…` |
| preprod.bloxd.io | 2026-12-09T00:41:51+09:00 | i61msn.7a9e44af | `bundles/preprod.bloxd.io/main.js` · 3.87 MB · `6ed970be727a…` |
| staging.bloxd.io | 2026-12-09T00:41:52+09:00 | i61msn.7a9e44af | `bundles/staging.bloxd.io/main.js` · 3.87 MB · `6ed970be727a…` |

## Main bundle details

- **bloxd.io** — source: https://bloxd.io/static/js/i61msn.main.7a9e44af.js
  - file: `bundles/bloxd.io/main.js` · 4,058,252 bytes (3.87 MB)
  - sha256: `6ed970be727adc41e2b59ad932bbed61b42b9b618c3da63423f218d536221da2`
  - archived build files: 831 (58.93 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.10 MB total) — [wasm/bloxd.io/](wasm/bloxd.io/index.md)
- **preprod.bloxd.io** — source: https://preprod.bloxd.io/static/js/i61msn.main.7a9e44af.js
  - file: `bundles/preprod.bloxd.io/main.js` · 4,058,252 bytes (3.87 MB)
  - sha256: `6ed970be727adc41e2b59ad932bbed61b42b9b618c3da63423f218d536221da2`
  - archived build files: 831 (58.93 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.10 MB total) — [wasm/preprod.bloxd.io/](wasm/preprod.bloxd.io/index.md)
- **staging.bloxd.io** — source: https://staging.bloxd.io/static/js/i61msn.main.7a9e44af.js
  - file: `bundles/staging.bloxd.io/main.js` · 4,058,252 bytes (3.87 MB)
  - sha256: `6ed970be727adc41e2b59ad932bbed61b42b9b618c3da63423f218d536221da2`
  - archived build files: 831 (58.93 MB total, full manifest in `.monitor-state.json`)
  - wasm modules: 12 (19.10 MB total) — [wasm/staging.bloxd.io/](wasm/staging.bloxd.io/index.md)
