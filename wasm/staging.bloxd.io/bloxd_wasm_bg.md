# WASM module: `bloxd_wasm_bg`

> environment **staging.bloxd.io** · build `kq0h7.48001e13` · analyzed 2026-12-18T01:20:05+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_bg.f8c11ffafe5dd01bb59d.wasm
> 396,710 bytes (387.4 KB) · sha256 `ac1745b812854f02…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 396,814 → 396,710 bytes (-104)
- data bytes 13,718 → 13,614
- name-section module id `37335357b6dddaf0.2509` → `cf2ead12faa71475.2509` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/159 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/`; `cannot modify the panic hook from a panicking thread;`
- removed embedded strings: `cannot modify the panic hook from a panicking threado`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`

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
| name-section module id | `cf2ead12faa71475.2509` |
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
| 0 | `S101.mUWL` | func | `(i32) -> ()` |
| 1 | `S101.gXy9` | func | `(i32 i32) -> (i32)` |
| 2 | `S101.hpVo` | func | `(i32) -> ()` |
| 3 | `S101.mQ2j` | func | `(i32 i32) -> ()` |
| 4 | `S101.TPzw` | func | `() -> (f64)` |
| 5 | `S101.Ff9V` | func | `(i32 i32) -> ()` |

## Exports

159 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `jTZJ` | func | 156 | `(i32 i32) -> (i32)` |
| `aLpL` | func | 256 | `(i32) -> (i32)` |
| `DzFu` | func | 356 | `() -> (i32 i32)` |
| `NVue` | func | 295 | `() -> ()` |
| `Eryk` | func | 63 | `(i32 i32 i32 i32) -> ()` |
| `JEQ8` | func | 364 | `() -> (i32)` |
| `Tdbo` | func | 266 | `(i32) -> (i32)` |
| `reix` | func | 113 | `(i32 i32 i32 i32) -> ()` |
| `tnN7` | func | 273 | `(i32) -> (i32)` |
| `CNOu` | func | 177 | `(i32 i32 i32) -> ()` |
| `jbic` | func | 341 | `(i32 i32 i32) -> (i32 i32)` |
| `ALyD` | func | 316 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `nfUw` | func | 335 | `(i32 i32 i32) -> (i32 i32)` |
| `EUDO` | func | 319 | `(i32 i32 i32 i32 i32) -> (i32 i32)` |
| `UNCc` | func | 314 | `(i32 i32) -> (i32 i32 i32 i32)` |
| `caXH` | func | 263 | `(i32) -> (i32)` |
| `g9jg` | func | 354 | `() -> (i32 i32)` |
| `YQbR` | func | 258 | `(i32) -> (f64)` |
| `pEpM` | func | 190 | `(i32 i32 i32 i32) -> (i32)` |
| `CT94` | func | 305 | `(i32 i32 i32 i32 f64 f64 f64) -> (i32 i32)` |
| `rfWS` | global | 1 | `` |
| `CcCC` | func | 243 | `(i32) -> ()` |
| `siLd` | func | 339 | `(i32) -> (i32 i32 i32)` |
| `Yylv` | func | 346 | `(i32) -> (i32 i32)` |
| `I7Me` | func | 338 | `(i32) -> (i32 i32 i32)` |
| `EMKw` | func | 90 | `() -> (i32)` |
| `Hepf` | func | 230 | `(i32 i32) -> ()` |
| `mRLR` | func | 267 | `(i32) -> (i32)` |
| `X3ys` | func | 96 | `(i32 i32 i32 i32) -> (i32)` |
| `Slp1` | func | 306 | `(i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `zuNb` | func | 191 | `(i32 i32) -> ()` |
| `Q2DT` | func | 277 | `(i32) -> (i32)` |
| `uomk` | func | 182 | `(i32 i32) -> ()` |
| `gBhL` | func | 323 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `jR67` | func | 298 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `qlpb` | func | 227 | `(i32) -> (i32)` |
| `H8nL` | func | 281 | `(i32) -> (i32)` |
| `AJJu` | func | 141 | `() -> (i32)` |
| `xsKY` | func | 255 | `(i32) -> (i32)` |
| `slh0` | func | 192 | `(i32 i32) -> ()` |
| `ZZMD` | func | 358 | `() -> (i32 i32)` |
| `mm6Q` | func | 106 | `(i32 i32 i32) -> ()` |
| `ZMUc` | func | 324 | `(i32 i32) -> (i32 i32 i32)` |
| `UWl3` | func | 299 | `(i32 i32) -> (i32)` |
| `OqJ4` | func | 317 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `dDnD` | func | 255 | `(i32) -> (i32)` |
| `cUKL` | func | 29 | `(i32 i32 i32 i32) -> (i32)` |
| `WSvg` | func | 321 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `Uk7y` | func | 228 | `(i32) -> (i32)` |
| `QrCi` | func | 268 | `(i32) -> (i32)` |
| `Qb1s` | func | 119 | `(i32 i32 i32 i32) -> ()` |
| `BkHt` | func | 322 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `KoFt` | func | 120 | `() -> (i32)` |
| `QMq2` | func | 279 | `(i32) -> (i32)` |
| `hiGs` | func | 168 | `(i32 i32) -> ()` |
| `shxF` | func | 81 | `(i32) -> ()` |
| `yEXW` | func | 199 | `() -> (i32)` |
| `AtmQ` | func | 348 | `(i32) -> (i32 i32)` |
| `oEwf` | func | 331 | `(i32 f64) -> (i32 i32 i32)` |
| `DyCn` | func | 253 | `(i32) -> (i32)` |
| `HN7o` | func | 241 | `(i32 i32) -> ()` |
| `Zgnf` | func | 296 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `QrhW` | func | 259 | `(i32) -> (i32)` |
| `So40` | func | 327 | `(i32 i32) -> (i32 i32 i32)` |
| `VKS5` | func | 330 | `(i32 i32) -> (i32 i32 i32)` |
| `hDBr` | func | 280 | `(i32) -> (i32)` |
| `xLet` | func | 345 | `(i32 i32) -> (i32 i32)` |
| `m1Yx` | func | 390 | `() -> ()` |
| `lN9E` | func | 332 | `(i32 i32 i32) -> (i32 i32)` |
| `qcZi` | func | 302 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `xh4a` | func | 342 | `(i32 i32 i32) -> (i32 i32)` |
| `IAam` | func | 285 | `() -> (i32)` |
| `Vvvy` | func | 155 | `(i32 i32 i32) -> ()` |
| `ujty` | func | 216 | `(i32) -> (i32)` |
| `Ry31` | func | 200 | `() -> (i32)` |
| `DSdd` | func | 294 | `(f64 f64 f64 f64 f64 f64 f64 i32) -> (i32 i32 i32)` |
| `uY1l` | func | 336 | `(i32) -> (i32 i32 i32)` |
| `xPrr` | func | 347 | `(i32) -> (i32 i32)` |
| `Db26` | func | 340 | `(i32 i32 i32) -> (i32 i32)` |
| `AEM7` | func | 239 | `(i32 i32) -> (i32)` |
| `Emaf` | func | 304 | `(i32 i32 i32 i32) -> (i32)` |
| `guce` | func | 210 | `(i32 i32 i32) -> ()` |
| `dnvD` | func | 169 | `(i32 i32) -> ()` |
| `DkXc` | func | 288 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64 i32) -> (f64 i32 i32)` |
| `dOMg` | func | 171 | `() -> (i32)` |
| `MYij` | func | 236 | `(i32 i32) -> (i32)` |
| `M9AH` | func | 276 | `(i32) -> (i32)` |
| `d6M2` | func | 180 | `() -> (i32)` |
| `BM2M` | func | 393 | `() -> (i32)` |
| `kpYB` | func | 389 | `(i32) -> ()` |
| `Ar7Q` | func | 333 | `(i32 i32 i32) -> (i32 i32)` |
| `q6v5` | func | 318 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `oUvF` | func | 344 | `(i32 i32) -> (i32 i32)` |
| `Svi7` | func | 355 | `() -> (i32 i32)` |
| `wPdK` | func | 275 | `(i32) -> (i32)` |
| `Wqjc` | func | 261 | `(i32) -> (i32)` |
| `LDPV` | func | 187 | `(i32 i32) -> ()` |
| `SobL` | func | 237 | `(i32) -> ()` |
| `YuGV` | func | 303 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `YyHt` | func | 37 | `(i32 i32) -> (i32)` |
| `TtMi` | func | 215 | `(i32) -> (i32)` |
| `CFHs` | func | 337 | `(i32 i32 i32) -> (i32 i32)` |
| `nYaH` | func | 315 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `aSXx` | func | 252 | `(i32) -> (i32)` |
| `lPnu` | func | 262 | `(i32) -> (i32)` |
| `z1Wi` | func | 272 | `(i32) -> (i32)` |
| `soyc` | func | 274 | `(i32) -> (i32)` |
| `HDmw` | global | 2 | `` |
| `OxAQ` | func | 328 | `(i32 i32) -> (i32 i32 i32)` |
| `ulTn` | func | 301 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `XGCk` | func | 351 | `(i32) -> (i32 i32)` |
| `SZQT` | func | 32 | `(i32 i32 i32) -> (i32)` |
| `izB4` | func | 35 | `(i32) -> (i32)` |
| `NLKH` | func | 269 | `(i32) -> (i32)` |
| `PbUe` | func | 349 | `(i32) -> (i32 i32)` |
| `SKT5` | func | 260 | `(i32) -> (i32)` |
| `Mjwa` | func | 10 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `W8Vx` | func | 13 | `(i32) -> (i32)` |
| `aUXD` | func | 98 | `(i32 i32 i32 i32 i32) -> ()` |
| `Wlay` | func | 208 | `(i32 i32 i32) -> ()` |
| `gMv9` | func | 265 | `(i32) -> (i32)` |
| `dPwp` | func | 146 | `(i32 i32 i32) -> ()` |
| `tia1` | func | 329 | `(i32 i32) -> (i32 i32 i32)` |
| `Nnl3` | func | 295 | `() -> ()` |
| `g2lI` | func | 214 | `(i32) -> (i32)` |
| `gfDB` | func | 394 | `() -> (i32)` |
| `alsb` | func | 217 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `jM8z` | func | 343 | `(i32 i32) -> (i32 i32)` |
| `JZQo` | func | 250 | `(i32) -> (i32)` |
| `B2DI` | func | 257 | `(i32) -> (i32)` |
| `bCKy` | func | 325 | `(i32 i32) -> (i32 i32 i32)` |
| `EsSP` | func | 320 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `ZcpW` | func | 357 | `() -> (i32 i32)` |
| `N2yb` | func | 264 | `(i32) -> (i32)` |
| `Mkvn` | func | 249 | `(i32) -> (i32)` |
| `XoUk` | func | 353 | `() -> (i32 i32)` |
| `rB5c` | func | 292 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `cIE1` | func | 107 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `DnNi` | func | 297 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `yPn1` | func | 300 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `ymMQ` | func | 271 | `(i32) -> (i32)` |
| `RBVY` | func | 395 | `() -> (i32)` |
| `rsFh` | func | 370 | `(i32 i32 i32) -> ()` |
| `oGwq` | func | 254 | `(i32) -> (i32)` |
| `BF00` | func | 232 | `(i32) -> (i32)` |
| `nDv7` | func | 270 | `(i32) -> (i32)` |
| `Zn3O` | func | 251 | `(i32) -> (i32)` |
| `eTM3` | func | 352 | `(f64) -> (i32)` |
| `memory` | memory | 0 | `` |
| `tJCi` | func | 350 | `(i32) -> (i32 f64)` |
| `zJqj` | func | 89 | `() -> (i32)` |
| `nO7d` | func | 228 | `(i32) -> (i32)` |
| `XICY` | func | 388 | `(i32) -> (i32)` |
| `hg2c` | func | 326 | `(i32 i32) -> (i32 i32 i32)` |
| `Jc4g` | func | 162 | `(i32 i32) -> ()` |
| `OqKt` | func | 196 | `(i32) -> ()` |
| `RMbb` | func | 112 | `(i32 i32 i32 i32) -> ()` |
| `n0c2` | func | 334 | `(i32 i32 i32) -> (i32 i32)` |
| `wcqP` | func | 193 | `(i32 i32) -> ()` |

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
