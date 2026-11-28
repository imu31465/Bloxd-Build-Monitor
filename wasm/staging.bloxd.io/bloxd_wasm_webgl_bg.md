# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `2ftl9.b431fc5e` · analyzed 2026-11-29T02:01:39+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.b27e44e872ae5e9bc95f.wasm
> 5,662,882 bytes (5.4 MB) · sha256 `29f96392c66b8acd…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `8e7a1a938b941e97.11124` → `bfb7b95246256ec5.11124` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/167 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 2,979 / 300 |
| Exports / imports | 167 / 301 |
| Code bytes (function bodies) | 4,121,034 (3.9 MB) |
| Total local variables | 31,782 |
| Instructions (scanable bodies) | 1,932,562 |
| Data segments / bytes | 4,290 / 1,490,580 |
| Element segments / entries | 1 / 758 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `bfb7b95246256ec5.11124` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,543 | 182 |
| 2 | import | 3,618 | 301 |
| 3 | function | 3,035 | 2979 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,337 | 167 |
| 9 | element | 1,523 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,126,505 | 2979 |
| 11 | data | 1,525,217 | 4290 |
| 0 | custom:name | 30 | — |

## Types

182 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

301 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `yeEV.d93m` | memory | `[128..14648]` |
| 0 | `yeEV.NMS1` | func | `(i32) -> (f64)` |
| 1 | `yeEV.pFcB` | func | `() -> (i32)` |
| 2 | `yeEV.ESD7` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `yeEV.BT17` | func | `(i32) -> ()` |
| 4 | `yeEV.ln16` | func | `(i32 i32) -> (i32)` |
| 5 | `yeEV.yi6z` | func | `(i32) -> (i32)` |
| 6 | `yeEV.wCRi` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `yeEV.qLEp` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `yeEV.WCKM` | func | `(i32) -> (i32)` |
| 9 | `yeEV.UZOD` | func | `(i32 i32) -> ()` |
| 10 | `yeEV.Wp9M` | func | `(i32 i32) -> ()` |
| 11 | `yeEV.w6Ol` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `yeEV.sIXC` | func | `(i32 i32) -> (i32)` |
| 13 | `yeEV.ExdO` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `yeEV.Bcvr` | func | `(i32) -> (i32)` |
| 15 | `yeEV.A14j` | func | `(i32 i32) -> (i32)` |
| 16 | `yeEV.DxIL` | func | `(i32 i32) -> (i32)` |
| 17 | `yeEV.YwJB` | func | `(i32 i32) -> ()` |
| 18 | `yeEV.MzRS` | func | `(i32) -> (i32)` |
| 19 | `yeEV.CPxC` | func | `(i32) -> (i32)` |
| 20 | `yeEV.UYjt` | func | `(i32) -> (i32)` |
| 21 | `yeEV.XXp8` | func | `(i32) -> ()` |
| 22 | `yeEV.jaQ6` | func | `(i32 i32) -> ()` |
| 23 | `yeEV.fkKo` | func | `(i32 i32) -> ()` |
| 24 | `yeEV.Crer` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `yeEV.SJwp` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `yeEV.h3hw` | func | `(i32) -> (i32)` |
| 27 | `yeEV.ysMm` | func | `(i32 i32) -> ()` |
| 28 | `yeEV.AtLJ` | func | `(i32 i32) -> (i32)` |
| 29 | `yeEV.HOfD` | func | `(i32 i32 i32 i32) -> ()` |
| 30 | `yeEV.bjw9` | func | `(i32 i32) -> (i32)` |
| 31 | `yeEV.basT` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `yeEV.QwfJ` | func | `(i32) -> (i32)` |
| 33 | `yeEV.KRRa` | func | `() -> (f64)` |
| 34 | `yeEV.HcGd` | func | `(i32 i32) -> ()` |
| 35 | `yeEV.cUqh` | func | `(i32) -> ()` |
| 36 | `yeEV.s7F1` | func | `(i32 i32 i32) -> (i32)` |
| 37 | `yeEV.E6yb` | func | `(i32) -> (i32)` |
| 38 | `yeEV.ituk` | func | `(i32) -> (i32)` |
| 39 | `yeEV.mVFi` | func | `(i32) -> (i32)` |
| 40 | `yeEV.gKqS` | func | `(i32 i32) -> (i32)` |
| 41 | `yeEV.hAso` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `yeEV.D4MG` | func | `(i32) -> (i32)` |
| 43 | `yeEV.gYYk` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `yeEV.By6Z` | func | `(i32) -> (i32)` |
| 45 | `yeEV.EfII` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `yeEV.QVbE` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `yeEV.gJEF` | func | `(i32 i32 i32) -> ()` |
| 48 | `yeEV.a9X6` | func | `(i32 i32 i32) -> ()` |
| 49 | `yeEV.Y5um` | func | `(i32 i32 i32) -> ()` |
| 50 | `yeEV.ta5d` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `yeEV.XwsP` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `yeEV.XkPV` | func | `(i32 i32) -> ()` |
| 53 | `yeEV.aZZK` | func | `(i32 i32) -> ()` |
| 54 | `yeEV.oXb4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `yeEV.r4Ei` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `yeEV.gwbJ` | func | `(i32 f32 f32) -> ()` |
| 57 | `yeEV.acek` | func | `(i32 f32 f32) -> ()` |
| 58 | `yeEV.qsEe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `yeEV.WGad` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `yeEV.Tns8` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `yeEV.ZCrb` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `yeEV.cd4D` | func | `(i32 i32 i32) -> ()` |
| 63 | `yeEV.qNFs` | func | `(i32 i32 i32) -> ()` |
| 64 | `yeEV.P6OZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `yeEV.uYt8` | func | `(i32 i32 i32) -> ()` |
| 66 | `yeEV.k0gr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `yeEV.COAl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `yeEV.ITkt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `yeEV.GgLI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `yeEV.Mznz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `yeEV.ptOj` | func | `(i32) -> (i32)` |
| 72 | `yeEV.qgYl` | func | `(i32) -> ()` |
| 73 | `yeEV.t7Fo` | func | `(i32) -> (i32)` |
| 74 | `yeEV.cnzK` | func | `(i32 i32) -> (i32)` |
| 75 | `yeEV.cEYV` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `yeEV.tfia` | func | `(i32 i32 i32) -> ()` |
| 77 | `yeEV.piGL` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `yeEV.nEwt` | func | `() -> (f64)` |
| 79 | `yeEV.Ijgk` | func | `() -> (f64)` |
| 80 | `yeEV.Bz2e` | func | `(i32 i32) -> ()` |
| 81 | `yeEV.PFrG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `yeEV.XE0D` | func | `(i32 i32 i32) -> (i32)` |
| 83 | `yeEV.nzYo` | func | `(i32 i32 i32) -> ()` |
| 84 | `yeEV.PBQa` | func | `(i32 i32 i32) -> ()` |
| 85 | `yeEV.nX7E` | func | `(i32 i32) -> ()` |
| 86 | `yeEV.AtSX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `yeEV.CvCF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `yeEV.W1dg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `yeEV.jWUe` | func | `(i32 i32) -> ()` |
| 90 | `yeEV.UBZu` | func | `(i32 i32) -> ()` |
| 91 | `yeEV.GFdr` | func | `(i32) -> (i32)` |
| 92 | `yeEV.ezf4` | func | `(i32 i32 i32) -> ()` |
| 93 | `yeEV.Lm1Y` | func | `(i32 i32 i32) -> ()` |
| 94 | `yeEV.tLDx` | func | `(i32) -> (i32)` |
| 95 | `yeEV.Jk2U` | func | `(i32) -> (i32)` |
| 96 | `yeEV.cNj3` | func | `(i32 i32) -> ()` |
| 97 | `yeEV.Q9I3` | func | `(i32 i32) -> ()` |
| 98 | `yeEV.T7P6` | func | `(i32 i32) -> ()` |
| 99 | `yeEV.GUGw` | func | `(i32 i32) -> ()` |
| 100 | `yeEV.gaxm` | func | `(i32 i32 i32) -> ()` |
| 101 | `yeEV.o4sx` | func | `(i32 i32 i32) -> ()` |
| 102 | `yeEV.lQoV` | func | `(i32 i32 f32) -> ()` |
| 103 | `yeEV.rUHt` | func | `(i32 i32 f32) -> ()` |
| 104 | `yeEV.gVBy` | func | `(i32 i32 i32) -> ()` |
| 105 | `yeEV.ymS0` | func | `(i32 i32 f32 f32) -> ()` |
| 106 | `yeEV.bU2B` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `yeEV.Bp3b` | func | `(i32 i32) -> ()` |
| 108 | `yeEV.Yz6S` | func | `(i32 i32) -> ()` |
| 109 | `yeEV.WFaG` | func | `(i32 i32) -> ()` |
| 110 | `yeEV.RpEQ` | func | `(i32 i32) -> ()` |
| 111 | `yeEV.XWj0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `yeEV.F8Vu` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 113 | `yeEV.xUNq` | func | `(i32 i32 i32) -> ()` |
| 114 | `yeEV.dJz0` | func | `(i32 i32 i32) -> ()` |
| 115 | `yeEV.sqCU` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `yeEV.osCK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `yeEV.hLEZ` | func | `(i32 i32) -> ()` |
| 118 | `yeEV.ARp6` | func | `(i32 i32) -> ()` |
| 119 | `yeEV.nA3y` | func | `(i32 i32) -> (i32)` |
| 120 | `yeEV.AOFF` | func | `(i32 i32) -> (i32)` |
| 121 | `yeEV.j4wc` | func | `(i32 i32) -> ()` |
| 122 | `yeEV.FIlU` | func | `(i32 i32) -> ()` |
| 123 | `yeEV.i39i` | func | `(i32) -> (i32)` |
| 124 | `yeEV.qU0N` | func | `(i32 i32) -> ()` |
| 125 | `yeEV.QJoD` | func | `(i32 i32) -> ()` |
| 126 | `yeEV.S4U2` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `yeEV.GVOd` | func | `(i32 i32 i32) -> ()` |
| 128 | `yeEV.scMn` | func | `(i32 i32 i32) -> ()` |
| 129 | `yeEV.OCgO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 130 | `yeEV.fXWW` | func | `(i32 i32) -> ()` |
| 131 | `yeEV.e5Yc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 132 | `yeEV.qtJe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 133 | `yeEV.Qwh6` | func | `(i32 i32 i32) -> ()` |
| 134 | `yeEV.FY3e` | func | `(i32 i32 i32) -> ()` |
| 135 | `yeEV.OSL9` | func | `(i32) -> ()` |
| 136 | `yeEV.mJiX` | func | `(i32 i32 i32) -> (i32)` |
| 137 | `yeEV.c03L` | func | `(i32 i32 i32) -> ()` |
| 138 | `yeEV.kcfQ` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `yeEV.s4hk` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `yeEV.DLs0` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `yeEV.CDdt` | func | `(i32 i32) -> ()` |
| 142 | `yeEV.PWL3` | func | `(i32) -> (i32)` |
| 143 | `yeEV.kMa7` | func | `(i32 i32) -> ()` |
| 144 | `yeEV.dHDU` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 145 | `yeEV.FOax` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 146 | `yeEV.CM9o` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `yeEV.alxG` | func | `(i32 i32) -> ()` |
| 148 | `yeEV.Yhqn` | func | `(i32 i32) -> ()` |
| 149 | `yeEV.wK9S` | func | `(i32 i32) -> ()` |
| 150 | `yeEV.e1vA` | func | `(i32 i32) -> ()` |
| 151 | `yeEV.wReJ` | func | `(i32) -> (i32)` |
| 152 | `yeEV.v9wC` | func | `(i32) -> (i32)` |
| 153 | `yeEV.meMT` | func | `(i32) -> (i32)` |
| 154 | `yeEV.hOTA` | func | `(i32) -> (i32)` |
| 155 | `yeEV.OHeb` | func | `(i32) -> (i32)` |
| 156 | `yeEV.Wjkl` | func | `(i32) -> (i32)` |
| 157 | `yeEV.nAPo` | func | `() -> (i32)` |
| 158 | `yeEV.Vma4` | func | `() -> (i32)` |
| 159 | `yeEV.dpdG` | func | `() -> (i32)` |
| 160 | `yeEV.qMTW` | func | `() -> (i32)` |
| 161 | `yeEV.QR2J` | func | `(i32 i32) -> (i32)` |
| 162 | `yeEV.ad7m` | func | `(i32) -> ()` |
| 163 | `yeEV.eUy5` | func | `(i32 i32) -> (i32)` |
| 164 | `yeEV.nMPm` | func | `(i32) -> (i32)` |
| 165 | `yeEV.uNfj` | func | `(i32) -> (i32)` |
| 166 | `yeEV.mIw3` | func | `(i32) -> (i32)` |
| 167 | `yeEV.DoBb` | func | `(i32) -> ()` |
| 168 | `yeEV.GGGJ` | func | `(i32 i32 i32) -> (i32)` |
| 169 | `yeEV.uMQL` | func | `(i32) -> (i32)` |
| 170 | `yeEV.X2nV` | func | `(i32) -> (i32)` |
| 171 | `yeEV.p5Wj` | func | `(i32 i32) -> (i32)` |
| 172 | `yeEV.ns8J` | func | `(i32) -> ()` |
| 173 | `yeEV.zAaR` | func | `() -> (i32)` |
| 174 | `yeEV.wUBm` | func | `(i32 i32) -> (i32)` |
| 175 | `yeEV.GrTk` | func | `(i32 i32) -> ()` |
| 176 | `yeEV.dbnY` | func | `(i32 i32) -> ()` |
| 177 | `yeEV.a4vG` | func | `(i32) -> (i32)` |
| 178 | `yeEV.WtzU` | func | `(i32 i32) -> (i32)` |
| 179 | `yeEV.UGO7` | func | `(i32) -> ()` |
| 180 | `yeEV.QpvY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 181 | `yeEV.LLv8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 182 | `yeEV.RcDc` | func | `(i32 i32) -> ()` |
| 183 | `yeEV.Y196` | func | `(i32 i32) -> ()` |
| 184 | `yeEV.oWRy` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 185 | `yeEV.MZcu` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 186 | `yeEV.oarZ` | func | `(i32 f32) -> ()` |
| 187 | `yeEV.DwEa` | func | `(i32 f32) -> ()` |
| 188 | `yeEV.Bwtw` | func | `(i32 i32) -> ()` |
| 189 | `yeEV.QTIb` | func | `(i32 i32) -> ()` |
| 190 | `yeEV.vErE` | func | `(i32) -> (i32)` |
| 191 | `yeEV.BvPo` | func | `(i32) -> (i32)` |
| 192 | `yeEV.QRDY` | func | `(i32) -> (i32)` |
| 193 | `yeEV.thh0` | func | `(i32) -> (i32)` |
| 194 | `yeEV.UjDe` | func | `(i32 i32 i32) -> ()` |
| 195 | `yeEV.yNZg` | func | `(i32 i32 i32) -> ()` |
| 196 | `yeEV.USPO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `yeEV.m8Ys` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `yeEV.JwHx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 199 | `yeEV.B0xJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `yeEV.r9D1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 201 | `yeEV.GFXa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 202 | `yeEV.O2US` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 203 | `yeEV.UONS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 204 | `yeEV.JKFb` | func | `(i32) -> (i32)` |
| 205 | `yeEV.m2iU` | func | `(i32) -> (i32)` |
| 206 | `yeEV.hqpl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `yeEV.A3Xf` | func | `(i32 i32 i32 i32) -> ()` |
| 208 | `yeEV.WKZb` | func | `(i32 i32 i32 i32) -> ()` |
| 209 | `yeEV.YylF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `yeEV.PK3R` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `yeEV.Vb2e` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `yeEV.yt9S` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `yeEV.meOD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `yeEV.m1Er` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `yeEV.syvJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `yeEV.tnx8` | func | `(i32 i32 i32) -> ()` |
| 217 | `yeEV.j3n6` | func | `(i32 i32 i32) -> ()` |
| 218 | `yeEV.ul9G` | func | `(i32 i32) -> ()` |
| 219 | `yeEV.ZQB3` | func | `(i32 i32) -> ()` |
| 220 | `yeEV.AwNp` | func | `(i32 i32) -> ()` |
| 221 | `yeEV.X4F1` | func | `(i32 i32) -> ()` |
| 222 | `yeEV.DMuy` | func | `(i32 i32) -> ()` |
| 223 | `yeEV.fYsr` | func | `(i32 i32) -> ()` |
| 224 | `yeEV.k6Fr` | func | `(i32 f32 f32) -> ()` |
| 225 | `yeEV.slJK` | func | `(i32 f32 f32) -> ()` |
| 226 | `yeEV.C8SE` | func | `(i32 i32) -> ()` |
| 227 | `yeEV.qkUo` | func | `(i32 i32) -> ()` |
| 228 | `yeEV.elem` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `yeEV.ijAa` | func | `(i32 i32 i32 f32) -> ()` |
| 230 | `yeEV.SVIH` | func | `(i32 i32 i32) -> ()` |
| 231 | `yeEV.Liun` | func | `(i32) -> (i32)` |
| 232 | `yeEV.nS3B` | func | `(i32) -> (i32)` |
| 233 | `yeEV.D6lp` | func | `(i32 i32) -> ()` |
| 234 | `yeEV.WSLA` | func | `(i32 i32) -> ()` |
| 235 | `yeEV.ALv6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 236 | `yeEV.TT2p` | func | `(i32 i32 i32 i32) -> ()` |
| 237 | `yeEV.GmRn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 238 | `yeEV.WFye` | func | `(i32 i32 i32) -> ()` |
| 239 | `yeEV.sSH0` | func | `(i32 i32 i32) -> ()` |
| 240 | `yeEV.ANqn` | func | `(i32 i32 i32) -> ()` |
| 241 | `yeEV.DxJK` | func | `(i32 i32 i32) -> ()` |
| 242 | `yeEV.Y1y9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 243 | `yeEV.Oc3X` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 244 | `yeEV.zt24` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 245 | `yeEV.MqrZ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 246 | `yeEV.WGqC` | func | `(i32) -> (i32)` |
| 247 | `yeEV.pR6U` | func | `(i32) -> (i32)` |
| 248 | `yeEV.njXa` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `yeEV.EWzt` | func | `(i32 i32) -> ()` |
| 250 | `yeEV.ekZU` | func | `(i32 i32) -> ()` |
| 251 | `yeEV.N330` | func | `(i32 i32) -> (i32)` |
| 252 | `yeEV.lX8a` | func | `(i32 i32) -> (i32)` |
| 253 | `yeEV.MAiZ` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `yeEV.qLfS` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `yeEV.Q1G7` | func | `(i32 i32) -> ()` |
| 256 | `yeEV.EU19` | func | `(i32 i32) -> ()` |
| 257 | `yeEV.xNJj` | func | `(i32) -> (i32)` |
| 258 | `yeEV.g5sd` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `yeEV.sdBW` | func | `(i32 i32 i32 f32) -> ()` |
| 260 | `yeEV.EOdC` | func | `(i32) -> ()` |
| 261 | `yeEV.Xkmo` | func | `(i32 i32) -> ()` |
| 262 | `yeEV.e34o` | func | `(i32 i32) -> ()` |
| 263 | `yeEV.mw0U` | func | `(i32 i32) -> ()` |
| 264 | `yeEV.Kay6` | func | `(i32 i32) -> ()` |
| 265 | `yeEV.Ne1t` | func | `(i32 i32) -> ()` |
| 266 | `yeEV.oLkB` | func | `(i32 i32) -> ()` |
| 267 | `yeEV.IESA` | func | `(i32 i32) -> ()` |
| 268 | `yeEV.ZQef` | func | `(i32 i32) -> ()` |
| 269 | `yeEV.k395` | func | `(i32) -> (i32)` |
| 270 | `yeEV.AAVg` | func | `(i32) -> (i32)` |
| 271 | `yeEV.e9RB` | func | `(i32) -> (i32)` |
| 272 | `yeEV.PQx2` | func | `(i32) -> (i32)` |
| 273 | `yeEV.Ju63` | func | `(i32 i32 i32 i32) -> ()` |
| 274 | `yeEV.gon4` | func | `(i32) -> ()` |
| 275 | `yeEV.tD6q` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 276 | `yeEV.QEpA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 277 | `yeEV.YClG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `yeEV.dDbI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `yeEV.ZLZw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `yeEV.nqTq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `yeEV.ZJWg` | func | `(i32) -> (i32)` |
| 282 | `yeEV.PyyQ` | func | `(i32) -> (i32)` |
| 283 | `yeEV.MwO0` | func | `(i32) -> (i32)` |
| 284 | `yeEV.Bv1q` | func | `(i32) -> (i32)` |
| 285 | `yeEV.ML82` | func | `(i32 i32) -> ()` |
| 286 | `yeEV.eenL` | func | `(i32) -> ()` |
| 287 | `yeEV.PhWK` | func | `(i32 i32) -> ()` |
| 288 | `yeEV.iwaq` | func | `(i32) -> (i32)` |
| 289 | `yeEV.yd85` | func | `(i32 i32) -> (i32)` |
| 290 | `yeEV.dWX9` | func | `(i32 i32) -> (i32)` |
| 291 | `yeEV.ns5h` | func | `(i32 i32) -> (i32)` |
| 292 | `yeEV.SruM` | func | `(f64) -> (i32)` |
| 293 | `yeEV.WLBS` | func | `(i32 i32) -> (i32)` |
| 294 | `yeEV.doUe` | func | `(i32 i32) -> (i32)` |
| 295 | `yeEV.Ks1I` | func | `(i32 i32) -> (i32)` |
| 296 | `yeEV.SiDI` | func | `(i32 i32) -> (i32)` |
| 297 | `yeEV.GfqD` | func | `(i32 i32) -> (i32)` |
| 298 | `yeEV.fG4Z` | func | `(i32 i32) -> (i32)` |
| 299 | `yeEV.v2DB` | func | `(i32 i32) -> (i32)` |

## Exports

167 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `VFM4` | func | 2542 | `(i32) -> (i32)` |
| `jLfc` | func | 1568 | `(i32 i32 i32) -> (i32)` |
| `ThzM` | func | 3075 | `(i32 i32) -> (i32 i32)` |
| `ZAG4` | func | 1357 | `(i32 i32) -> (i32)` |
| `WDw3` | func | 2434 | `(i32 i32 i32 i32) -> (i32)` |
| `XaJi` | func | 1330 | `(i32 i32) -> (i32)` |
| `q9dF` | func | 2611 | `() -> (i32)` |
| `pmom` | func | 1477 | `() -> (i32)` |
| `Mi6o` | func | 1554 | `(i32 i32) -> (i32)` |
| `ltDD` | func | 3127 | `(i32 i32 i32 i32) -> ()` |
| `JNf2` | func | 2597 | `(i32 i32) -> ()` |
| `mfvA` | func | 2508 | `(i32 i32) -> ()` |
| `poP6` | func | 3077 | `(i32 i32) -> (i32 i32)` |
| `xdNw` | func | 2521 | `(i32) -> (f64)` |
| `GgSy` | func | 1248 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `nrVd` | func | 2646 | `(i32 i32) -> ()` |
| `kBhb` | func | 2479 | `(i32) -> (i32)` |
| `eXMY` | func | 1997 | `(i32 i32 i32 i32) -> ()` |
| `vEQ0` | func | 1925 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `xN8o` | func | 3089 | `(i32) -> (i32 i32)` |
| `BBhB` | func | 2526 | `(i32) -> (i32)` |
| `JMzL` | func | 1523 | `(i32 i32 i32 i32) -> (i32)` |
| `qpDe` | func | 3048 | `(i32 i32) -> ()` |
| `g1Hq` | func | 1542 | `(i32 i32) -> (i32)` |
| `yQFf` | func | 3104 | `() -> (i32 i32)` |
| `djou` | func | 909 | `(i32 i32) -> (i32)` |
| `yzd0` | func | 2529 | `(i32) -> (i32)` |
| `sKFJ` | func | 2389 | `(i32 i32) -> (i32)` |
| `LvXT` | func | 1524 | `(i32) -> (i32)` |
| `Ix3m` | func | 1617 | `(i32 i32) -> (i32)` |
| `cfZh` | func | 1933 | `(i32) -> ()` |
| `RYyN` | func | 1518 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `u5VZ` | func | 1799 | `(i32 i32) -> (i32)` |
| `w43f` | func | 1137 | `(i32 i32) -> (i32)` |
| `Zfwe` | func | 3102 | `() -> (i32 i32)` |
| `AQGh` | func | 3239 | `() -> (f64)` |
| `y7C1` | func | 3087 | `(i32) -> (i32 i32)` |
| `UidN` | func | 1632 | `(i32 f64 f64 f64) -> (i32)` |
| `DpMS` | func | 1879 | `(i32 i32 i32 i32) -> (i32)` |
| `aTvX` | func | 689 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Mcjs` | func | 2870 | `(i32) -> ()` |
| `A4Lr` | func | 2892 | `(i32) -> (i32)` |
| `gVEB` | func | 1589 | `(i32 i32 i32 i32) -> (i32)` |
| `M4c2` | func | 1628 | `(i32 i32) -> ()` |
| `qE0J` | func | 3078 | `(i32 i32) -> (i32 i32)` |
| `w5tY` | func | 2860 | `(i32) -> (i32)` |
| `FHoT` | func | 3244 | `(i32) -> ()` |
| `zpCW` | func | 2560 | `(i32) -> (i32)` |
| `Nipj` | func | 3086 | `(i32) -> (i32 i32)` |
| `uzAq` | func | 2057 | `(i32 f64) -> (i32)` |
| `z491` | func | 1530 | `(i32 i32) -> (i32)` |
| `LghV` | func | 1977 | `(i32) -> (i32)` |
| `mDWh` | func | 1371 | `(i32 i32 i32) -> (i32)` |
| `vpqF` | func | 2544 | `(i32) -> (i32)` |
| `gPuU` | func | 2523 | `(i32) -> (i32)` |
| `t1v4` | func | 1242 | `(i32 i32 i32 i32) -> (i32)` |
| `VfU6` | func | 2116 | `(i32 i32) -> (i32)` |
| `Wrkf` | func | 777 | `(i32 i32 i32) -> (i32)` |
| `YoBZ` | func | 2543 | `(i32 i32) -> ()` |
| `D8j6` | func | 2562 | `(i32) -> (i32)` |
| `IoHV` | func | 2251 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mJva` | func | 756 | `(i32) -> (i32)` |
| `h9WQ` | func | 942 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BFM0` | func | 2552 | `(i32 i32) -> (i32)` |
| `Ye7H` | func | 3076 | `(i32 i32) -> (i32 i32)` |
| `Kjjx` | func | 3135 | `(i32 i32 i32) -> ()` |
| `Dbop` | func | 2478 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `CMVS` | func | 3091 | `(i32) -> (i32 i32)` |
| `R17b` | func | 582 | `(i32 i32 i32) -> (i32)` |
| `ShxD` | func | 2423 | `(i32 i32) -> (i32)` |
| `bSnC` | func | 1864 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `RGpo` | func | 720 | `(i32 i32) -> (i32)` |
| `IQB7` | func | 2197 | `(i32 i32) -> (i32)` |
| `VBzv` | func | 2524 | `(i32) -> (i32)` |
| `JgTU` | func | 2834 | `(i32) -> (i32)` |
| `XY5V` | func | 1859 | `() -> (i32)` |
| `Uc2n` | func | 1918 | `(i32 i32) -> (i32)` |
| `HYm0` | func | 2522 | `(i32) -> (i32)` |
| `z50I` | func | 2462 | `(i32) -> (i32)` |
| `JI4z` | func | 2391 | `(i32 i32) -> (i32)` |
| `uCrq` | func | 2531 | `(i32) -> (i32)` |
| `qlOl` | global | 2 | `` |
| `rQUw` | func | 1787 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jBh0` | func | 3198 | `() -> ()` |
| `brXa` | func | 1851 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `emGC` | func | 1556 | `(i32 f64) -> (f64)` |
| `AOrM` | func | 2388 | `(i32 i32) -> (i32)` |
| `Y0kI` | func | 2848 | `(i32) -> (i32)` |
| `ruYZ` | func | 2627 | `(i32) -> ()` |
| `lOhd` | func | 3204 | `(i32) -> ()` |
| `GSG7` | func | 1781 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Z9Cc` | func | 2306 | `(i32 i32) -> ()` |
| `BG6Q` | func | 1302 | `(i32 i32 i32) -> ()` |
| `Phwf` | func | 3197 | `(i32) -> ()` |
| `ejYc` | func | 2610 | `(i32) -> ()` |
| `yJs4` | func | 1907 | `(i32 i32) -> ()` |
| `QGxT` | func | 2553 | `(i32 i32) -> (i32)` |
| `Xre4` | func | 2525 | `(i32) -> (i32)` |
| `isbP` | func | 1553 | `(i32 i32) -> (i32)` |
| `QqkY` | func | 1480 | `(i32) -> (i32)` |
| `NSia` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `H4Ml` | func | 1138 | `(i32 i32) -> ()` |
| `BJE2` | func | 2551 | `(i32) -> (i32)` |
| `q75g` | func | 3016 | `() -> ()` |
| `bqsc` | func | 1669 | `(i32 i32 i32 i32) -> (i32)` |
| `d75C` | func | 3191 | `(i32 i32 i32) -> ()` |
| `wxIU` | func | 2075 | `(i32 f64 f64 f64) -> (i32)` |
| `J5Tu` | func | 3268 | `() -> (i32)` |
| `laI2` | func | 2390 | `(i32 i32) -> (i32)` |
| `uZh7` | func | 1500 | `(i32 i32 i32 i32) -> ()` |
| `b4G3` | func | 1241 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `CCV0` | func | 679 | `(i32 i32) -> (i32)` |
| `Ewlh` | func | 3066 | `(i32 i32 i32) -> (i32 i32)` |
| `ysdY` | func | 2715 | `(i32 i32) -> ()` |
| `rmXZ` | func | 628 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Tqo2` | func | 3067 | `(i32 i32 i32) -> (i32 i32)` |
| `KKtf` | func | 2528 | `(i32) -> ()` |
| `yWu3` | func | 3090 | `(i32) -> (i32 i32)` |
| `rgu3` | func | 908 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QfaM` | func | 2530 | `(i32) -> (i32)` |
| `Fd4V` | func | 752 | `(i32 i32 i32 i32) -> (i32)` |
| `ejj3` | func | 1321 | `(i32) -> (i32)` |
| `Eutn` | func | 2647 | `() -> (i32)` |
| `rSYK` | func | 2307 | `(i32 f64) -> (i32)` |
| `jGdU` | func | 2527 | `(i32) -> (i32)` |
| `Z1L6` | func | 694 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `YQVY` | func | 1741 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ro0r` | func | 3035 | `(i32 i32) -> (i32)` |
| `wizw` | func | 2091 | `(i32 i32) -> ()` |
| `CfwM` | func | 1273 | `(i32 i32) -> (i32)` |
| `sfij` | func | 3103 | `() -> (i32 i32)` |
| `KNqu` | func | 3243 | `(i32) -> (i32)` |
| `tGwy` | func | 1701 | `(i32) -> ()` |
| `w5Jz` | func | 1426 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `nnO6` | func | 3267 | `() -> (i32)` |
| `EgIb` | func | 2337 | `(i32 i32) -> ()` |
| `J1Dm` | func | 1472 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `MHgL` | func | 1446 | `(i32 i32) -> (i32)` |
| `WsH9` | func | 1197 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ldqf` | func | 1764 | `(i32) -> (i32)` |
| `pw6q` | func | 3072 | `(i32 i32) -> (i32 i32)` |
| `Wr4t` | func | 2229 | `(i32 i32) -> (i32)` |
| `VsKl` | func | 2539 | `(i32 i32) -> ()` |
| `vskn` | func | 3088 | `(i32) -> (i32 i32)` |
| `AvO6` | func | 1425 | `(i32 f64 f64) -> (i32)` |
| `RgWQ` | func | 2827 | `(i32) -> (i32)` |
| `fIHy` | func | 3164 | `() -> (i32)` |
| `e3Yi` | func | 1295 | `(i32 i32 i32) -> (i32)` |
| `yB1A` | func | 1424 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ixWV` | func | 3073 | `(i32 i32) -> (i32 i32)` |
| `A0wi` | func | 3074 | `(i32 i32) -> (i32 i32)` |
| `yHUN` | func | 1899 | `(i32 i32 f64 f64 f64) -> ()` |
| `FwT5` | func | 2727 | `(i32 i32) -> ()` |
| `himn` | func | 760 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `D2qJ` | func | 3136 | `(i32 i32) -> ()` |
| `Ld2n` | func | 2031 | `(i32 i32) -> ()` |
| `vDQO` | func | 3041 | `(i32 i32 i32 i32) -> (i32)` |
| `gxWg` | func | 2364 | `(i32 i32 i32 i32) -> ()` |
| `YVOj` | func | 712 | `(f64) -> (f64)` |
| `gfoN` | global | 1 | `` |
| `UmlB` | func | 2509 | `(i32) -> (i32)` |
| `fPFR` | func | 1995 | `(i32) -> (i32)` |
| `ANhQ` | func | 2541 | `(i32) -> (i32)` |
| `DvHS` | func | 2561 | `(i32) -> (i32)` |
| `UVR8` | func | 930 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `rVB6` | func | 1354 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 759 · max 759
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2708632, `i32` = i32.const 2709228

## Functions

- 2,979 bodies · 4,121,034 code bytes · avg 1.4 KB
- instruction scan: 2,979 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 156 |
| <= 64 bytes | 113 |
| <= 128 bytes | 261 |
| <= 256 bytes | 387 |
| <= 512 bytes | 686 |
| <= 1024 bytes | 597 |
| <= 2048 bytes | 434 |
| <= 4096 bytes | 184 |
| <= 8192 bytes | 94 |
| <= 16384 bytes | 32 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 218 | 195,091 | 88,356 | local.get×25977, i32.const×9822, i32.load×5552, local.set×4795, local.tee×4567 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 149 | 107,711 | 52,244 | local.get×14617, i32.const×6206, i32.add×3028, local.set×2958, i32.load×2876 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,466 | 21,356 | local.get×6228, i32.const×2821, local.set×1224, i32.add×1130, i32.load×1006 |
| 3 | `(i32 i32) -> ()` | 105 | 36,615 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 58 | 29,792 | 14,312 | local.get×4209, i32.const×1738, i32.load×1042, local.set×931, i32.add×820 |
| 5 | `(i32 i32) -> ()` | 90 | 26,046 | 12,563 | local.get×3702, i32.const×1379, local.set×779, i32.load×721, local.tee×698 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 9 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 11 | `(i32 i32 i32) -> (i32)` | 76 | 23,045 | 10,821 | local.get×2888, i32.const×1247, i32.load×812, local.set×501, end×465 |
| 12 | `(i32 i32 i32) -> (i32)` | 77 | 18,924 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 16 | `(i32 i32) -> ()` | 96 | 31,835 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 18 | `(i32) -> ()` | 78 | 20,103 | 9,357 | local.get×2592, i32.const×1114, i32.add×570, local.tee×513, local.set×503 |
| 24 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 35 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 71 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,605 | 13,066 | local.get×3810, i32.const×1687, i32.load×857, local.set×788, i32.add×672 |
| 204 | `(i32 i32) -> ()` | 10 | 30,134 | 14,535 | local.get×5127, i32.load×1394, i32.const×1130, end×911, i32.add×829 |
| 223 | `(i32) -> ()` | 19 | 23,308 | 10,931 | local.get×2739, i32.load×1499, i32.const×1189, local.tee×1013, end×857 |
| 739 | `(i32 i32) -> ()` | 139 | 42,975 | 20,266 | local.get×5275, i32.const×2347, local.tee×1198, i32.add×1066, local.set×1006 |
| 740 | `(i32 i32 i32 i32) -> ()` | 54 | 21,809 | 10,215 | local.get×2971, i32.const×1257, i32.load×778, i32.add×634, br_if×536 |
| 1618 | `(i32 i32) -> (i32)` | 182 | 55,130 | 19,838 | local.get×6600, i32.const×2596, i64.store×1935, i64.const×1087, i64.load×1068 |
| 2027 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2651 | `(i32 i32) -> ()` | 398 | 142,193 | 64,164 | local.get×18413, i32.const×8006, local.set×3828, i32.load×3150, end×2805 |
| 2930 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2948 | `(i32 i32) -> ()` | 143 | 33,660 | 15,072 | local.get×4234, i32.const×1988, local.set×803, local.tee×732, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZROUG
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 551,420 |
| `i32.const` | 230,026 |
| `local.tee` | 102,511 |
| `i32.load` | 96,687 |
| `local.set` | 95,940 |
| `i32.add` | 88,975 |
| `end` | 80,930 |
| `br_if` | 65,770 |
| `i32.store` | 47,713 |
| `block` | 37,962 |
| `i64.const` | 33,323 |
| `i64.store` | 32,548 |
| `if` | 30,995 |
| `call` | 30,188 |
| `i32.sub` | 25,173 |
| `i64.load` | 24,235 |
| `br` | 23,555 |
| `i32.eqz` | 20,043 |
| `select` | 17,496 |
| `i32.shl` | 16,748 |
| `i32.and` | 16,570 |
| `i32.ne` | 16,182 |
| `i32.load8_u` | 15,293 |
| `i32.eq` | 14,142 |
| `i32.store8` | 12,809 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 2,979/2,979 (degraded: 0)
