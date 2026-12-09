# WASM module: `bloxd_wasm_bg`

> environment **staging.bloxd.io** · build `pj3onf.6e808522` · analyzed 2026-12-09T10:25:53+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_bg.5f8c972450ecfb7d4d0f.wasm
> 387,896 bytes (378.8 KB) · sha256 `0259bb3ada4593a7…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 387,792 → 387,896 bytes (+104)
- data bytes 13,598 → 13,702
- name-section module id `31ccbf8cf66d93f7.2504` → `603831af9d0a02ca.2504` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/159 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `cannot modify the panic hook from a panicking threado`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`
- removed embedded strings: `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/`; `cannot modify the panic hook from a panicking thread;`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 389 / 6 |
| Exports / imports | 159 / 6 |
| Code bytes (function bodies) | 370,782 (362.1 KB) |
| Total local variables | 3,541 |
| Instructions (scanable bodies) | 178,694 |
| Data segments / bytes | 26 / 13,702 |
| Element segments / entries | 1 / 57 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `603831af9d0a02ca.2504` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 598 | 64 |
| 2 | import | 73 | 6 |
| 3 | function | 391 | 389 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,255 | 159 |
| 9 | element | 120 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 371,436 | 389 |
| 11 | data | 13,922 | 26 |
| 0 | custom:name | 29 | — |

## Types

64 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `() -> (i32 i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32 i32 i32)` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `yqR7.TB4u` | func | `(i32) -> ()` |
| 1 | `yqR7.kHWM` | func | `(i32 i32) -> (i32)` |
| 2 | `yqR7.FyOJ` | func | `(i32) -> ()` |
| 3 | `yqR7.kLWu` | func | `(i32 i32) -> ()` |
| 4 | `yqR7.QUva` | func | `() -> (f64)` |
| 5 | `yqR7.XKJH` | func | `(i32 i32) -> ()` |

## Exports

