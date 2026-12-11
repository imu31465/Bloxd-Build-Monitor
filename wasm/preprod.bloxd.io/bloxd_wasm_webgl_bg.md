# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `bvbs3a.145410a6` · analyzed 2026-12-12T01:22:35+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.358142778e7f14cbe2cc.wasm
> 6,375,528 bytes (6.1 MB) · sha256 `11a6b556e93ae57e…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,353,440 → 6,375,528 bytes (+22,088)
- defined functions 3,169 → 3,176
- code bytes 4,379,899 → 4,401,190
- data bytes 1,908,763 → 1,909,578
- name-section module id `efa74cffeace2506.11562` → `9d5cf78dd7f9a86e.11571`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,176 / 304 |
| Exports / imports | 172 / 305 |
| Code bytes (function bodies) | 4,401,190 (4.2 MB) |
| Total local variables | 33,817 |
| Instructions (scanable bodies) | 2,062,737 |
| Data segments / bytes | 5,867 / 1,909,578 |
| Element segments / entries | 1 / 794 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `9d5cf78dd7f9a86e.11571` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,626 | 189 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,239 | 3176 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,595 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,407,035 | 3176 |
| 11 | data | 1,956,886 | 5867 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ji6b.RdVl` | memory | `[128..14648]` |
| 0 | `ji6b.kNbq` | func | `(i32) -> (f64)` |
| 1 | `ji6b.LSHL` | func | `(i32) -> (i32)` |
| 2 | `ji6b.Aen2` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `ji6b.CbPE` | func | `(i32) -> (i32)` |
| 4 | `ji6b.Yxj2` | func | `(i32) -> ()` |
| 5 | `ji6b.giss` | func | `(i32 i32) -> ()` |
| 6 | `ji6b.eM5E` | func | `(i32 i32) -> ()` |
| 7 | `ji6b.WbCM` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `ji6b.C0S5` | func | `(i32 i32) -> (i32)` |
| 9 | `ji6b.O7xo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `ji6b.BCIa` | func | `(i32 i32) -> (i32)` |
| 11 | `ji6b.Yh1p` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `ji6b.lNf0` | func | `(i32) -> (i32)` |
| 13 | `ji6b.fK0C` | func | `(i32 i32) -> (i32)` |
| 14 | `ji6b.zVG8` | func | `(i32 i32) -> (i32)` |
| 15 | `ji6b.vzav` | func | `(i32 i32) -> ()` |
| 16 | `ji6b.yzWi` | func | `(i32) -> (i32)` |
| 17 | `ji6b.u8hu` | func | `(i32) -> (i32)` |
| 18 | `ji6b.Zstp` | func | `(i32) -> (i32)` |
| 19 | `ji6b.H7Vx` | func | `(i32) -> ()` |
| 20 | `ji6b.obNb` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `ji6b.yFZi` | func | `(i32) -> ()` |
| 22 | `ji6b.GPjM` | func | `(i32 i32) -> ()` |
| 23 | `ji6b.KPi3` | func | `(i32 i32) -> ()` |
| 24 | `ji6b.iBYS` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `ji6b.T2xY` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `ji6b.KbQK` | func | `(i32 i32) -> (i32)` |
| 27 | `ji6b.WyMw` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `ji6b.dshB` | func | `(i32) -> (i32)` |
| 29 | `ji6b.LDDY` | func | `(i32 i32) -> ()` |
| 30 | `ji6b.VMJt` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `ji6b.rfSq` | func | `(i32) -> (i32)` |
| 32 | `ji6b.eN06` | func | `(i32) -> (i32)` |
| 33 | `ji6b.DE3z` | func | `(i32) -> (i32)` |
| 34 | `ji6b.Uf5j` | func | `(i32 i32) -> (i32)` |
| 35 | `ji6b.Vflh` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `ji6b.jKZt` | func | `(i32) -> (i32)` |
| 37 | `ji6b.HR7E` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `ji6b.jgrB` | func | `(i32) -> (i32)` |
| 39 | `ji6b.XVCs` | func | `(i32 i32) -> ()` |
| 40 | `ji6b.VOt6` | func | `(i32 i32) -> (i32)` |
| 41 | `ji6b.lmM2` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `ji6b.xy4z` | func | `(i32) -> (i32)` |
| 43 | `ji6b.GAFw` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `ji6b.slyU` | func | `() -> (f64)` |
| 45 | `ji6b.LeFD` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `ji6b.cLdO` | func | `() -> (i32)` |
| 47 | `ji6b.LDXn` | func | `(i32) -> ()` |
| 48 | `ji6b.jpqd` | func | `(i32 i32 i32) -> ()` |
| 49 | `ji6b.JB07` | func | `(i32 i32 i32 i32) -> ()` |
| 50 | `ji6b.sscr` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `ji6b.XJPr` | func | `(i32 i32) -> ()` |
| 52 | `ji6b.iRWV` | func | `(i32 i32) -> ()` |
| 53 | `ji6b.PIM8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `ji6b.Z43k` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `ji6b.vSZ1` | func | `(i32 f32 f32) -> ()` |
| 56 | `ji6b.OUEN` | func | `(i32 f32 f32) -> ()` |
| 57 | `ji6b.aJqR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `ji6b.wKUf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `ji6b.R7pH` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `ji6b.dOEp` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `ji6b.WQU1` | func | `(i32 i32 i32) -> ()` |
| 62 | `ji6b.wwIp` | func | `(i32 i32 i32) -> ()` |
| 63 | `ji6b.dJmR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `ji6b.pDmy` | func | `(i32 i32 i32) -> ()` |
| 65 | `ji6b.JSAc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `ji6b.kZEU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `ji6b.ZSft` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `ji6b.V6sY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `ji6b.dsEE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `ji6b.Xwqj` | func | `(i32) -> (i32)` |
| 71 | `ji6b.TVAn` | func | `(i32) -> ()` |
| 72 | `ji6b.npXP` | func | `(i32) -> ()` |
| 73 | `ji6b.w3FE` | func | `(i32) -> ()` |
| 74 | `ji6b.DXPF` | func | `(i32) -> (i32)` |
| 75 | `ji6b.Akgu` | func | `(i32 i32) -> (i32)` |
| 76 | `ji6b.vuWC` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `ji6b.ovhj` | func | `(i32 i32 i32) -> ()` |
| 78 | `ji6b.qrgX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `ji6b.zBdY` | func | `() -> (f64)` |
| 80 | `ji6b.FJla` | func | `() -> (f64)` |
| 81 | `ji6b.Jgi6` | func | `(i32 i32) -> ()` |
| 82 | `ji6b.KeGd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `ji6b.bQFQ` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `ji6b.UMuq` | func | `(i32 i32 i32) -> ()` |
| 85 | `ji6b.GFvt` | func | `(i32 i32 i32) -> ()` |
| 86 | `ji6b.liKC` | func | `(i32 i32) -> ()` |
| 87 | `ji6b.N2gh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `ji6b.wjtW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `ji6b.OenE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `ji6b.ULX0` | func | `(i32 i32) -> ()` |
| 91 | `ji6b.v3jw` | func | `(i32 i32) -> ()` |
| 92 | `ji6b.x2va` | func | `(i32) -> (i32)` |
| 93 | `ji6b.oytT` | func | `(i32 i32 i32) -> ()` |
| 94 | `ji6b.aEdP` | func | `(i32 i32 i32) -> ()` |
| 95 | `ji6b.G6H8` | func | `(i32) -> (i32)` |
| 96 | `ji6b.IrcS` | func | `(i32) -> (i32)` |
| 97 | `ji6b.uhmW` | func | `(i32 i32) -> ()` |
| 98 | `ji6b.R9mT` | func | `(i32 i32) -> ()` |
| 99 | `ji6b.hGZj` | func | `(i32 i32) -> ()` |
| 100 | `ji6b.XjsG` | func | `(i32 i32) -> ()` |
| 101 | `ji6b.psgc` | func | `(i32 i32 i32) -> ()` |
| 102 | `ji6b.mTUZ` | func | `(i32 i32 i32) -> ()` |
| 103 | `ji6b.oHlY` | func | `(i32 i32 f32) -> ()` |
| 104 | `ji6b.m4nW` | func | `(i32 i32 f32) -> ()` |
| 105 | `ji6b.IdN2` | func | `(i32 i32 i32) -> ()` |
| 106 | `ji6b.S21H` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `ji6b.m7ep` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `ji6b.mEQu` | func | `(i32 i32) -> ()` |
| 109 | `ji6b.Mzlq` | func | `(i32 i32) -> ()` |
| 110 | `ji6b.aC9u` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `ji6b.WKP7` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `ji6b.SNzE` | func | `(i32 i32 i32) -> ()` |
| 113 | `ji6b.Zftk` | func | `(i32 i32 i32) -> ()` |
| 114 | `ji6b.rDYb` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `ji6b.tsPU` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `ji6b.ssR6` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `ji6b.C79z` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `ji6b.Daht` | func | `(i32 i32) -> ()` |
| 119 | `ji6b.SLgm` | func | `(i32 i32) -> ()` |
| 120 | `ji6b.wSTs` | func | `(i32 i32) -> (i32)` |
| 121 | `ji6b.Fxfv` | func | `(i32 i32) -> (i32)` |
| 122 | `ji6b.GsmA` | func | `(i32) -> (i32)` |
| 123 | `ji6b.EMjZ` | func | `(i32) -> (i32)` |
| 124 | `ji6b.DAVt` | func | `(i32 i32) -> ()` |
| 125 | `ji6b.LalB` | func | `(i32 i32) -> ()` |
| 126 | `ji6b.ewLC` | func | `(i32) -> (i32)` |
| 127 | `ji6b.z0nj` | func | `(i32) -> (i32)` |
| 128 | `ji6b.dbnl` | func | `(i32) -> (i32)` |
| 129 | `ji6b.x5G8` | func | `(i32 i32) -> ()` |
| 130 | `ji6b.Aw6T` | func | `(i32 i32) -> ()` |
| 131 | `ji6b.fByM` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `ji6b.zIfR` | func | `(i32 i32 i32) -> ()` |
| 133 | `ji6b.vbAl` | func | `(i32 i32 i32) -> ()` |
| 134 | `ji6b.CZ2L` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `ji6b.yzu8` | func | `(i32 i32) -> ()` |
| 136 | `ji6b.hlpX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `ji6b.WjCz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `ji6b.zkvH` | func | `(i32) -> ()` |
| 139 | `ji6b.W9Ww` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `ji6b.P9e5` | func | `(i32 i32 i32) -> ()` |
| 141 | `ji6b.MHoN` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `ji6b.NNQv` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `ji6b.sYlj` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `ji6b.bsJO` | func | `(i32 i32) -> ()` |
| 145 | `ji6b.ESmr` | func | `(i32) -> (i32)` |
| 146 | `ji6b.Y2s7` | func | `(i32 i32) -> ()` |
| 147 | `ji6b.GefM` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `ji6b.EihP` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `ji6b.Ko10` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `ji6b.JkoD` | func | `(i32 i32) -> ()` |
| 151 | `ji6b.UjpD` | func | `(i32 i32) -> ()` |
| 152 | `ji6b.uSBs` | func | `(i32 i32) -> ()` |
| 153 | `ji6b.SHGA` | func | `(i32 i32) -> ()` |
| 154 | `ji6b.qyZz` | func | `(i32) -> (i32)` |
| 155 | `ji6b.moFG` | func | `(i32) -> (i32)` |
| 156 | `ji6b.fEZn` | func | `(i32) -> (i32)` |
| 157 | `ji6b.fhFV` | func | `(i32) -> (i32)` |
| 158 | `ji6b.h8HH` | func | `(i32) -> (i32)` |
| 159 | `ji6b.PEoJ` | func | `(i32) -> (i32)` |
| 160 | `ji6b.vbx6` | func | `() -> (i32)` |
| 161 | `ji6b.vp7F` | func | `() -> (i32)` |
| 162 | `ji6b.ctqa` | func | `() -> (i32)` |
| 163 | `ji6b.HCgw` | func | `() -> (i32)` |
| 164 | `ji6b.nAye` | func | `(i32 i32) -> (i32)` |
| 165 | `ji6b.uCi6` | func | `(i32) -> ()` |
| 166 | `ji6b.apq9` | func | `(i32 i32) -> (i32)` |
| 167 | `ji6b.hz0l` | func | `(i32) -> (i32)` |
| 168 | `ji6b.V2oG` | func | `(i32) -> (i32)` |
| 169 | `ji6b.JwYI` | func | `(i32 i32) -> ()` |
| 170 | `ji6b.d27z` | func | `(i32) -> (i32)` |
| 171 | `ji6b.AwgG` | func | `(i32 i32) -> ()` |
| 172 | `ji6b.p5y9` | func | `(i32) -> (i32)` |
| 173 | `ji6b.D4o9` | func | `(i32) -> (i32)` |
| 174 | `ji6b.qjk8` | func | `(i32) -> ()` |
| 175 | `ji6b.QeMu` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `ji6b.AAC0` | func | `(i32) -> (i32)` |
| 177 | `ji6b.gS1q` | func | `(i32) -> (i32)` |
| 178 | `ji6b.ffJA` | func | `(i32 i32) -> (i32)` |
| 179 | `ji6b.idEM` | func | `(i32) -> ()` |
| 180 | `ji6b.xEU7` | func | `(i32) -> (i32)` |
| 181 | `ji6b.LECu` | func | `(i32 i32) -> (i32)` |
| 182 | `ji6b.Skse` | func | `() -> (i32)` |
| 183 | `ji6b.BEFQ` | func | `(i32 i32) -> (i32)` |
| 184 | `ji6b.yLWH` | func | `(i32 i32) -> ()` |
| 185 | `ji6b.Ne7l` | func | `(i32 i32) -> ()` |
| 186 | `ji6b.mJLO` | func | `(i32 i32) -> ()` |
| 187 | `ji6b.S9RR` | func | `(i32 i32) -> ()` |
| 188 | `ji6b.v7DW` | func | `(i32 i32 i32) -> ()` |
| 189 | `ji6b.JIER` | func | `(i32 i32 i32) -> ()` |
| 190 | `ji6b.HjE4` | func | `(i32 i32) -> ()` |
| 191 | `ji6b.Ev4T` | func | `(i32 i32) -> ()` |
| 192 | `ji6b.JdtZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `ji6b.F9Qf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `ji6b.bEX6` | func | `(i32 i32) -> ()` |
| 195 | `ji6b.rzA2` | func | `(i32 i32) -> ()` |
| 196 | `ji6b.hNb5` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `ji6b.Cc2j` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `ji6b.hPaA` | func | `(i32 f32) -> ()` |
| 199 | `ji6b.fARC` | func | `(i32 f32) -> ()` |
| 200 | `ji6b.qWyX` | func | `(i32 i32) -> ()` |
| 201 | `ji6b.lJXC` | func | `(i32 i32) -> ()` |
| 202 | `ji6b.meT7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `ji6b.Uatp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `ji6b.H5Wm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `ji6b.O91z` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `ji6b.d2ee` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `ji6b.YdZD` | func | `(i32) -> (i32)` |
| 208 | `ji6b.O6pw` | func | `(i32) -> (i32)` |
| 209 | `ji6b.jWqT` | func | `(i32 i32 i32) -> ()` |
| 210 | `ji6b.i2l0` | func | `(i32 i32 i32) -> ()` |
| 211 | `ji6b.ti23` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `ji6b.eGX1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `ji6b.buQu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `ji6b.PjT8` | func | `(i32) -> (i32)` |
| 215 | `ji6b.wtXd` | func | `(i32) -> (i32)` |
| 216 | `ji6b.lZR1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `ji6b.VcJB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `ji6b.tTGH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `ji6b.pcCP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `ji6b.oz9F` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `ji6b.btJe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `ji6b.RCNQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `ji6b.OocT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `ji6b.HnR3` | func | `(i32 i32 i32) -> ()` |
| 225 | `ji6b.rZyf` | func | `(i32 i32 i32) -> ()` |
| 226 | `ji6b.Lo0A` | func | `(i32 i32) -> ()` |
| 227 | `ji6b.ay7v` | func | `(i32 i32) -> ()` |
| 228 | `ji6b.feMN` | func | `(i32 i32) -> ()` |
| 229 | `ji6b.aYPx` | func | `(i32 i32) -> ()` |
| 230 | `ji6b.TFbh` | func | `(i32 i32) -> ()` |
| 231 | `ji6b.WZ8V` | func | `(i32 i32) -> ()` |
| 232 | `ji6b.dc0N` | func | `(i32 f32 f32) -> ()` |
| 233 | `ji6b.udum` | func | `(i32 f32 f32) -> ()` |
| 234 | `ji6b.cbwB` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `ji6b.Reh9` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `ji6b.dFsL` | func | `(i32 i32 i32) -> ()` |
| 237 | `ji6b.XEH1` | func | `(i32 i32) -> ()` |
| 238 | `ji6b.j6GV` | func | `(i32 i32) -> ()` |
| 239 | `ji6b.C2Kc` | func | `(i32 i32 i32) -> ()` |
| 240 | `ji6b.cEIs` | func | `(i32 i32 i32) -> ()` |
| 241 | `ji6b.ObF4` | func | `(i32 i32 i32) -> ()` |
| 242 | `ji6b.VDiO` | func | `(i32 i32 i32) -> ()` |
| 243 | `ji6b.EmMi` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `ji6b.CBwn` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `ji6b.pKrd` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `ji6b.pzyf` | func | `(i32 i32 i32) -> ()` |
| 247 | `ji6b.u6ZR` | func | `(i32 i32 i32) -> ()` |
| 248 | `ji6b.LUQQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `ji6b.d525` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `ji6b.qXkT` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `ji6b.YsK8` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `ji6b.wRLS` | func | `(i32) -> (i32)` |
| 253 | `ji6b.hz3b` | func | `(i32) -> (i32)` |
| 254 | `ji6b.wM6R` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `ji6b.felR` | func | `(i32 i32) -> ()` |
| 256 | `ji6b.rGq1` | func | `(i32 i32) -> ()` |
| 257 | `ji6b.KsDm` | func | `(i32 i32) -> (i32)` |
| 258 | `ji6b.xjDR` | func | `(i32 i32) -> (i32)` |
| 259 | `ji6b.nW2z` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `ji6b.D2u3` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `ji6b.vizq` | func | `(i32 i32) -> ()` |
| 262 | `ji6b.aRvh` | func | `(i32 i32) -> ()` |
| 263 | `ji6b.gz34` | func | `(i32) -> (i32)` |
| 264 | `ji6b.AqUQ` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `ji6b.aAO4` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `ji6b.GASj` | func | `(i32) -> ()` |
| 267 | `ji6b.sNzW` | func | `(i32 i32) -> ()` |
| 268 | `ji6b.xzYq` | func | `(i32 i32) -> ()` |
| 269 | `ji6b.i8yN` | func | `(i32 i32) -> ()` |
| 270 | `ji6b.oJAe` | func | `(i32 i32) -> ()` |
| 271 | `ji6b.rtLn` | func | `(i32 i32) -> ()` |
| 272 | `ji6b.ckVS` | func | `(i32 i32) -> ()` |
| 273 | `ji6b.ZVOF` | func | `(i32 i32) -> ()` |
| 274 | `ji6b.v3mV` | func | `(i32 i32) -> ()` |
| 275 | `ji6b.MD1q` | func | `(i32) -> (i32)` |
| 276 | `ji6b.zkaE` | func | `(i32) -> (i32)` |
| 277 | `ji6b.hVxY` | func | `(i32) -> (i32)` |
| 278 | `ji6b.IpsV` | func | `(i32) -> (i32)` |
| 279 | `ji6b.yY9o` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `ji6b.v5QF` | func | `(i32) -> ()` |
| 281 | `ji6b.Vm0h` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `ji6b.KcxF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `ji6b.C6zu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `ji6b.tMVE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `ji6b.AGDs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `ji6b.lAF6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `ji6b.ddPL` | func | `(i32) -> (i32)` |
| 288 | `ji6b.M7Q2` | func | `(i32) -> (i32)` |
| 289 | `ji6b.MIpp` | func | `(i32 i32) -> ()` |
| 290 | `ji6b.jOGV` | func | `(i32) -> ()` |
| 291 | `ji6b.z8yp` | func | `(i32 i32) -> ()` |
| 292 | `ji6b.TBGL` | func | `(i32) -> (i32)` |
| 293 | `ji6b.ym9I` | func | `(i32 i32) -> (i32)` |
| 294 | `ji6b.TE5R` | func | `(i32 i32) -> (i32)` |
| 295 | `ji6b.dkkJ` | func | `(i32 i32) -> (i32)` |
| 296 | `ji6b.K2sN` | func | `(f64) -> (i32)` |
| 297 | `ji6b.QCJj` | func | `(i32 i32) -> (i32)` |
| 298 | `ji6b.w1LW` | func | `(i32 i32) -> (i32)` |
| 299 | `ji6b.ZVyT` | func | `(i32 i32) -> (i32)` |
| 300 | `ji6b.hvlI` | func | `(i32 i32) -> (i32)` |
| 301 | `ji6b.LNEX` | func | `(i32 i32) -> (i32)` |
| 302 | `ji6b.BuvV` | func | `(i32 i32) -> (i32)` |
| 303 | `ji6b.jREh` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `tCpg` | func | 2802 | `(i32) -> ()` |
| `PAlQ` | func | 3260 | `(i32 i32 i32) -> (i32 i32)` |
| `yaOu` | func | 1774 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ndjl` | func | 2049 | `(i32) -> ()` |
| `Y3Db` | func | 1191 | `(i32 i32) -> (i32)` |
| `s1LV` | func | 1720 | `(i32 f64 f64 f64) -> (i32)` |
| `C7GJ` | func | 2784 | `() -> (i32)` |
| `qPhY` | func | 1762 | `(i32 i32 i32 i32) -> (i32)` |
| `xIam` | global | 1 | `` |
| `TT6E` | func | 3330 | `(i32 i32) -> ()` |
| `vHcw` | func | 3401 | `(i32) -> ()` |
| `iNUq` | func | 1560 | `(i32) -> (i32)` |
| `QrjN` | func | 3056 | `(i32) -> ()` |
| `YrS6` | func | 1649 | `(i32 i32 i32) -> (i32)` |
| `MV10` | func | 1583 | `(i32 i32 i32 i32) -> ()` |
| `now6` | func | 2187 | `(i32 f64) -> (i32)` |
| `WlCY` | func | 947 | `(i32 i32) -> (i32)` |
| `K9kj` | func | 708 | `(i32 i32) -> (i32)` |
| `RnEw` | func | 2701 | `(i32) -> (i32)` |
| `BxoS` | func | 946 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hXID` | func | 3261 | `(i32 i32 i32) -> (i32 i32)` |
| `nasK` | func | 3208 | `() -> ()` |
| `JyAi` | func | 2033 | `(i32 i32) -> (i32)` |
| `P9wj` | func | 2625 | `(i32) -> (i32)` |
| `pD8H` | func | 2714 | `(i32 i32) -> ()` |
| `ZaAn` | func | 3280 | `(i32) -> (i32 i32)` |
| `QrkM` | func | 2695 | `(i32) -> (i32)` |
| `xlnJ` | func | 1880 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CilB` | func | 2694 | `(i32) -> (i32)` |
| `iknE` | func | 1637 | `(i32 i32) -> (i32)` |
| `sy0v` | func | 3444 | `(i32) -> (i32)` |
| `VOzR` | func | 2708 | `(i32 i32) -> ()` |
| `I18k` | func | 2698 | `(i32) -> (i32)` |
| `HS4R` | func | 3392 | `(i32) -> ()` |
| `Ckwn` | func | 2725 | `(i32 i32) -> (i32)` |
| `mm6j` | func | 2041 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `tzNI` | func | 3281 | `(i32) -> (i32 i32)` |
| `J6jS` | func | 1192 | `(i32 i32) -> ()` |
| `gVF8` | func | 2769 | `(i32 i32) -> ()` |
| `pvrQ` | func | 1704 | `(i32 i32) -> (i32)` |
| `iWJ0` | func | 743 | `(i32) -> (i32)` |
| `qA8s` | func | 1794 | `(i32) -> ()` |
| `Z6QM` | func | 1639 | `(i32 f64) -> (f64)` |
| `B1FP` | func | 1516 | `(i32 i32) -> (i32)` |
| `gu42` | func | 2823 | `() -> (i32)` |
| `GNYT` | func | 1356 | `(i32 i32 i32) -> (i32)` |
| `F9Vn` | func | 3266 | `(i32 i32) -> (i32 i32)` |
| `sOo7` | func | 754 | `(i32 i32) -> (i32)` |
| `P7hu` | func | 1488 | `(i32 f64 f64) -> (i32)` |
| `EJ26` | func | 2713 | `(i32) -> (i32)` |
| `La4Z` | func | 1302 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `S17J` | func | 456 | `(i32 f64 i32) -> (i32)` |
| `OL1M` | func | 1610 | `(i32 i32) -> (i32)` |
| `iLuF` | func | 1420 | `(i32 i32) -> (i32)` |
| `zteU` | func | 2161 | `(i32 i32) -> ()` |
| `CImz` | func | 3272 | `(i32 i32) -> (i32 i32)` |
| `T3wz` | func | 3282 | `(i32) -> (i32 i32)` |
| `B7Yt` | func | 665 | `(i32 i32) -> (i32)` |
| `x3bx` | func | 2120 | `(i32 i32 i32 i32) -> ()` |
| `c8EV` | func | 2692 | `(i32) -> (f64)` |
| `IwNO` | func | 3241 | `(i32 i32) -> ()` |
| `I8ji` | func | 2460 | `(i32 f64) -> (i32)` |
| `ERvk` | func | 3267 | `(i32 i32) -> (i32 i32)` |
| `Vy45` | func | 1383 | `(i32) -> (i32)` |
| `I3YO` | global | 2 | `` |
| `od7N` | func | 3295 | `() -> (i32 i32)` |
| `cy5t` | func | 1303 | `(i32 i32 i32 i32) -> (i32)` |
| `q3SY` | func | 903 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `IfMn` | func | 3034 | `(i32) -> (i32)` |
| `cG7x` | func | 2100 | `(i32) -> (i32)` |
| `wyEb` | func | 1692 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Me34` | func | 2459 | `(i32 i32) -> ()` |
| `fWcr` | func | 1972 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `LsNT` | func | 2547 | `(i32 i32) -> (i32)` |
| `f433` | func | 3021 | `(i32) -> (i32)` |
| `TDPO` | func | 2676 | `(i32 i32) -> ()` |
| `EJiU` | func | 3469 | `() -> (i32)` |
| `TMFd` | func | 3357 | `() -> (i32)` |
| `NIxJ` | func | 2333 | `(i32 f64) -> (i32)` |
| `NeZK` | func | 2693 | `(i32) -> (i32)` |
| `YFdz` | func | 2699 | `(i32) -> (i32)` |
| `Q0Ni` | func | 1487 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `JQma` | func | 2906 | `(i32 i32 i32) -> (i32)` |
| `InNc` | func | 2466 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `xO11` | func | 2783 | `(i32) -> ()` |
| `VLZn` | func | 2735 | `(i32) -> (i32)` |
| `AZZS` | func | 2520 | `(i32 i32 i32 i32) -> ()` |
| `U3yN` | func | 3321 | `(i32 i32 i32 i32) -> ()` |
| `lJwK` | func | 2724 | `(i32) -> (i32)` |
| `ldz4` | func | 3234 | `(i32 i32 i32 i32) -> (i32)` |
| `pXAr` | func | 3393 | `() -> ()` |
| `wJgM` | func | 2491 | `(i32 i32) -> ()` |
| `X92t` | func | 1417 | `(i32) -> ()` |
| `oEWH` | func | 990 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DtLe` | func | 3329 | `(i32 i32 i32) -> ()` |
| `DiAP` | func | 1886 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tpif` | func | 3283 | `(i32) -> (i32 i32)` |
| `MbXo` | func | 3296 | `() -> (i32 i32)` |
| `Md3X` | func | 782 | `(i32 i32 i32 i32) -> (i32)` |
| `hLQO` | func | 1511 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `siIJ` | func | 1397 | `(i32 i32) -> (i32)` |
| `eCcf` | func | 2346 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `JaB1` | func | 3385 | `(i32 i32 i32) -> ()` |
| `qTb0` | func | 2399 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `t5gv` | func | 3270 | `(i32 i32) -> (i32 i32)` |
| `x37d` | func | 1435 | `(i32 i32 i32) -> (i32)` |
| `dt59` | func | 3269 | `(i32 i32) -> (i32 i32)` |
| `vr0m` | func | 2013 | `(i32 i32 f64 f64 f64) -> ()` |
| `TnR2` | func | 2700 | `(i32) -> (i32)` |
| `tDca` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `msMK` | func | 2733 | `(i32) -> (i32)` |
| `nJVT` | func | 1375 | `(i32) -> (i32)` |
| `QV2B` | func | 719 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eEtT` | func | 3268 | `(i32 i32) -> (i32 i32)` |
| `mjNh` | func | 1552 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `sCJp` | func | 3283 | `(i32) -> (i32 i32)` |
| `RgjB` | func | 2548 | `(i32 i32) -> (i32)` |
| `GbS5` | func | 2540 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `zbVA` | func | 1902 | `(i32 i32) -> (i32)` |
| `CafU` | func | 1965 | `() -> (i32)` |
| `bSES` | func | 1599 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hqUn` | func | 3439 | `() -> (f64)` |
| `x18p` | func | 3284 | `(i32) -> (i32 i32)` |
| `Rcnp` | func | 2204 | `(i32 f64 f64 f64) -> (i32)` |
| `z8xK` | func | 2375 | `(i32 i32) -> (i32)` |
| `yuQh` | func | 1336 | `(i32 i32 i32) -> ()` |
| `RNcg` | func | 2712 | `(i32) -> (i32)` |
| `Ej0W` | func | 2697 | `(i32) -> (i32)` |
| `r6Nl` | func | 1837 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `M4Eo` | func | 1716 | `(i32 i32) -> ()` |
| `DNmt` | func | 2583 | `(i32 i32) -> (i32)` |
| `ZQG5` | func | 3271 | `(i32 i32) -> (i32 i32)` |
| `WLVV` | func | 1604 | `(i32 i32 i32 i32) -> (i32)` |
| `QtaI` | func | 3228 | `(i32 i32) -> (i32)` |
| `ns97` | func | 3045 | `(i32) -> (i32)` |
| `gJ7k` | func | 2904 | `(i32 i32) -> ()` |
| `gKwV` | func | 2021 | `(i32 i32) -> ()` |
| `X66h` | func | 3014 | `(i32) -> (i32)` |
| `DuZo` | func | 2545 | `(i32 i32) -> (i32)` |
| `xX7a` | func | 2709 | `(i32) -> ()` |
| `BJU6` | func | 2696 | `(i32) -> (i32)` |
| `qMuT` | func | 3297 | `() -> (i32 i32)` |
| `zJAM` | func | 919 | `(i32 i32) -> (i32)` |
| `UjHo` | func | 2715 | `(i32) -> (i32)` |
| `ONEP` | func | 2736 | `(i32 i32) -> ()` |
| `uC0x` | func | 2646 | `(i32) -> (i32)` |
| `BnXW` | func | 742 | `(f64) -> (f64)` |
| `EDAy` | func | 2726 | `(i32 i32) -> (i32)` |
| `t6wK` | func | 2225 | `(i32 i32) -> ()` |
| `eyu4` | func | 1989 | `(i32 i32 i32 i32) -> (i32)` |
| `Uwj9` | func | 2893 | `(i32 i32) -> ()` |
| `Orzp` | func | 3445 | `(i32) -> ()` |
| `gS7R` | func | 2677 | `(i32) -> (i32)` |
| `Bg5e` | func | 2252 | `(i32 i32) -> (i32)` |
| `V9eb` | func | 2119 | `(i32) -> (i32)` |
| `ExrB` | func | 2734 | `(i32) -> (i32)` |
| `ZbyW` | func | 3470 | `() -> (i32)` |
| `xTnL` | func | 2546 | `(i32 i32) -> (i32)` |
| `cmMW` | func | 1556 | `() -> (i32)` |
| `TQSs` | func | 2822 | `(i32 i32) -> ()` |
| `DECU` | func | 611 | `(i32 i32 i32) -> (i32)` |
| `spni` | func | 2308 | `(i32) -> (i32)` |
| `GNou` | func | 2710 | `(i32 i32 i32) -> (i32)` |
| `Wz7j` | func | 1671 | `(i32 i32 i32 i32) -> (i32)` |
| `okHK` | func | 808 | `(i32 i32 i32) -> (i32)` |
| `pmQN` | func | 964 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `G4sh` | func | 1636 | `(i32 i32) -> (i32)` |
| `jVxf` | func | 3079 | `(i32) -> (i32)` |
| `gLAV` | func | 2596 | `(i32 i32 i32 i32) -> (i32)` |
| `mZ1W` | func | 1624 | `(i32 i32) -> (i32)` |
| `x6D0` | func | 1957 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 795 · max 795
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3147352, `i32` = i32.const 3148004

