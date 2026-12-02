# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `rnibpp.06cc369f` · analyzed 2026-12-03T00:40:07+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.197251c71cccd2944aa2.wasm
> 5,071,050 bytes (4.8 MB) · sha256 `103500be8cac0e57…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,165,270 → 5,071,050 bytes (-94,220)
- defined functions 3,034 → 2,996
- code bytes 4,296,824 → 4,197,696
- data bytes 820,690 → 825,326
- name-section module id `077dfcc637a25db2.11045` → `a17f303f6e649099.11010`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `stackKeyunstackableAmmoIron Hang GliderGold Hang GliderDiamo`
- removed embedded strings: `                                                            `; `AmmoIron Hang GliderGold Hang GliderDiamond Hang GliderArrow`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 2,996 / 287 |
| Exports / imports | 169 / 288 |
| Code bytes (function bodies) | 4,197,696 (4.0 MB) |
| Total local variables | 32,251 |
| Instructions (scanable bodies) | 1,966,979 |
| Data segments / bytes | 3,894 / 825,326 |
| Element segments / entries | 1 / 747 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `a17f303f6e649099.11010` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,572 | 184 |
| 2 | import | 3,462 | 288 |
| 3 | function | 3,054 | 2996 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,501 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,203,209 | 2996 |
| 11 | data | 856,795 | 3894 |
| 0 | custom:name | 30 | — |

## Types

184 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

288 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `j7wp.FjZP` | memory | `[128..14648]` |
| 0 | `j7wp.vfQa` | func | `(i32) -> (f64)` |
| 1 | `j7wp.fB6O` | func | `() -> (i32)` |
| 2 | `j7wp.IzZb` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `j7wp.jfTL` | func | `(i32) -> ()` |
| 4 | `j7wp.QZHd` | func | `(i32 i32) -> (i32)` |
| 5 | `j7wp.bJ8i` | func | `(i32) -> (i32)` |
| 6 | `j7wp.vJ36` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `j7wp.eUJe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `j7wp.svj1` | func | `(i32) -> (i32)` |
| 9 | `j7wp.wZAK` | func | `(i32 i32) -> ()` |
| 10 | `j7wp.oMi0` | func | `(i32 i32) -> ()` |
| 11 | `j7wp.On1x` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `j7wp.ynRa` | func | `(i32 i32) -> (i32)` |
| 13 | `j7wp.EbK8` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `j7wp.wHdI` | func | `(i32) -> (i32)` |
| 15 | `j7wp.Jj7r` | func | `(i32 i32) -> (i32)` |
| 16 | `j7wp.CUTJ` | func | `(i32 i32) -> (i32)` |
| 17 | `j7wp.Zxne` | func | `(i32 i32) -> ()` |
| 18 | `j7wp.tMCD` | func | `(i32) -> (i32)` |
| 19 | `j7wp.l0zp` | func | `(i32) -> (i32)` |
| 20 | `j7wp.bQ12` | func | `(i32) -> (i32)` |
| 21 | `j7wp.UXTf` | func | `(i32) -> ()` |
| 22 | `j7wp.vxHc` | func | `(i32 i32) -> ()` |
| 23 | `j7wp.NnHS` | func | `(i32 i32) -> ()` |
| 24 | `j7wp.bHHc` | func | `(i32 i32) -> (i32)` |
| 25 | `j7wp.IHWy` | func | `(i32 i32) -> ()` |
| 26 | `j7wp.YezX` | func | `(i32 i32) -> (i32)` |
| 27 | `j7wp.WfBD` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `j7wp.V6PR` | func | `(i32) -> (i32)` |
| 29 | `j7wp.fZS2` | func | `() -> (f64)` |
| 30 | `j7wp.RTMQ` | func | `(i32 i32) -> ()` |
| 31 | `j7wp.m8ls` | func | `(i32) -> (i32)` |
| 32 | `j7wp.qphy` | func | `(i32) -> (i32)` |
| 33 | `j7wp.SqTS` | func | `(i32) -> ()` |
| 34 | `j7wp.nEhK` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `j7wp.hV0H` | func | `(i32) -> (i32)` |
| 36 | `j7wp.gs9S` | func | `(i32) -> (i32)` |
| 37 | `j7wp.O8X1` | func | `(i32) -> (i32)` |
| 38 | `j7wp.zoFb` | func | `(i32 i32) -> (i32)` |
| 39 | `j7wp.Q9YN` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `j7wp.WhkS` | func | `(i32) -> (i32)` |
| 41 | `j7wp.E9KQ` | func | `(i32 i32) -> ()` |
| 42 | `j7wp.Yodm` | func | `(i32 i32) -> (i32)` |
| 43 | `j7wp.aEoG` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `j7wp.dY0W` | func | `(i32) -> (i32)` |
| 45 | `j7wp.Ewdx` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `j7wp.OYyU` | func | `(i32) -> (i32)` |
| 47 | `j7wp.sj5J` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `j7wp.cwdI` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 49 | `j7wp.oiin` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 50 | `j7wp.FEHQ` | func | `(i32) -> (i32)` |
| 51 | `j7wp.JCw9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 52 | `j7wp.c5ys` | func | `(i32 i32 i32) -> ()` |
| 53 | `j7wp.hx0Y` | func | `(i32 i32 i32) -> ()` |
| 54 | `j7wp.X59o` | func | `(i32 i32 i32) -> ()` |
| 55 | `j7wp.aXgx` | func | `(i32 i32) -> ()` |
| 56 | `j7wp.i56M` | func | `(i32 i32) -> ()` |
| 57 | `j7wp.AEW3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `j7wp.hNj1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `j7wp.l7vm` | func | `(i32 f32 f32) -> ()` |
| 60 | `j7wp.bgjf` | func | `(i32 f32 f32) -> ()` |
| 61 | `j7wp.ri8Y` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `j7wp.vGfV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `j7wp.URRA` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `j7wp.pm24` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `j7wp.foYh` | func | `(i32 i32 i32) -> ()` |
| 66 | `j7wp.NFe9` | func | `(i32 i32 i32) -> ()` |
| 67 | `j7wp.FVRy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `j7wp.Zrdw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `j7wp.B2Nk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `j7wp.bnhh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `j7wp.ogCZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `j7wp.OiV6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `j7wp.vDiq` | func | `(i32) -> (i32)` |
| 74 | `j7wp.l85U` | func | `(i32) -> ()` |
| 75 | `j7wp.HIv6` | func | `(i32) -> (i32)` |
| 76 | `j7wp.rTPa` | func | `(i32 i32) -> (i32)` |
| 77 | `j7wp.XS6M` | func | `(i32 i32 i32) -> (i32)` |
| 78 | `j7wp.G3ML` | func | `(i32 i32 i32) -> ()` |
| 79 | `j7wp.F3qp` | func | `(i32 i32 i32 i32) -> (i32)` |
| 80 | `j7wp.ttUu` | func | `() -> (f64)` |
| 81 | `j7wp.mlCx` | func | `() -> (f64)` |
| 82 | `j7wp.TYqS` | func | `(i32 i32) -> ()` |
| 83 | `j7wp.U8cG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 84 | `j7wp.A8Q0` | func | `(i32 i32 i32) -> ()` |
| 85 | `j7wp.MhNc` | func | `(i32 i32 i32) -> ()` |
| 86 | `j7wp.Vu2z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `j7wp.nE4a` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `j7wp.vSsY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `j7wp.PoEl` | func | `(i32 i32) -> ()` |
| 90 | `j7wp.OyJl` | func | `(i32 i32) -> ()` |
| 91 | `j7wp.x70B` | func | `(i32) -> (i32)` |
| 92 | `j7wp.lB6a` | func | `(i32 i32) -> ()` |
| 93 | `j7wp.MdC3` | func | `(i32 i32) -> ()` |
| 94 | `j7wp.UFnR` | func | `(i32 i32 i32) -> ()` |
| 95 | `j7wp.dD8C` | func | `(i32 i32 i32) -> ()` |
| 96 | `j7wp.BfpQ` | func | `(i32) -> (i32)` |
| 97 | `j7wp.UmdX` | func | `(i32) -> (i32)` |
| 98 | `j7wp.kUVT` | func | `(i32 i32) -> (i32)` |
| 99 | `j7wp.yrXj` | func | `(i32 i32) -> (i32)` |
| 100 | `j7wp.fl0c` | func | `(i32 i32) -> ()` |
| 101 | `j7wp.Ve9R` | func | `(i32 i32) -> ()` |
| 102 | `j7wp.QQqq` | func | `(i32 i32 i32) -> ()` |
| 103 | `j7wp.jJwX` | func | `(i32 i32 i32) -> ()` |
| 104 | `j7wp.ysTk` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `j7wp.Pf4u` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `j7wp.Pm88` | func | `(i32 i32 f32) -> ()` |
| 107 | `j7wp.TAeK` | func | `(i32 i32 f32) -> ()` |
| 108 | `j7wp.E7aH` | func | `(i32 i32 i32) -> ()` |
| 109 | `j7wp.EmFU` | func | `(i32 i32 i32) -> ()` |
| 110 | `j7wp.Bk3d` | func | `(i32 i32 i32) -> ()` |
| 111 | `j7wp.lb9M` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `j7wp.Mf4z` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `j7wp.ivYd` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `j7wp.A1J7` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `j7wp.oAiy` | func | `(i32 i32) -> ()` |
| 116 | `j7wp.TDtN` | func | `(i32 i32) -> ()` |
| 117 | `j7wp.XNQE` | func | `(i32 i32) -> ()` |
| 118 | `j7wp.kmoc` | func | `(i32 i32) -> ()` |
| 119 | `j7wp.ONtf` | func | `(i32) -> (i32)` |
| 120 | `j7wp.flKY` | func | `(i32) -> (i32)` |
| 121 | `j7wp.EPuB` | func | `(i32) -> (i32)` |
| 122 | `j7wp.sD0S` | func | `(i32) -> (i32)` |
| 123 | `j7wp.Axmq` | func | `(i32 i32) -> ()` |
| 124 | `j7wp.bHqu` | func | `(i32 i32) -> ()` |
| 125 | `j7wp.FX7M` | func | `(i32 i32) -> ()` |
| 126 | `j7wp.gusK` | func | `(i32 i32) -> ()` |
| 127 | `j7wp.qAoz` | func | `(i32 i32) -> ()` |
| 128 | `j7wp.P9xt` | func | `(i32 i32) -> ()` |
| 129 | `j7wp.GzXB` | func | `(i32 i32) -> (i32)` |
| 130 | `j7wp.H08g` | func | `(i32 i32) -> (i32)` |
| 131 | `j7wp.AYkf` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `j7wp.yt7R` | func | `(i32 i32 i32 i32) -> ()` |
| 133 | `j7wp.J3R4` | func | `(i32 i32) -> ()` |
| 134 | `j7wp.IRJg` | func | `(i32 i32) -> ()` |
| 135 | `j7wp.jHzI` | func | `(i32) -> (i32)` |
| 136 | `j7wp.Vscx` | func | `(i32) -> (i32)` |
| 137 | `j7wp.C00b` | func | `(i32) -> (i32)` |
| 138 | `j7wp.auBN` | func | `(i32 i32) -> ()` |
| 139 | `j7wp.G2OI` | func | `(i32 i32) -> ()` |
| 140 | `j7wp.Gc3v` | func | `(i32 i32 i32) -> ()` |
| 141 | `j7wp.ALP7` | func | `(i32 i32 i32) -> ()` |
| 142 | `j7wp.e5vT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `j7wp.sQiU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 144 | `j7wp.PjV8` | func | `(i32 i32 i32) -> ()` |
| 145 | `j7wp.DxMp` | func | `(i32 i32 i32) -> ()` |
| 146 | `j7wp.XF8h` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `j7wp.WYpZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 148 | `j7wp.EJY5` | func | `(i32 i32 i32) -> ()` |
| 149 | `j7wp.Wr8r` | func | `(i32 i32 i32) -> ()` |
| 150 | `j7wp.TwTK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `j7wp.vZ0C` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `j7wp.vsMM` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `j7wp.Jayh` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `j7wp.OnEj` | func | `(i32 i32 i32) -> (i32)` |
| 155 | `j7wp.Lprs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `j7wp.yp0m` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 157 | `j7wp.zHbf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `j7wp.mLgu` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `j7wp.Z748` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `j7wp.ZcuZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 161 | `j7wp.h9n7` | func | `(i32) -> (i32)` |
| 162 | `j7wp.f4nG` | func | `(i32) -> (i32)` |
| 163 | `j7wp.Lw1Y` | func | `(i32) -> (i32)` |
| 164 | `j7wp.W2ps` | func | `() -> (i32)` |
| 165 | `j7wp.UsBR` | func | `() -> (i32)` |
| 166 | `j7wp.sHkC` | func | `() -> (i32)` |
| 167 | `j7wp.z7bJ` | func | `() -> (i32)` |
| 168 | `j7wp.UMZu` | func | `(i32 i32) -> (i32)` |
| 169 | `j7wp.zTpP` | func | `(i32) -> ()` |
| 170 | `j7wp.zN92` | func | `(i32) -> (i32)` |
| 171 | `j7wp.BJHZ` | func | `(i32) -> (i32)` |
| 172 | `j7wp.A6kS` | func | `(i32 i32) -> ()` |
| 173 | `j7wp.rIF3` | func | `(i32) -> (i32)` |
| 174 | `j7wp.tpVW` | func | `(i32 i32) -> ()` |
| 175 | `j7wp.MGS4` | func | `(i32) -> (i32)` |
| 176 | `j7wp.BStp` | func | `(i32) -> (i32)` |
| 177 | `j7wp.xRuY` | func | `(i32) -> ()` |
| 178 | `j7wp.wLZ9` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `j7wp.bqiJ` | func | `(i32) -> (i32)` |
| 180 | `j7wp.ejgh` | func | `(i32) -> (i32)` |
| 181 | `j7wp.xmIN` | func | `(i32 i32) -> (i32)` |
| 182 | `j7wp.ZoAR` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `j7wp.gTsD` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `j7wp.iH91` | func | `(i32) -> (i32)` |
| 185 | `j7wp.A3dg` | func | `(i32) -> (i32)` |
| 186 | `j7wp.LaiI` | func | `(i32) -> (i32)` |
| 187 | `j7wp.gTfQ` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `j7wp.v6KM` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `j7wp.V5sV` | func | `(i32 i32) -> ()` |
| 190 | `j7wp.Leu6` | func | `(i32 i32 i32) -> ()` |
| 191 | `j7wp.a3A4` | func | `(i32 i32) -> ()` |
| 192 | `j7wp.SrSc` | func | `(i32 i32 i32) -> ()` |
| 193 | `j7wp.PPmX` | func | `(i32 i32) -> ()` |
| 194 | `j7wp.rTso` | func | `(i32 i32) -> ()` |
| 195 | `j7wp.q7RN` | func | `(i32) -> (i32)` |
| 196 | `j7wp.Dzjz` | func | `(i32 i32) -> (i32)` |
| 197 | `j7wp.kHxI` | func | `(i32) -> ()` |
| 198 | `j7wp.tp9E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `j7wp.qQsq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `j7wp.VCJI` | func | `(i32 i32) -> ()` |
| 201 | `j7wp.CtMv` | func | `(i32 i32) -> ()` |
| 202 | `j7wp.jPPW` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `j7wp.OCeT` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `j7wp.pbrs` | func | `(i32 f32) -> ()` |
| 205 | `j7wp.oUOQ` | func | `(i32 f32) -> ()` |
| 206 | `j7wp.H82U` | func | `(i32 i32) -> ()` |
| 207 | `j7wp.gFyu` | func | `(i32 i32) -> ()` |
| 208 | `j7wp.w2K5` | func | `(i32) -> (i32)` |
| 209 | `j7wp.mTZN` | func | `(i32) -> (i32)` |
| 210 | `j7wp.Skma` | func | `(i32) -> (i32)` |
| 211 | `j7wp.wNSs` | func | `(i32) -> (i32)` |
| 212 | `j7wp.t8M1` | func | `(i32 i32 i32) -> ()` |
| 213 | `j7wp.RIGB` | func | `(i32 i32 i32) -> ()` |
| 214 | `j7wp.JrDM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `j7wp.Tzc3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `j7wp.GWLT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `j7wp.Z0cy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `j7wp.HPJY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `j7wp.zEki` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `j7wp.FMHu` | func | `(i32 i32) -> ()` |
| 221 | `j7wp.qwPX` | func | `(i32 i32) -> ()` |
| 222 | `j7wp.sQUH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `j7wp.vNuR` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `j7wp.faMZ` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `j7wp.pkvb` | func | `(i32 i32) -> ()` |
| 226 | `j7wp.pHBZ` | func | `(i32 i32) -> ()` |
| 227 | `j7wp.B9hh` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `j7wp.OadJ` | func | `(i32) -> (i32)` |
| 229 | `j7wp.qcix` | func | `(i32) -> (i32)` |
| 230 | `j7wp.yRam` | func | `(i32 i32) -> ()` |
| 231 | `j7wp.VEPF` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `j7wp.Vekm` | func | `(i32 i32) -> ()` |
| 233 | `j7wp.YhH7` | func | `(i32 i32) -> ()` |
| 234 | `j7wp.v8Lz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `j7wp.WFrX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `j7wp.GXmC` | func | `(i32 i32 i32) -> ()` |
| 237 | `j7wp.r84a` | func | `(i32 i32 i32) -> ()` |
| 238 | `j7wp.DihC` | func | `(i32 i32) -> ()` |
| 239 | `j7wp.cyZo` | func | `(i32 i32) -> ()` |
| 240 | `j7wp.Vauh` | func | `(i32 i32) -> ()` |
| 241 | `j7wp.hgb1` | func | `(i32 i32) -> ()` |
| 242 | `j7wp.kKhf` | func | `(i32 i32) -> ()` |
| 243 | `j7wp.xTjs` | func | `(i32 i32) -> ()` |
| 244 | `j7wp.bA0o` | func | `(i32 f32 f32) -> ()` |
| 245 | `j7wp.K3TE` | func | `(i32 f32 f32) -> ()` |
| 246 | `j7wp.RD08` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `j7wp.UGit` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `j7wp.HX7k` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `j7wp.J9Yz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `j7wp.h0wg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `j7wp.xvJp` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `j7wp.VhpW` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `j7wp.iSQ4` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `j7wp.jvAw` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `j7wp.uniU` | func | `(i32) -> ()` |
| 256 | `j7wp.vxM3` | func | `(i32 i32) -> ()` |
| 257 | `j7wp.F9oL` | func | `(i32 i32) -> ()` |
| 258 | `j7wp.XbtI` | func | `(i32 i32) -> ()` |
| 259 | `j7wp.rtzo` | func | `(i32 i32) -> ()` |
| 260 | `j7wp.tTQh` | func | `(i32 i32) -> ()` |
| 261 | `j7wp.Vhzv` | func | `(i32 i32) -> ()` |
| 262 | `j7wp.ufFH` | func | `(i32 i32) -> ()` |
| 263 | `j7wp.ZKqi` | func | `(i32 i32) -> ()` |
| 264 | `j7wp.VVLE` | func | `(i32) -> (i32)` |
| 265 | `j7wp.ldDM` | func | `(i32) -> (i32)` |
| 266 | `j7wp.bcoC` | func | `(i32) -> (i32)` |
| 267 | `j7wp.rKYO` | func | `(i32) -> (i32)` |
| 268 | `j7wp.Y0jy` | func | `(i32) -> ()` |
| 269 | `j7wp.kvjG` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `j7wp.kVrc` | func | `(i32) -> ()` |
| 271 | `j7wp.ttaz` | func | `(i32) -> (i32)` |
| 272 | `j7wp.Lfg7` | func | `(i32) -> (i32)` |
| 273 | `j7wp.KRZL` | func | `(i32 i32) -> ()` |
| 274 | `j7wp.RpOx` | func | `(i32) -> ()` |
| 275 | `j7wp.MVdY` | func | `(i32 i32) -> ()` |
| 276 | `j7wp.JhUh` | func | `(i32) -> (i32)` |
| 277 | `j7wp.PE9w` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `j7wp.Zuh3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `j7wp.Gi6C` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `j7wp.HcNg` | func | `(i32 i32 i32 i32) -> ()` |
| 281 | `j7wp.NRNa` | func | `(i32 i32) -> (i32)` |
| 282 | `j7wp.NLwF` | func | `(i32 i32) -> (i32)` |
| 283 | `j7wp.geh2` | func | `(i32 i32) -> (i32)` |
| 284 | `j7wp.BoH0` | func | `(f64) -> (i32)` |
| 285 | `j7wp.FH2B` | func | `(i32 i32) -> (i32)` |
| 286 | `j7wp.mrKC` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `enYz` | func | 1562 | `(i32 i32 i32) -> (i32)` |
| `EvbP` | func | 2571 | `(i32 i32) -> (i32)` |
| `xHEj` | func | 2077 | `(i32 f64 f64 f64) -> (i32)` |
| `Y3h9` | func | 1494 | `(i32 i32 i32 i32) -> ()` |
| `X4dd` | func | 3030 | `() -> ()` |
| `hE7R` | func | 1792 | `(i32 i32) -> (i32)` |
| `hDzW` | func | 3129 | `(i32 i32 i32 i32) -> ()` |
| `RLpy` | func | 1418 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Hy1S` | func | 3251 | `(i32) -> ()` |
| `TPMX` | func | 1552 | `(i32 f64) -> (f64)` |
| `HmbL` | func | 3079 | `(i32 i32 i32) -> (i32 i32)` |
| `rmNd` | func | 1344 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `nAMp` | func | 2264 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dbIs` | func | 2546 | `(i32) -> (i32)` |
| `ArXw` | func | 1513 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hc7B` | func | 2624 | `(i32) -> ()` |
| `J3vL` | func | 2886 | `(i32) -> ()` |
| `r1cV` | func | 939 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WJqk` | func | 3094 | `(i32) -> (i32 i32)` |
| `ja5I` | func | 1666 | `(i32 i32 i32 i32) -> (i32)` |
| `naLK` | func | 754 | `(i32 i32 i32 i32) -> (i32)` |
| `WKnd` | func | 3273 | `() -> (i32)` |
| `Cw6D` | func | 872 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Fec9` | func | 2478 | `(i32) -> (i32)` |
| `w9nB` | func | 2407 | `(i32 i32) -> (i32)` |
| `Lo6J` | func | 1133 | `(i32 i32) -> (i32)` |
| `JnPY` | func | 432 | `(i32 f64 i32) -> (i32)` |
| `zT6D` | func | 2406 | `(i32 i32) -> (i32)` |
| `XR96` | func | 2354 | `(i32 i32) -> ()` |
| `lIui` | func | 3089 | `(i32 i32) -> (i32 i32)` |
| `xuvw` | func | 2561 | `(i32 i32) -> ()` |
| `Fm8O` | func | 909 | `(i32 i32) -> (i32)` |
| `CqwR` | func | 1294 | `(i32 i32 i32) -> ()` |
| `iQQw` | func | 2740 | `(i32 i32) -> ()` |
| `kLxo` | func | 695 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BZ9A` | func | 1424 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Gfqq` | func | 1548 | `(i32 i32) -> (i32)` |
| `HkU3` | func | 2556 | `(i32 i32) -> ()` |
| `CV4L` | func | 717 | `(i32) -> (i32)` |
| `zUuj` | func | 2323 | `(i32 f64) -> (i32)` |
| `d20A` | func | 2094 | `(i32 i32) -> ()` |
| `zp5B` | func | 2642 | `(i32) -> ()` |
| `QjmJ` | func | 2382 | `(i32 i32 i32 i32) -> ()` |
| `HTIq` | func | 1445 | `(i32 i32) -> (i32)` |
| `mlc0` | func | 2661 | `() -> (i32)` |
| `A1Sc` | func | 2581 | `(i32) -> (i32)` |
| `mocz` | func | 627 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Hbti` | func | 929 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `R93u` | func | 2728 | `(i32 i32) -> ()` |
| `epCl` | func | 1309 | `(i32) -> (i32)` |
| `XtTj` | func | 3246 | `() -> (f64)` |
| `gBVY` | func | 3078 | `(i32 i32 i32) -> (i32 i32)` |
| `le3G` | func | 1920 | `(i32 i32) -> (i32)` |
| `d8h1` | func | 1997 | `(i32 i32 i32 i32) -> ()` |
| `MwNn` | func | 2541 | `(i32) -> (i32)` |
| `nM1E` | func | 3086 | `(i32 i32) -> (i32 i32)` |
| `D9Ym` | func | 2560 | `(i32) -> (i32)` |
| `itbj` | func | 2543 | `(i32) -> (i32)` |
| `mbZ7` | func | 2172 | `(i32) -> (i32)` |
| `sajp` | func | 1734 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `LhNV` | func | 3096 | `(i32) -> (i32 i32)` |
| `YMA4` | func | 1901 | `(i32 i32 f64 f64 f64) -> ()` |
| `Ss9v` | func | 3199 | `(i32) -> ()` |
| `Pvii` | func | 3084 | `(i32 i32) -> (i32 i32)` |
| `QQNZ` | func | 1696 | `(i32) -> ()` |
| `ftBf` | func | 2060 | `(i32 f64) -> (i32)` |
| `iufo` | func | 2625 | `() -> (i32)` |
| `ZA0A` | func | 2033 | `(i32 i32) -> ()` |
| `Lcon` | func | 3200 | `() -> ()` |
| `DQRB` | func | 1629 | `(i32 f64 f64 f64) -> (i32)` |
| `cvVo` | func | 725 | `(i32 i32) -> (i32)` |
| `GyxF` | func | 3272 | `() -> (i32)` |
| `XMxF` | func | 2908 | `(i32) -> (i32)` |
| `zpCL` | func | 3085 | `(i32 i32) -> (i32 i32)` |
| `yEGG` | func | 2548 | `(i32) -> (i32)` |
| `Fug1` | func | 3096 | `(i32) -> (i32 i32)` |
| `Rsy9` | func | 2865 | `(i32) -> (i32)` |
| `aeRl` | func | 2540 | `(i32) -> (f64)` |
| `aTE5` | func | 1245 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `v76S` | func | 577 | `(i32 i32 i32) -> (i32)` |
| `J9aT` | func | 2526 | `(i32 i32) -> ()` |
| `sThd` | func | 1625 | `(i32 i32) -> ()` |
| `BlMJ` | func | 3109 | `() -> (i32 i32)` |
| `g0wz` | func | 3097 | `(i32) -> (i32 i32)` |
| `d5Vd` | global | 2 | `` |
| `iSZ8` | func | 1549 | `(i32 i32) -> (i32)` |
| `ejXs` | func | 2580 | `(i32) -> (i32)` |
| `EhNi` | func | 2542 | `(i32) -> (i32)` |
| `NeBY` | func | 1613 | `(i32 i32) -> (i32)` |
| `Juk6` | func | 3055 | `(i32 i32 i32 i32) -> (i32)` |
| `UPXR` | func | 1516 | `(i32 i32 i32 i32) -> (i32)` |
| `IIhu` | func | 2875 | `(i32) -> (i32)` |
| `THu9` | func | 2481 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `JQwr` | func | 715 | `(f64) -> (f64)` |
| `i49r` | func | 3087 | `(i32 i32) -> (i32 i32)` |
| `z0GN` | func | 1522 | `(i32 i32) -> (i32)` |
| `tCUW` | func | 1847 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `gmQw` | func | 2401 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `V6FQ` | func | 3137 | `(i32 i32 i32) -> ()` |
| `tS3s` | func | 1934 | `(i32) -> ()` |
| `vlBX` | func | 1246 | `(i32 i32 i32 i32) -> (i32)` |
| `sEo2` | func | 778 | `(i32 i32 i32) -> (i32)` |
| `CaxR` | func | 1779 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Od80` | func | 1372 | `(i32 i32 i32) -> (i32)` |
| `wq5R` | func | 2544 | `(i32) -> (i32)` |
| `dm6u` | func | 3165 | `() -> (i32)` |
| `DK8R` | func | 2852 | `(i32) -> (i32)` |
| `OcI0` | func | 2322 | `(i32 i32) -> ()` |
| `GR6P` | func | 1134 | `(i32 i32) -> ()` |
| `F58o` | func | 1251 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `DmrK` | func | 1356 | `(i32 i32) -> (i32)` |
| `Y7CT` | func | 1316 | `(i32) -> (i32)` |
| `u7an` | func | 2559 | `(i32) -> (i32)` |
| `ptuj` | func | 2611 | `(i32 i32) -> ()` |
| `yW7O` | func | 908 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `i5Wg` | func | 1878 | `(i32 i32 i32 i32) -> (i32)` |
| `ipaF` | func | 1274 | `(i32 i32) -> (i32)` |
| `Yvym` | global | 1 | `` |
| `mmA0` | func | 1996 | `(i32) -> (i32)` |
| `dvOE` | func | 1926 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `zVHJ` | func | 2239 | `(i32 i32) -> (i32)` |
| `tHF2` | func | 2844 | `(i32) -> (i32)` |
| `FqbC` | func | 1198 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WF7L` | func | 2497 | `(i32) -> (i32)` |
| `R3k5` | func | 1583 | `(i32 i32 i32 i32) -> (i32)` |
| `kDsJ` | func | 3192 | `(i32 i32 i32) -> ()` |
| `xK2b` | func | 2439 | `(i32 i32) -> (i32)` |
| `mefT` | func | 3107 | `() -> (i32 i32)` |
| `ff1m` | func | 1475 | `(i32) -> (i32)` |
| `Jcch` | func | 2409 | `(i32 i32) -> (i32)` |
| `NCI7` | func | 1419 | `(i32 f64 f64) -> (i32)` |
| `kSyb` | func | 2451 | `(i32 i32 i32 i32) -> (i32)` |
| `EVOV` | func | 2527 | `(i32) -> (i32)` |
| `uKFx` | func | 3095 | `(i32) -> (i32 i32)` |
| `Uc1V` | func | 2120 | `(i32 i32) -> (i32)` |
| `BmeU` | func | 2547 | `(i32) -> (i32)` |
| `t0M8` | func | 1774 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ANGC` | func | 3088 | `(i32 i32) -> (i32 i32)` |
| `AOyH` | func | 1293 | `(i32 i32 i32) -> (i32)` |
| `Hl4I` | func | 2557 | `(i32) -> ()` |
| `md5K` | func | 1467 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Xcug` | func | 3061 | `(i32 i32) -> ()` |
| `DuEk` | func | 2562 | `(i32) -> (i32)` |
| `y9VL` | func | 2570 | `(i32) -> (i32)` |
| `yp6c` | func | 1909 | `(i32 i32) -> ()` |
| `qWDd` | func | 3083 | `(i32 i32) -> (i32 i32)` |
| `PjFD` | func | 2545 | `(i32) -> (i32)` |
| `ka84` | func | 2197 | `(i32 f64) -> (i32)` |
| `wd2G` | func | 1472 | `() -> (i32)` |
| `JlqF` | func | 1535 | `(i32 i32) -> (i32)` |
| `K5Yo` | func | 2579 | `(i32) -> (i32)` |
| `s1I9` | func | 3093 | `(i32) -> (i32 i32)` |
| `RLeg` | func | 1861 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `zUZW` | func | 3206 | `(i32) -> ()` |
| `Sodx` | func | 1330 | `(i32 i32) -> (i32)` |
| `KCGF` | func | 639 | `(i32 i32) -> (i32)` |
| `n3yb` | func | 2208 | `(i32 i32) -> (i32)` |
| `QJZm` | func | 3250 | `(i32) -> (i32)` |
| `Y4Qc` | func | 3049 | `(i32 i32) -> (i32)` |
| `xiTq` | func | 2549 | `(i32) -> (i32)` |
| `AqYL` | func | 1856 | `() -> (i32)` |
| `eldv` | func | 2572 | `(i32 i32) -> (i32)` |
| `BrKE` | func | 1978 | `(i32) -> (i32)` |
| `qSbA` | func | 3138 | `(i32 i32) -> ()` |
| `I2cm` | func | 684 | `(i32 i32) -> (i32)` |
| `hcPx` | func | 2660 | `(i32 i32) -> ()` |
| `hx96` | func | 3108 | `() -> (i32 i32)` |
| `fdak` | func | 2408 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 748 · max 748
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2040928, `i32` = i32.const 2041588

## Functions

- 2,996 bodies · 4,197,696 code bytes · avg 1.4 KB
- instruction scan: 2,996 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 100 |
| <= 128 bytes | 257 |
| <= 256 bytes | 388 |
| <= 512 bytes | 710 |
| <= 1024 bytes | 591 |
| <= 2048 bytes | 431 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 33 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,090 | 89,519 | local.get×26371, i32.const×9958, i32.load×5653, local.set×4918, local.tee×4607 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 149 | 111,798 | 54,257 | local.get×15202, i32.const×6393, i32.add×3129, local.set×3000, i32.load×2989 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,168 | 25,572 | local.get×7508, i32.const×3326, local.set×1402, i32.add×1309, i32.load×1272 |
| 3 | `(i32 i32) -> ()` | 105 | 36,498 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,738 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 7 | `(i32 i32 i32) -> (i32)` | 72 | 24,500 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32) -> ()` | 15 | 19,619 | 9,342 | local.get×2324, i32.load×1216, local.tee×980, i32.const×914, end×667 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,830 | 8,563 | local.get×2426, i32.const×1127, i32.load×514, i32.add×395, local.tee×393 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 22 | `(i32 i32) -> ()` | 82 | 29,324 | 13,223 | local.get×4676, i32.const×1471, i32.store×707, i32.add×699, local.tee×656 |
| 24 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,849 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 37 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 74 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 208 | `(i32 i32) -> ()` | 10 | 32,491 | 15,678 | local.get×5545, i32.load×1518, i32.const×1191, end×988, i32.add×890 |
| 232 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 750 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1633 | `(i32 i32) -> (i32)` | 179 | 54,669 | 19,831 | local.get×6575, i32.const×2611, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2057 | `(i32 i32) -> ()` | 111 | 40,001 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2679 | `(i32 i32) -> ()` | 401 | 143,247 | 64,490 | local.get×18497, i32.const×8065, local.set×3848, i32.load×3148, end×2806 |
| 2948 | `(i32 i32 i32 i32) -> ()` | 137 | 31,681 | 14,424 | local.get×4297, i32.const×1541, local.tee×753, local.set×698, br_if×633 |
| 2967 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 560,756 |
| `i32.const` | 235,494 |
| `local.tee` | 102,311 |
| `local.set` | 98,962 |
| `i32.load` | 97,367 |
| `i32.add` | 90,140 |
| `end` | 82,868 |
| `br_if` | 67,347 |
| `i32.store` | 48,443 |
| `block` | 38,894 |
| `i64.store` | 33,733 |
| `i64.const` | 33,609 |
| `if` | 31,844 |
| `call` | 30,835 |
| `i32.sub` | 25,142 |
| `i64.load` | 25,046 |
| `br` | 24,469 |
| `i32.eqz` | 20,493 |
| `i32.and` | 17,359 |
| `i32.shl` | 16,952 |
| `select` | 16,927 |
| `i32.ne` | 16,575 |
| `i32.load8_u` | 16,294 |
| `i32.eq` | 14,716 |
| `i32.store8` | 13,282 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 2,996/2,996 (degraded: 0)
