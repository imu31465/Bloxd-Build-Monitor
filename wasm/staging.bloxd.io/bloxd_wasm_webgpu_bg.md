# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `rnibpp.06cc369f` · analyzed 2026-12-03T00:40:07+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.b21d37e2b3e2733203cf.wasm
> 5,578,595 bytes (5.3 MB) · sha256 `0bdc9ac733e80fc9…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,569,701 → 5,578,595 bytes (+8,894)
- code bytes 4,433,064 → 4,436,402
- data bytes 1,088,741 → 1,093,891
- name-section module id `e264e7309f0a4963.12782` → `fb69002f98a092d6.12797`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `
- removed embedded strings: `                                                            `

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,178 / 396 |
| Exports / imports | 172 / 397 |
| Code bytes (function bodies) | 4,436,402 (4.2 MB) |
| Total local variables | 33,998 |
| Instructions (scanable bodies) | 2,074,175 |
| Data segments / bytes | 3,665 / 1,093,891 |
| Element segments / entries | 1 / 863 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `fb69002f98a092d6.12797` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,611 | 186 |
| 2 | import | 4,770 | 397 |
| 3 | function | 3,238 | 3178 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,733 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,442,222 | 3178 |
| 11 | data | 1,123,540 | 3665 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

397 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `aA7P.GesO` | memory | `[128..14648]` |
| 0 | `aA7P.JF9Y` | func | `(i32) -> (i32)` |
| 1 | `aA7P.O40L` | func | `(i32) -> (f64)` |
| 2 | `aA7P.Hmrz` | func | `() -> (i32)` |
| 3 | `aA7P.k4P7` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `aA7P.KvK1` | func | `(i32) -> ()` |
| 5 | `aA7P.nsk4` | func | `(i32 i32) -> (i32)` |
| 6 | `aA7P.Lmhf` | func | `(i32) -> (i32)` |
| 7 | `aA7P.nmjK` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `aA7P.d5Lf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `aA7P.aua3` | func | `(i32) -> (i32)` |
| 10 | `aA7P.b9F3` | func | `(i32 i32) -> ()` |
| 11 | `aA7P.xGvx` | func | `(i32 i32) -> ()` |
| 12 | `aA7P.xnfZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `aA7P.GUHl` | func | `(i32 i32) -> (i32)` |
| 14 | `aA7P.wLw0` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `aA7P.ycLh` | func | `(i32) -> (i32)` |
| 16 | `aA7P.sngr` | func | `(i32 i32) -> (i32)` |
| 17 | `aA7P.O9TK` | func | `(i32 i32) -> (i32)` |
| 18 | `aA7P.KjR9` | func | `(i32 i32) -> ()` |
| 19 | `aA7P.cGCS` | func | `(i32) -> (i32)` |
| 20 | `aA7P.IzGq` | func | `(i32) -> (i32)` |
| 21 | `aA7P.ODQI` | func | `(i32) -> (i32)` |
| 22 | `aA7P.IYze` | func | `(i32 i32) -> (i32)` |
| 23 | `aA7P.PadR` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `aA7P.yCrk` | func | `(i32) -> (i32)` |
| 25 | `aA7P.wSqR` | func | `(i32 i32) -> (i32)` |
| 26 | `aA7P.Zz0I` | func | `(i32 i32) -> ()` |
| 27 | `aA7P.bvOj` | func | `(i32) -> (i32)` |
| 28 | `aA7P.pyD5` | func | `(i32) -> (i32)` |
| 29 | `aA7P.Gird` | func | `(i32) -> (i32)` |
| 30 | `aA7P.QXTl` | func | `(i32) -> (i32)` |
| 31 | `aA7P.dNb2` | func | `(i32) -> (i32)` |
| 32 | `aA7P.EKgV` | func | `(i32 i32 i32) -> ()` |
| 33 | `aA7P.voFY` | func | `(i32 i32) -> (i32)` |
| 34 | `aA7P.Cm4W` | func | `(i32) -> (i32)` |
| 35 | `aA7P.y9gc` | func | `(i32) -> (i32)` |
| 36 | `aA7P.MvWb` | func | `(i32) -> ()` |
| 37 | `aA7P.KnIo` | func | `(i32) -> (i32)` |
| 38 | `aA7P.gkMZ` | func | `(i32) -> (i32)` |
| 39 | `aA7P.rY2a` | func | `(i32) -> ()` |
| 40 | `aA7P.alNz` | func | `(i32 i32) -> (i32)` |
| 41 | `aA7P.vukO` | func | `(i32) -> ()` |
| 42 | `aA7P.PHGZ` | func | `(i32 i32) -> ()` |
| 43 | `aA7P.vkTT` | func | `(i32 i32 i32) -> (i32)` |
| 44 | `aA7P.kRjq` | func | `(i32) -> ()` |
| 45 | `aA7P.v7jI` | func | `(i32) -> ()` |
| 46 | `aA7P.CXCv` | func | `() -> (i32)` |
| 47 | `aA7P.WEOX` | func | `(i32 i32) -> (i32)` |
| 48 | `aA7P.JYxP` | func | `(i32 i32) -> (i32)` |
| 49 | `aA7P.YNo7` | func | `(i32) -> (i32)` |
| 50 | `aA7P.EwoX` | func | `(i32) -> (i32)` |
| 51 | `aA7P.pf2Y` | func | `(i32) -> (i32)` |
| 52 | `aA7P.yZb1` | func | `(i32) -> (i32)` |
| 53 | `aA7P.HAKn` | func | `(i32) -> ()` |
| 54 | `aA7P.SzCB` | func | `(i32 i32) -> (i32)` |
| 55 | `aA7P.noTk` | func | `(i32) -> (i32)` |
| 56 | `aA7P.eaUg` | func | `(i32 i32) -> ()` |
| 57 | `aA7P.Rcay` | func | `(i32 i32) -> (i32)` |
| 58 | `aA7P.Jaun` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `aA7P.nyvR` | func | `(i32 i32 i32) -> (i32)` |
| 60 | `aA7P.SQmR` | func | `(i32) -> (i32)` |
| 61 | `aA7P.SYWZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 62 | `aA7P.fT7c` | func | `(i32 i32 i32) -> ()` |
| 63 | `aA7P.lgfl` | func | `(i32 i32) -> ()` |
| 64 | `aA7P.LCP4` | func | `(i32) -> (i32)` |
| 65 | `aA7P.O1CB` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `aA7P.K9Gt` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `aA7P.inKt` | func | `(i32 i32 i32) -> ()` |
| 68 | `aA7P.qHnJ` | func | `(i32) -> ()` |
| 69 | `aA7P.RHLO` | func | `(i32 i32 i32) -> ()` |
| 70 | `aA7P.EOVp` | func | `(i32 i32) -> ()` |
| 71 | `aA7P.mZnF` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 72 | `aA7P.UkuP` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `aA7P.hfJH` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 74 | `aA7P.SJNc` | func | `(i32 i32 f64) -> ()` |
| 75 | `aA7P.Yk10` | func | `(i32) -> (i32)` |
| 76 | `aA7P.rv3e` | func | `(i32 i32) -> ()` |
| 77 | `aA7P.BRXm` | func | `(i32 i32 i32) -> ()` |
| 78 | `aA7P.irz0` | func | `(i32 i32 i32 i32) -> ()` |
| 79 | `aA7P.ZSPj` | func | `(i32 i32) -> ()` |
| 80 | `aA7P.CVRL` | func | `(i32 i32 i32) -> ()` |
| 81 | `aA7P.XzAB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 82 | `aA7P.oRQD` | func | `(i32) -> ()` |
| 83 | `aA7P.W5VL` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 84 | `aA7P.NpFe` | func | `(i32 i32 i32) -> ()` |
| 85 | `aA7P.VyTI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `aA7P.hfqD` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `aA7P.OXkT` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 88 | `aA7P.boPk` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 89 | `aA7P.mAGH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `aA7P.XoKb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 91 | `aA7P.AUPA` | func | `(i32 i32 i32) -> ()` |
| 92 | `aA7P.ufCO` | func | `(i32) -> ()` |
| 93 | `aA7P.jUgC` | func | `(i32) -> (i32)` |
| 94 | `aA7P.tI2u` | func | `(i32 i32) -> (i32)` |
| 95 | `aA7P.ysXU` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `aA7P.o1Ko` | func | `(i32 i32 i32) -> ()` |
| 97 | `aA7P.q6GX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `aA7P.xGcV` | func | `() -> (f64)` |
| 99 | `aA7P.eE9N` | func | `() -> (f64)` |
| 100 | `aA7P.dj75` | func | `(i32 i32) -> ()` |
| 101 | `aA7P.sSbi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `aA7P.Z6S7` | func | `(i32) -> (i32)` |
| 103 | `aA7P.L4sz` | func | `(i32) -> (i32)` |
| 104 | `aA7P.APnA` | func | `() -> (i32)` |
| 105 | `aA7P.nT5K` | func | `() -> (i32)` |
| 106 | `aA7P.s6mq` | func | `() -> (i32)` |
| 107 | `aA7P.MgEv` | func | `() -> (i32)` |
| 108 | `aA7P.Ve8y` | func | `(i32 i32) -> (i32)` |
| 109 | `aA7P.RY1h` | func | `(i32) -> ()` |
| 110 | `aA7P.MWR8` | func | `(i32) -> (i32)` |
| 111 | `aA7P.jRpz` | func | `(i32 i32) -> (i32)` |
| 112 | `aA7P.IzQ1` | func | `() -> (f64)` |
| 113 | `aA7P.yDzB` | func | `(i32) -> (i32)` |
| 114 | `aA7P.EanU` | func | `(i32 i32) -> ()` |
| 115 | `aA7P.nLIc` | func | `(i32 i32) -> ()` |
| 116 | `aA7P.w4Fx` | func | `(i32 i32) -> ()` |
| 117 | `aA7P.tGmb` | func | `(i32 f32) -> ()` |
| 118 | `aA7P.VrI5` | func | `(i32 f32) -> ()` |
| 119 | `aA7P.D03x` | func | `(i32 i32) -> ()` |
| 120 | `aA7P.cc8i` | func | `(i32 i32) -> ()` |
| 121 | `aA7P.FewC` | func | `(i32 i32) -> ()` |
| 122 | `aA7P.gV3C` | func | `(i32 i32) -> ()` |
| 123 | `aA7P.D9UU` | func | `(i32 i32 i32) -> ()` |
| 124 | `aA7P.Tcln` | func | `(i32 i32) -> (i32)` |
| 125 | `aA7P.Uuel` | func | `(i32 i32) -> ()` |
| 126 | `aA7P.JSVH` | func | `(i32 i32) -> ()` |
| 127 | `aA7P.wPkf` | func | `(i32 i32) -> ()` |
| 128 | `aA7P.z8Bk` | func | `(i32 i32) -> ()` |
| 129 | `aA7P.lb4R` | func | `(i32 f64) -> ()` |
| 130 | `aA7P.wfid` | func | `(i32 f64) -> ()` |
| 131 | `aA7P.WPeT` | func | `(i32 i32) -> ()` |
| 132 | `aA7P.iYMY` | func | `(i32 i32 i32) -> ()` |
| 133 | `aA7P.y1CK` | func | `(i32 i32) -> ()` |
| 134 | `aA7P.VExj` | func | `(i32 i32) -> (i32)` |
| 135 | `aA7P.SON5` | func | `(i32 i32 i32) -> ()` |
| 136 | `aA7P.HIlu` | func | `(i32 i32 i32) -> ()` |
| 137 | `aA7P.lglH` | func | `(i32 i32) -> (i32)` |
| 138 | `aA7P.Lqm1` | func | `(i32 i32) -> (i32)` |
| 139 | `aA7P.Y7Dn` | func | `(i32 i32 i32) -> ()` |
| 140 | `aA7P.fCgZ` | func | `(i32 i32 i32) -> ()` |
| 141 | `aA7P.B1nX` | func | `(i32 i32) -> (i32)` |
| 142 | `aA7P.aQ7t` | func | `(i32) -> (i32)` |
| 143 | `aA7P.lrMT` | func | `(i32) -> (i32)` |
| 144 | `aA7P.EorI` | func | `(i32 i32) -> ()` |
| 145 | `aA7P.ueFq` | func | `(i32 i32) -> ()` |
| 146 | `aA7P.m5m3` | func | `(i32 i32) -> ()` |
| 147 | `aA7P.RqpA` | func | `(i32 i32) -> ()` |
| 148 | `aA7P.Z9qI` | func | `(i32 i32) -> ()` |
| 149 | `aA7P.CnTV` | func | `(i32 i32) -> ()` |
| 150 | `aA7P.VqbN` | func | `(i32 i32) -> ()` |
| 151 | `aA7P.KQVd` | func | `(i32 f64) -> ()` |
| 152 | `aA7P.xGPw` | func | `(i32 i32) -> ()` |
| 153 | `aA7P.ZNWf` | func | `(i32 i32) -> ()` |
| 154 | `aA7P.n4zR` | func | `(i32 i32) -> ()` |
| 155 | `aA7P.rNMC` | func | `(i32 i32) -> ()` |
| 156 | `aA7P.CgJ3` | func | `(i32 i32) -> ()` |
| 157 | `aA7P.CJ0X` | func | `(i32 i32) -> ()` |
| 158 | `aA7P.AojK` | func | `(i32 i32) -> ()` |
| 159 | `aA7P.JoOs` | func | `(i32 i32) -> ()` |
| 160 | `aA7P.jel4` | func | `(i32 i32) -> ()` |
| 161 | `aA7P.Rov9` | func | `(i32 i32 i32) -> ()` |
| 162 | `aA7P.eFEk` | func | `(i32 i32 i32) -> ()` |
| 163 | `aA7P.fnPW` | func | `(i32 i32) -> (i32)` |
| 164 | `aA7P.uSE8` | func | `(i32 i32) -> (i32)` |
| 165 | `aA7P.FLCd` | func | `(i32 i32) -> ()` |
| 166 | `aA7P.dtu3` | func | `(i32 i32) -> ()` |
| 167 | `aA7P.SMoe` | func | `(i32 f64) -> ()` |
| 168 | `aA7P.PzU3` | func | `(i32 i32) -> ()` |
| 169 | `aA7P.IZy5` | func | `(i32 i32) -> ()` |
| 170 | `aA7P.qE3R` | func | `(i32 i32) -> ()` |
| 171 | `aA7P.zmjr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 172 | `aA7P.i8C9` | func | `(i32 f64) -> ()` |
| 173 | `aA7P.SKhr` | func | `(i32 f64) -> ()` |
| 174 | `aA7P.Zew2` | func | `(i32 f64) -> ()` |
| 175 | `aA7P.qggj` | func | `(i32 f64) -> ()` |
| 176 | `aA7P.RJJt` | func | `(i32 i32) -> ()` |
| 177 | `aA7P.ga4m` | func | `(i32 i32) -> ()` |
| 178 | `aA7P.n4KS` | func | `(i32 i32) -> ()` |
| 179 | `aA7P.UMMo` | func | `(i32 i32) -> ()` |
| 180 | `aA7P.p3HN` | func | `(i32 i32) -> ()` |
| 181 | `aA7P.QLtm` | func | `(i32 i32 i32) -> ()` |
| 182 | `aA7P.KqlG` | func | `(i32 i32) -> ()` |
| 183 | `aA7P.hrla` | func | `(i32 f32) -> ()` |
| 184 | `aA7P.YVx9` | func | `(i32 i32) -> ()` |
| 185 | `aA7P.VLic` | func | `(i32 i32) -> ()` |
| 186 | `aA7P.EPGk` | func | `(i32 i32) -> ()` |
| 187 | `aA7P.cfsa` | func | `(i32 i32) -> ()` |
| 188 | `aA7P.B2Bm` | func | `(i32 i32) -> ()` |
| 189 | `aA7P.t7iQ` | func | `(i32 i32) -> ()` |
| 190 | `aA7P.LnAV` | func | `(i32 i32) -> ()` |
| 191 | `aA7P.xzo6` | func | `(i32 i32) -> ()` |
| 192 | `aA7P.KuYU` | func | `(i32 i32) -> ()` |
| 193 | `aA7P.W6a5` | func | `(i32 i32) -> ()` |
| 194 | `aA7P.jgmV` | func | `(i32 i32) -> ()` |
| 195 | `aA7P.zlPC` | func | `(i32 i32) -> ()` |
| 196 | `aA7P.r9PU` | func | `(i32 i32) -> (i32)` |
| 197 | `aA7P.aXKn` | func | `(i32 i32 i32 i32) -> ()` |
| 198 | `aA7P.T7i7` | func | `(i32 i32) -> ()` |
| 199 | `aA7P.pvYJ` | func | `(i32 i32 i32) -> ()` |
| 200 | `aA7P.hO5V` | func | `(i32 i32) -> (i32)` |
| 201 | `aA7P.UmgY` | func | `(i32) -> (i32)` |
| 202 | `aA7P.Vxg4` | func | `(i32 i32) -> ()` |
| 203 | `aA7P.KIiU` | func | `(i32 i32) -> ()` |
| 204 | `aA7P.lZno` | func | `(i32 i32) -> ()` |
| 205 | `aA7P.SyUo` | func | `(i32 i32) -> ()` |
| 206 | `aA7P.VwYn` | func | `(i32 i32) -> ()` |
| 207 | `aA7P.pqtL` | func | `(i32 i32) -> ()` |
| 208 | `aA7P.b9V2` | func | `(i32 i32) -> ()` |
| 209 | `aA7P.HMgy` | func | `(i32 i32) -> ()` |
| 210 | `aA7P.D5cg` | func | `(i32) -> (i32)` |
| 211 | `aA7P.nYIE` | func | `(i32 i32 i32) -> ()` |
| 212 | `aA7P.q7Xs` | func | `(i32 i32) -> ()` |
| 213 | `aA7P.fVDb` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `aA7P.LFk6` | func | `(i32 i32) -> ()` |
| 215 | `aA7P.u7J6` | func | `(i32) -> ()` |
| 216 | `aA7P.HP1u` | func | `(i32 i32) -> ()` |
| 217 | `aA7P.seNW` | func | `(i32) -> (i32)` |
| 218 | `aA7P.TgSc` | func | `(i32 i32 i32) -> ()` |
| 219 | `aA7P.U318` | func | `(i32 i32) -> ()` |
| 220 | `aA7P.awWv` | func | `(i32 i32) -> ()` |
| 221 | `aA7P.y4oA` | func | `(i32 i32) -> ()` |
| 222 | `aA7P.GxeB` | func | `(i32 i32) -> ()` |
| 223 | `aA7P.Hosw` | func | `(i32 i32) -> (i32)` |
| 224 | `aA7P.dFsl` | func | `(i32 i32) -> ()` |
| 225 | `aA7P.niYw` | func | `(i32 i32) -> ()` |
| 226 | `aA7P.dHvD` | func | `(i32 i32) -> ()` |
| 227 | `aA7P.KZrK` | func | `(i32 i32) -> ()` |
| 228 | `aA7P.e1uG` | func | `(i32 i32) -> ()` |
| 229 | `aA7P.BIUy` | func | `(i32 i32) -> ()` |
| 230 | `aA7P.h0hS` | func | `(i32 i32) -> ()` |
| 231 | `aA7P.uovs` | func | `(i32 i32 f64 f64) -> (i32)` |
| 232 | `aA7P.bWqr` | func | `(i32) -> (i32)` |
| 233 | `aA7P.wEUz` | func | `(i32) -> ()` |
| 234 | `aA7P.sIED` | func | `(i32 f64) -> ()` |
| 235 | `aA7P.BHJb` | func | `(i32 i32) -> ()` |
| 236 | `aA7P.cyR9` | func | `(i32 i32) -> ()` |
| 237 | `aA7P.cABh` | func | `(i32 i32 i32) -> ()` |
| 238 | `aA7P.LzEL` | func | `(i32 i32) -> (i32)` |
| 239 | `aA7P.GiV9` | func | `(i32 i32) -> ()` |
| 240 | `aA7P.N4av` | func | `(i32 i32) -> ()` |
| 241 | `aA7P.CqTD` | func | `(i32 i32) -> ()` |
| 242 | `aA7P.Ny6K` | func | `(i32 i32 i32) -> ()` |
| 243 | `aA7P.x8NJ` | func | `(i32 i32) -> ()` |
| 244 | `aA7P.lRgP` | func | `(i32 i32) -> ()` |
| 245 | `aA7P.TfT5` | func | `(i32 i32) -> ()` |
| 246 | `aA7P.XnDc` | func | `(i32 i32 i32) -> ()` |
| 247 | `aA7P.iUgA` | func | `(i32 i32) -> ()` |
| 248 | `aA7P.zxKq` | func | `(i32 i32) -> ()` |
| 249 | `aA7P.GGlO` | func | `(i32 i32 i32) -> ()` |
| 250 | `aA7P.lT6k` | func | `(i32 i32) -> (i32)` |
| 251 | `aA7P.qWDb` | func | `(i32 i32) -> ()` |
| 252 | `aA7P.OBel` | func | `(i32 i32 i32) -> ()` |
| 253 | `aA7P.fSR1` | func | `(i32 i32) -> ()` |
| 254 | `aA7P.IcQk` | func | `(i32 f64) -> ()` |
| 255 | `aA7P.y1BM` | func | `(i32 i32) -> ()` |
| 256 | `aA7P.eyPN` | func | `(i32 f64) -> ()` |
| 257 | `aA7P.CQU9` | func | `(i32 i32 i32) -> ()` |
| 258 | `aA7P.LVSr` | func | `(i32 i32) -> ()` |
| 259 | `aA7P.L6Fz` | func | `(i32 i32 i32) -> ()` |
| 260 | `aA7P.EfNF` | func | `(i32 i32) -> ()` |
| 261 | `aA7P.RNFY` | func | `(i32 i32) -> ()` |
| 262 | `aA7P.TaaL` | func | `(i32 i32) -> ()` |
| 263 | `aA7P.zPOC` | func | `(i32 i32 i32) -> ()` |
| 264 | `aA7P.g5s4` | func | `(i32 i32) -> ()` |
| 265 | `aA7P.L6L8` | func | `(i32 i32) -> ()` |
| 266 | `aA7P.AdVD` | func | `(i32 i32) -> ()` |
| 267 | `aA7P.QGg7` | func | `(i32 i32) -> ()` |
| 268 | `aA7P.NQzr` | func | `(i32 f32) -> ()` |
| 269 | `aA7P.hPe4` | func | `(i32 f32) -> ()` |
| 270 | `aA7P.DHcz` | func | `(i32 i32) -> ()` |
| 271 | `aA7P.p3rR` | func | `(i32 i32) -> ()` |
| 272 | `aA7P.nSEq` | func | `(i32 i32) -> ()` |
| 273 | `aA7P.vhGx` | func | `(i32 i32) -> ()` |
| 274 | `aA7P.vNpy` | func | `(i32 i32) -> ()` |
| 275 | `aA7P.mCFc` | func | `(i32 i32) -> ()` |
| 276 | `aA7P.dz6B` | func | `(i32 i32) -> ()` |
| 277 | `aA7P.BShX` | func | `(i32 i32) -> ()` |
| 278 | `aA7P.RoBG` | func | `(i32 i32) -> ()` |
| 279 | `aA7P.oRNg` | func | `(i32 i32) -> ()` |
| 280 | `aA7P.HYSU` | func | `(i32 i32) -> ()` |
| 281 | `aA7P.tBw3` | func | `(i32 i32) -> ()` |
| 282 | `aA7P.jtLh` | func | `(i32 i32) -> ()` |
| 283 | `aA7P.ksQK` | func | `(i32 i32) -> ()` |
| 284 | `aA7P.Eohj` | func | `(i32 i32) -> ()` |
| 285 | `aA7P.yYCi` | func | `(i32 i32) -> ()` |
| 286 | `aA7P.Bvob` | func | `(i32 i32) -> ()` |
| 287 | `aA7P.gkqv` | func | `(i32 i32) -> ()` |
| 288 | `aA7P.efDP` | func | `(i32 i32 i32) -> ()` |
| 289 | `aA7P.xKLL` | func | `(i32 i32 i32) -> ()` |
| 290 | `aA7P.MKoe` | func | `(i32 i32) -> ()` |
| 291 | `aA7P.zV63` | func | `(i32 i32) -> ()` |
| 292 | `aA7P.ZPzu` | func | `(i32 i32) -> ()` |
| 293 | `aA7P.W5cE` | func | `(i32 i32) -> ()` |
| 294 | `aA7P.HpO3` | func | `(i32 i32) -> ()` |
| 295 | `aA7P.J4HK` | func | `(i32 i32) -> ()` |
| 296 | `aA7P.wjqI` | func | `(i32 i32) -> ()` |
| 297 | `aA7P.lNKF` | func | `(i32 i32) -> ()` |
| 298 | `aA7P.QpHS` | func | `(i32 i32) -> ()` |
| 299 | `aA7P.lkYB` | func | `(i32 i32) -> ()` |
| 300 | `aA7P.OybR` | func | `(i32 i32) -> ()` |
| 301 | `aA7P.ZvcS` | func | `(i32 i32) -> (i32)` |
| 302 | `aA7P.Q5Le` | func | `(i32 i32) -> ()` |
| 303 | `aA7P.vTMv` | func | `(i32 i32 i32) -> ()` |
| 304 | `aA7P.J2Pd` | func | `(i32 i32) -> ()` |
| 305 | `aA7P.B7Xk` | func | `(i32 i32) -> ()` |
| 306 | `aA7P.PjGw` | func | `(i32 i32) -> ()` |
| 307 | `aA7P.w3oQ` | func | `(i32 i32 i32) -> ()` |
| 308 | `aA7P.dGkX` | func | `(i32 i32) -> (i32)` |
| 309 | `aA7P.VFEv` | func | `(i32 i32 i32) -> ()` |
| 310 | `aA7P.hEjE` | func | `(i32 i32 i32) -> ()` |
| 311 | `aA7P.nXb2` | func | `(i32 i32) -> ()` |
| 312 | `aA7P.F6m5` | func | `(i32 i32) -> ()` |
| 313 | `aA7P.CuZt` | func | `(i32 i32) -> ()` |
| 314 | `aA7P.GtVv` | func | `(i32 i32) -> ()` |
| 315 | `aA7P.pAa3` | func | `(i32 i32) -> (i32)` |
| 316 | `aA7P.WeSM` | func | `(i32) -> (i32)` |
| 317 | `aA7P.IRqj` | func | `(i32) -> (i32)` |
| 318 | `aA7P.k8VJ` | func | `(i32) -> (i32)` |
| 319 | `aA7P.zbmk` | func | `(i32) -> (i32)` |
| 320 | `aA7P.Igtb` | func | `(i32) -> (i32)` |
| 321 | `aA7P.iz2H` | func | `(i32) -> (i32)` |
| 322 | `aA7P.dx6X` | func | `(i32) -> (i32)` |
| 323 | `aA7P.WxfR` | func | `(i32) -> (i32)` |
| 324 | `aA7P.xgcS` | func | `(i32) -> (i32)` |
| 325 | `aA7P.uOO3` | func | `(i32) -> (i32)` |
| 326 | `aA7P.W342` | func | `(i32) -> (i32)` |
| 327 | `aA7P.Mxst` | func | `(i32) -> (i32)` |
| 328 | `aA7P.HsZP` | func | `(i32) -> (i32)` |
| 329 | `aA7P.J9W9` | func | `(i32) -> (i32)` |
| 330 | `aA7P.oATo` | func | `(i32) -> (f64)` |
| 331 | `aA7P.QP8p` | func | `(i32) -> (f64)` |
| 332 | `aA7P.jBxD` | func | `(i32) -> (i32)` |
| 333 | `aA7P.PPTQ` | func | `(i32) -> (f64)` |
| 334 | `aA7P.mMfj` | func | `(i32) -> (i32)` |
| 335 | `aA7P.H2Y4` | func | `(i32) -> (i32)` |
| 336 | `aA7P.NHFw` | func | `(i32) -> (i32)` |
| 337 | `aA7P.BnTd` | func | `(i32) -> (i32)` |
| 338 | `aA7P.NIyp` | func | `(i32) -> (i32)` |
| 339 | `aA7P.nR1P` | func | `(i32) -> (i32)` |
| 340 | `aA7P.aO0r` | func | `(i32) -> (i32)` |
| 341 | `aA7P.nxRl` | func | `(i32) -> (i32)` |
| 342 | `aA7P.eiiK` | func | `(i32) -> (i32)` |
| 343 | `aA7P.SPDc` | func | `(i32) -> (i32)` |
| 344 | `aA7P.Jg9z` | func | `(i32) -> (i32)` |
| 345 | `aA7P.HTll` | func | `(i32) -> (i32)` |
| 346 | `aA7P.CnBw` | func | `(i32) -> (i32)` |
| 347 | `aA7P.bX1M` | func | `(i32 i32 i32) -> (i32)` |
| 348 | `aA7P.iB7o` | func | `() -> (i32)` |
| 349 | `aA7P.t9eW` | func | `(i32 i32) -> ()` |
| 350 | `aA7P.mWKH` | func | `(i32 i32 i32) -> ()` |
| 351 | `aA7P.wtpk` | func | `(i32 i32 i32) -> ()` |
| 352 | `aA7P.nxzb` | func | `(i32 i32) -> (i32)` |
| 353 | `aA7P.eNJb` | func | `(i32) -> (i32)` |
| 354 | `aA7P.xdhB` | func | `(i32 i32 i32) -> (i32)` |
| 355 | `aA7P.aBem` | func | `(i32) -> ()` |
| 356 | `aA7P.T9r3` | func | `(i32) -> (i32)` |
| 357 | `aA7P.SXcY` | func | `(i32 i32) -> ()` |
| 358 | `aA7P.RvGV` | func | `(i32) -> (i32)` |
| 359 | `aA7P.J7QU` | func | `(i32) -> (i32)` |
| 360 | `aA7P.HgKn` | func | `(i32) -> (i32)` |
| 361 | `aA7P.pkPZ` | func | `(i32) -> (i32)` |
| 362 | `aA7P.elsh` | func | `(i32) -> (i32)` |
| 363 | `aA7P.zoCx` | func | `(i32 i32) -> ()` |
| 364 | `aA7P.dxyB` | func | `(i32 i32) -> ()` |
| 365 | `aA7P.imjA` | func | `(i32 i32) -> ()` |
| 366 | `aA7P.OyGS` | func | `(i32 i32) -> ()` |
| 367 | `aA7P.HN4w` | func | `(i32 i32) -> ()` |
| 368 | `aA7P.L5m7` | func | `(i32 i32) -> ()` |
| 369 | `aA7P.HS6E` | func | `(i32 i32) -> ()` |
| 370 | `aA7P.uafQ` | func | `(i32 i32 i32) -> ()` |
| 371 | `aA7P.caMU` | func | `(i32 i32) -> ()` |
| 372 | `aA7P.lV7S` | func | `(i32 i32) -> (i32)` |
| 373 | `aA7P.nh3D` | func | `(i32) -> (i32)` |
| 374 | `aA7P.Biyq` | func | `(i32) -> (i32)` |
| 375 | `aA7P.YAD2` | func | `(i32 i32) -> ()` |
| 376 | `aA7P.tmqK` | func | `(i32) -> (i32)` |
| 377 | `aA7P.FBat` | func | `(i32 f64 f64) -> (i32)` |
| 378 | `aA7P.IZsG` | func | `(i32 i32 i32) -> (i32)` |
| 379 | `aA7P.NxEG` | func | `(i32 i32) -> ()` |
| 380 | `aA7P.vyox` | func | `(i32) -> (i32)` |
| 381 | `aA7P.rBnW` | func | `(i32) -> (i32)` |
| 382 | `aA7P.sM6m` | func | `(i32) -> (i32)` |
| 383 | `aA7P.stiK` | func | `(i32) -> (i32)` |
| 384 | `aA7P.l79M` | func | `(i32) -> (i32)` |
| 385 | `aA7P.UEct` | func | `(i32) -> (i32)` |
| 386 | `aA7P.Yl6P` | func | `(i32 i32) -> ()` |
| 387 | `aA7P.mqoi` | func | `(i32 i32) -> (i32)` |
| 388 | `aA7P.jpfX` | func | `(i32 i32) -> (i32)` |
| 389 | `aA7P.npbj` | func | `(i32 i32) -> (i32)` |
| 390 | `aA7P.ncto` | func | `(i32 i32) -> (i32)` |
| 391 | `aA7P.AcZf` | func | `(i32 i32) -> (i32)` |
| 392 | `aA7P.uiM4` | func | `(i32 i32) -> (i32)` |
| 393 | `aA7P.Xmns` | func | `(f64) -> (i32)` |
| 394 | `aA7P.AvMS` | func | `(i32 i32) -> (i32)` |
| 395 | `aA7P.Blc9` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `SQin` | func | 692 | `(i32 i32 i32) -> (i32)` |
| `xc3h` | func | 3530 | `() -> (f64)` |
| `BRMX` | func | 1030 | `(i32 i32) -> (i32)` |
| `rKYm` | func | 3378 | `() -> (i32 i32)` |
| `osqT` | func | 3366 | `(i32) -> (i32 i32)` |
| `jMc8` | func | 3350 | `(i32 i32) -> (i32 i32)` |
| `O2AW` | func | 1579 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ul67` | func | 1470 | `(i32) -> (i32)` |
| `qBWq` | func | 2762 | `(i32) -> (i32)` |
| `rToj` | func | 2761 | `(i32) -> (i32)` |
| `fhkH` | func | 2258 | `(i32 f64) -> (i32)` |
| `CyN8` | func | 2832 | `(i32 i32) -> ()` |
| `CEIh` | func | 750 | `(i32 i32) -> (i32)` |
| `Xe5G` | func | 1285 | `(i32 i32) -> ()` |
| `hzKv` | func | 1962 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DOYO` | func | 1976 | `(i32 i32) -> (i32)` |
| `taLA` | func | 2691 | `(i32) -> (i32)` |
| `cgfL` | func | 3130 | `(i32) -> ()` |
| `WRp7` | func | 3349 | `(i32 i32) -> (i32 i32)` |
| `N5cp` | func | 809 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MboR` | func | 2092 | `(i32 i32 f64 f64 f64) -> ()` |
| `rFkN` | func | 3403 | `(i32 i32 i32 i32) -> ()` |
| `f7TV` | func | 2608 | `(i32 i32) -> (i32)` |
| `yTQd` | func | 1574 | `(i32 f64 f64) -> (i32)` |
| `pBqL` | func | 1705 | `(i32 i32) -> (i32)` |
| `FGr8` | func | 545 | `(i32 f64 i32) -> (i32)` |
| `xClp` | func | 3556 | `(f64) -> (f64)` |
| `ryyu` | func | 1841 | `(i32 i32 i32 i32) -> (i32)` |
| `lyYQ` | func | 3155 | `(i32) -> (i32)` |
| `kBpQ` | func | 841 | `(i32 i32) -> (i32)` |
| `AKjJ` | func | 1396 | `(i32 i32 i32 i32) -> (i32)` |
| `KyHp` | func | 3322 | `(i32 i32) -> ()` |
| `DNZJ` | func | 2609 | `(i32 i32) -> (i32)` |
| `IWLf` | global | 2 | `` |
| `jZP4` | func | 2779 | `(i32 i32) -> ()` |
| `DZyM` | func | 2888 | `(i32 i32) -> ()` |
| `xlTs` | func | 1625 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Iugm` | func | 2769 | `(i32) -> (i32)` |
| `ONcp` | func | 1443 | `(i32 i32 i32) -> (i32)` |
| `o5RF` | func | 796 | `(i32 i32) -> (i32)` |
| `lqaD` | func | 833 | `(i32) -> (i32)` |
| `CfEB` | func | 3363 | `(i32) -> (i32 i32)` |
| `JgLL` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `HmC2` | func | 3119 | `(i32) -> (i32)` |
| `MDR6` | func | 989 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `DOj0` | func | 2520 | `(i32 f64) -> (i32)` |
| `YMkh` | func | 1788 | `(i32 i32) -> (i32)` |
| `QhxW` | func | 2396 | `(i32 i32) -> (i32)` |
| `hexs` | func | 1521 | `(i32 i32 i32) -> (i32)` |
| `XNvj` | func | 3361 | `(i32) -> (i32 i32)` |
| `uCed` | func | 3365 | `(i32) -> (i32 i32)` |
| `F6qp` | func | 2170 | `(i32) -> (i32)` |
| `N8KI` | func | 3484 | `() -> ()` |
| `gbGF` | func | 2191 | `(i32 i32 i32 i32) -> ()` |
| `dGOF` | func | 894 | `(i32 i32 i32) -> (i32)` |
| `kUsT` | func | 3309 | `(i32 i32) -> (i32)` |
| `hnk5` | func | 1690 | `(i32 i32) -> (i32)` |
| `Zszp` | func | 2768 | `(i32) -> (i32)` |
| `sVew` | func | 3348 | `(i32 i32) -> (i32 i32)` |
| `gH4V` | func | 1064 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lmOg` | func | 1424 | `(i32 i32) -> (i32)` |
| `M0qI` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `UjWY` | func | 1462 | `(i32) -> (i32)` |
| `Fld4` | func | 2780 | `(i32) -> ()` |
| `BYs2` | func | 1871 | `(i32) -> ()` |
| `hTkj` | func | 3316 | `(i32 i32 i32 i32) -> (i32)` |
| `BZKb` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `gX4E` | func | 2190 | `(i32) -> (i32)` |
| `zMuJ` | func | 2868 | `(i32) -> ()` |
| `hI6m` | func | 3351 | `(i32 i32) -> (i32 i32)` |
| `oKkY` | func | 1725 | `(i32 f64) -> (f64)` |
| `BcUy` | func | 1401 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `w4xa` | func | 1637 | `(i32) -> (i32)` |
| `Ws5X` | func | 1657 | `(i32 i32 i32 i32) -> ()` |
| `iYJV` | func | 3108 | `(i32) -> (i32)` |
| `ah1r` | func | 2436 | `(i32 i32) -> (i32)` |
| `BJVx` | func | 2049 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `x7fG` | func | 3380 | `() -> (i32 i32)` |
| `HzVj` | func | 2712 | `(i32) -> (i32)` |
| `btUU` | func | 3354 | `(i32 i32) -> (i32 i32)` |
| `BxtN` | func | 1349 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `pjs6` | func | 3571 | `(i32) -> ()` |
| `dXZK` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `XZW1` | func | 1683 | `(i32 i32 i32 i32) -> (i32)` |
| `rDRR` | func | 2760 | `(i32) -> (f64)` |
| `pctM` | func | 3414 | `(i32 i32 i32) -> ()` |
| `liHQ` | func | 3364 | `(i32) -> (i32 i32)` |
| `CPSB` | func | 3362 | `(i32) -> (i32 i32)` |
| `cM9j` | func | 3340 | `(i32 i32 i32) -> (i32 i32)` |
| `o318` | func | 1804 | `(i32 f64 f64 f64) -> (i32)` |
| `Es3N` | func | 1482 | `(i32 i32) -> (i32)` |
| `h4ma` | func | 2766 | `(i32) -> (i32)` |
| `ZfqG` | func | 2585 | `(i32 i32 i32 i32) -> ()` |
| `H1fK` | func | 2804 | `(i32) -> (i32)` |
| `RuOp` | func | 1497 | `(i32) -> ()` |
| `Kxaz` | func | 1912 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `r8dv` | func | 2117 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `eM9t` | func | 3289 | `() -> ()` |
| `mWQX` | global | 1 | `` |
| `Welq` | func | 2275 | `(i32 f64 f64 f64) -> (i32)` |
| `kPAk` | func | 874 | `(i32 i32 i32 i32) -> (i32)` |
| `TBh4` | func | 2960 | `(i32 i32) -> ()` |
| `MwjD` | func | 2648 | `(i32 i32) -> (i32)` |
| `i8Dp` | func | 3083 | `(i32) -> (i32)` |
| `udL5` | func | 1284 | `(i32 i32) -> (i32)` |
| `Mg9J` | func | 1678 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QUoq` | func | 879 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `OAHg` | func | 2293 | `(i32 i32) -> ()` |
| `zcB4` | func | 1633 | `() -> (i32)` |
| `CzuT` | func | 2519 | `(i32 i32) -> ()` |
| `KQOl` | func | 3412 | `(i32 i32 i32) -> (i32)` |
| `IRkW` | func | 1800 | `(i32 i32) -> ()` |
| `eHbV` | func | 2889 | `() -> (i32)` |
| `FCpO` | func | 2461 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mEeT` | func | 2607 | `(i32 i32) -> (i32)` |
| `j0Y9` | func | 1573 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `jQw0` | func | 2803 | `(i32) -> (i32)` |
| `vt2d` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `FMeP` | func | 2794 | `(i32 i32) -> (i32)` |
| `ihHg` | func | 2229 | `(i32 i32) -> ()` |
| `sVWg` | func | 1736 | `(i32 i32 i32) -> (i32)` |
| `jr10` | func | 3561 | `() -> (i32)` |
| `hqN2` | func | 2763 | `(i32) -> (i32)` |
| `TOc7` | func | 2747 | `(i32) -> (i32)` |
| `Ce8O` | func | 2783 | `(i32) -> (i32)` |
| `eGXD` | func | 3472 | `(i32 i32 i32) -> ()` |
| `aQGI` | func | 2032 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wNV0` | func | 3091 | `(i32) -> (i32)` |
| `r5Mx` | func | 2795 | `(i32 i32) -> (i32)` |
| `bN0H` | func | 2364 | `(i32) -> (i32)` |
| `JsbO` | func | 3535 | `(i32) -> ()` |
| `FSfo` | func | 2793 | `(i32) -> (i32)` |
| `A0YC` | func | 1395 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `xCRV` | func | 2318 | `(i32 i32) -> (i32)` |
| `nYhF` | func | 2767 | `(i32) -> (i32)` |
| `gEMW` | func | 2385 | `(i32 f64) -> (i32)` |
| `naBB` | func | 3482 | `(i32) -> ()` |
| `mTxI` | func | 2067 | `(i32 i32 i32 i32) -> (i32)` |
| `eNZX` | func | 2786 | `(i32) -> (i32)` |
| `I35t` | func | 1444 | `(i32 i32 i32) -> ()` |
| `rYZq` | func | 1508 | `(i32 i32) -> (i32)` |
| `IcZo` | func | 3534 | `(i32) -> (i32)` |
| `WSAw` | func | 2550 | `(i32 i32) -> ()` |
| `JyC5` | func | 2746 | `(i32 i32) -> ()` |
| `HE8S` | func | 1954 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `G6NG` | func | 3379 | `() -> (i32 i32)` |
| `EsxD` | func | 2634 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `a68s` | func | 3441 | `() -> (i32)` |
| `G3OM` | func | 2111 | `(i32 i32) -> (i32)` |
| `qEDN` | func | 2123 | `(i32) -> ()` |
| `EyWN` | func | 2853 | `() -> (i32)` |
| `WEXn` | func | 2802 | `(i32) -> (i32)` |
| `b4D6` | func | 2042 | `() -> (i32)` |
| `SJ9b` | func | 3353 | `(i32 i32) -> (i32 i32)` |
| `mlv3` | func | 1723 | `(i32 i32) -> (i32)` |
| `KxEF` | func | 2785 | `(i32 i32) -> ()` |
| `IXLy` | func | 2764 | `(i32) -> (i32)` |
| `SYzg` | func | 2852 | `(i32) -> ()` |
| `pEyL` | func | 2662 | `(i32 i32 i32 i32) -> (i32)` |
| `d2Wr` | func | 1601 | `(i32 i32) -> (i32)` |
| `rhZC` | func | 736 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `t03X` | func | 1722 | `(i32 i32) -> (i32)` |
| `R6zN` | func | 2610 | `(i32 i32) -> (i32)` |
| `cqbK` | func | 3352 | `(i32 i32) -> (i32 i32)` |
| `INll` | func | 2765 | `(i32) -> (i32)` |
| `CeBB` | func | 1029 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `A98l` | func | 2784 | `(i32) -> (i32)` |
| `Lry5` | func | 1051 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `ymp5` | func | 3560 | `() -> (i32)` |
| `Qb7S` | func | 2099 | `(i32 i32) -> ()` |
| `IQk7` | func | 2975 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 864 · max 864
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2304744, `i32` = i32.const 2305380