## Functions

- 3,176 bodies · 4,401,190 code bytes · avg 1.4 KB
- instruction scan: 3,176 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 116 |
| <= 128 bytes | 268 |
| <= 256 bytes | 414 |
| <= 512 bytes | 749 |
| <= 1024 bytes | 641 |
| <= 2048 bytes | 455 |
| <= 4096 bytes | 194 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 198,093 | 89,712 | local.get×26392, i32.const×9909, i32.load×5671, local.set×4864, local.tee×4634 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,220 | 52,846 | local.get×14846, i32.const×6252, i32.add×3111, local.set×2987, i32.load×2958 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 61,369 | 27,826 | local.get×8125, i32.const×3497, local.set×1503, i32.add×1354, i32.load×1308 |
| 3 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 104 | 32,826 | 15,160 | local.get×4212, i32.const×1457, local.set×902, local.tee×822, i32.load×761 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,260 | 9,650 | local.get×2405, i32.load×1249, local.tee×1015, i32.const×940, end×682 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,353 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 20,677 | 9,618 | local.get×2986, i32.const×1071, local.set×630, i32.load×464, i32.add×436 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 19,724 | 8,963 | local.get×2520, i32.const×1173, i32.load×526, i32.add×415, local.tee×414 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,887 | 8,916 | local.get×2499, i32.const×1120, local.set×435, local.tee×385, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 20 | `(i32 i32) -> ()` | 96 | 32,051 | 14,958 | local.get×4520, i32.const×1920, i32.add×766, local.set×694, i32.load×677 |
| 22 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 23 | `(i32 i32 i32 i32) -> (i32)` | 157 | 38,650 | 17,781 | local.get×5036, i32.const×1966, local.set×972, i32.load×933, br_if×914 |
| 24 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 212 | `(i32 i32) -> ()` | 10 | 36,319 | 17,543 | local.get×6222, i32.load×1717, i32.const×1299, end×1113, i32.add×993 |
| 235 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 777 | `(i32 i32 i32 i32) -> ()` | 73 | 31,283 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1729 | `(i32 i32) -> (i32)` | 178 | 55,490 | 20,103 | local.get×6694, i32.const×2598, i64.store×1980, i64.const×1099, i64.load×1096 |
| 2176 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2838 | `(i32 i32) -> ()` | 404 | 144,216 | 64,813 | local.get×18589, i32.const×8105, local.set×3858, i32.load×3157, end×2814 |
| 3124 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3144 | `(i32 i32) -> ()` | 146 | 34,294 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020289f0052-underwatermesh-020381f0042-underwatermesh-020389f0042-underwatermesh-020489f0053-underwatermesh-020581
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatSomeD2D2ArrayCubeD3..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 588,057 |
| `i32.const` | 246,974 |
| `local.tee` | 106,898 |
| `local.set` | 104,066 |
| `i32.load` | 101,859 |
| `i32.add` | 94,629 |
| `end` | 87,077 |
| `br_if` | 70,923 |
| `i32.store` | 50,476 |
| `block` | 40,862 |
| `i64.store` | 35,677 |
| `i64.const` | 35,039 |
| `if` | 33,386 |
| `call` | 32,651 |
| `i64.load` | 26,532 |
| `i32.sub` | 26,268 |
| `br` | 25,551 |
| `i32.eqz` | 21,757 |
| `i32.and` | 18,257 |
| `select` | 18,153 |
| `i32.shl` | 17,698 |
| `i32.load8_u` | 17,664 |
| `i32.ne` | 17,575 |
| `i32.eq` | 15,657 |
| `i32.store8` | 14,011 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,176/3,176 (degraded: 0)
