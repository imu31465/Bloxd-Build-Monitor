# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `f5x29.8b65fa83` · analyzed 2026-12-16T01:15:35+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.c8784c61fed17d926112.wasm
> 6,462,528 bytes (6.2 MB) · sha256 `c3a6f0b9a1f5820a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,406,588 → 6,462,528 bytes (+55,940)
- defined functions 3,186 → 3,200
- code bytes 4,423,653 → 4,449,668
- data bytes 1,917,887 → 1,947,125
- name-section module id `71a962cb664f811d.11613` → `3dddc27d7e960548.11662`
- export signatures: +2 × `() -> (i32)`; +1 × `(i32) -> ()`
- export identifiers rotated by the obfuscator: 1/177 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                skin_1_0skin_1_1skin_1_2skin`; `mesh-10000800060053mesh-10000c08040053mesh-10000c48040053mes`
- removed embedded strings: `                                                            `; `HovercraftYellow KartWhite KartRed KartPurple KartPink KartO`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,200 / 304 |
| Exports / imports | 177 / 305 |
| Code bytes (function bodies) | 4,449,668 (4.2 MB) |
| Total local variables | 34,017 |
| Instructions (scanable bodies) | 2,082,685 |
| Data segments / bytes | 5,971 / 1,947,125 |
| Element segments / entries | 1 / 798 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3dddc27d7e960548.11662` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,643 | 191 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,265 | 3200 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,417 | 177 |
| 9 | element | 1,603 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,455,558 | 3200 |
| 11 | data | 1,995,272 | 5971 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `wRKp.D2qi` | memory | `[128..14648]` |
| 0 | `wRKp.ijFH` | func | `(i32) -> (f64)` |
| 1 | `wRKp.MVtT` | func | `(i32) -> (i32)` |
| 2 | `wRKp.Pp0d` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `wRKp.P4Rh` | func | `(i32) -> (i32)` |
| 4 | `wRKp.pZUn` | func | `(i32) -> ()` |
| 5 | `wRKp.yGsI` | func | `(i32 i32) -> ()` |
| 6 | `wRKp.sP8p` | func | `(i32 i32) -> ()` |
| 7 | `wRKp.mOm3` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `wRKp.sQek` | func | `(i32 i32) -> (i32)` |
| 9 | `wRKp.wZxf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `wRKp.v2jy` | func | `(i32 i32) -> (i32)` |
| 11 | `wRKp.V2I4` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `wRKp.luU2` | func | `(i32) -> (i32)` |
| 13 | `wRKp.OMad` | func | `(i32 i32) -> (i32)` |
| 14 | `wRKp.cYqi` | func | `(i32 i32) -> (i32)` |
| 15 | `wRKp.FeaG` | func | `(i32 i32) -> ()` |
| 16 | `wRKp.RntH` | func | `(i32) -> (i32)` |
| 17 | `wRKp.NY1Z` | func | `(i32) -> (i32)` |
| 18 | `wRKp.uZKn` | func | `(i32) -> (i32)` |
| 19 | `wRKp.xaym` | func | `(i32) -> ()` |
| 20 | `wRKp.eYhq` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `wRKp.ofyY` | func | `(i32) -> ()` |
| 22 | `wRKp.fR9k` | func | `(i32 i32) -> ()` |
| 23 | `wRKp.qI1K` | func | `(i32 i32) -> ()` |
| 24 | `wRKp.Pvx2` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `wRKp.SkgH` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `wRKp.SAct` | func | `(i32 i32) -> (i32)` |
| 27 | `wRKp.lehE` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `wRKp.gUBX` | func | `(i32) -> (i32)` |
| 29 | `wRKp.cxAI` | func | `(i32 i32) -> ()` |
| 30 | `wRKp.OaKg` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `wRKp.yLWt` | func | `(i32) -> (i32)` |
| 32 | `wRKp.XAUj` | func | `(i32) -> (i32)` |
| 33 | `wRKp.FU5U` | func | `(i32) -> (i32)` |
| 34 | `wRKp.eyq9` | func | `(i32 i32) -> (i32)` |
| 35 | `wRKp.afAd` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `wRKp.NhQH` | func | `(i32) -> (i32)` |
| 37 | `wRKp.AbLH` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `wRKp.Mpy1` | func | `(i32) -> (i32)` |
| 39 | `wRKp.IjRb` | func | `(i32 i32) -> ()` |
| 40 | `wRKp.hUOq` | func | `(i32 i32) -> (i32)` |
| 41 | `wRKp.IZ65` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `wRKp.OB2A` | func | `(i32) -> (i32)` |
| 43 | `wRKp.QoSW` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `wRKp.SSeX` | func | `() -> (f64)` |
| 45 | `wRKp.SGm7` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `wRKp.V4bB` | func | `() -> (i32)` |
| 47 | `wRKp.RAzZ` | func | `(i32) -> ()` |
| 48 | `wRKp.RIjb` | func | `(i32) -> (i32)` |
| 49 | `wRKp.Ixwm` | func | `(i32 i32 i32) -> ()` |
| 50 | `wRKp.Ky2s` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `wRKp.A2Ue` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `wRKp.nySg` | func | `(i32 i32) -> ()` |
| 53 | `wRKp.NkOw` | func | `(i32 i32) -> ()` |
| 54 | `wRKp.Li1S` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `wRKp.wEAG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `wRKp.n27Y` | func | `(i32 f32 f32) -> ()` |
| 57 | `wRKp.Eh1B` | func | `(i32 f32 f32) -> ()` |
| 58 | `wRKp.gVa5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `wRKp.ckDj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `wRKp.I5hA` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `wRKp.HNU1` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `wRKp.yrvq` | func | `(i32 i32 i32) -> ()` |
| 63 | `wRKp.PNzI` | func | `(i32 i32 i32) -> ()` |
| 64 | `wRKp.ukZe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `wRKp.Dpyr` | func | `(i32 i32 i32) -> ()` |
| 66 | `wRKp.lq1d` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `wRKp.brTQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `wRKp.eVqZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `wRKp.Maym` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `wRKp.xJkj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `wRKp.zml9` | func | `(i32) -> (i32)` |
| 72 | `wRKp.GY5O` | func | `(i32) -> ()` |
| 73 | `wRKp.Dxxn` | func | `(i32) -> ()` |
| 74 | `wRKp.CBos` | func | `(i32) -> ()` |
| 75 | `wRKp.O2RS` | func | `(i32 i32) -> (i32)` |
| 76 | `wRKp.Nudq` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `wRKp.Aok8` | func | `(i32 i32 i32) -> ()` |
| 78 | `wRKp.Vo3Y` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `wRKp.DuA8` | func | `() -> (f64)` |
| 80 | `wRKp.tx0n` | func | `() -> (f64)` |
| 81 | `wRKp.cg1C` | func | `(i32 i32) -> ()` |
| 82 | `wRKp.hASy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `wRKp.IjPu` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `wRKp.SwWn` | func | `(i32 i32 i32) -> ()` |
| 85 | `wRKp.f8gz` | func | `(i32 i32 i32) -> ()` |
| 86 | `wRKp.PX7S` | func | `(i32 i32) -> ()` |
| 87 | `wRKp.zWuE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `wRKp.Jstv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `wRKp.Q8sv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `wRKp.bplT` | func | `(i32 i32) -> ()` |
| 91 | `wRKp.sWt3` | func | `(i32 i32) -> ()` |
| 92 | `wRKp.yIBY` | func | `(i32) -> (i32)` |
| 93 | `wRKp.B0Vi` | func | `(i32 i32 i32) -> ()` |
| 94 | `wRKp.Lfuo` | func | `(i32 i32 i32) -> ()` |
| 95 | `wRKp.UDRQ` | func | `(i32) -> (i32)` |
| 96 | `wRKp.DBHH` | func | `(i32) -> (i32)` |
| 97 | `wRKp.uOka` | func | `(i32 i32) -> ()` |
| 98 | `wRKp.m1N7` | func | `(i32 i32) -> ()` |
| 99 | `wRKp.GjbO` | func | `(i32 i32) -> ()` |
| 100 | `wRKp.eTbx` | func | `(i32 i32) -> ()` |
| 101 | `wRKp.EOdi` | func | `(i32 i32 i32) -> ()` |
| 102 | `wRKp.YX0V` | func | `(i32 i32 i32) -> ()` |
| 103 | `wRKp.Yr5q` | func | `(i32 i32 f32) -> ()` |
| 104 | `wRKp.GiA0` | func | `(i32 i32 f32) -> ()` |
| 105 | `wRKp.xlHS` | func | `(i32 i32 i32) -> ()` |
| 106 | `wRKp.nO4F` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `wRKp.NjVs` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `wRKp.GtZ6` | func | `(i32 i32) -> ()` |
| 109 | `wRKp.QeT1` | func | `(i32 i32) -> ()` |
| 110 | `wRKp.ru0E` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `wRKp.HtDC` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `wRKp.M2r0` | func | `(i32 i32 i32) -> ()` |
| 113 | `wRKp.RKG0` | func | `(i32 i32 i32) -> ()` |
| 114 | `wRKp.cNqy` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `wRKp.m18O` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `wRKp.rMQb` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `wRKp.c5Ui` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `wRKp.rwVy` | func | `(i32 i32) -> ()` |
| 119 | `wRKp.zPW6` | func | `(i32 i32) -> ()` |
| 120 | `wRKp.XDFf` | func | `(i32 i32) -> (i32)` |
| 121 | `wRKp.W7h9` | func | `(i32 i32) -> (i32)` |
| 122 | `wRKp.IFsz` | func | `(i32) -> (i32)` |
| 123 | `wRKp.NaCF` | func | `(i32) -> (i32)` |
| 124 | `wRKp.aW3f` | func | `(i32 i32) -> ()` |
| 125 | `wRKp.B3Yc` | func | `(i32 i32) -> ()` |
| 126 | `wRKp.Iv1H` | func | `(i32) -> (i32)` |
| 127 | `wRKp.NE8F` | func | `(i32) -> (i32)` |
| 128 | `wRKp.Ckew` | func | `(i32) -> (i32)` |
| 129 | `wRKp.SMCQ` | func | `(i32 i32) -> ()` |
| 130 | `wRKp.JTN6` | func | `(i32 i32) -> ()` |
| 131 | `wRKp.KKAH` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `wRKp.EYxN` | func | `(i32 i32 i32) -> ()` |
| 133 | `wRKp.bOl1` | func | `(i32 i32 i32) -> ()` |
| 134 | `wRKp.tybP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `wRKp.mStw` | func | `(i32 i32) -> ()` |
| 136 | `wRKp.KFdu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `wRKp.J8YG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `wRKp.qKGr` | func | `(i32) -> ()` |
| 139 | `wRKp.A2Pf` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `wRKp.xhLq` | func | `(i32 i32 i32) -> ()` |
| 141 | `wRKp.j1aB` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `wRKp.ermR` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `wRKp.MQ70` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `wRKp.LcIi` | func | `(i32 i32) -> ()` |
| 145 | `wRKp.fcPt` | func | `(i32) -> (i32)` |
| 146 | `wRKp.fk2Q` | func | `(i32 i32) -> ()` |
| 147 | `wRKp.pa65` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `wRKp.dKBE` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `wRKp.e842` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `wRKp.bTbP` | func | `(i32 i32) -> ()` |
| 151 | `wRKp.eTH5` | func | `(i32 i32) -> ()` |
| 152 | `wRKp.PAXv` | func | `(i32 i32) -> ()` |
| 153 | `wRKp.YNqe` | func | `(i32 i32) -> ()` |
| 154 | `wRKp.y5yH` | func | `(i32) -> (i32)` |
| 155 | `wRKp.Re3p` | func | `(i32) -> (i32)` |
| 156 | `wRKp.haFk` | func | `(i32) -> (i32)` |
| 157 | `wRKp.lp3p` | func | `(i32) -> (i32)` |
| 158 | `wRKp.f90x` | func | `(i32) -> (i32)` |
| 159 | `wRKp.HK1x` | func | `(i32) -> (i32)` |
| 160 | `wRKp.TWdC` | func | `() -> (i32)` |
| 161 | `wRKp.Mq8n` | func | `() -> (i32)` |
| 162 | `wRKp.Wg7t` | func | `() -> (i32)` |
| 163 | `wRKp.ZrMZ` | func | `() -> (i32)` |
| 164 | `wRKp.G60x` | func | `(i32 i32) -> (i32)` |
| 165 | `wRKp.sA9V` | func | `(i32) -> ()` |
| 166 | `wRKp.EmDP` | func | `(i32 i32) -> (i32)` |
| 167 | `wRKp.kg8t` | func | `(i32) -> (i32)` |
| 168 | `wRKp.hX6T` | func | `(i32) -> (i32)` |
| 169 | `wRKp.l8RY` | func | `(i32 i32) -> ()` |
| 170 | `wRKp.yFi5` | func | `(i32) -> (i32)` |
| 171 | `wRKp.wPb4` | func | `(i32 i32) -> ()` |
| 172 | `wRKp.Ix9N` | func | `(i32) -> (i32)` |
| 173 | `wRKp.jVuY` | func | `(i32) -> (i32)` |
| 174 | `wRKp.g2KV` | func | `(i32) -> ()` |
| 175 | `wRKp.U43D` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `wRKp.VHyF` | func | `(i32) -> (i32)` |
| 177 | `wRKp.SUOJ` | func | `(i32) -> (i32)` |
| 178 | `wRKp.T8aw` | func | `(i32 i32) -> (i32)` |
| 179 | `wRKp.M4Ew` | func | `(i32) -> ()` |
| 180 | `wRKp.sm5c` | func | `(i32) -> (i32)` |
| 181 | `wRKp.LpWI` | func | `(i32 i32) -> (i32)` |
| 182 | `wRKp.usim` | func | `() -> (i32)` |
| 183 | `wRKp.vtJP` | func | `(i32 i32) -> (i32)` |
| 184 | `wRKp.JsEX` | func | `(i32 i32) -> ()` |
| 185 | `wRKp.tGFX` | func | `(i32 i32) -> ()` |
| 186 | `wRKp.lTi2` | func | `(i32 i32) -> ()` |
| 187 | `wRKp.gCXv` | func | `(i32 i32) -> ()` |
| 188 | `wRKp.SgIZ` | func | `(i32 i32 i32) -> ()` |
| 189 | `wRKp.qmHA` | func | `(i32 i32 i32) -> ()` |
| 190 | `wRKp.GPQh` | func | `(i32 i32) -> ()` |
| 191 | `wRKp.kXtS` | func | `(i32 i32) -> ()` |
| 192 | `wRKp.M3vT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `wRKp.zXEI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `wRKp.ka7e` | func | `(i32 i32) -> ()` |
| 195 | `wRKp.k5PB` | func | `(i32 i32) -> ()` |
| 196 | `wRKp.e0TB` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `wRKp.HhKp` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `wRKp.juAN` | func | `(i32 f32) -> ()` |
| 199 | `wRKp.Oibz` | func | `(i32 f32) -> ()` |
| 200 | `wRKp.I7v5` | func | `(i32 i32) -> ()` |
| 201 | `wRKp.uCYY` | func | `(i32 i32) -> ()` |
| 202 | `wRKp.NScF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `wRKp.m6aY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `wRKp.xEwh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `wRKp.Yjmh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `wRKp.g6O7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `wRKp.rYCX` | func | `(i32) -> (i32)` |
| 208 | `wRKp.rEz6` | func | `(i32) -> (i32)` |
| 209 | `wRKp.fXeX` | func | `(i32 i32 i32) -> ()` |
| 210 | `wRKp.UTkJ` | func | `(i32 i32 i32) -> ()` |
| 211 | `wRKp.axIt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `wRKp.R2GZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `wRKp.w3rd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `wRKp.VSZn` | func | `(i32) -> (i32)` |
| 215 | `wRKp.DTfl` | func | `(i32) -> (i32)` |
| 216 | `wRKp.hjth` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `wRKp.XFn5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `wRKp.fcpo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `wRKp.M0mg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `wRKp.xdQQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `wRKp.pgSu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `wRKp.ZQBw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `wRKp.E2uI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `wRKp.u9lJ` | func | `(i32 i32 i32) -> ()` |
| 225 | `wRKp.BMFf` | func | `(i32 i32 i32) -> ()` |
| 226 | `wRKp.UPMs` | func | `(i32 i32) -> ()` |
| 227 | `wRKp.gNUR` | func | `(i32 i32) -> ()` |
| 228 | `wRKp.IDvW` | func | `(i32 i32) -> ()` |
| 229 | `wRKp.o2c8` | func | `(i32 i32) -> ()` |
| 230 | `wRKp.afJm` | func | `(i32 i32) -> ()` |
| 231 | `wRKp.fyXk` | func | `(i32 i32) -> ()` |
| 232 | `wRKp.OPbQ` | func | `(i32 f32 f32) -> ()` |
| 233 | `wRKp.kYbi` | func | `(i32 f32 f32) -> ()` |
| 234 | `wRKp.IHON` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `wRKp.tPos` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `wRKp.IwqL` | func | `(i32 i32 i32) -> ()` |
| 237 | `wRKp.HoCj` | func | `(i32 i32) -> ()` |
| 238 | `wRKp.ZJ7P` | func | `(i32 i32) -> ()` |
| 239 | `wRKp.qAah` | func | `(i32 i32 i32) -> ()` |
| 240 | `wRKp.iixm` | func | `(i32 i32 i32) -> ()` |
| 241 | `wRKp.s2T2` | func | `(i32 i32 i32) -> ()` |
| 242 | `wRKp.BuEZ` | func | `(i32 i32 i32) -> ()` |
| 243 | `wRKp.waUa` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `wRKp.xcxq` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `wRKp.ZLHy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `wRKp.PBdM` | func | `(i32 i32 i32) -> ()` |
| 247 | `wRKp.gTAX` | func | `(i32 i32 i32) -> ()` |
| 248 | `wRKp.KQLt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `wRKp.bLX7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `wRKp.BSxY` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `wRKp.kUow` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `wRKp.O5dN` | func | `(i32) -> (i32)` |
| 253 | `wRKp.KNNY` | func | `(i32) -> (i32)` |
| 254 | `wRKp.xVBk` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `wRKp.fqt4` | func | `(i32 i32) -> ()` |
| 256 | `wRKp.LfuV` | func | `(i32 i32) -> ()` |
| 257 | `wRKp.JjEd` | func | `(i32 i32) -> (i32)` |
| 258 | `wRKp.J9Zl` | func | `(i32 i32) -> (i32)` |
| 259 | `wRKp.KWwN` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `wRKp.uZeC` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `wRKp.zemj` | func | `(i32 i32) -> ()` |
| 262 | `wRKp.A1Yo` | func | `(i32 i32) -> ()` |
| 263 | `wRKp.elmo` | func | `(i32) -> (i32)` |
| 264 | `wRKp.deCX` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `wRKp.PMvX` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `wRKp.tUL1` | func | `(i32) -> ()` |
| 267 | `wRKp.uh93` | func | `(i32 i32) -> ()` |
| 268 | `wRKp.QBPf` | func | `(i32 i32) -> ()` |
| 269 | `wRKp.K095` | func | `(i32 i32) -> ()` |
| 270 | `wRKp.ELhh` | func | `(i32 i32) -> ()` |
| 271 | `wRKp.GzSZ` | func | `(i32 i32) -> ()` |
| 272 | `wRKp.XM85` | func | `(i32 i32) -> ()` |
| 273 | `wRKp.UMCy` | func | `(i32 i32) -> ()` |
| 274 | `wRKp.y4TB` | func | `(i32 i32) -> ()` |
| 275 | `wRKp.kgFO` | func | `(i32) -> (i32)` |
| 276 | `wRKp.YKez` | func | `(i32) -> (i32)` |
| 277 | `wRKp.zCnV` | func | `(i32) -> (i32)` |
| 278 | `wRKp.RFmG` | func | `(i32) -> (i32)` |
| 279 | `wRKp.yBT1` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `wRKp.cP5v` | func | `(i32) -> ()` |
| 281 | `wRKp.y4To` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `wRKp.KEK9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `wRKp.G5pA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `wRKp.D6BC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `wRKp.xmcM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `wRKp.Wcll` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `wRKp.BCt5` | func | `(i32) -> (i32)` |
| 288 | `wRKp.tkrX` | func | `(i32) -> (i32)` |
| 289 | `wRKp.t4DC` | func | `(i32 i32) -> ()` |
| 290 | `wRKp.zCTd` | func | `(i32) -> ()` |
| 291 | `wRKp.W00h` | func | `(i32 i32) -> ()` |
| 292 | `wRKp.CrQO` | func | `(i32) -> (i32)` |
| 293 | `wRKp.hTSN` | func | `(i32 i32) -> (i32)` |
| 294 | `wRKp.W86z` | func | `(i32 i32) -> (i32)` |
| 295 | `wRKp.lIfb` | func | `(i32 i32) -> (i32)` |
| 296 | `wRKp.NtBW` | func | `(f64) -> (i32)` |
| 297 | `wRKp.lAG9` | func | `(i32 i32) -> (i32)` |
| 298 | `wRKp.l0Os` | func | `(i32 i32) -> (i32)` |
| 299 | `wRKp.dR2T` | func | `(i32 i32) -> (i32)` |
| 300 | `wRKp.QcxP` | func | `(i32 i32) -> (i32)` |
| 301 | `wRKp.qSRd` | func | `(i32 i32) -> (i32)` |
| 302 | `wRKp.G80R` | func | `(i32 i32) -> (i32)` |
| 303 | `wRKp.EVZa` | func | `(i32 i32) -> (i32)` |

