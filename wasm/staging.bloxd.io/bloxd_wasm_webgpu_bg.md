# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `qj933q.ae719458` · analyzed 2026-12-01T05:29:14+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.f12aba18e87d4b865ec8.wasm
> 5,391,444 bytes (5.1 MB) · sha256 `3db81f0d8fcd8737…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `ee48c9cdda36b37a.12644` → `3b484dadea041677.12644` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,102 / 394 |
| Exports / imports | 172 / 395 |
| Code bytes (function bodies) | 4,284,300 (4.1 MB) |
| Total local variables | 33,160 |
| Instructions (scanable bodies) | 2,006,764 |
| Data segments / bytes | 3,608 / 1,059,596 |
| Element segments / entries | 1 / 850 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3b484dadea041677.12644` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,586 | 184 |
| 2 | import | 4,746 | 395 |
| 3 | function | 3,160 | 3102 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,707 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,289,981 | 3102 |
| 11 | data | 1,088,783 | 3608 |
| 0 | custom:name | 30 | — |

## Types

184 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

395 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `s2YW.L7pv` | memory | `[128..14648]` |
| 0 | `s2YW.clyW` | func | `(i32) -> (i32)` |
| 1 | `s2YW.b8tB` | func | `(i32) -> (f64)` |
| 2 | `s2YW.aqAT` | func | `() -> (i32)` |
| 3 | `s2YW.FGut` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `s2YW.FHYM` | func | `(i32) -> ()` |
| 5 | `s2YW.w7FP` | func | `(i32 i32) -> (i32)` |
| 6 | `s2YW.qdQ3` | func | `(i32) -> (i32)` |
| 7 | `s2YW.QnZ5` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `s2YW.caon` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `s2YW.ZgfU` | func | `(i32) -> (i32)` |
| 10 | `s2YW.CLoB` | func | `(i32 i32) -> ()` |
| 11 | `s2YW.r3ci` | func | `(i32 i32) -> ()` |
| 12 | `s2YW.qr5d` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `s2YW.aPGT` | func | `(i32 i32) -> (i32)` |
| 14 | `s2YW.hUDb` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `s2YW.AdBn` | func | `(i32) -> (i32)` |
| 16 | `s2YW.tTic` | func | `(i32 i32) -> (i32)` |
| 17 | `s2YW.EOhM` | func | `(i32 i32) -> (i32)` |
| 18 | `s2YW.vFrw` | func | `(i32 i32) -> ()` |
| 19 | `s2YW.DD9k` | func | `(i32) -> (i32)` |
| 20 | `s2YW.W3Kr` | func | `(i32) -> (i32)` |
| 21 | `s2YW.d9M0` | func | `(i32 i32 i32) -> ()` |
| 22 | `s2YW.wTH2` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `s2YW.lUJN` | func | `(i32) -> (i32)` |
| 24 | `s2YW.Hvwh` | func | `(i32 i32) -> (i32)` |
| 25 | `s2YW.aih8` | func | `(i32 i32) -> ()` |
| 26 | `s2YW.Rt5v` | func | `(i32) -> (i32)` |
| 27 | `s2YW.mOpb` | func | `(i32) -> (i32)` |
| 28 | `s2YW.MmQi` | func | `(i32) -> (i32)` |
| 29 | `s2YW.rMRC` | func | `(i32) -> (i32)` |
| 30 | `s2YW.N19v` | func | `(i32) -> (i32)` |
| 31 | `s2YW.qtfp` | func | `(i32 i32 i32) -> ()` |
| 32 | `s2YW.IPgO` | func | `(i32 i32) -> (i32)` |
| 33 | `s2YW.C4rN` | func | `(i32) -> (i32)` |
| 34 | `s2YW.bc3L` | func | `(i32) -> ()` |
| 35 | `s2YW.vxsH` | func | `(i32) -> (i32)` |
| 36 | `s2YW.X6nT` | func | `(i32) -> (i32)` |
| 37 | `s2YW.P2cN` | func | `(i32) -> ()` |
| 38 | `s2YW.Jx5F` | func | `(i32 i32) -> (i32)` |
| 39 | `s2YW.e52u` | func | `(i32) -> ()` |
| 40 | `s2YW.ho2X` | func | `(i32 i32) -> ()` |
| 41 | `s2YW.Ru0S` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `s2YW.j0PO` | func | `(i32) -> ()` |
| 43 | `s2YW.C9EQ` | func | `(i32) -> ()` |
| 44 | `s2YW.tsGi` | func | `() -> (i32)` |
| 45 | `s2YW.yT2L` | func | `(i32 i32) -> (i32)` |
| 46 | `s2YW.NeWK` | func | `(i32 i32) -> (i32)` |
| 47 | `s2YW.GQoJ` | func | `(i32) -> (i32)` |
| 48 | `s2YW.v3NK` | func | `(i32) -> (i32)` |
| 49 | `s2YW.DSf8` | func | `(i32) -> (i32)` |
| 50 | `s2YW.lnEq` | func | `(i32) -> (i32)` |
| 51 | `s2YW.Nlad` | func | `(i32) -> ()` |
| 52 | `s2YW.o16i` | func | `(i32 i32) -> (i32)` |
| 53 | `s2YW.O53Q` | func | `(i32) -> (i32)` |
| 54 | `s2YW.jlqL` | func | `(i32 i32) -> ()` |
| 55 | `s2YW.hI1a` | func | `(i32 i32) -> (i32)` |
| 56 | `s2YW.yMpG` | func | `(i32 i32 i32 i32) -> ()` |
| 57 | `s2YW.Unfd` | func | `(i32 i32 i32) -> (i32)` |
| 58 | `s2YW.EgpB` | func | `(i32) -> (i32)` |
| 59 | `s2YW.pPMW` | func | `(i32 i32 i32) -> ()` |
| 60 | `s2YW.iXLn` | func | `(i32 i32) -> ()` |
| 61 | `s2YW.njjY` | func | `(i32) -> (i32)` |
| 62 | `s2YW.zX3R` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 63 | `s2YW.oNxP` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 64 | `s2YW.IBUh` | func | `(i32) -> ()` |
| 65 | `s2YW.kO6o` | func | `(i32 i32 i32) -> ()` |
| 66 | `s2YW.q6Om` | func | `(i32 i32) -> ()` |
| 67 | `s2YW.thsq` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 68 | `s2YW.PDp2` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 69 | `s2YW.FIJT` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 70 | `s2YW.g0Cj` | func | `(i32 i32 f64) -> ()` |
| 71 | `s2YW.sOKV` | func | `(i32) -> (i32)` |
| 72 | `s2YW.l7Qe` | func | `(i32 i32) -> ()` |
| 73 | `s2YW.kM87` | func | `(i32 i32 i32) -> ()` |
| 74 | `s2YW.nqyp` | func | `(i32 i32 i32 i32) -> ()` |
| 75 | `s2YW.SH1U` | func | `(i32) -> ()` |
| 76 | `s2YW.nGR3` | func | `(i32 i32 i32) -> ()` |
| 77 | `s2YW.i2BZ` | func | `(i32 i32) -> ()` |
| 78 | `s2YW.Xs0l` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `s2YW.RFgo` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 80 | `s2YW.mXsw` | func | `(i32 i32 i32) -> ()` |
| 81 | `s2YW.EA5p` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `s2YW.Sngh` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 83 | `s2YW.g3Zt` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 84 | `s2YW.aqlP` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 85 | `s2YW.e0Rg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `s2YW.VJBa` | func | `(i32 i32 i32) -> ()` |
| 87 | `s2YW.U0Oq` | func | `(i32 i32) -> (i32)` |
| 88 | `s2YW.qSyG` | func | `(i32) -> (i32)` |
| 89 | `s2YW.ik5m` | func | `(i32) -> (i32)` |
| 90 | `s2YW.gnVu` | func | `(i32) -> (i32)` |
| 91 | `s2YW.u9rP` | func | `(i32 i32) -> (i32)` |
| 92 | `s2YW.Px58` | func | `(i32) -> ()` |
| 93 | `s2YW.yEZB` | func | `(i32) -> (i32)` |
| 94 | `s2YW.RZEa` | func | `(i32 i32) -> (i32)` |
| 95 | `s2YW.OSIH` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `s2YW.diOY` | func | `(i32 i32 i32) -> ()` |
| 97 | `s2YW.kOxE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `s2YW.fYkS` | func | `() -> (f64)` |
| 99 | `s2YW.zgQL` | func | `() -> (f64)` |
| 100 | `s2YW.mx9a` | func | `(i32 i32) -> ()` |
| 101 | `s2YW.G9oz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `s2YW.He1j` | func | `(i32) -> (i32)` |
| 103 | `s2YW.kuFw` | func | `(i32) -> (i32)` |
| 104 | `s2YW.n5UU` | func | `(i32) -> (i32)` |
| 105 | `s2YW.vENE` | func | `() -> (i32)` |
| 106 | `s2YW.x6NX` | func | `() -> (i32)` |
| 107 | `s2YW.aoC6` | func | `() -> (i32)` |
| 108 | `s2YW.ivaT` | func | `() -> (i32)` |
| 109 | `s2YW.LVk1` | func | `(i32 i32) -> (i32)` |
| 110 | `s2YW.eWRW` | func | `(i32) -> ()` |
| 111 | `s2YW.t2hK` | func | `(i32) -> (i32)` |
| 112 | `s2YW.QiDy` | func | `() -> (f64)` |
| 113 | `s2YW.fmS4` | func | `(i32) -> (i32)` |
| 114 | `s2YW.u9fQ` | func | `(i32 i32) -> ()` |
| 115 | `s2YW.ex5h` | func | `(i32 i32) -> ()` |
| 116 | `s2YW.OyqL` | func | `(i32 i32) -> ()` |
| 117 | `s2YW.aP4E` | func | `(i32 f32) -> ()` |
| 118 | `s2YW.Lgb5` | func | `(i32 f32) -> ()` |
| 119 | `s2YW.FPQu` | func | `(i32 i32) -> ()` |
| 120 | `s2YW.h5RR` | func | `(i32 i32) -> ()` |
| 121 | `s2YW.uJXS` | func | `(i32 i32) -> ()` |
| 122 | `s2YW.jrZQ` | func | `(i32 i32) -> ()` |
| 123 | `s2YW.pWGv` | func | `(i32 i32 i32) -> ()` |
| 124 | `s2YW.uC23` | func | `(i32 i32) -> (i32)` |
| 125 | `s2YW.baLA` | func | `(i32 i32) -> ()` |
| 126 | `s2YW.yaZC` | func | `(i32 i32) -> ()` |
| 127 | `s2YW.w8CY` | func | `(i32 i32) -> ()` |
| 128 | `s2YW.d46C` | func | `(i32 i32) -> ()` |
| 129 | `s2YW.HQJt` | func | `(i32 f64) -> ()` |
| 130 | `s2YW.e20I` | func | `(i32 f64) -> ()` |
| 131 | `s2YW.krVE` | func | `(i32 i32) -> ()` |
| 132 | `s2YW.ltwd` | func | `(i32 i32 i32) -> ()` |
| 133 | `s2YW.SpLx` | func | `(i32 i32) -> ()` |
| 134 | `s2YW.rquh` | func | `(i32 i32) -> (i32)` |
| 135 | `s2YW.ja1r` | func | `(i32 i32 i32) -> ()` |
| 136 | `s2YW.J8Rz` | func | `(i32 i32 i32) -> ()` |
| 137 | `s2YW.pVgK` | func | `(i32 i32) -> (i32)` |
| 138 | `s2YW.ZU62` | func | `(i32 i32) -> (i32)` |
| 139 | `s2YW.D5gc` | func | `(i32 i32 i32) -> ()` |
| 140 | `s2YW.ufAT` | func | `(i32 i32 i32) -> ()` |
| 141 | `s2YW.V0j6` | func | `(i32 i32) -> (i32)` |
| 142 | `s2YW.FPTl` | func | `(i32 i32) -> ()` |
| 143 | `s2YW.e5Z7` | func | `(i32 i32) -> ()` |
| 144 | `s2YW.yUtA` | func | `(i32 i32) -> ()` |
| 145 | `s2YW.SMYa` | func | `(i32 i32) -> ()` |
| 146 | `s2YW.NOTJ` | func | `(i32 i32) -> ()` |
| 147 | `s2YW.uxiH` | func | `(i32 i32) -> ()` |
| 148 | `s2YW.lThf` | func | `(i32 i32) -> ()` |
| 149 | `s2YW.Kv75` | func | `(i32 f64) -> ()` |
| 150 | `s2YW.xxDM` | func | `(i32 i32) -> ()` |
| 151 | `s2YW.WcGy` | func | `(i32 i32) -> ()` |
| 152 | `s2YW.Ckvj` | func | `(i32 i32) -> ()` |
| 153 | `s2YW.tK9k` | func | `(i32 i32) -> ()` |
| 154 | `s2YW.ll2Q` | func | `(i32 i32) -> ()` |
| 155 | `s2YW.oH7A` | func | `(i32 i32) -> ()` |
| 156 | `s2YW.sZaN` | func | `(i32 i32) -> ()` |
| 157 | `s2YW.RJg8` | func | `(i32 i32) -> ()` |
| 158 | `s2YW.rCFt` | func | `(i32 i32) -> ()` |
| 159 | `s2YW.taQi` | func | `(i32 i32 i32) -> ()` |
| 160 | `s2YW.YiUp` | func | `(i32 i32 i32) -> ()` |
| 161 | `s2YW.Kd6i` | func | `(i32 i32) -> (i32)` |
| 162 | `s2YW.yKTN` | func | `(i32 i32) -> (i32)` |
| 163 | `s2YW.ls0W` | func | `(i32 i32) -> ()` |
| 164 | `s2YW.w3d2` | func | `(i32 i32) -> ()` |
| 165 | `s2YW.AtR1` | func | `(i32 f64) -> ()` |
| 166 | `s2YW.F1MX` | func | `(i32 i32) -> ()` |
| 167 | `s2YW.qo8B` | func | `(i32 i32) -> ()` |
| 168 | `s2YW.O3yr` | func | `(i32 i32) -> ()` |
| 169 | `s2YW.gYXN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 170 | `s2YW.Ypqq` | func | `(i32 f64) -> ()` |
| 171 | `s2YW.ymZE` | func | `(i32 f64) -> ()` |
| 172 | `s2YW.wsx0` | func | `(i32 f64) -> ()` |
| 173 | `s2YW.PuZk` | func | `(i32 f64) -> ()` |
| 174 | `s2YW.R8Fl` | func | `(i32 i32) -> ()` |
| 175 | `s2YW.s2LY` | func | `(i32 i32) -> ()` |
| 176 | `s2YW.ARBN` | func | `(i32 i32) -> ()` |
| 177 | `s2YW.lNTt` | func | `(i32 i32) -> ()` |
| 178 | `s2YW.TbKb` | func | `(i32 i32) -> ()` |
| 179 | `s2YW.OJY7` | func | `(i32 i32 i32) -> ()` |
| 180 | `s2YW.C10u` | func | `(i32 i32) -> ()` |
| 181 | `s2YW.VpnV` | func | `(i32 f32) -> ()` |
| 182 | `s2YW.aJF4` | func | `(i32 i32) -> ()` |
| 183 | `s2YW.oQAm` | func | `(i32 i32) -> ()` |
| 184 | `s2YW.Fhak` | func | `(i32 i32) -> ()` |
| 185 | `s2YW.STXr` | func | `(i32 i32) -> ()` |
| 186 | `s2YW.OK42` | func | `(i32 i32) -> ()` |
| 187 | `s2YW.BUFv` | func | `(i32 i32) -> ()` |
| 188 | `s2YW.NTC0` | func | `(i32 i32) -> ()` |
| 189 | `s2YW.pnGG` | func | `(i32 i32) -> ()` |
| 190 | `s2YW.wS5d` | func | `(i32 i32) -> ()` |
| 191 | `s2YW.bUBx` | func | `(i32 i32) -> ()` |
| 192 | `s2YW.jKfR` | func | `(i32 i32) -> ()` |
| 193 | `s2YW.OZLh` | func | `(i32 i32) -> ()` |
| 194 | `s2YW.K59z` | func | `(i32 i32) -> (i32)` |
| 195 | `s2YW.J0sm` | func | `(i32 i32 i32 i32) -> ()` |
| 196 | `s2YW.G0GY` | func | `(i32 i32) -> ()` |
| 197 | `s2YW.Ye1y` | func | `(i32 i32 i32) -> ()` |
| 198 | `s2YW.hgBR` | func | `(i32 i32) -> (i32)` |
| 199 | `s2YW.NImH` | func | `(i32) -> (i32)` |
| 200 | `s2YW.guxt` | func | `(i32 i32) -> ()` |
| 201 | `s2YW.yMbM` | func | `(i32 i32) -> ()` |
| 202 | `s2YW.YVW7` | func | `(i32 i32) -> ()` |
| 203 | `s2YW.udkr` | func | `(i32 i32) -> ()` |
| 204 | `s2YW.Kj0h` | func | `(i32 i32) -> ()` |
| 205 | `s2YW.BRuk` | func | `(i32 i32) -> ()` |
| 206 | `s2YW.cyBy` | func | `(i32 i32) -> ()` |
| 207 | `s2YW.wHkz` | func | `(i32 i32) -> ()` |
| 208 | `s2YW.GZQd` | func | `(i32) -> (i32)` |
| 209 | `s2YW.iHBe` | func | `(i32 i32 i32) -> ()` |
| 210 | `s2YW.V0Ho` | func | `(i32 i32) -> ()` |
| 211 | `s2YW.Icpr` | func | `(i32 i32 i32 i32) -> ()` |
| 212 | `s2YW.QcNm` | func | `(i32 i32) -> ()` |
| 213 | `s2YW.GRQ8` | func | `(i32) -> ()` |
| 214 | `s2YW.Hgss` | func | `(i32 i32) -> ()` |
| 215 | `s2YW.HOoW` | func | `(i32) -> (i32)` |
| 216 | `s2YW.WNWX` | func | `(i32 i32 i32) -> ()` |
| 217 | `s2YW.kWGo` | func | `(i32 i32) -> ()` |
| 218 | `s2YW.RvAy` | func | `(i32 i32) -> ()` |
| 219 | `s2YW.dBvm` | func | `(i32 i32) -> ()` |
| 220 | `s2YW.hN6j` | func | `(i32 i32) -> ()` |
| 221 | `s2YW.JDLF` | func | `(i32 i32) -> (i32)` |
| 222 | `s2YW.DjIy` | func | `(i32 i32) -> ()` |
| 223 | `s2YW.g9IA` | func | `(i32 i32) -> ()` |
| 224 | `s2YW.yv36` | func | `(i32 i32) -> ()` |
| 225 | `s2YW.K6s8` | func | `(i32 i32) -> ()` |
| 226 | `s2YW.tBSc` | func | `(i32 i32) -> ()` |
| 227 | `s2YW.lyrM` | func | `(i32 i32) -> ()` |
| 228 | `s2YW.D6Mq` | func | `(i32 i32) -> ()` |
| 229 | `s2YW.UOgV` | func | `(i32 i32 f64 f64) -> (i32)` |
| 230 | `s2YW.ncIW` | func | `(i32) -> (i32)` |
| 231 | `s2YW.nf74` | func | `(i32) -> ()` |
| 232 | `s2YW.Hsnk` | func | `(i32 f64) -> ()` |
| 233 | `s2YW.J13e` | func | `(i32 i32) -> ()` |
| 234 | `s2YW.C7h1` | func | `(i32 i32) -> ()` |
| 235 | `s2YW.QA1c` | func | `(i32 i32 i32) -> ()` |
| 236 | `s2YW.vRFf` | func | `(i32 i32) -> (i32)` |
| 237 | `s2YW.sHQS` | func | `(i32 i32) -> ()` |
| 238 | `s2YW.tNXN` | func | `(i32 i32) -> ()` |
| 239 | `s2YW.DUP8` | func | `(i32 i32) -> ()` |
| 240 | `s2YW.iFcA` | func | `(i32 i32 i32) -> ()` |
| 241 | `s2YW.lqAI` | func | `(i32 i32) -> ()` |
| 242 | `s2YW.pXCg` | func | `(i32 i32) -> ()` |
| 243 | `s2YW.M8VU` | func | `(i32 i32) -> ()` |
| 244 | `s2YW.OF5p` | func | `(i32 i32 i32) -> ()` |
| 245 | `s2YW.HNB6` | func | `(i32 i32) -> ()` |
| 246 | `s2YW.cGxz` | func | `(i32 i32) -> ()` |
| 247 | `s2YW.EMPE` | func | `(i32 i32 i32) -> ()` |
| 248 | `s2YW.UFxu` | func | `(i32 i32) -> (i32)` |
| 249 | `s2YW.g6SZ` | func | `(i32 i32) -> ()` |
| 250 | `s2YW.OuDE` | func | `(i32 i32 i32) -> ()` |
| 251 | `s2YW.nFRD` | func | `(i32 i32) -> ()` |
| 252 | `s2YW.NU6w` | func | `(i32 f64) -> ()` |
| 253 | `s2YW.js1l` | func | `(i32 i32) -> ()` |
| 254 | `s2YW.HJKc` | func | `(i32 f64) -> ()` |
| 255 | `s2YW.SBkB` | func | `(i32 i32 i32) -> ()` |
| 256 | `s2YW.bJkj` | func | `(i32 i32) -> ()` |
| 257 | `s2YW.IXGr` | func | `(i32 i32 i32) -> ()` |
| 258 | `s2YW.T9nY` | func | `(i32 i32) -> ()` |
| 259 | `s2YW.GM3I` | func | `(i32 i32) -> ()` |
| 260 | `s2YW.RjCd` | func | `(i32 i32) -> ()` |
| 261 | `s2YW.vMTT` | func | `(i32 i32 i32) -> ()` |
| 262 | `s2YW.Dih8` | func | `(i32 i32) -> ()` |
| 263 | `s2YW.QMHB` | func | `(i32 i32) -> ()` |
| 264 | `s2YW.wgwB` | func | `(i32 i32) -> ()` |
| 265 | `s2YW.iJbK` | func | `(i32 i32) -> ()` |
| 266 | `s2YW.OL0l` | func | `(i32 f32) -> ()` |
| 267 | `s2YW.ehat` | func | `(i32 f32) -> ()` |
| 268 | `s2YW.BqBh` | func | `(i32 i32) -> ()` |
| 269 | `s2YW.WmF6` | func | `(i32 i32) -> ()` |
| 270 | `s2YW.tGDV` | func | `(i32 i32) -> ()` |
| 271 | `s2YW.rvPy` | func | `(i32 i32) -> ()` |
| 272 | `s2YW.LChp` | func | `(i32 i32) -> ()` |
| 273 | `s2YW.HGnD` | func | `(i32 i32) -> ()` |
| 274 | `s2YW.uz7k` | func | `(i32 i32) -> ()` |
| 275 | `s2YW.gdtg` | func | `(i32 i32) -> ()` |
| 276 | `s2YW.oQfi` | func | `(i32 i32) -> ()` |
| 277 | `s2YW.mYfV` | func | `(i32 i32) -> ()` |
| 278 | `s2YW.ZHb4` | func | `(i32 i32) -> ()` |
| 279 | `s2YW.XN4c` | func | `(i32 i32) -> ()` |
| 280 | `s2YW.cnwZ` | func | `(i32 i32) -> ()` |
| 281 | `s2YW.Si2z` | func | `(i32 i32) -> ()` |
| 282 | `s2YW.jtrU` | func | `(i32 i32) -> ()` |
| 283 | `s2YW.Afdz` | func | `(i32 i32) -> ()` |
| 284 | `s2YW.eILF` | func | `(i32 i32) -> ()` |
| 285 | `s2YW.UFit` | func | `(i32 i32) -> ()` |
| 286 | `s2YW.dQhZ` | func | `(i32 i32 i32) -> ()` |
| 287 | `s2YW.gAsb` | func | `(i32 i32 i32) -> ()` |
| 288 | `s2YW.zdY1` | func | `(i32 i32) -> ()` |
| 289 | `s2YW.yoYc` | func | `(i32 i32) -> ()` |
| 290 | `s2YW.Qpxe` | func | `(i32 i32) -> ()` |
| 291 | `s2YW.OeBW` | func | `(i32 i32) -> ()` |
| 292 | `s2YW.MeRt` | func | `(i32 i32) -> ()` |
| 293 | `s2YW.YqMd` | func | `(i32 i32) -> ()` |
| 294 | `s2YW.mO2F` | func | `(i32 i32) -> ()` |
| 295 | `s2YW.sech` | func | `(i32 i32) -> ()` |
| 296 | `s2YW.lDCL` | func | `(i32 i32) -> ()` |
| 297 | `s2YW.NfbG` | func | `(i32 i32) -> ()` |
| 298 | `s2YW.Gmr3` | func | `(i32 i32) -> ()` |
| 299 | `s2YW.OhDZ` | func | `(i32 i32) -> (i32)` |
| 300 | `s2YW.iIDV` | func | `(i32 i32) -> ()` |
| 301 | `s2YW.sDeN` | func | `(i32 i32 i32) -> ()` |
| 302 | `s2YW.qB86` | func | `(i32 i32) -> ()` |
| 303 | `s2YW.CpB5` | func | `(i32 i32) -> ()` |
| 304 | `s2YW.p87P` | func | `(i32 i32) -> ()` |
| 305 | `s2YW.oXBp` | func | `(i32 i32 i32) -> ()` |
| 306 | `s2YW.ZudL` | func | `(i32 i32) -> (i32)` |
| 307 | `s2YW.bAQQ` | func | `(i32 i32 i32) -> ()` |
| 308 | `s2YW.G1LA` | func | `(i32 i32 i32) -> ()` |
| 309 | `s2YW.N8cs` | func | `(i32 i32) -> ()` |
| 310 | `s2YW.hS9n` | func | `(i32 i32) -> ()` |
| 311 | `s2YW.ViCZ` | func | `(i32 i32) -> ()` |
| 312 | `s2YW.eSuL` | func | `(i32 i32) -> ()` |
| 313 | `s2YW.LkR3` | func | `(i32 i32) -> (i32)` |
| 314 | `s2YW.xOtd` | func | `(i32) -> (i32)` |
| 315 | `s2YW.kNyT` | func | `(i32) -> (i32)` |
| 316 | `s2YW.Jot3` | func | `(i32) -> (i32)` |
| 317 | `s2YW.JPNy` | func | `(i32) -> (i32)` |
| 318 | `s2YW.zOMv` | func | `(i32) -> (i32)` |
| 319 | `s2YW.HgF9` | func | `(i32) -> (i32)` |
| 320 | `s2YW.klgr` | func | `(i32) -> (i32)` |
| 321 | `s2YW.d8af` | func | `(i32) -> (i32)` |
| 322 | `s2YW.GgXq` | func | `(i32) -> (i32)` |
| 323 | `s2YW.Gi1t` | func | `(i32) -> (i32)` |
| 324 | `s2YW.E2Vj` | func | `(i32) -> (i32)` |
| 325 | `s2YW.JvSS` | func | `(i32) -> (i32)` |
| 326 | `s2YW.RyOI` | func | `(i32) -> (i32)` |
| 327 | `s2YW.k1TA` | func | `(i32) -> (i32)` |
| 328 | `s2YW.WiEr` | func | `(i32) -> (f64)` |
| 329 | `s2YW.PAFW` | func | `(i32) -> (f64)` |
| 330 | `s2YW.TTTL` | func | `(i32) -> (i32)` |
| 331 | `s2YW.c6dR` | func | `(i32) -> (f64)` |
| 332 | `s2YW.fEZD` | func | `(i32) -> (i32)` |
| 333 | `s2YW.jUi0` | func | `(i32) -> (i32)` |
| 334 | `s2YW.HTNn` | func | `(i32) -> (i32)` |
| 335 | `s2YW.PfwH` | func | `(i32) -> (i32)` |
| 336 | `s2YW.KxcK` | func | `(i32) -> (i32)` |
| 337 | `s2YW.QOlu` | func | `(i32) -> (i32)` |
| 338 | `s2YW.c5tP` | func | `(i32) -> (i32)` |
| 339 | `s2YW.mcwL` | func | `(i32) -> (i32)` |
| 340 | `s2YW.Omd0` | func | `(i32) -> (i32)` |
| 341 | `s2YW.uDFZ` | func | `(i32) -> (i32)` |
| 342 | `s2YW.kyFR` | func | `(i32) -> (i32)` |
| 343 | `s2YW.EH1m` | func | `(i32) -> (i32)` |
| 344 | `s2YW.pOmf` | func | `(i32) -> (i32)` |
| 345 | `s2YW.V8WR` | func | `(i32 i32 i32) -> (i32)` |
| 346 | `s2YW.js2l` | func | `() -> (i32)` |
| 347 | `s2YW.HPlW` | func | `(i32 i32) -> ()` |
| 348 | `s2YW.sIKd` | func | `(i32 i32 i32) -> ()` |
| 349 | `s2YW.VE34` | func | `(i32 i32 i32) -> ()` |
| 350 | `s2YW.aXGC` | func | `(i32 i32) -> (i32)` |
| 351 | `s2YW.MAP3` | func | `(i32) -> (i32)` |
| 352 | `s2YW.O7yG` | func | `(i32 i32 i32) -> (i32)` |
| 353 | `s2YW.VK9k` | func | `(i32) -> ()` |
| 354 | `s2YW.mLhi` | func | `(i32) -> (i32)` |
| 355 | `s2YW.UbYt` | func | `(i32 i32) -> ()` |
| 356 | `s2YW.nfww` | func | `(i32) -> (i32)` |
| 357 | `s2YW.S4CW` | func | `(i32) -> (i32)` |
| 358 | `s2YW.FfFF` | func | `(i32) -> (i32)` |
| 359 | `s2YW.UpEX` | func | `(i32) -> (i32)` |
| 360 | `s2YW.M1ZX` | func | `(i32) -> (i32)` |
| 361 | `s2YW.jbgt` | func | `(i32 i32) -> ()` |
| 362 | `s2YW.tLXp` | func | `(i32 i32) -> ()` |
| 363 | `s2YW.rww2` | func | `(i32 i32) -> ()` |
| 364 | `s2YW.WRbL` | func | `(i32 i32) -> ()` |
| 365 | `s2YW.Zud8` | func | `(i32 i32) -> ()` |
| 366 | `s2YW.MLWj` | func | `(i32 i32) -> ()` |
| 367 | `s2YW.N6nu` | func | `(i32 i32) -> ()` |
| 368 | `s2YW.HzKh` | func | `(i32 i32 i32) -> ()` |
| 369 | `s2YW.FAkP` | func | `(i32 i32) -> ()` |
| 370 | `s2YW.cbi5` | func | `(i32 i32) -> (i32)` |
| 371 | `s2YW.lwbl` | func | `(i32) -> (i32)` |
| 372 | `s2YW.E5Id` | func | `(i32) -> (i32)` |
| 373 | `s2YW.AtLk` | func | `(i32 i32) -> ()` |
| 374 | `s2YW.KFBb` | func | `(i32) -> (i32)` |
| 375 | `s2YW.wdH6` | func | `(i32 f64 f64) -> (i32)` |
| 376 | `s2YW.OjCy` | func | `(i32 i32 i32) -> (i32)` |
| 377 | `s2YW.lkqV` | func | `(i32 i32) -> ()` |
| 378 | `s2YW.gSCz` | func | `(i32) -> (i32)` |
| 379 | `s2YW.nETB` | func | `(i32) -> (i32)` |
| 380 | `s2YW.jMDu` | func | `(i32) -> (i32)` |
| 381 | `s2YW.LNp7` | func | `(i32) -> (i32)` |
| 382 | `s2YW.ovKX` | func | `(i32) -> (i32)` |
| 383 | `s2YW.M1Te` | func | `(i32) -> (i32)` |
| 384 | `s2YW.iNfd` | func | `(i32 i32) -> ()` |
| 385 | `s2YW.LUR3` | func | `(i32 i32) -> (i32)` |
| 386 | `s2YW.BFSI` | func | `(i32 i32) -> (i32)` |
| 387 | `s2YW.uCdu` | func | `(i32 i32) -> (i32)` |
| 388 | `s2YW.Gb1w` | func | `(i32 i32) -> (i32)` |
| 389 | `s2YW.dhmn` | func | `(i32 i32) -> (i32)` |
| 390 | `s2YW.J0B8` | func | `(i32 i32) -> (i32)` |
| 391 | `s2YW.iQW8` | func | `(f64) -> (i32)` |
| 392 | `s2YW.iEso` | func | `(i32 i32) -> (i32)` |
| 393 | `s2YW.fEiM` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Cbxk` | func | 1597 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `dtdn` | func | 1542 | `(i32 f64 f64) -> (i32)` |
| `RX2j` | func | 2732 | `(i32) -> (i32)` |
| `o10B` | func | 3483 | `() -> (i32)` |
| `peDO` | func | 2719 | `(i32) -> ()` |
| `UBhx` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `lmne` | func | 1363 | `(i32 i32 i32 i32) -> (i32)` |
| `lQfx` | func | 2725 | `(i32 i32) -> ()` |
| `FZIJ` | func | 2494 | `(i32 i32) -> ()` |
| `vW6S` | func | 2705 | `(i32) -> (i32)` |
| `viU0` | func | 3276 | `(i32 i32) -> (i32 i32)` |
| `LQZV` | func | 1917 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eBqg` | func | 3340 | `(i32 i32 i32) -> ()` |
| `bIMC` | func | 3291 | `(i32) -> (i32 i32)` |
| `qblG` | func | 2589 | `(i32 i32) -> (i32)` |
| `Buww` | func | 2144 | `(i32) -> (i32)` |
| `gV0S` | func | 3024 | `(i32) -> (i32)` |
| `EaWP` | func | 2055 | `(i32 i32) -> ()` |
| `Dfge` | func | 2710 | `(i32) -> (i32)` |
| `Zlb3` | func | 3287 | `(i32) -> (i32 i32)` |
| `dVgW` | func | 2388 | `(i32 i32) -> (i32)` |
| `gxBv` | func | 538 | `(i32 f64 i32) -> (i32)` |
| `o6oF` | func | 1411 | `(i32 i32 i32) -> (i32)` |
| `LeWx` | func | 1319 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `peAk` | func | 806 | `(i32 i32) -> (i32)` |
| `zb1d` | func | 3458 | `(i32) -> ()` |
| `xvYV` | func | 3290 | `(i32) -> (i32 i32)` |
| `nlAv` | func | 1675 | `(i32 i32) -> (i32)` |
| `QIJ3` | func | 1629 | `(i32 i32 i32 i32) -> ()` |
| `TV2g` | func | 3478 | `(f64) -> (f64)` |
| `vd6Y` | func | 2080 | `(i32) -> ()` |
| `L5cm` | func | 1392 | `(i32 i32) -> (i32)` |
| `hYN9` | func | 3063 | `(i32) -> ()` |
| `tiif` | func | 2709 | `(i32) -> (i32)` |
| `DIax` | func | 2703 | `(i32) -> (i32)` |
| `Icpf` | func | 1705 | `(i32 i32 i32) -> (i32)` |
| `Qz4Z` | func | 2790 | `(i32) -> ()` |
| `qunb` | func | 1362 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `tf3h` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `PLEs` | func | 2213 | `(i32 f64) -> (i32)` |
| `xfmr` | func | 2826 | `(i32 i32) -> ()` |
| `ETkq` | func | 686 | `(i32 i32 i32) -> (i32)` |
| `eE6r` | func | 2348 | `(i32 i32) -> (i32)` |
| `DxZV` | func | 2549 | `(i32 i32) -> (i32)` |
| `xizV` | func | 1431 | `(i32) -> (i32)` |
| `KBTF` | func | 3015 | `(i32) -> (i32)` |
| `vpXl` | func | 1898 | `(i32) -> (i32)` |
| `Vw4n` | func | 2145 | `(i32 i32 i32 i32) -> ()` |
| `xcSg` | func | 3408 | `() -> ()` |
| `PcpZ` | func | 2247 | `(i32 i32) -> ()` |
| `hUsI` | func | 3306 | `() -> (i32 i32)` |
| `cai5` | func | 788 | `(i32 i32) -> (i32)` |
| `bG5Q` | func | 3289 | `(i32) -> (i32 i32)` |
| `UZKP` | func | 3482 | `() -> (i32)` |
| `rXHH` | func | 2550 | `(i32 i32) -> (i32)` |
| `qljb` | func | 864 | `(i32 i32 i32 i32) -> (i32)` |
| `S4cO` | func | 1874 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `CeBR` | func | 3274 | `(i32 i32) -> (i32 i32)` |
| `RIeZ` | func | 1655 | `(i32 i32 i32 i32) -> (i32)` |
| `d0NT` | func | 1808 | `(i32 i32 i32 i32) -> (i32)` |
| `Qksw` | func | 2708 | `(i32) -> (i32)` |
| `yYyd` | func | 1991 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `CqFp` | func | 2702 | `(i32) -> (i32)` |
| `rcer` | func | 1257 | `(i32 i32) -> (i32)` |
| `yRu7` | func | 883 | `(i32 i32 i32) -> (i32)` |
| `JVPU` | func | 2002 | `() -> (i32)` |
| `wGke` | func | 1450 | `(i32 i32) -> (i32)` |
| `eMJA` | func | 2411 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vskn` | func | 2632 | `(i32) -> (i32)` |
| `XU0p` | func | 1758 | `(i32 i32) -> (i32)` |
| `tKTb` | func | 2026 | `(i32 i32 i32 i32) -> (i32)` |
| `UG2D` | func | 2049 | `(i32 i32 f64 f64 f64) -> ()` |
| `mCNf` | func | 1045 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jf7T` | func | 1604 | `() -> (i32)` |
| `pm40` | func | 2726 | `(i32) -> (i32)` |
| `BIs2` | func | 730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iNGl` | func | 3052 | `(i32) -> (i32)` |
| `GwB8` | func | 3041 | `(i32) -> (i32)` |
| `WU2w` | func | 3243 | `(i32 i32 i32 i32) -> (i32)` |
| `x81L` | func | 973 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `T23t` | func | 2066 | `(i32 i32) -> (i32)` |
| `qx3q` | func | 2771 | `(i32 i32) -> ()` |
| `Osrc` | func | 1662 | `(i32 i32) -> (i32)` |
| `TNw9` | func | 1033 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `uspN` | func | 3406 | `(i32) -> ()` |
| `OvzL` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `Qqm4` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `LVMk` | func | 1691 | `(i32 i32) -> (i32)` |
| `UUmb` | func | 1490 | `(i32 i32 i32) -> (i32)` |
| `hxOC` | func | 1012 | `(i32 i32) -> (i32)` |
| `XchA` | func | 3338 | `(i32 i32 i32) -> (i32)` |
| `pCzX` | func | 2687 | `(i32) -> (i32)` |
| `qW0d` | func | 2827 | `() -> (i32)` |
| `SoFg` | func | 2552 | `(i32 i32) -> (i32)` |
| `nHvx` | func | 2743 | `(i32) -> (i32)` |
| `xxTS` | func | 2791 | `() -> (i32)` |
| `Hgz0` | func | 2338 | `(i32 f64) -> (i32)` |
| `yGSD` | func | 1569 | `(i32 i32) -> (i32)` |
| `VEKn` | func | 1692 | `(i32 i32) -> (i32)` |
| `ToUz` | func | 2718 | `(i32 i32) -> ()` |
| `GdMj` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `O7Pr` | func | 3087 | `(i32) -> (i32)` |
| `gIPk` | func | 1541 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `GLoK` | func | 3304 | `() -> (i32 i32)` |
| `TIUM` | func | 3216 | `() -> ()` |
| `D8q3` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `wxfW` | func | 2742 | `(i32) -> (i32)` |
| `EY52` | func | 2741 | `(i32) -> (i32)` |
| `m1i9` | func | 3292 | `(i32) -> (i32 i32)` |
| `n0BA` | func | 1258 | `(i32 i32) -> ()` |
| `ErcF` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `U0CZ` | func | 1694 | `(i32 f64) -> (f64)` |
| `rQ84` | func | 2724 | `(i32) -> (i32)` |
| `q9Z6` | func | 2575 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `rdIs` | func | 2706 | `(i32) -> (i32)` |
| `AHdK` | func | 2126 | `(i32) -> (i32)` |
| `TYZn` | func | 3453 | `() -> (f64)` |
| `FbA9` | func | 1474 | `(i32) -> ()` |
| `um6p` | func | 2733 | `(i32 i32) -> (i32)` |
| `P1BO` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `l3Bk` | func | 3305 | `() -> (i32 i32)` |
| `aoO1` | func | 1923 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lyz5` | func | 2704 | `(i32) -> (i32)` |
| `Y8Yl` | func | 2182 | `(i32 i32) -> ()` |
| `IPDx` | func | 2272 | `(i32 i32) -> (i32)` |
| `tueA` | func | 3266 | `(i32 i32 i32) -> (i32 i32)` |
| `yu02` | func | 1649 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mF3U` | func | 2466 | `(i32 f64) -> (i32)` |
| `Npx4` | func | 2603 | `(i32 i32 i32 i32) -> (i32)` |
| `CinM` | func | 2686 | `(i32 i32) -> ()` |
| `O8fc` | func | 3236 | `(i32 i32) -> (i32)` |
| `pcGU` | func | 1011 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `T9JO` | func | 1937 | `(i32 i32) -> (i32)` |
| `EFqJ` | func | 2551 | `(i32 i32) -> (i32)` |
| `sYyr` | func | 800 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aDbz` | func | 2009 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `k1if` | func | 3367 | `() -> (i32)` |
| `DTzS` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `vxZP` | func | 3249 | `(i32 i32) -> ()` |
| `BRua` | func | 2723 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `j5oJ` | func | 1725 | `(i32 i32 i32 i32) -> (i32)` |
| `zb91` | func | 2707 | `(i32) -> (i32)` |
| `ocu7` | func | 2465 | `(i32 i32) -> ()` |
| `vlXS` | func | 2806 | `(i32) -> ()` |
| `jDiQ` | func | 2734 | `(i32 i32) -> (i32)` |
| `gtTb` | func | 2654 | `(i32) -> (i32)` |
| `WPxZ` | func | 867 | `(i32) -> (i32)` |
| `GgZo` | func | 1773 | `(i32 f64 f64 f64) -> (i32)` |
| `Czef` | func | 1477 | `(i32 i32) -> (i32)` |
| `jpXA` | func | 2529 | `(i32 i32 i32 i32) -> ()` |
| `oXue` | func | 1439 | `(i32) -> (i32)` |
| `cqcp` | func | 1608 | `(i32) -> (i32)` |
| `IzII` | func | 3329 | `(i32 i32 i32 i32) -> ()` |
| `ylhg` | func | 1416 | `(i32 i32 i32) -> ()` |
| `ht3D` | func | 3493 | `(i32) -> ()` |
| `nA2q` | func | 1548 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oTOt` | func | 2701 | `(i32) -> (f64)` |
| `SUko` | func | 2896 | `(i32 i32) -> ()` |
| `hw2D` | func | 2073 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `qBUm` | func | 2229 | `(i32 f64 f64 f64) -> (i32)` |
| `j4ho` | func | 3457 | `(i32) -> (i32)` |
| `rQaG` | func | 3288 | `(i32) -> (i32 i32)` |
| `lzcA` | func | 3397 | `(i32 i32 i32) -> ()` |
| `d1k3` | func | 2910 | `(i32 i32) -> ()` |
| `stbt` | func | 1835 | `(i32) -> ()` |
| `E75d` | func | 1769 | `(i32 i32) -> ()` |
| `zFVF` | global | 2 | `` |
| `TquT` | func | 3275 | `(i32 i32) -> (i32 i32)` |
| `CLdu` | func | 1369 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Wxyq` | func | 832 | `(i32 i32) -> (i32)` |
| `b1P8` | global | 1 | `` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 851 · max 851
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2268920, `i32` = i32.const 2269492

