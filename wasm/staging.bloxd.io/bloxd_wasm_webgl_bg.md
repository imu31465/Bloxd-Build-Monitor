# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `hvkwon.28d2233f` · analyzed 2026-12-10T19:50:43+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.90ead0b46cad77a4a849.wasm
> 6,362,095 bytes (6.1 MB) · sha256 `5b828c12067a55fc…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `73b1b92db6e1fbc2.11540` → `201998f481c63337.11540` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,171 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,388,768 (4.2 MB) |
| Total local variables | 33,914 |
| Instructions (scanable bodies) | 2,055,515 |
| Data segments / bytes | 5,871 / 1,908,573 |
| Element segments / entries | 1 / 793 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `201998f481c63337.11540` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,626 | 189 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,234 | 3171 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,593 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,394,604 | 3171 |
| 11 | data | 1,955,915 | 5871 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `wUdg.F1Q1` | memory | `[128..14648]` |
| 0 | `wUdg.RvI7` | func | `(i32) -> (f64)` |
| 1 | `wUdg.ltJ4` | func | `(i32) -> (i32)` |
| 2 | `wUdg.Bokv` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `wUdg.H1Xq` | func | `(i32) -> (i32)` |
| 4 | `wUdg.Mz15` | func | `(i32) -> ()` |
| 5 | `wUdg.yp60` | func | `(i32 i32) -> ()` |
| 6 | `wUdg.PCWd` | func | `(i32 i32) -> ()` |
| 7 | `wUdg.Szba` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `wUdg.Lq46` | func | `(i32 i32) -> (i32)` |
| 9 | `wUdg.JpxK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `wUdg.WwZ0` | func | `(i32 i32) -> (i32)` |
| 11 | `wUdg.TXqn` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `wUdg.kxlY` | func | `(i32) -> (i32)` |
| 13 | `wUdg.I9aD` | func | `(i32 i32) -> (i32)` |
| 14 | `wUdg.cYWW` | func | `(i32 i32) -> (i32)` |
| 15 | `wUdg.tVte` | func | `(i32 i32) -> ()` |
| 16 | `wUdg.yv4d` | func | `(i32) -> (i32)` |
| 17 | `wUdg.i021` | func | `(i32) -> (i32)` |
| 18 | `wUdg.aw8V` | func | `(i32) -> (i32)` |
| 19 | `wUdg.NTjx` | func | `(i32) -> ()` |
| 20 | `wUdg.xPpd` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `wUdg.gUtM` | func | `(i32) -> ()` |
| 22 | `wUdg.akry` | func | `(i32 i32) -> ()` |
| 23 | `wUdg.Bryr` | func | `(i32 i32) -> ()` |
| 24 | `wUdg.DREd` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `wUdg.CVZE` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `wUdg.DoLT` | func | `(i32 i32) -> (i32)` |
| 27 | `wUdg.bfzo` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `wUdg.mlGr` | func | `(i32) -> (i32)` |
| 29 | `wUdg.pGOz` | func | `(i32 i32) -> ()` |
| 30 | `wUdg.HReB` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `wUdg.fBDN` | func | `(i32) -> (i32)` |
| 32 | `wUdg.qDg8` | func | `(i32) -> (i32)` |
| 33 | `wUdg.t0NC` | func | `(i32) -> (i32)` |
| 34 | `wUdg.S1sa` | func | `(i32 i32) -> (i32)` |
| 35 | `wUdg.IUIl` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `wUdg.mhYC` | func | `(i32) -> (i32)` |
| 37 | `wUdg.AhkF` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `wUdg.H8Bo` | func | `(i32) -> (i32)` |
| 39 | `wUdg.kzv4` | func | `(i32 i32) -> ()` |
| 40 | `wUdg.Uav3` | func | `(i32 i32) -> (i32)` |
| 41 | `wUdg.zSbt` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `wUdg.SOQH` | func | `(i32) -> (i32)` |
| 43 | `wUdg.uTE3` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `wUdg.BdHA` | func | `() -> (f64)` |
| 45 | `wUdg.kebL` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `wUdg.ve9M` | func | `() -> (i32)` |
| 47 | `wUdg.qTxi` | func | `(i32) -> ()` |
| 48 | `wUdg.MIBo` | func | `(i32 i32 i32) -> ()` |
| 49 | `wUdg.tLM7` | func | `(i32 i32 i32 i32) -> ()` |
| 50 | `wUdg.hM4Y` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `wUdg.KwFd` | func | `(i32 i32) -> ()` |
| 52 | `wUdg.Wqrf` | func | `(i32 i32) -> ()` |
| 53 | `wUdg.RmOO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `wUdg.veUP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `wUdg.c9qY` | func | `(i32 f32 f32) -> ()` |
| 56 | `wUdg.c0mN` | func | `(i32 f32 f32) -> ()` |
| 57 | `wUdg.urP8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `wUdg.JJjG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `wUdg.NLxH` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `wUdg.S9yH` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `wUdg.cLD5` | func | `(i32 i32 i32) -> ()` |
| 62 | `wUdg.TXm4` | func | `(i32 i32 i32) -> ()` |
| 63 | `wUdg.Fkt9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `wUdg.Vpap` | func | `(i32 i32 i32) -> ()` |
| 65 | `wUdg.Mi7A` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `wUdg.sGPl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `wUdg.ZBsH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `wUdg.O0og` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `wUdg.EWex` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `wUdg.ZZb3` | func | `(i32) -> (i32)` |
| 71 | `wUdg.nDlt` | func | `(i32) -> ()` |
| 72 | `wUdg.PYKi` | func | `(i32) -> ()` |
| 73 | `wUdg.g00g` | func | `(i32) -> ()` |
| 74 | `wUdg.W8nG` | func | `(i32) -> (i32)` |
| 75 | `wUdg.Bwui` | func | `(i32 i32) -> (i32)` |
| 76 | `wUdg.gV8M` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `wUdg.hOVG` | func | `(i32 i32 i32) -> ()` |
| 78 | `wUdg.rDxn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `wUdg.nN23` | func | `() -> (f64)` |
| 80 | `wUdg.R5cJ` | func | `() -> (f64)` |
| 81 | `wUdg.AqaL` | func | `(i32 i32) -> ()` |
| 82 | `wUdg.cQoB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `wUdg.uR19` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `wUdg.YD6s` | func | `(i32 i32 i32) -> ()` |
| 85 | `wUdg.BU5n` | func | `(i32 i32 i32) -> ()` |
| 86 | `wUdg.YPc7` | func | `(i32 i32) -> ()` |
| 87 | `wUdg.xu3l` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `wUdg.VAbs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `wUdg.lso7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `wUdg.fsec` | func | `(i32 i32) -> ()` |
| 91 | `wUdg.PYeH` | func | `(i32 i32) -> ()` |
| 92 | `wUdg.FQYV` | func | `(i32) -> (i32)` |
| 93 | `wUdg.tIDW` | func | `(i32 i32 i32) -> ()` |
| 94 | `wUdg.frNw` | func | `(i32 i32 i32) -> ()` |
| 95 | `wUdg.s1v6` | func | `(i32) -> (i32)` |
| 96 | `wUdg.R7aO` | func | `(i32) -> (i32)` |
| 97 | `wUdg.AKJL` | func | `(i32 i32) -> ()` |
| 98 | `wUdg.oFVp` | func | `(i32 i32) -> ()` |
| 99 | `wUdg.y4Fz` | func | `(i32 i32) -> ()` |
| 100 | `wUdg.gKB6` | func | `(i32 i32) -> ()` |
| 101 | `wUdg.aoMr` | func | `(i32 i32 i32) -> ()` |
| 102 | `wUdg.b8eR` | func | `(i32 i32 i32) -> ()` |
| 103 | `wUdg.BKFy` | func | `(i32 i32 f32) -> ()` |
| 104 | `wUdg.y4S8` | func | `(i32 i32 f32) -> ()` |
| 105 | `wUdg.f1Pa` | func | `(i32 i32 i32) -> ()` |
| 106 | `wUdg.ZcDn` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `wUdg.MIPF` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `wUdg.CMMQ` | func | `(i32 i32) -> ()` |
| 109 | `wUdg.cXri` | func | `(i32 i32) -> ()` |
| 110 | `wUdg.jtzN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `wUdg.OroZ` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `wUdg.xnGS` | func | `(i32 i32 i32) -> ()` |
| 113 | `wUdg.vbsA` | func | `(i32 i32 i32) -> ()` |
| 114 | `wUdg.xef4` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `wUdg.nPM9` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `wUdg.caXv` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `wUdg.L26X` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `wUdg.RfmM` | func | `(i32 i32) -> ()` |
| 119 | `wUdg.Zisb` | func | `(i32 i32) -> ()` |
| 120 | `wUdg.dqW8` | func | `(i32 i32) -> (i32)` |
| 121 | `wUdg.nZAr` | func | `(i32 i32) -> (i32)` |
| 122 | `wUdg.YhoN` | func | `(i32) -> (i32)` |
| 123 | `wUdg.bQiJ` | func | `(i32) -> (i32)` |
| 124 | `wUdg.OKnu` | func | `(i32 i32) -> ()` |
| 125 | `wUdg.FHzr` | func | `(i32 i32) -> ()` |
| 126 | `wUdg.BW5r` | func | `(i32) -> (i32)` |
| 127 | `wUdg.HYyj` | func | `(i32) -> (i32)` |
| 128 | `wUdg.Bt5Y` | func | `(i32) -> (i32)` |
| 129 | `wUdg.UsFZ` | func | `(i32 i32) -> ()` |
| 130 | `wUdg.gJ4g` | func | `(i32 i32) -> ()` |
| 131 | `wUdg.AKZ4` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `wUdg.hUVB` | func | `(i32 i32 i32) -> ()` |
| 133 | `wUdg.xzTb` | func | `(i32 i32 i32) -> ()` |
| 134 | `wUdg.Qaak` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `wUdg.e9fn` | func | `(i32 i32) -> ()` |
| 136 | `wUdg.NtGX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `wUdg.QeVe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `wUdg.DZll` | func | `(i32) -> ()` |
| 139 | `wUdg.oqwN` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `wUdg.L3WJ` | func | `(i32 i32 i32) -> ()` |
| 141 | `wUdg.r5Pz` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `wUdg.koqA` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `wUdg.lkI6` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `wUdg.UcNc` | func | `(i32 i32) -> ()` |
| 145 | `wUdg.YMv0` | func | `(i32) -> (i32)` |
| 146 | `wUdg.DNAU` | func | `(i32 i32) -> ()` |
| 147 | `wUdg.gJ28` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `wUdg.J3y4` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `wUdg.DiQB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `wUdg.g4Q7` | func | `(i32 i32) -> ()` |
| 151 | `wUdg.aWPx` | func | `(i32 i32) -> ()` |
| 152 | `wUdg.N54T` | func | `(i32 i32) -> ()` |
| 153 | `wUdg.Pqm5` | func | `(i32 i32) -> ()` |
| 154 | `wUdg.Gy1t` | func | `(i32) -> (i32)` |
| 155 | `wUdg.pgwt` | func | `(i32) -> (i32)` |
| 156 | `wUdg.cp1p` | func | `(i32) -> (i32)` |
| 157 | `wUdg.ooUc` | func | `(i32) -> (i32)` |
| 158 | `wUdg.HL5T` | func | `(i32) -> (i32)` |
| 159 | `wUdg.VjWq` | func | `(i32) -> (i32)` |
| 160 | `wUdg.ttiO` | func | `() -> (i32)` |
| 161 | `wUdg.nNxl` | func | `() -> (i32)` |
| 162 | `wUdg.CicF` | func | `() -> (i32)` |
| 163 | `wUdg.K8ik` | func | `() -> (i32)` |
| 164 | `wUdg.R3iX` | func | `(i32 i32) -> (i32)` |
| 165 | `wUdg.ISoK` | func | `(i32) -> ()` |
| 166 | `wUdg.rMcd` | func | `(i32 i32) -> (i32)` |
| 167 | `wUdg.WYEa` | func | `(i32) -> (i32)` |
| 168 | `wUdg.k2XC` | func | `(i32) -> (i32)` |
| 169 | `wUdg.gR2G` | func | `(i32 i32) -> ()` |
| 170 | `wUdg.vU93` | func | `(i32) -> (i32)` |
| 171 | `wUdg.Nb7N` | func | `(i32 i32) -> ()` |
| 172 | `wUdg.h1DV` | func | `(i32) -> (i32)` |
| 173 | `wUdg.n1YD` | func | `(i32) -> (i32)` |
| 174 | `wUdg.jvju` | func | `(i32) -> ()` |
| 175 | `wUdg.Hwqp` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `wUdg.B0fL` | func | `(i32) -> (i32)` |
| 177 | `wUdg.gLSt` | func | `(i32) -> (i32)` |
| 178 | `wUdg.wjxH` | func | `(i32 i32) -> (i32)` |
| 179 | `wUdg.vwNI` | func | `(i32) -> ()` |
| 180 | `wUdg.rNwn` | func | `(i32) -> (i32)` |
| 181 | `wUdg.TlPU` | func | `(i32 i32) -> (i32)` |
| 182 | `wUdg.i1B9` | func | `() -> (i32)` |
| 183 | `wUdg.yPPK` | func | `(i32 i32) -> (i32)` |
| 184 | `wUdg.Dy9K` | func | `(i32 i32) -> ()` |
| 185 | `wUdg.XHlo` | func | `(i32 i32) -> ()` |
| 186 | `wUdg.Wcs8` | func | `(i32 i32) -> ()` |
| 187 | `wUdg.WzyJ` | func | `(i32 i32) -> ()` |
| 188 | `wUdg.UDFe` | func | `(i32 i32 i32) -> ()` |
| 189 | `wUdg.M9H8` | func | `(i32 i32 i32) -> ()` |
| 190 | `wUdg.CM7T` | func | `(i32 i32) -> ()` |
| 191 | `wUdg.BBUm` | func | `(i32 i32) -> ()` |
| 192 | `wUdg.JGbI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `wUdg.dqnU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `wUdg.oEIa` | func | `(i32 i32) -> ()` |
| 195 | `wUdg.b8Cu` | func | `(i32 i32) -> ()` |
| 196 | `wUdg.Qdx9` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `wUdg.y1nR` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `wUdg.Y3A1` | func | `(i32 f32) -> ()` |
| 199 | `wUdg.a2Gy` | func | `(i32 f32) -> ()` |
| 200 | `wUdg.EZXm` | func | `(i32 i32) -> ()` |
| 201 | `wUdg.zy0p` | func | `(i32 i32) -> ()` |
| 202 | `wUdg.IM7u` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `wUdg.aCKH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `wUdg.AI2D` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `wUdg.IsbP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `wUdg.ZgUf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `wUdg.L9LF` | func | `(i32) -> (i32)` |
| 208 | `wUdg.Vrxq` | func | `(i32) -> (i32)` |
| 209 | `wUdg.ybv3` | func | `(i32 i32 i32) -> ()` |
| 210 | `wUdg.JKQJ` | func | `(i32 i32 i32) -> ()` |
| 211 | `wUdg.zfVI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `wUdg.o0fN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `wUdg.EhgM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `wUdg.lxoZ` | func | `(i32) -> (i32)` |
| 215 | `wUdg.lKdK` | func | `(i32) -> (i32)` |
| 216 | `wUdg.ZtS6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `wUdg.mhom` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `wUdg.thAd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `wUdg.IHo8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `wUdg.jqJs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `wUdg.nA3r` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `wUdg.JRlw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `wUdg.zLTX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `wUdg.Lgss` | func | `(i32 i32 i32) -> ()` |
| 225 | `wUdg.m7I9` | func | `(i32 i32 i32) -> ()` |
| 226 | `wUdg.Boij` | func | `(i32 i32) -> ()` |
| 227 | `wUdg.GD65` | func | `(i32 i32) -> ()` |
| 228 | `wUdg.f9Hc` | func | `(i32 i32) -> ()` |
| 229 | `wUdg.olsK` | func | `(i32 i32) -> ()` |
| 230 | `wUdg.a34t` | func | `(i32 i32) -> ()` |
| 231 | `wUdg.iWIi` | func | `(i32 i32) -> ()` |
| 232 | `wUdg.yoXb` | func | `(i32 f32 f32) -> ()` |
| 233 | `wUdg.atWn` | func | `(i32 f32 f32) -> ()` |
| 234 | `wUdg.f5Kc` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `wUdg.biZL` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `wUdg.KZhV` | func | `(i32 i32 i32) -> ()` |
| 237 | `wUdg.s0G2` | func | `(i32 i32) -> ()` |
| 238 | `wUdg.Fipe` | func | `(i32 i32) -> ()` |
| 239 | `wUdg.Misl` | func | `(i32 i32 i32) -> ()` |
| 240 | `wUdg.t0Qp` | func | `(i32 i32 i32) -> ()` |
| 241 | `wUdg.nyMK` | func | `(i32 i32 i32) -> ()` |
| 242 | `wUdg.uE4R` | func | `(i32 i32 i32) -> ()` |
| 243 | `wUdg.S269` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `wUdg.txi1` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `wUdg.HzLB` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `wUdg.qXPQ` | func | `(i32 i32 i32) -> ()` |
| 247 | `wUdg.MmuT` | func | `(i32 i32 i32) -> ()` |
| 248 | `wUdg.lsXL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `wUdg.I6Nf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `wUdg.KnRh` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `wUdg.Vby5` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `wUdg.sZpJ` | func | `(i32) -> (i32)` |
| 253 | `wUdg.kOYi` | func | `(i32) -> (i32)` |
| 254 | `wUdg.slf7` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `wUdg.FzL5` | func | `(i32 i32) -> ()` |
| 256 | `wUdg.VGLX` | func | `(i32 i32) -> ()` |
| 257 | `wUdg.Kf5N` | func | `(i32 i32) -> (i32)` |
| 258 | `wUdg.h4fi` | func | `(i32 i32) -> (i32)` |
| 259 | `wUdg.O2Zq` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `wUdg.vhQH` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `wUdg.HU9k` | func | `(i32 i32) -> ()` |
| 262 | `wUdg.OLlZ` | func | `(i32 i32) -> ()` |
| 263 | `wUdg.jmir` | func | `(i32) -> (i32)` |
| 264 | `wUdg.qnF0` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `wUdg.GEuK` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `wUdg.saEv` | func | `(i32) -> ()` |
| 267 | `wUdg.z6yR` | func | `(i32 i32) -> ()` |
| 268 | `wUdg.A4bD` | func | `(i32 i32) -> ()` |
| 269 | `wUdg.cMqN` | func | `(i32 i32) -> ()` |
| 270 | `wUdg.uxSm` | func | `(i32 i32) -> ()` |
| 271 | `wUdg.Bz2G` | func | `(i32 i32) -> ()` |
| 272 | `wUdg.itsD` | func | `(i32 i32) -> ()` |
| 273 | `wUdg.FEAe` | func | `(i32 i32) -> ()` |
| 274 | `wUdg.P7IT` | func | `(i32 i32) -> ()` |
| 275 | `wUdg.yheK` | func | `(i32) -> (i32)` |
| 276 | `wUdg.MwCW` | func | `(i32) -> (i32)` |
| 277 | `wUdg.TYG3` | func | `(i32) -> (i32)` |
| 278 | `wUdg.BH4s` | func | `(i32) -> (i32)` |
| 279 | `wUdg.BuTu` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `wUdg.UeuM` | func | `(i32) -> ()` |
| 281 | `wUdg.Vk56` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `wUdg.MEXd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `wUdg.CJ2f` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `wUdg.reMX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `wUdg.nixj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `wUdg.ntCm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `wUdg.W1zS` | func | `(i32) -> (i32)` |
| 288 | `wUdg.Xaku` | func | `(i32) -> (i32)` |
| 289 | `wUdg.ycA2` | func | `(i32 i32) -> ()` |
| 290 | `wUdg.A0X3` | func | `(i32) -> ()` |
| 291 | `wUdg.MYLm` | func | `(i32 i32) -> ()` |
| 292 | `wUdg.gz05` | func | `(i32) -> (i32)` |
| 293 | `wUdg.Yl5k` | func | `(i32 i32) -> (i32)` |
| 294 | `wUdg.zHF5` | func | `(i32 i32) -> (i32)` |
| 295 | `wUdg.PhEW` | func | `(i32 i32) -> (i32)` |
| 296 | `wUdg.Q70G` | func | `(f64) -> (i32)` |
| 297 | `wUdg.rABC` | func | `(i32 i32) -> (i32)` |
| 298 | `wUdg.ekqv` | func | `(i32 i32) -> (i32)` |
| 299 | `wUdg.Nn0P` | func | `(i32 i32) -> (i32)` |
| 300 | `wUdg.v7Id` | func | `(i32 i32) -> (i32)` |
| 301 | `wUdg.yGDY` | func | `(i32 i32) -> (i32)` |
| 302 | `wUdg.je6k` | func | `(i32 i32) -> (i32)` |
| 303 | `wUdg.PJCd` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `f4qW` | func | 636 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XrDQ` | func | 1488 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `n0sM` | func | 948 | `(i32 i32) -> (i32)` |
| `UNOW` | func | 3016 | `(i32) -> (i32)` |
| `jHmu` | func | 2332 | `(i32 f64) -> (i32)` |
| `jxip` | func | 2697 | `(i32) -> (i32)` |
| `Dr2X` | func | 1875 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QD6Q` | func | 2030 | `(i32 i32) -> (i32)` |
| `FyZO` | func | 3008 | `(i32) -> (i32)` |
| `gulX` | func | 3202 | `() -> ()` |
| `fAZF` | func | 3324 | `(i32 i32) -> ()` |
| `WSqT` | func | 2901 | `(i32 i32) -> ()` |
| `wYeE` | func | 2098 | `(i32) -> (i32)` |
| `xgCn` | func | 1190 | `(i32 i32) -> ()` |
| `cfKZ` | func | 2698 | `(i32) -> (i32)` |
| `VN7Y` | func | 2117 | `(i32) -> (i32)` |
| `RoQH` | func | 1554 | `() -> (i32)` |
| `slrl` | func | 1303 | `(i32 i32 i32 i32) -> (i32)` |
| `YAMA` | func | 1376 | `(i32) -> (i32)` |
| `Kkyu` | func | 2118 | `(i32 i32 i32 i32) -> ()` |
| `U3WL` | func | 3276 | `(i32) -> (i32 i32)` |
| `qwcW` | func | 2375 | `(i32 i32) -> (i32)` |
| `QcO8` | func | 3463 | `() -> (i32)` |
| `US3R` | func | 3264 | `(i32 i32) -> (i32 i32)` |
| `uzzf` | func | 3379 | `(i32 i32 i32) -> ()` |
| `n532` | func | 3279 | `(i32) -> (i32 i32)` |
| `Qnoh` | func | 1398 | `(i32 i32) -> (i32)` |
| `SfbB` | func | 1550 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `BbKo` | func | 3040 | `(i32) -> (i32)` |
| `LtuE` | func | 3439 | `(i32) -> ()` |
| `aH6J` | global | 1 | `` |
| `uGuI` | func | 3262 | `(i32 i32) -> (i32 i32)` |
| `iOIq` | func | 2646 | `(i32) -> (i32)` |
| `OqqG` | func | 1635 | `(i32 i32) -> (i32)` |
| `YCBC` | func | 1489 | `(i32 f64 f64) -> (i32)` |
| `RKcu` | func | 1623 | `(i32 i32) -> (i32)` |
| `o1Ps` | func | 3387 | `() -> ()` |
| `jTTX` | func | 1419 | `(i32) -> ()` |
| `o59n` | func | 1254 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vIHj` | func | 947 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xc6g` | func | 2713 | `(i32) -> (i32)` |
| `Z5f3` | func | 2460 | `(i32 i32) -> ()` |
| `nh55` | func | 2694 | `(i32) -> (i32)` |
| `F1IW` | func | 2706 | `(i32 i32) -> ()` |
| `W48S` | func | 2011 | `(i32 i32 f64 f64 f64) -> ()` |
| `rsni` | func | 2019 | `(i32 i32) -> ()` |
| `b3sW` | func | 2779 | `(i32) -> ()` |
| `xa98` | func | 1788 | `(i32) -> ()` |
| `e7zQ` | func | 2820 | `() -> (i32)` |
| `REO8` | func | 2038 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `hNJD` | func | 2890 | `(i32 i32) -> ()` |
| `rTLQ` | func | 2345 | `(i32 i32) -> (i32)` |
| `Pokb` | func | 2222 | `(i32 i32) -> ()` |
| `PkTv` | func | 1598 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rRk6` | func | 2711 | `(i32) -> (i32)` |
| `WIR6` | func | 2548 | `(i32 i32) -> (i32)` |
| `D2JT` | func | 2695 | `(i32) -> (i32)` |
| `lzGw` | func | 2732 | `(i32) -> (i32)` |
| `cedq` | func | 3263 | `(i32 i32) -> (i32 i32)` |
| `qmZh` | func | 2780 | `() -> (i32)` |
| `Epp1` | func | 2520 | `(i32 i32 i32 i32) -> ()` |
| `gkXU` | func | 3051 | `(i32) -> ()` |
| `oxNs` | func | 1968 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `nBXY` | func | 3255 | `(i32 i32 i32) -> (i32 i32)` |
| `C5i3` | func | 2723 | `(i32 i32) -> (i32)` |
| `Qz5L` | func | 1357 | `(i32 i32 i32) -> (i32)` |
| `ZmTC` | func | 2699 | `(i32) -> (i32)` |
| `mMbp` | func | 3236 | `(i32 i32) -> ()` |
| `UdP1` | func | 1384 | `(i32) -> (i32)` |
| `tCxL` | func | 2492 | `(i32 i32) -> ()` |
| `jtCy` | func | 2765 | `(i32 i32) -> ()` |
| `zBMj` | func | 2400 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZpMH` | func | 2183 | `(i32 f64) -> (i32)` |
| `c3nu` | func | 3028 | `(i32) -> (i32)` |
| `yuKM` | func | 2250 | `(i32 i32) -> (i32)` |
| `fjBj` | func | 2545 | `(i32 i32) -> (i32)` |
| `sg5L` | func | 1516 | `(i32 i32) -> (i32)` |
| `X6G2` | func | 1668 | `(i32 i32 i32 i32) -> (i32)` |
| `uX11` | func | 2676 | `(i32 i32) -> ()` |
| `TOMq` | func | 3265 | `(i32 i32) -> (i32 i32)` |
| `KYds` | func | 2677 | `(i32) -> (i32)` |
| `gq3X` | func | 1603 | `(i32 i32 i32 i32) -> (i32)` |
| `BaEM` | func | 3275 | `(i32) -> (i32 i32)` |
| `qbOO` | func | 3395 | `(i32) -> ()` |
| `smXX` | func | 760 | `(i32 i32) -> (i32)` |
| `Ztj1` | func | 3290 | `() -> (i32 i32)` |
| `sGzB` | func | 1422 | `(i32 i32) -> (i32)` |
| `AUup` | func | 2539 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `dpKj` | func | 1716 | `(i32 f64 f64 f64) -> (i32)` |
| `VTca` | func | 3291 | `() -> (i32 i32)` |
| `FPvr` | func | 3229 | `(i32 i32 i32 i32) -> (i32)` |
| `xduX` | func | 3292 | `() -> (i32 i32)` |
| `Uxdz` | func | 3278 | `(i32) -> (i32 i32)` |
| `vb1c` | func | 1582 | `(i32 i32 i32 i32) -> ()` |
| `xKiP` | func | 2819 | `(i32 i32) -> ()` |
| `cTlA` | func | 2047 | `(i32) -> ()` |
| `X5uu` | func | 3386 | `(i32) -> ()` |
| `HimW` | func | 2691 | `(i32) -> (i32)` |
| `NbUa` | func | 1609 | `(i32 i32) -> (i32)` |
| `SUtF` | func | 2690 | `(i32) -> (f64)` |
| `ISIo` | func | 2721 | `(i32) -> (i32)` |
| `qS5a` | func | 2731 | `(i32) -> (i32)` |
| `xe11` | func | 605 | `(i32 i32 i32) -> (i32)` |
| `hHIS` | func | 1700 | `(i32 i32) -> (i32)` |
| `Wktu` | func | 3278 | `(i32) -> (i32 i32)` |
| `FGK8` | func | 669 | `(i32 i32) -> (i32)` |
| `pjka` | func | 1952 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qxL1` | func | 1436 | `(i32 i32 i32) -> (i32)` |
| `bd55` | func | 1638 | `(i32 f64) -> (f64)` |
| `IAOL` | func | 1358 | `(i32 i32 i32) -> ()` |
| `Z6k0` | func | 3261 | `(i32 i32) -> (i32 i32)` |
| `uvCd` | func | 3256 | `(i32 i32 i32) -> (i32 i32)` |
| `fcy4` | func | 1647 | `(i32 i32 i32) -> (i32)` |
| `ZuQ9` | func | 3351 | `() -> (i32)` |
| `HjTi` | func | 2712 | `(i32 i32) -> ()` |
| `Vni9` | func | 1495 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Ncrs` | func | 3315 | `(i32 i32 i32 i32) -> ()` |
| `jdER` | func | 2546 | `(i32 i32) -> (i32)` |
| `Q3OZ` | func | 748 | `(f64) -> (f64)` |
| `Vdd9` | func | 814 | `(i32 i32 i32) -> (i32)` |
| `zBqc` | func | 789 | `(i32 i32 i32 i32) -> (i32)` |
| `Ts0Y` | func | 2307 | `(i32) -> (i32)` |
| `wXuh` | func | 1986 | `(i32 i32 i32 i32) -> (i32)` |
| `Hzp8` | func | 3464 | `() -> (i32)` |
| `WItm` | func | 3266 | `(i32 i32) -> (i32 i32)` |
| `tmYr` | func | 1189 | `(i32 i32) -> (i32)` |
| `mtCR` | func | 3438 | `(i32) -> (i32)` |
| `yBSa` | func | 2730 | `(i32) -> (i32)` |
| `DnW0` | func | 3073 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `deqD` | func | 2710 | `(i32) -> (i32)` |
| `DNb4` | func | 724 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `AaYl` | func | 2693 | `(i32) -> (i32)` |
| `xql1` | func | 1335 | `(i32 i32) -> (i32)` |
| `I2Uj` | func | 2722 | `(i32 i32) -> (i32)` |
| `EbFn` | func | 1895 | `(i32 i32) -> (i32)` |
| `gRIK` | func | 906 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `O9RO` | func | 3223 | `(i32 i32) -> (i32)` |
| `wyhO` | func | 2200 | `(i32 f64 f64 f64) -> (i32)` |
| `q8GE` | func | 2547 | `(i32 i32) -> (i32)` |
| `oOX9` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `ANiE` | func | 1961 | `() -> (i32)` |
| `QjcX` | func | 3323 | `(i32 i32 i32) -> ()` |
| `TqbM` | func | 2461 | `(i32 f64) -> (i32)` |
| `S4Rs` | func | 2707 | `(i32) -> ()` |
| `LbrJ` | func | 2624 | `(i32) -> (i32)` |
| `bwLC` | func | 1308 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `zQF2` | func | 456 | `(i32 f64 i32) -> (i32)` |
| `Hld2` | func | 3267 | `(i32 i32) -> (i32 i32)` |
| `XCYI` | func | 3277 | `(i32) -> (i32 i32)` |
| `CV0v` | func | 978 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GQo6` | func | 1636 | `(i32 i32) -> (i32)` |
| `XqWe` | func | 966 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `L3Er` | func | 2595 | `(i32 i32 i32 i32) -> (i32)` |
| `lSve` | global | 2 | `` |
| `vAl8` | func | 3433 | `() -> (f64)` |
| `GgJE` | func | 1558 | `(i32) -> (i32)` |
| `g7J9` | func | 749 | `(i32) -> (i32)` |
| `nhkd` | func | 2692 | `(i32) -> (i32)` |
| `n7VB` | func | 1881 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `v2yo` | func | 1712 | `(i32 i32) -> ()` |
| `vo6D` | func | 2696 | `(i32) -> (i32)` |
| `WXof` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `GsGP` | func | 2158 | `(i32 i32) -> ()` |
| `mVGy` | func | 1302 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Cqhv` | func | 712 | `(i32 i32) -> (i32)` |
| `kfxn` | func | 2583 | `(i32 i32) -> (i32)` |
| `gFS2` | func | 1832 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `BqZL` | func | 2798 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 794 · max 794
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3146408, `i32` = i32.const 3147060

## Functions

- 3,171 bodies · 4,388,768 code bytes · avg 1.4 KB
- instruction scan: 3,171 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 116 |
| <= 128 bytes | 266 |
| <= 256 bytes | 411 |
| <= 512 bytes | 752 |
| <= 1024 bytes | 640 |
| <= 2048 bytes | 449 |
| <= 4096 bytes | 199 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,990 | 89,884 | local.get×26492, i32.const×9934, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,165 | 52,823 | local.get×14834, i32.const×6252, i32.add×3111, local.set×2983, i32.load×2956 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 61,369 | 27,826 | local.get×8125, i32.const×3497, local.set×1503, i32.add×1354, i32.load×1308 |
| 3 | `(i32 i32) -> ()` | 69 | 36,715 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,766 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 20,260 | 9,650 | local.get×2405, i32.load×1249, local.tee×1015, i32.const×940, end×682 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,353 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 66 | 19,724 | 8,963 | local.get×2520, i32.const×1173, i32.load×526, i32.add×415, local.tee×414 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,943 | 9,287 | local.get×2897, i32.const×1022, local.set×609, i32.load×455, i32.add×409 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,887 | 8,916 | local.get×2499, i32.const×1120, local.set×435, local.tee×385, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 31,854 | 14,868 | local.get×4485, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 22 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 153 | 35,371 | 16,390 | local.get×4648, i32.const×1817, local.set×893, i32.load×865, br_if×846 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 54 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 217 | `(i32 i32) -> ()` | 10 | 35,103 | 16,951 | local.get×6006, i32.load×1653, i32.const×1267, end×1073, i32.add×961 |
| 241 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 777 | `(i32 i32 i32 i32) -> ()` | 73 | 31,254 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1726 | `(i32 i32) -> (i32)` | 179 | 55,604 | 20,166 | local.get×6716, i32.const×2616, i64.store×1979, i64.load×1101, i64.const×1093 |
| 2176 | `(i32 i32) -> ()` | 111 | 40,001 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2833 | `(i32 i32) -> ()` | 404 | 143,799 | 64,602 | local.get×18534, i32.const×8072, local.set×3851, i32.load×3149, end×2806 |
| 3118 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3138 | `(i32 i32) -> ()` | 146 | 34,292 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
| `local.get` | 586,428 |
| `i32.const` | 245,603 |
| `local.tee` | 106,445 |
| `local.set` | 103,350 |
| `i32.load` | 101,773 |
| `i32.add` | 94,110 |
| `end` | 86,616 |
| `br_if` | 70,680 |
| `i32.store` | 50,452 |
| `block` | 40,719 |
| `i64.store` | 35,729 |
| `i64.const` | 34,926 |
| `if` | 33,208 |
| `call` | 32,578 |
| `i64.load` | 26,664 |
| `i32.sub` | 26,131 |
| `br` | 25,435 |
| `i32.eqz` | 21,687 |
| `i32.and` | 18,165 |
| `select` | 17,840 |
| `i32.load8_u` | 17,610 |
| `i32.shl` | 17,540 |
| `i32.ne` | 17,436 |
| `i32.eq` | 15,587 |
| `i32.store8` | 14,002 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,171/3,171 (degraded: 0)
