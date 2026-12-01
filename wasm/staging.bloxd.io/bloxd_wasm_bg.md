# WASM module: `bloxd_wasm_bg`

> environment **staging.bloxd.io** · build `1zrnn8.1a81ae0c` · analyzed 2026-12-02T00:56:55+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_bg.b9879a362853ff1babb3.wasm
> 385,068 bytes (376.0 KB) · sha256 `e36da4f347a4cdf1…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 360,848 → 385,068 bytes (+24,220)
- defined functions 378 → 388
- code bytes 343,974 → 368,139
- name-section module id `a1cad6290192c38d.2468` → `03424d7832daa642.2503`
- export signatures: +1 × `(i32 i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/159 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 388 / 6 |
| Exports / imports | 159 / 6 |
| Code bytes (function bodies) | 368,139 (359.5 KB) |
| Total local variables | 3,520 |
| Instructions (scanable bodies) | 177,314 |
| Data segments / bytes | 25 / 13,529 |
| Element segments / entries | 1 / 57 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `03424d7832daa642.2503` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 598 | 64 |
| 2 | import | 73 | 6 |
| 3 | function | 390 | 388 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,255 | 159 |
| 9 | element | 120 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 368,791 | 388 |
| 11 | data | 13,740 | 25 |
| 0 | custom:name | 29 | — |

## Types

64 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `() -> (i32 i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32 i32 i32)` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `dvgI.s3Za` | func | `(i32) -> ()` |
| 1 | `dvgI.YvU4` | func | `(i32 i32) -> (i32)` |
| 2 | `dvgI.sHnQ` | func | `(i32) -> ()` |
| 3 | `dvgI.Wfqz` | func | `(i32 i32) -> ()` |
| 4 | `dvgI.oQEO` | func | `() -> (f64)` |
| 5 | `dvgI.WBjH` | func | `(i32 i32) -> ()` |

## Exports

159 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `IDNN` | func | 252 | `(i32) -> (i32)` |
| `Fzca` | func | 267 | `(i32) -> (i32)` |
| `T6CR` | func | 299 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `nI9t` | func | 303 | `(i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `XrTB` | func | 238 | `(i32 i32) -> ()` |
| `I0QC` | func | 265 | `(i32) -> (i32)` |
| `ZpKV` | func | 251 | `(i32) -> (i32)` |
| `N79q` | func | 269 | `(i32) -> (i32)` |
| `Lrkl` | func | 138 | `() -> (i32)` |
| `c8Aa` | func | 273 | `(i32) -> (i32)` |
| `Y78p` | func | 349 | `(f64) -> (i32)` |
| `Kaf4` | func | 268 | `(i32) -> (i32)` |
| `EyzJ` | func | 322 | `(i32 i32) -> (i32 i32 i32)` |
| `FWZD` | func | 188 | `(i32 i32) -> ()` |
| `rl9h` | func | 264 | `(i32) -> (i32)` |
| `ONiw` | func | 316 | `(i32 i32 i32 i32 i32) -> (i32 i32)` |
| `XV58` | func | 272 | `(i32) -> (i32)` |
| `GADO` | func | 302 | `(i32 i32 i32 i32 f64 f64 f64) -> (i32 i32)` |
| `pErv` | func | 340 | `(i32 i32) -> (i32 i32)` |
| `yiAW` | func | 351 | `() -> (i32 i32)` |
| `HrhL` | func | 234 | `(i32) -> ()` |
| `dKF0` | func | 247 | `(i32) -> (i32)` |
| `an4A` | func | 86 | `() -> (i32)` |
| `JIh8` | func | 314 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `cnXc` | func | 261 | `(i32) -> (i32)` |
| `oClG` | func | 336 | `(i32) -> (i32 i32 i32)` |
| `tYZz` | func | 335 | `(i32) -> (i32 i32 i32)` |
| `wUqu` | func | 367 | `(i32 i32 i32) -> ()` |
| `MZYL` | func | 255 | `(i32) -> (f64)` |
| `BHMv` | func | 343 | `(i32) -> (i32 i32)` |
| `jeqd` | func | 260 | `(i32) -> (i32)` |
| `HpgT` | func | 110 | `(i32 i32 i32 i32) -> ()` |
| `ePZ6` | func | 311 | `(i32 i32) -> (i32 i32 i32 i32)` |
| `xtVp` | func | 312 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `bats` | func | 190 | `(i32 i32) -> ()` |
| `vEuT` | func | 355 | `() -> (i32 i32)` |
| `MAJk` | func | 354 | `() -> (i32 i32)` |
| `g8Tz` | func | 326 | `(i32 i32) -> (i32 i32 i32)` |
| `PsRh` | func | 278 | `(i32) -> (i32)` |
| `VwBZ` | func | 177 | `() -> (i32)` |
| `teYD` | func | 116 | `(i32 i32 i32 i32) -> ()` |
| `bMFJ` | func | 93 | `(i32 i32 i32 i32) -> (i32)` |
| `YqEj` | func | 313 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `ixWX` | func | 36 | `(i32 i32) -> (i32)` |
| `lQ6M` | func | 318 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `JB0W` | func | 34 | `(i32) -> (i32)` |
| `fo7O` | func | 391 | `() -> (i32)` |
| `fqPj` | func | 95 | `(i32 i32 i32 i32 i32) -> ()` |
| `mR3R` | func | 289 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `qFNZ` | func | 10 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `FlCP` | func | 339 | `(i32 i32 i32) -> (i32 i32)` |
| `wosS` | func | 109 | `(i32 i32 i32 i32) -> ()` |
| `p405` | func | 387 | `() -> ()` |
| `R5kQ` | func | 262 | `(i32) -> (i32)` |
| `EGc1` | func | 325 | `(i32 i32) -> (i32 i32 i32)` |
| `E6VQ` | func | 332 | `(i32 i32 i32) -> (i32 i32)` |
| `zVnS` | func | 187 | `(i32 i32 i32 i32) -> (i32)` |
| `rjA5` | func | 224 | `(i32) -> (i32)` |
| `HzpJ` | func | 338 | `(i32 i32 i32) -> (i32 i32)` |
| `NwPu` | func | 229 | `(i32) -> (i32)` |
| `os4T` | func | 179 | `(i32 i32) -> ()` |
| `RLUA` | func | 165 | `(i32 i32) -> ()` |
| `EBen` | func | 168 | `() -> (i32)` |
| `sqiK` | func | 213 | `(i32) -> (i32)` |
| `tLod` | func | 323 | `(i32 i32) -> (i32 i32 i32)` |
| `Zpe5` | func | 266 | `(i32) -> (i32)` |
| `Jomp` | func | 317 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `BkUq` | func | 315 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `TneU` | func | 207 | `(i32 i32 i32) -> ()` |
| `Pej4` | func | 345 | `(i32) -> (i32 i32)` |
| `XhNC` | func | 298 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `bZ1x` | func | 327 | `(i32 i32) -> (i32 i32 i32)` |
| `i67Y` | func | 263 | `(i32) -> (i32)` |
| `NjgR` | func | 240 | `(i32) -> ()` |
| `Gawg` | func | 214 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `vqWt` | func | 12 | `(i32) -> (i32)` |
| `oij7` | func | 321 | `(i32 i32) -> (i32 i32 i32)` |
| `mx5Q` | func | 386 | `(i32) -> ()` |
| `GvGV` | func | 152 | `(i32 i32 i32) -> ()` |
| `VKob` | func | 29 | `(i32 i32 i32 i32) -> (i32)` |
| `FL1V` | func | 328 | `(i32 f64) -> (i32 i32 i32)` |
| `rING` | func | 254 | `(i32) -> (i32)` |
| `D8fM` | func | 87 | `() -> (i32)` |
| `Q3ZW` | func | 350 | `() -> (i32 i32)` |
| `rVY9` | func | 193 | `(i32) -> ()` |
| `IMTK` | func | 294 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `yGTy` | func | 236 | `(i32 i32) -> (i32)` |
| `cpbQ` | func | 337 | `(i32 i32 i32) -> (i32 i32)` |
| `MFc5` | func | 143 | `(i32 i32 i32) -> ()` |
| `UohZ` | func | 59 | `(i32 i32 i32 i32) -> ()` |
| `rzeI` | func | 274 | `(i32) -> (i32)` |
| `Pc8t` | func | 196 | `() -> (i32)` |
| `uH2A` | func | 277 | `(i32) -> (i32)` |
| `cSHU` | func | 103 | `(i32 i32 i32) -> ()` |
| `CY0w` | func | 341 | `(i32 i32) -> (i32 i32)` |
| `g8sr` | global | 1 | `` |
| `mj7q` | func | 292 | `() -> ()` |
| `AANt` | func | 189 | `(i32 i32) -> ()` |
| `g3Tb` | func | 392 | `() -> (i32)` |
| `gfeF` | func | 342 | `(i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `FNX1` | func | 344 | `(i32) -> (i32 i32)` |
| `E1LI` | func | 333 | `(i32) -> (i32 i32 i32)` |
| `TMR6` | func | 227 | `(i32 i32) -> ()` |
| `lPH2` | func | 301 | `(i32 i32 i32 i32) -> (i32)` |
| `Vfyc` | func | 270 | `(i32) -> (i32)` |
| `arGW` | func | 159 | `(i32 i32) -> ()` |
| `DpiZ` | global | 2 | `` |
| `ldez` | func | 319 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `AdNk` | func | 225 | `(i32) -> (i32)` |
| `iz9i` | func | 352 | `() -> (i32 i32)` |
| `HU6a` | func | 276 | `(i32) -> (i32)` |
| `PUh2` | func | 197 | `() -> (i32)` |
| `MKSP` | func | 257 | `(i32) -> (i32)` |
| `bBHf` | func | 291 | `(f64 f64 f64 f64 f64 f64 f64 i32) -> (i32 i32 i32)` |
| `qsVD` | func | 330 | `(i32 i32 i32) -> (i32 i32)` |
| `hrUw` | func | 211 | `(i32) -> (i32)` |
| `iC5H` | func | 331 | `(i32 i32 i32) -> (i32 i32)` |
| `Z2X0` | func | 174 | `(i32 i32 i32) -> ()` |
| `gl6Q` | func | 250 | `(i32) -> (i32)` |
| `XGTt` | func | 282 | `() -> (i32)` |
| `cPq9` | func | 296 | `(i32 i32) -> (i32)` |
| `uPze` | func | 295 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `VYSu` | func | 293 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `rwpf` | func | 300 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `Ivqj` | func | 353 | `() -> (i32 i32)` |
| `gND9` | func | 32 | `(i32 i32 i32) -> (i32)` |
| `Hzwe` | func | 153 | `(i32 i32) -> (i32)` |
| `hdXp` | func | 78 | `(i32) -> ()` |
| `ntVq` | func | 320 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `yfCm` | func | 324 | `(i32 i32) -> (i32 i32 i32)` |
| `QGL7` | func | 246 | `(i32) -> (i32)` |
| `tTzZ` | func | 212 | `(i32) -> (i32)` |
| `GoL8` | func | 390 | `() -> (i32)` |
| `Jd7t` | func | 248 | `(i32) -> (i32)` |
| `aJ3U` | func | 252 | `(i32) -> (i32)` |
| `UzbS` | func | 259 | `(i32) -> (i32)` |
| `jpjq` | func | 184 | `(i32 i32) -> ()` |
| `EGTk` | func | 117 | `() -> (i32)` |
| `RQNc` | func | 347 | `(i32) -> (i32 f64)` |
| `cCPC` | func | 285 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64 i32) -> (f64 i32 i32)` |
| `L6AJ` | func | 329 | `(i32 i32 i32) -> (i32 i32)` |
| `kQVn` | func | 271 | `(i32) -> (i32)` |
| `Ja0C` | func | 256 | `(i32) -> (i32)` |
| `svs9` | func | 233 | `(i32 i32) -> (i32)` |
| `OWJ7` | func | 292 | `() -> ()` |
| `X9yV` | func | 253 | `(i32) -> (i32)` |
| `GRJd` | func | 346 | `(i32) -> (i32 i32)` |
| `A6tg` | func | 249 | `(i32) -> (i32)` |
| `oIfq` | func | 104 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `k8fX` | func | 361 | `() -> (i32)` |
| `LyrQ` | func | 225 | `(i32) -> (i32)` |
| `tXTw` | func | 205 | `(i32 i32 i32) -> ()` |
| `cwTX` | func | 385 | `(i32) -> (i32)` |
| `qLRe` | func | 297 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `F9kz` | func | 258 | `(i32) -> (i32)` |
| `ZZOj` | func | 348 | `(i32) -> (i32 i32)` |
| `wGsq` | func | 166 | `(i32 i32) -> ()` |
| `iLaL` | func | 334 | `(i32 i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 58 · max 58
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1063048, `i32` = i32.const 1063424

## Functions

- 388 bodies · 368,139 code bytes · avg 948 B
- instruction scan: 388 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 38 |
| <= 64 bytes | 12 |
| <= 128 bytes | 81 |
| <= 256 bytes | 45 |
| <= 512 bytes | 85 |
| <= 1024 bytes | 62 |
| <= 2048 bytes | 33 |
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
| 5 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 34 | 4,229 | 2,264 | local.get×700, i32.const×261, i32.add×236, local.set×234, br_if×100 |
| 6 | `(i32) -> (i32)` | 64 | 4,906 | 2,263 | local.get×784, local.tee×140, i32.const×126, local.set×105, br_if×79 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 61 | 4,733 | 2,232 | local.get×802, local.tee×135, i32.const×111, local.set×98, i32.add×84 |
| 8 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 61 | 4,674 | 2,207 | local.get×793, local.tee×131, i32.const×108, local.set×96, br_if×82 |
| 9 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 88 | 6,223 | 3,296 | local.get×1000, i32.const×387, local.set×260, i32.add×183, br_if×180 |
| 10 | `(i32) -> (i32)` | 9 | 4,905 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 11 | `(i32 i32 i32) -> ()` | 65 | 4,036 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 12 | `(i32 i32 i32 i32) -> ()` | 29 | 3,273 | 1,826 | local.get×749, local.tee×214, select×149, i32.const×97, i32.lt_s×78 |
| 13 | `(i32 i32 i32) -> (i32)` | 30 | 2,985 | 1,579 | local.get×405, i32.const×226, local.set×135, i32.add×87, end×87 |
| 14 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 34 | 3,176 | 1,613 | local.get×495, i32.const×192, local.set×136, local.tee×82, i32.load×82 |
| 15 | `(i32 i32 i32 i32 i32) -> ()` | 30 | 2,782 | 1,478 | local.get×437, i32.const×198, local.set×104, i32.add×82, local.tee×65 |
| 16 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 62 | 5,924 | 3,200 | local.get×1033, i32.const×375, local.set×294, i32.add×154, br_if×145 |
| 17 | `(i32 i32 i32) -> ()` | 31 | 2,883 | 1,206 | local.get×307, i32.const×116, f64.const×93, local.tee×71, br_if×63 |
| 18 | `(i32 i32 i32) -> ()` | 39 | 2,718 | 1,354 | local.get×474, i32.const×163, end×109, if×99, call×93 |
| 20 | `(i32 i32 i32 f64) -> (f64)` | 33 | 2,380 | 1,211 | local.get×321, i32.const×118, br_if×101, f64.load×69, local.tee×65 |
| 21 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 35 | 4,082 | 2,007 | local.get×503, i32.const×244, local.tee×137, i32.add×118, local.set×97 |
| 28 | `(i32) -> (i32)` | 51 | 2,296 | 1,060 | local.get×309, i32.const×95, local.set×71, local.tee×64, i32.add×38 |
| 85 | `(i32 i32 i32 i32 i32) -> ()` | 21 | 2,228 | 1,062 | local.get×265, i32.const×120, local.tee×67, i32.add×65, i64.const×56 |
| 208 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` | 49 | 12,738 | 5,636 | local.get×1758, i32.const×702, local.set×302, i32.add×250, end×231 |
| 287 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` | 31 | 3,149 | 1,518 | local.get×374, i32.const×205, i32.add×89, local.tee×84, end×74 |
| 292 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` | 142 | 45,709 | 22,862 | local.get×6659, i32.const×3225, i32.add×1558, local.set×1453, local.tee×1275 |
| 308 | `(i32 i32 i32) -> (i32 i32 i32)` | 94 | 35,198 | 15,249 | local.get×4869, i32.const×1101, local.set×824, local.tee×702, end×506 |
| 311 | `(i32 i32 i32) -> (i32 i32 i32)` | 88 | 8,369 | 4,132 | local.get×1124, i32.const×475, local.set×251, local.tee×234, i32.add×198 |
| 313 | `(i32 i32 i32 i32) -> (i32 i32)` | 16 | 3,241 | 1,460 | local.get×430, i32.const×218, local.tee×87, i32.add×82, local.set×62 |
| 325 | `(i32 i32 i32) -> (i32 i32)` | 19 | 2,781 | 1,214 | local.get×345, i32.const×147, i32.load×92, i32.add×67, local.tee×61 |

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
| `local.get` | 52,401 |
| `i32.const` | 20,939 |
| `local.tee` | 9,288 |
| `local.set` | 9,124 |
| `i32.add` | 8,959 |
| `end` | 7,585 |
| `i32.load` | 6,795 |
| `br_if` | 5,437 |
| `i32.store` | 4,630 |
| `block` | 3,469 |
| `if` | 2,978 |
| `call` | 2,741 |
| `i64.store` | 2,464 |
| `i32.sub` | 2,305 |
| `i32.and` | 2,141 |
| `i32.shl` | 2,114 |
| `i64.const` | 2,087 |
| `br` | 2,072 |
| `i32.eqz` | 2,058 |
| `i64.load` | 1,547 |
| `i32.load8_u` | 1,490 |
| `select` | 1,393 |
| `f64.load` | 1,391 |
| `i32.store8` | 1,260 |
| `i32.eq` | 1,110 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 388/388 (degraded: 0)
