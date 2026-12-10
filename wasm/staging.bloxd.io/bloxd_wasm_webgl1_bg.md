# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `b4ruis.e87503e6` · analyzed 2026-12-11T03:19:48+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.ba95dd09e804b4a48c0d.wasm
> 5,200,056 bytes (5.0 MB) · sha256 `65218dad76e6aee5…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `b9e2a626aa50e87d.11196` → `f13c6e2f5c3f590c.11196` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,084 / 286 |
| Exports / imports | 172 / 287 |
| Code bytes (function bodies) | 4,285,695 (4.1 MB) |
| Total local variables | 32,909 |
| Instructions (scanable bodies) | 2,009,155 |
| Data segments / bytes | 4,205 / 863,466 |
| Element segments / entries | 1 / 775 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `f13c6e2f5c3f590c.11196` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,600 | 186 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,144 | 3084 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,557 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,291,370 | 3084 |
| 11 | data | 897,454 | 4205 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `kGbQ.FCfr` | memory | `[128..14648]` |
| 0 | `kGbQ.Te03` | func | `(i32) -> (f64)` |
| 1 | `kGbQ.tUKu` | func | `(i32) -> (i32)` |
| 2 | `kGbQ.n8ag` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `kGbQ.YPAt` | func | `(i32) -> (i32)` |
| 4 | `kGbQ.t9js` | func | `(i32) -> ()` |
| 5 | `kGbQ.xitX` | func | `(i32 i32) -> ()` |
| 6 | `kGbQ.f6da` | func | `(i32 i32) -> ()` |
| 7 | `kGbQ.FqSD` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `kGbQ.sB5T` | func | `(i32 i32) -> (i32)` |
| 9 | `kGbQ.iGdP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `kGbQ.jjus` | func | `(i32 i32) -> (i32)` |
| 11 | `kGbQ.uRhd` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `kGbQ.EeT7` | func | `(i32) -> (i32)` |
| 13 | `kGbQ.l0NP` | func | `(i32 i32) -> (i32)` |
| 14 | `kGbQ.AekC` | func | `(i32 i32) -> (i32)` |
| 15 | `kGbQ.eKyb` | func | `(i32 i32) -> ()` |
| 16 | `kGbQ.vo2f` | func | `(i32) -> (i32)` |
| 17 | `kGbQ.QAf4` | func | `(i32) -> (i32)` |
| 18 | `kGbQ.vhsu` | func | `(i32) -> (i32)` |
| 19 | `kGbQ.i5pl` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `kGbQ.zVln` | func | `(i32) -> ()` |
| 21 | `kGbQ.eXJy` | func | `(i32 i32) -> ()` |
| 22 | `kGbQ.EPUO` | func | `(i32 i32) -> ()` |
| 23 | `kGbQ.XO52` | func | `(i32 i32) -> (i32)` |
| 24 | `kGbQ.hcBd` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `kGbQ.p5u8` | func | `(i32) -> (i32)` |
| 26 | `kGbQ.LaPy` | func | `() -> (f64)` |
| 27 | `kGbQ.HQew` | func | `(i32 i32) -> ()` |
| 28 | `kGbQ.XiUW` | func | `(i32) -> (i32)` |
| 29 | `kGbQ.RYak` | func | `(i32) -> (i32)` |
| 30 | `kGbQ.it0W` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `kGbQ.Okll` | func | `(i32) -> (i32)` |
| 32 | `kGbQ.of0a` | func | `(i32) -> (i32)` |
| 33 | `kGbQ.KPmT` | func | `(i32) -> (i32)` |
| 34 | `kGbQ.RkDQ` | func | `(i32 i32) -> (i32)` |
| 35 | `kGbQ.JvpN` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `kGbQ.Ikz9` | func | `(i32) -> (i32)` |
| 37 | `kGbQ.Rvf4` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `kGbQ.O3Jw` | func | `(i32) -> (i32)` |
| 39 | `kGbQ.BTjg` | func | `(i32 i32) -> ()` |
| 40 | `kGbQ.WbUc` | func | `(i32 i32) -> (i32)` |
| 41 | `kGbQ.NA1F` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `kGbQ.lKSw` | func | `(i32) -> (i32)` |
| 43 | `kGbQ.uo2z` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `kGbQ.W1wW` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `kGbQ.ZPdw` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `kGbQ.rRPy` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `kGbQ.YoHt` | func | `() -> (i32)` |
| 48 | `kGbQ.VewD` | func | `(i32) -> ()` |
| 49 | `kGbQ.iC7j` | func | `(i32 i32 i32) -> ()` |
| 50 | `kGbQ.G0gQ` | func | `(i32 i32) -> ()` |
| 51 | `kGbQ.UP6t` | func | `(i32 i32) -> ()` |
| 52 | `kGbQ.GC5b` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `kGbQ.IPDP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `kGbQ.mVuo` | func | `(i32 f32 f32) -> ()` |
| 55 | `kGbQ.VJby` | func | `(i32 f32 f32) -> ()` |
| 56 | `kGbQ.ANoC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `kGbQ.xlUs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `kGbQ.EHzv` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `kGbQ.QRU0` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `kGbQ.uTwv` | func | `(i32 i32 i32) -> ()` |
| 61 | `kGbQ.KBlq` | func | `(i32 i32 i32) -> ()` |
| 62 | `kGbQ.AdP4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `kGbQ.QCE4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `kGbQ.dRJZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `kGbQ.TVmu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `kGbQ.DhEm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `kGbQ.j4kV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `kGbQ.V5Tw` | func | `(i32) -> (i32)` |
| 69 | `kGbQ.jJkP` | func | `(i32) -> ()` |
| 70 | `kGbQ.gO0O` | func | `(i32) -> (i32)` |
| 71 | `kGbQ.GrDX` | func | `(i32 i32) -> (i32)` |
| 72 | `kGbQ.aDVi` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `kGbQ.N5Ne` | func | `(i32 i32 i32) -> ()` |
| 74 | `kGbQ.HZ1C` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `kGbQ.E1Lq` | func | `() -> (f64)` |
| 76 | `kGbQ.WBat` | func | `() -> (f64)` |
| 77 | `kGbQ.Aqs4` | func | `(i32 i32) -> ()` |
| 78 | `kGbQ.lRaa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `kGbQ.pDkn` | func | `(i32 i32 i32) -> ()` |
| 80 | `kGbQ.nNHC` | func | `(i32 i32 i32) -> ()` |
| 81 | `kGbQ.apxF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `kGbQ.S5ko` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `kGbQ.hCCG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `kGbQ.pgv3` | func | `(i32 i32) -> ()` |
| 85 | `kGbQ.qc14` | func | `(i32 i32) -> ()` |
| 86 | `kGbQ.YJXx` | func | `(i32 i32 i32) -> ()` |
| 87 | `kGbQ.a4MM` | func | `(i32 i32 i32) -> ()` |
| 88 | `kGbQ.Lm8B` | func | `(i32) -> (i32)` |
| 89 | `kGbQ.D9vG` | func | `(i32 i32) -> ()` |
| 90 | `kGbQ.eVB6` | func | `(i32 i32) -> ()` |
| 91 | `kGbQ.wJsA` | func | `(i32 i32 i32) -> ()` |
| 92 | `kGbQ.dtZx` | func | `(i32 i32 i32) -> ()` |
| 93 | `kGbQ.Lahy` | func | `(i32) -> (i32)` |
| 94 | `kGbQ.WkCQ` | func | `(i32) -> (i32)` |
| 95 | `kGbQ.mqg5` | func | `(i32 i32) -> (i32)` |
| 96 | `kGbQ.Erai` | func | `(i32 i32) -> (i32)` |
| 97 | `kGbQ.h59W` | func | `(i32 i32) -> ()` |
| 98 | `kGbQ.FHT5` | func | `(i32 i32) -> ()` |
| 99 | `kGbQ.q2sY` | func | `(i32 i32 i32) -> ()` |
| 100 | `kGbQ.Tg0W` | func | `(i32 i32 i32) -> ()` |
| 101 | `kGbQ.EaV0` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `kGbQ.zDY1` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `kGbQ.II8Y` | func | `(i32 i32 f32) -> ()` |
| 104 | `kGbQ.AM0H` | func | `(i32 i32 f32) -> ()` |
| 105 | `kGbQ.l9ml` | func | `(i32 i32 i32) -> ()` |
| 106 | `kGbQ.NAQQ` | func | `(i32 i32 i32) -> ()` |
| 107 | `kGbQ.sXns` | func | `(i32 i32 i32) -> ()` |
| 108 | `kGbQ.jMec` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `kGbQ.BMdF` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `kGbQ.Ibvo` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `kGbQ.IXjO` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `kGbQ.Zuny` | func | `(i32 i32) -> ()` |
| 113 | `kGbQ.oKqG` | func | `(i32 i32) -> ()` |
| 114 | `kGbQ.b8Fh` | func | `(i32 i32) -> ()` |
| 115 | `kGbQ.woEu` | func | `(i32 i32) -> ()` |
| 116 | `kGbQ.n87S` | func | `(i32) -> (i32)` |
| 117 | `kGbQ.mGEJ` | func | `(i32) -> (i32)` |
| 118 | `kGbQ.guUN` | func | `(i32) -> (i32)` |
| 119 | `kGbQ.YO7L` | func | `(i32) -> (i32)` |
| 120 | `kGbQ.KRbN` | func | `(i32 i32) -> ()` |
| 121 | `kGbQ.ygaI` | func | `(i32 i32) -> ()` |
| 122 | `kGbQ.AFvC` | func | `(i32 i32) -> ()` |
| 123 | `kGbQ.aEX0` | func | `(i32 i32) -> ()` |
| 124 | `kGbQ.HBIN` | func | `(i32 i32) -> (i32)` |
| 125 | `kGbQ.p2mO` | func | `(i32 i32) -> (i32)` |
| 126 | `kGbQ.HfbY` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `kGbQ.BoQF` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `kGbQ.ODZn` | func | `(i32) -> (i32)` |
| 129 | `kGbQ.MUKd` | func | `(i32) -> (i32)` |
| 130 | `kGbQ.UXhB` | func | `(i32 i32) -> ()` |
| 131 | `kGbQ.SWmL` | func | `(i32 i32) -> ()` |
| 132 | `kGbQ.y1dM` | func | `(i32) -> (i32)` |
| 133 | `kGbQ.yrcp` | func | `(i32) -> (i32)` |
| 134 | `kGbQ.iRjd` | func | `(i32) -> (i32)` |
| 135 | `kGbQ.Dl0S` | func | `(i32 i32) -> ()` |
| 136 | `kGbQ.vasD` | func | `(i32 i32) -> ()` |
| 137 | `kGbQ.PZz9` | func | `(i32 i32 i32) -> ()` |
| 138 | `kGbQ.DRwR` | func | `(i32 i32 i32) -> ()` |
| 139 | `kGbQ.WlDG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `kGbQ.Xc2B` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `kGbQ.wO1l` | func | `(i32 i32) -> ()` |
| 142 | `kGbQ.Zziu` | func | `(i32 i32 i32) -> ()` |
| 143 | `kGbQ.Zsnq` | func | `(i32 i32 i32) -> ()` |
| 144 | `kGbQ.xSiJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `kGbQ.zAGc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `kGbQ.UjnV` | func | `(i32 i32 i32) -> ()` |
| 147 | `kGbQ.r55p` | func | `(i32 i32 i32) -> ()` |
| 148 | `kGbQ.ylLQ` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `kGbQ.zvyB` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `kGbQ.Vw7G` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `kGbQ.eG2F` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `kGbQ.U8F8` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `kGbQ.f9d0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `kGbQ.j0Vg` | func | `(i32) -> (i32)` |
| 155 | `kGbQ.Ir5j` | func | `(i32) -> (i32)` |
| 156 | `kGbQ.feKh` | func | `(i32) -> (i32)` |
| 157 | `kGbQ.KYPT` | func | `(i32) -> (i32)` |
| 158 | `kGbQ.tetZ` | func | `() -> (i32)` |
| 159 | `kGbQ.aZ1E` | func | `() -> (i32)` |
| 160 | `kGbQ.EwDp` | func | `() -> (i32)` |
| 161 | `kGbQ.ZCv8` | func | `() -> (i32)` |
| 162 | `kGbQ.Flas` | func | `(i32 i32) -> (i32)` |
| 163 | `kGbQ.Ihhh` | func | `(i32) -> ()` |
| 164 | `kGbQ.yfd0` | func | `(i32 i32) -> (i32)` |
| 165 | `kGbQ.lToB` | func | `(i32) -> (i32)` |
| 166 | `kGbQ.kR4g` | func | `(i32) -> (i32)` |
| 167 | `kGbQ.QYzr` | func | `(i32 i32) -> ()` |
| 168 | `kGbQ.yKu8` | func | `(i32) -> (i32)` |
| 169 | `kGbQ.r3s9` | func | `(i32 i32) -> ()` |
| 170 | `kGbQ.ZAAM` | func | `(i32) -> (i32)` |
| 171 | `kGbQ.iy5y` | func | `(i32) -> (i32)` |
| 172 | `kGbQ.c2sW` | func | `(i32) -> ()` |
| 173 | `kGbQ.jLbk` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `kGbQ.lBaR` | func | `(i32) -> (i32)` |
| 175 | `kGbQ.Fsal` | func | `(i32) -> (i32)` |
| 176 | `kGbQ.AlUx` | func | `(i32 i32) -> (i32)` |
| 177 | `kGbQ.Hf7Y` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `kGbQ.yTxe` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `kGbQ.Uvos` | func | `(i32) -> (i32)` |
| 180 | `kGbQ.Kx0A` | func | `(i32) -> (i32)` |
| 181 | `kGbQ.tARR` | func | `(i32) -> (i32)` |
| 182 | `kGbQ.fDUO` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `kGbQ.M4mx` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `kGbQ.pUvP` | func | `(i32 i32) -> ()` |
| 185 | `kGbQ.NJPx` | func | `(i32 i32 i32) -> ()` |
| 186 | `kGbQ.mQ4p` | func | `(i32 i32) -> ()` |
| 187 | `kGbQ.lPBu` | func | `(i32 i32 i32) -> ()` |
| 188 | `kGbQ.hrks` | func | `(i32 i32) -> ()` |
| 189 | `kGbQ.j91P` | func | `(i32 i32) -> ()` |
| 190 | `kGbQ.Ky0b` | func | `(i32 i32) -> ()` |
| 191 | `kGbQ.LHup` | func | `(i32 i32) -> ()` |
| 192 | `kGbQ.nBRy` | func | `(i32) -> (i32)` |
| 193 | `kGbQ.IRAi` | func | `(i32 i32) -> (i32)` |
| 194 | `kGbQ.e5TA` | func | `(i32) -> ()` |
| 195 | `kGbQ.fncq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `kGbQ.T1Dl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `kGbQ.dNl5` | func | `(i32 i32) -> ()` |
| 198 | `kGbQ.LHs1` | func | `(i32 i32) -> ()` |
| 199 | `kGbQ.Be8R` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `kGbQ.VGBR` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `kGbQ.VaG0` | func | `(i32 f32) -> ()` |
| 202 | `kGbQ.G8uD` | func | `(i32 f32) -> ()` |
| 203 | `kGbQ.qqRo` | func | `(i32 i32) -> ()` |
| 204 | `kGbQ.ihpi` | func | `(i32 i32) -> ()` |
| 205 | `kGbQ.WJwb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `kGbQ.vZfH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `kGbQ.izzB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `kGbQ.taCb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `kGbQ.v6nU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `kGbQ.aayi` | func | `(i32) -> (i32)` |
| 211 | `kGbQ.YhEF` | func | `(i32) -> (i32)` |
| 212 | `kGbQ.cChN` | func | `(i32 i32 i32) -> ()` |
| 213 | `kGbQ.eJox` | func | `(i32 i32 i32) -> ()` |
| 214 | `kGbQ.Fjag` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `kGbQ.dwQr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `kGbQ.u9Z0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `kGbQ.Khak` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `kGbQ.CjZt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `kGbQ.aeLH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `kGbQ.hdPm` | func | `(i32 i32) -> ()` |
| 221 | `kGbQ.z0Ye` | func | `(i32 i32) -> ()` |
| 222 | `kGbQ.bpYo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `kGbQ.iPta` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `kGbQ.kM5R` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `kGbQ.aIw3` | func | `(i32 i32) -> ()` |
| 226 | `kGbQ.dkVM` | func | `(i32 i32) -> ()` |
| 227 | `kGbQ.cyKL` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `kGbQ.JTDI` | func | `(i32) -> (i32)` |
| 229 | `kGbQ.lGDL` | func | `(i32) -> (i32)` |
| 230 | `kGbQ.h2L3` | func | `(i32 i32) -> ()` |
| 231 | `kGbQ.Kwh7` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `kGbQ.C5sN` | func | `(i32 i32) -> ()` |
| 233 | `kGbQ.IIgK` | func | `(i32 i32) -> ()` |
| 234 | `kGbQ.UHOJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `kGbQ.Mfvw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `kGbQ.ait1` | func | `(i32 i32 i32) -> ()` |
| 237 | `kGbQ.mtpU` | func | `(i32 i32 i32) -> ()` |
| 238 | `kGbQ.S3mz` | func | `(i32 i32) -> ()` |
| 239 | `kGbQ.tCi4` | func | `(i32 i32) -> ()` |
| 240 | `kGbQ.TA2v` | func | `(i32 i32) -> ()` |
| 241 | `kGbQ.YmCG` | func | `(i32 i32) -> ()` |
| 242 | `kGbQ.uGyK` | func | `(i32 i32) -> ()` |
| 243 | `kGbQ.u9kT` | func | `(i32 i32) -> ()` |
| 244 | `kGbQ.FPcX` | func | `(i32 f32 f32) -> ()` |
| 245 | `kGbQ.zRZ6` | func | `(i32 f32 f32) -> ()` |
| 246 | `kGbQ.psj2` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `kGbQ.zMVF` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `kGbQ.INtq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `kGbQ.WocT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `kGbQ.DPmV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `kGbQ.vDcT` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `kGbQ.nG6r` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `kGbQ.bqaN` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `kGbQ.SQOF` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `kGbQ.uaDE` | func | `(i32) -> ()` |
| 256 | `kGbQ.zSgZ` | func | `(i32 i32) -> ()` |
| 257 | `kGbQ.uEb1` | func | `(i32 i32) -> ()` |
| 258 | `kGbQ.oT8N` | func | `(i32 i32) -> ()` |
| 259 | `kGbQ.zEn7` | func | `(i32 i32) -> ()` |
| 260 | `kGbQ.fKdW` | func | `(i32 i32) -> ()` |
| 261 | `kGbQ.KXKB` | func | `(i32 i32) -> ()` |
| 262 | `kGbQ.xcJC` | func | `(i32 i32) -> ()` |
| 263 | `kGbQ.a2zf` | func | `(i32 i32) -> ()` |
| 264 | `kGbQ.jTjf` | func | `(i32) -> (i32)` |
| 265 | `kGbQ.jAMP` | func | `(i32) -> (i32)` |
| 266 | `kGbQ.alhN` | func | `(i32) -> (i32)` |
| 267 | `kGbQ.BSO8` | func | `(i32) -> (i32)` |
| 268 | `kGbQ.Xqkz` | func | `(i32) -> ()` |
| 269 | `kGbQ.OTpO` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `kGbQ.Aubk` | func | `(i32) -> ()` |
| 271 | `kGbQ.ek6q` | func | `(i32) -> (i32)` |
| 272 | `kGbQ.Yaum` | func | `(i32) -> (i32)` |
| 273 | `kGbQ.ZRdX` | func | `(i32 i32) -> ()` |
| 274 | `kGbQ.YTMu` | func | `(i32) -> ()` |
| 275 | `kGbQ.EIGG` | func | `(i32 i32) -> ()` |
| 276 | `kGbQ.QP0h` | func | `(i32) -> (i32)` |
| 277 | `kGbQ.Zb4L` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `kGbQ.ya8o` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `kGbQ.pMmP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `kGbQ.vZeI` | func | `(i32 i32) -> (i32)` |
| 281 | `kGbQ.crL5` | func | `(i32 i32) -> (i32)` |
| 282 | `kGbQ.gkqw` | func | `(i32 i32) -> (i32)` |
| 283 | `kGbQ.gXfS` | func | `(f64) -> (i32)` |
| 284 | `kGbQ.gaqu` | func | `(i32 i32) -> (i32)` |
| 285 | `kGbQ.RGpP` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `wQId` | func | 2626 | `(i32 i32) -> ()` |
| `Dwy1` | func | 2613 | `(i32) -> (i32)` |
| `HKZv` | func | 2606 | `(i32) -> (f64)` |
| `QUe1` | func | 2473 | `(i32 i32) -> (i32)` |
| `UwKX` | func | 2611 | `(i32) -> (i32)` |
| `iO5U` | func | 3177 | `(i32) -> (i32 i32)` |
| `OC6c` | func | 2386 | `(i32 f64) -> (i32)` |
| `Nnnl` | func | 2950 | `(i32) -> (i32)` |
| `YS7K` | func | 2385 | `(i32 i32) -> ()` |
| `pyQR` | func | 1778 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `jKKJ` | func | 759 | `(i32 i32 i32 i32) -> (i32)` |
| `o2wd` | func | 3284 | `() -> ()` |
| `gywL` | func | 2637 | `(i32 i32) -> (i32)` |
| `QxQK` | func | 1823 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yI5m` | func | 1549 | `(i32 i32 i32 i32) -> (i32)` |
| `Bz9x` | func | 3292 | `(i32) -> ()` |
| `adxD` | func | 3283 | `(i32) -> ()` |
| `CtYz` | func | 2920 | `(i32) -> (i32)` |
| `vacK` | func | 1381 | `(i32 i32) -> (i32)` |
| `l0vu` | func | 723 | `(i32) -> (i32)` |
| `AI1b` | func | 2624 | `(i32) -> (i32)` |
| `B81O` | func | 1838 | `(i32 i32) -> (i32)` |
| `R9zK` | func | 699 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hfGb` | func | 1502 | `() -> (i32)` |
| `tSvy` | func | 2114 | `(i32 f64) -> (i32)` |
| `WYCC` | func | 2543 | `(i32) -> (i32)` |
| `fNCg` | func | 1583 | `(i32 i32) -> (i32)` |
| `FZIP` | func | 3160 | `(i32 i32 i32) -> (i32 i32)` |
| `bYHA` | func | 1297 | `(i32 i32 i32) -> ()` |
| `psOP` | func | 3166 | `(i32 i32) -> (i32 i32)` |
| `T6qX` | func | 2815 | `(i32 i32 i32) -> (i32)` |
| `edx8` | func | 1889 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `JfcL` | func | 2393 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `vPHf` | func | 1639 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Uqqp` | func | 1151 | `(i32 i32) -> ()` |
| `aJmf` | func | 686 | `(i32 i32) -> (i32)` |
| `kLDX` | func | 2983 | `(i32) -> (i32)` |
| `fzE6` | func | 3169 | `(i32 i32) -> (i32 i32)` |
| `TKUq` | func | 3190 | `() -> (i32 i32)` |
| `l2Jz` | func | 2676 | `(i32 i32) -> ()` |
| `xARK` | func | 2647 | `(i32) -> (i32)` |
| `CUgo` | func | 1980 | `(i32) -> ()` |
| `Mhjc` | func | 3248 | `() -> (i32)` |
| `hPAW` | func | 3337 | `(i32) -> ()` |
| `KS6b` | func | 1652 | `(i32 i32) -> (i32)` |
| `WtNO` | func | 3212 | `(i32 i32 i32 i32) -> ()` |
| `EBV4` | func | 1570 | `(i32 i32) -> (i32)` |
| `PWp9` | func | 2627 | `(i32) -> (i32)` |
| `PCTg` | func | 1597 | `(i32 i32 i32) -> (i32)` |
| `qANi` | func | 642 | `(i32 i32) -> (i32)` |
| `ACaB` | func | 2625 | `(i32) -> (i32)` |
| `xVvc` | func | 784 | `(i32 i32 i32) -> (i32)` |
| `bTh0` | func | 2029 | `(i32) -> (i32)` |
| `FBZ3` | func | 1555 | `(i32 i32) -> (i32)` |
| `Kaea` | func | 3159 | `(i32 i32 i32) -> (i32 i32)` |
| `Duiu` | func | 2562 | `(i32) -> (i32)` |
| `SjBq` | func | 2047 | `(i32 i32 i32 i32) -> ()` |
| `pE4N` | func | 3174 | `(i32) -> (i32 i32)` |
| `kO3p` | func | 2327 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OO80` | func | 3220 | `(i32 i32 i32) -> ()` |
| `cccm` | func | 3360 | `() -> (i32)` |
| `ZNN0` | func | 3276 | `(i32 i32 i32) -> ()` |
| `ks5F` | func | 1268 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `fXfU` | func | 916 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Mc4g` | func | 733 | `(i32 i32) -> (i32)` |
| `EHz4` | func | 917 | `(i32 i32) -> (i32)` |
| `IgDd` | func | 2418 | `(i32 i32) -> ()` |
| `hjem` | func | 1967 | `(i32 i32) -> (i32)` |
| `CII2` | func | 3135 | `(i32 i32 i32 i32) -> (i32)` |
| `vDyW` | func | 946 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MTnv` | func | 1378 | `(i32) -> ()` |
| `nSHO` | func | 2609 | `(i32) -> (i32)` |
| `iSSW` | func | 2607 | `(i32) -> (i32)` |
| `Mz74` | func | 1898 | `() -> (i32)` |
| `atzr` | func | 2592 | `(i32) -> (i32)` |
| `yfae` | func | 1263 | `(i32 i32 i32 i32) -> (i32)` |
| `ijjI` | func | 1586 | `(i32 f64) -> (f64)` |
| `D2to` | func | 2472 | `(i32 i32) -> (i32)` |
| `udkJ` | func | 1668 | `(i32 f64 f64 f64) -> (i32)` |
| `TKSN` | func | 3175 | `(i32) -> (i32 i32)` |
| `Y0db` | func | 2813 | `(i32 i32) -> ()` |
| `o4Yg` | func | 1947 | `(i32 i32 f64 f64 f64) -> ()` |
| `e5ox` | func | 1708 | `(i32 i32 i32 i32) -> (i32)` |
| `oq7l` | func | 2648 | `(i32 i32) -> ()` |
| `HOI0` | func | 2690 | `(i32) -> ()` |
| `jRVs` | func | 1397 | `(i32 i32 i32) -> (i32)` |
| `hDC8` | func | 2730 | `() -> (i32)` |
| `YUaB` | func | 2638 | `(i32 i32) -> (i32)` |
| `EinI` | func | 2470 | `(i32 i32) -> (i32)` |
| `wVDc` | func | 1498 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `UgwK` | func | 1817 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fsTv` | func | 3167 | `(i32 i32) -> (i32 i32)` |
| `CjXk` | func | 2961 | `(i32) -> ()` |
| `pDy3` | func | 1356 | `(i32 i32) -> (i32)` |
| `jzGg` | func | 2926 | `(i32) -> (i32)` |
| `GhcI` | func | 2608 | `(i32) -> (i32)` |
| `v2gl` | func | 2086 | `(i32 i32) -> ()` |
| `ZUTE` | func | 3176 | `(i32) -> (i32 i32)` |
| `xQZY` | func | 3170 | `(i32 i32) -> (i32 i32)` |
| `WXXM` | func | 3129 | `(i32 i32) -> (i32)` |
| `o6Gm` | func | 2466 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `sBp7` | func | 3177 | `(i32) -> (i32 i32)` |
| `UUsZ` | func | 3178 | `(i32) -> (i32 i32)` |
| `BRbO` | func | 2271 | `(i32 i32) -> (i32)` |
| `Cjxj` | func | 1974 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `tfMj` | global | 1 | `` |
| `o9Or` | func | 1262 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `l5qx` | func | 2591 | `(i32 i32) -> ()` |
| `MKff` | func | 722 | `(f64) -> (f64)` |
| `nOkH` | func | 433 | `(i32 f64 i32) -> (i32)` |
| `SntM` | func | 3331 | `() -> (f64)` |
| `SkSn` | func | 1333 | `(i32) -> (i32)` |
| `eyQA` | func | 2259 | `(i32 f64) -> (i32)` |
| `mcbp` | func | 935 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `LB1w` | func | 1150 | `(i32 i32) -> (i32)` |
| `XexW` | func | 1582 | `(i32 i32) -> (i32)` |
| `wShr` | func | 3165 | `(i32 i32) -> (i32 i32)` |
| `rx0F` | func | 3164 | `(i32 i32) -> (i32 i32)` |
| `Heze` | func | 2131 | `(i32 f64 f64 f64) -> (i32)` |
| `QN5E` | func | 2515 | `(i32 i32 i32 i32) -> (i32)` |
| `vqbx` | func | 2801 | `(i32 i32) -> ()` |
| `dQWp` | func | 2177 | `(i32 i32) -> (i32)` |
| `EGZN` | func | 2645 | `(i32) -> (i32)` |
| `znHw` | func | 1341 | `(i32) -> (i32)` |
| `SARD` | func | 1316 | `(i32 i32 i32) -> (i32)` |
| `mGh0` | func | 2614 | `(i32) -> (i32)` |
| `gHzk` | func | 2612 | `(i32) -> (i32)` |
| `N24c` | func | 3188 | `() -> (i32 i32)` |
| `fNmg` | func | 1545 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `upnB` | func | 3359 | `() -> (i32)` |
| `Uv30` | func | 3221 | `(i32 i32) -> ()` |
| `vinN` | func | 2622 | `(i32) -> ()` |
| `dnfu` | func | 1446 | `(i32 f64 f64) -> (i32)` |
| `KmLS` | func | 3109 | `() -> ()` |
| `Qb3G` | func | 2502 | `(i32 i32) -> (i32)` |
| `LIg0` | func | 2621 | `(i32 i32) -> ()` |
| `bPiJ` | func | 2302 | `(i32 i32) -> (i32)` |
| `Rh7d` | func | 1451 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `C2ea` | func | 2448 | `(i32 i32 i32 i32) -> ()` |
| `Qjnx` | func | 1445 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QkpY` | func | 3336 | `(i32) -> (i32)` |
| `wf7Z` | func | 880 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `Oxtr` | func | 1722 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `q2HR` | func | 1506 | `(i32) -> (i32)` |
| `RF8m` | func | 2623 | `(i32 i32 i32) -> (i32)` |
| `odm7` | func | 1664 | `(i32 i32) -> ()` |
| `bTRz` | func | 2940 | `(i32) -> (i32)` |
| `mkbU` | func | 2646 | `(i32) -> (i32)` |
| `SURP` | func | 1619 | `(i32 i32 i32 i32) -> (i32)` |
| `ATmK` | func | 2234 | `(i32) -> (i32)` |
| `Nduf` | func | 1295 | `(i32 i32) -> (i32)` |
| `Abtv` | func | 2151 | `(i32 i32) -> ()` |
| `dXKK` | func | 3141 | `(i32 i32) -> ()` |
| `E3F3` | func | 2729 | `(i32 i32) -> ()` |
| `VIcT` | func | 3189 | `() -> (i32 i32)` |
| `c6Jm` | func | 576 | `(i32 i32 i32) -> (i32)` |
| `T5JE` | func | 1923 | `(i32 i32 i32 i32) -> (i32)` |
| `YmpK` | func | 1739 | `(i32) -> ()` |
| `Yiki` | func | 1527 | `(i32 i32 i32 i32) -> ()` |
| `rnVF` | func | 1955 | `(i32 i32) -> ()` |
| `IpVq` | func | 2691 | `() -> (i32)` |
| `IU9K` | func | 1905 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `tdrB` | func | 2471 | `(i32 i32) -> (i32)` |
| `oKib` | func | 3168 | `(i32 i32) -> (i32 i32)` |
| `gCiK` | func | 2636 | `(i32) -> (i32)` |
| `vXFr` | func | 2615 | `(i32) -> (i32)` |
| `v31J` | func | 2046 | `(i32) -> (i32)` |
| `Wx8M` | func | 2610 | `(i32) -> (i32)` |
| `w9Bt` | func | 2710 | `(i32) -> ()` |
| `UL5z` | global | 2 | `` |
| `rPW9` | func | 1470 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 776 · max 776
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2083072, `i32` = i32.const 2083716