## Exports

177 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `YOBO` | func | 1913 | `(i32 i32) -> (i32)` |
| `Xjb9` | func | 2644 | `(i32) -> (i32)` |
| `ceo2` | func | 789 | `(i32 i32 i32 i32) -> (i32)` |
| `YVL8` | func | 2478 | `(i32 i32) -> ()` |
| `Xoxy` | func | 1715 | `(i32 i32) -> (i32)` |
| `P7N7` | func | 2137 | `(i32 i32 i32 i32) -> ()` |
| `tk9X` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Xhsr` | func | 1196 | `(i32 i32) -> ()` |
| `Bg2O` | func | 712 | `(i32 i32) -> (i32)` |
| `ZcXw` | func | 993 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Rc9v` | func | 2322 | `(i32) -> (i32)` |
| `oq1T` | func | 3289 | `(i32 i32) -> (i32 i32)` |
| `JVSp` | func | 1892 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `S1CM` | func | 2695 | `(i32 i32) -> ()` |
| `GNMm` | func | 2179 | `(i32 i32) -> ()` |
| `bPGw` | func | 2539 | `(i32 i32 i32 i32) -> ()` |
| `DHRp` | func | 2926 | `(i32 i32 i32) -> (i32)` |
| `XhPA` | func | 2844 | `() -> (i32)` |
| `mCRo` | func | 2728 | `(i32 i32 i32) -> (i32)` |
| `aWX6` | func | 2389 | `(i32 i32) -> (i32)` |
| `VtOl` | func | 3304 | `(i32) -> (i32 i32)` |
| `zEwG` | func | 3040 | `(i32) -> (i32)` |
| `HkkA` | func | 1398 | `(i32) -> ()` |
| `mmNQ` | func | 2754 | `(i32) -> (i32)` |
| `spHi` | func | 749 | `(i32) -> (i32)` |
| `RwRl` | func | 667 | `(i32 i32) -> (i32)` |
| `zUTN` | func | 2036 | `(i32 i32) -> ()` |
| `aK56` | func | 3290 | `(i32 i32) -> (i32 i32)` |
| `RD7e` | func | 1659 | `(i32 i32 i32) -> (i32)` |
| `gtV5` | func | 2004 | `(i32 i32 i32 i32) -> (i32)` |
| `iCgX` | func | 3494 | `() -> (i32)` |
| `oVDU` | func | 2029 | `(i32 i32 f64 f64 f64) -> ()` |
| `spm2` | func | 3305 | `(i32) -> (i32 i32)` |
| `Ph3l` | func | 1195 | `(i32 i32) -> (i32)` |
| `gE8P` | func | 1388 | `(i32) -> (i32)` |
| `WVO5` | func | 2242 | `(i32 i32) -> ()` |
| `WXQV` | func | 2710 | `(i32) -> (f64)` |
| `WqoB` | func | 1563 | `() -> (i32)` |
| `ghzW` | func | 2726 | `(i32 i32) -> ()` |
| `PWzX` | func | 723 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yZo6` | func | 2564 | `(i32 i32) -> (i32)` |
| `oX5G` | func | 2506 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `pd7q` | func | 2823 | `(i32) -> ()` |
| `G4Ur` | func | 1775 | `(i32 i32 i32 i32) -> (i32)` |
| `J5DX` | func | 3302 | `(i32) -> (i32 i32)` |
| `Mm57` | func | 2221 | `(i32 f64 f64 f64) -> (i32)` |
| `pymO` | func | 2714 | `(i32) -> (i32)` |
| `TiG4` | func | 2791 | `(i32 i32) -> ()` |
| `IvSR` | func | 1606 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `V2T3` | func | 2732 | `(i32) -> (i32)` |
| `RUqS` | func | 3292 | `(i32 i32) -> (i32 i32)` |
| `Jmyw` | func | 1559 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `dZ16` | func | 2718 | `(i32) -> (i32)` |
| `qE6s` | func | 1519 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `fpNk` | func | 2716 | `(i32) -> (i32)` |
| `W7tm` | func | 3342 | `(i32 i32 i32 i32) -> ()` |
| `rPo7` | func | 3075 | `(i32) -> ()` |
| `GoNR` | func | 1731 | `(i32 f64 f64 f64) -> (i32)` |
| `G1YJ` | func | 2601 | `(i32 i32) -> (i32)` |
| `RBm4` | func | 2558 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `RirS` | func | 3423 | `(i32) -> ()` |
| `RTcs` | func | 2510 | `(i32 i32) -> ()` |
| `hvDn` | func | 3228 | `() -> ()` |
| `LeIu` | func | 3254 | `(i32 i32 i32 i32) -> (i32)` |
| `i34X` | func | 3421 | `(i32) -> ()` |
| `Pjw0` | func | 1650 | `(i32 f64) -> (f64)` |
| `hIKT` | func | 3099 | `(i32) -> (i32)` |
| `Zuhr` | func | 3287 | `(i32 i32) -> (i32 i32)` |
| `vATE` | func | 3248 | `(i32 i32) -> (i32)` |
| `XKe6` | func | 3033 | `(i32) -> (i32)` |
| `ka2b` | func | 3318 | `() -> (i32 i32)` |
| `AORk` | func | 2757 | `(i32 i32) -> ()` |
| `wFw9` | func | 3493 | `() -> (i32)` |
| `ZDMT` | func | 2620 | `(i32) -> (f64)` |
| `Kxpk` | func | 1980 | `() -> (i32)` |
| `PG6e` | func | 2727 | `(i32) -> ()` |
| `yp11` | func | 2734 | `(i32 i32) -> ()` |
| `saJ4` | func | 3412 | `(i32) -> ()` |
| `btQC` | func | 2711 | `(i32) -> (i32)` |
| `oeTH` | func | 2719 | `(i32) -> (i32)` |
| `WSzh` | func | 3479 | `() -> (i32)` |
| `YUOH` | func | 1786 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WTTD` | func | 1380 | `(i32) -> (i32)` |
| `WCB1` | func | 2065 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `SLJO` | func | 1362 | `(i32 i32 i32) -> (i32)` |
| `Ajr7` | func | 3377 | `() -> (i32)` |
| `DDml` | func | 3350 | `(i32 i32 i32) -> ()` |
| `X81i` | func | 3303 | `(i32) -> (i32 i32)` |
| `c7mJ` | func | 2613 | `(i32 i32 i32 i32) -> (i32)` |
| `qlOh` | func | 907 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `f9kg` | func | 2733 | `(i32) -> (i32)` |
| `rV68` | func | 952 | `(i32 i32) -> (i32)` |
| `EAN0` | func | 3261 | `(i32 i32) -> ()` |
| `D55c` | func | 2479 | `(i32 f64) -> (i32)` |
| `UrWZ` | func | 3351 | `(i32 i32) -> ()` |
| `ruZj` | func | 2360 | `(i32 i32) -> (i32)` |
| `kuV6` | func | 2744 | `(i32) -> (i32)` |
| `He9u` | func | 1971 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `izvM` | func | 3461 | `() -> (f64)` |
| `aTvh` | func | 812 | `(i32 i32 i32) -> (i32)` |
| `XIBU` | func | 2056 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Jxua` | func | 1633 | `(i32 i32) -> (i32)` |
| `v4rw` | func | 925 | `(i32 i32) -> (i32)` |
| `fnSN` | global | 2 | `` |
| `Z1Xh` | func | 3053 | `(i32) -> (i32)` |
| `KrzF` | func | 3405 | `(i32 i32 i32) -> ()` |
| `b3oG` | func | 3301 | `(i32) -> (i32 i32)` |
| `REMN` | func | 1306 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `SBbO` | func | 2843 | `(i32 i32) -> ()` |
| `waFQ` | func | 1495 | `(i32 f64 f64) -> (i32)` |
| `N6XJ` | func | 2730 | `(i32 i32) -> ()` |
| `iCGB` | func | 2049 | `(i32 i32) -> (i32)` |
| `cTCG` | func | 1342 | `(i32 i32 i32) -> ()` |
| `Ez8M` | func | 2731 | `(i32 i32) -> ()` |
| `XY4r` | func | 3281 | `(i32 i32 i32) -> (i32 i32)` |
| `pTWi` | func | 3288 | `(i32 i32) -> (i32 i32)` |
| `SGnX` | func | 2205 | `(i32 f64) -> (i32)` |
| `ddpC` | func | 1590 | `(i32 i32 i32 i32) -> ()` |
| `Xnyn` | func | 3291 | `(i32 i32) -> (i32 i32)` |
| `Avjn` | func | 1567 | `(i32) -> (i32)` |
| `toWn` | func | 1760 | `(i32) -> ()` |
| `zImI` | func | 759 | `(i32 i32) -> (i32)` |
| `OuDU` | func | 2712 | `(i32) -> (i32)` |
| `nKKu` | func | 3304 | `(i32) -> (i32 i32)` |
| `Is6W` | func | 2116 | `(i32) -> (i32)` |
| `g5pH` | func | 1682 | `(i32 i32 i32 i32) -> (i32)` |
| `R1pV` | func | 2717 | `(i32) -> (i32)` |
| `fUwV` | func | 2746 | `(i32 i32) -> (i32)` |
| `g6Z1` | func | 2565 | `(i32 i32) -> (i32)` |
| `tKx7` | func | 3280 | `(i32 i32 i32) -> (i32 i32)` |
| `NoNb` | func | 3293 | `(i32 i32) -> (i32 i32)` |
| `eH6V` | func | 459 | `(i32 f64 i32) -> (i32)` |
| `CI2v` | func | 3466 | `(i32) -> (i32)` |
| `mtBU` | func | 1647 | `(i32 i32) -> (i32)` |
| `rqR9` | func | 3317 | `() -> (i32 i32)` |
| `wGbV` | func | 1849 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `C4HS` | func | 951 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dMxq` | func | 3316 | `() -> (i32 i32)` |
| `MTqK` | func | 1516 | `(i32 i32) -> (i32)` |
| `YZGN` | func | 1613 | `(i32 i32 i32 i32) -> (i32)` |
| `bQLa` | func | 1727 | `(i32 i32) -> ()` |
| `DgZg` | func | 3064 | `(i32) -> (i32)` |
| `GVJj` | global | 1 | `` |
| `cuEe` | func | 1646 | `(i32 i32) -> (i32)` |
| `Hp9Y` | func | 2756 | `(i32) -> (i32)` |
| `PfsY` | func | 1307 | `(i32 i32 i32 i32) -> (i32)` |
| `wRiu` | func | 2782 | `() -> (i32)` |
| `WMf4` | func | 2243 | `(i32 i32) -> (i32)` |
| `lP1Y` | func | 1987 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `roIA` | func | 3467 | `(i32) -> ()` |
| `pZ1T` | func | 1428 | `(i32 i32) -> (i32)` |
| `hIW4` | func | 2566 | `(i32 i32) -> (i32)` |
| `FK2Q` | func | 1403 | `(i32 i32) -> (i32)` |
| `rjMG` | func | 2664 | `(i32) -> (i32)` |
| `NfPm` | func | 2136 | `(i32) -> (i32)` |
| `THyi` | func | 3481 | `() -> (i32)` |
| `lSKD` | func | 748 | `(f64) -> (f64)` |
| `B803` | func | 2805 | `(i32) -> ()` |
| `lAfU` | func | 2414 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mMdS` | func | 2563 | `(i32 i32) -> (i32)` |
| `n0J9` | func | 3413 | `() -> ()` |
| `eclr` | func | 613 | `(i32 i32 i32) -> (i32)` |
| `y6Qv` | func | 2349 | `(i32 f64) -> (i32)` |
| `sOAG` | func | 2735 | `(i32) -> (i32)` |
| `IKYE` | func | 1619 | `(i32 i32) -> (i32)` |
| `Shjq` | func | 2715 | `(i32) -> (i32)` |
| `fbr8` | func | 1501 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `EYUY` | func | 2713 | `(i32) -> (i32)` |
| `iHCW` | func | 1703 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aVOQ` | func | 1443 | `(i32 i32 i32) -> (i32)` |
| `Ip78` | func | 966 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `evqA` | func | 1649 | `(i32 i32 i32 i32) -> ()` |
| `JpvF` | func | 2696 | `(i32) -> (i32)` |
| `bVB2` | func | 2745 | `(i32 i32) -> (i32)` |
| `IBPd` | func | 2755 | `(i32) -> (i32)` |
| `sBI8` | func | 1898 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 799 · max 799
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3186448, `i32` = i32.const 3187108

