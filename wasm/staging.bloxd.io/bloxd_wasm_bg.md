# WASM module: `bloxd_wasm_bg`

> environment **staging.bloxd.io** · build `a7xjci.ad8fa6df` · analyzed 2026-12-18T04:27:45+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_bg.e4a96d3a0c0f5f992c24.wasm
> 396,710 bytes (387.4 KB) · sha256 `04815e65ac6080ff…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `cf2ead12faa71475.2509` → `cd607048fdbd0a70.2509` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/159 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 391 / 6 |
| Exports / imports | 159 / 6 |
| Code bytes (function bodies) | 379,675 (370.8 KB) |
| Total local variables | 3,637 |
| Instructions (scanable bodies) | 183,009 |
| Data segments / bytes | 26 / 13,614 |
| Element segments / entries | 1 / 57 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `cd607048fdbd0a70.2509` |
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
| 11 | data | 13,834 | 26 |
| 0 | custom:name | 29 | — |

## Types

64 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `() -> (i32 i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32 i32 i32)` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `cRJa.ZWdC` | func | `(i32) -> ()` |
| 1 | `cRJa.xDoV` | func | `(i32 i32) -> (i32)` |
| 2 | `cRJa.OgKi` | func | `(i32) -> ()` |
| 3 | `cRJa.UoDP` | func | `(i32 i32) -> ()` |
| 4 | `cRJa.LJdJ` | func | `() -> (f64)` |
| 5 | `cRJa.bUkW` | func | `(i32 i32) -> ()` |

## Exports

159 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `wlAM` | func | 177 | `(i32 i32 i32) -> ()` |
| `mVwF` | func | 243 | `(i32) -> ()` |
| `krlx` | func | 227 | `(i32) -> (i32)` |
| `D2jQ` | func | 255 | `(i32) -> (i32)` |
| `kUkc` | func | 10 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `kN67` | func | 215 | `(i32) -> (i32)` |
| `nGsH` | func | 214 | `(i32) -> (i32)` |
| `j40a` | func | 328 | `(i32 i32) -> (i32 i32 i32)` |
| `Y7NR` | func | 106 | `(i32 i32 i32) -> ()` |
| `c2cX` | func | 255 | `(i32) -> (i32)` |
| `Yf8A` | func | 261 | `(i32) -> (i32)` |
| `JX9h` | func | 257 | `(i32) -> (i32)` |
| `IJOA` | func | 155 | `(i32 i32 i32) -> ()` |
| `tVtV` | func | 288 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64 i32) -> (f64 i32 i32)` |
| `SpUs` | func | 196 | `(i32) -> ()` |
| `eP59` | func | 192 | `(i32 i32) -> ()` |
| `JIiw` | func | 349 | `(i32) -> (i32 i32)` |
| `swPB` | func | 98 | `(i32 i32 i32 i32 i32) -> ()` |
| `gYyX` | func | 279 | `(i32) -> (i32)` |
| `g8Wi` | func | 269 | `(i32) -> (i32)` |
| `opOY` | func | 217 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `qaUa` | func | 319 | `(i32 i32 i32 i32 i32) -> (i32 i32)` |
| `CqwG` | func | 266 | `(i32) -> (i32)` |
| `Zxh4` | func | 113 | `(i32 i32 i32 i32) -> ()` |
| `o0X8` | func | 274 | `(i32) -> (i32)` |
| `Pq0s` | func | 326 | `(i32 i32) -> (i32 i32 i32)` |
| `RgTi` | func | 324 | `(i32 i32) -> (i32 i32 i32)` |
| `JHDr` | func | 352 | `(f64) -> (i32)` |
| `IBZv` | func | 318 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `a6Kg` | func | 228 | `(i32) -> (i32)` |
| `wHyw` | func | 333 | `(i32 i32 i32) -> (i32 i32)` |
| `pCyI` | func | 299 | `(i32 i32) -> (i32)` |
| `hzyC` | func | 329 | `(i32 i32) -> (i32 i32 i32)` |
| `bRV5` | func | 296 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `FjHA` | func | 348 | `(i32) -> (i32 i32)` |
| `Vqko` | func | 237 | `(i32) -> ()` |
| `cDVo` | func | 332 | `(i32 i32 i32) -> (i32 i32)` |
| `iMtB` | func | 37 | `(i32 i32) -> (i32)` |
| `Ql9Z` | func | 341 | `(i32 i32 i32) -> (i32 i32)` |
| `eyZQ` | func | 370 | `(i32 i32 i32) -> ()` |
| `XQNE` | func | 13 | `(i32) -> (i32)` |
| `CKuO` | func | 355 | `() -> (i32 i32)` |
| `F4aj` | func | 81 | `(i32) -> ()` |
| `z1oY` | func | 285 | `() -> (i32)` |
| `fEFc` | func | 256 | `(i32) -> (i32)` |
| `rBhb` | func | 364 | `() -> (i32)` |
| `HmLq` | func | 258 | `(i32) -> (f64)` |
| `yXrq` | func | 253 | `(i32) -> (i32)` |
| `awpI` | func | 342 | `(i32 i32 i32) -> (i32 i32)` |
| `kjwy` | func | 190 | `(i32 i32 i32 i32) -> (i32)` |
| `loXP` | func | 298 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `HoMs` | func | 236 | `(i32 i32) -> (i32)` |
| `k3iS` | func | 29 | `(i32 i32 i32 i32) -> (i32)` |
| `kBjH` | func | 353 | `() -> (i32 i32)` |
| `Beby` | func | 252 | `(i32) -> (i32)` |
| `vM4p` | func | 265 | `(i32) -> (i32)` |
| `Z05U` | func | 168 | `(i32 i32) -> ()` |
| `OhfX` | func | 393 | `() -> (i32)` |
| `JWPs` | func | 171 | `() -> (i32)` |
| `Oelz` | func | 230 | `(i32 i32) -> ()` |
| `Iewy` | func | 89 | `() -> (i32)` |
| `DizX` | func | 321 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `KlJD` | func | 351 | `(i32) -> (i32 i32)` |
| `xI79` | func | 35 | `(i32) -> (i32)` |
| `jM8l` | func | 295 | `() -> ()` |
| `ws7j` | func | 322 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `Czou` | func | 347 | `(i32) -> (i32 i32)` |
| `cH8r` | func | 354 | `() -> (i32 i32)` |
| `lkEK` | func | 272 | `(i32) -> (i32)` |
| `xE5O` | func | 254 | `(i32) -> (i32)` |
| `ST5r` | func | 345 | `(i32 i32) -> (i32 i32)` |
| `WENC` | func | 339 | `(i32) -> (i32 i32 i32)` |
| `Hpmv` | func | 358 | `() -> (i32 i32)` |
| `GWr4` | func | 315 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `tDsf` | func | 350 | `(i32) -> (i32 f64)` |
| `dOF8` | func | 191 | `(i32 i32) -> ()` |
| `Vc23` | func | 182 | `(i32 i32) -> ()` |
| `MYYE` | func | 210 | `(i32 i32 i32) -> ()` |
| `wAFc` | func | 304 | `(i32 i32 i32 i32) -> (i32)` |
| `Ke6F` | func | 343 | `(i32 i32) -> (i32 i32)` |
| `REHJ` | func | 389 | `(i32) -> ()` |
| `fmjR` | func | 344 | `(i32 i32) -> (i32 i32)` |
| `pXOG` | func | 305 | `(i32 i32 i32 i32 f64 f64 f64) -> (i32 i32)` |
| `IlTS` | func | 107 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `VdWr` | func | 390 | `() -> ()` |
| `ii2M` | func | 193 | `(i32 i32) -> ()` |
| `CYRV` | global | 1 | `` |
| `nkOK` | func | 303 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `dWTD` | func | 260 | `(i32) -> (i32)` |
| `mAlN` | func | 141 | `() -> (i32)` |
| `bT3j` | func | 270 | `(i32) -> (i32)` |
| `G36h` | func | 325 | `(i32 i32) -> (i32 i32 i32)` |
| `oJ7m` | func | 262 | `(i32) -> (i32)` |
| `GVah` | func | 300 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `Fc9E` | func | 327 | `(i32 i32) -> (i32 i32 i32)` |
| `NTqj` | func | 232 | `(i32) -> (i32)` |
| `Ewq6` | func | 356 | `() -> (i32 i32)` |
| `zbUK` | func | 259 | `(i32) -> (i32)` |
| `t9Ti` | func | 388 | `(i32) -> (i32)` |
| `G0FJ` | func | 276 | `(i32) -> (i32)` |
| `jFdC` | func | 216 | `(i32) -> (i32)` |
| `lFxw` | func | 295 | `() -> ()` |
| `dtG9` | func | 292 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `SRji` | func | 263 | `(i32) -> (i32)` |
| `cOkB` | func | 280 | `(i32) -> (i32)` |
| `u5tD` | func | 317 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `vtER` | func | 63 | `(i32 i32 i32 i32) -> ()` |
| `xydh` | func | 273 | `(i32) -> (i32)` |
| `yPw2` | func | 336 | `(i32) -> (i32 i32 i32)` |
| `zkVz` | func | 146 | `(i32 i32 i32) -> ()` |
| `Bgua` | func | 200 | `() -> (i32)` |
| `Zk3p` | func | 264 | `(i32) -> (i32)` |
| `ebNl` | func | 119 | `(i32 i32 i32 i32) -> ()` |
| `V9u4` | func | 241 | `(i32 i32) -> ()` |
| `lIBA` | func | 96 | `(i32 i32 i32 i32) -> (i32)` |
| `bJF0` | func | 228 | `(i32) -> (i32)` |
| `Hb7K` | func | 320 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `j9BV` | func | 162 | `(i32 i32) -> ()` |
| `P55r` | func | 394 | `() -> (i32)` |
| `sOAX` | func | 338 | `(i32) -> (i32 i32 i32)` |
| `Snb2` | func | 90 | `() -> (i32)` |
| `rjop` | func | 120 | `() -> (i32)` |
| `sJfx` | func | 267 | `(i32) -> (i32)` |
| `B41e` | func | 275 | `(i32) -> (i32)` |
| `mdwt` | func | 334 | `(i32 i32 i32) -> (i32 i32)` |
| `kZHM` | func | 301 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `SSuX` | func | 239 | `(i32 i32) -> (i32)` |
| `CfEg` | func | 335 | `(i32 i32 i32) -> (i32 i32)` |
| `qSqC` | func | 316 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `DD7d` | func | 169 | `(i32 i32) -> ()` |
| `Ycca` | func | 281 | `(i32) -> (i32)` |
| `oTzv` | func | 330 | `(i32 i32) -> (i32 i32 i32)` |
| `UY08` | func | 250 | `(i32) -> (i32)` |
| `KohI` | func | 249 | `(i32) -> (i32)` |
| `Qhm6` | func | 294 | `(f64 f64 f64 f64 f64 f64 f64 i32) -> (i32 i32 i32)` |
| `reva` | func | 271 | `(i32) -> (i32)` |
| `EAtZ` | func | 346 | `(i32) -> (i32 i32)` |
| `demr` | global | 2 | `` |
| `auSr` | func | 314 | `(i32 i32) -> (i32 i32 i32 i32)` |
| `QXjK` | func | 112 | `(i32 i32 i32 i32) -> ()` |
| `nZSA` | func | 180 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `ZdS7` | func | 357 | `() -> (i32 i32)` |
| `bBFc` | func | 395 | `() -> (i32)` |
| `nhkH` | func | 337 | `(i32 i32 i32) -> (i32 i32)` |
| `UfX2` | func | 251 | `(i32) -> (i32)` |
| `a0ge` | func | 208 | `(i32 i32 i32) -> ()` |
| `zet3` | func | 199 | `() -> (i32)` |
| `xd8q` | func | 32 | `(i32 i32 i32) -> (i32)` |
| `yYxu` | func | 156 | `(i32 i32) -> (i32)` |
| `iO0m` | func | 323 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `cLeF` | func | 302 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `J2Pg` | func | 277 | `(i32) -> (i32)` |
| `yB7P` | func | 268 | `(i32) -> (i32)` |
| `ztVr` | func | 340 | `(i32 i32 i32) -> (i32 i32)` |
| `DaCV` | func | 331 | `(i32 f64) -> (i32 i32 i32)` |
| `Zu2j` | func | 306 | `(i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `PRRN` | func | 297 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `JExi` | func | 187 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 58 · max 58
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1063144, `i32` = i32.const 1063520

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
null pointer passed to rustrecursive use of an object detected which would lead to unsafe aliasing in rust
0x0123456789ABCDEFRefCell already mutably borrowedRefCell already borrowedHash table capacity overflow
attempt to divide by zerouser-provided comparison function does not correctly implement a total order
assertion failed: r.len() == att.len() && gb.len() == att.len() && queue.len().is_power_of_two()
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/vec/spec_from_iter_nested.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/thread/local.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/vec/mod.rs
assertion failed: sky.len() == att.len() && queue.len().is_power_of_two() &&
assertion failed: blk.len() == att.len() && queue.len().is_power_of_two() &&
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/string.rs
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
