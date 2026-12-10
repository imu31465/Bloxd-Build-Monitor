# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `hvkwon.28d2233f` · analyzed 2026-12-10T19:50:43+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.fd1e217ebcb5444f536a.wasm
> 5,210,713 bytes (5.0 MB) · sha256 `36d6f512a975ea1a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `14178a8d928d9511.11165` → `3502c0ff9355c270.11165` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,083 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,296,617 (4.1 MB) |
| Total local variables | 33,133 |
| Instructions (scanable bodies) | 2,014,213 |
| Data segments / bytes | 4,201 / 863,264 |
| Element segments / entries | 1 / 772 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3502c0ff9355c270.11165` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,600 | 186 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,143 | 3083 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,551 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,302,293 | 3083 |
| 11 | data | 897,219 | 4201 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `oqP2.KFf4` | memory | `[128..14648]` |
| 0 | `oqP2.hMat` | func | `(i32) -> (f64)` |
| 1 | `oqP2.snY8` | func | `(i32) -> (i32)` |
| 2 | `oqP2.RWP3` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `oqP2.n5nb` | func | `(i32) -> (i32)` |
| 4 | `oqP2.YPOq` | func | `(i32) -> ()` |
| 5 | `oqP2.hly5` | func | `(i32 i32) -> ()` |
| 6 | `oqP2.bmZ9` | func | `(i32 i32) -> ()` |
| 7 | `oqP2.CVDV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `oqP2.EPir` | func | `(i32 i32) -> (i32)` |
| 9 | `oqP2.Kdkt` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `oqP2.EO7a` | func | `(i32 i32) -> (i32)` |
| 11 | `oqP2.QuX7` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `oqP2.XSyV` | func | `(i32) -> (i32)` |
| 13 | `oqP2.JLCk` | func | `(i32 i32) -> (i32)` |
| 14 | `oqP2.mTFF` | func | `(i32 i32) -> (i32)` |
| 15 | `oqP2.YOBX` | func | `(i32 i32) -> ()` |
| 16 | `oqP2.c5u7` | func | `(i32) -> (i32)` |
| 17 | `oqP2.YKGB` | func | `(i32) -> (i32)` |
| 18 | `oqP2.RszO` | func | `(i32) -> (i32)` |
| 19 | `oqP2.TOD8` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `oqP2.dnVe` | func | `(i32) -> ()` |
| 21 | `oqP2.awRy` | func | `(i32 i32) -> ()` |
| 22 | `oqP2.eSVS` | func | `(i32 i32) -> ()` |
| 23 | `oqP2.QbiY` | func | `(i32 i32) -> (i32)` |
| 24 | `oqP2.ibGo` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `oqP2.gmCf` | func | `(i32) -> (i32)` |
| 26 | `oqP2.d9yL` | func | `() -> (f64)` |
| 27 | `oqP2.jzXW` | func | `(i32 i32) -> ()` |
| 28 | `oqP2.dJuQ` | func | `(i32) -> (i32)` |
| 29 | `oqP2.H2wE` | func | `(i32) -> (i32)` |
| 30 | `oqP2.TF16` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `oqP2.EAN7` | func | `(i32) -> (i32)` |
| 32 | `oqP2.wD30` | func | `(i32) -> (i32)` |
| 33 | `oqP2.jrur` | func | `(i32) -> (i32)` |
| 34 | `oqP2.B8oB` | func | `(i32 i32) -> (i32)` |
| 35 | `oqP2.HsAz` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `oqP2.YbOg` | func | `(i32) -> (i32)` |
| 37 | `oqP2.HUEM` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `oqP2.ob4Q` | func | `(i32) -> (i32)` |
| 39 | `oqP2.csng` | func | `(i32 i32) -> ()` |
| 40 | `oqP2.XrEU` | func | `(i32 i32) -> (i32)` |
| 41 | `oqP2.i34H` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `oqP2.j5Nd` | func | `(i32) -> (i32)` |
| 43 | `oqP2.EEtk` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `oqP2.SR15` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `oqP2.r1PO` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `oqP2.gHZm` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `oqP2.mmZv` | func | `() -> (i32)` |
| 48 | `oqP2.XJdc` | func | `(i32) -> ()` |
| 49 | `oqP2.TEi3` | func | `(i32 i32 i32) -> ()` |
| 50 | `oqP2.tU0z` | func | `(i32 i32) -> ()` |
| 51 | `oqP2.UmtI` | func | `(i32 i32) -> ()` |
| 52 | `oqP2.moqy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `oqP2.ZA0l` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `oqP2.g0dq` | func | `(i32 f32 f32) -> ()` |
| 55 | `oqP2.iXZL` | func | `(i32 f32 f32) -> ()` |
| 56 | `oqP2.Q7XB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `oqP2.FL2l` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `oqP2.KMsd` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `oqP2.WmLF` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `oqP2.tHSm` | func | `(i32 i32 i32) -> ()` |
| 61 | `oqP2.TSyk` | func | `(i32 i32 i32) -> ()` |
| 62 | `oqP2.wiSb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `oqP2.ZBpJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `oqP2.Lljj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `oqP2.N9rc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `oqP2.jDry` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `oqP2.Ljan` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `oqP2.xu4I` | func | `(i32) -> (i32)` |
| 69 | `oqP2.GWRK` | func | `(i32) -> ()` |
| 70 | `oqP2.BPXS` | func | `(i32) -> (i32)` |
| 71 | `oqP2.PTkG` | func | `(i32 i32) -> (i32)` |
| 72 | `oqP2.rjqH` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `oqP2.tCws` | func | `(i32 i32 i32) -> ()` |
| 74 | `oqP2.wrG9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `oqP2.HkHq` | func | `() -> (f64)` |
| 76 | `oqP2.wVcb` | func | `() -> (f64)` |
| 77 | `oqP2.Vdwe` | func | `(i32 i32) -> ()` |
| 78 | `oqP2.YZZt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `oqP2.vZSV` | func | `(i32 i32 i32) -> ()` |
| 80 | `oqP2.SeRC` | func | `(i32 i32 i32) -> ()` |
| 81 | `oqP2.CFie` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `oqP2.KbLp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `oqP2.RniU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `oqP2.wOyY` | func | `(i32 i32) -> ()` |
| 85 | `oqP2.kHHu` | func | `(i32 i32) -> ()` |
| 86 | `oqP2.F1Bv` | func | `(i32 i32 i32) -> ()` |
| 87 | `oqP2.Wvjk` | func | `(i32 i32 i32) -> ()` |
| 88 | `oqP2.lOij` | func | `(i32) -> (i32)` |
| 89 | `oqP2.eLUS` | func | `(i32 i32) -> ()` |
| 90 | `oqP2.mXdI` | func | `(i32 i32) -> ()` |
| 91 | `oqP2.LXqG` | func | `(i32 i32 i32) -> ()` |
| 92 | `oqP2.gcwY` | func | `(i32 i32 i32) -> ()` |
| 93 | `oqP2.r016` | func | `(i32) -> (i32)` |
| 94 | `oqP2.vVuq` | func | `(i32) -> (i32)` |
| 95 | `oqP2.wBm9` | func | `(i32 i32) -> (i32)` |
| 96 | `oqP2.RI0W` | func | `(i32 i32) -> (i32)` |
| 97 | `oqP2.mzLU` | func | `(i32 i32) -> ()` |
| 98 | `oqP2.iz0x` | func | `(i32 i32) -> ()` |
| 99 | `oqP2.rrwL` | func | `(i32 i32 i32) -> ()` |
| 100 | `oqP2.Cufu` | func | `(i32 i32 i32) -> ()` |
| 101 | `oqP2.Ez5p` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `oqP2.v4e9` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `oqP2.T0S6` | func | `(i32 i32 f32) -> ()` |
| 104 | `oqP2.A5y1` | func | `(i32 i32 f32) -> ()` |
| 105 | `oqP2.eY5l` | func | `(i32 i32 i32) -> ()` |
| 106 | `oqP2.blFp` | func | `(i32 i32 i32) -> ()` |
| 107 | `oqP2.v7NF` | func | `(i32 i32 i32) -> ()` |
| 108 | `oqP2.lL5Q` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `oqP2.qPJf` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `oqP2.jIiR` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `oqP2.MiGS` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `oqP2.JAWd` | func | `(i32 i32) -> ()` |
| 113 | `oqP2.dmwZ` | func | `(i32 i32) -> ()` |
| 114 | `oqP2.I61G` | func | `(i32 i32) -> ()` |
| 115 | `oqP2.ClNo` | func | `(i32 i32) -> ()` |
| 116 | `oqP2.Hdrl` | func | `(i32) -> (i32)` |
| 117 | `oqP2.xBvc` | func | `(i32) -> (i32)` |
| 118 | `oqP2.h6oQ` | func | `(i32) -> (i32)` |
| 119 | `oqP2.wJEN` | func | `(i32) -> (i32)` |
| 120 | `oqP2.ibMK` | func | `(i32 i32) -> ()` |
| 121 | `oqP2.Q4Sd` | func | `(i32 i32) -> ()` |
| 122 | `oqP2.BE5e` | func | `(i32 i32) -> ()` |
| 123 | `oqP2.vDLs` | func | `(i32 i32) -> ()` |
| 124 | `oqP2.Vc7j` | func | `(i32 i32) -> (i32)` |
| 125 | `oqP2.mPaf` | func | `(i32 i32) -> (i32)` |
| 126 | `oqP2.kbUm` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `oqP2.DC3i` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `oqP2.fxj4` | func | `(i32) -> (i32)` |
| 129 | `oqP2.xDCd` | func | `(i32) -> (i32)` |
| 130 | `oqP2.LLuW` | func | `(i32 i32) -> ()` |
| 131 | `oqP2.B5xj` | func | `(i32 i32) -> ()` |
| 132 | `oqP2.H0Tx` | func | `(i32) -> (i32)` |
| 133 | `oqP2.aN3M` | func | `(i32) -> (i32)` |
| 134 | `oqP2.E4Zv` | func | `(i32) -> (i32)` |
| 135 | `oqP2.XFlg` | func | `(i32 i32) -> ()` |
| 136 | `oqP2.mMII` | func | `(i32 i32) -> ()` |
| 137 | `oqP2.xyOB` | func | `(i32 i32 i32) -> ()` |
| 138 | `oqP2.eMW1` | func | `(i32 i32 i32) -> ()` |
| 139 | `oqP2.Wn7C` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `oqP2.tSdP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `oqP2.zIXY` | func | `(i32 i32) -> ()` |
| 142 | `oqP2.MLqS` | func | `(i32 i32 i32) -> ()` |
| 143 | `oqP2.KevF` | func | `(i32 i32 i32) -> ()` |
| 144 | `oqP2.OP8Q` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `oqP2.P4pd` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `oqP2.RkcL` | func | `(i32 i32 i32) -> ()` |
| 147 | `oqP2.K27l` | func | `(i32 i32 i32) -> ()` |
| 148 | `oqP2.ItO6` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `oqP2.sIi8` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `oqP2.Zkkh` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `oqP2.AURR` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `oqP2.PXCy` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `oqP2.s8WJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `oqP2.HVeS` | func | `(i32) -> (i32)` |
| 155 | `oqP2.Z7MT` | func | `(i32) -> (i32)` |
| 156 | `oqP2.MhPi` | func | `(i32) -> (i32)` |
| 157 | `oqP2.XvUM` | func | `(i32) -> (i32)` |
| 158 | `oqP2.mGS3` | func | `() -> (i32)` |
| 159 | `oqP2.Cewf` | func | `() -> (i32)` |
| 160 | `oqP2.H1xn` | func | `() -> (i32)` |
| 161 | `oqP2.pQA7` | func | `() -> (i32)` |
| 162 | `oqP2.UgXw` | func | `(i32 i32) -> (i32)` |
| 163 | `oqP2.twXU` | func | `(i32) -> ()` |
| 164 | `oqP2.IqLJ` | func | `(i32 i32) -> (i32)` |
| 165 | `oqP2.cr7F` | func | `(i32) -> (i32)` |
| 166 | `oqP2.ux5F` | func | `(i32) -> (i32)` |
| 167 | `oqP2.nzk4` | func | `(i32 i32) -> ()` |
| 168 | `oqP2.AtKt` | func | `(i32) -> (i32)` |
| 169 | `oqP2.z84U` | func | `(i32 i32) -> ()` |
| 170 | `oqP2.teyK` | func | `(i32) -> (i32)` |
| 171 | `oqP2.veGL` | func | `(i32) -> (i32)` |
| 172 | `oqP2.t2po` | func | `(i32) -> ()` |
| 173 | `oqP2.JT27` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `oqP2.f81V` | func | `(i32) -> (i32)` |
| 175 | `oqP2.Flgx` | func | `(i32) -> (i32)` |
| 176 | `oqP2.IyUO` | func | `(i32 i32) -> (i32)` |
| 177 | `oqP2.ePWz` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `oqP2.sSch` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `oqP2.EOTA` | func | `(i32) -> (i32)` |
| 180 | `oqP2.KIwO` | func | `(i32) -> (i32)` |
| 181 | `oqP2.Diyj` | func | `(i32) -> (i32)` |
| 182 | `oqP2.lz5F` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `oqP2.eABf` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `oqP2.iSPf` | func | `(i32 i32) -> ()` |
| 185 | `oqP2.fjj6` | func | `(i32 i32 i32) -> ()` |
| 186 | `oqP2.ANZY` | func | `(i32 i32) -> ()` |
| 187 | `oqP2.JP1E` | func | `(i32 i32 i32) -> ()` |
| 188 | `oqP2.cd21` | func | `(i32 i32) -> ()` |
| 189 | `oqP2.ELmU` | func | `(i32 i32) -> ()` |
| 190 | `oqP2.EIih` | func | `(i32 i32) -> ()` |
| 191 | `oqP2.Sli4` | func | `(i32 i32) -> ()` |
| 192 | `oqP2.oLA4` | func | `(i32) -> (i32)` |
| 193 | `oqP2.KPGr` | func | `(i32 i32) -> (i32)` |
| 194 | `oqP2.eYpi` | func | `(i32) -> ()` |
| 195 | `oqP2.gaPD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `oqP2.Epqw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `oqP2.Etq8` | func | `(i32 i32) -> ()` |
| 198 | `oqP2.TZFY` | func | `(i32 i32) -> ()` |
| 199 | `oqP2.weOk` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `oqP2.NryB` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `oqP2.dyzW` | func | `(i32 f32) -> ()` |
| 202 | `oqP2.KeaR` | func | `(i32 f32) -> ()` |
| 203 | `oqP2.hqCd` | func | `(i32 i32) -> ()` |
| 204 | `oqP2.KsXG` | func | `(i32 i32) -> ()` |
| 205 | `oqP2.W7ql` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `oqP2.MoBo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `oqP2.NqVK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `oqP2.cOEI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `oqP2.TLHs` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `oqP2.dzgm` | func | `(i32) -> (i32)` |
| 211 | `oqP2.cDfO` | func | `(i32) -> (i32)` |
| 212 | `oqP2.p8xv` | func | `(i32 i32 i32) -> ()` |
| 213 | `oqP2.ZfEc` | func | `(i32 i32 i32) -> ()` |
| 214 | `oqP2.NS4T` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `oqP2.zeb5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `oqP2.gI8v` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `oqP2.Fv7I` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `oqP2.Srq9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `oqP2.KmBZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `oqP2.ovvT` | func | `(i32 i32) -> ()` |
| 221 | `oqP2.NQ20` | func | `(i32 i32) -> ()` |
| 222 | `oqP2.ljxm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `oqP2.qWLM` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `oqP2.bMiV` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `oqP2.QKdC` | func | `(i32 i32) -> ()` |
| 226 | `oqP2.lfs3` | func | `(i32 i32) -> ()` |
| 227 | `oqP2.QiSJ` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `oqP2.Xwjo` | func | `(i32) -> (i32)` |
| 229 | `oqP2.W5le` | func | `(i32) -> (i32)` |
| 230 | `oqP2.FHy1` | func | `(i32 i32) -> ()` |
| 231 | `oqP2.kWiR` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `oqP2.U9tS` | func | `(i32 i32) -> ()` |
| 233 | `oqP2.dQmN` | func | `(i32 i32) -> ()` |
| 234 | `oqP2.NruP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `oqP2.lcr9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `oqP2.nko7` | func | `(i32 i32 i32) -> ()` |
| 237 | `oqP2.AZCw` | func | `(i32 i32 i32) -> ()` |
| 238 | `oqP2.AJEq` | func | `(i32 i32) -> ()` |
| 239 | `oqP2.PASe` | func | `(i32 i32) -> ()` |
| 240 | `oqP2.Dtv2` | func | `(i32 i32) -> ()` |
| 241 | `oqP2.BVfv` | func | `(i32 i32) -> ()` |
| 242 | `oqP2.pM9C` | func | `(i32 i32) -> ()` |
| 243 | `oqP2.JQ2f` | func | `(i32 i32) -> ()` |
| 244 | `oqP2.g9gn` | func | `(i32 f32 f32) -> ()` |
| 245 | `oqP2.reqa` | func | `(i32 f32 f32) -> ()` |
| 246 | `oqP2.hhqC` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `oqP2.J3MS` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `oqP2.IjHb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `oqP2.IO1J` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `oqP2.Hkyu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `oqP2.RWqd` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `oqP2.wIDh` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `oqP2.xCqN` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `oqP2.kl7r` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `oqP2.QvMa` | func | `(i32) -> ()` |
| 256 | `oqP2.ZYCX` | func | `(i32 i32) -> ()` |
| 257 | `oqP2.VBPW` | func | `(i32 i32) -> ()` |
| 258 | `oqP2.nMmO` | func | `(i32 i32) -> ()` |
| 259 | `oqP2.x7vH` | func | `(i32 i32) -> ()` |
| 260 | `oqP2.bSx8` | func | `(i32 i32) -> ()` |
| 261 | `oqP2.YznM` | func | `(i32 i32) -> ()` |
| 262 | `oqP2.KQSJ` | func | `(i32 i32) -> ()` |
| 263 | `oqP2.sudc` | func | `(i32 i32) -> ()` |
| 264 | `oqP2.vvnP` | func | `(i32) -> (i32)` |
| 265 | `oqP2.ZvTX` | func | `(i32) -> (i32)` |
| 266 | `oqP2.TyLq` | func | `(i32) -> (i32)` |
| 267 | `oqP2.ckXn` | func | `(i32) -> (i32)` |
| 268 | `oqP2.mEwz` | func | `(i32) -> ()` |
| 269 | `oqP2.Al5H` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `oqP2.ZyME` | func | `(i32) -> ()` |
| 271 | `oqP2.vAMN` | func | `(i32) -> (i32)` |
| 272 | `oqP2.Quuk` | func | `(i32) -> (i32)` |
| 273 | `oqP2.wheC` | func | `(i32 i32) -> ()` |
| 274 | `oqP2.XOCC` | func | `(i32) -> ()` |
| 275 | `oqP2.dROa` | func | `(i32 i32) -> ()` |
| 276 | `oqP2.AYZU` | func | `(i32) -> (i32)` |
| 277 | `oqP2.hG7f` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `oqP2.NZ0m` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `oqP2.ts36` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `oqP2.XE9b` | func | `(i32 i32) -> (i32)` |
| 281 | `oqP2.XMri` | func | `(i32 i32) -> (i32)` |
| 282 | `oqP2.Ggdq` | func | `(i32 i32) -> (i32)` |
| 283 | `oqP2.qc5C` | func | `(f64) -> (i32)` |
| 284 | `oqP2.g677` | func | `(i32 i32) -> (i32)` |
| 285 | `oqP2.BflJ` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `VAZG` | func | 2617 | `(i32) -> (i32)` |
| `Cr3E` | func | 2180 | `(i32 i32) -> (i32)` |
| `szfM` | func | 1297 | `(i32 i32) -> (i32)` |
| `PNBf` | func | 950 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LhKK` | func | 2640 | `(i32 i32) -> (i32)` |
| `Ddjn` | func | 3108 | `() -> ()` |
| `IvuJ` | func | 1975 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `QsjP` | func | 3358 | `() -> (i32)` |
| `k4Rg` | func | 1621 | `(i32 i32 i32 i32) -> (i32)` |
| `BJuz` | global | 2 | `` |
| `zAvy` | func | 2422 | `(i32 i32) -> ()` |
| `DuWZ` | func | 3159 | `(i32 i32 i32) -> (i32 i32)` |
| `dWTv` | func | 1318 | `(i32 i32 i32) -> ()` |
| `LVIe` | func | 2961 | `(i32) -> ()` |
| `dHWI` | func | 2626 | `(i32) -> ()` |
| `NMC3` | func | 2678 | `(i32 i32) -> ()` |
| `J8V2` | func | 1738 | `(i32) -> ()` |
| `M4hD` | func | 2418 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `Uhm7` | func | 3282 | `(i32) -> ()` |
| `d62R` | func | 1454 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KZrj` | func | 2732 | `(i32 i32) -> ()` |
| `TZJ1` | func | 1271 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `tf5w` | func | 2475 | `(i32 i32) -> (i32)` |
| `UdGa` | func | 2630 | `(i32 i32) -> ()` |
| `S9us` | func | 3178 | `(i32) -> (i32 i32)` |
| `nkWW` | func | 726 | `(f64) -> (f64)` |
| `gujN` | func | 3190 | `() -> (i32 i32)` |
| `cbTZ` | func | 1501 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Cyn7` | func | 2625 | `(i32 i32) -> ()` |
| `wPiC` | func | 1265 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `MKcA` | func | 702 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hp2T` | func | 3174 | `(i32) -> (i32 i32)` |
| `xjoh` | func | 2049 | `(i32 i32 i32 i32) -> ()` |
| `UglT` | func | 3164 | `(i32 i32) -> (i32 i32)` |
| `ZbFA` | func | 1669 | `(i32 f64 f64 f64) -> (i32)` |
| `cJnp` | func | 1982 | `(i32) -> ()` |
| `pnAp` | func | 3176 | `(i32) -> (i32 i32)` |
| `qggT` | func | 3141 | `(i32 i32) -> ()` |
| `uOSE` | func | 2650 | `(i32) -> (i32)` |
| `XAL7` | func | 2920 | `(i32) -> (i32)` |
| `Dsrr` | func | 2610 | `(i32) -> (i32)` |
| `oMnK` | func | 3135 | `(i32 i32 i32 i32) -> (i32)` |
| `nlpG` | func | 2733 | `() -> (i32)` |
| `ZLMB` | func | 1335 | `(i32) -> (i32)` |
| `k6kS` | func | 1152 | `(i32 i32) -> (i32)` |
| `FaKr` | func | 1449 | `(i32 f64 f64) -> (i32)` |
| `ZGJy` | func | 2629 | `(i32) -> (i32)` |
| `VyJ5` | func | 2615 | `(i32) -> (i32)` |
| `ONiT` | func | 1381 | `(i32) -> ()` |
| `LrIr` | func | 2519 | `(i32 i32 i32 i32) -> (i32)` |
| `JKhy` | func | 2546 | `(i32) -> (i32)` |
| `pqoQ` | func | 3211 | `(i32 i32 i32 i32) -> ()` |
| `SUpb` | func | 2115 | `(i32 f64) -> (i32)` |
| `hvK7` | func | 2628 | `(i32) -> (i32)` |
| `iDwy` | func | 3175 | `(i32) -> (i32 i32)` |
| `yPUD` | func | 2712 | `(i32) -> ()` |
| `LE8X` | func | 2274 | `(i32 i32) -> (i32)` |
| `aE42` | func | 1600 | `(i32 i32 i32) -> (i32)` |
| `PRWh` | func | 2616 | `(i32) -> (i32)` |
| `qsvO` | func | 3169 | `(i32 i32) -> (i32 i32)` |
| `ycI5` | func | 2595 | `(i32 i32) -> ()` |
| `i2cC` | func | 2596 | `(i32) -> (i32)` |
| `Nfsv` | func | 2031 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `E4OF` | func | 613 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Wx3G` | func | 3359 | `() -> (i32)` |
| `SnyB` | func | 1590 | `(i32 f64) -> (f64)` |
| `s0Iw` | func | 1343 | `(i32) -> (i32)` |
| `HRjw` | func | 2950 | `(i32) -> (i32)` |
| `vAyq` | func | 2476 | `(i32 i32) -> (i32)` |
| `JyOE` | func | 1505 | `() -> (i32)` |
| `ks6w` | func | 3247 | `() -> (i32)` |
| `wLkW` | func | 2477 | `(i32 i32) -> (i32)` |
| `Aig7` | func | 3291 | `(i32) -> ()` |
| `VwmL` | func | 1531 | `(i32 i32 i32 i32) -> ()` |
| `h78i` | func | 2983 | `(i32) -> (i32)` |
| `IAZ2` | func | 790 | `(i32 i32 i32) -> (i32)` |
| `NlOP` | func | 2474 | `(i32 i32) -> (i32)` |
| `uAO5` | func | 2088 | `(i32 i32) -> ()` |
| `lLkT` | func | 2816 | `(i32 i32) -> ()` |
| `IyVR` | func | 2451 | `(i32 i32 i32 i32) -> ()` |
| `lPJR` | func | 1266 | `(i32 i32 i32 i32) -> (i32)` |
| `gQoM` | func | 3160 | `(i32 i32 i32) -> (i32 i32)` |
| `YYS4` | func | 646 | `(i32 i32) -> (i32)` |
| `nwDI` | func | 3165 | `(i32 i32) -> (i32 i32)` |
| `DtBB` | func | 1448 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Hi9C` | func | 1899 | `() -> (i32)` |
| `VkEZ` | func | 2237 | `(i32) -> (i32)` |
| `Uw4o` | func | 2631 | `(i32) -> (i32)` |
| `xYND` | func | 3177 | `(i32) -> (i32 i32)` |
| `gJVT` | func | 2639 | `(i32) -> (i32)` |
| `vaHk` | func | 1216 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vN43` | func | 3188 | `() -> (i32 i32)` |
| `opoT` | func | 2132 | `(i32 f64 f64 f64) -> (i32)` |
| `Mjls` | func | 2566 | `(i32) -> (i32)` |
| `sZjr` | func | 2611 | `(i32) -> (i32)` |
| `GxFq` | func | 3330 | `() -> (f64)` |
| `aTCG` | func | 2648 | `(i32) -> (i32)` |
| `EQth` | func | 1153 | `(i32 i32) -> ()` |
| `mPLh` | func | 3170 | `(i32 i32) -> (i32 i32)` |
| `PHS6` | func | 2612 | `(i32) -> (i32)` |
| `EyKZ` | func | 2641 | `(i32 i32) -> (i32)` |
| `SNs1` | func | 727 | `(i32) -> (i32)` |
| `chni` | func | 1559 | `(i32 i32) -> (i32)` |
| `jiZp` | func | 2614 | `(i32) -> (i32)` |
| `DoWd` | func | 1905 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `koYZ` | func | 3177 | `(i32) -> (i32 i32)` |
| `V4fp` | func | 920 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `UBB1` | func | 2613 | `(i32) -> (i32)` |
| `rFhT` | func | 1400 | `(i32 i32 i32) -> (i32)` |
| `weDU` | func | 1509 | `(i32) -> (i32)` |
| `XtsS` | func | 1709 | `(i32 i32 i32 i32) -> (i32)` |
| `FJu5` | func | 1837 | `(i32 i32) -> (i32)` |
| `t86n` | func | 3335 | `(i32) -> (i32)` |
| `B9zi` | func | 765 | `(i32 i32 i32 i32) -> (i32)` |
| `dJbQ` | func | 3275 | `(i32 i32 i32) -> ()` |
| `yVPJ` | func | 2506 | `(i32 i32) -> (i32)` |
| `HEfY` | func | 1586 | `(i32 i32) -> (i32)` |
| `Tg6G` | func | 1384 | `(i32 i32) -> (i32)` |
| `bQvE` | func | 2693 | `() -> (i32)` |
| `I2Mw` | func | 1968 | `(i32 i32) -> (i32)` |
| `Yvzq` | func | 2692 | `(i32) -> ()` |
| `ThYJ` | func | 1574 | `(i32 i32) -> (i32)` |
| `mSy3` | func | 2469 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `gfgZ` | func | 940 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `qGT4` | func | 1665 | `(i32 i32) -> ()` |
| `FabG` | func | 2262 | `(i32 f64) -> (i32)` |
| `SH0s` | func | 2940 | `(i32) -> (i32)` |
| `LFMG` | func | 1889 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `kJlA` | func | 884 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `P5mc` | func | 2305 | `(i32 i32) -> (i32)` |
| `M3N6` | func | 1924 | `(i32 i32 i32 i32) -> (i32)` |
| `Jkkx` | func | 2153 | `(i32 i32) -> ()` |
| `JHue` | func | 1553 | `(i32 i32 i32 i32) -> (i32)` |
| `OFnc` | func | 2804 | `(i32 i32) -> ()` |
| `eYBX` | func | 3129 | `(i32 i32) -> (i32)` |
| `Cz9m` | func | 689 | `(i32 i32) -> (i32)` |
| `Wrfq` | func | 1587 | `(i32 i32) -> (i32)` |
| `B3T4` | func | 1549 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nrgu` | func | 1823 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eABc` | global | 1 | `` |
| `NBKh` | func | 2389 | `(i32 i32) -> ()` |
| `UxqL` | func | 1778 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `qVgN` | func | 3189 | `() -> (i32 i32)` |
| `HMes` | func | 2649 | `(i32) -> (i32)` |
| `pSc7` | func | 738 | `(i32 i32) -> (i32)` |
| `Jm65` | func | 2618 | `(i32) -> (i32)` |
| `Zmer` | func | 1317 | `(i32 i32 i32) -> (i32)` |
| `tXXo` | func | 2331 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tvv9` | func | 3336 | `(i32) -> ()` |
| `nOEq` | func | 1817 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c0lV` | func | 3283 | `() -> ()` |
| `RbCt` | func | 2048 | `(i32) -> (i32)` |
| `hdSG` | func | 3168 | `(i32 i32) -> (i32 i32)` |
| `UGJw` | func | 3220 | `(i32 i32) -> ()` |
| `r6R2` | func | 921 | `(i32 i32) -> (i32)` |
| `OPUM` | func | 1957 | `(i32 i32) -> ()` |
| `OMY6` | func | 2609 | `(i32) -> (f64)` |
| `QNkc` | func | 435 | `(i32 f64 i32) -> (i32)` |
| `ZR11` | func | 2390 | `(i32 f64) -> (i32)` |
| `mo0f` | func | 1949 | `(i32 i32 f64 f64 f64) -> ()` |
| `ya2V` | func | 1653 | `(i32 i32) -> (i32)` |
| `SXL1` | func | 1358 | `(i32 i32) -> (i32)` |
| `xtFZ` | func | 1473 | `(i32 i32) -> (i32)` |
| `ekvm` | func | 3219 | `(i32 i32 i32) -> ()` |
| `xOjh` | func | 2927 | `(i32) -> (i32)` |
| `mFEo` | func | 580 | `(i32 i32 i32) -> (i32)` |
| `jqJl` | func | 3166 | `(i32 i32) -> (i32 i32)` |
| `SEus` | func | 3167 | `(i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 773 · max 773
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2082832, `i32` = i32.const 2083476

## Functions

- 3,083 bodies · 4,296,617 code bytes · avg 1.4 KB
- instruction scan: 3,083 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 164 |
| <= 64 bytes | 105 |
| <= 128 bytes | 260 |
| <= 256 bytes | 394 |
| <= 512 bytes | 737 |
| <= 1024 bytes | 621 |
| <= 2048 bytes | 436 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 34 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,972 | 89,884 | local.get×26492, i32.const×9934, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,426 | 53,522 | local.get×14979, i32.const×6385, i32.add×3166, local.set×3017, i32.load×2965 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 133 | 60,146 | 27,252 | local.get×7957, i32.const×3459, local.set×1478, i32.add×1348, i32.load×1314 |
| 3 | `(i32 i32) -> ()` | 69 | 36,709 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,759 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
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
| 19 | `(i32 i32) -> ()` | 96 | 31,854 | 14,868 | local.get×4485, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,349 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 27 | `(i32 i32 i32 i32) -> (i32)` | 69 | 28,676 | 13,260 | local.get×3643, i32.const×1674, i32.load×725, local.set×710, i32.add×679 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 215 | `(i32 i32) -> ()` | 10 | 35,103 | 16,951 | local.get×6006, i32.load×1653, i32.const×1267, end×1073, i32.add×961 |
| 236 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 762 | `(i32 i32 i32 i32) -> ()` | 73 | 31,254 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1682 | `(i32 i32) -> (i32)` | 179 | 55,604 | 20,166 | local.get×6716, i32.const×2616, i64.store×1979, i64.load×1101, i64.const×1093 |
| 2125 | `(i32 i32) -> ()` | 111 | 39,998 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2756 | `(i32 i32) -> ()` | 404 | 143,799 | 64,602 | local.get×18534, i32.const×8072, local.set×3851, i32.load×3149, end×2806 |
| 3032 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3053 | `(i32 i32) -> ()` | 146 | 34,292 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
| `local.get` | 574,554 |
| `i32.const` | 240,679 |
| `local.tee` | 104,625 |
| `local.set` | 101,331 |
| `i32.load` | 99,522 |
| `i32.add` | 92,359 |
| `end` | 84,819 |
| `br_if` | 69,323 |
| `i32.store` | 49,189 |
| `block` | 39,923 |
| `i64.store` | 34,596 |
| `i64.const` | 34,238 |
| `if` | 32,448 |
| `call` | 31,484 |
| `i32.sub` | 25,725 |
| `i64.load` | 25,643 |
| `br` | 25,027 |
| `i32.eqz` | 21,075 |
| `i32.and` | 17,873 |
| `select` | 17,619 |
| `i32.shl` | 17,409 |
| `i32.ne` | 17,049 |
| `i32.load8_u` | 17,037 |
| `i32.eq` | 15,298 |
| `i32.store8` | 13,603 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,083/3,083 (degraded: 0)