## Functions

- 3,102 bodies · 4,284,300 code bytes · avg 1.3 KB
- instruction scan: 3,102 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 172 |
| <= 64 bytes | 113 |
| <= 128 bytes | 280 |
| <= 256 bytes | 406 |
| <= 512 bytes | 712 |
| <= 1024 bytes | 620 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 190 |
| <= 8192 bytes | 102 |
| <= 16384 bytes | 29 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 117,693 | 56,558 | local.get×16079, i32.const×6741, i32.add×3294, local.set×3241, i32.load×3008 |
| 1 | `(i32 i32 i32 i32) -> ()` | 206 | 194,694 | 88,432 | local.get×26046, i32.const×9841, i32.load×5607, local.set×4855, local.tee×4551 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 132 | 56,258 | 25,605 | local.get×7564, i32.const×3391, local.set×1401, i32.add×1293, i32.load×1168 |
| 3 | `(i32 i32) -> ()` | 105 | 36,577 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,745 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1045 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,834 | 19,823 | local.get×5158, i32.const×2316, local.tee×1177, i32.add×1064, local.set×999 |
| 6 | `(i32 i32 i32) -> ()` | 66 | 30,661 | 13,617 | local.get×3991, i32.const×1839, i32.load×847, i32.add×623, local.tee×591 |
| 7 | `(i32 i32) -> ()` | 92 | 25,549 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 9 | `(i32 i32 i32 i32 i32 i32) -> ()` | 170 | 23,746 | 11,210 | local.get×3269, i32.const×1369, local.set×657, br_if×494, i32.load×485 |
| 10 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 106 | 20,597 | 7,887 | local.get×2961, i32.const×902, i64.store×837, i32.store×633, i64.const×485 |
| 24 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 46 | `(i32 i32 i32 i32 i32) -> ()` | 82 | 27,582 | 12,950 | local.get×3686, i32.const×1878, i32.add×765, local.set×717, end×580 |
| 53 | `(i32 i32 i32 i32) -> (i32)` | 171 | 23,981 | 10,739 | local.get×3258, i32.const×1093, local.set×614, i32.load×540, br_if×485 |
| 71 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 110 | 27,569 | 13,050 | local.get×3796, i32.const×1688, i32.load×857, local.set×787, i32.add×673 |
| 214 | `(i32 i32) -> ()` | 10 | 31,958 | 15,423 | local.get×5451, i32.load×1490, i32.const×1178, end×971, i32.add×877 |
| 232 | `(i32) -> ()` | 19 | 22,512 | 10,554 | local.get×2642, i32.load×1431, i32.const×1155, local.tee×969, end×828 |
| 756 | `(i32 i32 i32 i32) -> ()` | 73 | 31,251 | 14,677 | local.get×4321, i32.const×1833, i32.load×1038, i32.add×858, local.set×828 |
| 1028 | `(i32 i32) -> (i32)` | 45 | 21,125 | 8,226 | local.get×2621, i32.const×928, i64.store×611, i32.load×403, local.set×382 |
| 1672 | `(i32 i32) -> (i32)` | 180 | 53,454 | 19,331 | local.get×6422, i32.const×2532, i64.store×1860, i64.const×1049, i64.load×1026 |
| 2092 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2757 | `(i32 i32) -> ()` | 401 | 142,573 | 64,254 | local.get×18439, i32.const×8018, local.set×3832, i32.load×3146, end×2806 |
| 3048 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 3068 | `(i32 i32) -> ()` | 146 | 34,377 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
ue:keydownkeyupmousedownmouseuptouchstarttouchendotherMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyA
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
R8UnormR8SnormR8UintR8SintR16UintR16SintR16UnormR16SnormR16FloatRg8UnormRg8SnormRg8UintRg8SintR32UintR32SintR32FloatRg16UintRg16SintRg16UnormRg16SnormRg16FloatRgba8UnormRgba8UnormSrgbRgba8SnormRgba8Ui
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 573,121 |
| `i32.const` | 241,665 |
| `local.tee` | 104,763 |
| `local.set` | 101,265 |
| `i32.load` | 98,263 |
| `i32.add` | 92,135 |
| `end` | 84,157 |
| `br_if` | 67,569 |
| `i32.store` | 49,141 |
| `block` | 39,310 |
| `i64.store` | 34,876 |
| `i64.const` | 33,862 |
| `if` | 32,382 |
| `call` | 31,880 |
| `i64.load` | 25,991 |
| `i32.sub` | 25,560 |
| `br` | 24,729 |
| `i32.eqz` | 20,170 |
| `i32.and` | 17,678 |
| `select` | 17,637 |
| `i32.shl` | 17,217 |
| `i32.ne` | 16,726 |
| `i32.load8_u` | 16,625 |
| `i32.eq` | 14,667 |
| `i32.store8` | 14,014 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,102/3,102 (degraded: 0)