159 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `tlgK` | func | 185 | `(i32 i32) -> ()` |
| `sV1c` | func | 319 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `t0TV` | func | 257 | `(i32) -> (i32)` |
| `PmL7` | func | 175 | `(i32 i32 i32) -> ()` |
| `Cxdk` | func | 274 | `(i32) -> (i32)` |
| `BE1m` | func | 328 | `(i32 i32) -> (i32 i32 i32)` |
| `yV4Q` | func | 293 | `() -> ()` |
| `oASR` | func | 241 | `(i32) -> ()` |
| `WXc8` | func | 144 | `(i32 i32 i32) -> ()` |
| `znZj` | func | 29 | `(i32 i32 i32 i32) -> (i32)` |
| `C8nL` | func | 208 | `(i32 i32 i32) -> ()` |
| `OXlE` | func | 317 | `(i32 i32 i32 i32 i32) -> (i32 i32)` |
| `Fpjf` | func | 249 | `(i32) -> (i32)` |
| `dnmr` | func | 270 | `(i32) -> (i32)` |
| `Ic1D` | func | 213 | `(i32) -> (i32)` |
| `WFoG` | func | 275 | `(i32) -> (i32)` |
| `DkgP` | func | 256 | `(i32) -> (f64)` |
| `soLd` | func | 303 | `(i32 i32 i32 i32 f64 f64 f64) -> (i32 i32)` |
| `UGOk` | func | 337 | `(i32) -> (i32 i32 i32)` |
| `yjlF` | func | 391 | `() -> (i32)` |
| `hp2A` | func | 251 | `(i32) -> (i32)` |
| `lNM3` | func | 340 | `(i32 i32 i32) -> (i32 i32)` |
| `BLu4` | func | 341 | `(i32 i32) -> (i32 i32)` |
| `Gj7G` | func | 252 | `(i32) -> (i32)` |
| `G91X` | func | 265 | `(i32) -> (i32)` |
| `qD7d` | func | 271 | `(i32) -> (i32)` |
| `BH7G` | func | 316 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `spWP` | func | 273 | `(i32) -> (i32)` |
| `F42u` | func | 352 | `() -> (i32 i32)` |
| `IXXM` | func | 160 | `(i32 i32) -> ()` |
| `hltp` | func | 321 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `uW21` | func | 214 | `(i32) -> (i32)` |
| `eINa` | func | 286 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64 i32) -> (f64 i32 i32)` |
| `PU4x` | func | 295 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `Hyyy` | func | 314 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `oXMY` | func | 277 | `(i32) -> (i32)` |
| `DApH` | func | 393 | `() -> (i32)` |
| `vh9m` | func | 322 | `(i32 i32) -> (i32 i32 i32)` |
| `NPpP` | func | 350 | `(f64) -> (i32)` |
| `FcUi` | func | 247 | `(i32) -> (i32)` |
| `KuGD` | func | 269 | `(i32) -> (i32)` |
| `WOHE` | func | 111 | `(i32 i32 i32 i32) -> ()` |
| `iAjS` | func | 334 | `(i32) -> (i32 i32 i32)` |
| `UFPf` | func | 283 | `() -> (i32)` |
| `naTi` | func | 248 | `(i32) -> (i32)` |
| `O6VL` | func | 298 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `YEK5` | func | 154 | `(i32 i32) -> (i32)` |
| `bivW` | func | 36 | `(i32 i32) -> (i32)` |
| `f0XN` | func | 267 | `(i32) -> (i32)` |
| `uc6w` | func | 278 | `(i32) -> (i32)` |
| `G3ng` | func | 139 | `() -> (i32)` |
| `o33h` | func | 330 | `(i32 i32 i32) -> (i32 i32)` |
| `ixQO` | func | 13 | `(i32) -> (i32)` |
| `Mca6` | func | 333 | `(i32 i32 i32) -> (i32 i32)` |
| `HAyS` | func | 239 | `(i32 i32) -> ()` |
| `uw6X` | func | 345 | `(i32) -> (i32 i32)` |
| `eFVB` | func | 325 | `(i32 i32) -> (i32 i32 i32)` |
| `mXiG` | func | 335 | `(i32 i32 i32) -> (i32 i32)` |
| `Ibjy` | func | 94 | `(i32 i32 i32 i32) -> (i32)` |
| `yBON` | func | 234 | `(i32 i32) -> (i32)` |
| `RX3s` | func | 279 | `(i32) -> (i32)` |
| `cGGx` | func | 206 | `(i32 i32 i32) -> ()` |
| `t0bS` | func | 349 | `(i32) -> (i32 i32)` |
| `myOt` | func | 197 | `() -> (i32)` |
| `Maw0` | func | 315 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `pu7C` | func | 326 | `(i32 i32) -> (i32 i32 i32)` |
| `klRN` | func | 268 | `(i32) -> (i32)` |
| `Ffy0` | func | 329 | `(i32 f64) -> (i32 i32 i32)` |
| `Kk2a` | func | 32 | `(i32 i32 i32) -> (i32)` |
| `bi3D` | func | 88 | `() -> (i32)` |
| `GCYh` | func | 79 | `(i32) -> ()` |
| `gxiy` | func | 259 | `(i32) -> (i32)` |
| `tDhk` | func | 118 | `() -> (i32)` |
| `TSHR` | func | 386 | `(i32) -> (i32)` |
| `xwOB` | func | 254 | `(i32) -> (i32)` |
| `xLzw` | func | 342 | `(i32 i32) -> (i32 i32)` |
| `lJez` | func | 255 | `(i32) -> (i32)` |
| `oYPL` | func | 336 | `(i32) -> (i32 i32 i32)` |
| `Ms4F` | func | 264 | `(i32) -> (i32)` |
| `igJ1` | func | 299 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `n5Gw` | func | 292 | `(f64 f64 f64 f64 f64 f64 f64 i32) -> (i32 i32 i32)` |
| `xQPH` | func | 388 | `() -> ()` |
| `nZBF` | func | 355 | `() -> (i32 i32)` |
| `fpEM` | func | 253 | `(i32) -> (i32)` |
| `WUnY` | func | 105 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rdUM` | func | 392 | `() -> (i32)` |
| `hqGo` | func | 178 | `() -> (i32)` |
| `Sh5g` | func | 302 | `(i32 i32 i32 i32) -> (i32)` |
| `QeOL` | func | 301 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `keJT` | func | 110 | `(i32 i32 i32 i32) -> ()` |
| `Z63d` | func | 96 | `(i32 i32 i32 i32 i32) -> ()` |
| `idJG` | global | 2 | `` |
| `iAD2` | func | 228 | `(i32 i32) -> ()` |
| `nN3v` | func | 235 | `(i32) -> ()` |
| `zmDC` | func | 304 | `(i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `Mfe3` | global | 1 | `` |
| `UJOy` | func | 263 | `(i32) -> (i32)` |
| `dc7H` | func | 117 | `(i32 i32 i32 i32) -> ()` |
| `MX5P` | func | 351 | `() -> (i32 i32)` |
| `loJi` | func | 347 | `(i32) -> (i32 i32)` |
| `kxXV` | func | 353 | `() -> (i32 i32)` |
| `sIw1` | func | 354 | `() -> (i32 i32)` |
| `tuUN` | func | 356 | `() -> (i32 i32)` |
| `BWmH` | func | 226 | `(i32) -> (i32)` |
| `LNp0` | func | 348 | `(i32) -> (i32 f64)` |
| `mWce` | func | 293 | `() -> ()` |
| `wZAi` | func | 324 | `(i32 i32) -> (i32 i32 i32)` |
| `RFlu` | func | 297 | `(i32 i32) -> (i32)` |
| `xML5` | func | 188 | `(i32 i32 i32 i32) -> (i32)` |
| `HvjN` | func | 153 | `(i32 i32 i32) -> ()` |
| `jJUR` | func | 215 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `O4m6` | func | 332 | `(i32 i32 i32) -> (i32 i32)` |
| `yZtS` | func | 190 | `(i32 i32) -> ()` |
| `dLJ9` | func | 261 | `(i32) -> (i32)` |
| `FxuG` | func | 169 | `() -> (i32)` |
| `y2an` | func | 230 | `(i32) -> (i32)` |
| `mNCT` | func | 226 | `(i32) -> (i32)` |
| `xLZS` | func | 294 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `Ybkc` | func | 312 | `(i32 i32) -> (i32 i32 i32 i32)` |
| `R5Kr` | func | 260 | `(i32) -> (i32)` |
| `EHj3` | func | 262 | `(i32) -> (i32)` |
| `eF6I` | func | 320 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `Xqxh` | func | 191 | `(i32 i32) -> ()` |
| `VynR` | func | 87 | `() -> (i32)` |
| `DUOi` | func | 387 | `(i32) -> ()` |
| `qJaX` | func | 272 | `(i32) -> (i32)` |
| `hyy6` | func | 237 | `(i32 i32) -> (i32)` |
| `HHnW` | func | 346 | `(i32) -> (i32 i32)` |
| `ZZw6` | func | 290 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `X06Y` | func | 362 | `() -> (i32)` |
| `ZXXT` | func | 368 | `(i32 i32 i32) -> ()` |
| `ZOTx` | func | 331 | `(i32 i32 i32) -> (i32 i32)` |
| `nXKn` | func | 189 | `(i32 i32) -> ()` |
| `EBJb` | func | 60 | `(i32 i32 i32 i32) -> ()` |
| `eIWT` | func | 258 | `(i32) -> (i32)` |
| `xp7q` | func | 212 | `(i32) -> (i32)` |
| `U4Qa` | func | 194 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `OhGS` | func | 250 | `(i32) -> (i32)` |
| `czGM` | func | 323 | `(i32 i32) -> (i32 i32 i32)` |
| `Mdgd` | func | 296 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `Tx6v` | func | 338 | `(i32 i32 i32) -> (i32 i32)` |
| `W8kN` | func | 225 | `(i32) -> (i32)` |
| `doAq` | func | 343 | `(i32 i32) -> (i32 i32)` |
| `xbF9` | func | 266 | `(i32) -> (i32)` |
| `q5iO` | func | 253 | `(i32) -> (i32)` |
| `u2qZ` | func | 344 | `(i32) -> (i32 i32)` |
| `Hfpl` | func | 300 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `VNJd` | func | 198 | `() -> (i32)` |
| `by63` | func | 313 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `R3zs` | func | 10 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Yhad` | func | 339 | `(i32 i32 i32) -> (i32 i32)` |
| `RDC6` | func | 166 | `(i32 i32) -> ()` |
| `bFVh` | func | 327 | `(i32 i32) -> (i32 i32 i32)` |
| `IMXm` | func | 34 | `(i32) -> (i32)` |
| `vwDq` | func | 104 | `(i32 i32 i32) -> ()` |
| `RcKb` | func | 180 | `(i32 i32) -> ()` |
| `aMzo` | func | 318 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `Oe5G` | func | 167 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 58 · max 58
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1063232, `i32` = i32.const 1063616

