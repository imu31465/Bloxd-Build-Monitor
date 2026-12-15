# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `f5x29.8b65fa83` · analyzed 2026-12-16T01:15:35+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.0048c16f1d60ab89a3b5.wasm
> 5,283,443 bytes (5.0 MB) · sha256 `45b7c654747c6d4b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,250,949 → 5,283,443 bytes (+32,494)
- defined functions 3,101 → 3,116
- code bytes 4,325,056 → 4,353,022
- data bytes 874,754 → 878,666
- name-section module id `ccf9ac3fce697629.11229` → `523ebc7451d20f80.11279`
- export signatures: +1 × `(i32) -> ()`; +2 × `() -> (i32)`
- export identifiers rotated by the obfuscator: 1/176 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                skin_1_0skin_1_1skin_1_2skin`
- removed embedded strings: `                                                            `

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,116 / 286 |
| Exports / imports | 176 / 287 |
| Code bytes (function bodies) | 4,353,022 (4.2 MB) |
| Total local variables | 33,266 |
| Instructions (scanable bodies) | 2,039,529 |
| Data segments / bytes | 4,293 / 878,666 |
| Element segments / entries | 1 / 780 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `523ebc7451d20f80.11279` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,608 | 187 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,177 | 3116 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,409 | 176 |
| 9 | element | 1,567 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,358,758 | 3116 |
| 11 | data | 913,370 | 4293 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `w6UW.O3DH` | memory | `[128..14648]` |
| 0 | `w6UW.BOr7` | func | `(i32) -> (f64)` |
| 1 | `w6UW.Pc3b` | func | `(i32) -> (i32)` |
| 2 | `w6UW.zULy` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `w6UW.Vob5` | func | `(i32) -> (i32)` |
| 4 | `w6UW.Bvsd` | func | `(i32) -> ()` |
| 5 | `w6UW.W0QY` | func | `(i32 i32) -> ()` |
| 6 | `w6UW.EyT7` | func | `(i32 i32) -> ()` |
| 7 | `w6UW.kYE5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `w6UW.VVMT` | func | `(i32 i32) -> (i32)` |
| 9 | `w6UW.Xn3G` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `w6UW.nS0D` | func | `(i32 i32) -> (i32)` |
| 11 | `w6UW.q5Bs` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `w6UW.xXiH` | func | `(i32) -> (i32)` |
| 13 | `w6UW.MXll` | func | `(i32 i32) -> (i32)` |
| 14 | `w6UW.kAlv` | func | `(i32 i32) -> (i32)` |
| 15 | `w6UW.qrgv` | func | `(i32 i32) -> ()` |
| 16 | `w6UW.tpui` | func | `(i32) -> (i32)` |
| 17 | `w6UW.zQ9N` | func | `(i32) -> (i32)` |
| 18 | `w6UW.dhtu` | func | `(i32) -> (i32)` |
| 19 | `w6UW.iNZw` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `w6UW.zohY` | func | `(i32) -> ()` |
| 21 | `w6UW.lIU4` | func | `(i32 i32) -> ()` |
| 22 | `w6UW.JuXy` | func | `(i32 i32) -> ()` |
| 23 | `w6UW.uQv9` | func | `(i32 i32) -> (i32)` |
| 24 | `w6UW.r4Yp` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `w6UW.uU5x` | func | `(i32) -> (i32)` |
| 26 | `w6UW.xOSu` | func | `() -> (f64)` |
| 27 | `w6UW.lLC7` | func | `(i32 i32) -> ()` |
| 28 | `w6UW.OFeC` | func | `(i32) -> (i32)` |
| 29 | `w6UW.rPh3` | func | `(i32) -> (i32)` |
| 30 | `w6UW.Bj76` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `w6UW.jm7f` | func | `(i32) -> (i32)` |
| 32 | `w6UW.v0F7` | func | `(i32) -> (i32)` |
| 33 | `w6UW.N6On` | func | `(i32) -> (i32)` |
| 34 | `w6UW.glE0` | func | `(i32 i32) -> (i32)` |
| 35 | `w6UW.NUFh` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `w6UW.kpNX` | func | `(i32) -> (i32)` |
| 37 | `w6UW.qvWZ` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `w6UW.w1jE` | func | `(i32) -> (i32)` |
| 39 | `w6UW.y5Ds` | func | `(i32 i32) -> ()` |
| 40 | `w6UW.b0RD` | func | `(i32 i32) -> (i32)` |
| 41 | `w6UW.lTs8` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `w6UW.jLE2` | func | `(i32) -> (i32)` |
| 43 | `w6UW.q2g5` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `w6UW.ljLu` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `w6UW.Hex8` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `w6UW.BFgU` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `w6UW.S97L` | func | `() -> (i32)` |
| 48 | `w6UW.N5uC` | func | `(i32) -> ()` |
| 49 | `w6UW.KyKu` | func | `(i32 i32 i32) -> ()` |
| 50 | `w6UW.tKwW` | func | `(i32 i32) -> ()` |
| 51 | `w6UW.QUxi` | func | `(i32 i32) -> ()` |
| 52 | `w6UW.BFSa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `w6UW.wdyn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `w6UW.HKep` | func | `(i32 f32 f32) -> ()` |
| 55 | `w6UW.hhvA` | func | `(i32 f32 f32) -> ()` |
| 56 | `w6UW.i3Dl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `w6UW.Pzn5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `w6UW.VwST` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `w6UW.EfNm` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `w6UW.mzce` | func | `(i32 i32 i32) -> ()` |
| 61 | `w6UW.Wqix` | func | `(i32 i32 i32) -> ()` |
| 62 | `w6UW.GFKD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `w6UW.hh9C` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `w6UW.fBxe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `w6UW.eNFf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `w6UW.vSzi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `w6UW.gjZV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `w6UW.R22V` | func | `(i32) -> (i32)` |
| 69 | `w6UW.Rmpc` | func | `(i32) -> ()` |
| 70 | `w6UW.qvZa` | func | `(i32) -> (i32)` |
| 71 | `w6UW.x7dv` | func | `(i32 i32) -> (i32)` |
| 72 | `w6UW.MYkB` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `w6UW.GU07` | func | `(i32 i32 i32) -> ()` |
| 74 | `w6UW.vwSR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `w6UW.Xsn1` | func | `() -> (f64)` |
| 76 | `w6UW.vugV` | func | `() -> (f64)` |
| 77 | `w6UW.jglI` | func | `(i32 i32) -> ()` |
| 78 | `w6UW.yhKl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `w6UW.RJfk` | func | `(i32 i32 i32) -> ()` |
| 80 | `w6UW.Hglv` | func | `(i32 i32 i32) -> ()` |
| 81 | `w6UW.NMfE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `w6UW.CVeK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `w6UW.GoHr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `w6UW.k6dz` | func | `(i32 i32) -> ()` |
| 85 | `w6UW.MbL7` | func | `(i32 i32) -> ()` |
| 86 | `w6UW.kid3` | func | `(i32 i32 i32) -> ()` |
| 87 | `w6UW.lfrj` | func | `(i32 i32 i32) -> ()` |
| 88 | `w6UW.XsiQ` | func | `(i32) -> (i32)` |
| 89 | `w6UW.vkvA` | func | `(i32 i32) -> ()` |
| 90 | `w6UW.DjU2` | func | `(i32 i32) -> ()` |
| 91 | `w6UW.GKDp` | func | `(i32 i32 i32) -> ()` |
| 92 | `w6UW.fgg3` | func | `(i32 i32 i32) -> ()` |
| 93 | `w6UW.CZDQ` | func | `(i32) -> (i32)` |
| 94 | `w6UW.KATy` | func | `(i32) -> (i32)` |
| 95 | `w6UW.yroX` | func | `(i32 i32) -> (i32)` |
| 96 | `w6UW.kWWS` | func | `(i32 i32) -> (i32)` |
| 97 | `w6UW.FqVi` | func | `(i32 i32) -> ()` |
| 98 | `w6UW.VsQv` | func | `(i32 i32) -> ()` |
| 99 | `w6UW.mxJT` | func | `(i32 i32 i32) -> ()` |
| 100 | `w6UW.Hsoz` | func | `(i32 i32 i32) -> ()` |
| 101 | `w6UW.gReM` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `w6UW.ZXRr` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `w6UW.dVf0` | func | `(i32 i32 f32) -> ()` |
| 104 | `w6UW.q62l` | func | `(i32 i32 f32) -> ()` |
| 105 | `w6UW.fVa6` | func | `(i32 i32 i32) -> ()` |
| 106 | `w6UW.M0HB` | func | `(i32 i32 i32) -> ()` |
| 107 | `w6UW.wAmf` | func | `(i32 i32 i32) -> ()` |
| 108 | `w6UW.TwzW` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `w6UW.aYWY` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `w6UW.hvvW` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `w6UW.nADE` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `w6UW.OMNR` | func | `(i32 i32) -> ()` |
| 113 | `w6UW.b1vG` | func | `(i32 i32) -> ()` |
| 114 | `w6UW.e2BB` | func | `(i32 i32) -> ()` |
| 115 | `w6UW.gDVV` | func | `(i32 i32) -> ()` |
| 116 | `w6UW.NUHf` | func | `(i32) -> (i32)` |
| 117 | `w6UW.jtzy` | func | `(i32) -> (i32)` |
| 118 | `w6UW.QwYg` | func | `(i32) -> (i32)` |
| 119 | `w6UW.aPzg` | func | `(i32) -> (i32)` |
| 120 | `w6UW.gUKh` | func | `(i32 i32) -> ()` |
| 121 | `w6UW.l1l1` | func | `(i32 i32) -> ()` |
| 122 | `w6UW.njYj` | func | `(i32 i32) -> ()` |
| 123 | `w6UW.OW9u` | func | `(i32 i32) -> ()` |
| 124 | `w6UW.o8r3` | func | `(i32 i32) -> (i32)` |
| 125 | `w6UW.k1Kk` | func | `(i32 i32) -> (i32)` |
| 126 | `w6UW.Y9hA` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `w6UW.yDgL` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `w6UW.xN83` | func | `(i32) -> (i32)` |
| 129 | `w6UW.HLoD` | func | `(i32) -> (i32)` |
| 130 | `w6UW.rBQj` | func | `(i32 i32) -> ()` |
| 131 | `w6UW.bFR6` | func | `(i32 i32) -> ()` |
| 132 | `w6UW.KBXI` | func | `(i32) -> (i32)` |
| 133 | `w6UW.UgRh` | func | `(i32) -> (i32)` |
| 134 | `w6UW.W5BS` | func | `(i32) -> (i32)` |
| 135 | `w6UW.elXC` | func | `(i32 i32) -> ()` |
| 136 | `w6UW.tHxZ` | func | `(i32 i32) -> ()` |
| 137 | `w6UW.f9Go` | func | `(i32 i32 i32) -> ()` |
| 138 | `w6UW.eF09` | func | `(i32 i32 i32) -> ()` |
| 139 | `w6UW.ubOh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `w6UW.mOR4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `w6UW.w1gb` | func | `(i32 i32) -> ()` |
| 142 | `w6UW.TnLf` | func | `(i32 i32 i32) -> ()` |
| 143 | `w6UW.tEyY` | func | `(i32 i32 i32) -> ()` |
| 144 | `w6UW.G4hA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `w6UW.oud4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `w6UW.J9nR` | func | `(i32 i32 i32) -> ()` |
| 147 | `w6UW.uAMD` | func | `(i32 i32 i32) -> ()` |
| 148 | `w6UW.caxw` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `w6UW.KSoB` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `w6UW.uwBy` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `w6UW.YIQO` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `w6UW.JOKy` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `w6UW.zLQV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `w6UW.Uobv` | func | `(i32) -> (i32)` |
| 155 | `w6UW.Knoa` | func | `(i32) -> (i32)` |
| 156 | `w6UW.MvYe` | func | `(i32) -> (i32)` |
| 157 | `w6UW.kxVr` | func | `(i32) -> (i32)` |
| 158 | `w6UW.F7s3` | func | `() -> (i32)` |
| 159 | `w6UW.LbQX` | func | `() -> (i32)` |
| 160 | `w6UW.wBsg` | func | `() -> (i32)` |
| 161 | `w6UW.rC1i` | func | `() -> (i32)` |
| 162 | `w6UW.ggR6` | func | `(i32 i32) -> (i32)` |
| 163 | `w6UW.qMIC` | func | `(i32) -> ()` |
| 164 | `w6UW.wGs3` | func | `(i32 i32) -> (i32)` |
| 165 | `w6UW.RN7W` | func | `(i32) -> (i32)` |
| 166 | `w6UW.fmsY` | func | `(i32) -> (i32)` |
| 167 | `w6UW.qM5A` | func | `(i32 i32) -> ()` |
| 168 | `w6UW.pSYb` | func | `(i32) -> (i32)` |
| 169 | `w6UW.hgPX` | func | `(i32 i32) -> ()` |
| 170 | `w6UW.lrw8` | func | `(i32) -> (i32)` |
| 171 | `w6UW.Hpvz` | func | `(i32) -> (i32)` |
| 172 | `w6UW.qiBs` | func | `(i32) -> ()` |
| 173 | `w6UW.oKTL` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `w6UW.RJU4` | func | `(i32) -> (i32)` |
| 175 | `w6UW.OWL6` | func | `(i32) -> (i32)` |
| 176 | `w6UW.inKZ` | func | `(i32 i32) -> (i32)` |
| 177 | `w6UW.Jv7G` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `w6UW.qpa7` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `w6UW.tuzP` | func | `(i32) -> (i32)` |
| 180 | `w6UW.ieuk` | func | `(i32) -> (i32)` |
| 181 | `w6UW.vY7H` | func | `(i32) -> (i32)` |
| 182 | `w6UW.PZ4W` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `w6UW.UJVJ` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `w6UW.ywY8` | func | `(i32 i32) -> ()` |
| 185 | `w6UW.uKRm` | func | `(i32 i32 i32) -> ()` |
| 186 | `w6UW.kXX5` | func | `(i32 i32) -> ()` |
| 187 | `w6UW.yMTk` | func | `(i32 i32 i32) -> ()` |
| 188 | `w6UW.B3I1` | func | `(i32) -> ()` |
| 189 | `w6UW.bS01` | func | `(i32 i32) -> ()` |
| 190 | `w6UW.z7jO` | func | `(i32 i32) -> ()` |
| 191 | `w6UW.IDE8` | func | `(i32 i32) -> ()` |
| 192 | `w6UW.QGWh` | func | `(i32 i32) -> ()` |
| 193 | `w6UW.WKMu` | func | `(i32) -> (i32)` |
| 194 | `w6UW.Da5c` | func | `(i32 i32) -> (i32)` |
| 195 | `w6UW.uJxS` | func | `(i32) -> ()` |
| 196 | `w6UW.fRkn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `w6UW.mkwq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `w6UW.axtQ` | func | `(i32 i32) -> ()` |
| 199 | `w6UW.dOeb` | func | `(i32 i32) -> ()` |
| 200 | `w6UW.I5Ug` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `w6UW.MNLx` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `w6UW.Dl78` | func | `(i32 f32) -> ()` |
| 203 | `w6UW.bLln` | func | `(i32 f32) -> ()` |
| 204 | `w6UW.TdLP` | func | `(i32 i32) -> ()` |
| 205 | `w6UW.nECB` | func | `(i32 i32) -> ()` |
| 206 | `w6UW.tYRg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `w6UW.MHQc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `w6UW.Juhi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `w6UW.ndKa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `w6UW.gc7r` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `w6UW.uugm` | func | `(i32) -> (i32)` |
| 212 | `w6UW.yByw` | func | `(i32) -> (i32)` |
| 213 | `w6UW.E7qM` | func | `(i32 i32 i32) -> ()` |
| 214 | `w6UW.pB8h` | func | `(i32 i32 i32) -> ()` |
| 215 | `w6UW.MYJi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `w6UW.umlZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `w6UW.iAgY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `w6UW.AshB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `w6UW.cs2Q` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `w6UW.UFfO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `w6UW.HjQ6` | func | `(i32 i32) -> ()` |
| 222 | `w6UW.WegR` | func | `(i32 i32) -> ()` |
| 223 | `w6UW.xwRN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `w6UW.zakX` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `w6UW.edRO` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `w6UW.hFhv` | func | `(i32 i32) -> ()` |
| 227 | `w6UW.tdzr` | func | `(i32 i32) -> ()` |
| 228 | `w6UW.SkLB` | func | `(i32 i32 i32) -> (i32)` |
| 229 | `w6UW.hI7u` | func | `(i32) -> (i32)` |
| 230 | `w6UW.X6De` | func | `(i32) -> (i32)` |
| 231 | `w6UW.tKmm` | func | `(i32 i32) -> ()` |
| 232 | `w6UW.DdE4` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `w6UW.smja` | func | `(i32 i32) -> ()` |
| 234 | `w6UW.edIi` | func | `(i32 i32) -> ()` |
| 235 | `w6UW.R0Pf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `w6UW.bFcE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 237 | `w6UW.r1Pn` | func | `(i32 i32 i32) -> ()` |
| 238 | `w6UW.C8ZR` | func | `(i32 i32 i32) -> ()` |
| 239 | `w6UW.MbrX` | func | `(i32 i32) -> ()` |
| 240 | `w6UW.dP7Z` | func | `(i32 i32) -> ()` |
| 241 | `w6UW.CQCF` | func | `(i32 i32) -> ()` |
| 242 | `w6UW.TZc1` | func | `(i32 i32) -> ()` |
| 243 | `w6UW.A1CL` | func | `(i32 i32) -> ()` |
| 244 | `w6UW.BwoR` | func | `(i32 i32) -> ()` |
| 245 | `w6UW.mZPs` | func | `(i32 f32 f32) -> ()` |
| 246 | `w6UW.kdFW` | func | `(i32 f32 f32) -> ()` |
| 247 | `w6UW.bwLo` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `w6UW.DcqO` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `w6UW.fwgr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `w6UW.FFEj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `w6UW.XtmW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `w6UW.lMBL` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `w6UW.qXJw` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `w6UW.qUVO` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `w6UW.FukE` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `w6UW.Yz2j` | func | `(i32 i32) -> ()` |
| 257 | `w6UW.BVSy` | func | `(i32 i32) -> ()` |
| 258 | `w6UW.CilR` | func | `(i32 i32) -> ()` |
| 259 | `w6UW.pmKl` | func | `(i32 i32) -> ()` |
| 260 | `w6UW.kaPf` | func | `(i32 i32) -> ()` |
| 261 | `w6UW.mbGW` | func | `(i32 i32) -> ()` |
| 262 | `w6UW.Vt9S` | func | `(i32 i32) -> ()` |
| 263 | `w6UW.MLiV` | func | `(i32 i32) -> ()` |
| 264 | `w6UW.SzUt` | func | `(i32) -> (i32)` |
| 265 | `w6UW.lGtq` | func | `(i32) -> (i32)` |
| 266 | `w6UW.jvXr` | func | `(i32) -> (i32)` |
| 267 | `w6UW.U3SB` | func | `(i32) -> (i32)` |
| 268 | `w6UW.eme5` | func | `(i32) -> ()` |
| 269 | `w6UW.emIF` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `w6UW.M62B` | func | `(i32) -> ()` |
| 271 | `w6UW.l3Bp` | func | `(i32) -> (i32)` |
| 272 | `w6UW.GAng` | func | `(i32) -> (i32)` |
| 273 | `w6UW.xxG8` | func | `(i32 i32) -> ()` |
| 274 | `w6UW.taps` | func | `(i32) -> ()` |
| 275 | `w6UW.E8aL` | func | `(i32 i32) -> ()` |
| 276 | `w6UW.xDe9` | func | `(i32) -> (i32)` |
| 277 | `w6UW.QK9L` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `w6UW.BSp9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `w6UW.wqD9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `w6UW.R03D` | func | `(i32 i32) -> (i32)` |
| 281 | `w6UW.sKJ9` | func | `(i32 i32) -> (i32)` |
| 282 | `w6UW.ZGhc` | func | `(i32 i32) -> (i32)` |
| 283 | `w6UW.mkkV` | func | `(f64) -> (i32)` |
| 284 | `w6UW.RzpV` | func | `(i32 i32) -> (i32)` |
| 285 | `w6UW.qa5P` | func | `(i32 i32) -> (i32)` |

## Exports

176 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `gp69` | func | 2987 | `(i32) -> ()` |
| `I5Gl` | func | 2439 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `GiVE` | func | 1853 | `(i32 i32) -> (i32)` |
| `PX4z` | func | 2496 | `(i32 i32) -> (i32)` |
| `XOSG` | func | 1326 | `(i32 i32 i32) -> (i32)` |
| `K8w9` | func | 1633 | `(i32 i32 i32 i32) -> (i32)` |
| `SRNr` | func | 437 | `(i32 f64 i32) -> (i32)` |
| `iUH2` | func | 1753 | `(i32) -> ()` |
| `elec` | func | 3250 | `(i32 i32) -> ()` |
| `tmxE` | func | 3361 | `() -> (f64)` |
| `i6JC` | func | 2548 | `(i32) -> (f64)` |
| `mK4Q` | func | 1476 | `(i32 i32) -> (i32)` |
| `GFJ7` | func | 1273 | `(i32 i32 i32 i32) -> (i32)` |
| `nC2I` | global | 2 | `` |
| `ByjM` | func | 2640 | `(i32) -> (i32)` |
| `CU9f` | func | 1570 | `(i32 i32) -> (i32)` |
| `EswD` | func | 3311 | `(i32) -> ()` |
| `COCp` | func | 2588 | `(i32) -> (i32)` |
| `kxfN` | func | 1479 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `KwCU` | func | 3187 | `(i32 i32 i32) -> (i32 i32)` |
| `BYoX` | func | 2632 | `(i32) -> (f64)` |
| `VIzG` | func | 2840 | `(i32 i32) -> ()` |
| `tgxJ` | func | 2443 | `(i32 i32) -> ()` |
| `PJCe` | func | 1916 | `() -> (i32)` |
| `h5Tu` | func | 2966 | `(i32) -> (i32)` |
| `N5KR` | func | 2527 | `(i32 i32) -> (i32)` |
| `KJ6E` | func | 1923 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `ITAT` | func | 1362 | `(i32) -> ()` |
| `ModG` | func | 2172 | `(i32 i32) -> ()` |
| `yOWh` | func | 2718 | `(i32) -> ()` |
| `LrPY` | func | 1793 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ZFUp` | func | 2647 | `(i32 i32) -> ()` |
| `haNI` | func | 3203 | `(i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `DHTr` | func | 2292 | `(i32 i32) -> (i32)` |
| `SbLE` | func | 727 | `(i32) -> (i32)` |
| `a7xt` | func | 1833 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `o2GA` | func | 1986 | `(i32 i32) -> (i32)` |
| `lmil` | func | 3320 | `(i32) -> ()` |
| `Odfd` | func | 2491 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SuIM` | func | 2498 | `(i32 i32) -> (i32)` |
| `LAPn` | global | 1 | `` |
| `uWk0` | func | 1272 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `rkuJ` | func | 2323 | `(i32 i32) -> (i32)` |
| `Wvj7` | func | 1598 | `(i32 i32) -> (i32)` |
| `Vqit` | func | 1454 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `R4lX` | func | 3207 | `(i32) -> (i32 i32)` |
| `u8Yr` | func | 2649 | `(i32 i32 i32) -> (i32)` |
| `sysw` | func | 3322 | `(i32) -> ()` |
| `WrmI` | func | 2635 | `(i32) -> (i32)` |
| `H1SR` | func | 1993 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `vVGV` | func | 3249 | `(i32 i32 i32) -> ()` |
| `vuzr` | func | 2639 | `(i32) -> (i32)` |
| `QRA9` | func | 1666 | `(i32 i32) -> (i32)` |
| `FAO2` | func | 2648 | `(i32) -> ()` |
| `lkNm` | func | 1563 | `(i32 i32 i32 i32) -> (i32)` |
| `ESsm` | func | 1460 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `WE5G` | func | 2651 | `(i32) -> (i32)` |
| `JGki` | func | 3137 | `() -> ()` |
| `Dr9y` | func | 2280 | `(i32 f64) -> (i32)` |
| `d06k` | func | 3241 | `(i32 i32 i32 i32) -> ()` |
| `ez0a` | func | 1510 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Sie6` | func | 3217 | `() -> (i32 i32)` |
| `nJ9n` | func | 2633 | `(i32) -> (i32)` |
| `GUYN` | func | 3193 | `(i32 i32) -> (i32 i32)` |
| `VfsK` | func | 2541 | `(i32 i32 i32 i32) -> (i32)` |
| `hj5z` | func | 3199 | `(i32 i32) -> (i32 i32)` |
| `id0L` | func | 2495 | `(i32 i32) -> (i32)` |
| `pBSy` | func | 737 | `(i32 i32) -> (i32)` |
| `CN5A` | func | 3195 | `(i32 i32) -> (i32 i32)` |
| `cic0` | func | 1307 | `(i32 i32 i32) -> ()` |
| `ImTZ` | func | 2411 | `(i32 f64) -> (i32)` |
| `rQbC` | func | 1612 | `(i32 i32 i32) -> (i32)` |
| `K59e` | func | 923 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `If4y` | func | 3206 | `(i32) -> (i32 i32)` |
| `YoE0` | func | 2254 | `(i32) -> (i32)` |
| `lNjO` | func | 1999 | `(i32) -> ()` |
| `iwnt` | func | 3194 | `(i32 i32) -> (i32 i32)` |
| `opAA` | func | 2842 | `(i32 i32 i32) -> (i32)` |
| `WEbv` | func | 3367 | `(i32) -> ()` |
| `lbE5` | func | 1160 | `(i32 i32) -> (i32)` |
| `cYEY` | func | 2108 | `(i32 i32) -> ()` |
| `w4t4` | func | 3219 | `() -> (i32 i32)` |
| `t0QY` | func | 2637 | `(i32) -> (i32)` |
| `OtS7` | func | 2653 | `(i32) -> (i32)` |
| `As7A` | func | 3366 | `(i32) -> (i32)` |
| `cgkC` | func | 2737 | `(i32) -> ()` |
| `oSxP` | func | 1839 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YHzK` | func | 1518 | `(i32) -> (i32)` |
| `WMOb` | func | 1455 | `(i32 f64 f64) -> (i32)` |
| `bKF6` | func | 2410 | `(i32 i32) -> ()` |
| `lRBl` | func | 2946 | `(i32) -> (i32)` |
| `O3ik` | func | 1723 | `(i32 i32 i32 i32) -> (i32)` |
| `wAlw` | func | 2757 | `() -> (i32)` |
| `eYwW` | func | 2347 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DiRC` | func | 2828 | `(i32 i32) -> ()` |
| `c3sK` | func | 2173 | `(i32 i32) -> (i32)` |
| `nfqr` | func | 1653 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nMQM` | func | 924 | `(i32 i32) -> (i32)` |
| `rqGS` | func | 2650 | `(i32) -> (i32)` |
| `gben` | func | 963 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VYsq` | func | 2473 | `(i32 i32 i32 i32) -> ()` |
| `ciae` | func | 2663 | `(i32 i32) -> (i32)` |
| `RcbX` | func | 2619 | `(i32) -> (i32)` |
| `GQTK` | func | 786 | `(i32 i32 i32) -> (i32)` |
| `s2Ft` | func | 2618 | `(i32 i32) -> ()` |
| `fdrh` | func | 3198 | `(i32 i32) -> (i32 i32)` |
| `O42C` | func | 703 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JCBX` | func | 2756 | `(i32 i32) -> ()` |
| `aMiP` | func | 1367 | `(i32 i32) -> (i32)` |
| `azMW` | func | 1966 | `(i32 i32 f64 f64 f64) -> ()` |
| `qnzq` | func | 3304 | `(i32 i32 i32) -> ()` |
| `DBeq` | func | 1906 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YXoC` | func | 764 | `(i32 i32 i32 i32) -> (i32)` |
| `vYd0` | func | 1351 | `(i32) -> (i32)` |
| `xtk0` | func | 2674 | `(i32) -> (i32)` |
| `oEmO` | func | 940 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `NDSG` | func | 2152 | `(i32 f64 f64 f64) -> (i32)` |
| `ZfLo` | func | 3011 | `(i32) -> (i32)` |
| `jXYl` | func | 899 | `(i32 i32) -> (i32)` |
| `w1wy` | func | 3392 | `() -> (i32)` |
| `dDIc` | func | 2636 | `(i32) -> (i32)` |
| `fq1u` | func | 3276 | `() -> (i32)` |
| `VI4x` | func | 2634 | `(i32) -> (i32)` |
| `vshD` | func | 1557 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TBQ1` | func | 883 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `gFzz` | func | 2675 | `(i32 i32) -> ()` |
| `a0Nk` | func | 1682 | `(i32 f64 f64 f64) -> (i32)` |
| `ekGx` | func | 3206 | `(i32) -> (i32 i32)` |
| `zmiU` | func | 2673 | `(i32) -> (i32)` |
| `Pzmx` | func | 2652 | `(i32 i32) -> ()` |
| `R5ky` | func | 2570 | `(i32) -> (i32)` |
| `Hzdn` | func | 1343 | `(i32) -> (i32)` |
| `Gf9W` | func | 2976 | `(i32) -> (i32)` |
| `owjV` | func | 2696 | `() -> (i32)` |
| `FDVb` | func | 1585 | `(i32 i32) -> (i32)` |
| `BQ8A` | func | 3218 | `() -> (i32 i32)` |
| `ljOe` | func | 1161 | `(i32 i32) -> ()` |
| `ZZ5h` | func | 645 | `(i32 i32) -> (i32)` |
| `Rh0t` | func | 2068 | `(i32 i32 i32 i32) -> ()` |
| `HKK3` | func | 1678 | `(i32 i32) -> ()` |
| `qz4P` | func | 3157 | `(i32 i32) -> (i32)` |
| `wNhb` | func | 590 | `(i32 i32 i32) -> (i32)` |
| `pkHg` | func | 2049 | `(i32) -> (i32)` |
| `fUL2` | func | 2704 | `(i32 i32) -> ()` |
| `vE0D` | func | 3312 | `() -> ()` |
| `uFnM` | func | 1599 | `(i32 i32) -> (i32)` |
| `AfGA` | func | 2662 | `(i32) -> (i32)` |
| `t6z0` | func | 2136 | `(i32 f64) -> (i32)` |
| `Ajvq` | func | 3379 | `() -> (i32)` |
| `YIVt` | func | 1410 | `(i32 i32 i32) -> (i32)` |
| `rcM5` | func | 3163 | `(i32 i32 i32 i32) -> (i32)` |
| `UcFl` | func | 1514 | `() -> (i32)` |
| `XKj4` | func | 3377 | `() -> (i32)` |
| `XSWh` | func | 2638 | `(i32) -> (i32)` |
| `mEvR` | func | 1735 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Kc4T` | func | 3196 | `(i32 i32) -> (i32 i32)` |
| `VgBj` | func | 1539 | `(i32 i32 i32 i32) -> ()` |
| `VDpp` | func | 3205 | `(i32) -> (i32 i32)` |
| `bkYx` | func | 1394 | `(i32 i32) -> (i32)` |
| `W8Lw` | func | 2664 | `(i32 i32) -> (i32)` |
| `HVCF` | func | 690 | `(i32 i32) -> (i32)` |
| `Mvee` | func | 726 | `(f64) -> (f64)` |
| `e3BZ` | func | 3169 | `(i32 i32) -> ()` |
| `mXuL` | func | 3197 | `(i32 i32) -> (i32 i32)` |
| `ynkl` | func | 2952 | `(i32) -> (i32)` |
| `AwFg` | func | 3391 | `() -> (i32)` |
| `EDFy` | func | 2672 | `(i32) -> (i32)` |
| `MPKl` | func | 2067 | `(i32) -> (i32)` |
| `NZ0Y` | func | 1941 | `(i32 i32 i32 i32) -> (i32)` |
| `IIUb` | func | 2641 | `(i32) -> (i32)` |
| `zFtm` | func | 3188 | `(i32 i32 i32) -> (i32 i32)` |
| `sZPb` | func | 1973 | `(i32 i32) -> ()` |
| `PVpO` | func | 3204 | `(i32) -> (i32 i32)` |
| `Kxwy` | func | 2497 | `(i32 i32) -> (i32)` |
| `uupJ` | func | 1602 | `(i32 f64) -> (f64)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 781 · max 781
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2099624, `i32` = i32.const 2100260

