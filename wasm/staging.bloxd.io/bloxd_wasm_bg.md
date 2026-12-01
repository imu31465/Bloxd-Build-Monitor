# WASM module: `bloxd_wasm_bg`

> environment **staging.bloxd.io** · build `2goem.1258214c` · analyzed 2026-12-01T10:41:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_bg.58a912fdc54c5eedbba2.wasm
> 360,848 bytes (352.4 KB) · sha256 `6ff2d8cb677fe1c8…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `2246a460e7578f8b.2468` → `a1cad6290192c38d.2468` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/158 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 378 / 6 |
| Exports / imports | 158 / 6 |
| Code bytes (function bodies) | 343,974 (335.9 KB) |
| Total local variables | 3,394 |
| Instructions (scanable bodies) | 166,638 |
| Data segments / bytes | 25 / 13,529 |
| Element segments / entries | 1 / 57 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `a1cad6290192c38d.2468` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 581 | 62 |
| 2 | import | 73 | 6 |
| 3 | function | 380 | 378 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,247 | 158 |
| 9 | element | 120 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 344,606 | 378 |
| 11 | data | 13,740 | 25 |
| 0 | custom:name | 29 | — |

## Types

62 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `() -> (i32 i32)` ×1, `(i32 i32 i32) -> ()` ×1, `() -> (i32 i32 i32)` ×1

## Imports

6 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `z3Jb.GbBu` | func | `(i32) -> ()` |
| 1 | `z3Jb.kUYk` | func | `(i32 i32) -> (i32)` |
| 2 | `z3Jb.n3p5` | func | `(i32) -> ()` |
| 3 | `z3Jb.YIPz` | func | `(i32 i32) -> ()` |
| 4 | `z3Jb.EaoD` | func | `() -> (f64)` |
| 5 | `z3Jb.cD3a` | func | `(i32 i32) -> ()` |

## Exports

158 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `IbgP` | func | 301 | `(i32 i32) -> (i32 i32 i32 i32)` |
| `dijk` | func | 342 | `() -> (i32 i32)` |
| `aoof` | func | 197 | `(i32 i32 i32) -> ()` |
| `fklj` | func | 304 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `ON0s` | func | 228 | `(i32 i32) -> ()` |
| `kEz0` | func | 319 | `(i32 i32 i32) -> (i32 i32)` |
| `WDM2` | func | 251 | `(i32) -> (i32)` |
| `MM69` | func | 282 | `() -> ()` |
| `i6CO` | func | 291 | `(i32 i32 i32 i32) -> (i32)` |
| `Hg4d` | func | 264 | `(i32) -> (i32)` |
| `wIDZ` | func | 215 | `(i32) -> (i32)` |
| `ysbg` | func | 289 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `lMa9` | func | 288 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `JIeA` | func | 224 | `(i32) -> ()` |
| `Qge0` | func | 16 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `ZUWp` | func | 170 | `(i32 i32) -> ()` |
| `V6bb` | global | 2 | `` |
| `vNZ1` | func | 338 | `(i32) -> (i32 i32)` |
| `I8Tk` | func | 310 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `HsmS` | func | 344 | `() -> (i32 i32)` |
| `syNx` | func | 375 | `(i32) -> (i32)` |
| `EYXP` | func | 318 | `(i32 f64) -> (i32 i32 i32)` |
| `dlrq` | func | 257 | `(i32) -> (i32)` |
| `oeJe` | func | 29 | `(i32 i32 i32 i32) -> (i32)` |
| `OqoO` | func | 351 | `() -> (i32)` |
| `iIv8` | func | 115 | `() -> (i32)` |
| `qXjg` | func | 223 | `(i32 i32) -> (i32)` |
| `mGdA` | func | 93 | `(i32 i32 i32 i32) -> (i32)` |
| `oQR5` | func | 241 | `(i32) -> (i32)` |
| `u6Kq` | func | 312 | `(i32 i32) -> (i32 i32 i32)` |
| `Ehgp` | func | 339 | `(f64) -> (i32)` |
| `f34G` | func | 377 | `() -> ()` |
| `WTsf` | func | 266 | `(i32) -> (i32)` |
| `Mki0` | func | 246 | `(i32) -> (i32)` |
| `np5n` | func | 279 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `zTwj` | func | 302 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `sBSw` | func | 316 | `(i32 i32) -> (i32 i32 i32)` |
| `dQks` | func | 183 | `(i32) -> ()` |
| `rmJ7` | func | 219 | `(i32) -> (i32)` |
| `uDwg` | func | 357 | `(i32 i32 i32) -> ()` |
| `QUvt` | func | 178 | `(i32 i32) -> ()` |
| `dIys` | func | 249 | `(i32) -> (i32)` |
| `x2Mo` | func | 380 | `() -> (i32)` |
| `dlfJ` | func | 242 | `(i32) -> (i32)` |
| `nfEU` | func | 59 | `(i32 i32 i32 i32) -> ()` |
| `fcwr` | func | 321 | `(i32 i32 i32) -> (i32 i32)` |
| `PSIa` | func | 237 | `(i32) -> (i32)` |
| `HgZa` | func | 331 | `(i32 i32) -> (i32 i32)` |
| `cYTV` | func | 293 | `(i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `ZKHn` | func | 268 | `(i32) -> (i32)` |
| `IAg9` | func | 131 | `() -> (i32)` |
| `EjjN` | func | 327 | `(i32 i32 i32) -> (i32 i32)` |
| `GZNQ` | func | 255 | `(i32) -> (i32)` |
| `X67j` | func | 332 | `(i32 i32) -> (i32 i32)` |
| `qYkP` | func | 337 | `(i32) -> (i32 f64)` |
| `lreP` | func | 329 | `(i32 i32 i32) -> (i32 i32)` |
| `nxHd` | func | 136 | `(i32 i32 i32) -> ()` |
| `bTnI` | func | 345 | `() -> (i32 i32)` |
| `btC9` | func | 323 | `(i32) -> (i32 i32 i32)` |
| `MQvX` | func | 103 | `(i32 i32 i32) -> ()` |
| `Suzb` | func | 236 | `(i32) -> (i32)` |
| `GWl0` | func | 151 | `(i32 i32) -> ()` |
| `dODl` | func | 201 | `(i32) -> (i32)` |
| `cVSy` | func | 36 | `(i32 i32) -> (i32)` |
| `vjuC` | func | 340 | `() -> (i32 i32)` |
| `UXN1` | func | 311 | `(i32 i32) -> (i32 i32 i32)` |
| `memory` | memory | 0 | `` |
| `ydjf` | func | 336 | `(i32) -> (i32 i32)` |
| `XJpB` | func | 315 | `(i32 i32) -> (i32 i32 i32)` |
| `k3HK` | func | 180 | `(i32 i32) -> ()` |
| `ssIi` | func | 267 | `(i32) -> (i32)` |
| `oTBU` | func | 341 | `() -> (i32 i32)` |
| `dAwP` | func | 86 | `() -> (i32)` |
| `SS0L` | func | 285 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `N1jw` | func | 284 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `igvH` | func | 334 | `(i32) -> (i32 i32)` |
| `N2Fh` | func | 333 | `(i32) -> (i32 i32)` |
| `NI99` | func | 275 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64 i32) -> (f64 i32 i32)` |
| `ejSt` | func | 230 | `(i32) -> ()` |
| `pULv` | func | 254 | `(i32) -> (i32)` |
| `W3jX` | func | 325 | `(i32) -> (i32 i32 i32)` |
| `LZCA` | func | 104 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Ny3l` | func | 253 | `(i32) -> (i32)` |
| `jAPc` | func | 326 | `(i32) -> (i32 i32 i32)` |
| `tSIf` | func | 320 | `(i32 i32 i32) -> (i32 i32)` |
| `b02i` | func | 217 | `(i32 i32) -> ()` |
| `bNGg` | func | 283 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` |
| `NOa7` | func | 381 | `() -> (i32)` |
| `gUJD` | func | 258 | `(i32) -> (i32)` |
| `W3rx` | global | 1 | `` |
| `zIzV` | func | 343 | `() -> (i32 i32)` |
| `d90N` | func | 313 | `(i32 i32) -> (i32 i32 i32)` |
| `VnVl` | func | 330 | `(i32 i32) -> (i32 i32)` |
| `nRAr` | func | 328 | `(i32 i32 i32) -> (i32 i32)` |
| `My35` | func | 244 | `(i32) -> (i32)` |
| `FT22` | func | 226 | `(i32 i32) -> (i32)` |
| `jhHM` | func | 290 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `wEkr` | func | 174 | `(i32 i32) -> ()` |
| `jcsK` | func | 239 | `(i32) -> (i32)` |
| `LKlD` | func | 214 | `(i32) -> (i32)` |
| `hFdh` | func | 195 | `(i32 i32 i32) -> ()` |
| `sYQ8` | func | 34 | `(i32) -> (i32)` |
| `jOE8` | func | 238 | `(i32) -> (i32)` |
| `nfuB` | func | 322 | `(i32 i32 i32) -> (i32 i32)` |
| `T9R7` | func | 240 | `(i32) -> (i32)` |
| `USV6` | func | 262 | `(i32) -> (i32)` |
| `UaQZ` | func | 77 | `(i32) -> ()` |
| `D81V` | func | 145 | `(i32 i32) -> (i32)` |
| `UJ2j` | func | 114 | `(i32 i32 i32 i32) -> ()` |
| `yTHf` | func | 256 | `(i32) -> (i32)` |
| `H0dQ` | func | 308 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `Iwg5` | func | 94 | `(i32 i32 i32 i32 i32) -> ()` |
| `IvNU` | func | 179 | `(i32 i32) -> ()` |
| `ucaW` | func | 187 | `() -> (i32)` |
| `YPhE` | func | 281 | `(f64 f64 f64 f64 f64 f64 f64 i32) -> (i32 i32 i32)` |
| `VVYE` | func | 314 | `(i32 i32) -> (i32 i32 i32)` |
| `YpZq` | func | 204 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `uKqO` | func | 109 | `(i32 i32 i32 i32) -> ()` |
| `J4bQ` | func | 305 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `IYJ9` | func | 166 | `() -> (i32)` |
| `S7Wx` | func | 261 | `(i32) -> (i32)` |
| `ZYJS` | func | 32 | `(i32 i32 i32) -> (i32)` |
| `T4Rt` | func | 157 | `(i32 i32) -> ()` |
| `QfWy` | func | 158 | `(i32 i32) -> ()` |
| `Ljbu` | func | 144 | `(i32 i32 i32) -> ()` |
| `aeJt` | func | 303 | `(i32 f64 i32) -> (i32 i32 i32)` |
| `t8TP` | func | 376 | `(i32) -> ()` |
| `dzKk` | func | 252 | `(i32) -> (i32)` |
| `pUd1` | func | 286 | `(i32 i32) -> (i32)` |
| `DK5K` | func | 309 | `(i32 i32 i32 i32) -> (i32 i32)` |
| `kY7C` | func | 307 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `J1tA` | func | 335 | `(i32) -> (i32 i32)` |
| `ZMAi` | func | 260 | `(i32) -> (i32)` |
| `qcHI` | func | 202 | `(i32) -> (i32)` |
| `vLn3` | func | 306 | `(i32 i32 i32 i32 i32) -> (i32 i32)` |
| `Gdrq` | func | 287 | `(i32 i32 f64 i32 i32 i32) -> (i32 i32 i32)` |
| `XmcW` | func | 250 | `(i32) -> (i32)` |
| `mbN2` | func | 242 | `(i32) -> (i32)` |
| `g9HJ` | func | 292 | `(i32 i32 i32 i32 f64 f64 f64) -> (i32 i32)` |
| `YizX` | func | 186 | `() -> (i32)` |
| `GKua` | func | 259 | `(i32) -> (i32)` |
| `ujfX` | func | 215 | `(i32) -> (i32)` |
| `XGGE` | func | 168 | `() -> (i32)` |
| `JwXv` | func | 243 | `(i32) -> (i32)` |
| `R3Bo` | func | 282 | `() -> ()` |
| `jNdf` | func | 248 | `(i32) -> (i32)` |
| `r6AS` | func | 263 | `(i32) -> (i32)` |
| `VQGJ` | func | 108 | `(i32 i32 i32 i32) -> ()` |
| `Z94Y` | func | 324 | `(i32 i32 i32) -> (i32 i32)` |
| `dKO7` | func | 247 | `(i32) -> (i32)` |
| `T7eI` | func | 177 | `(i32 i32 i32 i32) -> (i32)` |
| `yZL3` | func | 272 | `() -> (i32)` |
| `cYVi` | func | 203 | `(i32) -> (i32)` |
| `FUpK` | func | 245 | `(i32) -> (f64)` |
| `bgul` | func | 84 | `() -> (i32)` |
| `S9Vs` | func | 382 | `() -> (i32)` |
| `s3u6` | func | 11 | `(i32) -> (i32)` |
| `hNDI` | func | 317 | `(i32 i32) -> (i32 i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 58 · max 58
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1063048, `i32` = i32.const 1063424

## Functions

- 378 bodies · 343,974 code bytes · avg 909 B
- instruction scan: 378 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 38 |
| <= 64 bytes | 12 |
| <= 128 bytes | 81 |
| <= 256 bytes | 43 |
| <= 512 bytes | 78 |
| <= 1024 bytes | 61 |
| <= 2048 bytes | 33 |
| <= 4096 bytes | 18 |
| <= 8192 bytes | 8 |
| <= 16384 bytes | 3 |
| > 16384 bytes | 3 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 80 | 16,833 | 8,333 | local.get×2527, i32.const×1065, local.set×610, i32.add×464, i32.load×375 |
| 1 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 100 | 10,287 | 5,391 | local.get×1725, i32.const×519, local.tee×357, i32.add×340, local.set×301 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 27 | 7,222 | 3,149 | local.get×1025, i32.const×434, i32.store×158, end×148, i32.load×148 |
| 3 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 25 | 4,867 | 2,627 | local.get×818, i32.const×314, local.tee×167, i32.add×154, br_if×132 |
| 4 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 34 | 4,229 | 2,264 | local.get×700, i32.const×261, i32.add×236, local.set×234, br_if×100 |
| 5 | `(i32) -> (i32)` | 64 | 4,906 | 2,263 | local.get×784, local.tee×140, i32.const×126, local.set×105, br_if×79 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 88 | 6,223 | 3,296 | local.get×1000, i32.const×387, local.set×260, i32.add×183, br_if×180 |
| 7 | `(i32) -> (i32)` | 9 | 4,904 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 8 | `(i32 i32 i32) -> ()` | 65 | 4,036 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 9 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 61 | 4,328 | 2,034 | local.get×749, local.tee×119, local.set×93, i32.const×81, f64.load×77 |
| 10 | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64 f64) -> (f64)` | 64 | 4,014 | 1,882 | local.get×677, local.tee×120, i32.const×105, local.set×83, i32.add×80 |
| 11 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 60 | 3,981 | 1,857 | local.get×700, local.tee×109, local.set×81, i32.const×77, f64.load×72 |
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
| 84 | `(i32 i32 i32 i32 i32) -> ()` | 21 | 2,228 | 1,062 | local.get×265, i32.const×120, local.tee×67, i32.add×65, i64.const×56 |
| 198 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 i32 i32) -> (i32 i32 i32)` | 49 | 12,737 | 5,636 | local.get×1758, i32.const×702, local.set×302, i32.add×250, end×231 |
| 277 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32)` | 31 | 3,146 | 1,518 | local.get×374, i32.const×205, i32.add×89, local.tee×84, end×74 |
| 282 | `(i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` | 142 | 45,709 | 22,862 | local.get×6659, i32.const×3225, i32.add×1558, local.set×1453, local.tee×1275 |
| 298 | `(i32 i32 i32) -> (i32 i32 i32)` | 78 | 17,419 | 7,570 | local.get×2375, i32.const×532, local.set×433, local.tee×395, f64.load×271 |
| 301 | `(i32 i32 i32) -> (i32 i32 i32)` | 88 | 8,369 | 4,132 | local.get×1124, i32.const×475, local.set×251, local.tee×234, i32.add×198 |
| 303 | `(i32 i32 i32 i32) -> (i32 i32)` | 16 | 3,241 | 1,460 | local.get×430, i32.const×218, local.tee×87, i32.add×82, local.set×62 |
| 315 | `(i32 i32 i32) -> (i32 i32)` | 19 | 2,779 | 1,214 | local.get×345, i32.const×147, i32.load×92, i32.add×67, local.tee×61 |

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
| `local.get` | 48,962 |
| `i32.const` | 20,110 |
| `local.tee` | 8,798 |
| `local.set` | 8,630 |
| `i32.add` | 8,622 |
| `end` | 7,235 |
| `i32.load` | 6,525 |
| `br_if` | 5,097 |
| `i32.store` | 4,478 |
| `block` | 3,271 |
| `if` | 2,861 |
| `call` | 2,658 |
| `i32.sub` | 2,244 |
| `i32.and` | 2,109 |
| `i64.store` | 2,109 |
| `i32.shl` | 2,092 |
| `br` | 1,958 |
| `i64.const` | 1,939 |
| `i32.eqz` | 1,913 |
| `i32.load8_u` | 1,310 |
| `select` | 1,302 |
| `i64.load` | 1,271 |
| `i32.store8` | 1,133 |
| `f64.load` | 1,076 |
| `i32.eq` | 1,047 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 378/378 (degraded: 0)
