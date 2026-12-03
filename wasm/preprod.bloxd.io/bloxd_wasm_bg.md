# WASM module: `bloxd_wasm_bg`

> environment **preprod.bloxd.io** · build `gn1nl.b9ab5dee` · analyzed 2026-12-04T01:06:34+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_bg.55006735ff757b4e7e83.wasm
> 385,068 bytes (376.0 KB) · sha256 `9fecae377af2c2b8…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `eef19afef7ba0a2c.2503` → `13368d085d378c93.2503` (numeric version suffix unchanged — same module version, re-randomized prefix)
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
| name-section module id | `13368d085d378c93.2503` |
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
| 0 | `LMb6.tt1K` | func | `(i32) -> ()` |
| 1 | `LMb6.Rh7n` | func | `(i32 i32) -> (i32)` |
| 2 | `LMb6.Xv7D` | func | `(i32) -> ()` |
| 3 | `LMb6.RXkf` | func | `(i32 i32) -> ()` |
| 4 | `LMb6.sMn6` | func | `() -> (f64)` |
| 5 | `LMb6.dwLj` | func | `(i32 i32) -> ()` |

## Exports

159 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `BpMo` | func | 174 | `(i32 i32 i32) -> ()` |
| `HFyD` | func | 350 | `() -> (i32 i32)` |
| `xAab` | func | 256 | `(i32) -> (i32)` |
| `IbUw` | func | 315 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `EJ9t` | func | 351 | `() -> (i32 i32)` |
| `hd4D` | func | 344 | `(i32) -> (i32 i32)` |
| `TOsu` | func | 367 | `(i32 i32 i32) -> ()` |
| `JPGn` | func | 329 | `(i32 i32 i32) -> (i32 i32)` |
| `hvax` | func | 311 | `(i32 i32) -> (i32 i32 i32 i32)` |
| `dW1B` | func | 292 | `() -> ()` |
| `RWs2` | func | 261 | `(i32) -> (i32)` |
| `LZOM` | func | 355 | `() -> (i32 i32)` |
| `FpJo` | func | 212 | `(i32) -> (i32)` |
| `QKtF` | func | 335 | `(i32) -> (i32 i32 i32)` |
| `CecL` | func | 10 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `LljF` | func | 260 | `(i32) -> (i32)` |
| `Id8Q` | func | 34 | `(i32) -> (i32)` |
| `oZDQ` | func | 274 | `(i32) -> (i32)` |
| `pfFw` | func | 289 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `nIZv` | func | 294 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `y4Bm` | func | 330 | `(i32 i32 i32) -> (i32 i32)` |
| `QNr3` | func | 213 | `(i32) -> (i32)` |
| `hmPg` | func | 325 | `(i32 i32) -> (i32 i32 i32)` |
| `ZfPC` | func | 321 | `(i32 i32) -> (i32 i32 i32)` |
| `ZrE1` | func | 342 | `(i32 i32) -> (i32 i32)` |
| `nLbO` | func | 234 | `(i32) -> ()` |
| `BGFG` | func | 390 | `() -> (i32)` |
| `AB6H` | func | 345 | `(i32) -> (i32 i32)` |
| `rodk` | func | 327 | `(i32 i32) -> (i32 i32 i32)` |
| `dZFX` | func | 225 | `(i32) -> (i32)` |
| `ms4A` | func | 252 | `(i32) -> (i32)` |
| `sJDH` | func | 269 | `(i32) -> (i32)` |
| `TuLi` | func | 282 | `() -> (i32)` |
| `gBrW` | func | 248 | `(i32) -> (i32)` |
| `KSdy` | func | 326 | `(i32 i32) -> (i32 i32 i32)` |
| `k752` | func | 12 | `(i32) -> (i32)` |
| `jJNp` | func | 152 | `(i32 i32 i32) -> ()` |
| `fDws` | func | 263 | `(i32) -> (i32)` |
| `me5j` | func | 340 | `(i32 i32) -> (i32 i32)` |
| `UcON` | func | 293 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `YAf3` | func | 337 | `(i32 i32 i32) -> (i32 i32)` |
| `IatB` | func | 334 | `(i32 i32 i32) -> (i32 i32)` |
| `Dwgd` | func | 59 | `(i32 i32 i32 i32) -> ()` |
| `qa9g` | func | 392 | `() -> (i32)` |
| `lE58` | func | 361 | `() -> (i32)` |
| `IefX` | func | 193 | `(i32) -> ()` |
| `A1xO` | func | 259 | `(i32) -> (i32)` |
| `ee9c` | global | 1 | `` |
| `PYiD` | func | 36 | `(i32 i32) -> (i32)` |
| `isKS` | func | 314 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `kh2c` | func | 249 | `(i32) -> (i32)` |
| `UZcH` | func | 238 | `(i32 i32) -> ()` |
| `OBtu` | func | 177 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `kTSb` | func | 262 | `(i32) -> (i32)` |
| `aZ1U` | func | 312 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `uktK` | func | 236 | `(i32 i32) -> (i32)` |
| `y25J` | func | 267 | `(i32) -> (i32)` |
| `BZnI` | func | 343 | `(i32) -> (i32 i32)` |
| `oG3z` | func | 29 | `(i32 i32 i32 i32) -> (i32)` |
| `trKe` | func | 168 | `() -> (i32)` |
| `eOzW` | func | 252 | `(i32) -> (i32)` |
| `aRLV` | global | 2 | `` |
| `V7o8` | func | 299 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `HRUw` | func | 391 | `() -> (i32)` |
| `yP56` | func | 323 | `(i32 i32) -> (i32 i32 i32)` |
| `LiHw` | func | 255 | `(i32) -> (f64)` |
| `d6Nj` | func | 385 | `(i32) -> (i32)` |
| `iSq9` | func | 257 | `(i32) -> (i32)` |
| `iBvI` | func | 190 | `(i32 i32) -> ()` |
| `Vfzq` | func | 317 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `Qsg4` | func | 103 | `(i32 i32 i32) -> ()` |
| `bjWG` | func | 165 | `(i32 i32) -> ()` |
| `wJNa` | func | 301 | `(i32 i32 i32 i32) -> (i32)` |
| `fWSd` | func | 341 | `(i32 i32) -> (i32 i32)` |
| `E2fa` | func | 296 | `(i32 i32) -> (i32)` |
| `xAGJ` | func | 117 | `() -> (i32)` |
| `pVUZ` | func | 303 | `(i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `Kxrz` | func | 346 | `(i32) -> (i32 i32)` |
| `PDOP` | func | 153 | `(i32 i32) -> (i32)` |
| `lUOK` | func | 188 | `(i32 i32) -> ()` |
| `FPHp` | func | 264 | `(i32) -> (i32)` |
| `Gzao` | func | 240 | `(i32) -> ()` |
| `pVW8` | func | 86 | `() -> (i32)` |
| `pfpZ` | func | 254 | `(i32) -> (i32)` |
| `X6yW` | func | 298 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `HEB3` | func | 268 | `(i32) -> (i32)` |
| `LyDJ` | func | 78 | `(i32) -> ()` |
| `aar3` | func | 251 | `(i32) -> (i32)` |
| `HCRr` | func | 109 | `(i32 i32 i32 i32) -> ()` |
| `y4yR` | func | 285 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64 i32) -> (f64 i32 i32)` |
| `YphJ` | func | 278 | `(i32) -> (i32)` |
| `D1ba` | func | 246 | `(i32) -> (i32)` |
| `IUjr` | func | 328 | `(i32 f64) -> (i32 i32 i32)` |
| `KytO` | func | 32 | `(i32 i32 i32) -> (i32)` |
| `xHEY` | func | 316 | `(i32 i32 i32 i32 i32) -> (i32 i32)` |
| `cQkn` | func | 266 | `(i32) -> (i32)` |
| `c0sI` | func | 95 | `(i32 i32 i32 i32 i32) -> ()` |
| `UTvh` | func | 184 | `(i32 i32) -> ()` |
| `Cbo3` | func | 227 | `(i32 i32) -> ()` |
| `rGYh` | func | 224 | `(i32) -> (i32)` |
| `GVl2` | func | 271 | `(i32) -> (i32)` |
| `qzGd` | func | 339 | `(i32 i32 i32) -> (i32 i32)` |
| `h6Ly` | func | 143 | `(i32 i32 i32) -> ()` |
| `D1fS` | func | 324 | `(i32 i32) -> (i32 i32 i32)` |
| `OtmR` | func | 104 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `yMwA` | func | 205 | `(i32 i32 i32) -> ()` |
| `B60q` | func | 338 | `(i32 i32 i32) -> (i32 i32)` |
| `ew45` | func | 352 | `() -> (i32 i32)` |
| `uHxC` | func | 87 | `() -> (i32)` |
| `kEKa` | func | 166 | `(i32 i32) -> ()` |
| `OinG` | func | 273 | `(i32) -> (i32)` |
| `jhEX` | func | 272 | `(i32) -> (i32)` |
| `cR8K` | func | 189 | `(i32 i32) -> ()` |
| `g3b8` | func | 349 | `(f64) -> (i32)` |
| `kA76` | func | 313 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `a5QQ` | func | 179 | `(i32 i32) -> ()` |
| `GTEL` | func | 333 | `(i32) -> (i32 i32 i32)` |
| `Q5xq` | func | 322 | `(i32 i32) -> (i32 i32 i32)` |
| `lv7t` | func | 253 | `(i32) -> (i32)` |
| `gqU8` | func | 291 | `(f64 f64 f64 f64 f64 f64 f64 i32) -> (i32 i32 i32)` |
| `CI3V` | func | 116 | `(i32 i32 i32 i32) -> ()` |
| `Ma3x` | func | 258 | `(i32) -> (i32)` |
| `vdJw` | func | 233 | `(i32 i32) -> (i32)` |
| `ABsN` | func | 211 | `(i32) -> (i32)` |
| `rkKS` | func | 187 | `(i32 i32 i32 i32) -> (i32)` |
| `FpXy` | func | 386 | `(i32) -> ()` |
| `GJLT` | func | 265 | `(i32) -> (i32)` |
| `yJ4f` | func | 292 | `() -> ()` |
| `FOuv` | func | 302 | `(i32 i32 i32 i32 f64 f64 f64) -> (i32 i32)` |
| `FIi8` | func | 332 | `(i32 i32 i32) -> (i32 i32)` |
| `pTDr` | func | 320 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `kMCa` | func | 295 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `t13g` | func | 348 | `(i32) -> (i32 i32)` |
| `r9VQ` | func | 331 | `(i32 i32 i32) -> (i32 i32)` |
| `WFGz` | func | 347 | `(i32) -> (i32 f64)` |
| `hoBM` | func | 300 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `XvsT` | func | 138 | `() -> (i32)` |
| `wwsP` | func | 159 | `(i32 i32) -> ()` |
| `cPPh` | func | 93 | `(i32 i32 i32 i32) -> (i32)` |
| `uHZm` | func | 318 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `GeAU` | func | 197 | `() -> (i32)` |
| `vTNh` | func | 225 | `(i32) -> (i32)` |
| `v2eb` | func | 196 | `() -> (i32)` |
| `StPT` | func | 229 | `(i32) -> (i32)` |
| `OMaR` | func | 214 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `PrKT` | func | 247 | `(i32) -> (i32)` |
| `V3lk` | func | 110 | `(i32 i32 i32 i32) -> ()` |
| `fUtS` | func | 277 | `(i32) -> (i32)` |
| `r01R` | func | 250 | `(i32) -> (i32)` |
| `DkIw` | func | 297 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `xZHN` | func | 354 | `() -> (i32 i32)` |
| `VGBm` | func | 270 | `(i32) -> (i32)` |
| `y6ie` | func | 207 | `(i32 i32 i32) -> ()` |
| `lGjZ` | func | 319 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `t6Cc` | func | 353 | `() -> (i32 i32)` |
| `U0uF` | func | 276 | `(i32) -> (i32)` |
| `SulI` | func | 387 | `() -> ()` |
| `Ui5C` | func | 336 | `(i32) -> (i32 i32 i32)` |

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
