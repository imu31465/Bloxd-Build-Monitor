# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `u5xdw.1043d2f9` · analyzed 2026-12-11T01:35:04+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.cd54d3a786e4c8b9b522.wasm
> 5,200,056 bytes (5.0 MB) · sha256 `f7df82f92f474416…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,210,713 → 5,200,056 bytes (-10,657)
- defined functions 3,083 → 3,084
- code bytes 4,296,617 → 4,285,695
- data bytes 863,264 → 863,466
- name-section module id `14178a8d928d9511.11165` → `b9e2a626aa50e87d.11196`
- export signatures: +2 × `(i32 i32 i32) -> (i32)`; +1 × `(i32 i32) -> ()`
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
| name-section module id | `b9e2a626aa50e87d.11196` |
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
| 0 | `dZnN.xsQK` | memory | `[128..14648]` |
| 0 | `dZnN.jQJd` | func | `(i32) -> (f64)` |
| 1 | `dZnN.ht1q` | func | `(i32) -> (i32)` |
| 2 | `dZnN.G2ik` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `dZnN.BxpW` | func | `(i32) -> (i32)` |
| 4 | `dZnN.VVYY` | func | `(i32) -> ()` |
| 5 | `dZnN.GP5s` | func | `(i32 i32) -> ()` |
| 6 | `dZnN.Q44T` | func | `(i32 i32) -> ()` |
| 7 | `dZnN.A4Eo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `dZnN.TZjd` | func | `(i32 i32) -> (i32)` |
| 9 | `dZnN.c47I` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `dZnN.HWoy` | func | `(i32 i32) -> (i32)` |
| 11 | `dZnN.Bhwg` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `dZnN.WSjt` | func | `(i32) -> (i32)` |
| 13 | `dZnN.Lqfc` | func | `(i32 i32) -> (i32)` |
| 14 | `dZnN.W201` | func | `(i32 i32) -> (i32)` |
| 15 | `dZnN.ONZW` | func | `(i32 i32) -> ()` |
| 16 | `dZnN.NFao` | func | `(i32) -> (i32)` |
| 17 | `dZnN.hbKR` | func | `(i32) -> (i32)` |
| 18 | `dZnN.j6BQ` | func | `(i32) -> (i32)` |
| 19 | `dZnN.GiA5` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `dZnN.XkGH` | func | `(i32) -> ()` |
| 21 | `dZnN.IxS7` | func | `(i32 i32) -> ()` |
| 22 | `dZnN.AnwN` | func | `(i32 i32) -> ()` |
| 23 | `dZnN.hBlt` | func | `(i32 i32) -> (i32)` |
| 24 | `dZnN.ChH0` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `dZnN.JyDu` | func | `(i32) -> (i32)` |
| 26 | `dZnN.b6Ju` | func | `() -> (f64)` |
| 27 | `dZnN.u1UU` | func | `(i32 i32) -> ()` |
| 28 | `dZnN.HLVQ` | func | `(i32) -> (i32)` |
| 29 | `dZnN.fNKi` | func | `(i32) -> (i32)` |
| 30 | `dZnN.KY0e` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `dZnN.Qwgg` | func | `(i32) -> (i32)` |
| 32 | `dZnN.Ryrk` | func | `(i32) -> (i32)` |
| 33 | `dZnN.id9P` | func | `(i32) -> (i32)` |
| 34 | `dZnN.jwZA` | func | `(i32 i32) -> (i32)` |
| 35 | `dZnN.qtYk` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `dZnN.TKpG` | func | `(i32) -> (i32)` |
| 37 | `dZnN.WzjT` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `dZnN.IWWR` | func | `(i32) -> (i32)` |
| 39 | `dZnN.Mzge` | func | `(i32 i32) -> ()` |
| 40 | `dZnN.xzOq` | func | `(i32 i32) -> (i32)` |
| 41 | `dZnN.gSHW` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `dZnN.yDav` | func | `(i32) -> (i32)` |
| 43 | `dZnN.EsOs` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `dZnN.YDdK` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `dZnN.C9mq` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `dZnN.wiKb` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `dZnN.SYVn` | func | `() -> (i32)` |
| 48 | `dZnN.xM5Q` | func | `(i32) -> ()` |
| 49 | `dZnN.ggm8` | func | `(i32 i32 i32) -> ()` |
| 50 | `dZnN.ehDo` | func | `(i32 i32) -> ()` |
| 51 | `dZnN.Tt8s` | func | `(i32 i32) -> ()` |
| 52 | `dZnN.EPE1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `dZnN.VLrL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `dZnN.x0Ez` | func | `(i32 f32 f32) -> ()` |
| 55 | `dZnN.OTR4` | func | `(i32 f32 f32) -> ()` |
| 56 | `dZnN.qlR6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `dZnN.VAlK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `dZnN.I6ZZ` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `dZnN.iZdo` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `dZnN.HFsV` | func | `(i32 i32 i32) -> ()` |
| 61 | `dZnN.Nhmz` | func | `(i32 i32 i32) -> ()` |
| 62 | `dZnN.gVZ7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `dZnN.djX9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `dZnN.xomq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `dZnN.PSQ4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `dZnN.OIGa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `dZnN.oRgZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `dZnN.C8qk` | func | `(i32) -> (i32)` |
| 69 | `dZnN.BMoq` | func | `(i32) -> ()` |
| 70 | `dZnN.nvHh` | func | `(i32) -> (i32)` |
| 71 | `dZnN.JDWz` | func | `(i32 i32) -> (i32)` |
| 72 | `dZnN.TrdS` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `dZnN.A9Bq` | func | `(i32 i32 i32) -> ()` |
| 74 | `dZnN.kPQT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `dZnN.rIlO` | func | `() -> (f64)` |
| 76 | `dZnN.fufu` | func | `() -> (f64)` |
| 77 | `dZnN.UXF6` | func | `(i32 i32) -> ()` |
| 78 | `dZnN.VKcM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `dZnN.AxIZ` | func | `(i32 i32 i32) -> ()` |
| 80 | `dZnN.QvoE` | func | `(i32 i32 i32) -> ()` |
| 81 | `dZnN.gjri` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `dZnN.n7yS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `dZnN.siDP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `dZnN.HikD` | func | `(i32 i32) -> ()` |
| 85 | `dZnN.UYP6` | func | `(i32 i32) -> ()` |
| 86 | `dZnN.i6Ht` | func | `(i32 i32 i32) -> ()` |
| 87 | `dZnN.grGm` | func | `(i32 i32 i32) -> ()` |
| 88 | `dZnN.zttH` | func | `(i32) -> (i32)` |
| 89 | `dZnN.lNjK` | func | `(i32 i32) -> ()` |
| 90 | `dZnN.yaUO` | func | `(i32 i32) -> ()` |
| 91 | `dZnN.ZFCm` | func | `(i32 i32 i32) -> ()` |
| 92 | `dZnN.BjZn` | func | `(i32 i32 i32) -> ()` |
| 93 | `dZnN.PQQr` | func | `(i32) -> (i32)` |
| 94 | `dZnN.dcSc` | func | `(i32) -> (i32)` |
| 95 | `dZnN.RXxK` | func | `(i32 i32) -> (i32)` |
| 96 | `dZnN.atLf` | func | `(i32 i32) -> (i32)` |
| 97 | `dZnN.A8Gs` | func | `(i32 i32) -> ()` |
| 98 | `dZnN.NsZA` | func | `(i32 i32) -> ()` |
| 99 | `dZnN.h0ZG` | func | `(i32 i32 i32) -> ()` |
| 100 | `dZnN.x9Vv` | func | `(i32 i32 i32) -> ()` |
| 101 | `dZnN.DbDa` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `dZnN.MUVr` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `dZnN.wfHY` | func | `(i32 i32 f32) -> ()` |
| 104 | `dZnN.gDOT` | func | `(i32 i32 f32) -> ()` |
| 105 | `dZnN.BJ83` | func | `(i32 i32 i32) -> ()` |
| 106 | `dZnN.jP3k` | func | `(i32 i32 i32) -> ()` |
| 107 | `dZnN.Flul` | func | `(i32 i32 i32) -> ()` |
| 108 | `dZnN.YSz3` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `dZnN.CNXV` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `dZnN.sIA7` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `dZnN.m8DN` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `dZnN.Li2X` | func | `(i32 i32) -> ()` |
| 113 | `dZnN.iyUP` | func | `(i32 i32) -> ()` |
| 114 | `dZnN.OUei` | func | `(i32 i32) -> ()` |
| 115 | `dZnN.gy9G` | func | `(i32 i32) -> ()` |
| 116 | `dZnN.DRMS` | func | `(i32) -> (i32)` |
| 117 | `dZnN.FaqX` | func | `(i32) -> (i32)` |
| 118 | `dZnN.va6b` | func | `(i32) -> (i32)` |
| 119 | `dZnN.yBlL` | func | `(i32) -> (i32)` |
| 120 | `dZnN.i4ns` | func | `(i32 i32) -> ()` |
| 121 | `dZnN.PnoH` | func | `(i32 i32) -> ()` |
| 122 | `dZnN.Umuq` | func | `(i32 i32) -> ()` |
| 123 | `dZnN.NKNh` | func | `(i32 i32) -> ()` |
| 124 | `dZnN.GVxF` | func | `(i32 i32) -> (i32)` |
| 125 | `dZnN.xsIu` | func | `(i32 i32) -> (i32)` |
| 126 | `dZnN.DUys` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `dZnN.H2Rq` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `dZnN.WBYZ` | func | `(i32) -> (i32)` |
| 129 | `dZnN.YwAo` | func | `(i32) -> (i32)` |
| 130 | `dZnN.q2Uc` | func | `(i32 i32) -> ()` |
| 131 | `dZnN.R8Ec` | func | `(i32 i32) -> ()` |
| 132 | `dZnN.TsWx` | func | `(i32) -> (i32)` |
| 133 | `dZnN.gzRJ` | func | `(i32) -> (i32)` |
| 134 | `dZnN.Yebp` | func | `(i32) -> (i32)` |
| 135 | `dZnN.khkc` | func | `(i32 i32) -> ()` |
| 136 | `dZnN.G7rj` | func | `(i32 i32) -> ()` |
| 137 | `dZnN.OwHX` | func | `(i32 i32 i32) -> ()` |
| 138 | `dZnN.Ivx1` | func | `(i32 i32 i32) -> ()` |
| 139 | `dZnN.Dvln` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `dZnN.Px1C` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `dZnN.nTgC` | func | `(i32 i32) -> ()` |
| 142 | `dZnN.URnE` | func | `(i32 i32 i32) -> ()` |
| 143 | `dZnN.REie` | func | `(i32 i32 i32) -> ()` |
| 144 | `dZnN.GX9t` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `dZnN.Y57Z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `dZnN.HMG8` | func | `(i32 i32 i32) -> ()` |
| 147 | `dZnN.lSLh` | func | `(i32 i32 i32) -> ()` |
| 148 | `dZnN.Bi11` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `dZnN.GZ1p` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `dZnN.pDPy` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `dZnN.UNmF` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `dZnN.NZcT` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `dZnN.Dx6P` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `dZnN.ipQ0` | func | `(i32) -> (i32)` |
| 155 | `dZnN.Cpl7` | func | `(i32) -> (i32)` |
| 156 | `dZnN.ZE5O` | func | `(i32) -> (i32)` |
| 157 | `dZnN.Wwl5` | func | `(i32) -> (i32)` |
| 158 | `dZnN.BFII` | func | `() -> (i32)` |
| 159 | `dZnN.vvxy` | func | `() -> (i32)` |
| 160 | `dZnN.OwDE` | func | `() -> (i32)` |
| 161 | `dZnN.QI0w` | func | `() -> (i32)` |
| 162 | `dZnN.FljO` | func | `(i32 i32) -> (i32)` |
| 163 | `dZnN.xdA1` | func | `(i32) -> ()` |
| 164 | `dZnN.t6ub` | func | `(i32 i32) -> (i32)` |
| 165 | `dZnN.axEp` | func | `(i32) -> (i32)` |
| 166 | `dZnN.Pku6` | func | `(i32) -> (i32)` |
| 167 | `dZnN.GnB3` | func | `(i32 i32) -> ()` |
| 168 | `dZnN.VedQ` | func | `(i32) -> (i32)` |
| 169 | `dZnN.pluz` | func | `(i32 i32) -> ()` |
| 170 | `dZnN.ZPR5` | func | `(i32) -> (i32)` |
| 171 | `dZnN.fWG4` | func | `(i32) -> (i32)` |
| 172 | `dZnN.DCif` | func | `(i32) -> ()` |
| 173 | `dZnN.TKCX` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `dZnN.s53V` | func | `(i32) -> (i32)` |
| 175 | `dZnN.nydJ` | func | `(i32) -> (i32)` |
| 176 | `dZnN.xekM` | func | `(i32 i32) -> (i32)` |
| 177 | `dZnN.mntK` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `dZnN.Aquu` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `dZnN.OETA` | func | `(i32) -> (i32)` |
| 180 | `dZnN.FDhE` | func | `(i32) -> (i32)` |
| 181 | `dZnN.y2uI` | func | `(i32) -> (i32)` |
| 182 | `dZnN.zMTG` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `dZnN.DSNi` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `dZnN.qb3U` | func | `(i32 i32) -> ()` |
| 185 | `dZnN.hVEN` | func | `(i32 i32 i32) -> ()` |
| 186 | `dZnN.ZadA` | func | `(i32 i32) -> ()` |
| 187 | `dZnN.C3oH` | func | `(i32 i32 i32) -> ()` |
| 188 | `dZnN.mOuy` | func | `(i32 i32) -> ()` |
| 189 | `dZnN.rjdV` | func | `(i32 i32) -> ()` |
| 190 | `dZnN.TWHW` | func | `(i32 i32) -> ()` |
| 191 | `dZnN.xPIs` | func | `(i32 i32) -> ()` |
| 192 | `dZnN.YJGB` | func | `(i32) -> (i32)` |
| 193 | `dZnN.jzIy` | func | `(i32 i32) -> (i32)` |
| 194 | `dZnN.ZIHf` | func | `(i32) -> ()` |
| 195 | `dZnN.GAyE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `dZnN.DU5K` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `dZnN.xfw3` | func | `(i32 i32) -> ()` |
| 198 | `dZnN.UEUh` | func | `(i32 i32) -> ()` |
| 199 | `dZnN.HVAN` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `dZnN.n0f0` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `dZnN.l8MG` | func | `(i32 f32) -> ()` |
| 202 | `dZnN.kvr1` | func | `(i32 f32) -> ()` |
| 203 | `dZnN.QZFU` | func | `(i32 i32) -> ()` |
| 204 | `dZnN.ZWXH` | func | `(i32 i32) -> ()` |
| 205 | `dZnN.pNfm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `dZnN.szDZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `dZnN.p0Bi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `dZnN.GOMm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `dZnN.k5My` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `dZnN.lWM5` | func | `(i32) -> (i32)` |
| 211 | `dZnN.JcW7` | func | `(i32) -> (i32)` |
| 212 | `dZnN.ADyr` | func | `(i32 i32 i32) -> ()` |
| 213 | `dZnN.opy5` | func | `(i32 i32 i32) -> ()` |
| 214 | `dZnN.tZu4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `dZnN.nqKb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `dZnN.LmVm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `dZnN.I1CS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `dZnN.TCjQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `dZnN.dHTC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `dZnN.QIhG` | func | `(i32 i32) -> ()` |
| 221 | `dZnN.iYjF` | func | `(i32 i32) -> ()` |
| 222 | `dZnN.Tukt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `dZnN.VH0F` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `dZnN.LxFi` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `dZnN.hjBD` | func | `(i32 i32) -> ()` |
| 226 | `dZnN.GNAl` | func | `(i32 i32) -> ()` |
| 227 | `dZnN.M1bJ` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `dZnN.iC1B` | func | `(i32) -> (i32)` |
| 229 | `dZnN.VJNc` | func | `(i32) -> (i32)` |
| 230 | `dZnN.ia4q` | func | `(i32 i32) -> ()` |
| 231 | `dZnN.HTeN` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `dZnN.TtQN` | func | `(i32 i32) -> ()` |
| 233 | `dZnN.B5Q8` | func | `(i32 i32) -> ()` |
| 234 | `dZnN.F7Gu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `dZnN.R6Uy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `dZnN.Vv0A` | func | `(i32 i32 i32) -> ()` |
| 237 | `dZnN.tQFN` | func | `(i32 i32 i32) -> ()` |
| 238 | `dZnN.DXF4` | func | `(i32 i32) -> ()` |
| 239 | `dZnN.iw1d` | func | `(i32 i32) -> ()` |
| 240 | `dZnN.S8rU` | func | `(i32 i32) -> ()` |
| 241 | `dZnN.kwVt` | func | `(i32 i32) -> ()` |
| 242 | `dZnN.qnku` | func | `(i32 i32) -> ()` |
| 243 | `dZnN.yJgw` | func | `(i32 i32) -> ()` |
| 244 | `dZnN.VICx` | func | `(i32 f32 f32) -> ()` |
| 245 | `dZnN.HuNO` | func | `(i32 f32 f32) -> ()` |
| 246 | `dZnN.ycCL` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `dZnN.lwy6` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `dZnN.eax2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `dZnN.DaKz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `dZnN.A0rZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `dZnN.ulr6` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `dZnN.JQl5` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `dZnN.qeen` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `dZnN.rup8` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `dZnN.d0XL` | func | `(i32) -> ()` |
| 256 | `dZnN.bToY` | func | `(i32 i32) -> ()` |
| 257 | `dZnN.jBaU` | func | `(i32 i32) -> ()` |
| 258 | `dZnN.ywmR` | func | `(i32 i32) -> ()` |
| 259 | `dZnN.q6DL` | func | `(i32 i32) -> ()` |
| 260 | `dZnN.QG6z` | func | `(i32 i32) -> ()` |
| 261 | `dZnN.EzJz` | func | `(i32 i32) -> ()` |
| 262 | `dZnN.iKrQ` | func | `(i32 i32) -> ()` |
| 263 | `dZnN.Q1sL` | func | `(i32 i32) -> ()` |
| 264 | `dZnN.GI11` | func | `(i32) -> (i32)` |
| 265 | `dZnN.ELWD` | func | `(i32) -> (i32)` |
| 266 | `dZnN.c4nq` | func | `(i32) -> (i32)` |
| 267 | `dZnN.MMzK` | func | `(i32) -> (i32)` |
| 268 | `dZnN.xrg1` | func | `(i32) -> ()` |
| 269 | `dZnN.BlOn` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `dZnN.ilgQ` | func | `(i32) -> ()` |
| 271 | `dZnN.AAl7` | func | `(i32) -> (i32)` |
| 272 | `dZnN.JLGG` | func | `(i32) -> (i32)` |
| 273 | `dZnN.C3pI` | func | `(i32 i32) -> ()` |
| 274 | `dZnN.VqJD` | func | `(i32) -> ()` |
| 275 | `dZnN.dbx6` | func | `(i32 i32) -> ()` |
| 276 | `dZnN.vA40` | func | `(i32) -> (i32)` |
| 277 | `dZnN.Ky5Z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `dZnN.klZi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `dZnN.LD78` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `dZnN.TmGF` | func | `(i32 i32) -> (i32)` |
| 281 | `dZnN.MkHp` | func | `(i32 i32) -> (i32)` |
| 282 | `dZnN.WZkZ` | func | `(i32 i32) -> (i32)` |
| 283 | `dZnN.iCtK` | func | `(f64) -> (i32)` |
| 284 | `dZnN.jzaC` | func | `(i32 i32) -> (i32)` |
| 285 | `dZnN.SlY4` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `De5W` | func | 1597 | `(i32 i32 i32) -> (i32)` |
| `Jad8` | func | 3129 | `(i32 i32) -> (i32)` |
| `W9Ij` | func | 2151 | `(i32 i32) -> ()` |
| `sPzS` | func | 2815 | `(i32 i32 i32) -> (i32)` |
| `HQYr` | func | 1664 | `(i32 i32) -> ()` |
| `jrbF` | func | 1923 | `(i32 i32 i32 i32) -> (i32)` |
| `wYax` | func | 2646 | `(i32) -> (i32)` |
| `nQpU` | func | 2502 | `(i32 i32) -> (i32)` |
| `LgMS` | func | 1668 | `(i32 f64 f64 f64) -> (i32)` |
| `qbWE` | func | 3292 | `(i32) -> ()` |
| `fMYO` | func | 1445 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `lZgA` | func | 2710 | `(i32) -> ()` |
| `SUmg` | func | 1967 | `(i32 i32) -> (i32)` |
| `NVup` | func | 2259 | `(i32 f64) -> (i32)` |
| `p1Yk` | func | 2515 | `(i32 i32 i32 i32) -> (i32)` |
| `qlm5` | func | 1545 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Uy43` | func | 3165 | `(i32 i32) -> (i32 i32)` |
| `N12s` | func | 1838 | `(i32 i32) -> (i32)` |
| `syfJ` | func | 2047 | `(i32 i32 i32 i32) -> ()` |
| `JlrY` | func | 2591 | `(i32 i32) -> ()` |
| `GEVa` | func | 2386 | `(i32 f64) -> (i32)` |
| `fIOM` | func | 880 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `LUTX` | func | 2983 | `(i32) -> (i32)` |
| `W2LM` | func | 1295 | `(i32 i32) -> (i32)` |
| `aLZC` | func | 1527 | `(i32 i32 i32 i32) -> ()` |
| `jXQm` | func | 1549 | `(i32 i32 i32 i32) -> (i32)` |
| `SHnD` | func | 3188 | `() -> (i32 i32)` |
| `W6x5` | func | 2926 | `(i32) -> (i32)` |
| `tRyb` | func | 2592 | `(i32) -> (i32)` |
| `UrvZ` | func | 916 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pjSI` | func | 2950 | `(i32) -> (i32)` |
| `oNFt` | func | 2466 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vGBt` | func | 3176 | `(i32) -> (i32 i32)` |
| `cuqw` | func | 1898 | `() -> (i32)` |
| `QwgR` | func | 2385 | `(i32 i32) -> ()` |
| `LdH2` | func | 3167 | `(i32 i32) -> (i32 i32)` |
| `ILHh` | func | 2448 | `(i32 i32 i32 i32) -> ()` |
| `Jta6` | func | 2612 | `(i32) -> (i32)` |
| `K3W7` | func | 642 | `(i32 i32) -> (i32)` |
| `FU7i` | func | 2607 | `(i32) -> (i32)` |
| `czxd` | func | 2624 | `(i32) -> (i32)` |
| `E5AY` | func | 1778 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `l8zk` | func | 2625 | `(i32) -> (i32)` |
| `NQnI` | func | 1586 | `(i32 f64) -> (f64)` |
| `YAP0` | func | 1583 | `(i32 i32) -> (i32)` |
| `UZpg` | func | 2608 | `(i32) -> (i32)` |
| `gfl9` | func | 3135 | `(i32 i32 i32 i32) -> (i32)` |
| `SZn2` | func | 2302 | `(i32 i32) -> (i32)` |
| `SFJW` | func | 3331 | `() -> (f64)` |
| `EsjJ` | func | 2393 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `wMVO` | func | 1378 | `(i32) -> ()` |
| `XcvU` | func | 946 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JW7R` | func | 2610 | `(i32) -> (i32)` |
| `Z7JT` | func | 1652 | `(i32 i32) -> (i32)` |
| `VcN1` | func | 2691 | `() -> (i32)` |
| `MDMS` | func | 1263 | `(i32 i32 i32 i32) -> (i32)` |
| `OsTv` | func | 1446 | `(i32 f64 f64) -> (i32)` |
| `YfUO` | func | 3337 | `(i32) -> ()` |
| `b6Ev` | func | 3177 | `(i32) -> (i32 i32)` |
| `Ylh3` | func | 2637 | `(i32 i32) -> (i32)` |
| `m124` | func | 2690 | `(i32) -> ()` |
| `VU0z` | func | 2645 | `(i32) -> (i32)` |
| `CV9Q` | func | 2613 | `(i32) -> (i32)` |
| `FLNu` | func | 2626 | `(i32 i32) -> ()` |
| `h0GS` | func | 1582 | `(i32 i32) -> (i32)` |
| `ZYSI` | func | 2636 | `(i32) -> (i32)` |
| `mV4J` | func | 3336 | `(i32) -> (i32)` |
| `mQ7K` | func | 2961 | `(i32) -> ()` |
| `tKud` | func | 1151 | `(i32 i32) -> ()` |
| `uRcq` | func | 723 | `(i32) -> (i32)` |
| `Bjlf` | func | 1974 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `T2C7` | func | 2638 | `(i32 i32) -> (i32)` |
| `LQmG` | func | 2622 | `(i32) -> ()` |
| `E5Wn` | func | 1570 | `(i32 i32) -> (i32)` |
| `UdcD` | func | 2606 | `(i32) -> (f64)` |
| `GBbI` | func | 1905 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `JdaB` | func | 576 | `(i32 i32 i32) -> (i32)` |
| `fgdQ` | func | 2177 | `(i32 i32) -> (i32)` |
| `gmTY` | func | 2623 | `(i32 i32 i32) -> (i32)` |
| `DJ6h` | func | 3212 | `(i32 i32 i32 i32) -> ()` |
| `o1Z0` | func | 759 | `(i32 i32 i32 i32) -> (i32)` |
| `Gne4` | func | 3359 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `wX0z` | func | 2418 | `(i32 i32) -> ()` |
| `QHf8` | func | 3141 | `(i32 i32) -> ()` |
| `qW8b` | func | 2114 | `(i32 f64) -> (i32)` |
| `NnQ0` | func | 3168 | `(i32 i32) -> (i32 i32)` |
| `ClpE` | func | 2801 | `(i32 i32) -> ()` |
| `nm2g` | func | 1150 | `(i32 i32) -> (i32)` |
| `bx4K` | func | 3284 | `() -> ()` |
| `jQmZ` | func | 1498 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `sApk` | func | 2029 | `(i32) -> (i32)` |
| `BA94` | func | 3164 | `(i32 i32) -> (i32 i32)` |
| `rmA4` | func | 2611 | `(i32) -> (i32)` |
| `nazF` | func | 2046 | `(i32) -> (i32)` |
| `O2iO` | func | 3178 | `(i32) -> (i32 i32)` |
| `XVvW` | func | 2676 | `(i32 i32) -> ()` |
| `jnIm` | func | 2729 | `(i32 i32) -> ()` |
| `WjvJ` | func | 2730 | `() -> (i32)` |
| `Ky97` | func | 1823 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `skFd` | func | 3360 | `() -> (i32)` |
| `BslV` | func | 3160 | `(i32 i32 i32) -> (i32 i32)` |
| `iFHn` | func | 1451 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Ats7` | func | 2234 | `(i32) -> (i32)` |
| `tzZE` | func | 2271 | `(i32 i32) -> (i32)` |
| `Pd5f` | func | 1397 | `(i32 i32 i32) -> (i32)` |
| `E9B5` | func | 2614 | `(i32) -> (i32)` |
| `MMZa` | func | 1316 | `(i32 i32 i32) -> (i32)` |
| `Duos` | func | 2648 | `(i32 i32) -> ()` |
| `v9PQ` | func | 2473 | `(i32 i32) -> (i32)` |
| `Z2Kt` | func | 1297 | `(i32 i32 i32) -> ()` |
| `XIt2` | func | 3175 | `(i32) -> (i32 i32)` |
| `LtX4` | func | 2609 | `(i32) -> (i32)` |
| `xRqn` | func | 3283 | `(i32) -> ()` |
| `nUfj` | func | 733 | `(i32 i32) -> (i32)` |
| `TFkg` | func | 1262 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `aYCM` | func | 1470 | `(i32 i32) -> (i32)` |
| `VdrD` | func | 3166 | `(i32 i32) -> (i32 i32)` |
| `q1cj` | func | 1619 | `(i32 i32 i32 i32) -> (i32)` |
| `mW1N` | func | 1333 | `(i32) -> (i32)` |
| `uL1R` | func | 1639 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SWeY` | func | 1708 | `(i32 i32 i32 i32) -> (i32)` |
| `CBkt` | func | 3170 | `(i32 i32) -> (i32 i32)` |
| `L4gW` | func | 2086 | `(i32 i32) -> ()` |
| `ohgz` | func | 2940 | `(i32) -> (i32)` |
| `s13O` | func | 3276 | `(i32 i32 i32) -> ()` |
| `GcYp` | func | 1356 | `(i32 i32) -> (i32)` |
| `juDe` | func | 2621 | `(i32 i32) -> ()` |
| `g8Ha` | func | 1889 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `oJNE` | func | 3221 | `(i32 i32) -> ()` |
| `dopC` | func | 3190 | `() -> (i32 i32)` |
| `Aud6` | func | 1980 | `(i32) -> ()` |
| `JOIv` | func | 2647 | `(i32) -> (i32)` |
| `jB6p` | func | 3177 | `(i32) -> (i32 i32)` |
| `t8eV` | global | 2 | `` |
| `LQyW` | func | 1555 | `(i32 i32) -> (i32)` |
| `yN6H` | func | 1817 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cBRQ` | func | 784 | `(i32 i32 i32) -> (i32)` |
| `jabV` | func | 2471 | `(i32 i32) -> (i32)` |
| `glH7` | func | 2470 | `(i32 i32) -> (i32)` |
| `tMLc` | func | 2920 | `(i32) -> (i32)` |
| `m3NI` | func | 686 | `(i32 i32) -> (i32)` |
| `VZkU` | func | 3189 | `() -> (i32 i32)` |
| `jgvN` | func | 1381 | `(i32 i32) -> (i32)` |
| `Ghlm` | func | 2543 | `(i32) -> (i32)` |
| `hqKA` | func | 1947 | `(i32 i32 f64 f64 f64) -> ()` |
| `N1dj` | func | 917 | `(i32 i32) -> (i32)` |
| `EFr7` | func | 3220 | `(i32 i32 i32) -> ()` |
| `uCIR` | func | 3248 | `() -> (i32)` |
| `QEHE` | func | 722 | `(f64) -> (f64)` |
| `qoob` | func | 2562 | `(i32) -> (i32)` |
| `VjTr` | func | 3174 | `(i32) -> (i32 i32)` |
| `pIkU` | func | 1268 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `fsim` | global | 1 | `` |
| `v3n3` | func | 1955 | `(i32 i32) -> ()` |
| `D7bB` | func | 1502 | `() -> (i32)` |
| `X85N` | func | 1506 | `(i32) -> (i32)` |
| `pH3v` | func | 3109 | `() -> ()` |
| `wb1H` | func | 2627 | `(i32) -> (i32)` |
| `oujD` | func | 2472 | `(i32 i32) -> (i32)` |
| `MhWC` | func | 1341 | `(i32) -> (i32)` |
| `gGzU` | func | 935 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `ozz6` | func | 433 | `(i32 f64 i32) -> (i32)` |
| `W0fH` | func | 2327 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tCyn` | func | 1739 | `(i32) -> ()` |
| `WTd8` | func | 1722 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KN13` | func | 3159 | `(i32 i32 i32) -> (i32 i32)` |
| `zrYr` | func | 2131 | `(i32 f64 f64 f64) -> (i32)` |
| `TS2Z` | func | 2615 | `(i32) -> (i32)` |
| `HGD6` | func | 699 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `L511` | func | 2813 | `(i32 i32) -> ()` |
| `ib6x` | func | 3169 | `(i32 i32) -> (i32 i32)` |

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
