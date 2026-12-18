# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `wnn0nb.b9159c50` · analyzed 2026-12-19T01:31:24+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.8f5dad91001070ec06ea.wasm
> 5,321,678 bytes (5.1 MB) · sha256 `912866e0401b143a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,305,896 → 5,321,678 bytes (+15,782)
- defined functions 3,132 → 3,137
- imported functions 286 → 288
- code bytes 4,371,212 → 4,381,984
- data bytes 882,362 → 887,371
- name-section module id `87b000338296bebf.11314` → `321d01583644bf65.11355`
- export signatures: +1 × `(i32 i32 i32 i32 i32) -> ()`; +1 × `(i32 i32 f64) -> ()`
- import signatures: +2 × `(i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/179 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtarg`; `render-gpu (gl): AMD under ANGLE's Metal: a program failing `
- removed embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtarge`; `render-gpu (gl): AMD under ANGLE's Metal: a program failing `

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,137 / 288 |
| Exports / imports | 179 / 289 |
| Code bytes (function bodies) | 4,381,984 (4.2 MB) |
| Total local variables | 33,435 |
| Instructions (scanable bodies) | 2,052,756 |
| Data segments / bytes | 4,350 / 887,371 |
| Element segments / entries | 1 / 785 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `321d01583644bf65.11355` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,605 | 187 |
| 2 | import | 3,474 | 289 |
| 3 | function | 3,198 | 3137 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,433 | 179 |
| 9 | element | 1,577 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,387,757 | 3137 |
| 11 | data | 922,530 | 4350 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

289 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `edYe.M3Gi` | memory | `[128..14648]` |
| 0 | `edYe.JWp4` | func | `(i32) -> (f64)` |
| 1 | `edYe.bC3G` | func | `(i32) -> (i32)` |
| 2 | `edYe.OvSg` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `edYe.juZp` | func | `(i32) -> (i32)` |
| 4 | `edYe.Xpcz` | func | `(i32) -> ()` |
| 5 | `edYe.mEwq` | func | `(i32 i32) -> ()` |
| 6 | `edYe.a2s0` | func | `(i32 i32) -> ()` |
| 7 | `edYe.eltX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `edYe.wndf` | func | `(i32 i32) -> (i32)` |
| 9 | `edYe.Ud1P` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `edYe.C9No` | func | `(i32 i32) -> (i32)` |
| 11 | `edYe.lZYc` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `edYe.VnXg` | func | `(i32) -> (i32)` |
| 13 | `edYe.TBoE` | func | `(i32 i32) -> (i32)` |
| 14 | `edYe.l7nW` | func | `(i32 i32) -> (i32)` |
| 15 | `edYe.nB8e` | func | `(i32 i32) -> ()` |
| 16 | `edYe.HU4Z` | func | `(i32) -> (i32)` |
| 17 | `edYe.Ra1t` | func | `(i32) -> (i32)` |
| 18 | `edYe.JH9l` | func | `(i32) -> (i32)` |
| 19 | `edYe.j7O3` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `edYe.Jr17` | func | `(i32) -> ()` |
| 21 | `edYe.v9Tw` | func | `(i32 i32) -> ()` |
| 22 | `edYe.oKZS` | func | `(i32 i32) -> ()` |
| 23 | `edYe.rjTo` | func | `(i32 i32) -> (i32)` |
| 24 | `edYe.qFqg` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `edYe.ljgn` | func | `(i32) -> (i32)` |
| 26 | `edYe.h5Qp` | func | `() -> (f64)` |
| 27 | `edYe.JH83` | func | `(i32 i32) -> ()` |
| 28 | `edYe.RzxR` | func | `(i32) -> (i32)` |
| 29 | `edYe.N4ls` | func | `(i32) -> (i32)` |
| 30 | `edYe.wp2U` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `edYe.sKpi` | func | `(i32) -> (i32)` |
| 32 | `edYe.VjER` | func | `(i32) -> (i32)` |
| 33 | `edYe.r2Xj` | func | `(i32) -> (i32)` |
| 34 | `edYe.i8FA` | func | `(i32 i32) -> (i32)` |
| 35 | `edYe.jqGK` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `edYe.Qx4e` | func | `(i32) -> (i32)` |
| 37 | `edYe.lwjv` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `edYe.bpjO` | func | `(i32) -> (i32)` |
| 39 | `edYe.oWQ2` | func | `(i32 i32) -> ()` |
| 40 | `edYe.cMnT` | func | `(i32 i32) -> (i32)` |
| 41 | `edYe.PF3L` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `edYe.zNPT` | func | `(i32) -> (i32)` |
| 43 | `edYe.z4tz` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `edYe.bvmB` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `edYe.GKlm` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `edYe.cYMK` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `edYe.soqb` | func | `() -> (i32)` |
| 48 | `edYe.OqCn` | func | `(i32) -> ()` |
| 49 | `edYe.j2Lo` | func | `(i32 i32 i32) -> ()` |
| 50 | `edYe.HCXS` | func | `(i32 i32) -> ()` |
| 51 | `edYe.ISyE` | func | `(i32 i32) -> ()` |
| 52 | `edYe.zkZm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `edYe.PtJD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `edYe.rqRN` | func | `(i32 f32 f32) -> ()` |
| 55 | `edYe.dVQY` | func | `(i32 f32 f32) -> ()` |
| 56 | `edYe.GDZS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `edYe.uSPP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `edYe.poKE` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `edYe.ZVwa` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `edYe.p5nn` | func | `(i32 i32 i32) -> ()` |
| 61 | `edYe.gYGJ` | func | `(i32 i32 i32) -> ()` |
| 62 | `edYe.ROEt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `edYe.v5lc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `edYe.AFfy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `edYe.oaAT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `edYe.XiPD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `edYe.YlO0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `edYe.KWVC` | func | `(i32) -> (i32)` |
| 69 | `edYe.cxIy` | func | `(i32) -> ()` |
| 70 | `edYe.AREm` | func | `(i32) -> (i32)` |
| 71 | `edYe.otZt` | func | `(i32 i32) -> (i32)` |
| 72 | `edYe.AQWo` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `edYe.P8cf` | func | `(i32 i32 i32) -> ()` |
| 74 | `edYe.TGU6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `edYe.mjFt` | func | `() -> (f64)` |
| 76 | `edYe.mPaX` | func | `() -> (f64)` |
| 77 | `edYe.kqs9` | func | `(i32 i32) -> ()` |
| 78 | `edYe.DDI3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `edYe.NpBE` | func | `(i32 i32 i32) -> ()` |
| 80 | `edYe.LMrU` | func | `(i32 i32 i32) -> ()` |
| 81 | `edYe.VAqA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `edYe.QUHh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `edYe.mxjd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `edYe.IaRB` | func | `(i32 i32) -> ()` |
| 85 | `edYe.ICda` | func | `(i32 i32) -> ()` |
| 86 | `edYe.mp1X` | func | `(i32 i32 i32) -> ()` |
| 87 | `edYe.Hxf2` | func | `(i32 i32 i32) -> ()` |
| 88 | `edYe.wtD3` | func | `(i32) -> (i32)` |
| 89 | `edYe.SqIK` | func | `(i32 i32) -> ()` |
| 90 | `edYe.vmaZ` | func | `(i32 i32) -> ()` |
| 91 | `edYe.WQaH` | func | `(i32 i32 i32) -> ()` |
| 92 | `edYe.RgBX` | func | `(i32 i32 i32) -> ()` |
| 93 | `edYe.R4Nt` | func | `(i32) -> (i32)` |
| 94 | `edYe.n6bB` | func | `(i32) -> (i32)` |
| 95 | `edYe.JJab` | func | `(i32 i32) -> (i32)` |
| 96 | `edYe.VDyc` | func | `(i32 i32) -> (i32)` |
| 97 | `edYe.VWmy` | func | `(i32 i32) -> ()` |
| 98 | `edYe.HSYO` | func | `(i32 i32) -> ()` |
| 99 | `edYe.DXMJ` | func | `(i32 i32 i32) -> ()` |
| 100 | `edYe.Ivri` | func | `(i32 i32 i32) -> ()` |
| 101 | `edYe.gupE` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `edYe.tDzc` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `edYe.lfac` | func | `(i32 i32 f32) -> ()` |
| 104 | `edYe.HcHW` | func | `(i32 i32 f32) -> ()` |
| 105 | `edYe.aYca` | func | `(i32 i32 i32) -> ()` |
| 106 | `edYe.Q27m` | func | `(i32 i32 i32) -> ()` |
| 107 | `edYe.hErW` | func | `(i32 i32 i32) -> ()` |
| 108 | `edYe.cNjo` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `edYe.P8x2` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `edYe.prP6` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `edYe.EaKT` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `edYe.F0HF` | func | `(i32 i32) -> ()` |
| 113 | `edYe.ohPS` | func | `(i32 i32) -> ()` |
| 114 | `edYe.s4Cf` | func | `(i32 i32) -> ()` |
| 115 | `edYe.kvPt` | func | `(i32 i32) -> ()` |
| 116 | `edYe.HoIO` | func | `(i32) -> (i32)` |
| 117 | `edYe.BSjU` | func | `(i32) -> (i32)` |
| 118 | `edYe.Trq8` | func | `(i32) -> (i32)` |
| 119 | `edYe.tkP4` | func | `(i32) -> (i32)` |
| 120 | `edYe.T51Y` | func | `(i32 i32) -> ()` |
| 121 | `edYe.FG1i` | func | `(i32 i32) -> ()` |
| 122 | `edYe.jbzp` | func | `(i32 i32) -> ()` |
| 123 | `edYe.zSOw` | func | `(i32 i32) -> ()` |
| 124 | `edYe.Y3QA` | func | `(i32 i32) -> (i32)` |
| 125 | `edYe.mWUJ` | func | `(i32 i32) -> (i32)` |
| 126 | `edYe.swYY` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `edYe.qogu` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `edYe.wmvx` | func | `(i32) -> (i32)` |
| 129 | `edYe.EMSO` | func | `(i32) -> (i32)` |
| 130 | `edYe.pmNg` | func | `(i32 i32) -> ()` |
| 131 | `edYe.U2HB` | func | `(i32 i32) -> ()` |
| 132 | `edYe.uORh` | func | `(i32) -> (i32)` |
| 133 | `edYe.gWJm` | func | `(i32) -> (i32)` |
| 134 | `edYe.Blkh` | func | `(i32) -> (i32)` |
| 135 | `edYe.JrAN` | func | `(i32 i32) -> ()` |
| 136 | `edYe.c6YV` | func | `(i32 i32) -> ()` |
| 137 | `edYe.CimD` | func | `(i32 i32 i32) -> ()` |
| 138 | `edYe.bAhT` | func | `(i32 i32 i32) -> ()` |
| 139 | `edYe.Dhnx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `edYe.OOOx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `edYe.YeUH` | func | `(i32 i32) -> ()` |
| 142 | `edYe.QGtP` | func | `(i32 i32 i32) -> ()` |
| 143 | `edYe.onzX` | func | `(i32 i32 i32) -> ()` |
| 144 | `edYe.pfvO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `edYe.iQrH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `edYe.QAyV` | func | `(i32 i32 i32) -> ()` |
| 147 | `edYe.BrCr` | func | `(i32 i32 i32) -> ()` |
| 148 | `edYe.pXSr` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `edYe.qq3P` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `edYe.qrVS` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `edYe.UOzb` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `edYe.Hoa8` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `edYe.Qp5f` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `edYe.fNn2` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `edYe.KMXa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `edYe.QXv1` | func | `(i32) -> (i32)` |
| 157 | `edYe.gMFc` | func | `(i32) -> (i32)` |
| 158 | `edYe.JnAm` | func | `(i32) -> (i32)` |
| 159 | `edYe.dgrX` | func | `(i32) -> (i32)` |
| 160 | `edYe.ibUa` | func | `() -> (i32)` |
| 161 | `edYe.cJVW` | func | `() -> (i32)` |
| 162 | `edYe.qc2x` | func | `() -> (i32)` |
| 163 | `edYe.yLOV` | func | `() -> (i32)` |
| 164 | `edYe.ENyZ` | func | `(i32 i32) -> (i32)` |
| 165 | `edYe.T3cG` | func | `(i32) -> ()` |
| 166 | `edYe.wb1R` | func | `(i32 i32) -> (i32)` |
| 167 | `edYe.U6eX` | func | `(i32) -> (i32)` |
| 168 | `edYe.misW` | func | `(i32) -> (i32)` |
| 169 | `edYe.NFRX` | func | `(i32 i32) -> ()` |
| 170 | `edYe.mCIY` | func | `(i32) -> (i32)` |
| 171 | `edYe.pWQk` | func | `(i32 i32) -> ()` |
| 172 | `edYe.eewS` | func | `(i32) -> (i32)` |
| 173 | `edYe.Td1v` | func | `(i32) -> (i32)` |
| 174 | `edYe.KQzb` | func | `(i32) -> ()` |
| 175 | `edYe.sWqm` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `edYe.FzWg` | func | `(i32) -> (i32)` |
| 177 | `edYe.lnw5` | func | `(i32) -> (i32)` |
| 178 | `edYe.k4XS` | func | `(i32 i32) -> (i32)` |
| 179 | `edYe.NiXY` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `edYe.raCc` | func | `(i32 i32 i32) -> (i32)` |
| 181 | `edYe.RNxB` | func | `(i32) -> (i32)` |
| 182 | `edYe.QYez` | func | `(i32) -> (i32)` |
| 183 | `edYe.AKyH` | func | `(i32) -> (i32)` |
| 184 | `edYe.innH` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `edYe.HLdq` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `edYe.H5uC` | func | `(i32) -> ()` |
| 187 | `edYe.rXdD` | func | `(i32 i32) -> ()` |
| 188 | `edYe.MkPC` | func | `(i32 i32 i32) -> ()` |
| 189 | `edYe.hzcV` | func | `(i32 i32) -> ()` |
| 190 | `edYe.aZa7` | func | `(i32 i32 i32) -> ()` |
| 191 | `edYe.xFcj` | func | `(i32 i32) -> ()` |
| 192 | `edYe.sPX7` | func | `(i32 i32) -> ()` |
| 193 | `edYe.uw6H` | func | `(i32 i32) -> ()` |
| 194 | `edYe.mfnB` | func | `(i32 i32) -> ()` |
| 195 | `edYe.fH83` | func | `(i32) -> (i32)` |
| 196 | `edYe.sUyv` | func | `(i32 i32) -> (i32)` |
| 197 | `edYe.Giaz` | func | `(i32) -> ()` |
| 198 | `edYe.c9Ez` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `edYe.HdRK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `edYe.QFBl` | func | `(i32 i32) -> ()` |
| 201 | `edYe.BMt3` | func | `(i32 i32) -> ()` |
| 202 | `edYe.lOpc` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `edYe.RFfw` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `edYe.flMY` | func | `(i32 f32) -> ()` |
| 205 | `edYe.VMNw` | func | `(i32 f32) -> ()` |
| 206 | `edYe.CQgM` | func | `(i32 i32) -> ()` |
| 207 | `edYe.DNkv` | func | `(i32 i32) -> ()` |
| 208 | `edYe.HMYf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `edYe.yyMD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `edYe.dZaT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `edYe.wkUw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `edYe.b7SE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `edYe.CIYH` | func | `(i32) -> (i32)` |
| 214 | `edYe.zGqz` | func | `(i32) -> (i32)` |
| 215 | `edYe.Dbyf` | func | `(i32 i32 i32) -> ()` |
| 216 | `edYe.vIHs` | func | `(i32 i32 i32) -> ()` |
| 217 | `edYe.RNLv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `edYe.KoK6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `edYe.ffQs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `edYe.ocAW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `edYe.BGT4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `edYe.rCEx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `edYe.t96v` | func | `(i32 i32) -> ()` |
| 224 | `edYe.zTXz` | func | `(i32 i32) -> ()` |
| 225 | `edYe.qC1m` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `edYe.LcJe` | func | `(i32 i32 i32 f32) -> ()` |
| 227 | `edYe.deYa` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `edYe.d77f` | func | `(i32 i32) -> ()` |
| 229 | `edYe.mbqu` | func | `(i32 i32) -> ()` |
| 230 | `edYe.yt9V` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `edYe.Jldo` | func | `(i32) -> (i32)` |
| 232 | `edYe.g7oo` | func | `(i32) -> (i32)` |
| 233 | `edYe.VyVt` | func | `(i32 i32) -> ()` |
| 234 | `edYe.F0oZ` | func | `(i32 i32 i32) -> (i32)` |
| 235 | `edYe.X5gm` | func | `(i32 i32) -> ()` |
| 236 | `edYe.jeaB` | func | `(i32 i32) -> ()` |
| 237 | `edYe.bOxR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 238 | `edYe.LpPk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 239 | `edYe.VQem` | func | `(i32 i32 i32) -> ()` |
| 240 | `edYe.Jh73` | func | `(i32 i32 i32) -> ()` |
| 241 | `edYe.YdCv` | func | `(i32 i32) -> ()` |
| 242 | `edYe.H1gq` | func | `(i32 i32) -> ()` |
| 243 | `edYe.xGmH` | func | `(i32 i32) -> ()` |
| 244 | `edYe.aY60` | func | `(i32 i32) -> ()` |
| 245 | `edYe.RfnL` | func | `(i32 i32) -> ()` |
| 246 | `edYe.g8Kr` | func | `(i32 i32) -> ()` |
| 247 | `edYe.IxgO` | func | `(i32 f32 f32) -> ()` |
| 248 | `edYe.H1Dq` | func | `(i32 f32 f32) -> ()` |
| 249 | `edYe.C91a` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `edYe.vbRI` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `edYe.eJen` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `edYe.FCbj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 253 | `edYe.BwaI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `edYe.GCFk` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 255 | `edYe.vlHK` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 256 | `edYe.Jq7s` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `edYe.KdLB` | func | `(i32 i32 i32 i32) -> ()` |
| 258 | `edYe.XpaL` | func | `(i32 i32) -> ()` |
| 259 | `edYe.A7Uk` | func | `(i32 i32) -> ()` |
| 260 | `edYe.hC2O` | func | `(i32 i32) -> ()` |
| 261 | `edYe.OsKT` | func | `(i32 i32) -> ()` |
| 262 | `edYe.YWKr` | func | `(i32 i32) -> ()` |
| 263 | `edYe.qNvO` | func | `(i32 i32) -> ()` |
| 264 | `edYe.w1b3` | func | `(i32 i32) -> ()` |
| 265 | `edYe.Iy9r` | func | `(i32 i32) -> ()` |
| 266 | `edYe.lYbr` | func | `(i32) -> (i32)` |
| 267 | `edYe.MZFu` | func | `(i32) -> (i32)` |
| 268 | `edYe.QtEm` | func | `(i32) -> (i32)` |
| 269 | `edYe.Tuuy` | func | `(i32) -> (i32)` |
| 270 | `edYe.ZeSj` | func | `(i32) -> ()` |
| 271 | `edYe.nKWH` | func | `(i32 i32 i32 i32) -> ()` |
| 272 | `edYe.UNIi` | func | `(i32) -> ()` |
| 273 | `edYe.Cqvw` | func | `(i32) -> (i32)` |
| 274 | `edYe.FURJ` | func | `(i32) -> (i32)` |
| 275 | `edYe.gpk7` | func | `(i32 i32) -> ()` |
| 276 | `edYe.Gci5` | func | `(i32) -> ()` |
| 277 | `edYe.RPhV` | func | `(i32 i32) -> ()` |
| 278 | `edYe.I2xu` | func | `(i32) -> (i32)` |
| 279 | `edYe.LtPs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `edYe.lGFH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `edYe.fvTC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `edYe.dAeZ` | func | `(i32 i32) -> (i32)` |
| 283 | `edYe.ksLG` | func | `(i32 i32) -> (i32)` |
| 284 | `edYe.OLfX` | func | `(i32 i32) -> (i32)` |
| 285 | `edYe.Cb4D` | func | `(f64) -> (i32)` |
| 286 | `edYe.p2Av` | func | `(i32 i32) -> (i32)` |
| 287 | `edYe.yV4y` | func | `(i32 i32) -> (i32)` |

## Exports

179 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `WaTQ` | func | 2452 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `o5z8` | func | 1660 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Nd9Y` | func | 2061 | `(i32) -> (i32)` |
| `VkW6` | func | 2005 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `NiTs` | func | 1606 | `(i32 i32) -> (i32)` |
| `BsE0` | func | 1167 | `(i32 i32) -> ()` |
| `pTGD` | func | 933 | `(i32 i32) -> (i32)` |
| `o1wz` | func | 2966 | `(i32) -> (i32)` |
| `DWao` | func | 1733 | `(i32 i32 i32 i32) -> (i32)` |
| `uBF0` | func | 2658 | `(i32) -> (i32)` |
| `E0RA` | func | 2670 | `(i32 i32) -> ()` |
| `vSEN` | func | 742 | `(i32 i32) -> (i32)` |
| `evce` | func | 3178 | `(i32 i32) -> (i32)` |
| `c4mi` | func | 1576 | `(i32 i32) -> (i32)` |
| `krxy` | func | 2669 | `(i32) -> (i32)` |
| `hBgD` | func | 3334 | `(i32) -> ()` |
| `xe98` | func | 2653 | `(i32) -> (i32)` |
| `OFUL` | func | 1998 | `(i32 i32) -> (i32)` |
| `Ssnt` | func | 1458 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `GavJ` | func | 2121 | `(i32 i32) -> ()` |
| `Pi6m` | func | 2166 | `(i32 f64 f64 f64) -> (i32)` |
| `vysP` | func | 1609 | `(i32 f64) -> (f64)` |
| `hkLL` | func | 2651 | `(i32) -> (i32)` |
| `nbu0` | func | 2657 | `(i32) -> (i32)` |
| `gXnW` | func | 2682 | `(i32 i32) -> (i32)` |
| `dY8S` | func | 1848 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZZHc` | func | 2666 | `(i32) -> ()` |
| `iL8m` | func | 2659 | `(i32) -> (i32)` |
| `D2fc` | func | 2773 | `(i32 i32) -> ()` |
| `GDrn` | func | 2080 | `(i32 i32 i32 i32) -> ()` |
| `aDB5` | func | 3389 | `(i32) -> (i32)` |
| `O9VM` | func | 770 | `(i32 i32 i32 i32) -> (i32)` |
| `RAvQ` | func | 2509 | `(i32 i32) -> (i32)` |
| `ni78` | func | 1803 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `FE8g` | func | 890 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `bdvd` | func | 1979 | `(i32 i32 f64 f64 f64) -> ()` |
| `edvh` | func | 3228 | `(i32) -> (i32 i32)` |
| `jEjJ` | func | 947 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `OJxS` | func | 3241 | `() -> (i32 i32)` |
| `LkMA` | func | 2680 | `(i32) -> (i32)` |
| `EdKU` | func | 2338 | `(i32 i32) -> (i32)` |
| `UKCp` | func | 3229 | `(i32) -> (i32 i32)` |
| `hutM` | func | 3218 | `(i32 i32) -> (i32 i32)` |
| `E3VO` | func | 1929 | `() -> (i32)` |
| `Q79u` | func | 695 | `(i32 i32) -> (i32)` |
| `AYHF` | func | 3271 | `(i32 i32 i32) -> ()` |
| `SbkD` | func | 3390 | `(i32) -> ()` |
| `ujit` | func | 1563 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iV4r` | func | 2755 | `(i32) -> ()` |
| `PCax` | func | 3219 | `(i32 i32) -> (i32 i32)` |
| `nvfT` | func | 3221 | `(i32 i32) -> (i32 i32)` |
| `Fg8X` | func | 707 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QXZY` | func | 1862 | `(i32 i32) -> (i32)` |
| `R1Re` | func | 2541 | `(i32 i32) -> (i32)` |
| `KkI1` | func | 2671 | `(i32) -> (i32)` |
| `AoPp` | func | 2634 | `(i32 i32) -> ()` |
| `rcPt` | func | 2079 | `(i32) -> (i32)` |
| `oJTX` | func | 1935 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `eC70` | func | 1483 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Zpob` | func | 2721 | `(i32 i32) -> ()` |
| `R2Ut` | func | 2735 | `(i32) -> ()` |
| `iHfn` | func | 2425 | `(i32 i32) -> ()` |
| `j72O` | func | 1718 | `(i32 i32 i32 i32 i32) -> ()` |
| `iP6z` | func | 3158 | `() -> ()` |
| `TE4X` | func | 2563 | `(i32) -> (f64)` |
| `LwmX` | func | 593 | `(i32 i32 i32) -> (i32)` |
| `jU5M` | func | 2635 | `(i32) -> (i32)` |
| `Xs8L` | func | 2307 | `(i32 i32) -> (i32)` |
| `GN5M` | func | 3190 | `(i32 i32) -> ()` |
| `JM7y` | func | 1516 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `oAwe` | func | 3050 | `(i32) -> (f64)` |
| `zQjz` | func | 1333 | `(i32 i32 i32) -> (i32)` |
| `KY43` | func | 3384 | `() -> (f64)` |
| `tQMu` | func | 3415 | `() -> (i32)` |
| `ZLPP` | func | 2585 | `(i32) -> (i32)` |
| `ydER` | func | 3400 | `() -> (i32)` |
| `z681` | func | 2510 | `(i32 i32) -> (i32)` |
| `m5pC` | func | 3345 | `(i32) -> ()` |
| `lixu` | func | 3217 | `(i32 i32) -> (i32 i32)` |
| `vuYE` | func | 2556 | `(i32 i32 i32 i32) -> (i32)` |
| `ZKzc` | func | 1415 | `(i32 i32 i32) -> (i32)` |
| `ZHis` | func | 2188 | `(i32 i32) -> (i32)` |
| `irLD` | func | 3272 | `(i32 i32) -> ()` |
| `MAJT` | func | 2486 | `(i32 i32 i32 i32) -> ()` |
| `InCi` | func | 792 | `(i32 i32 i32) -> (i32)` |
| `GoUO` | func | 2692 | `(i32) -> (i32)` |
| `Yh1d` | func | 3240 | `() -> (i32 i32)` |
| `EDmi` | func | 2603 | `(i32) -> (i32)` |
| `FENy` | func | 2860 | `(i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `K8lN` | func | 2656 | `(i32) -> (i32)` |
| `UgQ1` | func | 1605 | `(i32 i32) -> (i32)` |
| `b8Jf` | func | 3216 | `(i32 i32) -> (i32 i32)` |
| `J8Is` | func | 609 | `(i32 i32) -> (i32)` |
| `XLNV` | func | 3228 | `(i32) -> (i32 i32)` |
| `rZ9p` | func | 2652 | `(i32) -> (i32)` |
| `XKCl` | func | 2846 | `(i32 i32) -> ()` |
| `iy3p` | func | 3209 | `(i32 i32 i32) -> (i32 i32)` |
| `xBta` | func | 2667 | `(i32 i32 i32) -> (i32)` |
| `lssn` | func | 2187 | `(i32 i32) -> ()` |
| `tG5B` | func | 1480 | `(i32 i32) -> (i32)` |
| `HkXg` | func | 3402 | `() -> (i32)` |
| `MTyR` | func | 3343 | `(i32) -> ()` |
| `oZn1` | func | 2645 | `() -> (i32)` |
| `o1cn` | func | 2212 | `(i32 i32 f64) -> ()` |
| `qql7` | func | 3184 | `(i32 i32 i32 i32) -> (i32)` |
| `P98q` | func | 3225 | `(i32) -> (i32 i32)` |
| `awpH` | func | 2269 | `(i32) -> (i32)` |
| `IKii` | func | 440 | `(i32 f64 i32) -> (i32)` |
| `HB0O` | func | 1734 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JKEd` | func | 1674 | `(i32 i32) -> (i32)` |
| `mZSp` | func | 1592 | `(i32 i32) -> (i32)` |
| `yJx1` | func | 2456 | `(i32 i32) -> ()` |
| `CYSH` | func | 1642 | `(i32 i32 i32 i32) -> (i32)` |
| `ZzFz` | func | 3220 | `(i32 i32) -> (i32 i32)` |
| `hNWy` | func | 3031 | `(i32) -> (i32)` |
| `vEKM` | func | 1278 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `S3i2` | func | 1842 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sPio` | func | 3227 | `(i32) -> (i32 i32)` |
| `HH5W` | func | 2361 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `is8O` | func | 1399 | `(i32 i32) -> (i32)` |
| `tieL` | func | 2774 | `() -> (i32)` |
| `dR85` | func | 1279 | `(i32 i32 i32 i32) -> (i32)` |
| `UyaL` | func | 1314 | `(i32 i32 i32) -> ()` |
| `mtIP` | func | 3335 | `() -> ()` |
| `ShzW` | func | 3226 | `(i32) -> (i32 i32)` |
| `HRmR` | func | 2681 | `(i32 i32) -> (i32)` |
| `vh86` | func | 2011 | `(i32) -> ()` |
| `BJtq` | global | 1 | `` |
| `dBU2` | func | 2387 | `(i32 f64) -> (i32)` |
| `Dvyf` | global | 2 | `` |
| `ibAS` | func | 2150 | `(i32 f64) -> (i32)` |
| `bRoc` | func | 3007 | `(i32) -> ()` |
| `HjZL` | func | 1373 | `(i32 i32) -> (i32)` |
| `FRnR` | func | 1763 | `(i32) -> ()` |
| `k6Wo` | func | 2691 | `(i32) -> (i32)` |
| `ISA1` | func | 1916 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `gaI4` | func | 3263 | `(i32 i32 i32 i32) -> ()` |
| `eWYW` | func | 2668 | `(i32) -> (i32)` |
| `FGLT` | func | 2858 | `(i32 i32) -> ()` |
| `OAB4` | func | 733 | `(i32) -> (i32)` |
| `K08W` | func | 1349 | `(i32) -> (i32)` |
| `gaGU` | func | 2650 | `(i32) -> (f64)` |
| `qV6O` | func | 3239 | `() -> (i32 i32)` |
| `rR44` | func | 972 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `H4UW` | func | 1368 | `(i32) -> ()` |
| `IYn0` | func | 2972 | `(i32) -> (i32)` |
| `cqen` | func | 2665 | `(i32 i32) -> ()` |
| `oXXI` | func | 1569 | `(i32 i32 i32 i32) -> (i32)` |
| `mXIs` | func | 932 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dt7y` | func | 2654 | `(i32) -> (i32)` |
| `nEWW` | func | 2295 | `(i32 f64) -> (i32)` |
| `yxz1` | func | 2504 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `MioG` | func | 1954 | `(i32 i32 i32 i32) -> (i32)` |
| `CUnH` | func | 1357 | `(i32) -> (i32)` |
| `TfmK` | func | 2511 | `(i32 i32) -> (i32)` |
| `kFZb` | func | 2996 | `(i32) -> (i32)` |
| `boAv` | func | 3298 | `() -> (i32)` |
| `iK4y` | func | 1619 | `(i32 i32 i32) -> (i32)` |
| `hMZ3` | func | 1690 | `(i32 f64 f64 f64) -> (i32)` |
| `q4JZ` | func | 1686 | `(i32 i32) -> ()` |
| `B0cy` | func | 2986 | `(i32) -> (i32)` |
| `aViC` | func | 3215 | `(i32 i32) -> (i32 i32)` |
| `mm6R` | func | 2655 | `(i32) -> (i32)` |
| `kEMJ` | func | 732 | `(f64) -> (f64)` |
| `dq8C` | func | 3327 | `(i32 i32 i32) -> ()` |
| `zPgR` | func | 3210 | `(i32 i32 i32) -> (i32 i32)` |
| `hblm` | func | 1986 | `(i32 i32) -> ()` |
| `Dfhv` | func | 2693 | `(i32 i32) -> ()` |
| `iI9n` | func | 1524 | `(i32) -> (i32)` |
| `LvUo` | func | 3414 | `() -> (i32)` |
| `yRjy` | func | 1464 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `v20N` | func | 1459 | `(i32 f64 f64) -> (i32)` |
| `Nzlp` | func | 907 | `(i32 i32) -> (i32)` |
| `tT88` | func | 2508 | `(i32 i32) -> (i32)` |
| `PI9p` | func | 1166 | `(i32 i32) -> (i32)` |
| `XF2F` | func | 1546 | `(i32 i32 i32 i32) -> ()` |
| `gV4g` | func | 2690 | `(i32) -> (i32)` |
| `WKTY` | func | 1520 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 786 · max 786
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2108840, `i32` = i32.const 2109476

## Functions

- 3,137 bodies · 4,381,984 code bytes · avg 1.4 KB
- instruction scan: 3,137 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 169 |
| <= 64 bytes | 108 |
| <= 128 bytes | 266 |
| <= 256 bytes | 400 |
| <= 512 bytes | 750 |
| <= 1024 bytes | 634 |
| <= 2048 bytes | 442 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 99 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 199,096 | 90,109 | local.get×26539, i32.const×9941, i32.load×5678, local.set×4931, local.tee×4654 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,355 | 53,381 | local.get×14998, i32.const×6317, i32.add×3138, local.set×3030, i32.load×2955 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 136 | 65,893 | 29,839 | local.get×8698, i32.const×3755, local.set×1642, i32.add×1450, i32.load×1383 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,710 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 20,832 | 9,839 | local.get×2454, i32.load×1271, local.tee×1031, i32.const×963, end×698 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,653 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 65 | 20,635 | 9,804 | local.get×2810, i32.const×1204, local.set×567, i32.add×529, i32.load×468 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 13 | `(i32 i32 i32) -> ()` | 65 | 19,615 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 20 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 71 | 33,234 | 15,250 | local.get×4156, i32.const×1875, local.set×824, i32.load×806, i32.add×761 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,185 | 11,134 | local.get×2692, i32.const×1729, local.set×743, end×610, block×467 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 209 | `(i32 i32) -> ()` | 10 | 39,278 | 18,981 | local.get×6736, i32.load×1864, i32.const×1390, end×1207, i32.add×1074 |
| 230 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 771 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1710 | `(i32 i32) -> (i32)` | 179 | 56,173 | 20,260 | local.get×6741, i32.const×2637, i64.store×1993, i64.const×1112, i64.load×1096 |
| 2156 | `(i32 i32) -> ()` | 112 | 41,549 | 18,413 | local.get×5364, i32.const×1762, local.set×958, local.tee×779, end×705 |
| 2802 | `(i32 i32) -> ()` | 405 | 145,072 | 65,057 | local.get×18663, i32.const×8134, local.set×3864, i32.load×3160, end×2821 |
| 3083 | `(i32 i32 i32 i32) -> ()` | 135 | 26,948 | 12,234 | local.get×3613, i32.const×1360, local.tee×612, br_if×591, local.set×579 |
| 3105 | `(i32 i32) -> ()` | 157 | 35,027 | 15,597 | local.get×4403, i32.const×2007, local.set×848, local.tee×743, i32.add×693 |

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
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCame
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
| `local.get` | 585,329 |
| `i32.const` | 245,479 |
| `local.tee` | 106,553 |
| `local.set` | 103,380 |
| `i32.load` | 100,978 |
| `i32.add` | 94,234 |
| `end` | 86,496 |
| `br_if` | 70,855 |
| `i32.store` | 49,899 |
| `block` | 40,631 |
| `i64.store` | 35,107 |
| `i64.const` | 34,893 |
| `if` | 33,103 |
| `call` | 32,073 |
| `i32.sub` | 26,080 |
| `i64.load` | 25,923 |
| `br` | 25,449 |
| `i32.eqz` | 21,596 |
| `i32.and` | 18,276 |
| `select` | 18,270 |
| `i32.shl` | 17,750 |
| `i32.ne` | 17,478 |
| `i32.load8_u` | 17,462 |
| `i32.eq` | 15,586 |
| `i32.store8` | 13,770 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,137/3,137 (degraded: 0)
