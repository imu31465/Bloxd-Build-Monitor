# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `bvbs3a.145410a6` · analyzed 2026-12-12T01:22:35+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.fcbf7544e9e90d2f0a11.wasm
> 5,221,617 bytes (5.0 MB) · sha256 `5b1c71d239548558…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,200,056 → 5,221,617 bytes (+21,561)
- defined functions 3,084 → 3,091
- code bytes 4,285,695 → 4,306,511
- data bytes 863,466 → 864,239
- name-section module id `b9e2a626aa50e87d.11196` → `6ace758669c18b39.11195`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,091 / 286 |
| Exports / imports | 172 / 287 |
| Code bytes (function bodies) | 4,306,511 (4.1 MB) |
| Total local variables | 33,049 |
| Instructions (scanable bodies) | 2,020,226 |
| Data segments / bytes | 4,200 / 864,239 |
| Element segments / entries | 1 / 776 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `6ace758669c18b39.11195` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,591 | 185 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,150 | 3091 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,559 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,312,200 | 3091 |
| 11 | data | 898,186 | 4200 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `HQO4.iIZb` | memory | `[128..14648]` |
| 0 | `HQO4.UKen` | func | `(i32) -> (f64)` |
| 1 | `HQO4.isOg` | func | `(i32) -> (i32)` |
| 2 | `HQO4.FwNs` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `HQO4.qLBp` | func | `(i32) -> (i32)` |
| 4 | `HQO4.x2hO` | func | `(i32) -> ()` |
| 5 | `HQO4.NuUP` | func | `(i32 i32) -> ()` |
| 6 | `HQO4.yH4O` | func | `(i32 i32) -> ()` |
| 7 | `HQO4.HY6R` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `HQO4.crrE` | func | `(i32 i32) -> (i32)` |
| 9 | `HQO4.VMBj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `HQO4.u6lF` | func | `(i32 i32) -> (i32)` |
| 11 | `HQO4.Eajl` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `HQO4.Trpb` | func | `(i32) -> (i32)` |
| 13 | `HQO4.UwvX` | func | `(i32 i32) -> (i32)` |
| 14 | `HQO4.hCnl` | func | `(i32 i32) -> (i32)` |
| 15 | `HQO4.Sl6Q` | func | `(i32 i32) -> ()` |
| 16 | `HQO4.ot6B` | func | `(i32) -> (i32)` |
| 17 | `HQO4.VTLJ` | func | `(i32) -> (i32)` |
| 18 | `HQO4.BKcj` | func | `(i32) -> (i32)` |
| 19 | `HQO4.IW5n` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `HQO4.uapG` | func | `(i32) -> ()` |
| 21 | `HQO4.G1Yp` | func | `(i32 i32) -> ()` |
| 22 | `HQO4.dm6E` | func | `(i32 i32) -> ()` |
| 23 | `HQO4.ywZS` | func | `(i32 i32) -> (i32)` |
| 24 | `HQO4.FtZp` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `HQO4.PzJa` | func | `(i32) -> (i32)` |
| 26 | `HQO4.ccoQ` | func | `() -> (f64)` |
| 27 | `HQO4.lyL9` | func | `(i32 i32) -> ()` |
| 28 | `HQO4.eHau` | func | `(i32) -> (i32)` |
| 29 | `HQO4.ZeAO` | func | `(i32) -> (i32)` |
| 30 | `HQO4.BTe5` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `HQO4.gzgr` | func | `(i32) -> (i32)` |
| 32 | `HQO4.j9A6` | func | `(i32) -> (i32)` |
| 33 | `HQO4.yc7R` | func | `(i32) -> (i32)` |
| 34 | `HQO4.MAVE` | func | `(i32 i32) -> (i32)` |
| 35 | `HQO4.TB1v` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `HQO4.nwLq` | func | `(i32) -> (i32)` |
| 37 | `HQO4.IdOh` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `HQO4.qZeI` | func | `(i32) -> (i32)` |
| 39 | `HQO4.oYgk` | func | `(i32 i32) -> ()` |
| 40 | `HQO4.oEEk` | func | `(i32 i32) -> (i32)` |
| 41 | `HQO4.xWVe` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `HQO4.I0ym` | func | `(i32) -> (i32)` |
| 43 | `HQO4.ogp8` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `HQO4.rqQW` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `HQO4.YcT7` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `HQO4.SriP` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `HQO4.Fhir` | func | `() -> (i32)` |
| 48 | `HQO4.Ys9D` | func | `(i32) -> ()` |
| 49 | `HQO4.mZGr` | func | `(i32 i32 i32) -> ()` |
| 50 | `HQO4.KU70` | func | `(i32 i32) -> ()` |
| 51 | `HQO4.Gew3` | func | `(i32 i32) -> ()` |
| 52 | `HQO4.l3NS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `HQO4.ZOpA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `HQO4.JdQv` | func | `(i32 f32 f32) -> ()` |
| 55 | `HQO4.VvkX` | func | `(i32 f32 f32) -> ()` |
| 56 | `HQO4.Gij1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `HQO4.ghj4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `HQO4.KFfi` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `HQO4.gdAP` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `HQO4.aB6j` | func | `(i32 i32 i32) -> ()` |
| 61 | `HQO4.AFcz` | func | `(i32 i32 i32) -> ()` |
| 62 | `HQO4.ED25` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `HQO4.mT29` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `HQO4.Do1q` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `HQO4.d6gO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `HQO4.znmS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `HQO4.bVV6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `HQO4.kDuS` | func | `(i32) -> (i32)` |
| 69 | `HQO4.XVnt` | func | `(i32) -> ()` |
| 70 | `HQO4.wDkQ` | func | `(i32) -> (i32)` |
| 71 | `HQO4.gOHf` | func | `(i32 i32) -> (i32)` |
| 72 | `HQO4.K0JW` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `HQO4.Bw4k` | func | `(i32 i32 i32) -> ()` |
| 74 | `HQO4.E6Jf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `HQO4.k5JX` | func | `() -> (f64)` |
| 76 | `HQO4.Fvsw` | func | `() -> (f64)` |
| 77 | `HQO4.zOno` | func | `(i32 i32) -> ()` |
| 78 | `HQO4.hRnJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `HQO4.QMvO` | func | `(i32 i32 i32) -> ()` |
| 80 | `HQO4.wwjB` | func | `(i32 i32 i32) -> ()` |
| 81 | `HQO4.GcDt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `HQO4.lJRS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `HQO4.kqxw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `HQO4.X0EM` | func | `(i32 i32) -> ()` |
| 85 | `HQO4.i1Op` | func | `(i32 i32) -> ()` |
| 86 | `HQO4.truT` | func | `(i32 i32 i32) -> ()` |
| 87 | `HQO4.eo4R` | func | `(i32 i32 i32) -> ()` |
| 88 | `HQO4.Rwbs` | func | `(i32) -> (i32)` |
| 89 | `HQO4.AvVo` | func | `(i32 i32) -> ()` |
| 90 | `HQO4.LSeQ` | func | `(i32 i32) -> ()` |
| 91 | `HQO4.IfY9` | func | `(i32 i32 i32) -> ()` |
| 92 | `HQO4.BR0K` | func | `(i32 i32 i32) -> ()` |
| 93 | `HQO4.Kh3z` | func | `(i32) -> (i32)` |
| 94 | `HQO4.dPF7` | func | `(i32) -> (i32)` |
| 95 | `HQO4.e3uG` | func | `(i32 i32) -> (i32)` |
| 96 | `HQO4.VK1p` | func | `(i32 i32) -> (i32)` |
| 97 | `HQO4.v1OS` | func | `(i32 i32) -> ()` |
| 98 | `HQO4.QaXd` | func | `(i32 i32) -> ()` |
| 99 | `HQO4.Iwoe` | func | `(i32 i32 i32) -> ()` |
| 100 | `HQO4.AMwU` | func | `(i32 i32 i32) -> ()` |
| 101 | `HQO4.r4Tf` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `HQO4.SO8A` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `HQO4.MOOI` | func | `(i32 i32 f32) -> ()` |
| 104 | `HQO4.HWJJ` | func | `(i32 i32 f32) -> ()` |
| 105 | `HQO4.FqAH` | func | `(i32 i32 i32) -> ()` |
| 106 | `HQO4.O3Vp` | func | `(i32 i32 i32) -> ()` |
| 107 | `HQO4.Q3pI` | func | `(i32 i32 i32) -> ()` |
| 108 | `HQO4.ZIbM` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `HQO4.DxZj` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `HQO4.SWlt` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `HQO4.Ho5s` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `HQO4.ZLZn` | func | `(i32 i32) -> ()` |
| 113 | `HQO4.RGwx` | func | `(i32 i32) -> ()` |
| 114 | `HQO4.Qlhx` | func | `(i32 i32) -> ()` |
| 115 | `HQO4.bZiZ` | func | `(i32 i32) -> ()` |
| 116 | `HQO4.QMCX` | func | `(i32) -> (i32)` |
| 117 | `HQO4.JOkK` | func | `(i32) -> (i32)` |
| 118 | `HQO4.cUgk` | func | `(i32) -> (i32)` |
| 119 | `HQO4.gc3I` | func | `(i32) -> (i32)` |
| 120 | `HQO4.jp4V` | func | `(i32 i32) -> ()` |
| 121 | `HQO4.l6MR` | func | `(i32 i32) -> ()` |
| 122 | `HQO4.R6CD` | func | `(i32 i32) -> ()` |
| 123 | `HQO4.CTjb` | func | `(i32 i32) -> ()` |
| 124 | `HQO4.UAY7` | func | `(i32 i32) -> (i32)` |
| 125 | `HQO4.WW7U` | func | `(i32 i32) -> (i32)` |
| 126 | `HQO4.c9yo` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `HQO4.J8ib` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `HQO4.wJii` | func | `(i32) -> (i32)` |
| 129 | `HQO4.dyxc` | func | `(i32) -> (i32)` |
| 130 | `HQO4.Ww6O` | func | `(i32 i32) -> ()` |
| 131 | `HQO4.w7uH` | func | `(i32 i32) -> ()` |
| 132 | `HQO4.lG25` | func | `(i32) -> (i32)` |
| 133 | `HQO4.WjXi` | func | `(i32) -> (i32)` |
| 134 | `HQO4.Jw3M` | func | `(i32) -> (i32)` |
| 135 | `HQO4.Mb4h` | func | `(i32 i32) -> ()` |
| 136 | `HQO4.tLSU` | func | `(i32 i32) -> ()` |
| 137 | `HQO4.HdaG` | func | `(i32 i32 i32) -> ()` |
| 138 | `HQO4.DOVh` | func | `(i32 i32 i32) -> ()` |
| 139 | `HQO4.UibI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `HQO4.ffwv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `HQO4.rxmc` | func | `(i32 i32) -> ()` |
| 142 | `HQO4.IYot` | func | `(i32 i32 i32) -> ()` |
| 143 | `HQO4.VAr0` | func | `(i32 i32 i32) -> ()` |
| 144 | `HQO4.HjVf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `HQO4.C7UX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `HQO4.dALb` | func | `(i32 i32 i32) -> ()` |
| 147 | `HQO4.ZNFC` | func | `(i32 i32 i32) -> ()` |
| 148 | `HQO4.zCGO` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `HQO4.XGPi` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `HQO4.X2kF` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `HQO4.Qc4G` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `HQO4.Yn7I` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `HQO4.xmgl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `HQO4.XlP8` | func | `(i32) -> (i32)` |
| 155 | `HQO4.qxLM` | func | `(i32) -> (i32)` |
| 156 | `HQO4.wNgu` | func | `(i32) -> (i32)` |
| 157 | `HQO4.o2Cv` | func | `(i32) -> (i32)` |
| 158 | `HQO4.sYCO` | func | `() -> (i32)` |
| 159 | `HQO4.RVEx` | func | `() -> (i32)` |
| 160 | `HQO4.IM8F` | func | `() -> (i32)` |
| 161 | `HQO4.EMgq` | func | `() -> (i32)` |
| 162 | `HQO4.mxRf` | func | `(i32 i32) -> (i32)` |
| 163 | `HQO4.MB4F` | func | `(i32) -> ()` |
| 164 | `HQO4.fIrb` | func | `(i32 i32) -> (i32)` |
| 165 | `HQO4.bd8a` | func | `(i32) -> (i32)` |
| 166 | `HQO4.LSYM` | func | `(i32) -> (i32)` |
| 167 | `HQO4.iwDy` | func | `(i32 i32) -> ()` |
| 168 | `HQO4.dlJg` | func | `(i32) -> (i32)` |
| 169 | `HQO4.UJGJ` | func | `(i32 i32) -> ()` |
| 170 | `HQO4.NZDS` | func | `(i32) -> (i32)` |
| 171 | `HQO4.rQVb` | func | `(i32) -> (i32)` |
| 172 | `HQO4.fbaJ` | func | `(i32) -> ()` |
| 173 | `HQO4.JrxP` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `HQO4.YpUZ` | func | `(i32) -> (i32)` |
| 175 | `HQO4.jHqI` | func | `(i32) -> (i32)` |
| 176 | `HQO4.vwHu` | func | `(i32 i32) -> (i32)` |
| 177 | `HQO4.pDpv` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `HQO4.JYUg` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `HQO4.NvV3` | func | `(i32) -> (i32)` |
| 180 | `HQO4.R1uq` | func | `(i32) -> (i32)` |
| 181 | `HQO4.VUKk` | func | `(i32) -> (i32)` |
| 182 | `HQO4.BWFq` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `HQO4.u1L2` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `HQO4.nXAn` | func | `(i32 i32) -> ()` |
| 185 | `HQO4.ot8n` | func | `(i32 i32 i32) -> ()` |
| 186 | `HQO4.ZHtZ` | func | `(i32 i32) -> ()` |
| 187 | `HQO4.vuQc` | func | `(i32 i32 i32) -> ()` |
| 188 | `HQO4.kl7R` | func | `(i32 i32) -> ()` |
| 189 | `HQO4.g8Hc` | func | `(i32 i32) -> ()` |
| 190 | `HQO4.BPBt` | func | `(i32 i32) -> ()` |
| 191 | `HQO4.kDnl` | func | `(i32 i32) -> ()` |
| 192 | `HQO4.DLqv` | func | `(i32) -> (i32)` |
| 193 | `HQO4.ewMK` | func | `(i32 i32) -> (i32)` |
| 194 | `HQO4.i553` | func | `(i32) -> ()` |
| 195 | `HQO4.qZmG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `HQO4.a5Rs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `HQO4.Vhpp` | func | `(i32 i32) -> ()` |
| 198 | `HQO4.g7bl` | func | `(i32 i32) -> ()` |
| 199 | `HQO4.jz1g` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `HQO4.F1Ab` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `HQO4.GIIs` | func | `(i32 f32) -> ()` |
| 202 | `HQO4.ZoZS` | func | `(i32 f32) -> ()` |
| 203 | `HQO4.psO9` | func | `(i32 i32) -> ()` |
| 204 | `HQO4.iTJG` | func | `(i32 i32) -> ()` |
| 205 | `HQO4.ODxW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `HQO4.lIvP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `HQO4.LEz7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `HQO4.cAQz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `HQO4.BedJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `HQO4.ZhQI` | func | `(i32) -> (i32)` |
| 211 | `HQO4.O5yW` | func | `(i32) -> (i32)` |
| 212 | `HQO4.dpAS` | func | `(i32 i32 i32) -> ()` |
| 213 | `HQO4.ewaT` | func | `(i32 i32 i32) -> ()` |
| 214 | `HQO4.EPVP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `HQO4.bUaS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `HQO4.Jq7r` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `HQO4.ohO2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `HQO4.uDKl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `HQO4.oxEj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `HQO4.XVJ4` | func | `(i32 i32) -> ()` |
| 221 | `HQO4.n1Ua` | func | `(i32 i32) -> ()` |
| 222 | `HQO4.SBr2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `HQO4.CwTA` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `HQO4.Pety` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `HQO4.bzJT` | func | `(i32 i32) -> ()` |
| 226 | `HQO4.nIRN` | func | `(i32 i32) -> ()` |
| 227 | `HQO4.IT62` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `HQO4.HzfW` | func | `(i32) -> (i32)` |
| 229 | `HQO4.GBZz` | func | `(i32) -> (i32)` |
| 230 | `HQO4.asgp` | func | `(i32 i32) -> ()` |
| 231 | `HQO4.Fzqr` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `HQO4.PzM3` | func | `(i32 i32) -> ()` |
| 233 | `HQO4.VEHH` | func | `(i32 i32) -> ()` |
| 234 | `HQO4.aopU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `HQO4.Hfpp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `HQO4.GEXB` | func | `(i32 i32 i32) -> ()` |
| 237 | `HQO4.WGfI` | func | `(i32 i32 i32) -> ()` |
| 238 | `HQO4.b2a6` | func | `(i32 i32) -> ()` |
| 239 | `HQO4.yZbO` | func | `(i32 i32) -> ()` |
| 240 | `HQO4.gYut` | func | `(i32 i32) -> ()` |
| 241 | `HQO4.IXK5` | func | `(i32 i32) -> ()` |
| 242 | `HQO4.Qs5x` | func | `(i32 i32) -> ()` |
| 243 | `HQO4.aYkd` | func | `(i32 i32) -> ()` |
| 244 | `HQO4.SdVK` | func | `(i32 f32 f32) -> ()` |
| 245 | `HQO4.axcT` | func | `(i32 f32 f32) -> ()` |
| 246 | `HQO4.gr9C` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `HQO4.B4YX` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `HQO4.vSor` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `HQO4.qqKd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `HQO4.ZXR4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `HQO4.gRza` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `HQO4.a5Ms` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `HQO4.nA0O` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `HQO4.dwK0` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `HQO4.ibt9` | func | `(i32) -> ()` |
| 256 | `HQO4.x5bh` | func | `(i32 i32) -> ()` |
| 257 | `HQO4.xKKP` | func | `(i32 i32) -> ()` |
| 258 | `HQO4.TKa1` | func | `(i32 i32) -> ()` |
| 259 | `HQO4.B2ol` | func | `(i32 i32) -> ()` |
| 260 | `HQO4.HOS0` | func | `(i32 i32) -> ()` |
| 261 | `HQO4.iXfz` | func | `(i32 i32) -> ()` |
| 262 | `HQO4.RNNK` | func | `(i32 i32) -> ()` |
| 263 | `HQO4.gTTi` | func | `(i32 i32) -> ()` |
| 264 | `HQO4.zKxn` | func | `(i32) -> (i32)` |
| 265 | `HQO4.TvXm` | func | `(i32) -> (i32)` |
| 266 | `HQO4.Mo2z` | func | `(i32) -> (i32)` |
| 267 | `HQO4.rBO4` | func | `(i32) -> (i32)` |
| 268 | `HQO4.mxzf` | func | `(i32) -> ()` |
| 269 | `HQO4.rIma` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `HQO4.NEQM` | func | `(i32) -> ()` |
| 271 | `HQO4.iyKO` | func | `(i32) -> (i32)` |
| 272 | `HQO4.IrEp` | func | `(i32) -> (i32)` |
| 273 | `HQO4.UTMY` | func | `(i32 i32) -> ()` |
| 274 | `HQO4.YQYq` | func | `(i32) -> ()` |
| 275 | `HQO4.gGyW` | func | `(i32 i32) -> ()` |
| 276 | `HQO4.oRfQ` | func | `(i32) -> (i32)` |
| 277 | `HQO4.PfaZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `HQO4.eON4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `HQO4.Vgwu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `HQO4.eVbZ` | func | `(i32 i32) -> (i32)` |
| 281 | `HQO4.FOkg` | func | `(i32 i32) -> (i32)` |
| 282 | `HQO4.BNmE` | func | `(i32 i32) -> (i32)` |
| 283 | `HQO4.WqpN` | func | `(f64) -> (i32)` |
| 284 | `HQO4.iVSk` | func | `(i32 i32) -> (i32)` |
| 285 | `HQO4.itgL` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `GjmD` | func | 2682 | `(i32 i32) -> ()` |
| `y6yJ` | func | 1928 | `(i32 i32 i32 i32) -> (i32)` |
| `iU8a` | func | 3167 | `(i32 i32 i32) -> (i32 i32)` |
| `BpNE` | func | 1601 | `(i32 i32 i32) -> (i32)` |
| `qkc4` | func | 2652 | `(i32) -> (i32)` |
| `laYI` | func | 2612 | `(i32) -> (f64)` |
| `BDRN` | func | 3183 | `(i32) -> (i32 i32)` |
| `U4bc` | func | 733 | `(i32 i32) -> (i32)` |
| `clmY` | func | 3197 | `() -> (i32 i32)` |
| `HxYE` | func | 2643 | `(i32 i32) -> (i32)` |
| `BuoU` | func | 2696 | `(i32) -> ()` |
| `EXF7` | func | 1559 | `(i32 i32) -> (i32)` |
| `s9lN` | func | 2392 | `(i32 f64) -> (i32)` |
| `Ddx9` | func | 2654 | `(i32 i32) -> ()` |
| `MC2g` | func | 1510 | `(i32) -> (i32)` |
| `h6ml` | func | 1473 | `(i32 i32) -> (i32)` |
| `ruwE` | func | 1506 | `() -> (i32)` |
| `nl8W` | func | 2120 | `(i32 f64) -> (i32)` |
| `cNtl` | func | 1643 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SvaH` | func | 1266 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `wNv7` | func | 1726 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RxjP` | func | 2807 | `(i32 i32) -> ()` |
| `XI68` | func | 2549 | `(i32) -> (i32)` |
| `QrMB` | func | 589 | `(i32 i32 i32) -> (i32)` |
| `bEER` | func | 1267 | `(i32 i32 i32 i32) -> (i32)` |
| `KDWH` | func | 3338 | `() -> (f64)` |
| `Gky0` | func | 2522 | `(i32 i32 i32 i32) -> (i32)` |
| `p0T9` | func | 435 | `(i32 f64 i32) -> (i32)` |
| `lNrB` | func | 2946 | `(i32) -> (i32)` |
| `T16x` | func | 2240 | `(i32) -> (i32)` |
| `dtv5` | func | 1656 | `(i32 i32) -> (i32)` |
| `L1Py` | func | 2821 | `(i32 i32 i32) -> (i32)` |
| `y4iv` | func | 2308 | `(i32 i32) -> (i32)` |
| `DOgj` | func | 759 | `(i32 i32 i32 i32) -> (i32)` |
| `gxJQ` | func | 3219 | `(i32 i32 i32 i32) -> ()` |
| `lZjK` | func | 2137 | `(i32 f64 f64 f64) -> (i32)` |
| `wbaJ` | func | 1979 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `TUxC` | func | 2277 | `(i32 i32) -> (i32)` |
| `OINq` | func | 3185 | `(i32) -> (i32 i32)` |
| `zBD6` | func | 896 | `(i32 i32) -> (i32)` |
| `VJsp` | func | 1447 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `NITH` | func | 3283 | `(i32 i32 i32) -> ()` |
| `e3DV` | func | 2052 | `(i32 i32 i32 i32) -> ()` |
| `ZJPD` | func | 3195 | `() -> (i32 i32)` |
| `wGMK` | func | 3291 | `() -> ()` |
| `dTSu` | func | 2926 | `(i32) -> (i32)` |
| `vRri` | func | 1381 | `(i32) -> ()` |
| `xkdV` | func | 723 | `(i32) -> (i32)` |
| `xxTR` | func | 881 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `dFQU` | func | 918 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `uwY2` | func | 2597 | `(i32 i32) -> ()` |
| `P7U6` | func | 1952 | `(i32 i32 f64 f64 f64) -> ()` |
| `e7QM` | func | 3182 | `(i32) -> (i32 i32)` |
| `WmSN` | func | 722 | `(f64) -> (f64)` |
| `uw45` | func | 1400 | `(i32 i32 i32) -> (i32)` |
| `e3u2` | func | 1384 | `(i32 i32) -> (i32)` |
| `cgKz` | func | 2932 | `(i32) -> (i32)` |
| `Mqco` | func | 1972 | `(i32 i32) -> (i32)` |
| `FwGt` | func | 2651 | `(i32) -> (i32)` |
| `albm` | func | 3290 | `(i32) -> ()` |
| `KG6C` | func | 2619 | `(i32) -> (i32)` |
| `jXky` | func | 687 | `(i32 i32) -> (i32)` |
| `FQ0G` | func | 1574 | `(i32 i32) -> (i32)` |
| `od24` | func | 1531 | `(i32 i32 i32 i32) -> ()` |
| `j144` | func | 2716 | `(i32) -> ()` |
| `Go1l` | func | 1549 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Pn1T` | func | 2631 | `(i32) -> (i32)` |
| `KlKa` | func | 3173 | `(i32 i32) -> (i32 i32)` |
| `jh8Q` | func | 3171 | `(i32 i32) -> (i32 i32)` |
| `FKPA` | func | 2477 | `(i32 i32) -> (i32)` |
| `dpd0` | func | 2653 | `(i32) -> (i32)` |
| `Pivm` | func | 2476 | `(i32 i32) -> (i32)` |
| `xAvF` | func | 2630 | `(i32) -> (i32)` |
| `ghqy` | func | 1590 | `(i32 f64) -> (f64)` |
| `R1no` | func | 2736 | `() -> (i32)` |
| `p3VZ` | func | 3172 | `(i32 i32) -> (i32 i32)` |
| `SG1J` | func | 3166 | `(i32 i32 i32) -> (i32 i32)` |
| `S9Py` | func | 1587 | `(i32 i32) -> (i32)` |
| `musE` | func | 1470 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `a08r` | func | 2628 | `(i32) -> ()` |
| `bFK4` | func | 1828 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oGxl` | func | 2620 | `(i32) -> (i32)` |
| `cFGM` | func | 937 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Se9j` | func | 1894 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `bfQ1` | func | 3177 | `(i32 i32) -> (i32 i32)` |
| `gQl9` | func | 643 | `(i32 i32) -> (i32)` |
| `U2gf` | func | 1358 | `(i32 i32) -> (i32)` |
| `vsME` | func | 1910 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Qcxr` | func | 2956 | `(i32) -> (i32)` |
| `CehV` | func | 2627 | `(i32 i32) -> ()` |
| `wVTc` | func | 2157 | `(i32 i32) -> ()` |
| `RTEu` | func | 2454 | `(i32 i32 i32 i32) -> ()` |
| `xbem` | func | 3255 | `() -> (i32)` |
| `DWGp` | func | 2614 | `(i32) -> (i32)` |
| `f8Hh` | func | 2472 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `f2rX` | func | 3344 | `(i32) -> ()` |
| `BwFW` | func | 1453 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pkNc` | func | 3367 | `() -> (i32)` |
| `yZ6v` | func | 1668 | `(i32 i32) -> ()` |
| `oFCB` | func | 1672 | `(i32 f64 f64 f64) -> (i32)` |
| `u31j` | func | 2632 | `(i32 i32) -> ()` |
| `zi4K` | func | 2613 | `(i32) -> (i32)` |
| `Ujm3` | func | 784 | `(i32 i32 i32) -> (i32)` |
| `Cyro` | func | 2629 | `(i32 i32 i32) -> (i32)` |
| `tKqa` | func | 1713 | `(i32 i32 i32 i32) -> (i32)` |
| `RuQf` | func | 2642 | `(i32) -> (i32)` |
| `UaRp` | func | 3175 | `(i32 i32) -> (i32 i32)` |
| `QlR3` | func | 1903 | `() -> (i32)` |
| `r0i2` | func | 3116 | `() -> ()` |
| `wUrF` | func | 2508 | `(i32 i32) -> (i32)` |
| `IZkF` | func | 2617 | `(i32) -> (i32)` |
| `c1nD` | func | 2990 | `(i32) -> (i32)` |
| `dSIg` | func | 3228 | `(i32 i32) -> ()` |
| `UGgi` | func | 1299 | `(i32 i32 i32) -> ()` |
| `xe1D` | func | 1154 | `(i32 i32) -> (i32)` |
| `UFli` | func | 2644 | `(i32 i32) -> (i32)` |
| `wBUF` | func | 2333 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aoxF` | func | 1335 | `(i32) -> (i32)` |
| `MfTH` | func | 2598 | `(i32) -> (i32)` |
| `LwA4` | func | 3343 | `(i32) -> (i32)` |
| `QlQS` | func | 2478 | `(i32 i32) -> (i32)` |
| `XGOM` | func | 1960 | `(i32 i32) -> ()` |
| `Hlv8` | func | 1822 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `t3f6` | func | 1985 | `(i32) -> ()` |
| `prNp` | func | 3148 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `rrLB` | func | 1553 | `(i32 i32 i32 i32) -> (i32)` |
| `H68i` | func | 2183 | `(i32 i32) -> (i32)` |
| `jtmv` | func | 2735 | `(i32 i32) -> ()` |
| `IRXO` | func | 919 | `(i32 i32) -> (i32)` |
| `EDBP` | func | 2391 | `(i32 i32) -> ()` |
| `FGTV` | func | 3174 | `(i32 i32) -> (i32 i32)` |
| `U6kU` | func | 1743 | `(i32) -> ()` |
| `XqA9` | func | 3181 | `(i32) -> (i32 i32)` |
| `KsXw` | func | 3299 | `(i32) -> ()` |
| `vNmf` | func | 3142 | `(i32 i32 i32 i32) -> (i32)` |
| `T2VU` | global | 1 | `` |
| `DBMY` | func | 3227 | `(i32 i32 i32) -> ()` |
| `HzkO` | func | 2967 | `(i32) -> ()` |
| `I9lS` | func | 2034 | `(i32) -> (i32)` |
| `onw6` | func | 3176 | `(i32 i32) -> (i32 i32)` |
| `sqWC` | func | 3184 | `(i32) -> (i32 i32)` |
| `yVqr` | func | 2424 | `(i32 i32) -> ()` |
| `Z0po` | func | 1783 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `WWWk` | func | 2265 | `(i32 f64) -> (i32)` |
| `LAjm` | func | 2616 | `(i32) -> (i32)` |
| `GB0d` | func | 3366 | `() -> (i32)` |
| `QSMA` | func | 3184 | `(i32) -> (i32 i32)` |
| `VMFZ` | func | 3196 | `() -> (i32 i32)` |
| `DSfW` | func | 3136 | `(i32 i32) -> (i32)` |
| `F3iS` | func | 1843 | `(i32 i32) -> (i32)` |
| `Oilt` | func | 2615 | `(i32) -> (i32)` |
| `c8SX` | func | 2479 | `(i32 i32) -> (i32)` |
| `QsYv` | func | 2051 | `(i32) -> (i32)` |
| `lK1q` | func | 699 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hFsU` | func | 1586 | `(i32 i32) -> (i32)` |
| `NtAj` | func | 2819 | `(i32 i32) -> ()` |
| `wLRC` | func | 2618 | `(i32) -> (i32)` |
| `RgyJ` | func | 2697 | `() -> (i32)` |
| `SEV1` | func | 1623 | `(i32 i32 i32 i32) -> (i32)` |
| `XBiO` | func | 2568 | `(i32) -> (i32)` |
| `UVmg` | func | 2621 | `(i32) -> (i32)` |
| `j1El` | func | 960 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CsmU` | global | 2 | `` |
| `yZyI` | func | 2092 | `(i32 i32) -> ()` |
| `DVVt` | func | 1502 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `sfUD` | func | 1155 | `(i32 i32) -> ()` |
| `sCtI` | func | 1448 | `(i32 f64 f64) -> (i32)` |
| `v5ut` | func | 1343 | `(i32) -> (i32)` |
| `qfem` | func | 2633 | `(i32) -> (i32)` |
| `JeaB` | func | 2399 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `s4iz` | func | 1318 | `(i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 777 · max 777
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2083792, `i32` = i32.const 2084436

## Functions

- 3,091 bodies · 4,306,511 code bytes · avg 1.4 KB
- instruction scan: 3,091 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 105 |
| <= 128 bytes | 264 |
| <= 256 bytes | 394 |
| <= 512 bytes | 738 |
| <= 1024 bytes | 623 |
| <= 2048 bytes | 439 |
| <= 4096 bytes | 194 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 34 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 198,075 | 89,712 | local.get×26392, i32.const×9909, i32.load×5671, local.set×4864, local.tee×4634 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,384 | 53,500 | local.get×14979, i32.const×6380, i32.add×3164, local.set×3018, i32.load×2963 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 133 | 60,146 | 27,252 | local.get×7957, i32.const×3459, local.set×1478, i32.add×1348, i32.load×1314 |
| 3 | `(i32 i32) -> ()` | 69 | 36,710 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 104 | 32,819 | 15,160 | local.get×4212, i32.const×1457, local.set×902, local.tee×822, i32.load×761 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,118 | 9,582 | local.get×2387, i32.load×1239, local.tee×1005, i32.const×937, end×679 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,650 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 97 | 18,750 | 9,019 | local.get×2614, i32.const×993, local.tee×545, local.set×535, i32.load×514 |
| 12 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 20,185 | 9,472 | local.get×2931, i32.const×1080, local.set×607, i32.load×468, i32.add×448 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> ()` | 66 | 18,717 | 8,517 | local.get×2414, i32.const×1117, i32.load×498, local.tee×391, i32.add×388 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,887 | 8,916 | local.get×2499, i32.const×1120, local.set×435, local.tee×385, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 20 | `(i32 i32) -> ()` | 96 | 32,051 | 14,958 | local.get×4520, i32.const×1920, i32.add×766, local.set×694, i32.load×677 |
| 21 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 70 | 28,367 | 13,075 | local.get×3579, i32.const×1605, i32.load×724, local.set×686, i32.add×640 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 211 | `(i32 i32) -> ()` | 10 | 36,319 | 17,543 | local.get×6222, i32.load×1717, i32.const×1299, end×1113, i32.add×993 |
| 231 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 761 | `(i32 i32 i32 i32) -> ()` | 73 | 31,283 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1686 | `(i32 i32) -> (i32)` | 178 | 55,490 | 20,103 | local.get×6694, i32.const×2598, i64.store×1980, i64.const×1099, i64.load×1096 |
| 2128 | `(i32 i32) -> ()` | 111 | 40,318 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2763 | `(i32 i32) -> ()` | 404 | 144,216 | 64,813 | local.get×18589, i32.const×8105, local.set×3858, i32.load×3157, end×2814 |
| 3040 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3061 | `(i32 i32) -> ()` | 146 | 34,294 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
| `local.get` | 575,872 |
| `i32.const` | 241,884 |
| `local.tee` | 105,034 |
| `local.set` | 101,945 |
| `i32.load` | 99,559 |
| `i32.add` | 92,801 |
| `end` | 85,221 |
| `br_if` | 69,488 |
| `i32.store` | 49,191 |
| `block` | 40,033 |
| `i64.store` | 34,537 |
| `i64.const` | 34,347 |
| `if` | 32,613 |
| `call` | 31,547 |
| `i32.sub` | 25,851 |
| `i64.load` | 25,503 |
| `br` | 25,127 |
| `i32.eqz` | 21,127 |
| `i32.and` | 17,949 |
| `select` | 17,916 |
| `i32.shl` | 17,531 |
| `i32.ne` | 17,182 |
| `i32.load8_u` | 17,057 |
| `i32.eq` | 15,335 |
| `i32.store8` | 13,627 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,091/3,091 (degraded: 0)