## Functions

- 3,200 bodies · 4,449,668 code bytes · avg 1.4 KB
- instruction scan: 3,200 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 168 |
| <= 64 bytes | 118 |
| <= 128 bytes | 267 |
| <= 256 bytes | 414 |
| <= 512 bytes | 757 |
| <= 1024 bytes | 648 |
| <= 2048 bytes | 457 |
| <= 4096 bytes | 194 |
| <= 8192 bytes | 104 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,396 | 90,226 | local.get×26570, i32.const×9944, i32.load×5685, local.set×4939, local.tee×4660 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 109,346 | 52,868 | local.get×14850, i32.const×6253, i32.add×3112, local.set×2988, i32.load×2960 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 137 | 65,476 | 29,670 | local.get×8652, i32.const×3701, local.set×1620, i32.add×1431, i32.load×1344 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1528, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,602 | 9,733 | local.get×2427, i32.load×1261, local.tee×1024, i32.const×947, end×688 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,356 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32 i32) -> ()` | 65 | 20,647 | 9,317 | local.get×2598, i32.const×1234, i32.load×536, local.tee×435, i32.add×428 |
| 11 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 21 | `(i32 i32 i32 i32) -> (i32)` | 157 | 40,813 | 18,725 | local.get×5325, i32.const×2103, local.set×1005, br_if×996, i32.load×939 |
| 22 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 25 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 213 | `(i32 i32) -> ()` | 10 | 37,535 | 18,135 | local.get×6438, i32.load×1781, i32.const×1331, end×1153, i32.add×1025 |
| 236 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 782 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1745 | `(i32 i32) -> (i32)` | 178 | 56,212 | 20,259 | local.get×6751, i32.const×2620, i64.store×2008, i64.const×1115, i64.load×1108 |
| 2193 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2857 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3145 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3166 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020289f0052-underwatermesh-020381f0042-underwatermesh-020389f0042-underwatermesh-020489f0053-underwatermesh-020581
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatSomeD2D2ArrayCubeD3..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 594,001 |
| `i32.const` | 249,097 |
| `local.tee` | 107,874 |
| `local.set` | 104,876 |
| `i32.load` | 102,556 |
| `i32.add` | 95,352 |
| `end` | 87,786 |
| `br_if` | 71,768 |
| `i32.store` | 50,925 |
| `block` | 41,244 |
| `i64.store` | 36,113 |
| `i64.const` | 35,469 |
| `if` | 33,651 |
| `call` | 32,982 |
| `i64.load` | 26,827 |
| `i32.sub` | 26,403 |
| `br` | 25,790 |
| `i32.eqz` | 21,980 |
| `i32.and` | 18,449 |
| `select` | 18,376 |
| `i32.load8_u` | 17,854 |
| `i32.shl` | 17,785 |
| `i32.ne` | 17,771 |
| `i32.eq` | 15,784 |
| `i32.store8` | 14,135 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,200/3,200 (degraded: 0)