## Functions

- 3,084 bodies · 4,285,695 code bytes · avg 1.4 KB
- instruction scan: 3,084 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 105 |
| <= 128 bytes | 263 |
| <= 256 bytes | 394 |
| <= 512 bytes | 736 |
| <= 1024 bytes | 621 |
| <= 2048 bytes | 439 |
| <= 4096 bytes | 195 |
| <= 8192 bytes | 96 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 34 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 198,100 | 89,707 | local.get×26389, i32.const×9907, i32.load×5669, local.set×4878, local.tee×4632 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,384 | 53,500 | local.get×14979, i32.const×6380, i32.add×3164, local.set×3018, i32.load×2963 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 133 | 60,146 | 27,252 | local.get×7957, i32.const×3459, local.set×1478, i32.add×1348, i32.load×1314 |
| 3 | `(i32 i32) -> ()` | 69 | 36,710 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 104 | 32,802 | 15,152 | local.get×4210, i32.const×1455, local.set×902, local.tee×821, i32.load×760 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,118 | 9,582 | local.get×2387, i32.load×1239, local.tee×1005, i32.const×937, end×679 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,650 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 97 | 18,750 | 9,019 | local.get×2614, i32.const×993, local.tee×545, local.set×535, i32.load×514 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,717 | 8,517 | local.get×2414, i32.const×1117, i32.load×498, local.tee×391, i32.add×388 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,887 | 8,916 | local.get×2499, i32.const×1120, local.set×435, local.tee×385, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,307 | 9,046 | local.get×2814, i32.const×1016, local.set×579, i32.load×453, i32.add×439 |
| 20 | `(i32 i32) -> ()` | 96 | 32,051 | 14,958 | local.get×4520, i32.const×1920, i32.add×766, local.set×694, i32.load×677 |
| 21 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 71 | 30,772 | 14,165 | local.get×3911, i32.const×1752, i32.load×758, local.set×757, i32.add×700 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 211 | `(i32 i32) -> ()` | 10 | 35,255 | 17,025 | local.get×6033, i32.load×1661, i32.const×1271, end×1078, i32.add×965 |
| 234 | `(i32) -> ()` | 17 | 24,041 | 11,271 | local.get×2815, i32.load×1534, i32.const×1232, local.tee×1038, end×881 |
| 759 | `(i32 i32 i32 i32) -> ()` | 73 | 31,283 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1681 | `(i32 i32) -> (i32)` | 178 | 55,485 | 20,100 | local.get×6693, i32.const×2597, i64.store×1980, i64.const×1099, i64.load×1096 |
| 2122 | `(i32 i32) -> ()` | 111 | 40,318 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2756 | `(i32 i32) -> ()` | 404 | 144,012 | 64,715 | local.get×18558, i32.const×8092, local.set×3855, i32.load×3151, end×2811 |
| 3033 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3054 | `(i32 i32) -> ()` | 146 | 34,294 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020489f0053-underwatermesh-020581f0043-underwatermesh-020589f0043-underwatermesh-04408040052-underwatermesh-044480
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 572,752 |
| `i32.const` | 240,326 |
| `local.tee` | 104,410 |
| `local.set` | 100,886 |
| `i32.load` | 99,277 |
| `i32.add` | 92,115 |
| `end` | 84,642 |
| `br_if` | 69,083 |
| `i32.store` | 49,068 |
| `block` | 39,815 |
| `i64.store` | 34,516 |
| `i64.const` | 34,334 |
| `if` | 32,422 |
| `call` | 31,470 |
| `i32.sub` | 25,698 |
| `i64.load` | 25,470 |
| `br` | 24,977 |
| `i32.eqz` | 20,998 |
| `i32.and` | 17,879 |
| `select` | 17,626 |
| `i32.shl` | 17,388 |
| `i32.load8_u` | 17,022 |
| `i32.ne` | 17,017 |
| `i32.eq` | 15,224 |
| `i32.store8` | 13,576 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,084/3,084 (degraded: 0)
