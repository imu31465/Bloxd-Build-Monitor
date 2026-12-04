# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `d74n7s.47e0d8cb` · analyzed 2026-12-05T00:11:58+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.0fa43df3f6413ced4368.wasm
> 5,628,954 bytes (5.4 MB) · sha256 `de9c75def627ed13…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,613,722 → 5,628,954 bytes (+15,232)
- defined functions 3,206 → 3,214
- code bytes 4,470,700 → 4,484,961
- data bytes 1,094,608 → 1,095,569
- name-section module id `8c81f1a04a02e587.12859` → `a0645cd22858897a.12861`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,214 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,484,961 (4.3 MB) |
| Total local variables | 34,420 |
| Instructions (scanable bodies) | 2,098,648 |
| Data segments / bytes | 3,664 / 1,095,569 |
| Element segments / entries | 1 / 866 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `a0645cd22858897a.12861` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,620 | 187 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,275 | 3214 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,739 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,490,848 | 3214 |
| 11 | data | 1,125,209 | 3664 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `iu4P.XWvq` | memory | `[128..14648]` |
| 0 | `iu4P.X4km` | func | `(i32) -> (i32)` |
| 1 | `iu4P.qnWO` | func | `(i32) -> (f64)` |
| 2 | `iu4P.pFgc` | func | `() -> (i32)` |
| 3 | `iu4P.QNcn` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `iu4P.jiAq` | func | `(i32) -> ()` |
| 5 | `iu4P.vaZ5` | func | `(i32 i32) -> (i32)` |
| 6 | `iu4P.w5fl` | func | `(i32) -> (i32)` |
| 7 | `iu4P.EoC2` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `iu4P.EWwm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `iu4P.bItU` | func | `(i32) -> (i32)` |
| 10 | `iu4P.FTNC` | func | `(i32 i32) -> ()` |
| 11 | `iu4P.mSs2` | func | `(i32 i32) -> ()` |
| 12 | `iu4P.kdfM` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `iu4P.r160` | func | `(i32 i32) -> (i32)` |
| 14 | `iu4P.s6We` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `iu4P.dUyK` | func | `(i32) -> (i32)` |
| 16 | `iu4P.X2eR` | func | `(i32 i32) -> (i32)` |
| 17 | `iu4P.IeGt` | func | `(i32 i32) -> (i32)` |
| 18 | `iu4P.IAKx` | func | `(i32 i32) -> ()` |
| 19 | `iu4P.JAai` | func | `(i32) -> (i32)` |
| 20 | `iu4P.va2u` | func | `(i32) -> (i32)` |
| 21 | `iu4P.f5o6` | func | `(i32) -> (i32)` |
| 22 | `iu4P.i174` | func | `(i32 i32) -> (i32)` |
| 23 | `iu4P.sFIj` | func | `(i32 i32 i32) -> ()` |
| 24 | `iu4P.NudC` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `iu4P.J92G` | func | `(i32) -> (i32)` |
| 26 | `iu4P.wQms` | func | `(i32) -> (i32)` |
| 27 | `iu4P.yImR` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `iu4P.FmZS` | func | `(i32 i32) -> (i32)` |
| 29 | `iu4P.YS6W` | func | `(i32 i32) -> ()` |
| 30 | `iu4P.jFy7` | func | `(i32) -> (i32)` |
| 31 | `iu4P.nBNr` | func | `(i32) -> (i32)` |
| 32 | `iu4P.OTN7` | func | `(i32) -> (i32)` |
| 33 | `iu4P.GVGm` | func | `(i32) -> (i32)` |
| 34 | `iu4P.YHwR` | func | `(i32) -> (i32)` |
| 35 | `iu4P.kX0T` | func | `(i32 i32 i32) -> ()` |
| 36 | `iu4P.BMWa` | func | `(i32 i32) -> (i32)` |
| 37 | `iu4P.YMVZ` | func | `(i32) -> (i32)` |
| 38 | `iu4P.VlKu` | func | `(i32) -> (i32)` |
| 39 | `iu4P.BBay` | func | `(i32) -> ()` |
| 40 | `iu4P.xwQJ` | func | `(i32) -> (i32)` |
| 41 | `iu4P.OBHR` | func | `(i32) -> (i32)` |
| 42 | `iu4P.wMZR` | func | `(i32) -> ()` |
| 43 | `iu4P.aJg3` | func | `(i32 i32) -> (i32)` |
| 44 | `iu4P.boaA` | func | `(i32) -> ()` |
| 45 | `iu4P.zei7` | func | `(i32 i32) -> ()` |
| 46 | `iu4P.k6f4` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `iu4P.isnB` | func | `(i32) -> ()` |
| 48 | `iu4P.jrEc` | func | `(i32) -> ()` |
| 49 | `iu4P.iIWk` | func | `() -> (i32)` |
| 50 | `iu4P.qZC5` | func | `(i32 i32) -> (i32)` |
| 51 | `iu4P.oaY4` | func | `(i32 i32) -> (i32)` |
| 52 | `iu4P.BgpE` | func | `(i32) -> (i32)` |
| 53 | `iu4P.J2nq` | func | `(i32) -> (i32)` |
| 54 | `iu4P.d7oP` | func | `(i32) -> (i32)` |
| 55 | `iu4P.RrEC` | func | `(i32) -> (i32)` |
| 56 | `iu4P.gIbM` | func | `(i32) -> ()` |
| 57 | `iu4P.M28i` | func | `(i32 i32) -> (i32)` |
| 58 | `iu4P.yLDh` | func | `(i32) -> (i32)` |
| 59 | `iu4P.j2yd` | func | `(i32 i32) -> ()` |
| 60 | `iu4P.BrTB` | func | `(i32 i32) -> (i32)` |
| 61 | `iu4P.ZhSf` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `iu4P.ZADx` | func | `(i32 i32 i32) -> (i32)` |
| 63 | `iu4P.bUOc` | func | `(i32 i32 i32) -> ()` |
| 64 | `iu4P.hhdi` | func | `(i32 i32) -> ()` |
| 65 | `iu4P.g0ts` | func | `(i32) -> (i32)` |
| 66 | `iu4P.Vnho` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 67 | `iu4P.u7qK` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 68 | `iu4P.mAUO` | func | `(i32) -> ()` |
| 69 | `iu4P.PsdY` | func | `(i32 i32 i32) -> ()` |
| 70 | `iu4P.hb7U` | func | `(i32 i32) -> ()` |
| 71 | `iu4P.LmOi` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 72 | `iu4P.y3Sx` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `iu4P.Twg8` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 74 | `iu4P.DlWd` | func | `(i32 i32 f64) -> ()` |
| 75 | `iu4P.UTO4` | func | `(i32) -> (i32)` |
| 76 | `iu4P.LR99` | func | `(i32 i32) -> ()` |
| 77 | `iu4P.VhEu` | func | `(i32 i32 i32) -> ()` |
| 78 | `iu4P.QABK` | func | `(i32 i32 i32 i32) -> ()` |
| 79 | `iu4P.r2fP` | func | `(i32 i32) -> ()` |
| 80 | `iu4P.VzBq` | func | `(i32 i32 i32) -> ()` |
| 81 | `iu4P.a6qZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 82 | `iu4P.RIOw` | func | `(i32) -> ()` |
| 83 | `iu4P.hzUU` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 84 | `iu4P.ohEK` | func | `(i32 i32 i32) -> ()` |
| 85 | `iu4P.Xsa6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `iu4P.He9P` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `iu4P.InnG` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 88 | `iu4P.RVmr` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 89 | `iu4P.DbIK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `iu4P.MFkU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 91 | `iu4P.hEgE` | func | `(i32 i32 i32) -> ()` |
| 92 | `iu4P.yIw3` | func | `(i32) -> ()` |
| 93 | `iu4P.DQQi` | func | `(i32) -> (i32)` |
| 94 | `iu4P.OFEt` | func | `(i32 i32) -> (i32)` |
| 95 | `iu4P.AMdw` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `iu4P.VXE5` | func | `(i32 i32 i32) -> ()` |
| 97 | `iu4P.Ztwa` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `iu4P.m0tS` | func | `() -> (f64)` |
| 99 | `iu4P.p3EE` | func | `() -> (f64)` |
| 100 | `iu4P.mk3J` | func | `(i32 i32) -> ()` |
| 101 | `iu4P.m26r` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `iu4P.nA9W` | func | `(i32) -> (i32)` |
| 103 | `iu4P.Pz4l` | func | `(i32) -> (i32)` |
| 104 | `iu4P.SAXm` | func | `(i32) -> (i32)` |
| 105 | `iu4P.NGxU` | func | `() -> (i32)` |
| 106 | `iu4P.Os7n` | func | `() -> (i32)` |
| 107 | `iu4P.ML3n` | func | `() -> (i32)` |
| 108 | `iu4P.xTNF` | func | `() -> (i32)` |
| 109 | `iu4P.eHaE` | func | `(i32 i32) -> (i32)` |
| 110 | `iu4P.T73j` | func | `(i32) -> ()` |
| 111 | `iu4P.Z6Pt` | func | `(i32) -> (i32)` |
| 112 | `iu4P.G83K` | func | `(i32 i32) -> (i32)` |
| 113 | `iu4P.r494` | func | `() -> (f64)` |
| 114 | `iu4P.DzdQ` | func | `(i32) -> (i32)` |
| 115 | `iu4P.HfI0` | func | `(i32 i32) -> ()` |
| 116 | `iu4P.ylvN` | func | `(i32 i32) -> ()` |
| 117 | `iu4P.JVsl` | func | `(i32 i32) -> ()` |
| 118 | `iu4P.SLs9` | func | `(i32 f32) -> ()` |
| 119 | `iu4P.aFk8` | func | `(i32 f32) -> ()` |
| 120 | `iu4P.OICr` | func | `(i32 i32) -> ()` |
| 121 | `iu4P.IGMJ` | func | `(i32 i32) -> ()` |
| 122 | `iu4P.Db7B` | func | `(i32 i32) -> ()` |
| 123 | `iu4P.iwDf` | func | `(i32 i32) -> ()` |
| 124 | `iu4P.t2CU` | func | `(i32 i32 i32) -> ()` |
| 125 | `iu4P.lw2o` | func | `(i32 i32) -> (i32)` |
| 126 | `iu4P.gNVs` | func | `(i32 i32) -> ()` |
| 127 | `iu4P.snzx` | func | `(i32 i32) -> ()` |
| 128 | `iu4P.j60w` | func | `(i32 i32) -> ()` |
| 129 | `iu4P.z4xV` | func | `(i32 i32) -> ()` |
| 130 | `iu4P.vwFr` | func | `(i32 f64) -> ()` |
| 131 | `iu4P.KFeu` | func | `(i32 f64) -> ()` |
| 132 | `iu4P.QGZ8` | func | `(i32 i32) -> ()` |
| 133 | `iu4P.VcLM` | func | `(i32 i32 i32) -> ()` |
| 134 | `iu4P.I93W` | func | `(i32 i32) -> ()` |
| 135 | `iu4P.cilO` | func | `(i32 i32) -> (i32)` |
| 136 | `iu4P.MOTt` | func | `(i32 i32 i32) -> ()` |
| 137 | `iu4P.oCKx` | func | `(i32 i32 i32) -> ()` |
| 138 | `iu4P.jFIM` | func | `(i32 i32) -> (i32)` |
| 139 | `iu4P.KTh0` | func | `(i32 i32) -> (i32)` |
| 140 | `iu4P.VyXM` | func | `(i32 i32 i32) -> ()` |
| 141 | `iu4P.sZ2Z` | func | `(i32 i32 i32) -> ()` |
| 142 | `iu4P.JHQG` | func | `(i32 i32) -> (i32)` |
| 143 | `iu4P.bAfu` | func | `(i32) -> (i32)` |
| 144 | `iu4P.knti` | func | `(i32) -> (i32)` |
| 145 | `iu4P.EkYQ` | func | `(i32 i32) -> ()` |
| 146 | `iu4P.QPYz` | func | `(i32 i32) -> ()` |
| 147 | `iu4P.evVb` | func | `(i32 i32) -> ()` |
| 148 | `iu4P.w5yn` | func | `(i32 i32) -> ()` |
| 149 | `iu4P.xQHJ` | func | `(i32 i32) -> ()` |
| 150 | `iu4P.ldhm` | func | `(i32 i32) -> ()` |
| 151 | `iu4P.qahX` | func | `(i32 i32) -> ()` |
| 152 | `iu4P.LUSp` | func | `(i32 f64) -> ()` |
| 153 | `iu4P.D8zw` | func | `(i32 i32) -> ()` |
| 154 | `iu4P.sord` | func | `(i32 i32) -> ()` |
| 155 | `iu4P.ZCod` | func | `(i32 i32) -> ()` |
| 156 | `iu4P.EJCs` | func | `(i32 i32) -> ()` |
| 157 | `iu4P.ZAht` | func | `(i32 i32) -> ()` |
| 158 | `iu4P.ne6i` | func | `(i32 i32) -> ()` |
| 159 | `iu4P.Y9Zn` | func | `(i32 i32) -> ()` |
| 160 | `iu4P.mEiN` | func | `(i32 i32) -> ()` |
| 161 | `iu4P.hqvy` | func | `(i32 i32) -> ()` |
| 162 | `iu4P.U9eO` | func | `(i32 i32 i32) -> ()` |
| 163 | `iu4P.J8XV` | func | `(i32 i32 i32) -> ()` |
| 164 | `iu4P.odpY` | func | `(i32 i32) -> (i32)` |
| 165 | `iu4P.cJAw` | func | `(i32 i32) -> (i32)` |
| 166 | `iu4P.O9IO` | func | `(i32 i32) -> ()` |
| 167 | `iu4P.JhDw` | func | `(i32 i32) -> ()` |
| 168 | `iu4P.KPQt` | func | `(i32 f64) -> ()` |
| 169 | `iu4P.YguF` | func | `(i32 i32) -> ()` |
| 170 | `iu4P.wnGb` | func | `(i32 i32) -> ()` |
| 171 | `iu4P.WE94` | func | `(i32 i32) -> ()` |
| 172 | `iu4P.m5bT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `iu4P.x1OC` | func | `(i32 f64) -> ()` |
| 174 | `iu4P.yy4Q` | func | `(i32 f64) -> ()` |
| 175 | `iu4P.xRSy` | func | `(i32 f64) -> ()` |
| 176 | `iu4P.egKK` | func | `(i32 f64) -> ()` |
| 177 | `iu4P.GRNm` | func | `(i32 i32) -> ()` |
| 178 | `iu4P.qBsS` | func | `(i32 i32) -> ()` |
| 179 | `iu4P.HgEm` | func | `(i32 i32) -> ()` |
| 180 | `iu4P.hzN0` | func | `(i32 i32) -> ()` |
| 181 | `iu4P.GwLe` | func | `(i32 i32) -> ()` |
| 182 | `iu4P.jMyW` | func | `(i32 i32 i32) -> ()` |
| 183 | `iu4P.sMML` | func | `(i32 i32) -> ()` |
| 184 | `iu4P.wy6A` | func | `(i32 f32) -> ()` |
| 185 | `iu4P.AZ0v` | func | `(i32 i32) -> ()` |
| 186 | `iu4P.z7UD` | func | `(i32 i32) -> ()` |
| 187 | `iu4P.ocs1` | func | `(i32 i32) -> ()` |
| 188 | `iu4P.EQbv` | func | `(i32 i32) -> ()` |
| 189 | `iu4P.lBVB` | func | `(i32 i32) -> ()` |
| 190 | `iu4P.IOs6` | func | `(i32 i32) -> ()` |
| 191 | `iu4P.LdQB` | func | `(i32 i32) -> ()` |
| 192 | `iu4P.DQgI` | func | `(i32 i32) -> ()` |
| 193 | `iu4P.ILRB` | func | `(i32 i32) -> ()` |
| 194 | `iu4P.v646` | func | `(i32 i32) -> ()` |
| 195 | `iu4P.oBvR` | func | `(i32 i32) -> ()` |
| 196 | `iu4P.dhRj` | func | `(i32 i32) -> ()` |
| 197 | `iu4P.GEDb` | func | `(i32 i32) -> (i32)` |
| 198 | `iu4P.UzMo` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `iu4P.Hgyt` | func | `(i32 i32) -> ()` |
| 200 | `iu4P.u2Cj` | func | `(i32 i32 i32) -> ()` |
| 201 | `iu4P.LI7O` | func | `(i32 i32) -> (i32)` |
| 202 | `iu4P.FsVO` | func | `(i32) -> (i32)` |
| 203 | `iu4P.oeQ3` | func | `(i32 i32) -> ()` |
| 204 | `iu4P.JdNH` | func | `(i32 i32) -> ()` |
| 205 | `iu4P.kkY0` | func | `(i32 i32) -> ()` |
| 206 | `iu4P.wBcn` | func | `(i32 i32) -> ()` |
| 207 | `iu4P.fyB7` | func | `(i32 i32) -> ()` |
| 208 | `iu4P.eV0A` | func | `(i32 i32) -> ()` |
| 209 | `iu4P.L9Fz` | func | `(i32 i32) -> ()` |
| 210 | `iu4P.fHCM` | func | `(i32 i32) -> ()` |
| 211 | `iu4P.izv4` | func | `(i32) -> (i32)` |
| 212 | `iu4P.ufp1` | func | `(i32 i32 i32) -> ()` |
| 213 | `iu4P.eUyX` | func | `(i32 i32) -> ()` |
| 214 | `iu4P.sp5K` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `iu4P.EiZn` | func | `(i32 i32) -> ()` |
| 216 | `iu4P.jYts` | func | `(i32) -> ()` |
| 217 | `iu4P.eRZs` | func | `(i32 i32) -> ()` |
| 218 | `iu4P.BPmD` | func | `(i32) -> (i32)` |
| 219 | `iu4P.RAlu` | func | `(i32 i32 i32) -> ()` |
| 220 | `iu4P.wzjE` | func | `(i32 i32) -> ()` |
| 221 | `iu4P.BQsY` | func | `(i32 i32) -> ()` |
| 222 | `iu4P.CGDH` | func | `(i32 i32) -> ()` |
| 223 | `iu4P.dMrw` | func | `(i32 i32) -> ()` |
| 224 | `iu4P.Agoq` | func | `(i32 i32) -> (i32)` |
| 225 | `iu4P.FiMl` | func | `(i32 i32) -> ()` |
| 226 | `iu4P.p5IX` | func | `(i32 i32) -> ()` |
| 227 | `iu4P.V2XL` | func | `(i32 i32) -> ()` |
| 228 | `iu4P.jYZs` | func | `(i32 i32) -> ()` |
| 229 | `iu4P.MQQU` | func | `(i32 i32) -> ()` |
| 230 | `iu4P.YOC1` | func | `(i32 i32) -> ()` |
| 231 | `iu4P.VzHa` | func | `(i32 i32) -> ()` |
| 232 | `iu4P.FhUO` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `iu4P.kHGX` | func | `(i32) -> (i32)` |
| 234 | `iu4P.tNsZ` | func | `(i32) -> ()` |
| 235 | `iu4P.X7jF` | func | `(i32 f64) -> ()` |
| 236 | `iu4P.tRry` | func | `(i32 i32) -> ()` |
| 237 | `iu4P.ilC6` | func | `(i32 i32) -> ()` |
| 238 | `iu4P.bh9b` | func | `(i32 i32 i32) -> ()` |
| 239 | `iu4P.Lggp` | func | `(i32 i32) -> (i32)` |
| 240 | `iu4P.F7it` | func | `(i32 i32) -> ()` |
| 241 | `iu4P.HDla` | func | `(i32 i32) -> ()` |
| 242 | `iu4P.tYti` | func | `(i32 i32) -> ()` |
| 243 | `iu4P.mZu0` | func | `(i32 i32 i32) -> ()` |
| 244 | `iu4P.KToG` | func | `(i32 i32) -> ()` |
| 245 | `iu4P.sEuY` | func | `(i32 i32) -> ()` |
| 246 | `iu4P.ucS7` | func | `(i32 i32) -> ()` |
| 247 | `iu4P.KY0z` | func | `(i32 i32 i32) -> ()` |
| 248 | `iu4P.y3TY` | func | `(i32 i32) -> ()` |
| 249 | `iu4P.WUvy` | func | `(i32 i32) -> ()` |
| 250 | `iu4P.rU7R` | func | `(i32 i32 i32) -> ()` |
| 251 | `iu4P.WtsM` | func | `(i32 i32) -> (i32)` |
| 252 | `iu4P.n6FU` | func | `(i32 i32) -> ()` |
| 253 | `iu4P.ILhc` | func | `(i32 i32 i32) -> ()` |
| 254 | `iu4P.aguU` | func | `(i32 i32) -> ()` |
| 255 | `iu4P.ekU0` | func | `(i32 f64) -> ()` |
| 256 | `iu4P.DULy` | func | `(i32 i32) -> ()` |
| 257 | `iu4P.eBXl` | func | `(i32 f64) -> ()` |
| 258 | `iu4P.ArTZ` | func | `(i32 i32 i32) -> ()` |
| 259 | `iu4P.A28b` | func | `(i32 i32) -> ()` |
| 260 | `iu4P.M7oS` | func | `(i32 i32 i32) -> ()` |
| 261 | `iu4P.MTel` | func | `(i32 i32) -> ()` |
| 262 | `iu4P.NYHz` | func | `(i32 i32) -> ()` |
| 263 | `iu4P.CUtZ` | func | `(i32 i32) -> ()` |
| 264 | `iu4P.v0MT` | func | `(i32 i32 i32) -> ()` |
| 265 | `iu4P.wtuv` | func | `(i32 i32) -> ()` |
| 266 | `iu4P.o7TA` | func | `(i32 i32) -> ()` |
| 267 | `iu4P.Ckrw` | func | `(i32 i32) -> ()` |
| 268 | `iu4P.bKKz` | func | `(i32 i32) -> ()` |
| 269 | `iu4P.i0NO` | func | `(i32 f32) -> ()` |
| 270 | `iu4P.rCgG` | func | `(i32 f32) -> ()` |
| 271 | `iu4P.ehcA` | func | `(i32 i32) -> ()` |
| 272 | `iu4P.kqj8` | func | `(i32 i32) -> ()` |
| 273 | `iu4P.pWT0` | func | `(i32 i32) -> ()` |
| 274 | `iu4P.EL54` | func | `(i32 i32) -> ()` |
| 275 | `iu4P.ofNz` | func | `(i32 i32) -> ()` |
| 276 | `iu4P.N9w2` | func | `(i32 i32) -> ()` |
| 277 | `iu4P.vMtB` | func | `(i32 i32) -> ()` |
| 278 | `iu4P.YBr9` | func | `(i32 i32) -> ()` |
| 279 | `iu4P.I3LE` | func | `(i32 i32) -> ()` |
| 280 | `iu4P.qu3z` | func | `(i32 i32) -> ()` |
| 281 | `iu4P.UjQi` | func | `(i32 i32) -> ()` |
| 282 | `iu4P.H4I6` | func | `(i32 i32) -> ()` |
| 283 | `iu4P.wVG6` | func | `(i32 i32) -> ()` |
| 284 | `iu4P.DEYg` | func | `(i32 i32) -> ()` |
| 285 | `iu4P.iFuC` | func | `(i32 i32) -> ()` |
| 286 | `iu4P.pLwP` | func | `(i32 i32) -> ()` |
| 287 | `iu4P.ug64` | func | `(i32 i32) -> ()` |
| 288 | `iu4P.qtld` | func | `(i32 i32) -> ()` |
| 289 | `iu4P.KaSq` | func | `(i32 i32 i32) -> ()` |
| 290 | `iu4P.nJkJ` | func | `(i32 i32 i32) -> ()` |
| 291 | `iu4P.kYWW` | func | `(i32 i32) -> ()` |
| 292 | `iu4P.YvBA` | func | `(i32 i32) -> ()` |
| 293 | `iu4P.qoWs` | func | `(i32 i32) -> ()` |
| 294 | `iu4P.V6th` | func | `(i32 i32) -> ()` |
| 295 | `iu4P.v11W` | func | `(i32 i32) -> ()` |
| 296 | `iu4P.gJM6` | func | `(i32 i32) -> ()` |
| 297 | `iu4P.nIrI` | func | `(i32 i32) -> ()` |
| 298 | `iu4P.mc3H` | func | `(i32 i32) -> ()` |
| 299 | `iu4P.OvDh` | func | `(i32 i32) -> ()` |
| 300 | `iu4P.l49q` | func | `(i32 i32) -> ()` |
| 301 | `iu4P.SWpb` | func | `(i32 i32) -> ()` |
| 302 | `iu4P.ZsmH` | func | `(i32 i32) -> (i32)` |
| 303 | `iu4P.AojH` | func | `(i32 i32) -> ()` |
| 304 | `iu4P.XAXu` | func | `(i32 i32 i32) -> ()` |
| 305 | `iu4P.Qt6j` | func | `(i32 i32) -> ()` |
| 306 | `iu4P.l45i` | func | `(i32 i32) -> ()` |
| 307 | `iu4P.E314` | func | `(i32 i32) -> ()` |
| 308 | `iu4P.AQub` | func | `(i32 i32 i32) -> ()` |
| 309 | `iu4P.pB5U` | func | `(i32 i32) -> (i32)` |
| 310 | `iu4P.AFuV` | func | `(i32 i32 i32) -> ()` |
| 311 | `iu4P.Yhkw` | func | `(i32 i32 i32) -> ()` |
| 312 | `iu4P.piGx` | func | `(i32 i32) -> ()` |
| 313 | `iu4P.Qg9K` | func | `(i32 i32) -> ()` |
| 314 | `iu4P.MmAG` | func | `(i32 i32) -> ()` |
| 315 | `iu4P.AluB` | func | `(i32 i32) -> ()` |
| 316 | `iu4P.Vn2q` | func | `(i32 i32) -> (i32)` |
| 317 | `iu4P.gpJ8` | func | `(i32) -> (i32)` |
| 318 | `iu4P.HcM4` | func | `(i32) -> (i32)` |
| 319 | `iu4P.NXZL` | func | `(i32) -> (i32)` |
| 320 | `iu4P.FQsb` | func | `(i32) -> (i32)` |
| 321 | `iu4P.OTfc` | func | `(i32) -> (i32)` |
| 322 | `iu4P.dlQb` | func | `(i32) -> (i32)` |
| 323 | `iu4P.CRfC` | func | `(i32) -> (i32)` |
| 324 | `iu4P.kLxO` | func | `(i32) -> (i32)` |
| 325 | `iu4P.QkVX` | func | `(i32) -> (i32)` |
| 326 | `iu4P.Ax0N` | func | `(i32) -> (i32)` |
| 327 | `iu4P.k6FV` | func | `(i32) -> (i32)` |
| 328 | `iu4P.fmmE` | func | `(i32) -> (i32)` |
| 329 | `iu4P.tq4A` | func | `(i32) -> (i32)` |
| 330 | `iu4P.fomp` | func | `(i32) -> (i32)` |
| 331 | `iu4P.W8eA` | func | `(i32) -> (f64)` |
| 332 | `iu4P.EeE4` | func | `(i32) -> (f64)` |
| 333 | `iu4P.N0bU` | func | `(i32) -> (i32)` |
| 334 | `iu4P.uFxN` | func | `(i32) -> (f64)` |
| 335 | `iu4P.ZiCT` | func | `(i32) -> (i32)` |
| 336 | `iu4P.o9dJ` | func | `(i32) -> (i32)` |
| 337 | `iu4P.jKcH` | func | `(i32) -> (i32)` |
| 338 | `iu4P.vfPD` | func | `(i32) -> (i32)` |
| 339 | `iu4P.a6Y9` | func | `(i32) -> (i32)` |
| 340 | `iu4P.hztV` | func | `(i32) -> (i32)` |
| 341 | `iu4P.CINH` | func | `(i32) -> (i32)` |
| 342 | `iu4P.kY2E` | func | `(i32) -> (i32)` |
| 343 | `iu4P.zqJL` | func | `(i32) -> (i32)` |
| 344 | `iu4P.g3U1` | func | `(i32) -> (i32)` |
| 345 | `iu4P.BTty` | func | `(i32) -> (i32)` |
| 346 | `iu4P.GlhU` | func | `(i32) -> (i32)` |
| 347 | `iu4P.lA9Q` | func | `(i32) -> (i32)` |
| 348 | `iu4P.geVM` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `iu4P.uukf` | func | `() -> (i32)` |
| 350 | `iu4P.IkI9` | func | `(i32 i32) -> ()` |
| 351 | `iu4P.MMF0` | func | `(i32 i32 i32) -> ()` |
| 352 | `iu4P.Oblk` | func | `(i32 i32 i32) -> ()` |
| 353 | `iu4P.INzJ` | func | `(i32 i32) -> (i32)` |
| 354 | `iu4P.Pgjp` | func | `(i32) -> (i32)` |
| 355 | `iu4P.x5ao` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `iu4P.c5vM` | func | `(i32) -> ()` |
| 357 | `iu4P.JoCL` | func | `(i32) -> (i32)` |
| 358 | `iu4P.rvSd` | func | `(i32 i32) -> ()` |
| 359 | `iu4P.dGj0` | func | `(i32) -> (i32)` |
| 360 | `iu4P.lglh` | func | `(i32) -> (i32)` |
| 361 | `iu4P.Yy3V` | func | `(i32) -> (i32)` |
| 362 | `iu4P.Om06` | func | `(i32) -> (i32)` |
| 363 | `iu4P.k5lt` | func | `(i32) -> (i32)` |
| 364 | `iu4P.avQD` | func | `(i32 i32) -> ()` |
| 365 | `iu4P.wz1p` | func | `(i32 i32) -> ()` |
| 366 | `iu4P.Ya9f` | func | `(i32 i32) -> ()` |
| 367 | `iu4P.AIJL` | func | `(i32 i32) -> ()` |
| 368 | `iu4P.GXyr` | func | `(i32 i32) -> ()` |
| 369 | `iu4P.WwYq` | func | `(i32 i32) -> ()` |
| 370 | `iu4P.OLIv` | func | `(i32 i32) -> ()` |
| 371 | `iu4P.DA1B` | func | `(i32 i32 i32) -> ()` |
| 372 | `iu4P.EbUg` | func | `(i32 i32) -> ()` |
| 373 | `iu4P.OOzB` | func | `(i32 i32) -> (i32)` |
| 374 | `iu4P.iSu1` | func | `(i32) -> (i32)` |
| 375 | `iu4P.VSKi` | func | `(i32) -> (i32)` |
| 376 | `iu4P.Q1qF` | func | `(i32 i32) -> ()` |
| 377 | `iu4P.l14r` | func | `(i32) -> (i32)` |
| 378 | `iu4P.jyhP` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `iu4P.OzGr` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `iu4P.lMka` | func | `(i32 i32) -> ()` |
| 381 | `iu4P.nihP` | func | `(i32) -> (i32)` |
| 382 | `iu4P.w7R8` | func | `(i32) -> (i32)` |
| 383 | `iu4P.iRLt` | func | `(i32) -> (i32)` |
| 384 | `iu4P.eaad` | func | `(i32) -> (i32)` |
| 385 | `iu4P.HcsI` | func | `(i32) -> (i32)` |
| 386 | `iu4P.iorx` | func | `(i32) -> (i32)` |
| 387 | `iu4P.MFvr` | func | `(i32 i32) -> ()` |
| 388 | `iu4P.OeuV` | func | `(i32 i32) -> (i32)` |
| 389 | `iu4P.jgNE` | func | `(i32 i32) -> (i32)` |
| 390 | `iu4P.STe2` | func | `(i32 i32) -> (i32)` |
| 391 | `iu4P.MXWf` | func | `(i32 i32) -> (i32)` |
| 392 | `iu4P.vwJ2` | func | `(i32 i32) -> (i32)` |
| 393 | `iu4P.s8FL` | func | `(i32 i32) -> (i32)` |
| 394 | `iu4P.AtMe` | func | `(f64) -> (i32)` |
| 395 | `iu4P.XvwC` | func | `(i32 i32) -> (i32)` |
| 396 | `iu4P.Mnak` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Fygm` | global | 1 | `` |
| `LXDR` | func | 2117 | `(i32 i32 f64 f64 f64) -> ()` |
| `ctCp` | func | 1739 | `(i32 i32) -> (i32)` |
| `qgml` | func | 2882 | `() -> (i32)` |
| `FXkt` | func | 2253 | `(i32 i32) -> ()` |
| `ThTU` | func | 760 | `(i32 i32) -> (i32)` |
| `a555` | func | 3403 | `(i32) -> (i32 i32)` |
| `fn2Y` | func | 1457 | `(i32 i32 i32) -> (i32)` |
| `maWC` | func | 1978 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zFZg` | func | 2689 | `(i32 i32 i32 i32) -> (i32)` |
| `qSCj` | func | 2390 | `(i32) -> (i32)` |
| `MeFz` | func | 696 | `(i32 i32 i32) -> (i32)` |
| `Qaiw` | func | 1865 | `(i32 i32 i32 i32) -> (i32)` |
| `vQre` | func | 3378 | `(i32 i32 i32) -> (i32 i32)` |
| `qh2y` | func | 2794 | `(i32) -> (i32)` |
| `JpAk` | func | 2774 | `(i32) -> (i32)` |
| `Pm9U` | func | 2881 | `(i32) -> ()` |
| `RDON` | func | 2791 | `(i32) -> (i32)` |
| `fqlm` | func | 805 | `(i32 i32) -> (i32)` |
| `dbcl` | func | 1651 | `() -> (i32)` |
| `e7es` | func | 1585 | `(i32 f64 f64) -> (i32)` |
| `S1zL` | func | 1035 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `K2Hu` | func | 3391 | `(i32 i32) -> (i32 i32)` |
| `epBW` | func | 2792 | `(i32) -> (i32)` |
| `awva` | func | 997 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ecTq` | func | 3386 | `(i32 i32) -> (i32 i32)` |
| `HGxh` | func | 1753 | `(i32 i32 i32) -> (i32)` |
| `CLqx` | func | 2787 | `(i32) -> (f64)` |
| `yFzk` | func | 2824 | `(i32 i32) -> (i32)` |
| `oAje` | func | 2793 | `(i32) -> (i32)` |
| `V57c` | func | 1358 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HUxk` | func | 2124 | `(i32 i32) -> ()` |
| `S3oU` | func | 2991 | `(i32 i32) -> ()` |
| `BcCn` | func | 2342 | `(i32 i32) -> (i32)` |
| `nGhR` | func | 2773 | `(i32 i32) -> ()` |
| `vxYj` | func | 2813 | `(i32) -> (i32)` |
| `JYrJ` | func | 3324 | `() -> ()` |
| `Bh4A` | func | 1809 | `(i32 i32) -> (i32)` |
| `PElC` | func | 1722 | `(i32 i32) -> (i32)` |
| `xoNu` | func | 3190 | `(i32) -> (i32)` |
| `FCVw` | func | 2861 | `(i32 i32) -> ()` |
| `rXuy` | func | 1407 | `(i32 i32 i32 i32) -> (i32)` |
| `IwhP` | func | 1674 | `(i32 i32 i32 i32) -> ()` |
| `PreT` | func | 1740 | `(i32 i32) -> (i32)` |
| `j1CI` | func | 3415 | `() -> (i32 i32)` |
| `HOm5` | func | 3478 | `() -> (i32)` |
| `BuZG` | func | 1295 | `(i32 i32) -> (i32)` |
| `mAtB` | func | 3399 | `(i32) -> (i32 i32)` |
| `jHwX` | func | 3345 | `(i32 i32) -> (i32)` |
| `sV27` | func | 2298 | `(i32 f64 f64 f64) -> (i32)` |
| `dVMx` | func | 2833 | `(i32) -> (i32)` |
| `rVbC` | func | 3389 | `(i32 i32) -> (i32 i32)` |
| `o7L2` | func | 1497 | `(i32 i32) -> (i32)` |
| `KZso` | func | 853 | `(i32 i32) -> (i32)` |
| `eGbr` | func | 2674 | `(i32 i32) -> (i32)` |
| `b0tK` | func | 1069 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zfCp` | func | 2213 | `(i32 i32 i32 i32) -> ()` |
| `SktW` | func | 1614 | `(i32 i32) -> (i32)` |
| `vZJr` | func | 2812 | `(i32) -> (i32)` |
| `Rb0B` | func | 3165 | `(i32) -> ()` |
| `MKmv` | func | 3378 | `(i32 i32 i32) -> (i32 i32)` |
| `gZBI` | func | 2422 | `(i32 i32) -> (i32)` |
| `EXvK` | func | 2547 | `(i32 f64) -> (i32)` |
| `Mfoe` | func | 2318 | `(i32 i32) -> ()` |
| `gDtZ` | func | 1742 | `(i32 f64) -> (f64)` |
| `zvWJ` | func | 1643 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `dolc` | func | 3390 | `(i32 i32) -> (i32 i32)` |
| `tXUD` | func | 3417 | `() -> (i32 i32)` |
| `pLcy` | func | 2636 | `(i32 i32) -> (i32)` |
| `QNe2` | func | 2281 | `(i32 f64) -> (i32)` |
| `Q1im` | func | 1296 | `(i32 i32) -> ()` |
| `R8eU` | func | 1036 | `(i32 i32) -> (i32)` |
| `YqPP` | func | 2740 | `(i32) -> (i32)` |
| `bNIE` | func | 1055 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `t6ha` | func | 3117 | `(i32) -> (i32)` |
| `iN5Z` | func | 903 | `(i32 i32 i32) -> (i32)` |
| `QkmU` | func | 1521 | `(i32) -> ()` |
| `Iox8` | func | 2719 | `(i32) -> (i32)` |
| `LpjI` | func | 3401 | `(i32) -> (i32 i32)` |
| `PBkw` | func | 888 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `jXjD` | func | 2897 | `(i32) -> ()` |
| `rXQV` | func | 2148 | `(i32) -> ()` |
| `GZzT` | func | 3570 | `(i32) -> (i32)` |
| `NfbH` | func | 3377 | `(i32 i32 i32) -> (i32 i32)` |
| `FxoB` | func | 2066 | `() -> (i32)` |
| `ENEy` | func | 3006 | `(i32 i32) -> ()` |
| `LAUJ` | func | 3402 | `(i32) -> (i32 i32)` |
| `uaNN` | func | 1438 | `(i32 i32) -> (i32)` |
| `mcep` | func | 2135 | `(i32 i32) -> (i32)` |
| `ZefY` | func | 2212 | `(i32) -> (i32)` |
| `YRo6` | func | 1986 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Gg2M` | func | 1458 | `(i32 i32 i32) -> ()` |
| `mHUL` | func | 3519 | `(i32) -> ()` |
| `cpnP` | func | 2660 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `eUdV` | func | 2825 | `(i32 i32) -> (i32)` |
| `Vjp8` | func | 2919 | `() -> (i32)` |
| `hrPC` | func | 3597 | `() -> (i32)` |
| `hL5A` | func | 2796 | `(i32) -> (i32)` |
| `UzVM` | func | 1591 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `MyZs` | func | 1537 | `(i32 i32 i32) -> (i32)` |
| `R94E` | func | 1475 | `(i32) -> (i32)` |
| `CRQd` | func | 2141 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `A7hX` | func | 3509 | `(i32 i32 i32) -> ()` |
| `jeTN` | func | 549 | `(i32 f64 i32) -> (i32)` |
| `FgR1` | func | 3440 | `(i32 i32 i32 i32) -> ()` |
| `OFzz` | func | 2918 | `(i32 i32) -> ()` |
| `ojKb` | func | 2823 | `(i32) -> (i32)` |
| `Vhyy` | func | 2546 | `(i32 i32) -> ()` |
| `ua6T` | func | 3143 | `(i32) -> (i32)` |
| `SNIo` | global | 2 | `` |
| `y19Q` | func | 2795 | `(i32) -> (i32)` |
| `TIVg` | func | 883 | `(i32 i32 i32 i32) -> (i32)` |
| `v7DG` | func | 2091 | `(i32 i32 i32 i32) -> (i32)` |
| `WQpR` | func | 2637 | `(i32 i32) -> (i32)` |
| `S8SY` | func | 1584 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ZFB1` | func | 3398 | `(i32) -> (i32 i32)` |
| `DG9G` | func | 1708 | `(i32 i32) -> (i32)` |
| `O0ZZ` | func | 3449 | `(i32 i32 i32) -> (i32)` |
| `WxRS` | func | 2461 | `(i32 i32) -> (i32)` |
| `Q9TK` | func | 1484 | `(i32) -> (i32)` |
| `SsEB` | func | 3154 | `(i32) -> (i32)` |
| `vTkz` | func | 1822 | `(i32 i32) -> ()` |
| `gsWS` | func | 2809 | `(i32) -> ()` |
| `pnZB` | func | 3593 | `(f64) -> (f64)` |
| `kzh2` | func | 3521 | `() -> ()` |
| `e25t` | func | 3400 | `(i32) -> (i32 i32)` |
| `vwcM` | func | 2577 | `(i32 i32) -> ()` |
| `QfuY` | func | 3352 | `(i32 i32 i32 i32) -> (i32)` |
| `xPe8` | func | 3608 | `(i32) -> ()` |
| `a61L` | func | 2612 | `(i32 i32 i32 i32) -> ()` |
| `jYj4` | func | 2487 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TmpH` | func | 2634 | `(i32 i32) -> (i32)` |
| `payq` | func | 2789 | `(i32) -> (i32)` |
| `oqFu` | func | 2832 | `(i32) -> (i32)` |
| `IaT0` | func | 1523 | `(i32 i32) -> (i32)` |
| `bFgH` | func | 2194 | `(i32) -> (i32)` |
| `OOVx` | func | 2814 | `(i32 i32) -> ()` |
| `w1lY` | func | 2788 | `(i32) -> (i32)` |
| `UiO1` | func | 844 | `(i32) -> (i32)` |
| `TVFW` | func | 2815 | `(i32) -> (i32)` |
| `IFx5` | func | 2790 | `(i32) -> (i32)` |
| `gM2G` | func | 3416 | `() -> (i32 i32)` |
| `WbN6` | func | 2056 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `rYVx` | func | 725 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kkvR` | func | 3451 | `(i32 i32 i32) -> ()` |
| `FIQO` | func | 2000 | `(i32 i32) -> (i32)` |
| `dxJA` | func | 1701 | `(i32 i32 i32 i32) -> (i32)` |
| `YdoX` | func | 820 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oGYs` | func | 3378 | `(i32 i32 i32) -> (i32 i32)` |
| `I9Hs` | func | 3358 | `(i32 i32) -> ()` |
| `Mvut` | func | 1937 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Dwtv` | func | 1773 | `(i32 i32 i32 i32) -> (i32)` |
| `PGrD` | func | 3598 | `() -> (i32)` |
| `vOLC` | func | 3566 | `() -> (f64)` |
| `ElUF` | func | 3388 | `(i32 i32) -> (i32 i32)` |
| `quDi` | func | 2073 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `BDMJ` | func | 2635 | `(i32 i32) -> (i32)` |
| `J3d5` | func | 3571 | `(i32) -> ()` |
| `Jj4K` | func | 2411 | `(i32 f64) -> (i32)` |
| `SF6H` | func | 2808 | `(i32 i32) -> ()` |
| `RIit` | func | 3126 | `(i32) -> (i32)` |
| `T0JT` | func | 3387 | `(i32 i32) -> (i32 i32)` |
| `S76J` | func | 1895 | `(i32) -> ()` |
| `idXh` | func | 1406 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `GxBP` | func | 3378 | `(i32 i32 i32) -> (i32 i32)` |
| `USd0` | func | 1826 | `(i32 f64 f64 f64) -> (i32)` |
| `memory` | memory | 0 | `` |
| `wAz0` | func | 3385 | `(i32 i32) -> (i32 i32)` |
| `SrJH` | func | 1413 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `qbnR` | func | 1655 | `(i32) -> (i32)` |
| `q2ry` | func | 1695 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LDzX` | func | 2834 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 867 · max 867
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2306432, `i32` = i32.const 2307044

## Functions

- 3,214 bodies · 4,484,961 code bytes · avg 1.4 KB
- instruction scan: 3,214 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 115 |
| <= 128 bytes | 292 |
| <= 256 bytes | 421 |
| <= 512 bytes | 741 |
| <= 1024 bytes | 645 |
| <= 2048 bytes | 450 |
| <= 4096 bytes | 197 |
| <= 8192 bytes | 103 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 195,494 | 88,821 | local.get×26182, i32.const×9882, i32.load×5643, local.set×4869, local.tee×4573 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 152 | 108,586 | 52,402 | local.get×14796, i32.const×6193, i32.add×3117, local.set×2979, i32.load×2902 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 93,079 | 41,635 | local.get×12616, i32.const×5242, local.set×2310, i32.load×2014, i32.add×1970 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32 i32) -> ()` | 66 | 33,932 | 15,086 | local.get×4340, i32.const×2064, i32.load×944, i32.add×684, local.tee×671 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 41,623 | 19,707 | local.get×5136, i32.const×2290, local.tee×1175, i32.add×1056, local.set×993 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 24,520 | 11,581 | local.get×3372, i32.const×1412, local.set×676, i32.load×513, br_if×510 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,379 | 8,428 | local.get×3135, i32.const×974, i64.store×913, i32.store×655, i64.const×546 |
| 21 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 22 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 30,384 | 14,278 | local.get×4096, i32.const×2061, i32.add×825, local.set×803, end×633 |
| 58 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,349 | 10,834 | local.get×3280, i32.const×1106, local.set×626, i32.load×542, br_if×488 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 216 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 239 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 784 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1068 | `(i32 i32) -> (i32)` | 45 | 22,188 | 8,548 | local.get×2691, i32.const×989, i64.store×623, i32.load×411, local.set×395 |
| 1738 | `(i32 i32) -> (i32)` | 180 | 53,835 | 19,510 | local.get×6499, i32.const×2535, i64.store×1917, i64.const×1072, i64.load×1060 |
| 2171 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2859 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 3158 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3178 | `(i32 i32) -> ()` | 146 | 34,411 | 15,292 | local.get×4289, i32.const×1997, local.set×814, local.tee×744, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
ue:keydownkeyupmousedownmouseuptouchstarttouchendotherMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyA
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
targetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(transparentaliceblueantiquewhitea
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
R8UnormR8SnormR8UintR8SintR16UintR16SintR16UnormR16SnormR16FloatRg8UnormRg8SnormRg8UintRg8SintR32UintR32SintR32FloatRg16UintRg16SintRg16UnormRg16SnormRg16FloatRgba8UnormRgba8UnormSrgbRgba8SnormRgba8Ui
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 600,805 |
| `i32.const` | 252,629 |
| `local.tee` | 109,737 |
| `local.set` | 105,747 |
| `i32.load` | 102,450 |
| `i32.add` | 96,430 |
| `end` | 87,758 |
| `br_if` | 70,425 |
| `i32.store` | 51,621 |
| `block` | 41,054 |
| `i64.store` | 36,953 |
| `i64.const` | 34,959 |
| `if` | 33,767 |
| `call` | 33,709 |
| `i64.load` | 27,381 |
| `i32.sub` | 26,788 |
| `br` | 25,748 |
| `i32.eqz` | 21,217 |
| `select` | 18,703 |
| `i32.and` | 18,258 |
| `i32.shl` | 17,739 |
| `i32.load8_u` | 17,584 |
| `i32.ne` | 17,411 |
| `i32.eq` | 15,370 |
| `i32.store8` | 14,737 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,214/3,214 (degraded: 0)
