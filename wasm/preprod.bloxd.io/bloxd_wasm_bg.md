# WASM module: `bloxd_wasm_bg`

> environment **preprod.bloxd.io** · build `li2brt.08939313` · analyzed 2026-12-14T23:24:00+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_bg.208657ea966e6af32914.wasm
> 388,408 bytes (379.3 KB) · sha256 `e1e324b0046174d9…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 387,697 → 388,408 bytes (+711)
- code bytes 370,687 → 371,382
- data bytes 13,598 → 13,614
- name-section module id `68b47be6de96fa2c.2504` → `1a1eeced5ad15cb6.2504` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/159 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 389 / 6 |
| Exports / imports | 159 / 6 |
| Code bytes (function bodies) | 371,382 (362.7 KB) |
| Total local variables | 3,568 |
| Instructions (scanable bodies) | 179,055 |
| Data segments / bytes | 26 / 13,614 |
| Element segments / entries | 1 / 57 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `1a1eeced5ad15cb6.2504` |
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
| 10 | code | 372,036 | 389 |
| 11 | data | 13,834 | 26 |
| 0 | custom:name | 29 | — |

## Types

64 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `() -> (i32 i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32 i32 i32)` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `xlgf.ofQD` | func | `(i32) -> ()` |
| 1 | `xlgf.L0qF` | func | `(i32 i32) -> (i32)` |
| 2 | `xlgf.f3lz` | func | `(i32) -> ()` |
| 3 | `xlgf.pLaG` | func | `(i32 i32) -> ()` |
| 4 | `xlgf.EvNa` | func | `() -> (f64)` |
| 5 | `xlgf.y01X` | func | `(i32 i32) -> ()` |

## Exports

159 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `cjwq` | func | 321 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `TSYL` | func | 312 | `(i32 i32) -> (i32 i32 i32 i32)` |
| `W1bT` | func | 256 | `(i32) -> (f64)` |
| `nHd1` | func | 386 | `(i32) -> (i32)` |
| `lKM2` | func | 314 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `Zd38` | func | 391 | `() -> (i32)` |
| `iPYy` | func | 313 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `jcIT` | func | 214 | `(i32) -> (i32)` |
| `Gnls` | func | 105 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `POPm` | func | 355 | `() -> (i32 i32)` |
| `gXJt` | func | 261 | `(i32) -> (i32)` |
| `BZAn` | func | 212 | `(i32) -> (i32)` |
| `IfIx` | func | 301 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `fylQ` | func | 247 | `(i32) -> (i32)` |
| `Eixp` | func | 298 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `w1gB` | func | 353 | `() -> (i32 i32)` |
| `pAbA` | func | 79 | `(i32) -> ()` |
| `NysM` | func | 250 | `(i32) -> (i32)` |
| `iQFT` | func | 215 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `nKHk` | func | 60 | `(i32 i32 i32 i32) -> ()` |
| `JrCv` | func | 336 | `(i32) -> (i32 i32 i32)` |
| `LiMK` | func | 304 | `(i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `XK2A` | func | 225 | `(i32) -> (i32)` |
| `acKr` | func | 180 | `(i32 i32) -> ()` |
| `tKDy` | func | 317 | `(i32 i32 i32 i32 i32) -> (i32 i32)` |
| `OS5Z` | func | 273 | `(i32) -> (i32)` |
| `Ihsw` | func | 29 | `(i32 i32 i32 i32) -> (i32)` |
| `D66J` | func | 175 | `(i32 i32 i32) -> ()` |
| `P2ck` | func | 253 | `(i32) -> (i32)` |
| `MDqV` | func | 303 | `(i32 i32 i32 i32 f64 f64 f64) -> (i32 i32)` |
| `M6MM` | func | 300 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `V8zY` | func | 292 | `(f64 f64 f64 f64 f64 f64 f64 i32) -> (i32 i32 i32)` |
| `EWbC` | func | 234 | `(i32 i32) -> (i32)` |
| `ZW2Z` | func | 190 | `(i32 i32) -> ()` |
| `eDWi` | func | 316 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `k56U` | func | 323 | `(i32 i32) -> (i32 i32 i32)` |
| `Twn6` | func | 319 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `MKNe` | func | 167 | `(i32 i32) -> ()` |
| `FFqr` | func | 352 | `() -> (i32 i32)` |
| `HCi8` | func | 392 | `() -> (i32)` |
| `YEBr` | func | 322 | `(i32 i32) -> (i32 i32 i32)` |
| `EFGy` | func | 262 | `(i32) -> (i32)` |
| `elgQ` | func | 235 | `(i32) -> ()` |
| `kclr` | func | 251 | `(i32) -> (i32)` |
| `wPKi` | func | 226 | `(i32) -> (i32)` |
| `vrvX` | func | 277 | `(i32) -> (i32)` |
| `rqar` | func | 258 | `(i32) -> (i32)` |
| `d00d` | func | 194 | `(i32) -> ()` |
| `ppsS` | func | 294 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `nfKl` | func | 326 | `(i32 i32) -> (i32 i32 i32)` |
| `ueDD` | func | 339 | `(i32 i32 i32) -> (i32 i32)` |
| `xo1u` | func | 272 | `(i32) -> (i32)` |
| `cwu1` | func | 324 | `(i32 i32) -> (i32 i32 i32)` |
| `iRnK` | func | 87 | `() -> (i32)` |
| `KQEi` | func | 10 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `d2is` | func | 248 | `(i32) -> (i32)` |
| `n8VB` | func | 295 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `PnOQ` | func | 354 | `() -> (i32 i32)` |
| `TjRy` | func | 279 | `(i32) -> (i32)` |
| `f6ZH` | func | 96 | `(i32 i32 i32 i32 i32) -> ()` |
| `h33S` | func | 393 | `() -> (i32)` |
| `Bwud` | func | 239 | `(i32 i32) -> ()` |
| `NdPv` | func | 283 | `() -> (i32)` |
| `W1IX` | func | 32 | `(i32 i32 i32) -> (i32)` |
| `nTaw` | func | 268 | `(i32) -> (i32)` |
| `AXUT` | func | 260 | `(i32) -> (i32)` |
| `mOCr` | func | 327 | `(i32 i32) -> (i32 i32 i32)` |
| `IjWT` | func | 254 | `(i32) -> (i32)` |
| `JTfp` | func | 185 | `(i32 i32) -> ()` |
| `DHxL` | func | 34 | `(i32) -> (i32)` |
| `cCS4` | func | 253 | `(i32) -> (i32)` |
| `FEnL` | func | 346 | `(i32) -> (i32 i32)` |
| `FBqy` | func | 208 | `(i32 i32 i32) -> ()` |
| `opLc` | func | 197 | `() -> (i32)` |
| `GiTI` | func | 252 | `(i32) -> (i32)` |
| `D3qZ` | func | 293 | `() -> ()` |
| `cPDX` | func | 274 | `(i32) -> (i32)` |
| `FxUZ` | func | 334 | `(i32) -> (i32 i32 i32)` |
| `i0Hg` | func | 228 | `(i32 i32) -> ()` |
| `BJ4Q` | func | 237 | `(i32 i32) -> (i32)` |
| `ci1R` | func | 344 | `(i32) -> (i32 i32)` |
| `jlLc` | func | 331 | `(i32 i32 i32) -> (i32 i32)` |
| `GPF9` | func | 153 | `(i32 i32 i32) -> ()` |
| `QWws` | func | 351 | `() -> (i32 i32)` |
| `Dpl2` | func | 264 | `(i32) -> (i32)` |
| `jJMH` | func | 88 | `() -> (i32)` |
| `Z8ND` | func | 328 | `(i32 i32) -> (i32 i32 i32)` |
| `Nniy` | func | 341 | `(i32 i32) -> (i32 i32)` |
| `YGKw` | func | 269 | `(i32) -> (i32)` |
| `eisQ` | func | 266 | `(i32) -> (i32)` |
| `duGZ` | func | 118 | `() -> (i32)` |
| `sRBS` | func | 226 | `(i32) -> (i32)` |
| `t1M5` | func | 257 | `(i32) -> (i32)` |
| `zPVc` | func | 286 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64 i32) -> (f64 i32 i32)` |
| `lmYq` | func | 189 | `(i32 i32) -> ()` |
| `a0z2` | func | 275 | `(i32) -> (i32)` |
| `uhdf` | func | 230 | `(i32) -> (i32)` |
| `yOUs` | func | 345 | `(i32) -> (i32 i32)` |
| `IfyN` | func | 338 | `(i32 i32 i32) -> (i32 i32)` |
| `VRrk` | func | 259 | `(i32) -> (i32)` |
| `MRkC` | func | 368 | `(i32 i32 i32) -> ()` |
| `G9wv` | func | 117 | `(i32 i32 i32 i32) -> ()` |
| `Hx5f` | func | 110 | `(i32 i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `pNOy` | func | 265 | `(i32) -> (i32)` |
| `v7rz` | global | 2 | `` |
| `EOEC` | func | 255 | `(i32) -> (i32)` |
| `AYCY` | func | 387 | `(i32) -> ()` |
| `KJDX` | func | 154 | `(i32 i32) -> (i32)` |
| `SdjT` | func | 263 | `(i32) -> (i32)` |
| `isdK` | func | 333 | `(i32 i32 i32) -> (i32 i32)` |
| `upiA` | func | 13 | `(i32) -> (i32)` |
| `Vm7F` | func | 296 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `wUJD` | func | 104 | `(i32 i32 i32) -> ()` |
| `E3FU` | func | 94 | `(i32 i32 i32 i32) -> (i32)` |
| `B3Ee` | func | 362 | `() -> (i32)` |
| `a9tf` | func | 290 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `yDQu` | func | 139 | `() -> (i32)` |
| `Bib1` | func | 166 | `(i32 i32) -> ()` |
| `LTza` | func | 340 | `(i32 i32 i32) -> (i32 i32)` |
| `qTCr` | func | 320 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `YFSt` | func | 297 | `(i32 i32) -> (i32)` |
| `vcuL` | func | 315 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `i9NM` | global | 1 | `` |
| `U486` | func | 293 | `() -> ()` |
| `yQnp` | func | 318 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `Si6z` | func | 144 | `(i32 i32 i32) -> ()` |
| `HYID` | func | 271 | `(i32) -> (i32)` |
| `vkzN` | func | 278 | `(i32) -> (i32)` |
| `TI8T` | func | 241 | `(i32) -> ()` |
| `mQcT` | func | 178 | `() -> (i32)` |
| `OE4i` | func | 299 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `FEyv` | func | 188 | `(i32 i32 i32 i32) -> (i32)` |
| `GiAp` | func | 267 | `(i32) -> (i32)` |
| `jjHA` | func | 343 | `(i32 i32) -> (i32 i32)` |
| `IQd9` | func | 356 | `() -> (i32 i32)` |
| `Pu4W` | func | 329 | `(i32 f64) -> (i32 i32 i32)` |
| `FZx3` | func | 270 | `(i32) -> (i32)` |
| `eTRw` | func | 349 | `(i32) -> (i32 i32)` |
| `A756` | func | 347 | `(i32) -> (i32 i32)` |
| `fTGh` | func | 160 | `(i32 i32) -> ()` |
| `joDH` | func | 191 | `(i32 i32) -> ()` |
| `W5Cs` | func | 335 | `(i32 i32 i32) -> (i32 i32)` |
| `YuDL` | func | 330 | `(i32 i32 i32) -> (i32 i32)` |
| `p585` | func | 348 | `(i32) -> (i32 f64)` |
| `ne45` | func | 206 | `(i32 i32 i32) -> ()` |
| `a5oc` | func | 325 | `(i32 i32) -> (i32 i32 i32)` |
| `Axxq` | func | 198 | `() -> (i32)` |
| `vFoW` | func | 302 | `(i32 i32 i32 i32) -> (i32)` |
| `RPRT` | func | 36 | `(i32 i32) -> (i32)` |
| `m3pF` | func | 213 | `(i32) -> (i32)` |
| `aogF` | func | 249 | `(i32) -> (i32)` |
| `ZXZR` | func | 342 | `(i32 i32) -> (i32 i32)` |
| `B6rn` | func | 111 | `(i32 i32 i32 i32) -> ()` |
| `zgTM` | func | 169 | `() -> (i32)` |
| `CUsh` | func | 350 | `(f64) -> (i32)` |
| `pRvn` | func | 337 | `(i32) -> (i32 i32 i32)` |
| `oWwT` | func | 332 | `(i32 i32 i32) -> (i32 i32)` |
| `meEU` | func | 388 | `() -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 58 · max 58
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1063144, `i32` = i32.const 1063520

## Functions

- 389 bodies · 371,382 code bytes · avg 954 B
- instruction scan: 389 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 38 |
| <= 64 bytes | 12 |
| <= 128 bytes | 81 |
| <= 256 bytes | 45 |
| <= 512 bytes | 85 |
| <= 1024 bytes | 62 |
| <= 2048 bytes | 34 |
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
| 7 | `(i32) -> (i32)` | 64 | 4,906 | 2,263 | local.get×784, local.tee×140, i32.const×126, local.set×105, br_if×79 |
| 8 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 61 | 4,733 | 2,232 | local.get×802, local.tee×135, i32.const×111, local.set×98, i32.add×84 |
| 9 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 61 | 4,674 | 2,207 | local.get×793, local.tee×131, i32.const×108, local.set×96, br_if×82 |
| 10 | `(i32) -> (i32)` | 9 | 4,905 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 11 | `(i32 i32 i32) -> ()` | 65 | 4,036 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 12 | `(i32 i32 i32 i32) -> ()` | 29 | 3,273 | 1,826 | local.get×749, local.tee×214, select×149, i32.const×97, i32.lt_s×78 |
| 13 | `(i32 i32 i32) -> (i32)` | 30 | 2,985 | 1,579 | local.get×405, i32.const×226, local.set×135, i32.add×87, end×87 |
| 14 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 34 | 3,176 | 1,613 | local.get×495, i32.const×192, local.set×136, local.tee×82, i32.load×82 |
| 15 | `(i32 i32 i32 i32 i32) -> ()` | 30 | 2,784 | 1,478 | local.get×437, i32.const×198, local.set×104, i32.add×82, local.tee×65 |
| 16 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 6,604 | 3,576 | local.get×1132, i32.const×425, local.set×326, i32.add×184, br_if×168 |
| 17 | `(i32 i32 i32) -> ()` | 33 | 2,920 | 1,226 | local.get×313, i32.const×117, f64.const×93, local.tee×74, br_if×65 |
| 18 | `(i32 i32 i32) -> ()` | 39 | 2,718 | 1,354 | local.get×474, i32.const×163, end×109, if×99, call×93 |
| 20 | `(i32 i32 i32 f64) -> (f64)` | 33 | 2,380 | 1,211 | local.get×321, i32.const×118, br_if×101, f64.load×69, local.tee×65 |
| 21 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 35 | 4,082 | 2,007 | local.get×503, i32.const×244, local.tee×137, i32.add×118, local.set×97 |
| 28 | `(i32) -> (i32)` | 51 | 2,296 | 1,060 | local.get×309, i32.const×95, local.set×71, local.tee×64, i32.add×38 |
| 86 | `(i32 i32 i32 i32 i32) -> ()` | 21 | 2,228 | 1,062 | local.get×265, i32.const×120, local.tee×67, i32.add×65, i64.const×56 |
| 209 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` | 61 | 13,606 | 6,082 | local.get×1875, i32.const×771, local.set×335, i32.add×279, end×254 |
| 288 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` | 31 | 3,149 | 1,518 | local.get×374, i32.const×205, i32.add×89, local.tee×84, end×74 |
| 293 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` | 142 | 45,730 | 22,887 | local.get×6662, i32.const×3237, i32.add×1557, local.set×1464, local.tee×1276 |
| 309 | `(i32 i32 i32) -> (i32 i32 i32)` | 94 | 35,198 | 15,249 | local.get×4869, i32.const×1101, local.set×824, local.tee×702, end×506 |
| 312 | `(i32 i32 i32) -> (i32 i32 i32)` | 88 | 8,274 | 4,113 | local.get×1133, i32.const×480, local.set×246, local.tee×222, i32.add×201 |
| 314 | `(i32 i32 i32 i32) -> (i32 i32)` | 16 | 3,241 | 1,460 | local.get×430, i32.const×218, local.tee×87, i32.add×82, local.set×62 |
| 326 | `(i32 i32 i32) -> (i32 i32)` | 19 | 2,781 | 1,214 | local.get×345, i32.const×147, i32.load×92, i32.add×67, local.tee×61 |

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
| `local.get` | 52,897 |
| `i32.const` | 21,211 |
| `local.tee` | 9,362 |
| `local.set` | 9,264 |
| `i32.add` | 9,080 |
| `end` | 7,671 |
| `i32.load` | 6,883 |
| `br_if` | 5,516 |
| `i32.store` | 4,676 |
| `block` | 3,512 |
| `if` | 3,011 |
| `call` | 2,761 |
| `i64.store` | 2,465 |
| `i32.sub` | 2,313 |
| `i32.and` | 2,177 |
| `i32.shl` | 2,158 |
| `br` | 2,089 |
| `i32.eqz` | 2,069 |
| `i64.const` | 2,069 |
| `i64.load` | 1,543 |
| `i32.load8_u` | 1,503 |
| `select` | 1,403 |
| `f64.load` | 1,391 |
| `i32.store8` | 1,263 |
| `i32.eq` | 1,126 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 389/389 (degraded: 0)