## Functions

- 3,116 bodies · 4,353,022 code bytes · avg 1.4 KB
- instruction scan: 3,116 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 168 |
| <= 64 bytes | 107 |
| <= 128 bytes | 263 |
| <= 256 bytes | 395 |
| <= 512 bytes | 747 |
| <= 1024 bytes | 630 |
| <= 2048 bytes | 442 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,380 | 90,226 | local.get×26570, i32.const×9944, i32.load×5685, local.set×4939, local.tee×4660 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 110,531 | 53,524 | local.get×14984, i32.const×6382, i32.add×3165, local.set×3020, i32.load×2965 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 136 | 64,261 | 29,107 | local.get×8484, i32.const×3668, local.set×1601, i32.add×1425, i32.load×1350 |
| 3 | `(i32 i32) -> ()` | 104 | 35,194 | 16,112 | local.get×4502, i32.const×1528, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,705 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,456 | 9,665 | local.get×2409, i32.load×1251, local.tee×1014, i32.const×944, end×685 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,652 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 65 | 19,589 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 20 | `(i32 i32) -> ()` | 54 | 18,134 | 7,755 | local.get×2329, i32.const×762, local.tee×367, local.set×310, br_if×294 |
| 21 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 70 | 31,665 | 14,546 | local.get×3976, i32.const×1819, i32.load×792, local.set×788, i32.add×745 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 213 | `(i32 i32) -> ()` | 10 | 37,535 | 18,135 | local.get×6438, i32.load×1781, i32.const×1331, end×1153, i32.add×1025 |
| 232 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 766 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1700 | `(i32 i32) -> (i32)` | 178 | 56,212 | 20,259 | local.get×6751, i32.const×2620, i64.store×2008, i64.const×1115, i64.load×1108 |
| 2145 | `(i32 i32) -> ()` | 111 | 40,448 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2783 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3062 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3084 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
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
| `local.get` | 581,455 |
| `i32.const` | 243,969 |
| `local.tee` | 106,014 |
| `local.set` | 102,773 |
| `i32.load` | 100,309 |
| `i32.add` | 93,660 |
| `end` | 85,931 |
| `br_if` | 70,319 |
| `i32.store` | 49,602 |
| `block` | 40,364 |
| `i64.store` | 34,912 |
| `i64.const` | 34,753 |
| `if` | 32,896 |
| `call` | 31,833 |
| `i32.sub` | 25,965 |
| `i64.load` | 25,750 |
| `br` | 25,345 |
| `i32.eqz` | 21,399 |
| `i32.and` | 18,152 |
| `select` | 18,135 |
| `i32.shl` | 17,639 |
| `i32.ne` | 17,355 |
| `i32.load8_u` | 17,234 |
| `i32.eq` | 15,462 |
| `i32.store8` | 13,640 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,116/3,116 (degraded: 0)
