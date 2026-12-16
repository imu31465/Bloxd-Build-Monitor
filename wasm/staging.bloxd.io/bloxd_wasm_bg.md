# WASM module: `bloxd_wasm_bg`

> environment **staging.bloxd.io** · build `awn0ps.888c7eee` · analyzed 2026-12-17T02:47:01+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_bg.8518d86d27d6ef10e8d9.wasm
> 396,814 bytes (387.5 KB) · sha256 `7074ae63d6c9ec38…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 396,710 → 396,814 bytes (+104)
- data bytes 13,614 → 13,718
- name-section module id `f4c82efd262414a8.2509` → `37335357b6dddaf0.2509` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/159 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `cannot modify the panic hook from a panicking threado`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`
- removed embedded strings: `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/`; `cannot modify the panic hook from a panicking thread;`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 391 / 6 |
| Exports / imports | 159 / 6 |
| Code bytes (function bodies) | 379,675 (370.8 KB) |
| Total local variables | 3,637 |
| Instructions (scanable bodies) | 183,009 |
| Data segments / bytes | 26 / 13,718 |
| Element segments / entries | 1 / 57 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `37335357b6dddaf0.2509` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 601 | 64 |
| 2 | import | 73 | 6 |
| 3 | function | 393 | 391 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,255 | 159 |
| 9 | element | 120 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 380,333 | 391 |
| 11 | data | 13,938 | 26 |
| 0 | custom:name | 29 | — |

## Types

64 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `() -> (i32 i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32 i32 i32)` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `DvYt.Yy08` | func | `(i32) -> ()` |
| 1 | `DvYt.Brsu` | func | `(i32 i32) -> (i32)` |
| 2 | `DvYt.dgEQ` | func | `(i32) -> ()` |
| 3 | `DvYt.qSL0` | func | `(i32 i32) -> ()` |
| 4 | `DvYt.pWWG` | func | `() -> (f64)` |
| 5 | `DvYt.eIar` | func | `(i32 i32) -> ()` |

## Exports

