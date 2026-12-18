# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `wnn0nb.b9159c50` · analyzed 2026-12-19T01:24:50+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.2549ccc40be6037a9ff2.wasm
> 6,605,639 bytes (6.3 MB) · sha256 `8fe1c74ae90d84f7…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,594,386 → 6,605,639 bytes (+11,253)
- defined functions 3,273 → 3,278
- imported functions 304 → 306
- code bytes 4,547,746 → 4,557,972
- data bytes 1,971,467 → 1,972,468
- name-section module id `290eeb98afa466ce.11841` → `fc9a4d60d81634e1.11882`
- export signatures: +1 × `(i32 i32 i32 i32 i32) -> ()`; +1 × `(i32 i32 f64) -> ()`
- import signatures: +2 × `(i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/183 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtarg`
- removed embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtarge`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,278 / 306 |
| Exports / imports | 183 / 307 |
| Code bytes (function bodies) | 4,557,972 (4.3 MB) |
| Total local variables | 34,739 |
| Instructions (scanable bodies) | 2,134,517 |
| Data segments / bytes | 7,105 / 1,972,468 |
| Element segments / entries | 1 / 812 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `fc9a4d60d81634e1.11882` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,681 | 196 |
| 2 | import | 3,690 | 307 |
| 3 | function | 3,347 | 3278 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,465 | 183 |
| 9 | element | 1,631 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,564,003 | 3278 |
| 11 | data | 2,029,718 | 7105 |
| 0 | custom:name | 30 | — |

## Types

196 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

307 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `s1Pj.OBy7` | memory | `[128..14648]` |
| 0 | `s1Pj.dg92` | func | `(i32) -> (f64)` |
| 1 | `s1Pj.fytm` | func | `(i32) -> (i32)` |
| 2 | `s1Pj.jETC` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `s1Pj.yG9w` | func | `(i32) -> (i32)` |
| 4 | `s1Pj.i0HF` | func | `(i32) -> ()` |
| 5 | `s1Pj.uh9Q` | func | `(i32 i32) -> ()` |
| 6 | `s1Pj.NTUG` | func | `(i32 i32) -> ()` |
| 7 | `s1Pj.TeQq` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `s1Pj.JDKF` | func | `(i32 i32) -> (i32)` |
| 9 | `s1Pj.LDoq` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `s1Pj.B69l` | func | `(i32 i32) -> (i32)` |
| 11 | `s1Pj.c5Er` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `s1Pj.PDWL` | func | `(i32) -> (i32)` |
| 13 | `s1Pj.d8Fs` | func | `(i32 i32) -> (i32)` |
| 14 | `s1Pj.VU9V` | func | `(i32 i32) -> (i32)` |
| 15 | `s1Pj.hcxQ` | func | `(i32 i32) -> ()` |
| 16 | `s1Pj.bdjS` | func | `(i32) -> (i32)` |
| 17 | `s1Pj.VQk9` | func | `(i32) -> (i32)` |
| 18 | `s1Pj.UOGa` | func | `(i32) -> (i32)` |
| 19 | `s1Pj.zC0H` | func | `(i32) -> ()` |
| 20 | `s1Pj.mosV` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `s1Pj.dQS0` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `s1Pj.ou0g` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `s1Pj.rltL` | func | `(i32) -> ()` |
| 24 | `s1Pj.I904` | func | `(i32 i32) -> ()` |
| 25 | `s1Pj.tXYm` | func | `(i32 i32) -> ()` |
| 26 | `s1Pj.MG6O` | func | `(i32 i32) -> (i32)` |
| 27 | `s1Pj.qnGh` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `s1Pj.TBGQ` | func | `(i32) -> (i32)` |
| 29 | `s1Pj.L5O4` | func | `(i32 i32) -> ()` |
| 30 | `s1Pj.o16o` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `s1Pj.l0sA` | func | `(i32) -> (i32)` |
| 32 | `s1Pj.DNCQ` | func | `(i32) -> (i32)` |
| 33 | `s1Pj.seNU` | func | `(i32) -> (i32)` |
| 34 | `s1Pj.hEpD` | func | `() -> (f64)` |
| 35 | `s1Pj.Pdar` | func | `(i32 i32) -> (i32)` |
| 36 | `s1Pj.dxzu` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `s1Pj.RwXb` | func | `(i32) -> (i32)` |
| 38 | `s1Pj.KZjk` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `s1Pj.Nug5` | func | `(i32) -> (i32)` |
| 40 | `s1Pj.UntD` | func | `(i32 i32) -> ()` |
| 41 | `s1Pj.nL2P` | func | `(i32 i32) -> (i32)` |
| 42 | `s1Pj.uFkn` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `s1Pj.F7Rb` | func | `(i32) -> (i32)` |
| 44 | `s1Pj.Fcrm` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `s1Pj.lYYV` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `s1Pj.PNUc` | func | `() -> (i32)` |
| 47 | `s1Pj.oaGA` | func | `(i32) -> ()` |
| 48 | `s1Pj.wpaa` | func | `(i32) -> (i32)` |
| 49 | `s1Pj.F5gW` | func | `(i32 i32 i32) -> ()` |
| 50 | `s1Pj.cHJh` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `s1Pj.hvLc` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `s1Pj.sMZ6` | func | `(i32 i32) -> ()` |
| 53 | `s1Pj.vLAQ` | func | `(i32 i32) -> ()` |
| 54 | `s1Pj.JQIp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `s1Pj.D9pV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `s1Pj.FONf` | func | `(i32 f32 f32) -> ()` |
| 57 | `s1Pj.Ayi0` | func | `(i32 f32 f32) -> ()` |
| 58 | `s1Pj.aOzv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `s1Pj.umn7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `s1Pj.hNQZ` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `s1Pj.izfM` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `s1Pj.Cghi` | func | `(i32 i32 i32) -> ()` |
| 63 | `s1Pj.B42F` | func | `(i32 i32 i32) -> ()` |
| 64 | `s1Pj.SmE8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `s1Pj.bmVf` | func | `(i32 i32 i32) -> ()` |
| 66 | `s1Pj.uQoE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `s1Pj.snZX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `s1Pj.h6yk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `s1Pj.r5Yd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `s1Pj.cnwH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `s1Pj.TcR6` | func | `(i32) -> (i32)` |
| 72 | `s1Pj.QzR8` | func | `(i32) -> ()` |
| 73 | `s1Pj.ARsw` | func | `(i32) -> ()` |
| 74 | `s1Pj.p7j1` | func | `(i32) -> ()` |
| 75 | `s1Pj.ymyd` | func | `(i32 i32) -> (i32)` |
| 76 | `s1Pj.oB0c` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `s1Pj.IURJ` | func | `(i32 i32 i32) -> ()` |
| 78 | `s1Pj.N0bJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `s1Pj.iO1S` | func | `() -> (f64)` |
| 80 | `s1Pj.qDZN` | func | `() -> (f64)` |
| 81 | `s1Pj.h88C` | func | `(i32 i32) -> ()` |
| 82 | `s1Pj.z027` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `s1Pj.mnFG` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `s1Pj.qcIk` | func | `(i32 i32 i32) -> ()` |
| 85 | `s1Pj.bMKH` | func | `(i32 i32 i32) -> ()` |
| 86 | `s1Pj.oOUj` | func | `(i32 i32) -> ()` |
| 87 | `s1Pj.oxQi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `s1Pj.m0ia` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `s1Pj.l2yo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `s1Pj.vH8Z` | func | `(i32 i32) -> ()` |
| 91 | `s1Pj.pNP2` | func | `(i32 i32) -> ()` |
| 92 | `s1Pj.sDQP` | func | `(i32) -> (i32)` |
| 93 | `s1Pj.HNsZ` | func | `(i32 i32 i32) -> ()` |
| 94 | `s1Pj.STtJ` | func | `(i32 i32 i32) -> ()` |
| 95 | `s1Pj.YR0a` | func | `(i32) -> (i32)` |
| 96 | `s1Pj.f2Z1` | func | `(i32) -> (i32)` |
| 97 | `s1Pj.SPVn` | func | `(i32 i32) -> ()` |
| 98 | `s1Pj.mhnP` | func | `(i32 i32) -> ()` |
| 99 | `s1Pj.U83K` | func | `(i32 i32) -> ()` |
| 100 | `s1Pj.kDiS` | func | `(i32 i32) -> ()` |
| 101 | `s1Pj.K8sq` | func | `(i32 i32 i32) -> ()` |
| 102 | `s1Pj.PUGM` | func | `(i32 i32 i32) -> ()` |
| 103 | `s1Pj.mYX4` | func | `(i32 i32 f32) -> ()` |
| 104 | `s1Pj.gzzR` | func | `(i32 i32 f32) -> ()` |
| 105 | `s1Pj.cXd1` | func | `(i32 i32 i32) -> ()` |
| 106 | `s1Pj.DAZF` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `s1Pj.PEf9` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `s1Pj.emB3` | func | `(i32 i32) -> ()` |
| 109 | `s1Pj.DOjc` | func | `(i32 i32) -> ()` |
| 110 | `s1Pj.ijK6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `s1Pj.yMjX` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `s1Pj.KjbZ` | func | `(i32 i32 i32) -> ()` |
| 113 | `s1Pj.kFxD` | func | `(i32 i32 i32) -> ()` |
| 114 | `s1Pj.iw2Z` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `s1Pj.ojV9` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `s1Pj.bu88` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `s1Pj.m7sT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `s1Pj.l2QT` | func | `(i32 i32) -> ()` |
| 119 | `s1Pj.jhJ2` | func | `(i32 i32) -> ()` |
| 120 | `s1Pj.hoIS` | func | `(i32 i32) -> (i32)` |
| 121 | `s1Pj.yxvg` | func | `(i32 i32) -> (i32)` |
| 122 | `s1Pj.JQ21` | func | `(i32) -> (i32)` |
| 123 | `s1Pj.BDMM` | func | `(i32) -> (i32)` |
| 124 | `s1Pj.UDva` | func | `(i32 i32) -> ()` |
| 125 | `s1Pj.hrIv` | func | `(i32 i32) -> ()` |
| 126 | `s1Pj.AyH4` | func | `(i32) -> (i32)` |
| 127 | `s1Pj.CXLj` | func | `(i32) -> (i32)` |
| 128 | `s1Pj.lpSD` | func | `(i32) -> (i32)` |
| 129 | `s1Pj.oXFs` | func | `(i32 i32) -> ()` |
| 130 | `s1Pj.KDFq` | func | `(i32 i32) -> ()` |
| 131 | `s1Pj.XOTj` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `s1Pj.OIj2` | func | `(i32 i32 i32) -> ()` |
| 133 | `s1Pj.kf9z` | func | `(i32 i32 i32) -> ()` |
| 134 | `s1Pj.ridU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `s1Pj.RDEA` | func | `(i32 i32) -> ()` |
| 136 | `s1Pj.MEbO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `s1Pj.BBT2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `s1Pj.RV2Y` | func | `(i32) -> ()` |
| 139 | `s1Pj.jlm0` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `s1Pj.SwUu` | func | `(i32 i32 i32) -> ()` |
| 141 | `s1Pj.oOUv` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `s1Pj.xJjM` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `s1Pj.VIvs` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `s1Pj.tsfV` | func | `(i32 i32) -> ()` |
| 145 | `s1Pj.bmhD` | func | `(i32) -> (i32)` |
| 146 | `s1Pj.NPzg` | func | `(i32 i32) -> ()` |
| 147 | `s1Pj.zDVU` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `s1Pj.Yq5m` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `s1Pj.YCgF` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `s1Pj.RtyS` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `s1Pj.PX3L` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `s1Pj.rcFR` | func | `(i32 i32) -> ()` |
| 153 | `s1Pj.R1uM` | func | `(i32 i32) -> ()` |
| 154 | `s1Pj.lN3S` | func | `(i32 i32) -> ()` |
| 155 | `s1Pj.z0wR` | func | `(i32 i32) -> ()` |
| 156 | `s1Pj.fv1K` | func | `(i32) -> (i32)` |
| 157 | `s1Pj.yHQ1` | func | `(i32) -> (i32)` |
| 158 | `s1Pj.YBhg` | func | `(i32) -> (i32)` |
| 159 | `s1Pj.z64s` | func | `(i32) -> (i32)` |
| 160 | `s1Pj.gSRi` | func | `(i32) -> (i32)` |
| 161 | `s1Pj.bdTe` | func | `(i32) -> (i32)` |
| 162 | `s1Pj.g2SD` | func | `() -> (i32)` |
| 163 | `s1Pj.FmmA` | func | `() -> (i32)` |
| 164 | `s1Pj.srxY` | func | `() -> (i32)` |
| 165 | `s1Pj.Xofr` | func | `() -> (i32)` |
| 166 | `s1Pj.GMSH` | func | `(i32 i32) -> (i32)` |
| 167 | `s1Pj.ikrc` | func | `(i32) -> ()` |
| 168 | `s1Pj.ectf` | func | `(i32 i32) -> (i32)` |
| 169 | `s1Pj.elYu` | func | `(i32) -> (i32)` |
| 170 | `s1Pj.O9Cu` | func | `(i32) -> (i32)` |
| 171 | `s1Pj.TLFy` | func | `(i32 i32) -> ()` |
| 172 | `s1Pj.rZwR` | func | `(i32) -> (i32)` |
| 173 | `s1Pj.go0s` | func | `(i32 i32) -> ()` |
| 174 | `s1Pj.Jxx2` | func | `(i32) -> (i32)` |
| 175 | `s1Pj.QV0a` | func | `(i32) -> (i32)` |
| 176 | `s1Pj.Azqo` | func | `(i32) -> ()` |
| 177 | `s1Pj.CT1P` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `s1Pj.kejk` | func | `(i32) -> (i32)` |
| 179 | `s1Pj.kTWX` | func | `(i32) -> (i32)` |
| 180 | `s1Pj.HiXD` | func | `(i32 i32) -> (i32)` |
| 181 | `s1Pj.pf9v` | func | `(i32) -> ()` |
| 182 | `s1Pj.yLZd` | func | `(i32) -> (i32)` |
| 183 | `s1Pj.oyBj` | func | `(i32 i32) -> (i32)` |
| 184 | `s1Pj.DioP` | func | `() -> (i32)` |
| 185 | `s1Pj.WVkN` | func | `(i32 i32) -> (i32)` |
| 186 | `s1Pj.bSo7` | func | `(i32 i32) -> ()` |
| 187 | `s1Pj.Sacn` | func | `(i32 i32) -> ()` |
| 188 | `s1Pj.Sh9M` | func | `(i32 i32) -> ()` |
| 189 | `s1Pj.vU1Q` | func | `(i32 i32) -> ()` |
| 190 | `s1Pj.l3uO` | func | `(i32 i32 i32) -> ()` |
| 191 | `s1Pj.RVzz` | func | `(i32 i32 i32) -> ()` |
| 192 | `s1Pj.nTWF` | func | `(i32 i32) -> ()` |
| 193 | `s1Pj.Fz94` | func | `(i32 i32) -> ()` |
| 194 | `s1Pj.RUtc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `s1Pj.MeiS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `s1Pj.BFgE` | func | `(i32 i32) -> ()` |
| 197 | `s1Pj.TRIV` | func | `(i32 i32) -> ()` |
| 198 | `s1Pj.SNWd` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `s1Pj.s2e4` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `s1Pj.ktUn` | func | `(i32 f32) -> ()` |
| 201 | `s1Pj.zzVT` | func | `(i32 f32) -> ()` |
| 202 | `s1Pj.UAhc` | func | `(i32 i32) -> ()` |
| 203 | `s1Pj.s50Y` | func | `(i32 i32) -> ()` |
| 204 | `s1Pj.KVMj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `s1Pj.XBxO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `s1Pj.KZfe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `s1Pj.DmN9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `s1Pj.PPkO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `s1Pj.ll9j` | func | `(i32) -> (i32)` |
| 210 | `s1Pj.r5zx` | func | `(i32) -> (i32)` |
| 211 | `s1Pj.bWXh` | func | `(i32 i32 i32) -> ()` |
| 212 | `s1Pj.HYjK` | func | `(i32 i32 i32) -> ()` |
| 213 | `s1Pj.P0xW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `s1Pj.TFqk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `s1Pj.KLJZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `s1Pj.ELJ4` | func | `(i32) -> (i32)` |
| 217 | `s1Pj.jHFY` | func | `(i32) -> (i32)` |
| 218 | `s1Pj.cYIZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `s1Pj.eebv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `s1Pj.z85a` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `s1Pj.mJHg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `s1Pj.woiI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `s1Pj.FBo6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `s1Pj.whPU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 225 | `s1Pj.Hhfr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 226 | `s1Pj.Nakf` | func | `(i32 i32 i32) -> ()` |
| 227 | `s1Pj.EVri` | func | `(i32 i32 i32) -> ()` |
| 228 | `s1Pj.jEWw` | func | `(i32 i32) -> ()` |
| 229 | `s1Pj.ujaA` | func | `(i32 i32) -> ()` |
| 230 | `s1Pj.vNwO` | func | `(i32 i32) -> ()` |
| 231 | `s1Pj.eb1i` | func | `(i32 i32) -> ()` |
| 232 | `s1Pj.kJ9V` | func | `(i32 i32) -> ()` |
| 233 | `s1Pj.Ee97` | func | `(i32 i32) -> ()` |
| 234 | `s1Pj.vqRo` | func | `(i32 f32 f32) -> ()` |
| 235 | `s1Pj.QAp1` | func | `(i32 f32 f32) -> ()` |
| 236 | `s1Pj.M5zg` | func | `(i32 i32 i32 f32) -> ()` |
| 237 | `s1Pj.cMVT` | func | `(i32 i32 i32 f32) -> ()` |
| 238 | `s1Pj.dQHq` | func | `(i32 i32 i32) -> ()` |
| 239 | `s1Pj.GzJH` | func | `(i32 i32) -> ()` |
| 240 | `s1Pj.txFA` | func | `(i32 i32) -> ()` |
| 241 | `s1Pj.DhRY` | func | `(i32 i32 i32) -> ()` |
| 242 | `s1Pj.nAH3` | func | `(i32 i32 i32) -> ()` |
| 243 | `s1Pj.kOrm` | func | `(i32 i32 i32) -> ()` |
| 244 | `s1Pj.EM8V` | func | `(i32 i32 i32) -> ()` |
| 245 | `s1Pj.yq11` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `s1Pj.S8Nr` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `s1Pj.udaV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 248 | `s1Pj.A8H0` | func | `(i32 i32 i32) -> ()` |
| 249 | `s1Pj.BqDp` | func | `(i32 i32 i32) -> ()` |
| 250 | `s1Pj.DLcP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `s1Pj.NqS9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `s1Pj.Aeu7` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `s1Pj.YKhb` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `s1Pj.aaZf` | func | `(i32) -> (i32)` |
| 255 | `s1Pj.ybYM` | func | `(i32) -> (i32)` |
| 256 | `s1Pj.rhKL` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `s1Pj.rns7` | func | `(i32 i32) -> ()` |
| 258 | `s1Pj.dsqO` | func | `(i32 i32) -> ()` |
| 259 | `s1Pj.FhVu` | func | `(i32 i32) -> (i32)` |
| 260 | `s1Pj.qnTq` | func | `(i32 i32) -> (i32)` |
| 261 | `s1Pj.Moye` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `s1Pj.A5mV` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `s1Pj.KVsk` | func | `(i32 i32) -> ()` |
| 264 | `s1Pj.iduG` | func | `(i32 i32) -> ()` |
| 265 | `s1Pj.N4lc` | func | `(i32) -> (i32)` |
| 266 | `s1Pj.cV34` | func | `(i32 i32 i32 i32) -> ()` |
| 267 | `s1Pj.MCPR` | func | `(i32 i32 i32 f32) -> ()` |
| 268 | `s1Pj.BmQc` | func | `(i32) -> ()` |
| 269 | `s1Pj.qXwg` | func | `(i32 i32) -> ()` |
| 270 | `s1Pj.Sa6e` | func | `(i32 i32) -> ()` |
| 271 | `s1Pj.T6UQ` | func | `(i32 i32) -> ()` |
| 272 | `s1Pj.cYnU` | func | `(i32 i32) -> ()` |
| 273 | `s1Pj.voEC` | func | `(i32 i32) -> ()` |
| 274 | `s1Pj.uElP` | func | `(i32 i32) -> ()` |
| 275 | `s1Pj.pLeE` | func | `(i32 i32) -> ()` |
| 276 | `s1Pj.Nr9S` | func | `(i32 i32) -> ()` |
| 277 | `s1Pj.YDlP` | func | `(i32) -> (i32)` |
| 278 | `s1Pj.Xq5v` | func | `(i32) -> (i32)` |
| 279 | `s1Pj.sbRC` | func | `(i32) -> (i32)` |
| 280 | `s1Pj.JeYy` | func | `(i32) -> (i32)` |
| 281 | `s1Pj.WqBU` | func | `(i32 i32 i32 i32) -> ()` |
| 282 | `s1Pj.YZra` | func | `(i32) -> ()` |
| 283 | `s1Pj.Skpv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `s1Pj.OACc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `s1Pj.qMgA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `s1Pj.QK8Z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `s1Pj.kOx9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 288 | `s1Pj.bUYv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 289 | `s1Pj.tpUY` | func | `(i32) -> (i32)` |
| 290 | `s1Pj.kNYg` | func | `(i32) -> (i32)` |
| 291 | `s1Pj.nHk7` | func | `(i32 i32) -> ()` |
| 292 | `s1Pj.yuUK` | func | `(i32) -> ()` |
| 293 | `s1Pj.MUF7` | func | `(i32 i32) -> ()` |
| 294 | `s1Pj.CeBw` | func | `(i32) -> (i32)` |
| 295 | `s1Pj.alWI` | func | `(i32 i32) -> (i32)` |
| 296 | `s1Pj.KlL8` | func | `(i32 i32) -> (i32)` |
| 297 | `s1Pj.Er3P` | func | `(i32 i32) -> (i32)` |
| 298 | `s1Pj.aOzB` | func | `(f64) -> (i32)` |
| 299 | `s1Pj.qebF` | func | `(i32 i32) -> (i32)` |
| 300 | `s1Pj.wK6A` | func | `(i32 i32) -> (i32)` |
| 301 | `s1Pj.HvEU` | func | `(i32 i32) -> (i32)` |
| 302 | `s1Pj.RevR` | func | `(i32 i32) -> (i32)` |
| 303 | `s1Pj.AdU1` | func | `(i32 i32) -> (i32)` |
| 304 | `s1Pj.YDIK` | func | `(i32 i32) -> (i32)` |
| 305 | `s1Pj.DUv0` | func | `(i32 i32) -> (i32)` |

## Exports

183 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `R6Yj` | func | 2782 | `(i32 i32) -> ()` |
| `EGT9` | func | 1798 | `(i32) -> ()` |
| `R1VO` | func | 3393 | `() -> (i32 i32)` |
| `GrN2` | func | 2714 | `(i32) -> (i32)` |
| `sS3b` | func | 2610 | `(i32 i32) -> (i32)` |
| `A4FU` | func | 2801 | `(i32 i32) -> (i32)` |
| `Hybp` | func | 2611 | `(i32 i32) -> (i32)` |
| `lyoP` | func | 1381 | `(i32 i32 i32) -> (i32)` |
| `mXNR` | func | 3419 | `(i32 i32 i32 i32) -> ()` |
| `XE3e` | func | 2769 | `(i32) -> (i32)` |
| `GYhI` | func | 2765 | `(i32) -> (i32)` |
| `SH8s` | func | 2094 | `(i32 i32) -> (i32)` |
| `dQWU` | func | 1453 | `(i32 i32) -> (i32)` |
| `s5Mh` | func | 2670 | `(i32) -> (f64)` |
| `Re9K` | func | 969 | `(i32 i32) -> (i32)` |
| `bNR0` | func | 2609 | `(i32 i32) -> (i32)` |
| `VB7U` | func | 1796 | `(i32 i32 i32 i32 i32) -> ()` |
| `Q1KE` | func | 823 | `(i32 i32 i32) -> (i32)` |
| `An2Y` | func | 2810 | `(i32) -> (i32)` |
| `UUYC` | func | 735 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GaKS` | func | 3490 | `(i32) -> ()` |
| `obZi` | func | 3540 | `() -> (f64)` |
| `jlXQ` | func | 1591 | `(i32) -> (i32)` |
| `j9UF` | func | 2811 | `(i32) -> (i32)` |
| `eaVl` | func | 2812 | `(i32) -> (i32)` |
| `kSlL` | func | 2407 | `(i32 i32) -> (i32)` |
| `sq8D` | func | 1939 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jNuq` | func | 1736 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oyQW` | func | 2791 | `(i32) -> (i32)` |
| `TSlu` | func | 2787 | `(i32 i32) -> ()` |
| `LPWl` | func | 1766 | `(i32 f64 f64 f64) -> (i32)` |
| `ZHg2` | func | 2291 | `(i32 i32) -> (i32)` |
| `dAe4` | func | 1814 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nzNG` | func | 2770 | `(i32) -> (i32)` |
| `pWip` | func | 1762 | `(i32 i32) -> ()` |
| `NZV9` | func | 1211 | `(i32 i32) -> (i32)` |
| `vVmR` | func | 3124 | `(i32) -> (i32)` |
| `fDG3` | func | 1517 | `(i32 f64 f64) -> (i32)` |
| `df0A` | func | 3546 | `(i32) -> ()` |
| `bnUp` | func | 2766 | `(i32) -> (i32)` |
| `rx1X` | func | 2771 | `(i32) -> (i32)` |
| `vbse` | func | 762 | `(i32) -> (i32)` |
| `Tt4i` | func | 1587 | `() -> (i32)` |
| `yRiL` | func | 1324 | `(i32 i32 i32 i32) -> (i32)` |
| `m4ql` | func | 984 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `mHfc` | func | 802 | `(i32 i32 i32 i32) -> (i32)` |
| `QjyH` | func | 2989 | `(i32 i32 i32) -> (i32)` |
| `vYl1` | func | 1932 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DlHV` | func | 2759 | `() -> (i32)` |
| `YhDK` | func | 637 | `(i32 i32) -> (i32)` |
| `goVU` | func | 1678 | `(i32 f64) -> (f64)` |
| `GECa` | func | 1638 | `(i32 i32 i32 i32) -> (i32)` |
| `BMDy` | func | 3392 | `() -> (i32 i32)` |
| `MLOJ` | func | 3428 | `(i32 i32) -> ()` |
| `sVFP` | func | 3146 | `(i32) -> ()` |
| `z9EO` | func | 2813 | `(i32 i32) -> ()` |
| `rF2Z` | func | 3573 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `F0ko` | func | 3377 | `(i32) -> (i32 i32)` |
| `cDBl` | func | 3135 | `(i32) -> (i32)` |
| `U4aX` | func | 2315 | `(i32 i32 f64) -> ()` |
| `aHIu` | func | 2396 | `(i32 f64) -> (i32)` |
| `QWCK` | func | 3558 | `() -> (i32)` |
| `ZPUE` | func | 2773 | `(i32) -> (i32)` |
| `lcWq` | func | 3368 | `(i32 i32) -> (i32 i32)` |
| `jVQa` | func | 2268 | `(i32 f64 f64 f64) -> (i32)` |
| `clhQ` | func | 1888 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `VJiP` | func | 2649 | `(i32 i32) -> (i32)` |
| `B3MB` | func | 3334 | `(i32) -> (i32)` |
| `C7GF` | func | 3326 | `(i32 i32 i32 i32) -> (i32)` |
| `s0Vo` | func | 2075 | `(i32 i32 f64 f64 f64) -> ()` |
| `wHJ1` | func | 2847 | `(i32 i32) -> ()` |
| `vgEk` | func | 2082 | `(i32 i32) -> ()` |
| `KzQg` | func | 1677 | `(i32 i32 i32 i32) -> ()` |
| `KlJr` | func | 3365 | `(i32 i32) -> (i32 i32)` |
| `pjDf` | func | 2767 | `(i32) -> (i32)` |
| `KSOa` | func | 2527 | `(i32 i32) -> ()` |
| `w3yy` | func | 2790 | `(i32 i32) -> ()` |
| `ZRei` | func | 1523 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `mJEg` | func | 3574 | `() -> (i32)` |
| `mQbo` | func | 2800 | `(i32) -> (i32)` |
| `A6xj` | func | 2784 | `(i32 i32 i32) -> (i32)` |
| `I6Rp` | func | 1813 | `(i32 i32 i32 i32) -> (i32)` |
| `Pl6w` | func | 2783 | `(i32) -> ()` |
| `EH4U` | func | 3395 | `() -> (i32 i32)` |
| `ZEeN` | func | 3378 | `(i32) -> (i32 i32)` |
| `Q72u` | func | 2032 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `gTBy` | func | 940 | `(i32 i32) -> (i32)` |
| `VfHm` | func | 1674 | `(i32 i32) -> (i32)` |
| `cuDL` | func | 2786 | `(i32 i32) -> ()` |
| `WgMH` | func | 2585 | `(i32 i32 i32 i32) -> ()` |
| `O8Rz` | func | 3560 | `() -> (i32)` |
| `aiaz` | func | 3110 | `(i32) -> (i32)` |
| `Hl0j` | func | 2557 | `(i32 i32) -> ()` |
| `EhPO` | func | 2182 | `(i32 i32 i32 i32) -> ()` |
| `sUD9` | func | 3501 | `(i32) -> ()` |
| `Rhzw` | func | 923 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `k6XT` | func | 3364 | `(i32 i32) -> (i32 i32)` |
| `LBz2` | global | 1 | `` |
| `G4Id` | func | 3379 | `(i32) -> (i32 i32)` |
| `cprI` | func | 2488 | `(i32 f64) -> (i32)` |
| `i111` | func | 3499 | `(i32) -> ()` |
| `jtMI` | func | 2161 | `(i32) -> (i32)` |
| `jUWz` | func | 2748 | `(i32) -> (i32)` |
| `xtXS` | func | 3483 | `(i32 i32 i32) -> ()` |
| `fKyT` | func | 1361 | `(i32 i32 i32) -> ()` |
| `sWmH` | func | 2553 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `XOIQ` | func | 621 | `(i32 i32 i32) -> (i32)` |
| `QRpN` | func | 1541 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `pFan` | func | 1687 | `(i32 i32 i32) -> (i32)` |
| `MddT` | func | 2861 | `(i32) -> ()` |
| `hCRY` | func | 2802 | `(i32 i32) -> (i32)` |
| `LZjH` | func | 3355 | `(i32 i32 i32) -> (i32 i32)` |
| `VwVa` | func | 2612 | `(i32 i32) -> (i32)` |
| `Y32Y` | func | 1954 | `(i32 i32) -> (i32)` |
| `LxQv` | func | 2463 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Syxf` | func | 3394 | `() -> (i32 i32)` |
| `zqvl` | func | 3366 | `(i32 i32) -> (i32 i32)` |
| `AoMJ` | func | 2768 | `(i32) -> (i32)` |
| `Altk` | func | 2438 | `(i32 i32) -> (i32)` |
| `Wns8` | func | 1538 | `(i32 i32) -> (i32)` |
| `lOTB` | func | 1425 | `(i32 i32) -> (i32)` |
| `V1WT` | func | 1409 | `(i32) -> (i32)` |
| `WQxt` | func | 2902 | `(i32 i32) -> ()` |
| `fdjX` | func | 2050 | `(i32 i32 i32 i32) -> (i32)` |
| `O7jW` | func | 2604 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `HTLu` | func | 761 | `(f64) -> (f64)` |
| `NEdD` | func | 3333 | `(i32 i32) -> ()` |
| `qMgJ` | func | 2101 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `zex1` | func | 2788 | `(i32) -> (i32)` |
| `Bw3k` | func | 1750 | `(i32 i32) -> (i32)` |
| `IdEq` | func | 1401 | `(i32) -> (i32)` |
| `kOMx` | func | 724 | `(i32 i32) -> (i32)` |
| `lLqn` | func | 3427 | `(i32 i32 i32) -> ()` |
| `Au7p` | func | 2747 | `(i32 i32) -> ()` |
| `Jz3n` | func | 2251 | `(i32 f64) -> (i32)` |
| `Frd1` | func | 3380 | `(i32) -> (i32 i32)` |
| `kswl` | func | 1516 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `jAei` | func | 2224 | `(i32 i32) -> ()` |
| `vKTm` | func | 3356 | `(i32 i32 i32) -> (i32 i32)` |
| `aMwG` | func | 2903 | `() -> (i32)` |
| `CshM` | func | 1420 | `(i32) -> ()` |
| `nhGc` | func | 466 | `(i32 f64 i32) -> (i32)` |
| `REtg` | func | 2109 | `(i32) -> ()` |
| `e3zS` | func | 1644 | `(i32 i32) -> (i32)` |
| `lm4D` | func | 1614 | `(i32 i32 i32 i32) -> ()` |
| `bAwB` | func | 3545 | `(i32) -> (i32)` |
| `ujtq` | func | 2772 | `(i32) -> (i32)` |
| `PvK5` | func | 1212 | `(i32 i32) -> ()` |
| `PjsD` | func | 2025 | `() -> (i32)` |
| `DB5Y` | func | 968 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xLun` | func | 3363 | `(i32 i32) -> (i32 i32)` |
| `qrdq` | func | 2369 | `(i32) -> (i32)` |
| `LLUC` | func | 2694 | `(i32) -> (i32)` |
| `KKEA` | func | 3103 | `(i32) -> (i32)` |
| `Ydhm` | func | 3454 | `() -> (i32)` |
| `uLn4` | func | 3362 | `(i32 i32) -> (i32 i32)` |
| `lhDE` | func | 3191 | `(i32) -> (f64)` |
| `Yog3` | func | 3379 | `(i32) -> (i32 i32)` |
| `k9i6` | func | 1661 | `(i32 i32) -> (i32)` |
| `gE6B` | func | 2663 | `(i32 i32 i32 i32) -> (i32)` |
| `QY7j` | func | 1583 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `ToFp` | func | 3300 | `() -> ()` |
| `f1fa` | func | 3171 | `(i32) -> (i32)` |
| `Hyze` | func | 1468 | `(i32 i32 i32) -> (i32)` |
| `ACEe` | func | 2014 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `QSxd` | func | 1011 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yj1g` | func | 3367 | `(i32 i32) -> (i32 i32)` |
| `taCI` | func | 1675 | `(i32 i32) -> (i32)` |
| `c4Mr` | func | 1631 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Vkhl` | func | 1713 | `(i32 i32 i32 i32) -> (i32)` |
| `zHFX` | func | 3320 | `(i32 i32) -> (i32)` |
| `DOPm` | func | 2789 | `(i32) -> (i32)` |
| `Ddtd` | func | 3376 | `(i32) -> (i32 i32)` |
| `pzMX` | func | 771 | `(i32 i32) -> (i32)` |
| `Vlmg` | func | 2181 | `(i32) -> (i32)` |
| `TyDa` | func | 1323 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `eHKi` | func | 3491 | `() -> ()` |
| `Lbhl` | func | 2290 | `(i32 i32) -> ()` |
| `jFfj` | func | 3342 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `QaF4` | func | 2764 | `(i32) -> (f64)` |
| `EirA` | func | 2880 | `(i32) -> ()` |
| `mjkJ` | global | 2 | `` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 813 · max 813
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3226304, `i32` = i32.const 3227076

## Functions

- 3,278 bodies · 4,557,972 code bytes · avg 1.4 KB
- instruction scan: 3,278 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 171 |
| <= 64 bytes | 121 |
| <= 128 bytes | 277 |
| <= 256 bytes | 429 |
| <= 512 bytes | 775 |
| <= 1024 bytes | 659 |
| <= 2048 bytes | 463 |
| <= 4096 bytes | 202 |
| <= 8192 bytes | 106 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 38 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 199,096 | 90,109 | local.get×26539, i32.const×9941, i32.load×5678, local.set×4931, local.tee×4654 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 108,998 | 52,669 | local.get×14847, i32.const×6206, i32.add×3103, local.set×2970, i32.load×2920 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 139 | 76,147 | 34,690 | local.get×10024, i32.const×4334, local.set×1911, i32.add×1735, i32.load×1624 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 21,113 | 9,970 | local.get×2484, i32.load×1291, local.tee×1050, i32.const×973, end×705 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,356 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32) -> (i32)` | 157 | 42,894 | 19,630 | local.get×5569, i32.const×2185, local.set×1068, br_if×1042, i32.load×968 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 25 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 88 | 19,047 | 7,146 | local.get×2422, i32.const×991, i64.store×703, i32.store×597, i64.const×561 |
| 30 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,188 | 11,134 | local.get×2692, i32.const×1729, local.set×743, end×610, block×467 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,538 | 13,883 | local.get×4076, i32.const×1807, i32.load×912, local.set×808, i32.add×698 |
| 216 | `(i32 i32) -> ()` | 10 | 39,278 | 18,981 | local.get×6736, i32.load×1864, i32.const×1390, end×1207, i32.add×1074 |
| 241 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 800 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1788 | `(i32 i32) -> (i32)` | 179 | 56,173 | 20,260 | local.get×6741, i32.const×2637, i64.store×1993, i64.const×1112, i64.load×1096 |
| 2238 | `(i32 i32) -> ()` | 112 | 41,555 | 18,413 | local.get×5364, i32.const×1762, local.set×958, local.tee×779, end×705 |
| 2927 | `(i32 i32) -> ()` | 405 | 145,072 | 65,057 | local.get×18663, i32.const×8134, local.set×3864, i32.load×3160, end×2821 |
| 3223 | `(i32 i32 i32 i32) -> ()` | 135 | 26,948 | 12,234 | local.get×3613, i32.const×1360, local.tee×612, br_if×591, local.set×579 |
| 3243 | `(i32 i32) -> ()` | 157 | 34,928 | 15,547 | local.get×4390, i32.const×2004, local.set×844, local.tee×739, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCame
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
mesh-3184000007f-low-strict-model-Placedmesh-1003080000007f-low-strict-model-Placedmesh-10030800040077-low-strict-model-Placedmesh-1003084000007f-low-strict-model-Placedmesh-10030840040077-low-strict-
terrain-single-lit-packed-tex-low-strict-terrainterrain-single-lit-packed-rest-inst-low-strict-terrainterrain-single-lit-packed-inst-low-strict-terrainterrain-single-test-packed-tex-low-strict-terrain
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
terrain-atlasn-anim-lit-packed-tex-low-strict-terrainterrain-atlasn-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasn-anim-lit-packed-inst-low-strict-terrainterrain-atlasn-anim-test-packed-te
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 608,723 |
| `i32.const` | 256,253 |
| `local.tee` | 110,178 |
| `local.set` | 107,124 |
| `i32.load` | 104,898 |
| `i32.add` | 98,403 |
| `end` | 89,835 |
| `br_if` | 73,423 |
| `i32.store` | 52,457 |
| `block` | 42,179 |
| `i64.store` | 36,875 |
| `i64.const` | 36,128 |
| `if` | 34,430 |
| `call` | 33,858 |
| `i64.load` | 27,388 |
| `i32.sub` | 26,967 |
| `br` | 26,314 |
| `i32.eqz` | 22,566 |
| `i32.and` | 19,150 |
| `select` | 18,691 |
| `i32.load8_u` | 18,505 |
| `i32.ne` | 18,206 |
| `i32.shl` | 18,095 |
| `i32.eq` | 16,207 |
| `i32.store8` | 14,559 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,278/3,278 (degraded: 0)