## Functions

- 389 bodies · 370,782 code bytes · avg 953 B
- instruction scan: 389 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 38 |
| <= 64 bytes | 12 |
| <= 128 bytes | 81 |
| <= 256 bytes | 45 |
| <= 512 bytes | 85 |
| <= 1024 bytes | 63 |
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
| 5 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 93 | 6,793 | 3,578 | local.get×1101, i32.const×418, local.set×285, i32.add×200, br_if×188 |
| 6 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 34 | 4,229 | 2,264 | local.get×700, i32.const×261, i32.add×236, local.set×234, br_if×100 |
| 7 | `(i32) -> (i32)` | 64 | 4,906 | 2,263 | local.get×784, local.tee×140, i32.const×126, local.set×105, br_if×79 |
| 8 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 61 | 4,733 | 2,232 | local.get×802, local.tee×135, i32.const×111, local.set×98, i32.add×84 |
| 9 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 61 | 4,674 | 2,207 | local.get×793, local.tee×131, i32.const×108, local.set×96, br_if×82 |
| 10 | `(i32) -> (i32)` | 9 | 4,905 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 11 | `(i32 i32 i32) -> ()` | 65 | 4,036 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 12 | `(i32 i32 i32 i32) -> ()` | 29 | 3,273 | 1,826 | local.get×749, local.tee×214, select×149, i32.const×97, i32.lt_s×78 |
| 13 | `(i32 i32 i32) -> (i32)` | 30 | 2,985 | 1,579 | local.get×405, i32.const×226, local.set×135, i32.add×87, end×87 |
| 14 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 34 | 3,176 | 1,613 | local.get×495, i32.const×192, local.set×136, local.tee×82, i32.load×82 |
| 15 | `(i32 i32 i32 i32 i32) -> ()` | 30 | 2,784 | 1,478 | local.get×437, i32.const×198, local.set×104, i32.add×82, local.tee×65 |
| 16 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 62 | 5,924 | 3,200 | local.get×1033, i32.const×375, local.set×294, i32.add×154, br_if×145 |
| 17 | `(i32 i32 i32) -> ()` | 33 | 2,920 | 1,226 | local.get×313, i32.const×117, f64.const×93, local.tee×74, br_if×65 |
| 18 | `(i32 i32 i32) -> ()` | 39 | 2,718 | 1,354 | local.get×474, i32.const×163, end×109, if×99, call×93 |
| 20 | `(i32 i32 i32 f64) -> (f64)` | 33 | 2,380 | 1,211 | local.get×321, i32.const×118, br_if×101, f64.load×69, local.tee×65 |
| 21 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 35 | 4,082 | 2,007 | local.get×503, i32.const×244, local.tee×137, i32.add×118, local.set×97 |
| 28 | `(i32) -> (i32)` | 51 | 2,296 | 1,060 | local.get×309, i32.const×95, local.set×71, local.tee×64, i32.add×38 |
| 86 | `(i32 i32 i32 i32 i32) -> ()` | 21 | 2,228 | 1,062 | local.get×265, i32.const×120, local.tee×67, i32.add×65, i64.const×56 |
| 209 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` | 50 | 13,973 | 6,290 | local.get×1960, i32.const×791, local.set×327, i32.add×303, end×262 |
| 288 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` | 31 | 3,149 | 1,518 | local.get×374, i32.const×205, i32.add×89, local.tee×84, end×74 |
| 293 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` | 142 | 45,712 | 22,878 | local.get×6661, i32.const×3233, i32.add×1557, local.set×1464, local.tee×1276 |
| 309 | `(i32 i32 i32) -> (i32 i32 i32)` | 94 | 35,198 | 15,249 | local.get×4869, i32.const×1101, local.set×824, local.tee×702, end×506 |
| 312 | `(i32 i32 i32) -> (i32 i32 i32)` | 88 | 8,369 | 4,132 | local.get×1124, i32.const×475, local.set×251, local.tee×234, i32.add×198 |
| 314 | `(i32 i32 i32 i32) -> (i32 i32)` | 16 | 3,241 | 1,460 | local.get×430, i32.const×218, local.tee×87, i32.add×82, local.set×62 |
| 326 | `(i32 i32 i32) -> (i32 i32)` | 19 | 2,781 | 1,214 | local.get×345, i32.const×147, i32.load×92, i32.add×67, local.tee×61 |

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
| `local.get` | 52,822 |
| `i32.const` | 21,142 |
| `local.tee` | 9,363 |
| `local.set` | 9,210 |
| `i32.add` | 9,055 |
| `end` | 7,641 |
| `i32.load` | 6,867 |
| `br_if` | 5,480 |
| `i32.store` | 4,668 |
| `block` | 3,487 |
| `if` | 3,010 |
| `call` | 2,760 |
| `i64.store` | 2,467 |
| `i32.sub` | 2,327 |
| `i32.and` | 2,161 |
| `i32.shl` | 2,124 |
| `i64.const` | 2,089 |
| `br` | 2,076 |
| `i32.eqz` | 2,067 |
| `i64.load` | 1,548 |
| `i32.load8_u` | 1,501 |
| `select` | 1,401 |
| `f64.load` | 1,391 |
| `i32.store8` | 1,274 |
| `i32.eq` | 1,124 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 389/389 (degraded: 0)