159 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `llSl` | func | 279 | `(i32) -> (i32)` |
| `DIkX` | func | 355 | `() -> (i32 i32)` |
| `LO10` | func | 260 | `(i32) -> (i32)` |
| `k9rL` | func | 395 | `() -> (i32)` |
| `am7m` | func | 318 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `XwLr` | func | 303 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `Gegi` | func | 336 | `(i32) -> (i32 i32 i32)` |
| `eYh8` | func | 331 | `(i32 f64) -> (i32 i32 i32)` |
| `sWCt` | func | 297 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `zyma` | func | 254 | `(i32) -> (i32)` |
| `JnPX` | func | 320 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `wbFi` | func | 352 | `(f64) -> (i32)` |
| `yynC` | func | 342 | `(i32 i32 i32) -> (i32 i32)` |
| `I806` | func | 349 | `(i32) -> (i32 i32)` |
| `C5Na` | func | 327 | `(i32 i32) -> (i32 i32 i32)` |
| `vw7n` | func | 323 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `xmvZ` | func | 329 | `(i32 i32) -> (i32 i32 i32)` |
| `GlkS` | func | 273 | `(i32) -> (i32)` |
| `UQJD` | func | 107 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `I4se` | func | 321 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `vpxV` | func | 262 | `(i32) -> (i32)` |
| `u2Qt` | func | 274 | `(i32) -> (i32)` |
| `GK3f` | func | 251 | `(i32) -> (i32)` |
| `wBWX` | func | 267 | `(i32) -> (i32)` |
| `X4M2` | func | 250 | `(i32) -> (i32)` |
| `zDO8` | func | 263 | `(i32) -> (i32)` |
| `k5ZP` | func | 236 | `(i32 i32) -> (i32)` |
| `CZL1` | func | 315 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `keqZ` | func | 305 | `(i32 i32 i32 i32 f64 f64 f64) -> (i32 i32)` |
| `HE0F` | func | 322 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `GoKu` | func | 193 | `(i32 i32) -> ()` |
| `bzHu` | func | 162 | `(i32 i32) -> ()` |
| `rfgS` | func | 280 | `(i32) -> (i32)` |
| `zGyD` | func | 316 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `CMn6` | func | 216 | `(i32) -> (i32)` |
| `yItb` | func | 302 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `yzht` | func | 63 | `(i32 i32 i32 i32) -> ()` |
| `uL3Z` | func | 317 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `N3Be` | func | 335 | `(i32 i32 i32) -> (i32 i32)` |
| `Gz7a` | func | 354 | `() -> (i32 i32)` |
| `lhEL` | func | 215 | `(i32) -> (i32)` |
| `vG4R` | func | 96 | `(i32 i32 i32 i32) -> (i32)` |
| `ZUz3` | func | 98 | `(i32 i32 i32 i32 i32) -> ()` |
| `cc8B` | func | 306 | `(i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `Xxlb` | func | 338 | `(i32) -> (i32 i32 i32)` |
| `kBSD` | func | 81 | `(i32) -> ()` |
| `Z7BO` | func | 334 | `(i32 i32 i32) -> (i32 i32)` |
| `VwV8` | func | 208 | `(i32 i32 i32) -> ()` |
| `ifQX` | func | 32 | `(i32 i32 i32) -> (i32)` |
| `eWSK` | func | 112 | `(i32 i32 i32 i32) -> ()` |
| `stw8` | func | 255 | `(i32) -> (i32)` |
| `WwVw` | func | 141 | `() -> (i32)` |
| `IVrW` | func | 89 | `() -> (i32)` |
| `pa3S` | func | 337 | `(i32 i32 i32) -> (i32 i32)` |
| `kI6U` | func | 266 | `(i32) -> (i32)` |
| `knZO` | func | 232 | `(i32) -> (i32)` |
| `zYfe` | func | 29 | `(i32 i32 i32 i32) -> (i32)` |
| `Sn3L` | func | 388 | `(i32) -> (i32)` |
| `cANw` | func | 358 | `() -> (i32 i32)` |
| `rvgS` | func | 357 | `() -> (i32 i32)` |
| `JB3K` | func | 119 | `(i32 i32 i32 i32) -> ()` |
| `ckh8` | func | 324 | `(i32 i32) -> (i32 i32 i32)` |
| `pNdC` | func | 277 | `(i32) -> (i32)` |
| `CwbO` | func | 200 | `() -> (i32)` |
| `V1RM` | func | 171 | `() -> (i32)` |
| `E2ar` | func | 351 | `(i32) -> (i32 i32)` |
| `oIdR` | func | 294 | `(f64 f64 f64 f64 f64 f64 f64 i32) -> (i32 i32 i32)` |
| `wlAg` | func | 295 | `() -> ()` |
| `Zt4U` | func | 350 | `(i32) -> (i32 f64)` |
| `fauw` | func | 258 | `(i32) -> (f64)` |
| `dN2X` | func | 190 | `(i32 i32 i32 i32) -> (i32)` |
| `zFfA` | func | 168 | `(i32 i32) -> ()` |
| `kt3g` | func | 217 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `FYkb` | func | 261 | `(i32) -> (i32)` |
| `w1du` | func | 319 | `(i32 i32 i32 i32 i32) -> (i32 i32)` |
| `ojQh` | func | 37 | `(i32 i32) -> (i32)` |
| `GhjM` | func | 347 | `(i32) -> (i32 i32)` |
| `G8dL` | func | 364 | `() -> (i32)` |
| `ZWNm` | func | 298 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `sPGR` | func | 390 | `() -> ()` |
| `dJNc` | func | 243 | `(i32) -> ()` |
| `t31R` | func | 253 | `(i32) -> (i32)` |
| `zRKh` | func | 113 | `(i32 i32 i32 i32) -> ()` |
| `nbGK` | func | 269 | `(i32) -> (i32)` |
| `Gog3` | func | 330 | `(i32 i32) -> (i32 i32 i32)` |
| `A5fc` | func | 288 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64 i32) -> (f64 i32 i32)` |
| `bp34` | func | 300 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `hKsC` | func | 230 | `(i32 i32) -> ()` |
| `YJ6B` | func | 389 | `(i32) -> ()` |
| `XUYJ` | func | 182 | `(i32 i32) -> ()` |
| `ASgY` | func | 252 | `(i32) -> (i32)` |
| `gI2M` | func | 394 | `() -> (i32)` |
| `tYgw` | func | 255 | `(i32) -> (i32)` |
| `WMZl` | func | 340 | `(i32 i32 i32) -> (i32 i32)` |
| `Gktb` | func | 346 | `(i32) -> (i32 i32)` |
| `Geja` | func | 259 | `(i32) -> (i32)` |
| `EnJt` | func | 177 | `(i32 i32 i32) -> ()` |
| `RWup` | func | 295 | `() -> ()` |
| `bWmr` | func | 228 | `(i32) -> (i32)` |
| `Zxy2` | func | 343 | `(i32 i32) -> (i32 i32)` |
| `nUqL` | func | 276 | `(i32) -> (i32)` |
| `tcnc` | func | 214 | `(i32) -> (i32)` |
| `SulG` | func | 325 | `(i32 i32) -> (i32 i32 i32)` |
| `zSL1` | func | 191 | `(i32 i32) -> ()` |
| `V8xF` | func | 192 | `(i32 i32) -> ()` |
| `LvK7` | func | 292 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `l1Mp` | func | 326 | `(i32 i32) -> (i32 i32 i32)` |
| `aLC2` | func | 272 | `(i32) -> (i32)` |
| `CQSr` | func | 196 | `(i32) -> ()` |
| `c05G` | func | 275 | `(i32) -> (i32)` |
| `yMaN` | global | 1 | `` |
| `FpKW` | func | 281 | `(i32) -> (i32)` |
| `eZBz` | func | 146 | `(i32 i32 i32) -> ()` |
| `vVL9` | func | 285 | `() -> (i32)` |
| `Ku2h` | func | 370 | `(i32 i32 i32) -> ()` |
| `UC7H` | func | 239 | `(i32 i32) -> (i32)` |
| `JvQv` | func | 210 | `(i32 i32 i32) -> ()` |
| `x9QR` | func | 10 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `IFkU` | func | 268 | `(i32) -> (i32)` |
| `a3Px` | func | 90 | `() -> (i32)` |
| `vF07` | func | 187 | `(i32 i32) -> ()` |
| `F0dy` | func | 299 | `(i32 i32) -> (i32)` |
| `NNbe` | func | 304 | `(i32 i32 i32 i32) -> (i32)` |
| `uvo5` | func | 237 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `tSi9` | func | 333 | `(i32 i32 i32) -> (i32 i32)` |
| `wRDA` | func | 344 | `(i32 i32) -> (i32 i32)` |
| `wjMa` | func | 348 | `(i32) -> (i32 i32)` |
| `p4Mu` | func | 296 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `c8Nh` | func | 227 | `(i32) -> (i32)` |
| `Refm` | func | 301 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `m8Sg` | func | 120 | `() -> (i32)` |
| `AqhG` | func | 180 | `() -> (i32)` |
| `IqIf` | func | 328 | `(i32 i32) -> (i32 i32 i32)` |
| `sJ3k` | func | 106 | `(i32 i32 i32) -> ()` |
| `TwP9` | func | 393 | `() -> (i32)` |
| `HlKL` | func | 264 | `(i32) -> (i32)` |
| `Duem` | func | 341 | `(i32 i32 i32) -> (i32 i32)` |
| `eBI1` | func | 13 | `(i32) -> (i32)` |
| `HOFA` | func | 35 | `(i32) -> (i32)` |
| `nnyp` | func | 314 | `(i32 i32) -> (i32 i32 i32 i32)` |
| `nguV` | func | 265 | `(i32) -> (i32)` |
| `FQzF` | func | 353 | `() -> (i32 i32)` |
| `I7ZO` | func | 228 | `(i32) -> (i32)` |
| `VP0n` | func | 271 | `(i32) -> (i32)` |
| `QBTY` | global | 2 | `` |
| `fZUW` | func | 270 | `(i32) -> (i32)` |
| `v6u2` | func | 249 | `(i32) -> (i32)` |
| `ayhR` | func | 199 | `() -> (i32)` |
| `NcvE` | func | 156 | `(i32 i32) -> (i32)` |
| `esQp` | func | 241 | `(i32 i32) -> ()` |
| `llXR` | func | 356 | `() -> (i32 i32)` |
| `qCZ7` | func | 169 | `(i32 i32) -> ()` |
| `N3Vv` | func | 339 | `(i32) -> (i32 i32 i32)` |
| `zxkx` | func | 155 | `(i32 i32 i32) -> ()` |
| `WSTh` | func | 256 | `(i32) -> (i32)` |
| `wfLX` | func | 257 | `(i32) -> (i32)` |
| `XB1r` | func | 332 | `(i32 i32 i32) -> (i32 i32)` |
| `SJKH` | func | 345 | `(i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 58 · max 58
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1063248, `i32` = i32.const 1063632

## Functions

- 391 bodies · 379,675 code bytes · avg 971 B
- instruction scan: 391 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 38 |
| <= 64 bytes | 12 |
| <= 128 bytes | 81 |
| <= 256 bytes | 45 |
| <= 512 bytes | 85 |
| <= 1024 bytes | 61 |
| <= 2048 bytes | 37 |
| <= 4096 bytes | 16 |
| <= 8192 bytes | 10 |
| <= 16384 bytes | 3 |
| > 16384 bytes | 3 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 80 | 16,833 | 8,333 | local.get×2527, i32.const×1065, local.set×610, i32.add×464, i32.load×375 |
| 1 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 100 | 10,287 | 5,391 | local.get×1725, i32.const×519, local.tee×357, i32.add×340, local.set×301 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 27 | 7,222 | 3,149 | local.get×1025, i32.const×434, i32.store×158, end×148, i32.load×148 |
| 3 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 25 | 4,867 | 2,627 | local.get×818, i32.const×314, local.tee×167, i32.add×154, br_if×132 |
| 4 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` | 71 | 5,184 | 2,491 | local.get×839, i32.const×176, local.tee×155, br_if×122, local.set×104 |
| 5 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 92 | 6,778 | 3,572 | local.get×1100, i32.const×417, local.set×284, i32.add×199, br_if×188 |
| 6 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 34 | 4,229 | 2,264 | local.get×700, i32.const×261, i32.add×236, local.set×234, br_if×100 |
| 7 | `(i32) -> (i32)` | 64 | 4,907 | 2,263 | local.get×784, local.tee×140, i32.const×126, local.set×105, br_if×79 |
| 8 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 61 | 4,733 | 2,232 | local.get×802, local.tee×135, i32.const×111, local.set×98, i32.add×84 |
| 9 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 61 | 4,675 | 2,207 | local.get×793, local.tee×131, i32.const×108, local.set×96, br_if×82 |
| 10 | `(i32) -> (i32)` | 9 | 4,905 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 11 | `(i32 i32 i32) -> ()` | 65 | 4,036 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 12 | `(i32 i32 i32 i32) -> ()` | 29 | 3,273 | 1,826 | local.get×749, local.tee×214, select×149, i32.const×97, i32.lt_s×78 |
| 13 | `(i32 i32 i32) -> (i32)` | 30 | 2,985 | 1,579 | local.get×405, i32.const×226, local.set×135, i32.add×87, end×87 |
| 14 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 34 | 3,176 | 1,613 | local.get×495, i32.const×192, local.set×136, local.tee×82, i32.load×82 |
| 15 | `(i32 i32 i32 i32 i32) -> ()` | 30 | 2,784 | 1,478 | local.get×437, i32.const×198, local.set×104, i32.add×82, local.tee×65 |
| 16 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 6,604 | 3,576 | local.get×1132, i32.const×425, local.set×326, i32.add×184, br_if×168 |
| 17 | `(i32 i32 i32) -> ()` | 33 | 2,920 | 1,226 | local.get×313, i32.const×117, f64.const×93, local.tee×74, br_if×65 |
| 18 | `(i32 i32 i32) -> ()` | 39 | 2,718 | 1,354 | local.get×474, i32.const×163, end×109, if×99, call×93 |
| 20 | `(i32 i32 i32 f64) -> (f64)` | 33 | 2,381 | 1,211 | local.get×321, i32.const×118, br_if×101, f64.load×69, local.tee×65 |
| 21 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 35 | 4,082 | 2,007 | local.get×503, i32.const×244, local.tee×137, i32.add×118, local.set×97 |
| 29 | `(i32) -> (i32)` | 51 | 2,296 | 1,060 | local.get×309, i32.const×95, local.set×71, local.tee×64, i32.add×38 |
| 88 | `(i32 i32 i32 i32 i32) -> ()` | 21 | 2,228 | 1,062 | local.get×265, i32.const×120, local.tee×67, i32.add×65, i64.const×56 |
| 211 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` | 61 | 13,606 | 6,082 | local.get×1875, i32.const×771, local.set×335, i32.add×279, end×254 |
| 290 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` | 31 | 3,149 | 1,518 | local.get×374, i32.const×205, i32.add×89, local.tee×84, end×74 |
| 295 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` | 142 | 45,730 | 22,887 | local.get×6662, i32.const×3237, i32.add×1557, local.set×1464, local.tee×1276 |
| 311 | `(i32 i32 i32) -> (i32 i32 i32)` | 103 | 39,650 | 17,293 | local.get×5464, i32.const×1314, local.set×934, local.tee×784, end×560 |
| 314 | `(i32 i32 i32) -> (i32 i32 i32)` | 88 | 8,274 | 4,113 | local.get×1133, i32.const×480, local.set×246, local.tee×222, i32.add×201 |
| 316 | `(i32 i32 i32 i32) -> (i32 i32)` | 16 | 3,241 | 1,460 | local.get×430, i32.const×218, local.tee×87, i32.add×82, local.set×62 |
| 328 | `(i32 i32 i32) -> (i32 i32)` | 19 | 2,781 | 1,214 | local.get×345, i32.const×147, i32.load×92, i32.add×67, local.tee×61 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
00010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899
resumesteerdepenetrationRisechunkHashmeshLightchunkIngestblockEditsmovementTicknetReadnetSendcoreFramereplaySteplightComputebloxd-wasm debug trap
memory allocation failed because the computed capacity exceeded the collection's maximum because the memory allocator returned an error
light borders not of the chunk's sizeface layout direction or diagonal out of rangeruns it does not decodeno runs to decode
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/alloc/src/vec/spec_from_iter_nested.rs
null pointer passed to rustrecursive use of an object detected which would lead to unsafe aliasing in rust
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/std/src/thread/local.rs
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/alloc/src/vec/mod.rs
0x0123456789ABCDEFRefCell already mutably borrowedRefCell already borrowedHash table capacity overflow
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/alloc/src/string.rs
attempt to divide by zerouser-provided comparison function does not correctly implement a total order
assertion failed: r.len() == att.len() && gb.len() == att.len() && queue.len().is_power_of_two()
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
assertion failed: sky.len() == att.len() && queue.len().is_power_of_two() &&
assertion failed: blk.len() == att.len() && queue.len().is_power_of_two() &&
assertion failed: l.len() == att.len() && queue.len().is_power_of_two() &&
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 54,123 |
| `i32.const` | 21,550 |
| `local.tee` | 9,572 |
| `local.set` | 9,453 |
| `i32.add` | 9,226 |
| `end` | 7,797 |
| `i32.load` | 7,002 |
| `br_if` | 5,639 |
| `i32.store` | 4,731 |
| `block` | 3,582 |
| `if` | 3,042 |
| `call` | 2,769 |
| `i64.store` | 2,483 |
| `i32.sub` | 2,337 |
| `i32.and` | 2,225 |
| `i32.shl` | 2,169 |
| `br` | 2,132 |
| `i32.eqz` | 2,131 |
| `i64.const` | 2,075 |
| `i64.load` | 1,563 |
| `i32.load8_u` | 1,556 |
| `select` | 1,500 |
| `f64.load` | 1,475 |
| `i32.store8` | 1,281 |
| `i32.eq` | 1,170 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 391/391 (degraded: 0)
