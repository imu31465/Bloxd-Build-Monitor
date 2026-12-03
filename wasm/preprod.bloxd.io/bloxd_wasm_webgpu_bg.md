# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `gn1nl.b9ab5dee` · analyzed 2026-12-04T01:06:34+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.53a94e0aa4d67ad4b993.wasm
> 5,613,722 bytes (5.4 MB) · sha256 `874e60c70299c4fd…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,578,595 → 5,613,722 bytes (+35,127)
- defined functions 3,178 → 3,206
- imported functions 396 → 397
- code bytes 4,436,402 → 4,470,700
- data bytes 1,093,891 → 1,094,608
- name-section module id `fb69002f98a092d6.12797` → `52d6200c3a367b75.12859`
- import signatures: +1 × `(i32) -> (i32)`; +1 × `(i32 i32 i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `DEEJJJJJJHHHHEEEHHHHHHEDDDDDDDDDDDEEEEEEEEEEEEEEEEEEEEEEEEEE`
- removed embedded strings: `bloxd-client-wasm: the WebGPU device after the loss is on a `

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,206 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,470,700 (4.3 MB) |
| Total local variables | 34,350 |
| Instructions (scanable bodies) | 2,091,682 |
| Data segments / bytes | 3,665 / 1,094,608 |
| Element segments / entries | 1 / 866 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `52d6200c3a367b75.12859` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,625 | 188 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,268 | 3206 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,739 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,476,569 | 3206 |
| 11 | data | 1,124,258 | 3665 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `jy8o.NnUz` | memory | `[128..14648]` |
| 0 | `jy8o.p5qq` | func | `(i32) -> (i32)` |
| 1 | `jy8o.vEUv` | func | `(i32) -> (f64)` |
| 2 | `jy8o.invK` | func | `() -> (i32)` |
| 3 | `jy8o.H3lN` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `jy8o.JM4h` | func | `(i32) -> ()` |
| 5 | `jy8o.Rj0M` | func | `(i32 i32) -> (i32)` |
| 6 | `jy8o.PEK7` | func | `(i32) -> (i32)` |
| 7 | `jy8o.o5pR` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `jy8o.dGVb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `jy8o.GpO3` | func | `(i32) -> (i32)` |
| 10 | `jy8o.nyQf` | func | `(i32 i32) -> ()` |
| 11 | `jy8o.knjJ` | func | `(i32 i32) -> ()` |
| 12 | `jy8o.xyG8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `jy8o.OzRQ` | func | `(i32 i32) -> (i32)` |
| 14 | `jy8o.H6sL` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `jy8o.uOk1` | func | `(i32) -> (i32)` |
| 16 | `jy8o.T4Iv` | func | `(i32 i32) -> (i32)` |
| 17 | `jy8o.nnzn` | func | `(i32 i32) -> (i32)` |
| 18 | `jy8o.MuIj` | func | `(i32 i32) -> ()` |
| 19 | `jy8o.Rmgl` | func | `(i32) -> (i32)` |
| 20 | `jy8o.RKoX` | func | `(i32) -> (i32)` |
| 21 | `jy8o.nKYJ` | func | `(i32 i32 i32) -> ()` |
| 22 | `jy8o.Fwb9` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `jy8o.I1fd` | func | `(i32) -> (i32)` |
| 24 | `jy8o.I6gD` | func | `(i32) -> (i32)` |
| 25 | `jy8o.YLjy` | func | `(i32 i32 i32 i32) -> ()` |
| 26 | `jy8o.nTyt` | func | `(i32 i32) -> (i32)` |
| 27 | `jy8o.RQh0` | func | `(i32 i32) -> ()` |
| 28 | `jy8o.LXbY` | func | `(i32) -> (i32)` |
| 29 | `jy8o.dxQU` | func | `(i32) -> (i32)` |
| 30 | `jy8o.M3TW` | func | `(i32) -> (i32)` |
| 31 | `jy8o.cvLy` | func | `(i32) -> (i32)` |
| 32 | `jy8o.hbz7` | func | `(i32) -> (i32)` |
| 33 | `jy8o.O339` | func | `(i32 i32 i32) -> ()` |
| 34 | `jy8o.l1P6` | func | `(i32 i32) -> (i32)` |
| 35 | `jy8o.miWE` | func | `(i32) -> (i32)` |
| 36 | `jy8o.oax6` | func | `(i32) -> (i32)` |
| 37 | `jy8o.lmnB` | func | `(i32) -> ()` |
| 38 | `jy8o.wt0u` | func | `(i32) -> (i32)` |
| 39 | `jy8o.cjU3` | func | `(i32) -> (i32)` |
| 40 | `jy8o.rQNT` | func | `(i32) -> ()` |
| 41 | `jy8o.EMNJ` | func | `(i32 i32) -> (i32)` |
| 42 | `jy8o.TnO1` | func | `(i32) -> ()` |
| 43 | `jy8o.t4bG` | func | `(i32 i32) -> ()` |
| 44 | `jy8o.ezBF` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `jy8o.DrJv` | func | `(i32) -> ()` |
| 46 | `jy8o.zeOn` | func | `(i32) -> ()` |
| 47 | `jy8o.UnAS` | func | `() -> (i32)` |
| 48 | `jy8o.sJvv` | func | `(i32 i32) -> (i32)` |
| 49 | `jy8o.UUNd` | func | `(i32 i32) -> (i32)` |
| 50 | `jy8o.XZHn` | func | `(i32) -> (i32)` |
| 51 | `jy8o.q701` | func | `(i32) -> (i32)` |
| 52 | `jy8o.gtw0` | func | `(i32) -> (i32)` |
| 53 | `jy8o.XN4g` | func | `(i32) -> (i32)` |
| 54 | `jy8o.nHOW` | func | `(i32) -> ()` |
| 55 | `jy8o.e9uX` | func | `(i32 i32) -> (i32)` |
| 56 | `jy8o.lwrC` | func | `(i32) -> (i32)` |
| 57 | `jy8o.BLap` | func | `(i32 i32) -> ()` |
| 58 | `jy8o.ZDtj` | func | `(i32 i32) -> (i32)` |
| 59 | `jy8o.c5KK` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `jy8o.Ay1C` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `jy8o.rpL1` | func | `(i32 i32 i32) -> ()` |
| 62 | `jy8o.PQq2` | func | `(i32 i32) -> ()` |
| 63 | `jy8o.zs8u` | func | `(i32) -> (i32)` |
| 64 | `jy8o.Nj5T` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 65 | `jy8o.jEd4` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 66 | `jy8o.Hf3O` | func | `(i32) -> ()` |
| 67 | `jy8o.PsRC` | func | `(i32 i32 i32) -> ()` |
| 68 | `jy8o.AR2J` | func | `(i32 i32) -> ()` |
| 69 | `jy8o.eYN5` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `jy8o.Iqwt` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `jy8o.ZuZQ` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 72 | `jy8o.MIUY` | func | `(i32 i32 f64) -> ()` |
| 73 | `jy8o.xEuP` | func | `(i32) -> (i32)` |
| 74 | `jy8o.Ecac` | func | `(i32 i32) -> ()` |
| 75 | `jy8o.P22u` | func | `(i32 i32 i32) -> ()` |
| 76 | `jy8o.Zm6M` | func | `(i32 i32 i32 i32) -> ()` |
| 77 | `jy8o.zyBY` | func | `(i32 i32) -> ()` |
| 78 | `jy8o.Jngb` | func | `(i32 i32 i32) -> ()` |
| 79 | `jy8o.BINu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 80 | `jy8o.DBNZ` | func | `(i32) -> ()` |
| 81 | `jy8o.IFgQ` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 82 | `jy8o.o6rY` | func | `(i32 i32 i32) -> ()` |
| 83 | `jy8o.wp6K` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `jy8o.EHa7` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 85 | `jy8o.uHR7` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 86 | `jy8o.tgsC` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `jy8o.tbaY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `jy8o.ssRX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 89 | `jy8o.uGoe` | func | `(i32 i32 i32) -> ()` |
| 90 | `jy8o.yImv` | func | `(i32) -> (i32)` |
| 91 | `jy8o.XLIM` | func | `(i32 i32) -> (i32)` |
| 92 | `jy8o.Kns6` | func | `(i32) -> ()` |
| 93 | `jy8o.axrp` | func | `(i32) -> (i32)` |
| 94 | `jy8o.ms0X` | func | `(i32 i32) -> (i32)` |
| 95 | `jy8o.BoRl` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `jy8o.I3Zx` | func | `(i32 i32 i32) -> ()` |
| 97 | `jy8o.Iq0t` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `jy8o.PBfO` | func | `() -> (f64)` |
| 99 | `jy8o.auHu` | func | `() -> (f64)` |
| 100 | `jy8o.jOFl` | func | `(i32 i32) -> ()` |
| 101 | `jy8o.rLV8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `jy8o.VayA` | func | `(i32) -> (i32)` |
| 103 | `jy8o.FeT7` | func | `(i32) -> (i32)` |
| 104 | `jy8o.BCga` | func | `(i32) -> (i32)` |
| 105 | `jy8o.rSH3` | func | `() -> (i32)` |
| 106 | `jy8o.fni7` | func | `() -> (i32)` |
| 107 | `jy8o.llwm` | func | `() -> (i32)` |
| 108 | `jy8o.SgHS` | func | `() -> (i32)` |
| 109 | `jy8o.HIIm` | func | `(i32 i32) -> (i32)` |
| 110 | `jy8o.EL29` | func | `(i32) -> ()` |
| 111 | `jy8o.cfB4` | func | `(i32) -> (i32)` |
| 112 | `jy8o.J9OS` | func | `(i32 i32) -> (i32)` |
| 113 | `jy8o.twsi` | func | `() -> (f64)` |
| 114 | `jy8o.BH90` | func | `(i32) -> (i32)` |
| 115 | `jy8o.Cu2a` | func | `(i32 i32) -> ()` |
| 116 | `jy8o.pkwh` | func | `(i32 i32) -> ()` |
| 117 | `jy8o.xvg2` | func | `(i32 i32) -> ()` |
| 118 | `jy8o.QpZM` | func | `(i32 f32) -> ()` |
| 119 | `jy8o.v5zV` | func | `(i32 f32) -> ()` |
| 120 | `jy8o.lMnM` | func | `(i32 i32) -> ()` |
| 121 | `jy8o.XSYg` | func | `(i32 i32) -> ()` |
| 122 | `jy8o.uNpl` | func | `(i32 i32) -> ()` |
| 123 | `jy8o.uqS1` | func | `(i32 i32) -> ()` |
| 124 | `jy8o.pNp3` | func | `(i32 i32 i32) -> ()` |
| 125 | `jy8o.tmPg` | func | `(i32 i32) -> (i32)` |
| 126 | `jy8o.Aq6V` | func | `(i32 i32) -> ()` |
| 127 | `jy8o.fiqg` | func | `(i32 i32) -> ()` |
| 128 | `jy8o.wHxj` | func | `(i32 i32) -> ()` |
| 129 | `jy8o.jNnz` | func | `(i32 i32) -> ()` |
| 130 | `jy8o.neDT` | func | `(i32 f64) -> ()` |
| 131 | `jy8o.uC46` | func | `(i32 f64) -> ()` |
| 132 | `jy8o.ai1H` | func | `(i32 i32) -> ()` |
| 133 | `jy8o.ALBn` | func | `(i32 i32 i32) -> ()` |
| 134 | `jy8o.Lwid` | func | `(i32 i32) -> ()` |
| 135 | `jy8o.SpCd` | func | `(i32 i32) -> (i32)` |
| 136 | `jy8o.gLeq` | func | `(i32 i32 i32) -> ()` |
| 137 | `jy8o.dhLX` | func | `(i32 i32 i32) -> ()` |
| 138 | `jy8o.tAvh` | func | `(i32 i32) -> (i32)` |
| 139 | `jy8o.LsfS` | func | `(i32 i32) -> (i32)` |
| 140 | `jy8o.RDcI` | func | `(i32 i32 i32) -> ()` |
| 141 | `jy8o.dxik` | func | `(i32 i32 i32) -> ()` |
| 142 | `jy8o.tCMB` | func | `(i32 i32) -> (i32)` |
| 143 | `jy8o.zkUJ` | func | `(i32) -> (i32)` |
| 144 | `jy8o.QSqJ` | func | `(i32) -> (i32)` |
| 145 | `jy8o.EBgj` | func | `(i32 i32) -> ()` |
| 146 | `jy8o.TiB1` | func | `(i32 i32) -> ()` |
| 147 | `jy8o.zL3R` | func | `(i32 i32) -> ()` |
| 148 | `jy8o.gYyZ` | func | `(i32 i32) -> ()` |
| 149 | `jy8o.xsML` | func | `(i32 i32) -> ()` |
| 150 | `jy8o.Ru7k` | func | `(i32 i32) -> ()` |
| 151 | `jy8o.JDEZ` | func | `(i32 i32) -> ()` |
| 152 | `jy8o.d457` | func | `(i32 f64) -> ()` |
| 153 | `jy8o.TjhW` | func | `(i32 i32) -> ()` |
| 154 | `jy8o.KEjp` | func | `(i32 i32) -> ()` |
| 155 | `jy8o.Akct` | func | `(i32 i32) -> ()` |
| 156 | `jy8o.ixy1` | func | `(i32 i32) -> ()` |
| 157 | `jy8o.lCLv` | func | `(i32 i32) -> ()` |
| 158 | `jy8o.g7UP` | func | `(i32 i32) -> ()` |
| 159 | `jy8o.bKzQ` | func | `(i32 i32) -> ()` |
| 160 | `jy8o.mFAi` | func | `(i32 i32) -> ()` |
| 161 | `jy8o.TRHt` | func | `(i32 i32) -> ()` |
| 162 | `jy8o.GHdy` | func | `(i32 i32 i32) -> ()` |
| 163 | `jy8o.KCA9` | func | `(i32 i32 i32) -> ()` |
| 164 | `jy8o.Z0Ar` | func | `(i32 i32) -> (i32)` |
| 165 | `jy8o.Dcfu` | func | `(i32 i32) -> (i32)` |
| 166 | `jy8o.D85A` | func | `(i32 i32) -> ()` |
| 167 | `jy8o.t6HT` | func | `(i32 i32) -> ()` |
| 168 | `jy8o.qvpL` | func | `(i32 f64) -> ()` |
| 169 | `jy8o.RXdH` | func | `(i32 i32) -> ()` |
| 170 | `jy8o.wseZ` | func | `(i32 i32) -> ()` |
| 171 | `jy8o.u7Dd` | func | `(i32 i32) -> ()` |
| 172 | `jy8o.wEvd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `jy8o.JnbZ` | func | `(i32 f64) -> ()` |
| 174 | `jy8o.ojd9` | func | `(i32 f64) -> ()` |
| 175 | `jy8o.t2pC` | func | `(i32 f64) -> ()` |
| 176 | `jy8o.dG3K` | func | `(i32 f64) -> ()` |
| 177 | `jy8o.gFPO` | func | `(i32 i32) -> ()` |
| 178 | `jy8o.tpwG` | func | `(i32 i32) -> ()` |
| 179 | `jy8o.rVu0` | func | `(i32 i32) -> ()` |
| 180 | `jy8o.gdRg` | func | `(i32 i32) -> ()` |
| 181 | `jy8o.mltB` | func | `(i32 i32) -> ()` |
| 182 | `jy8o.t2dX` | func | `(i32 i32 i32) -> ()` |
| 183 | `jy8o.NsHf` | func | `(i32 i32) -> ()` |
| 184 | `jy8o.ggug` | func | `(i32 f32) -> ()` |
| 185 | `jy8o.nLG3` | func | `(i32 i32) -> ()` |
| 186 | `jy8o.b8An` | func | `(i32 i32) -> ()` |
| 187 | `jy8o.ZFha` | func | `(i32 i32) -> ()` |
| 188 | `jy8o.lRv8` | func | `(i32 i32) -> ()` |
| 189 | `jy8o.XAGx` | func | `(i32 i32) -> ()` |
| 190 | `jy8o.o7uW` | func | `(i32 i32) -> ()` |
| 191 | `jy8o.SJXW` | func | `(i32 i32) -> ()` |
| 192 | `jy8o.tekL` | func | `(i32 i32) -> ()` |
| 193 | `jy8o.S1fk` | func | `(i32 i32) -> ()` |
| 194 | `jy8o.rmOU` | func | `(i32 i32) -> ()` |
| 195 | `jy8o.m6Ex` | func | `(i32 i32) -> ()` |
| 196 | `jy8o.ctmq` | func | `(i32 i32) -> ()` |
| 197 | `jy8o.F3aI` | func | `(i32 i32) -> (i32)` |
| 198 | `jy8o.I5X5` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `jy8o.GJnY` | func | `(i32 i32) -> ()` |
| 200 | `jy8o.vZnG` | func | `(i32 i32 i32) -> ()` |
| 201 | `jy8o.wxlL` | func | `(i32 i32) -> (i32)` |
| 202 | `jy8o.u6W3` | func | `(i32) -> (i32)` |
| 203 | `jy8o.UqlW` | func | `(i32 i32) -> ()` |
| 204 | `jy8o.Gu7V` | func | `(i32 i32) -> ()` |
| 205 | `jy8o.TvQz` | func | `(i32 i32) -> ()` |
| 206 | `jy8o.gbWP` | func | `(i32 i32) -> ()` |
| 207 | `jy8o.vAsT` | func | `(i32 i32) -> ()` |
| 208 | `jy8o.qZpn` | func | `(i32 i32) -> ()` |
| 209 | `jy8o.mIzM` | func | `(i32 i32) -> ()` |
| 210 | `jy8o.Wkb8` | func | `(i32 i32) -> ()` |
| 211 | `jy8o.mqav` | func | `(i32) -> (i32)` |
| 212 | `jy8o.gH1Z` | func | `(i32 i32 i32) -> ()` |
| 213 | `jy8o.olId` | func | `(i32 i32) -> ()` |
| 214 | `jy8o.BEbm` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `jy8o.St8T` | func | `(i32 i32) -> ()` |
| 216 | `jy8o.sgvi` | func | `(i32) -> ()` |
| 217 | `jy8o.auMb` | func | `(i32 i32) -> ()` |
| 218 | `jy8o.vbkq` | func | `(i32) -> (i32)` |
| 219 | `jy8o.wsda` | func | `(i32 i32 i32) -> ()` |
| 220 | `jy8o.gjOf` | func | `(i32 i32) -> ()` |
| 221 | `jy8o.yDVe` | func | `(i32 i32) -> ()` |
| 222 | `jy8o.pLN8` | func | `(i32 i32) -> ()` |
| 223 | `jy8o.EYFV` | func | `(i32 i32) -> ()` |
| 224 | `jy8o.RugR` | func | `(i32 i32) -> (i32)` |
| 225 | `jy8o.buYR` | func | `(i32 i32) -> ()` |
| 226 | `jy8o.TmfF` | func | `(i32 i32) -> ()` |
| 227 | `jy8o.SJy3` | func | `(i32 i32) -> ()` |
| 228 | `jy8o.lEJA` | func | `(i32 i32) -> ()` |
| 229 | `jy8o.J3tl` | func | `(i32 i32) -> ()` |
| 230 | `jy8o.E4qw` | func | `(i32 i32) -> ()` |
| 231 | `jy8o.iHcD` | func | `(i32 i32) -> ()` |
| 232 | `jy8o.OvL7` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `jy8o.i3r7` | func | `(i32) -> (i32)` |
| 234 | `jy8o.PA5B` | func | `(i32) -> ()` |
| 235 | `jy8o.DjuQ` | func | `(i32 f64) -> ()` |
| 236 | `jy8o.UEvP` | func | `(i32 i32) -> ()` |
| 237 | `jy8o.LCkT` | func | `(i32 i32) -> ()` |
| 238 | `jy8o.nGyB` | func | `(i32 i32 i32) -> ()` |
| 239 | `jy8o.ZYEm` | func | `(i32 i32) -> (i32)` |
| 240 | `jy8o.hPGD` | func | `(i32 i32) -> ()` |
| 241 | `jy8o.POPm` | func | `(i32 i32) -> ()` |
| 242 | `jy8o.gF3I` | func | `(i32 i32) -> ()` |
| 243 | `jy8o.kfQt` | func | `(i32 i32 i32) -> ()` |
| 244 | `jy8o.yDPi` | func | `(i32 i32) -> ()` |
| 245 | `jy8o.UUDI` | func | `(i32 i32) -> ()` |
| 246 | `jy8o.ZPqX` | func | `(i32 i32) -> ()` |
| 247 | `jy8o.FIBj` | func | `(i32 i32 i32) -> ()` |
| 248 | `jy8o.qnGX` | func | `(i32 i32) -> ()` |
| 249 | `jy8o.zJ0Z` | func | `(i32 i32) -> ()` |
| 250 | `jy8o.Yg46` | func | `(i32 i32 i32) -> ()` |
| 251 | `jy8o.uGcg` | func | `(i32 i32) -> (i32)` |
| 252 | `jy8o.PfLB` | func | `(i32 i32) -> ()` |
| 253 | `jy8o.BZS4` | func | `(i32 i32 i32) -> ()` |
| 254 | `jy8o.gBcE` | func | `(i32 i32) -> ()` |
| 255 | `jy8o.vjVg` | func | `(i32 f64) -> ()` |
| 256 | `jy8o.a0Jm` | func | `(i32 i32) -> ()` |
| 257 | `jy8o.nliI` | func | `(i32 f64) -> ()` |
| 258 | `jy8o.Vja2` | func | `(i32 i32 i32) -> ()` |
| 259 | `jy8o.JHeI` | func | `(i32 i32) -> ()` |
| 260 | `jy8o.Zv4M` | func | `(i32 i32 i32) -> ()` |
| 261 | `jy8o.Q66R` | func | `(i32 i32) -> ()` |
| 262 | `jy8o.j94j` | func | `(i32 i32) -> ()` |
| 263 | `jy8o.u2Ej` | func | `(i32 i32) -> ()` |
| 264 | `jy8o.qlwg` | func | `(i32 i32 i32) -> ()` |
| 265 | `jy8o.FLR5` | func | `(i32 i32) -> ()` |
| 266 | `jy8o.hsAa` | func | `(i32 i32) -> ()` |
| 267 | `jy8o.auVZ` | func | `(i32 i32) -> ()` |
| 268 | `jy8o.oLkZ` | func | `(i32 i32) -> ()` |
| 269 | `jy8o.l2a0` | func | `(i32 f32) -> ()` |
| 270 | `jy8o.p6Rw` | func | `(i32 f32) -> ()` |
| 271 | `jy8o.Qqm5` | func | `(i32 i32) -> ()` |
| 272 | `jy8o.cD2a` | func | `(i32 i32) -> ()` |
| 273 | `jy8o.jidA` | func | `(i32 i32) -> ()` |
| 274 | `jy8o.K8Vg` | func | `(i32 i32) -> ()` |
| 275 | `jy8o.OzRW` | func | `(i32 i32) -> ()` |
| 276 | `jy8o.IHZP` | func | `(i32 i32) -> ()` |
| 277 | `jy8o.qnyY` | func | `(i32 i32) -> ()` |
| 278 | `jy8o.z8wC` | func | `(i32 i32) -> ()` |
| 279 | `jy8o.hsIL` | func | `(i32 i32) -> ()` |
| 280 | `jy8o.eo8T` | func | `(i32 i32) -> ()` |
| 281 | `jy8o.XZ9k` | func | `(i32 i32) -> ()` |
| 282 | `jy8o.pJP5` | func | `(i32 i32) -> ()` |
| 283 | `jy8o.bXp4` | func | `(i32 i32) -> ()` |
| 284 | `jy8o.vfZa` | func | `(i32 i32) -> ()` |
| 285 | `jy8o.f4i4` | func | `(i32 i32) -> ()` |
| 286 | `jy8o.Mftb` | func | `(i32 i32) -> ()` |
| 287 | `jy8o.zHdj` | func | `(i32 i32) -> ()` |
| 288 | `jy8o.u5aa` | func | `(i32 i32) -> ()` |
| 289 | `jy8o.Uhbe` | func | `(i32 i32 i32) -> ()` |
| 290 | `jy8o.FXDt` | func | `(i32 i32 i32) -> ()` |
| 291 | `jy8o.nSMc` | func | `(i32 i32) -> ()` |
| 292 | `jy8o.v5yM` | func | `(i32 i32) -> ()` |
| 293 | `jy8o.lNmA` | func | `(i32 i32) -> ()` |
| 294 | `jy8o.IGdO` | func | `(i32 i32) -> ()` |
| 295 | `jy8o.GjoS` | func | `(i32 i32) -> ()` |
| 296 | `jy8o.YJnF` | func | `(i32 i32) -> ()` |
| 297 | `jy8o.vxUX` | func | `(i32 i32) -> ()` |
| 298 | `jy8o.OEAI` | func | `(i32 i32) -> ()` |
| 299 | `jy8o.hxsA` | func | `(i32 i32) -> ()` |
| 300 | `jy8o.PGS0` | func | `(i32 i32) -> ()` |
| 301 | `jy8o.fQEM` | func | `(i32 i32) -> ()` |
| 302 | `jy8o.fsWQ` | func | `(i32 i32) -> (i32)` |
| 303 | `jy8o.ngrM` | func | `(i32 i32) -> ()` |
| 304 | `jy8o.wfD4` | func | `(i32 i32 i32) -> ()` |
| 305 | `jy8o.aPBF` | func | `(i32 i32) -> ()` |
| 306 | `jy8o.AND2` | func | `(i32 i32) -> ()` |
| 307 | `jy8o.WaIw` | func | `(i32 i32) -> ()` |
| 308 | `jy8o.Br25` | func | `(i32 i32 i32) -> ()` |
| 309 | `jy8o.Tbvr` | func | `(i32 i32) -> (i32)` |
| 310 | `jy8o.A1Ry` | func | `(i32 i32 i32) -> ()` |
| 311 | `jy8o.IbXT` | func | `(i32 i32 i32) -> ()` |
| 312 | `jy8o.qL6p` | func | `(i32 i32) -> ()` |
| 313 | `jy8o.FaMH` | func | `(i32 i32) -> ()` |
| 314 | `jy8o.MpUw` | func | `(i32 i32) -> ()` |
| 315 | `jy8o.ha65` | func | `(i32 i32) -> ()` |
| 316 | `jy8o.k6WT` | func | `(i32 i32) -> (i32)` |
| 317 | `jy8o.NFqc` | func | `(i32) -> (i32)` |
| 318 | `jy8o.mqrD` | func | `(i32) -> (i32)` |
| 319 | `jy8o.rslZ` | func | `(i32) -> (i32)` |
| 320 | `jy8o.Oc9w` | func | `(i32) -> (i32)` |
| 321 | `jy8o.JJtw` | func | `(i32) -> (i32)` |
| 322 | `jy8o.NKJK` | func | `(i32) -> (i32)` |
| 323 | `jy8o.rgpd` | func | `(i32) -> (i32)` |
| 324 | `jy8o.yH2l` | func | `(i32) -> (i32)` |
| 325 | `jy8o.F3Z5` | func | `(i32) -> (i32)` |
| 326 | `jy8o.ox4W` | func | `(i32) -> (i32)` |
| 327 | `jy8o.xzD3` | func | `(i32) -> (i32)` |
| 328 | `jy8o.L7jG` | func | `(i32) -> (i32)` |
| 329 | `jy8o.W5Xc` | func | `(i32) -> (i32)` |
| 330 | `jy8o.PTJo` | func | `(i32) -> (i32)` |
| 331 | `jy8o.K5Xb` | func | `(i32) -> (f64)` |
| 332 | `jy8o.pulA` | func | `(i32) -> (f64)` |
| 333 | `jy8o.qGkV` | func | `(i32) -> (i32)` |
| 334 | `jy8o.fAWd` | func | `(i32) -> (f64)` |
| 335 | `jy8o.AtNC` | func | `(i32) -> (i32)` |
| 336 | `jy8o.XYsR` | func | `(i32) -> (i32)` |
| 337 | `jy8o.Rp3a` | func | `(i32) -> (i32)` |
| 338 | `jy8o.uHQd` | func | `(i32) -> (i32)` |
| 339 | `jy8o.TMGS` | func | `(i32) -> (i32)` |
| 340 | `jy8o.JcFM` | func | `(i32) -> (i32)` |
| 341 | `jy8o.RFGT` | func | `(i32) -> (i32)` |
| 342 | `jy8o.YUhm` | func | `(i32) -> (i32)` |
| 343 | `jy8o.DlFX` | func | `(i32) -> (i32)` |
| 344 | `jy8o.fSPe` | func | `(i32) -> (i32)` |
| 345 | `jy8o.uTcE` | func | `(i32) -> (i32)` |
| 346 | `jy8o.xlZD` | func | `(i32) -> (i32)` |
| 347 | `jy8o.Wqgi` | func | `(i32) -> (i32)` |
| 348 | `jy8o.WMNZ` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `jy8o.FaEJ` | func | `() -> (i32)` |
| 350 | `jy8o.R7hd` | func | `(i32 i32) -> ()` |
| 351 | `jy8o.bMtA` | func | `(i32 i32 i32) -> ()` |
| 352 | `jy8o.AjnS` | func | `(i32 i32 i32) -> ()` |
| 353 | `jy8o.vKeC` | func | `(i32 i32) -> (i32)` |
| 354 | `jy8o.Rwik` | func | `(i32) -> (i32)` |
| 355 | `jy8o.c2eu` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `jy8o.LzdJ` | func | `(i32) -> ()` |
| 357 | `jy8o.f26B` | func | `(i32) -> (i32)` |
| 358 | `jy8o.AqF0` | func | `(i32 i32) -> ()` |
| 359 | `jy8o.UPUq` | func | `(i32) -> (i32)` |
| 360 | `jy8o.exIG` | func | `(i32) -> (i32)` |
| 361 | `jy8o.k5yt` | func | `(i32) -> (i32)` |
| 362 | `jy8o.qftT` | func | `(i32) -> (i32)` |
| 363 | `jy8o.GH6C` | func | `(i32) -> (i32)` |
| 364 | `jy8o.W97y` | func | `(i32 i32) -> ()` |
| 365 | `jy8o.JkCR` | func | `(i32 i32) -> ()` |
| 366 | `jy8o.L3U4` | func | `(i32 i32) -> ()` |
| 367 | `jy8o.PmAX` | func | `(i32 i32) -> ()` |
| 368 | `jy8o.qKB4` | func | `(i32 i32) -> ()` |
| 369 | `jy8o.IhlA` | func | `(i32 i32) -> ()` |
| 370 | `jy8o.CZOG` | func | `(i32 i32) -> ()` |
| 371 | `jy8o.VeW6` | func | `(i32 i32 i32) -> ()` |
| 372 | `jy8o.F4ld` | func | `(i32 i32) -> ()` |
| 373 | `jy8o.dxrZ` | func | `(i32 i32) -> (i32)` |
| 374 | `jy8o.f9IZ` | func | `(i32) -> (i32)` |
| 375 | `jy8o.yi6C` | func | `(i32) -> (i32)` |
| 376 | `jy8o.PDiN` | func | `(i32 i32) -> ()` |
| 377 | `jy8o.xXL8` | func | `(i32) -> (i32)` |
| 378 | `jy8o.ufZC` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `jy8o.n1px` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `jy8o.xz7W` | func | `(i32 i32) -> ()` |
| 381 | `jy8o.VEyH` | func | `(i32) -> (i32)` |
| 382 | `jy8o.aJmt` | func | `(i32) -> (i32)` |
| 383 | `jy8o.eozj` | func | `(i32) -> (i32)` |
| 384 | `jy8o.jaxn` | func | `(i32) -> (i32)` |
| 385 | `jy8o.Akuk` | func | `(i32) -> (i32)` |
| 386 | `jy8o.JDlr` | func | `(i32) -> (i32)` |
| 387 | `jy8o.cDGQ` | func | `(i32 i32) -> ()` |
| 388 | `jy8o.jGuS` | func | `(i32 i32) -> (i32)` |
| 389 | `jy8o.VHtz` | func | `(i32 i32) -> (i32)` |
| 390 | `jy8o.kenb` | func | `(i32 i32) -> (i32)` |
| 391 | `jy8o.lRsZ` | func | `(i32 i32) -> (i32)` |
| 392 | `jy8o.woBv` | func | `(i32 i32) -> (i32)` |
| 393 | `jy8o.oYNy` | func | `(i32 i32) -> (i32)` |
| 394 | `jy8o.SOce` | func | `(f64) -> (i32)` |
| 395 | `jy8o.arQW` | func | `(i32 i32) -> (i32)` |
| 396 | `jy8o.dG8G` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `ZGVM` | func | 802 | `(i32 i32) -> (i32)` |
| `drHc` | func | 1891 | `(i32) -> ()` |
| `j17D` | func | 2800 | `(i32 i32) -> ()` |
| `j6oG` | func | 2383 | `(i32) -> (i32)` |
| `ZcUW` | func | 879 | `(i32 i32 i32 i32) -> (i32)` |
| `UXQU` | func | 3600 | `(i32) -> ()` |
| `tiXH` | func | 899 | `(i32 i32 i32) -> (i32)` |
| `Ypdy` | func | 2982 | `(i32 i32) -> ()` |
| `n35m` | func | 1053 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `nUSd` | func | 3182 | `(i32) -> (i32)` |
| `Mm8D` | func | 3370 | `(i32 i32 i32) -> (i32 i32)` |
| `vuKD` | func | 2453 | `(i32 i32) -> (i32)` |
| `PFUA` | func | 2625 | `(i32 i32) -> (i32)` |
| `Mo4F` | func | 3316 | `() -> ()` |
| `eGD7` | func | 849 | `(i32 i32) -> (i32)` |
| `Ty25` | func | 1405 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `aGz2` | global | 2 | `` |
| `tHGY` | func | 3382 | `(i32 i32) -> (i32 i32)` |
| `bKKv` | func | 3432 | `(i32 i32 i32 i32) -> ()` |
| `y3cD` | func | 3135 | `(i32) -> (i32)` |
| `EW3B` | func | 3392 | `(i32) -> (i32 i32)` |
| `BOjc` | func | 757 | `(i32 i32) -> (i32)` |
| `qHoF` | func | 1455 | `(i32 i32 i32) -> (i32)` |
| `lUuM` | func | 2826 | `(i32) -> (i32)` |
| `EjQq` | func | 1752 | `(i32 i32 i32) -> (i32)` |
| `PnaQ` | func | 2824 | `(i32) -> (i32)` |
| `KNoT` | func | 2786 | `(i32) -> (i32)` |
| `qaRn` | func | 1531 | `(i32 i32 i32) -> (i32)` |
| `T3bA` | func | 2890 | `(i32) -> ()` |
| `MX43` | func | 1824 | `(i32 f64 f64 f64) -> (i32)` |
| `QMaF` | func | 2910 | `(i32 i32) -> ()` |
| `K4Wy` | func | 2875 | `() -> (i32)` |
| `QL07` | func | 2711 | `(i32) -> (i32)` |
| `SIqX` | func | 2062 | `() -> (i32)` |
| `NmC2` | func | 2628 | `(i32 i32) -> (i32)` |
| `JsP9` | func | 3344 | `(i32 i32 i32 i32) -> (i32)` |
| `YsxD` | func | 884 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `jwZF` | func | 2627 | `(i32 i32) -> (i32)` |
| `pfXp` | func | 3501 | `(i32 i32 i32) -> ()` |
| `t6c1` | func | 2825 | `(i32) -> (i32)` |
| `hfx4` | func | 2788 | `(i32) -> (i32)` |
| `zFxF` | func | 3109 | `(i32) -> (i32)` |
| `bgQf` | func | 1974 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lCLB` | func | 3383 | `(i32 i32) -> (i32 i32)` |
| `iwgZ` | func | 3390 | `(i32) -> (i32 i32)` |
| `pDFD` | func | 3369 | `(i32 i32 i32) -> (i32 i32)` |
| `B1BP` | func | 2787 | `(i32) -> (i32)` |
| `bfYU` | func | 1700 | `(i32 i32 i32 i32) -> (i32)` |
| `wOef` | func | 1066 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `H4bk` | func | 3393 | `(i32) -> (i32 i32)` |
| `jXQw` | func | 2666 | `(i32 i32) -> (i32)` |
| `ItXD` | func | 2805 | `(i32) -> (i32)` |
| `wU0s` | func | 1456 | `(i32 i32 i32) -> ()` |
| `WN7S` | func | 2911 | `() -> (i32)` |
| `HSrA` | func | 2247 | `(i32 i32) -> ()` |
| `DBCB` | func | 2807 | `(i32) -> (i32)` |
| `hFEO` | func | 2069 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `va7E` | func | 1611 | `(i32 i32) -> (i32)` |
| `u62k` | func | 2732 | `(i32) -> (i32)` |
| `JxJw` | func | 1673 | `(i32 i32 i32 i32) -> ()` |
| `d9p5` | func | 3379 | `(i32 i32) -> (i32 i32)` |
| `TLyZ` | func | 2136 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `HHAZ` | func | 3370 | `(i32 i32 i32) -> (i32 i32)` |
| `EkKO` | func | 2143 | `(i32) -> ()` |
| `lQVk` | func | 2478 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rdIx` | func | 2652 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `fYUb` | func | 2415 | `(i32 i32) -> (i32)` |
| `xGZW` | func | 2603 | `(i32 i32 i32 i32) -> ()` |
| `jeSI` | func | 1820 | `(i32 i32) -> ()` |
| `ru2G` | func | 3585 | `(f64) -> (f64)` |
| `fs9o` | func | 1772 | `(i32 i32 i32 i32) -> (i32)` |
| `V2eG` | func | 2782 | `(i32) -> (i32)` |
| `AmhE` | func | 2336 | `(i32 i32) -> (i32)` |
| `YsCs` | func | 1033 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `zj8e` | func | 1582 | `(i32 f64 f64) -> (i32)` |
| `kVbT` | func | 2766 | `(i32 i32) -> ()` |
| `Twzz` | func | 2804 | `(i32) -> (i32)` |
| `YruY` | func | 2130 | `(i32 i32) -> (i32)` |
| `SNXo` | func | 2780 | `(i32) -> (f64)` |
| `CZ5o` | func | 1358 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IJe2` | func | 2404 | `(i32 f64) -> (i32)` |
| `sasN` | func | 2767 | `(i32) -> (i32)` |
| `fLz0` | func | 1933 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `VaaE` | func | 3409 | `() -> (i32 i32)` |
| `mX6D` | func | 1406 | `(i32 i32 i32 i32) -> (i32)` |
| `La9v` | func | 3562 | `(i32) -> (i32)` |
| `DVRl` | func | 1588 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rcJm` | func | 2817 | `(i32 i32) -> (i32)` |
| `txdu` | func | 2292 | `(i32 f64 f64 f64) -> (i32)` |
| `D4Xt` | func | 3558 | `() -> (f64)` |
| `KE0Y` | func | 3146 | `(i32) -> (i32)` |
| `Eaqi` | func | 2112 | `(i32 i32 f64 f64 f64) -> ()` |
| `sajL` | func | 2853 | `(i32 i32) -> ()` |
| `dfiM` | func | 840 | `(i32) -> (i32)` |
| `qdnA` | func | 1862 | `(i32 i32 i32 i32) -> (i32)` |
| `jnaF` | func | 1473 | `(i32) -> (i32)` |
| `hDf5` | func | 1493 | `(i32 i32) -> (i32)` |
| `Jf54` | func | 2781 | `(i32) -> (i32)` |
| `KMnC` | func | 1807 | `(i32 i32) -> (i32)` |
| `aCeI` | func | 2207 | `(i32 i32 i32 i32) -> ()` |
| `ejqu` | func | 3157 | `(i32) -> ()` |
| `r89N` | func | 2052 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `P0nr` | func | 3590 | `() -> (i32)` |
| `FEHI` | func | 3511 | `(i32) -> ()` |
| `WDEi` | func | 3118 | `(i32) -> (i32)` |
| `U462` | func | 723 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vrp7` | func | 1996 | `(i32 i32) -> (i32)` |
| `wfYS` | func | 1694 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uPSp` | func | 2275 | `(i32 f64) -> (i32)` |
| `xp5Y` | func | 2626 | `(i32 i32) -> (i32)` |
| `h7Mt` | func | 2311 | `(i32 i32) -> ()` |
| `sn6V` | func | 994 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Ykq9` | func | 3589 | `() -> (i32)` |
| `eR69` | global | 1 | `` |
| `zx7Q` | func | 693 | `(i32 i32 i32) -> (i32)` |
| `MVTq` | func | 2785 | `(i32) -> (i32)` |
| `ufY4` | func | 2206 | `(i32) -> (i32)` |
| `rXGf` | func | 549 | `(i32 f64 i32) -> (i32)` |
| `IkDp` | func | 1707 | `(i32 i32) -> (i32)` |
| `VSAb` | func | 3350 | `(i32 i32) -> ()` |
| `ju3Q` | func | 3381 | `(i32 i32) -> (i32 i32)` |
| `vMcg` | func | 2087 | `(i32 i32 i32 i32) -> (i32)` |
| `WZ2k` | func | 2815 | `(i32) -> (i32)` |
| `C4Qz` | func | 816 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ucwE` | func | 3513 | `() -> ()` |
| `qDkK` | func | 3391 | `(i32) -> (i32 i32)` |
| `whe8` | func | 1581 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `qJUe` | func | 1034 | `(i32 i32) -> (i32)` |
| `nNlL` | func | 1650 | `() -> (i32)` |
| `pt0x` | func | 1982 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uHHA` | func | 1738 | `(i32 i32) -> (i32)` |
| `SuGX` | func | 1739 | `(i32 i32) -> (i32)` |
| `Ww37` | func | 1481 | `(i32) -> (i32)` |
| `co6k` | func | 2783 | `(i32) -> (i32)` |
| `fK3a` | func | 2816 | `(i32 i32) -> (i32)` |
| `xq5v` | func | 3394 | `(i32) -> (i32 i32)` |
| `ScAn` | func | 2682 | `(i32 i32 i32 i32) -> (i32)` |
| `N3WX` | func | 3441 | `(i32 i32 i32) -> (i32)` |
| `FylI` | func | 2801 | `(i32) -> ()` |
| `ojl2` | func | 2188 | `(i32) -> (i32)` |
| `aFYT` | func | 3377 | `(i32 i32) -> (i32 i32)` |
| `pUst` | func | 1292 | `(i32 i32) -> (i32)` |
| `xpri` | func | 2997 | `(i32 i32) -> ()` |
| `R7qD` | func | 1654 | `(i32) -> (i32)` |
| `HjdI` | func | 1518 | `(i32 i32) -> (i32)` |
| `ya2F` | func | 3378 | `(i32 i32) -> (i32 i32)` |
| `B1eh` | func | 1721 | `(i32 i32) -> (i32)` |
| `pKMF` | func | 1293 | `(i32 i32) -> ()` |
| `CuKc` | func | 3563 | `(i32) -> ()` |
| `ESdO` | func | 3370 | `(i32 i32 i32) -> (i32 i32)` |
| `otcI` | func | 1741 | `(i32 f64) -> (f64)` |
| `s4h9` | func | 3370 | `(i32 i32 i32) -> (i32 i32)` |
| `eNDo` | func | 1642 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `HZJ1` | func | 3443 | `(i32 i32 i32) -> ()` |
| `TorS` | func | 2537 | `(i32 i32) -> ()` |
| `JyWA` | func | 3470 | `() -> (i32)` |
| `MvwO` | func | 1412 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `mVGn` | func | 1516 | `(i32) -> ()` |
| `UWmT` | func | 3395 | `(i32) -> (i32 i32)` |
| `AkBw` | func | 3407 | `() -> (i32 i32)` |
| `jAlG` | func | 2806 | `(i32 i32) -> ()` |
| `GarR` | func | 2874 | `(i32) -> ()` |
| `HPgL` | func | 2119 | `(i32 i32) -> ()` |
| `KU4Y` | func | 2568 | `(i32 i32) -> ()` |
| `NXfc` | func | 3408 | `() -> (i32 i32)` |
| `nHKm` | func | 3380 | `(i32 i32) -> (i32 i32)` |
| `zZLF` | func | 2784 | `(i32) -> (i32)` |
| `rtOb` | func | 2789 | `(i32) -> (i32)` |
| `xIep` | func | 2538 | `(i32 f64) -> (i32)` |
| `E5w8` | func | 3337 | `(i32 i32) -> (i32)` |
| `a1BE` | func | 1436 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 867 · max 867
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2305464, `i32` = i32.const 2306084

## Functions

- 3,206 bodies · 4,470,700 code bytes · avg 1.4 KB
- instruction scan: 3,206 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 115 |
| <= 128 bytes | 294 |
| <= 256 bytes | 419 |
| <= 512 bytes | 734 |
| <= 1024 bytes | 646 |
| <= 2048 bytes | 452 |
| <= 4096 bytes | 194 |
| <= 8192 bytes | 102 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 195,503 | 88,803 | local.get×26172, i32.const×9881, i32.load×5643, local.set×4871, local.tee×4576 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 152 | 108,586 | 52,402 | local.get×14796, i32.const×6193, i32.add×3117, local.set×2979, i32.load×2902 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 177 | 91,588 | 40,817 | local.get×12392, i32.const×5135, local.set×2249, i32.load×1975, i32.add×1921 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32 i32) -> ()` | 66 | 33,906 | 15,086 | local.get×4340, i32.const×2064, i32.load×944, i32.add×684, local.tee×671 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 41,623 | 19,707 | local.get×5136, i32.const×2290, local.tee×1175, i32.add×1056, local.set×993 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 24,520 | 11,581 | local.get×3372, i32.const×1412, local.set×676, i32.load×513, br_if×510 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,348 | 8,426 | local.get×3131, i32.const×985, i64.store×902, i32.store×668, i64.const×539 |
| 21 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 22 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 51 | `(i32 i32 i32 i32 i32) -> ()` | 78 | 29,915 | 14,021 | local.get×4016, i32.const×2032, i32.add×814, local.set×776, end×612 |
| 57 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,404 | 10,851 | local.get×3289, i32.const×1101, local.set×619, i32.load×543, br_if×489 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 213 | `(i32 i32) -> ()` | 10 | 32,795 | 15,826 | local.get×5599, i32.load×1534, i32.const×1199, end×998, i32.add×898 |
| 236 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 782 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1066 | `(i32 i32) -> (i32)` | 45 | 21,478 | 8,417 | local.get×2618, i32.const×1005, i64.store×545, i32.load×424, local.set×396 |
| 1733 | `(i32 i32) -> (i32)` | 180 | 53,817 | 19,475 | local.get×6486, i32.const×2535, i64.store×1908, i64.const×1063, i64.load×1060 |
| 2162 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2851 | `(i32 i32) -> ()` | 401 | 143,258 | 64,493 | local.get×18498, i32.const×8066, local.set×3848, i32.load×3148, end×2806 |
| 3150 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3170 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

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
| `local.get` | 598,838 |
| `i32.const` | 251,711 |
| `local.tee` | 109,330 |
| `local.set` | 105,479 |
| `i32.load` | 102,242 |
| `i32.add` | 95,974 |
| `end` | 87,430 |
| `br_if` | 70,243 |
| `i32.store` | 51,552 |
| `block` | 40,922 |
| `i64.store` | 36,770 |
| `i64.const` | 34,851 |
| `if` | 33,626 |
| `call` | 33,567 |
| `i64.load` | 27,258 |
| `i32.sub` | 26,673 |
| `br` | 25,675 |
| `i32.eqz` | 21,144 |
| `select` | 18,606 |
| `i32.and` | 18,189 |
| `i32.shl` | 17,631 |
| `i32.load8_u` | 17,505 |
| `i32.ne` | 17,375 |
| `i32.eq` | 15,337 |
| `i32.store8` | 14,728 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,206/3,206 (degraded: 0)