## Functions

- 3,178 bodies · 4,436,402 code bytes · avg 1.4 KB
- instruction scan: 3,178 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 113 |
| <= 128 bytes | 289 |
| <= 256 bytes | 414 |
| <= 512 bytes | 735 |
| <= 1024 bytes | 631 |
| <= 2048 bytes | 453 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 105 |
| <= 16384 bytes | 33 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32) -> ()` | 162 | 122,731 | 58,968 | local.get×16784, i32.const×6990, i32.add×3397, local.set×3352, i32.load×3127 |
| 1 | `(i32 i32 i32 i32) -> ()` | 207 | 197,054 | 89,499 | local.get×26367, i32.const×9950, i32.load×5653, local.set×4918, local.tee×4606 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 176 | 88,001 | 39,123 | local.get×11907, i32.const×4935, local.set×2150, i32.load×1868, i32.add×1828 |
| 3 | `(i32 i32) -> ()` | 105 | 36,507 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,744 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,620 | 19,707 | local.get×5136, i32.const×2290, local.tee×1175, i32.add×1056, local.set×993 |
| 6 | `(i32 i32 i32) -> ()` | 66 | 33,386 | 14,825 | local.get×4286, i32.const×2023, i32.load×927, i32.add×674, local.tee×655 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 9 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 23,743 | 11,209 | local.get×3269, i32.const×1368, local.set×656, br_if×494, i32.load×486 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,468 | 8,478 | local.get×3151, i32.const×1021, i64.store×881, i32.store×704, i64.const×516 |
| 21 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 23 | `(i32 i32) -> ()` | 82 | 29,324 | 13,223 | local.get×4676, i32.const×1471, i32.store×707, i32.add×699, local.tee×656 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,850 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 49 | `(i32 i32 i32 i32 i32) -> ()` | 80 | 27,920 | 13,103 | local.get×3731, i32.const×1900, i32.add×766, local.set×728, end×584 |
| 54 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,353 | 10,826 | local.get×3280, i32.const×1098, local.set×617, i32.load×541, br_if×489 |
| 73 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 215 | `(i32 i32) -> ()` | 10 | 32,491 | 15,678 | local.get×5545, i32.load×1518, i32.const×1191, end×988, i32.add×890 |
| 240 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 778 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1056 | `(i32 i32) -> (i32)` | 44 | 22,272 | 8,535 | local.get×2718, i32.const×973, i64.store×647, i32.load×412, local.set×390 |
| 1715 | `(i32 i32) -> (i32)` | 179 | 53,787 | 19,472 | local.get×6486, i32.const×2544, i64.store×1892, i64.load×1058, i64.const×1049 |
| 2145 | `(i32 i32) -> ()` | 111 | 40,004 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2825 | `(i32 i32) -> ()` | 401 | 143,247 | 64,490 | local.get×18497, i32.const×8065, local.set×3848, i32.load×3148, end×2806 |
| 3123 | `(i32 i32 i32 i32) -> ()` | 137 | 31,686 | 14,424 | local.get×4297, i32.const×1541, local.tee×753, local.set×698, br_if×633 |
| 3143 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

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
| `local.get` | 593,825 |
| `i32.const` | 249,445 |
| `local.tee` | 108,555 |
| `local.set` | 104,324 |
| `i32.load` | 100,969 |
| `i32.add` | 94,819 |
| `end` | 86,565 |
| `br_if` | 69,431 |
| `i32.store` | 51,041 |
| `block` | 40,445 |
| `i64.store` | 36,777 |
| `i64.const` | 34,904 |
| `if` | 33,385 |
| `call` | 33,366 |
| `i64.load` | 27,297 |
| `i32.sub` | 26,303 |
| `br` | 25,370 |
| `i32.eqz` | 20,928 |
| `select` | 18,505 |
| `i32.and` | 17,994 |
| `i32.shl` | 17,586 |
| `i32.load8_u` | 17,349 |
| `i32.ne` | 17,103 |
| `i32.eq` | 15,029 |
| `i32.store8` | 14,609 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,178/3,178 (degraded: 0)
