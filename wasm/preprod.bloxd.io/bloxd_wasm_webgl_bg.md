# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `0vgmun.d6cc5321` · analyzed 2026-12-04T02:08:49+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.c6155cbc26b924f12076.wasm
> 5,853,866 bytes (5.6 MB) · sha256 `8984e01d8a3fa8f8…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `a43d1332fd86cb75.11384` → `53311248a050dd53.11384` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,077 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,270,283 (4.1 MB) |
| Total local variables | 32,836 |
| Instructions (scanable bodies) | 1,999,393 |
| Data segments / bytes | 4,439 / 1,530,682 |
| Element segments / entries | 1 / 771 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `53311248a050dd53.11384` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,609 | 188 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,139 | 3077 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,549 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,275,934 | 3077 |
| 11 | data | 1,566,512 | 4439 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Adun.uq25` | memory | `[128..14648]` |
| 0 | `Adun.Cl6B` | func | `(i32) -> (f64)` |
| 1 | `Adun.OrZR` | func | `() -> (i32)` |
| 2 | `Adun.qeaJ` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Adun.wtjw` | func | `(i32) -> ()` |
| 4 | `Adun.uM9j` | func | `(i32 i32) -> (i32)` |
| 5 | `Adun.tXlE` | func | `(i32) -> (i32)` |
| 6 | `Adun.GGBB` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `Adun.OyOn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Adun.gnrt` | func | `(i32) -> (i32)` |
| 9 | `Adun.zEn2` | func | `(i32 i32) -> ()` |
| 10 | `Adun.Z4Eh` | func | `(i32 i32) -> ()` |
| 11 | `Adun.ja4f` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `Adun.Ezg2` | func | `(i32 i32) -> (i32)` |
| 13 | `Adun.TXkV` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `Adun.p0rr` | func | `(i32) -> (i32)` |
| 15 | `Adun.EDgD` | func | `(i32 i32) -> (i32)` |
| 16 | `Adun.XKgP` | func | `(i32 i32) -> (i32)` |
| 17 | `Adun.LEXK` | func | `(i32 i32) -> ()` |
| 18 | `Adun.vKKh` | func | `(i32) -> (i32)` |
| 19 | `Adun.bcJA` | func | `(i32) -> (i32)` |
| 20 | `Adun.K7vf` | func | `(i32) -> (i32)` |
| 21 | `Adun.ZU6r` | func | `(i32) -> ()` |
| 22 | `Adun.O3ey` | func | `(i32 i32) -> ()` |
| 23 | `Adun.esmS` | func | `(i32 i32) -> ()` |
| 24 | `Adun.mm9l` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `Adun.uHq8` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `Adun.nuoj` | func | `(i32 i32) -> (i32)` |
| 27 | `Adun.iu1d` | func | `(i32 i32) -> ()` |
| 28 | `Adun.AwWR` | func | `(i32 i32) -> (i32)` |
| 29 | `Adun.WECh` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `Adun.m5KM` | func | `(i32) -> (i32)` |
| 31 | `Adun.qVbt` | func | `() -> (f64)` |
| 32 | `Adun.c6Lq` | func | `(i32 i32) -> ()` |
| 33 | `Adun.O9Hn` | func | `(i32) -> ()` |
| 34 | `Adun.H39W` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `Adun.CCwJ` | func | `(i32) -> (i32)` |
| 36 | `Adun.Me4o` | func | `(i32) -> (i32)` |
| 37 | `Adun.sEEn` | func | `(i32) -> (i32)` |
| 38 | `Adun.CqJA` | func | `(i32 i32) -> (i32)` |
| 39 | `Adun.TihD` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `Adun.JDp3` | func | `(i32) -> (i32)` |
| 41 | `Adun.Tuiv` | func | `(i32 i32) -> ()` |
| 42 | `Adun.CXre` | func | `(i32 i32) -> (i32)` |
| 43 | `Adun.refI` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `Adun.wISJ` | func | `(i32) -> (i32)` |
| 45 | `Adun.EipV` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `Adun.xFzQ` | func | `(i32) -> (i32)` |
| 47 | `Adun.Pnmy` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `Adun.jpx2` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `Adun.OSzk` | func | `(i32 i32 i32) -> ()` |
| 50 | `Adun.PjJi` | func | `(i32 i32 i32) -> ()` |
| 51 | `Adun.Wf8T` | func | `(i32 i32 i32) -> ()` |
| 52 | `Adun.eCEe` | func | `(i32 i32 i32 i32) -> ()` |
| 53 | `Adun.y7LM` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `Adun.f1Re` | func | `(i32 i32) -> ()` |
| 55 | `Adun.jpbf` | func | `(i32 i32) -> ()` |
| 56 | `Adun.c8WK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `Adun.Wilr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `Adun.oTOp` | func | `(i32 f32 f32) -> ()` |
| 59 | `Adun.uspK` | func | `(i32 f32 f32) -> ()` |
| 60 | `Adun.sPEo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `Adun.Qall` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `Adun.IeG0` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `Adun.O46G` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `Adun.lnmS` | func | `(i32 i32 i32) -> ()` |
| 65 | `Adun.YbiW` | func | `(i32 i32 i32) -> ()` |
| 66 | `Adun.EHjI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `Adun.Q29A` | func | `(i32 i32 i32) -> ()` |
| 68 | `Adun.GzDg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `Adun.z5zI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `Adun.dXzI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `Adun.dMZi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `Adun.zEGH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `Adun.DbNd` | func | `(i32) -> (i32)` |
| 74 | `Adun.tKbZ` | func | `(i32) -> ()` |
| 75 | `Adun.zjF5` | func | `(i32) -> ()` |
| 76 | `Adun.Qtuy` | func | `(i32) -> ()` |
| 77 | `Adun.q5nG` | func | `(i32) -> (i32)` |
| 78 | `Adun.YdtD` | func | `(i32 i32) -> (i32)` |
| 79 | `Adun.RaSr` | func | `(i32 i32 i32) -> (i32)` |
| 80 | `Adun.hWBS` | func | `(i32 i32 i32) -> ()` |
| 81 | `Adun.LrZJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 82 | `Adun.B0Eg` | func | `() -> (f64)` |
| 83 | `Adun.Kg1o` | func | `() -> (f64)` |
| 84 | `Adun.jGQ4` | func | `(i32 i32) -> ()` |
| 85 | `Adun.VTIb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 86 | `Adun.r1Uh` | func | `(i32 i32 i32) -> (i32)` |
| 87 | `Adun.zxQD` | func | `(i32 i32 i32) -> ()` |
| 88 | `Adun.mjmH` | func | `(i32 i32 i32) -> ()` |
| 89 | `Adun.OJ6N` | func | `(i32 i32) -> ()` |
| 90 | `Adun.dhuZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `Adun.j7OC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `Adun.lNU1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `Adun.H2Cm` | func | `(i32 i32) -> ()` |
| 94 | `Adun.b6Ig` | func | `(i32 i32) -> ()` |
| 95 | `Adun.Eo1e` | func | `(i32) -> (i32)` |
| 96 | `Adun.GPzF` | func | `(i32 i32 i32) -> ()` |
| 97 | `Adun.NNSO` | func | `(i32 i32 i32) -> ()` |
| 98 | `Adun.P9Hh` | func | `(i32) -> (i32)` |
| 99 | `Adun.n8Vp` | func | `(i32) -> (i32)` |
| 100 | `Adun.H6gw` | func | `(i32 i32) -> ()` |
| 101 | `Adun.ScgI` | func | `(i32 i32) -> ()` |
| 102 | `Adun.ljZG` | func | `(i32 i32) -> ()` |
| 103 | `Adun.YUtN` | func | `(i32 i32) -> ()` |
| 104 | `Adun.i2bY` | func | `(i32 i32 i32) -> ()` |
| 105 | `Adun.LbyO` | func | `(i32 i32 i32) -> ()` |
| 106 | `Adun.iMxi` | func | `(i32 i32 f32) -> ()` |
| 107 | `Adun.Arwn` | func | `(i32 i32 f32) -> ()` |
| 108 | `Adun.SBCF` | func | `(i32 i32 i32) -> ()` |
| 109 | `Adun.jRdR` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `Adun.BjMP` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `Adun.QGHc` | func | `(i32 i32) -> ()` |
| 112 | `Adun.C9Kh` | func | `(i32 i32) -> ()` |
| 113 | `Adun.dFu6` | func | `(i32 i32) -> ()` |
| 114 | `Adun.CwO5` | func | `(i32 i32) -> ()` |
| 115 | `Adun.wBbj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `Adun.yiif` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `Adun.vaic` | func | `(i32 i32 i32) -> ()` |
| 118 | `Adun.endn` | func | `(i32 i32 i32) -> ()` |
| 119 | `Adun.KU4j` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `Adun.yyAJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 121 | `Adun.kPQY` | func | `(i32 i32) -> ()` |
| 122 | `Adun.YAVQ` | func | `(i32 i32) -> ()` |
| 123 | `Adun.YTPY` | func | `(i32 i32) -> (i32)` |
| 124 | `Adun.c8bV` | func | `(i32 i32) -> (i32)` |
| 125 | `Adun.FKNL` | func | `(i32 i32) -> ()` |
| 126 | `Adun.toX2` | func | `(i32 i32) -> ()` |
| 127 | `Adun.YpcN` | func | `(i32) -> (i32)` |
| 128 | `Adun.fqU6` | func | `(i32 i32) -> ()` |
| 129 | `Adun.xU8j` | func | `(i32 i32) -> ()` |
| 130 | `Adun.YB5C` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `Adun.GPNO` | func | `(i32 i32 i32) -> ()` |
| 132 | `Adun.DXoE` | func | `(i32 i32 i32) -> ()` |
| 133 | `Adun.JniF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 134 | `Adun.jrel` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `Adun.stZS` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `Adun.dOB9` | func | `(i32 i32 i32) -> ()` |
| 137 | `Adun.j2mW` | func | `(i32 i32 i32) -> ()` |
| 138 | `Adun.bp9Z` | func | `(i32) -> ()` |
| 139 | `Adun.Bs1C` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `Adun.sxA3` | func | `(i32 i32 i32) -> ()` |
| 141 | `Adun.DoKZ` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `Adun.aSDa` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `Adun.o9YO` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `Adun.TjgR` | func | `(i32 i32) -> ()` |
| 145 | `Adun.BLKo` | func | `(i32) -> (i32)` |
| 146 | `Adun.XqN1` | func | `(i32 i32) -> ()` |
| 147 | `Adun.TFMZ` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `Adun.c9KL` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `Adun.NA64` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `Adun.M6z3` | func | `(i32 i32) -> ()` |
| 151 | `Adun.uOSE` | func | `(i32 i32) -> ()` |
| 152 | `Adun.qHco` | func | `(i32 i32) -> ()` |
| 153 | `Adun.jjDE` | func | `(i32 i32) -> ()` |
| 154 | `Adun.SCEi` | func | `(i32) -> (i32)` |
| 155 | `Adun.gWyJ` | func | `(i32) -> (i32)` |
| 156 | `Adun.W0ER` | func | `(i32) -> (i32)` |
| 157 | `Adun.jQXP` | func | `(i32) -> (i32)` |
| 158 | `Adun.nciu` | func | `(i32) -> (i32)` |
| 159 | `Adun.jUtk` | func | `(i32) -> (i32)` |
| 160 | `Adun.r3nS` | func | `() -> (i32)` |
| 161 | `Adun.kIdE` | func | `() -> (i32)` |
| 162 | `Adun.pfLJ` | func | `() -> (i32)` |
| 163 | `Adun.os0W` | func | `() -> (i32)` |
| 164 | `Adun.BHWu` | func | `(i32 i32) -> (i32)` |
| 165 | `Adun.D4wn` | func | `(i32) -> ()` |
| 166 | `Adun.Xq8Q` | func | `(i32) -> (i32)` |
| 167 | `Adun.Enkh` | func | `(i32) -> (i32)` |
| 168 | `Adun.cdfF` | func | `(i32 i32) -> ()` |
| 169 | `Adun.U4UU` | func | `(i32) -> (i32)` |
| 170 | `Adun.SedZ` | func | `(i32 i32) -> ()` |
| 171 | `Adun.yJFG` | func | `(i32) -> (i32)` |
| 172 | `Adun.wJ0Y` | func | `(i32) -> (i32)` |
| 173 | `Adun.nqvy` | func | `(i32) -> ()` |
| 174 | `Adun.IIZV` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `Adun.L3hW` | func | `(i32) -> (i32)` |
| 176 | `Adun.Qolb` | func | `(i32) -> (i32)` |
| 177 | `Adun.Mdbz` | func | `(i32 i32) -> (i32)` |
| 178 | `Adun.lgm1` | func | `(i32) -> ()` |
| 179 | `Adun.qz8E` | func | `() -> (i32)` |
| 180 | `Adun.Gv3c` | func | `(i32 i32) -> (i32)` |
| 181 | `Adun.KN0p` | func | `(i32 i32) -> ()` |
| 182 | `Adun.AWcC` | func | `(i32 i32) -> ()` |
| 183 | `Adun.Cxza` | func | `(i32) -> (i32)` |
| 184 | `Adun.A0FY` | func | `(i32 i32) -> (i32)` |
| 185 | `Adun.XCqd` | func | `(i32) -> ()` |
| 186 | `Adun.EUos` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `Adun.nFjA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `Adun.G3bq` | func | `(i32 i32) -> ()` |
| 189 | `Adun.B1o3` | func | `(i32 i32) -> ()` |
| 190 | `Adun.WjtP` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `Adun.b4w6` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `Adun.jyfP` | func | `(i32 f32) -> ()` |
| 193 | `Adun.DpcX` | func | `(i32 f32) -> ()` |
| 194 | `Adun.T4ff` | func | `(i32 i32) -> ()` |
| 195 | `Adun.NpJk` | func | `(i32 i32) -> ()` |
| 196 | `Adun.EERn` | func | `(i32) -> (i32)` |
| 197 | `Adun.sLek` | func | `(i32) -> (i32)` |
| 198 | `Adun.pHAI` | func | `(i32) -> (i32)` |
| 199 | `Adun.nhq5` | func | `(i32) -> (i32)` |
| 200 | `Adun.D7dL` | func | `(i32 i32 i32) -> ()` |
| 201 | `Adun.Arqi` | func | `(i32 i32 i32) -> ()` |
| 202 | `Adun.CBl8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `Adun.Ty8c` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `Adun.y7Ue` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `Adun.WGA6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `Adun.GkiK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `Adun.RMUi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `Adun.lfrk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `Adun.NSTF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `Adun.fsIC` | func | `(i32) -> (i32)` |
| 211 | `Adun.uGPI` | func | `(i32) -> (i32)` |
| 212 | `Adun.rjdX` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `Adun.pAXv` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `Adun.vGYw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `Adun.clSa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `Adun.zvDK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `Adun.uKRW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `Adun.vMBq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `Adun.vRFO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `Adun.ffKr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `Adun.eBMn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `Adun.Pdx5` | func | `(i32 i32 i32) -> ()` |
| 223 | `Adun.ombN` | func | `(i32 i32 i32) -> ()` |
| 224 | `Adun.bibo` | func | `(i32 i32) -> ()` |
| 225 | `Adun.WoQ0` | func | `(i32 i32) -> ()` |
| 226 | `Adun.eMHZ` | func | `(i32 i32) -> ()` |
| 227 | `Adun.Btre` | func | `(i32 i32) -> ()` |
| 228 | `Adun.yxR2` | func | `(i32 i32) -> ()` |
| 229 | `Adun.J318` | func | `(i32 i32) -> ()` |
| 230 | `Adun.xoo6` | func | `(i32 f32 f32) -> ()` |
| 231 | `Adun.bNOH` | func | `(i32 f32 f32) -> ()` |
| 232 | `Adun.NuDK` | func | `(i32 i32) -> ()` |
| 233 | `Adun.rPW1` | func | `(i32 i32) -> ()` |
| 234 | `Adun.sGWj` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `Adun.UFL1` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `Adun.RoBg` | func | `(i32 i32 i32) -> ()` |
| 237 | `Adun.nyBt` | func | `(i32) -> (i32)` |
| 238 | `Adun.VY11` | func | `(i32) -> (i32)` |
| 239 | `Adun.vrQm` | func | `(i32 i32) -> ()` |
| 240 | `Adun.CvPr` | func | `(i32 i32) -> ()` |
| 241 | `Adun.nLJJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `Adun.lIbD` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `Adun.jAHi` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `Adun.aMsB` | func | `(i32 i32 i32) -> ()` |
| 245 | `Adun.EzHa` | func | `(i32 i32 i32) -> ()` |
| 246 | `Adun.SEyf` | func | `(i32 i32 i32) -> ()` |
| 247 | `Adun.xNzW` | func | `(i32 i32 i32) -> ()` |
| 248 | `Adun.dO4r` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `Adun.QXl4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `Adun.V0AW` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `Adun.bozl` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `Adun.zLt3` | func | `(i32) -> (i32)` |
| 253 | `Adun.EibA` | func | `(i32) -> (i32)` |
| 254 | `Adun.NCzy` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `Adun.JIvJ` | func | `(i32 i32) -> ()` |
| 256 | `Adun.QLPg` | func | `(i32 i32) -> ()` |
| 257 | `Adun.Xqtz` | func | `(i32 i32) -> (i32)` |
| 258 | `Adun.uX9z` | func | `(i32 i32) -> (i32)` |
| 259 | `Adun.juvc` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `Adun.p7CP` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `Adun.kcgC` | func | `(i32 i32) -> ()` |
| 262 | `Adun.XM6P` | func | `(i32 i32) -> ()` |
| 263 | `Adun.dWKh` | func | `(i32) -> (i32)` |
| 264 | `Adun.wjUc` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `Adun.fXjT` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `Adun.tjtT` | func | `(i32) -> ()` |
| 267 | `Adun.P82c` | func | `(i32 i32) -> ()` |
| 268 | `Adun.E4lq` | func | `(i32 i32) -> ()` |
| 269 | `Adun.mNpL` | func | `(i32 i32) -> ()` |
| 270 | `Adun.tyjM` | func | `(i32 i32) -> ()` |
| 271 | `Adun.sqOS` | func | `(i32 i32) -> ()` |
| 272 | `Adun.zkn8` | func | `(i32 i32) -> ()` |
| 273 | `Adun.PiKQ` | func | `(i32 i32) -> ()` |
| 274 | `Adun.UVER` | func | `(i32 i32) -> ()` |
| 275 | `Adun.IHhS` | func | `(i32) -> (i32)` |
| 276 | `Adun.rylP` | func | `(i32) -> (i32)` |
| 277 | `Adun.ho3M` | func | `(i32) -> (i32)` |
| 278 | `Adun.Gtx6` | func | `(i32) -> (i32)` |
| 279 | `Adun.BXhw` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `Adun.kOCL` | func | `(i32) -> ()` |
| 281 | `Adun.P2oW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `Adun.yvNu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `Adun.Pd8y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `Adun.rEFM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `Adun.Laf8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `Adun.Ym8e` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `Adun.B4oE` | func | `(i32) -> (i32)` |
| 288 | `Adun.TfMG` | func | `(i32) -> (i32)` |
| 289 | `Adun.by8m` | func | `(i32 i32) -> ()` |
| 290 | `Adun.IglF` | func | `(i32) -> ()` |
| 291 | `Adun.K3h2` | func | `(i32 i32) -> ()` |
| 292 | `Adun.LMZ9` | func | `(i32) -> (i32)` |
| 293 | `Adun.fXdQ` | func | `(i32 i32) -> (i32)` |
| 294 | `Adun.nksO` | func | `(i32 i32) -> (i32)` |
| 295 | `Adun.nd7i` | func | `(i32 i32) -> (i32)` |
| 296 | `Adun.uLxL` | func | `(f64) -> (i32)` |
| 297 | `Adun.Ueqk` | func | `(i32 i32) -> (i32)` |
| 298 | `Adun.Rucw` | func | `(i32 i32) -> (i32)` |
| 299 | `Adun.ffHS` | func | `(i32 i32) -> (i32)` |
| 300 | `Adun.pbhW` | func | `(i32 i32) -> (i32)` |
| 301 | `Adun.gurS` | func | `(i32 i32) -> (i32)` |
| 302 | `Adun.V5lg` | func | `(i32 i32) -> (i32)` |
| 303 | `Adun.jQOV` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Oycm` | func | 1269 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `xWs2` | func | 2951 | `(i32) -> (i32)` |
| `E2jx` | func | 2593 | `(i32) -> (i32)` |
| `FAmC` | func | 2226 | `(i32) -> (i32)` |
| `E6wk` | func | 3288 | `(i32 i32 i32) -> ()` |
| `g20Q` | func | 1777 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `fgQv` | func | 2919 | `(i32) -> (i32)` |
| `LhNo` | func | 2939 | `(i32) -> (i32)` |
| `LnVn` | func | 1909 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `AzDn` | func | 3261 | `() -> (i32)` |
| `WCqM` | func | 2512 | `(i32 i32 i32 i32) -> (i32)` |
| `RwJW` | func | 737 | `(f64) -> (f64)` |
| `AByi` | func | 714 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `U1xc` | func | 3190 | `(i32) -> (i32 i32)` |
| `jL5N` | func | 3296 | `() -> ()` |
| `Hxol` | func | 2047 | `(i32) -> (i32)` |
| `dmsw` | func | 3174 | `(i32 i32) -> (i32 i32)` |
| `VOsK` | func | 3302 | `(i32) -> ()` |
| `j7Mk` | func | 2455 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `XfMn` | func | 2649 | `(i32) -> (i32)` |
| `iDmg` | func | 1956 | `(i32 i32) -> ()` |
| `SKs2` | func | 2614 | `(i32) -> (i32)` |
| `jX34` | func | 2111 | `(i32 f64) -> (i32)` |
| `tqK8` | func | 739 | `(i32) -> (i32)` |
| `lm2K` | func | 662 | `(i32 i32) -> (i32)` |
| `QAaz` | func | 2451 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)` |
| `VkXL` | func | 1981 | `(i32) -> ()` |
| `bxBy` | func | 3202 | `() -> (i32 i32)` |
| `PeoF` | func | 3186 | `(i32) -> (i32 i32)` |
| `FuKW` | func | 3139 | `(i32 i32 i32 i32) -> (i32)` |
| `TlJs` | func | 3188 | `(i32) -> (i32 i32)` |
| `SvsY` | func | 2607 | `(i32) -> (i32)` |
| `AVxY` | func | 958 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BJZU` | func | 2628 | `(i32 i32) -> ()` |
| `Wj1T` | func | 1737 | `(i32) -> ()` |
| `g4a9` | func | 2927 | `(i32) -> (i32)` |
| `xusP` | func | 1825 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `od58` | func | 2695 | `(i32) -> ()` |
| `yPZb` | func | 3189 | `(i32) -> (i32 i32)` |
| `if5E` | func | 3203 | `() -> (i32 i32)` |
| `ZQCT` | func | 927 | `(i32 i32) -> (i32)` |
| `iAzX` | func | 3175 | `(i32 i32) -> (i32 i32)` |
| `tAQ0` | func | 1948 | `(i32 i32 f64 f64 f64) -> ()` |
| `rq6O` | func | 1534 | `(i32 i32 i32 i32) -> ()` |
| `xNnC` | func | 2028 | `(i32) -> (i32)` |
| `Ap3g` | func | 2294 | `(i32 i32) -> (i32)` |
| `BMv3` | func | 1589 | `(i32 f64) -> (f64)` |
| `y6Rl` | func | 2962 | `(i32) -> ()` |
| `Du3K` | func | 1448 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `CEXL` | func | 3167 | `(i32 i32 i32) -> (i32 i32)` |
| `j0Ib` | func | 3132 | `(i32 i32) -> (i32)` |
| `RFAR` | func | 2377 | `(i32 i32) -> ()` |
| `S5UN` | func | 2681 | `(i32 i32) -> ()` |
| `xkki` | func | 3173 | `(i32 i32) -> (i32 i32)` |
| `HmYO` | func | 1586 | `(i32 i32) -> (i32)` |
| `qPld` | func | 2615 | `(i32) -> (i32)` |
| `wGC7` | func | 2128 | `(i32 f64 f64 f64) -> (i32)` |
| `xu0W` | func | 2612 | `(i32) -> (i32)` |
| `rZxE` | func | 3369 | `() -> (i32)` |
| `QY4J` | func | 888 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `rq97` | func | 926 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `bI8J` | global | 2 | `` |
| `lgjA` | func | 2173 | `(i32 i32) -> (i32)` |
| `LXd2` | func | 595 | `(i32 i32 i32) -> (i32)` |
| `f9SD` | func | 1894 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `b45I` | func | 2250 | `(i32 f64) -> (i32)` |
| `wkYO` | func | 1552 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EfXz` | func | 2984 | `(i32) -> (i32)` |
| `jFPT` | func | 3233 | `(i32 i32 i32) -> ()` |
| `GWNR` | func | 2463 | `(i32 i32) -> (i32)` |
| `QRUD` | func | 1381 | `(i32) -> ()` |
| `Daol` | global | 1 | `` |
| `vSJM` | func | 1820 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BA9N` | func | 1587 | `(i32 i32) -> (i32)` |
| `Bqz9` | func | 2263 | `(i32 i32) -> (i32)` |
| `Wmam` | func | 1662 | `(i32 i32) -> ()` |
| `xbsv` | func | 451 | `(i32 f64 i32) -> (i32)` |
| `UnOh` | func | 2626 | `(i32) -> (i32)` |
| `xI9w` | func | 1384 | `(i32 i32) -> (i32)` |
| `P1d4` | func | 947 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `QEY4` | func | 1360 | `(i32 i32) -> (i32)` |
| `MZL1` | func | 3344 | `(i32) -> (i32)` |
| `AotO` | func | 3370 | `() -> (i32)` |
| `QbVC` | func | 1340 | `(i32) -> (i32)` |
| `Lbkf` | func | 3189 | `(i32) -> (i32 i32)` |
| `WGxn` | func | 1322 | `(i32 i32 i32) -> (i32)` |
| `CU3P` | func | 3201 | `() -> (i32 i32)` |
| `DIn7` | func | 1455 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tcty` | func | 1600 | `(i32 i32 i32) -> (i32)` |
| `ncTA` | func | 3177 | `(i32 i32) -> (i32 i32)` |
| `Bhyl` | func | 1347 | `(i32) -> (i32)` |
| `rlLD` | func | 1574 | `(i32 i32) -> (i32)` |
| `zOqF` | func | 3176 | `(i32 i32) -> (i32 i32)` |
| `u4HL` | func | 1649 | `(i32 i32) -> (i32)` |
| `e692` | func | 2592 | `(i32 i32) -> ()` |
| `v7F3` | func | 775 | `(i32 i32 i32 i32) -> (i32)` |
| `wiHw` | func | 623 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Kf1L` | func | 3172 | `(i32 i32) -> (i32 i32)` |
| `rOqO` | func | 3178 | `(i32 i32) -> (i32 i32)` |
| `Uyml` | func | 2542 | `(i32) -> (i32)` |
| `Urxf` | func | 2732 | `(i32 i32) -> ()` |
| `j5b4` | func | 1666 | `(i32 f64 f64 f64) -> (i32)` |
| `rdHV` | func | 2435 | `(i32 i32 i32 i32) -> ()` |
| `WFu4` | func | 2638 | `(i32) -> (i32)` |
| `ttDT` | func | 3345 | `(i32) -> ()` |
| `rTrU` | func | 1155 | `(i32 i32) -> (i32)` |
| `kFgz` | func | 3112 | `() -> ()` |
| `M6Ya` | func | 2812 | `(i32 i32) -> ()` |
| `lYfE` | func | 1904 | `() -> (i32)` |
| `pgeT` | func | 2647 | `(i32) -> (i32)` |
| `fc3h` | func | 2048 | `(i32 i32 i32 i32) -> ()` |
| `t8BW` | func | 3234 | `(i32 i32) -> ()` |
| `Ikgy` | func | 2696 | `() -> (i32)` |
| `ckND` | func | 2611 | `(i32) -> (i32)` |
| `JyrJ` | func | 1475 | `(i32 i32) -> (i32)` |
| `QapQ` | func | 2801 | `(i32 i32) -> ()` |
| `jHgq` | func | 3340 | `() -> (f64)` |
| `pyod` | func | 2562 | `(i32) -> (i32)` |
| `Ohqf` | func | 3166 | `(i32 i32 i32) -> (i32 i32)` |
| `NAoB` | func | 703 | `(i32 i32) -> (i32)` |
| `WfeG` | func | 1974 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Ozyn` | func | 2464 | `(i32 i32) -> (i32)` |
| `qGbe` | func | 1220 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OkpM` | func | 3225 | `(i32 i32 i32 i32) -> ()` |
| `apiT` | func | 1156 | `(i32 i32) -> ()` |
| `Cd5m` | func | 1562 | `(i32 i32) -> (i32)` |
| `n4IN` | func | 2613 | `(i32) -> (i32)` |
| `mHQG` | func | 2640 | `(i32 i32) -> (i32)` |
| `HBrz` | func | 1926 | `(i32 i32 i32 i32) -> (i32)` |
| `yFm7` | func | 2648 | `(i32) -> (i32)` |
| `EOtQ` | func | 1275 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Oiqa` | func | 2146 | `(i32 i32) -> ()` |
| `o5lC` | func | 2733 | `() -> (i32)` |
| `R67c` | func | 2462 | `(i32 i32) -> (i32)` |
| `OhtW` | func | 2610 | `(i32) -> (i32)` |
| `jT2Z` | func | 2712 | `(i32) -> ()` |
| `MLNa` | func | 2629 | `(i32) -> (i32)` |
| `It0U` | func | 1270 | `(i32 i32 i32 i32) -> (i32)` |
| `SueB` | func | 1301 | `(i32 i32) -> (i32)` |
| `mGLr` | func | 1509 | `() -> (i32)` |
| `QUUr` | func | 1838 | `(i32 i32) -> (i32)` |
| `ub4g` | func | 3295 | `(i32) -> ()` |
| `zLHN` | func | 2378 | `(i32 f64) -> (i32)` |
| `V9aW` | func | 2609 | `(i32) -> (i32)` |
| `GWKp` | func | 2624 | `(i32) -> ()` |
| `paCD` | func | 1398 | `(i32 i32 i32) -> (i32)` |
| `EBSg` | func | 2623 | `(i32 i32) -> ()` |
| `nJNP` | func | 1449 | `(i32 f64 f64) -> (i32)` |
| `w3SU` | func | 2639 | `(i32 i32) -> (i32)` |
| `N7Pq` | func | 2627 | `(i32) -> (i32)` |
| `tUky` | func | 1513 | `(i32) -> (i32)` |
| `Fz0v` | func | 798 | `(i32 i32 i32) -> (i32)` |
| `te7r` | func | 2500 | `(i32 i32) -> (i32)` |
| `Dqvt` | func | 1504 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `BQEj` | func | 2319 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QAY0` | func | 1704 | `(i32 i32 i32 i32) -> (i32)` |
| `kQPl` | func | 1621 | `(i32 i32 i32 i32) -> (i32)` |
| `gpBt` | func | 2086 | `(i32 i32) -> ()` |
| `XcC8` | func | 1323 | `(i32 i32 i32) -> ()` |
| `GVFN` | func | 2608 | `(i32) -> (i32)` |
| `qqbx` | func | 2606 | `(i32) -> (f64)` |
| `nkeM` | func | 3187 | `(i32) -> (i32 i32)` |
| `dWK3` | func | 1556 | `(i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `RKcq` | func | 748 | `(i32 i32) -> (i32)` |
| `zIS2` | func | 2408 | `(i32 i32) -> ()` |
| `Wj4d` | func | 3146 | `(i32 i32) -> ()` |
| `M8Ik` | func | 1967 | `(i32 i32) -> (i32)` |
| `y2Uc` | func | 2461 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 772 · max 772
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2751336, `i32` = i32.const 2751988

## Functions

- 3,077 bodies · 4,270,283 code bytes · avg 1.4 KB
- instruction scan: 3,077 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 116 |
| <= 128 bytes | 266 |
| <= 256 bytes | 403 |
| <= 512 bytes | 726 |
| <= 1024 bytes | 610 |
| <= 2048 bytes | 435 |
| <= 4096 bytes | 189 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,586 | 88,861 | local.get×26185, i32.const×9896, i32.load×5647, local.set×4874, local.tee×4580 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 109,292 | 52,854 | local.get×14838, i32.const×6268, i32.add×3112, local.set×2997, i32.load×2952 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,984 | 25,930 | local.get×7613, i32.const×3363, local.set×1421, i32.add×1326, i32.load×1283 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 9 | `(i32) -> ()` | 15 | 19,131 | 9,114 | local.get×2269, i32.load×1179, local.tee×958, i32.const×888, end×647 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 66 | 19,410 | 8,807 | local.get×2497, i32.const×1158, i32.load×532, i32.add×412, local.tee×405 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 21 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32) -> (i32)` | 153 | 24,878 | 11,420 | local.get×3361, i32.const×1183, local.set×627, i32.load×601, br_if×556 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 209 | `(i32 i32) -> ()` | 10 | 32,795 | 15,826 | local.get×5599, i32.load×1534, i32.const×1199, end×998, i32.add×898 |
| 232 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 751 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1663 | `(i32 i32) -> (i32)` | 180 | 54,699 | 19,834 | local.get×6575, i32.const×2602, i64.store×1912, i64.const×1067, i64.load×1060 |
| 2093 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2743 | `(i32 i32) -> ()` | 401 | 143,258 | 64,493 | local.get×18498, i32.const×8066, local.set×3848, i32.load×3148, end×2806 |
| 3026 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3044 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatD2D2ArrayCubeD3Some..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 570,346 |
| `i32.const` | 239,160 |
| `local.tee` | 103,633 |
| `local.set` | 100,572 |
| `i32.load` | 99,626 |
| `i32.add` | 91,804 |
| `end` | 84,288 |
| `br_if` | 68,540 |
| `i32.store` | 49,588 |
| `block` | 39,560 |
| `i64.store` | 34,445 |
| `i64.const` | 33,996 |
| `if` | 32,391 |
| `call` | 31,581 |
| `i64.load` | 25,673 |
| `i32.sub` | 25,566 |
| `br` | 24,811 |
| `i32.eqz` | 20,949 |
| `i32.and` | 17,621 |
| `i32.shl` | 17,110 |
| `select` | 16,973 |
| `i32.ne` | 16,899 |
| `i32.load8_u` | 16,671 |
| `i32.eq` | 15,066 |
| `i32.store8` | 13,576 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,077/3,077 (degraded: 0)
