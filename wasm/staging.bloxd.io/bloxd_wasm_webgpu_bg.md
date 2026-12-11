# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `bvbs3a.145410a6` · analyzed 2026-12-12T01:36:18+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.8637f9395b30482bb86a.wasm
> 5,978,854 bytes (5.7 MB) · sha256 `361e8edd310721ed…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,923,681 → 5,978,854 bytes (+55,173)
- defined functions 3,301 → 3,307
- code bytes 4,583,982 → 4,606,113
- data bytes 1,288,371 → 1,321,436
- name-section module id `a3784fd8d2bcf76a.13051` → `3c2197f25b51e8e1.13049`
- export identifiers rotated by the obfuscator: 1/175 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `bloxd-client-wasm: the WebGPU device after the loss is on a `
- removed embedded strings: `fn vs_mesh_01c480b0073(@location(0) position: vec3f, @locati`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,307 / 397 |
| Exports / imports | 175 / 398 |
| Code bytes (function bodies) | 4,606,113 (4.4 MB) |
| Total local variables | 35,263 |
| Instructions (scanable bodies) | 2,156,364 |
| Data segments / bytes | 3,974 / 1,321,436 |
| Element segments / entries | 1 / 894 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3c2197f25b51e8e1.13049` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,634 | 188 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,369 | 3307 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,401 | 175 |
| 9 | element | 1,795 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,612,174 | 3307 |
| 11 | data | 1,353,595 | 3974 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `soWa.etOj` | memory | `[128..14648]` |
| 0 | `soWa.oq9i` | func | `(i32) -> (i32)` |
| 1 | `soWa.rBDN` | func | `(i32) -> (f64)` |
| 2 | `soWa.xy4o` | func | `(i32) -> (i32)` |
| 3 | `soWa.QvGc` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `soWa.E7xL` | func | `(i32) -> (i32)` |
| 5 | `soWa.iFgU` | func | `(i32) -> ()` |
| 6 | `soWa.yPkg` | func | `(i32 i32) -> ()` |
| 7 | `soWa.tZS0` | func | `(i32 i32) -> ()` |
| 8 | `soWa.UMwC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `soWa.xXCf` | func | `(i32 i32) -> (i32)` |
| 10 | `soWa.FBDT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `soWa.eUBL` | func | `(i32 i32) -> (i32)` |
| 12 | `soWa.jzaC` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `soWa.fwIY` | func | `(i32) -> (i32)` |
| 14 | `soWa.mHb9` | func | `(i32 i32) -> (i32)` |
| 15 | `soWa.y5Iq` | func | `(i32 i32) -> (i32)` |
| 16 | `soWa.f4tF` | func | `(i32 i32) -> ()` |
| 17 | `soWa.WSJq` | func | `(i32) -> (i32)` |
| 18 | `soWa.rOqE` | func | `(i32) -> (i32)` |
| 19 | `soWa.eU1b` | func | `(i32) -> (i32)` |
| 20 | `soWa.Ibfc` | func | `(i32 i32) -> (i32)` |
| 21 | `soWa.GP4w` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `soWa.icn2` | func | `(i32 i32 i32) -> ()` |
| 23 | `soWa.tFqs` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `soWa.APJR` | func | `(i32) -> (i32)` |
| 25 | `soWa.skDc` | func | `(i32) -> (i32)` |
| 26 | `soWa.hzQK` | func | `(i32) -> (i32)` |
| 27 | `soWa.h6eN` | func | `(i32) -> (i32)` |
| 28 | `soWa.qkon` | func | `(i32) -> (i32)` |
| 29 | `soWa.xpAw` | func | `(i32) -> (i32)` |
| 30 | `soWa.D8aO` | func | `() -> (i32)` |
| 31 | `soWa.urYr` | func | `(i32 i32 i32) -> ()` |
| 32 | `soWa.TicS` | func | `(i32 i32) -> (i32)` |
| 33 | `soWa.kEi5` | func | `(i32) -> (i32)` |
| 34 | `soWa.b7Lm` | func | `(i32) -> (i32)` |
| 35 | `soWa.Db1u` | func | `(i32) -> ()` |
| 36 | `soWa.HYei` | func | `(i32) -> (i32)` |
| 37 | `soWa.oGnN` | func | `(i32) -> (i32)` |
| 38 | `soWa.RpWH` | func | `(i32) -> ()` |
| 39 | `soWa.VmJr` | func | `(i32 i32) -> (i32)` |
| 40 | `soWa.WQpJ` | func | `(i32 i32) -> ()` |
| 41 | `soWa.b191` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `soWa.nMKn` | func | `(i32) -> ()` |
| 43 | `soWa.MQ5F` | func | `(i32) -> ()` |
| 44 | `soWa.yX5t` | func | `() -> (i32)` |
| 45 | `soWa.EI1J` | func | `(i32 i32) -> (i32)` |
| 46 | `soWa.IZRc` | func | `(i32 i32) -> (i32)` |
| 47 | `soWa.wsf5` | func | `(i32) -> (i32)` |
| 48 | `soWa.LRVC` | func | `(i32) -> (i32)` |
| 49 | `soWa.St4Y` | func | `(i32) -> (i32)` |
| 50 | `soWa.tOGs` | func | `(i32 i32) -> ()` |
| 51 | `soWa.XtO0` | func | `(i32) -> (i32)` |
| 52 | `soWa.AmVo` | func | `(i32) -> ()` |
| 53 | `soWa.oP7e` | func | `(i32 i32) -> (i32)` |
| 54 | `soWa.lFFs` | func | `(i32) -> (i32)` |
| 55 | `soWa.gszM` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `soWa.Hps2` | func | `(i32) -> (i32)` |
| 57 | `soWa.A2XB` | func | `(i32 i32) -> ()` |
| 58 | `soWa.JhK9` | func | `(i32 i32) -> (i32)` |
| 59 | `soWa.Q8LC` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `soWa.hF1V` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `soWa.ZuL2` | func | `(i32) -> ()` |
| 62 | `soWa.sn4x` | func | `(i32 i32 i32) -> ()` |
| 63 | `soWa.zjQR` | func | `(i32 i32) -> ()` |
| 64 | `soWa.a3Q6` | func | `(i32) -> (i32)` |
| 65 | `soWa.GQ0z` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `soWa.Drj4` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `soWa.ytaF` | func | `(i32) -> ()` |
| 68 | `soWa.IhKP` | func | `(i32 i32 i32) -> ()` |
| 69 | `soWa.nLYg` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `soWa.dsW5` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `soWa.tB9B` | func | `(i32 i32 f64) -> ()` |
| 72 | `soWa.Xpgu` | func | `(i32) -> (i32)` |
| 73 | `soWa.kWoe` | func | `(i32 i32) -> ()` |
| 74 | `soWa.W2CJ` | func | `(i32 i32 i32) -> ()` |
| 75 | `soWa.tR1G` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `soWa.Ribs` | func | `(i32 i32) -> ()` |
| 77 | `soWa.J7f9` | func | `(i32 i32 i32) -> ()` |
| 78 | `soWa.Nv0b` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `soWa.E6ld` | func | `(i32) -> ()` |
| 80 | `soWa.epZi` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `soWa.oUFe` | func | `(i32 i32 i32) -> ()` |
| 82 | `soWa.VTgU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `soWa.tkRx` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `soWa.aNvE` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `soWa.EqpW` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `soWa.iJsL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `soWa.KDWR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `soWa.CV92` | func | `(i32 i32 i32) -> ()` |
| 89 | `soWa.rmkK` | func | `(i32) -> ()` |
| 90 | `soWa.W8J1` | func | `(i32) -> (i32)` |
| 91 | `soWa.R16K` | func | `(i32 i32) -> (i32)` |
| 92 | `soWa.SHss` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `soWa.yl36` | func | `(i32 i32 i32) -> ()` |
| 94 | `soWa.aJMV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `soWa.KsXW` | func | `() -> (f64)` |
| 96 | `soWa.keR1` | func | `() -> (f64)` |
| 97 | `soWa.Gn8H` | func | `(i32 i32) -> ()` |
| 98 | `soWa.aqF6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `soWa.Jlrb` | func | `(i32) -> (i32)` |
| 100 | `soWa.aglV` | func | `(i32) -> (i32)` |
| 101 | `soWa.irbe` | func | `(i32) -> (i32)` |
| 102 | `soWa.qJDO` | func | `() -> (i32)` |
| 103 | `soWa.yBm0` | func | `() -> (i32)` |
| 104 | `soWa.z3l6` | func | `() -> (i32)` |
| 105 | `soWa.OHb0` | func | `() -> (i32)` |
| 106 | `soWa.MfPT` | func | `(i32 i32) -> (i32)` |
| 107 | `soWa.GgUO` | func | `(i32) -> ()` |
| 108 | `soWa.Ha7b` | func | `(i32 i32) -> (i32)` |
| 109 | `soWa.M8PU` | func | `(i32) -> (i32)` |
| 110 | `soWa.eGpr` | func | `() -> (f64)` |
| 111 | `soWa.Rgxr` | func | `(i32 i32) -> (i32)` |
| 112 | `soWa.FcY1` | func | `(i32) -> (i32)` |
| 113 | `soWa.Aq6U` | func | `(i32 i32) -> ()` |
| 114 | `soWa.csA6` | func | `(i32 i32) -> ()` |
| 115 | `soWa.qBCV` | func | `(i32 i32) -> ()` |
| 116 | `soWa.MxZH` | func | `(i32 f32) -> ()` |
| 117 | `soWa.yQ5y` | func | `(i32 f32) -> ()` |
| 118 | `soWa.kJjG` | func | `(i32 i32) -> ()` |
| 119 | `soWa.aQ6x` | func | `(i32 i32) -> ()` |
| 120 | `soWa.KvdQ` | func | `(i32 i32) -> ()` |
| 121 | `soWa.Ef0G` | func | `(i32 i32) -> ()` |
| 122 | `soWa.O4EF` | func | `(i32 i32 i32) -> ()` |
| 123 | `soWa.KbdR` | func | `(i32 i32) -> (i32)` |
| 124 | `soWa.aISo` | func | `(i32 i32) -> (i32)` |
| 125 | `soWa.hgt0` | func | `(i32 i32) -> ()` |
| 126 | `soWa.PSho` | func | `(i32 i32) -> ()` |
| 127 | `soWa.uBAK` | func | `(i32 i32) -> ()` |
| 128 | `soWa.DnC2` | func | `(i32 i32) -> ()` |
| 129 | `soWa.saEU` | func | `(i32 f64) -> ()` |
| 130 | `soWa.gGkJ` | func | `(i32 f64) -> ()` |
| 131 | `soWa.Rk1Z` | func | `(i32 i32) -> ()` |
| 132 | `soWa.iGuJ` | func | `(i32 i32 i32) -> ()` |
| 133 | `soWa.bR9B` | func | `(i32 i32) -> ()` |
| 134 | `soWa.dDxc` | func | `(i32 i32) -> (i32)` |
| 135 | `soWa.fQTE` | func | `(i32 i32 i32) -> ()` |
| 136 | `soWa.hcdz` | func | `(i32 i32 i32) -> ()` |
| 137 | `soWa.Rv5c` | func | `(i32 i32) -> (i32)` |
| 138 | `soWa.IT7s` | func | `(i32 i32) -> (i32)` |
| 139 | `soWa.V1yf` | func | `(i32 i32 i32) -> ()` |
| 140 | `soWa.EWC3` | func | `(i32 i32 i32) -> ()` |
| 141 | `soWa.htfc` | func | `(i32 i32) -> (i32)` |
| 142 | `soWa.poDC` | func | `(i32) -> (i32)` |
| 143 | `soWa.xvma` | func | `(i32) -> (i32)` |
| 144 | `soWa.grA3` | func | `(i32 i32) -> ()` |
| 145 | `soWa.P0Qx` | func | `(i32 i32) -> ()` |
| 146 | `soWa.bcTF` | func | `(i32 i32) -> ()` |
| 147 | `soWa.aRmu` | func | `(i32 i32) -> ()` |
| 148 | `soWa.K1Bu` | func | `(i32 i32) -> ()` |
| 149 | `soWa.svqM` | func | `(i32 i32) -> ()` |
| 150 | `soWa.RKxG` | func | `(i32 i32) -> ()` |
| 151 | `soWa.WWYu` | func | `(i32 f64) -> ()` |
| 152 | `soWa.MZCQ` | func | `(i32 i32) -> ()` |
| 153 | `soWa.K9YP` | func | `(i32 i32) -> ()` |
| 154 | `soWa.pS29` | func | `(i32 i32) -> ()` |
| 155 | `soWa.W8Yp` | func | `(i32 i32) -> ()` |
| 156 | `soWa.lMxe` | func | `(i32 i32) -> ()` |
| 157 | `soWa.wt8w` | func | `(i32 i32) -> ()` |
| 158 | `soWa.K0zv` | func | `(i32 i32) -> ()` |
| 159 | `soWa.EdmL` | func | `(i32 i32) -> ()` |
| 160 | `soWa.pTVq` | func | `(i32 i32) -> ()` |
| 161 | `soWa.j82U` | func | `(i32 i32 i32) -> ()` |
| 162 | `soWa.TEch` | func | `(i32 i32 i32) -> ()` |
| 163 | `soWa.qR2M` | func | `(i32 i32) -> (i32)` |
| 164 | `soWa.RNAn` | func | `(i32 i32) -> ()` |
| 165 | `soWa.ago9` | func | `(i32 i32) -> ()` |
| 166 | `soWa.JUIn` | func | `(i32 f64) -> ()` |
| 167 | `soWa.y45q` | func | `(i32 i32) -> ()` |
| 168 | `soWa.V48Z` | func | `(i32 i32) -> ()` |
| 169 | `soWa.ZqRv` | func | `(i32 i32) -> ()` |
| 170 | `soWa.TbTc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `soWa.d3Vz` | func | `(i32 i32) -> ()` |
| 172 | `soWa.Bnek` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `soWa.zygg` | func | `(i32 f64) -> ()` |
| 174 | `soWa.NlKp` | func | `(i32 f64) -> ()` |
| 175 | `soWa.ba08` | func | `(i32 f64) -> ()` |
| 176 | `soWa.ucsJ` | func | `(i32 f64) -> ()` |
| 177 | `soWa.S4nI` | func | `(i32 i32) -> ()` |
| 178 | `soWa.vp2s` | func | `(i32 i32) -> ()` |
| 179 | `soWa.EXlv` | func | `(i32 i32) -> ()` |
| 180 | `soWa.sUDN` | func | `(i32 i32) -> ()` |
| 181 | `soWa.ckBq` | func | `(i32 i32) -> ()` |
| 182 | `soWa.cY91` | func | `(i32 i32 i32) -> ()` |
| 183 | `soWa.V9ay` | func | `(i32 i32) -> ()` |
| 184 | `soWa.UO5c` | func | `(i32 f32) -> ()` |
| 185 | `soWa.mpxZ` | func | `(i32 i32) -> ()` |
| 186 | `soWa.ShC3` | func | `(i32 i32) -> ()` |
| 187 | `soWa.blMh` | func | `(i32 i32) -> ()` |
| 188 | `soWa.QWVU` | func | `(i32 i32) -> ()` |
| 189 | `soWa.qCR1` | func | `(i32 i32) -> ()` |
| 190 | `soWa.Vgls` | func | `(i32 i32) -> ()` |
| 191 | `soWa.UOF4` | func | `(i32 i32) -> ()` |
| 192 | `soWa.vn5l` | func | `(i32 i32) -> ()` |
| 193 | `soWa.qFYe` | func | `(i32 i32) -> ()` |
| 194 | `soWa.TOYS` | func | `(i32 i32) -> ()` |
| 195 | `soWa.F9wS` | func | `(i32 i32) -> ()` |
| 196 | `soWa.Ihw8` | func | `(i32 i32) -> ()` |
| 197 | `soWa.rWoT` | func | `(i32 i32) -> (i32)` |
| 198 | `soWa.fdUe` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `soWa.D2II` | func | `(i32 i32) -> ()` |
| 200 | `soWa.fvoK` | func | `(i32 i32 i32) -> ()` |
| 201 | `soWa.w42I` | func | `(i32 i32) -> (i32)` |
| 202 | `soWa.l0j4` | func | `(i32) -> (i32)` |
| 203 | `soWa.jA9l` | func | `(i32 i32) -> ()` |
| 204 | `soWa.BYyl` | func | `(i32 i32) -> ()` |
| 205 | `soWa.vez4` | func | `(i32 i32) -> ()` |
| 206 | `soWa.CsXW` | func | `(i32 i32) -> ()` |
| 207 | `soWa.gSqO` | func | `(i32 i32) -> ()` |
| 208 | `soWa.nq7E` | func | `(i32 i32) -> ()` |
| 209 | `soWa.mO3B` | func | `(i32 i32) -> ()` |
| 210 | `soWa.fk2E` | func | `(i32 i32) -> ()` |
| 211 | `soWa.GLV7` | func | `(i32) -> (i32)` |
| 212 | `soWa.ycws` | func | `(i32 i32 i32) -> ()` |
| 213 | `soWa.a1jw` | func | `(i32 i32) -> ()` |
| 214 | `soWa.MVzU` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `soWa.hw4K` | func | `(i32 i32) -> ()` |
| 216 | `soWa.jN1P` | func | `(i32) -> ()` |
| 217 | `soWa.I2aS` | func | `(i32 i32) -> ()` |
| 218 | `soWa.BQwS` | func | `(i32) -> (i32)` |
| 219 | `soWa.fkwm` | func | `(i32 i32 i32) -> ()` |
| 220 | `soWa.PQWU` | func | `(i32 i32) -> ()` |
| 221 | `soWa.Iv4u` | func | `(i32 i32) -> ()` |
| 222 | `soWa.eDUG` | func | `(i32 i32) -> ()` |
| 223 | `soWa.ccwx` | func | `(i32 i32) -> ()` |
| 224 | `soWa.HiHT` | func | `(i32 i32) -> (i32)` |
| 225 | `soWa.mv9Y` | func | `(i32 i32) -> ()` |
| 226 | `soWa.m5XJ` | func | `(i32 i32) -> ()` |
| 227 | `soWa.BLFR` | func | `(i32 i32) -> ()` |
| 228 | `soWa.xXUX` | func | `(i32 i32) -> ()` |
| 229 | `soWa.mpoH` | func | `(i32 i32) -> ()` |
| 230 | `soWa.Cxm7` | func | `(i32 i32) -> ()` |
| 231 | `soWa.uC2i` | func | `(i32 i32) -> ()` |
| 232 | `soWa.IX1q` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `soWa.Ft6K` | func | `(i32) -> (i32)` |
| 234 | `soWa.WQPI` | func | `(i32) -> ()` |
| 235 | `soWa.I7aO` | func | `(i32 f64) -> ()` |
| 236 | `soWa.iBqe` | func | `(i32 i32) -> ()` |
| 237 | `soWa.IWyL` | func | `(i32 i32) -> ()` |
| 238 | `soWa.KiRx` | func | `(i32 i32 i32) -> ()` |
| 239 | `soWa.DjM7` | func | `(i32 i32) -> (i32)` |
| 240 | `soWa.J1Ww` | func | `(i32 i32) -> ()` |
| 241 | `soWa.xkK1` | func | `(i32 i32) -> ()` |
| 242 | `soWa.HRrI` | func | `(i32 i32) -> ()` |
| 243 | `soWa.Ioov` | func | `(i32 i32 i32) -> ()` |
| 244 | `soWa.gw1X` | func | `(i32 i32) -> ()` |
| 245 | `soWa.g8Iw` | func | `(i32 i32) -> ()` |
| 246 | `soWa.j2v1` | func | `(i32 i32) -> ()` |
| 247 | `soWa.J8tK` | func | `(i32 i32 i32) -> ()` |
| 248 | `soWa.URQS` | func | `(i32 i32) -> ()` |
| 249 | `soWa.Ry7O` | func | `(i32 i32) -> ()` |
| 250 | `soWa.ZAfJ` | func | `(i32 i32 i32) -> ()` |
| 251 | `soWa.zENv` | func | `(i32 i32) -> (i32)` |
| 252 | `soWa.rXrD` | func | `(i32 i32) -> ()` |
| 253 | `soWa.Iacf` | func | `(i32 i32 i32) -> ()` |
| 254 | `soWa.ZXyy` | func | `(i32 i32) -> ()` |
| 255 | `soWa.oWTv` | func | `(i32 f64) -> ()` |
| 256 | `soWa.jQHt` | func | `(i32 i32) -> ()` |
| 257 | `soWa.U9yt` | func | `(i32 f64) -> ()` |
| 258 | `soWa.ZR1z` | func | `(i32 i32 i32) -> ()` |
| 259 | `soWa.CcHE` | func | `(i32 i32) -> ()` |
| 260 | `soWa.STGp` | func | `(i32 i32 i32) -> ()` |
| 261 | `soWa.l55V` | func | `(i32 i32) -> ()` |
| 262 | `soWa.Wuk0` | func | `(i32 i32) -> ()` |
| 263 | `soWa.Qof4` | func | `(i32 i32) -> ()` |
| 264 | `soWa.naWI` | func | `(i32 i32 i32) -> ()` |
| 265 | `soWa.DxGY` | func | `(i32 i32) -> ()` |
| 266 | `soWa.HZCb` | func | `(i32 i32) -> ()` |
| 267 | `soWa.U0Tu` | func | `(i32 i32) -> ()` |
| 268 | `soWa.cfcq` | func | `(i32 i32) -> ()` |
| 269 | `soWa.wkx0` | func | `(i32 f32) -> ()` |
| 270 | `soWa.EEr4` | func | `(i32 f32) -> ()` |
| 271 | `soWa.VAeF` | func | `(i32 i32) -> ()` |
| 272 | `soWa.oYvP` | func | `(i32 i32) -> ()` |
| 273 | `soWa.y2p8` | func | `(i32 i32) -> ()` |
| 274 | `soWa.nxUo` | func | `(i32 i32) -> ()` |
| 275 | `soWa.xJ8t` | func | `(i32 i32) -> ()` |
| 276 | `soWa.iUm5` | func | `(i32 i32) -> ()` |
| 277 | `soWa.SNZB` | func | `(i32 i32) -> ()` |
| 278 | `soWa.Z3l2` | func | `(i32 i32) -> ()` |
| 279 | `soWa.MmJu` | func | `(i32 i32) -> ()` |
| 280 | `soWa.XNTg` | func | `(i32 i32) -> ()` |
| 281 | `soWa.a7QH` | func | `(i32 i32) -> ()` |
| 282 | `soWa.zx7e` | func | `(i32 i32) -> ()` |
| 283 | `soWa.sLcI` | func | `(i32 i32) -> ()` |
| 284 | `soWa.Iin1` | func | `(i32 i32) -> ()` |
| 285 | `soWa.wM1W` | func | `(i32 i32) -> ()` |
| 286 | `soWa.Bkb2` | func | `(i32 i32) -> ()` |
| 287 | `soWa.akUR` | func | `(i32 i32) -> ()` |
| 288 | `soWa.PiiA` | func | `(i32 i32) -> ()` |
| 289 | `soWa.qU9f` | func | `(i32 i32 i32) -> ()` |
| 290 | `soWa.FQAe` | func | `(i32 i32 i32) -> ()` |
| 291 | `soWa.ZnSf` | func | `(i32 i32) -> ()` |
| 292 | `soWa.C8bj` | func | `(i32 i32) -> ()` |
| 293 | `soWa.TzPi` | func | `(i32 i32) -> ()` |
| 294 | `soWa.DGkM` | func | `(i32 i32) -> ()` |
| 295 | `soWa.nauS` | func | `(i32 i32) -> ()` |
| 296 | `soWa.t6oa` | func | `(i32 i32) -> ()` |
| 297 | `soWa.DNJg` | func | `(i32 i32) -> ()` |
| 298 | `soWa.kZYS` | func | `(i32 i32) -> ()` |
| 299 | `soWa.Hsdh` | func | `(i32 i32) -> ()` |
| 300 | `soWa.ZHIR` | func | `(i32 i32) -> ()` |
| 301 | `soWa.dmG3` | func | `(i32 i32) -> ()` |
| 302 | `soWa.uZME` | func | `(i32 i32) -> (i32)` |
| 303 | `soWa.jqMQ` | func | `(i32 i32) -> ()` |
| 304 | `soWa.YESv` | func | `(i32 i32 i32) -> ()` |
| 305 | `soWa.NWRu` | func | `(i32 i32) -> ()` |
| 306 | `soWa.Rqdx` | func | `(i32 i32) -> ()` |
| 307 | `soWa.MnVN` | func | `(i32 i32) -> ()` |
| 308 | `soWa.YyRo` | func | `(i32 i32 i32) -> ()` |
| 309 | `soWa.PYGx` | func | `(i32 i32) -> (i32)` |
| 310 | `soWa.QXKk` | func | `(i32 i32 i32) -> ()` |
| 311 | `soWa.ESUQ` | func | `(i32 i32 i32) -> ()` |
| 312 | `soWa.I6QX` | func | `(i32 i32) -> ()` |
| 313 | `soWa.i9MZ` | func | `(i32 i32) -> ()` |
| 314 | `soWa.xQJa` | func | `(i32 i32) -> ()` |
| 315 | `soWa.qqif` | func | `(i32 i32) -> ()` |
| 316 | `soWa.ZL3f` | func | `(i32 i32) -> (i32)` |
| 317 | `soWa.riCn` | func | `(i32) -> (i32)` |
| 318 | `soWa.sf3l` | func | `(i32) -> (i32)` |
| 319 | `soWa.CmMc` | func | `(i32) -> (i32)` |
| 320 | `soWa.kCHz` | func | `(i32) -> (i32)` |
| 321 | `soWa.p6XJ` | func | `(i32) -> (i32)` |
| 322 | `soWa.JWnf` | func | `(i32) -> (i32)` |
| 323 | `soWa.RK95` | func | `(i32) -> (i32)` |
| 324 | `soWa.mxD4` | func | `(i32) -> (i32)` |
| 325 | `soWa.ArLM` | func | `(i32) -> (i32)` |
| 326 | `soWa.CZsf` | func | `(i32) -> (i32)` |
| 327 | `soWa.v9Ay` | func | `(i32) -> (i32)` |
| 328 | `soWa.vVzE` | func | `(i32) -> (i32)` |
| 329 | `soWa.BAsb` | func | `(i32) -> (i32)` |
| 330 | `soWa.el3j` | func | `(i32) -> (i32)` |
| 331 | `soWa.jNKg` | func | `(i32) -> (f64)` |
| 332 | `soWa.aps5` | func | `(i32) -> (f64)` |
| 333 | `soWa.sjbB` | func | `(i32) -> (i32)` |
| 334 | `soWa.nSHL` | func | `(i32) -> (f64)` |
| 335 | `soWa.cvbm` | func | `(i32) -> (i32)` |
| 336 | `soWa.o1Q9` | func | `(i32) -> (i32)` |
| 337 | `soWa.dlZJ` | func | `(i32) -> (i32)` |
| 338 | `soWa.Llfx` | func | `(i32) -> (i32)` |
| 339 | `soWa.HU5r` | func | `(i32) -> (i32)` |
| 340 | `soWa.tEAg` | func | `(i32) -> (i32)` |
| 341 | `soWa.v1Js` | func | `(i32) -> (i32)` |
| 342 | `soWa.IYyi` | func | `(i32) -> (i32)` |
| 343 | `soWa.p3yD` | func | `(i32) -> (i32)` |
| 344 | `soWa.P49q` | func | `(i32) -> (i32)` |
| 345 | `soWa.iS46` | func | `(i32) -> (i32)` |
| 346 | `soWa.b2Yj` | func | `(i32) -> (i32)` |
| 347 | `soWa.k6TM` | func | `(i32) -> (i32)` |
| 348 | `soWa.A1O8` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `soWa.J8i6` | func | `() -> (i32)` |
| 350 | `soWa.ipbb` | func | `(i32 i32) -> ()` |
| 351 | `soWa.g6Ev` | func | `(i32 i32 i32) -> ()` |
| 352 | `soWa.q9DB` | func | `(i32 i32 i32) -> ()` |
| 353 | `soWa.Ekdb` | func | `(i32 i32) -> (i32)` |
| 354 | `soWa.m8JY` | func | `(i32) -> (i32)` |
| 355 | `soWa.x7tZ` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `soWa.Qa0v` | func | `(i32) -> ()` |
| 357 | `soWa.uZ8y` | func | `(i32) -> (i32)` |
| 358 | `soWa.kvWd` | func | `(i32 i32) -> ()` |
| 359 | `soWa.zyHN` | func | `(i32) -> (i32)` |
| 360 | `soWa.B8u9` | func | `(i32) -> (i32)` |
| 361 | `soWa.EBA5` | func | `(i32) -> (i32)` |
| 362 | `soWa.CpR1` | func | `(i32) -> (i32)` |
| 363 | `soWa.qYxY` | func | `(i32) -> (i32)` |
| 364 | `soWa.dg7P` | func | `(i32 i32) -> ()` |
| 365 | `soWa.IsHt` | func | `(i32 i32) -> ()` |
| 366 | `soWa.dRSj` | func | `(i32 i32) -> ()` |
| 367 | `soWa.UlLM` | func | `(i32 i32) -> ()` |
| 368 | `soWa.zVpY` | func | `(i32 i32) -> ()` |
| 369 | `soWa.gfaW` | func | `(i32 i32) -> ()` |
| 370 | `soWa.qW7o` | func | `(i32 i32) -> ()` |
| 371 | `soWa.Armt` | func | `(i32 i32 i32) -> ()` |
| 372 | `soWa.a6j7` | func | `(i32 i32) -> ()` |
| 373 | `soWa.z9J7` | func | `(i32 i32) -> (i32)` |
| 374 | `soWa.WG0e` | func | `(i32) -> (i32)` |
| 375 | `soWa.hnL3` | func | `(i32) -> (i32)` |
| 376 | `soWa.GJHj` | func | `(i32 i32) -> ()` |
| 377 | `soWa.ncjL` | func | `(i32) -> (i32)` |
| 378 | `soWa.aptt` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `soWa.BYwD` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `soWa.NgLl` | func | `(i32 i32) -> ()` |
| 381 | `soWa.MI8R` | func | `(i32) -> (i32)` |
| 382 | `soWa.bQdO` | func | `(i32) -> (i32)` |
| 383 | `soWa.QswE` | func | `(i32) -> (i32)` |
| 384 | `soWa.tDmr` | func | `(i32) -> (i32)` |
| 385 | `soWa.in7c` | func | `(i32) -> (i32)` |
| 386 | `soWa.KDa6` | func | `(i32) -> (i32)` |
| 387 | `soWa.wh2X` | func | `(i32 i32) -> ()` |
| 388 | `soWa.r34L` | func | `(i32 i32) -> (i32)` |
| 389 | `soWa.QOUZ` | func | `(i32 i32) -> (i32)` |
| 390 | `soWa.Orw2` | func | `(i32 i32) -> (i32)` |
| 391 | `soWa.qdQm` | func | `(i32 i32) -> (i32)` |
| 392 | `soWa.JBkG` | func | `(i32 i32) -> (i32)` |
| 393 | `soWa.T4Tn` | func | `(i32 i32) -> (i32)` |
| 394 | `soWa.Gnyv` | func | `(f64) -> (i32)` |
| 395 | `soWa.nbxr` | func | `(i32 i32) -> (i32)` |
| 396 | `soWa.Vr8q` | func | `(i32 i32) -> (i32)` |

## Exports

175 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `CTJI` | func | 3663 | `(i32) -> (i32)` |
| `IbsZ` | func | 2644 | `(i32 i32) -> ()` |
| `tEBg` | func | 3473 | `(i32 i32) -> (i32 i32)` |
| `HdH9` | func | 1625 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `YE9n` | func | 1049 | `(i32 i32) -> (i32)` |
| `yH73` | func | 2551 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `G0yk` | func | 2907 | `(i32) -> (i32)` |
| `U1BY` | func | 1779 | `(i32 i32) -> (i32)` |
| `awE3` | func | 3504 | `() -> (i32 i32)` |
| `cDUR` | func | 3485 | `(i32) -> (i32 i32)` |
| `uUJd` | func | 2846 | `(i32 i32) -> ()` |
| `myOa` | func | 2897 | `(i32) -> (i32)` |
| `xDTP` | func | 2039 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rtUj` | func | 2864 | `(i32) -> (i32)` |
| `qcER` | func | 2935 | `(i32 i32) -> ()` |
| `ISpI` | func | 2202 | `(i32) -> ()` |
| `ygog` | func | 3489 | `(i32) -> (i32 i32)` |
| `lpLU` | func | 2790 | `(i32) -> (i32)` |
| `pzWD` | func | 1568 | `(i32 i32 i32) -> (i32)` |
| `vJR7` | func | 3238 | `(i32) -> (i32)` |
| `G4Ak` | func | 3411 | `() -> ()` |
| `pHQn` | func | 2703 | `(i32 i32) -> (i32)` |
| `nuZ2` | func | 1741 | `(i32 i32 i32 i32) -> (i32)` |
| `Dmxb` | func | 2679 | `(i32 i32 i32 i32) -> ()` |
| `nSMm` | func | 3249 | `(i32) -> ()` |
| `gOMD` | func | 2404 | `(i32 i32) -> (i32)` |
| `NqJj` | func | 3503 | `() -> (i32 i32)` |
| `G8ND` | func | 3567 | `() -> (i32)` |
| `V2rF` | func | 1869 | `(i32 i32) -> ()` |
| `OgAQ` | func | 2881 | `(i32 i32) -> ()` |
| `AfNQ` | func | 2863 | `(i32) -> (i32)` |
| `XCHR` | func | 2272 | `(i32) -> (i32)` |
| `FlLO` | func | 2706 | `(i32 i32) -> (i32)` |
| `t6tS` | func | 1316 | `(i32 i32) -> ()` |
| `hiKV` | func | 2882 | `(i32) -> ()` |
| `nruk` | func | 2867 | `(i32) -> (i32)` |
| `fFJw` | func | 2125 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `WIRj` | func | 1512 | `(i32) -> (i32)` |
| `uPb5` | func | 2704 | `(i32 i32) -> (i32)` |
| `sT1X` | func | 2145 | `(i32 i32 i32 i32) -> (i32)` |
| `kTN4` | func | 3072 | `(i32 i32) -> ()` |
| `kgqr` | func | 2908 | `(i32) -> (i32)` |
| `i9r2` | func | 2030 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `X2AD` | func | 1682 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `VGzU` | func | 825 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HQGv` | func | 1048 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `SNat` | func | 2197 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Po5A` | func | 3474 | `(i32 i32) -> (i32 i32)` |
| `AMYy` | func | 1503 | `(i32) -> (i32)` |
| `yT9I` | func | 3488 | `(i32) -> (i32 i32)` |
| `YkPO` | func | 2526 | `(i32 i32) -> (i32)` |
| `tqjR` | func | 2741 | `(i32 i32) -> (i32)` |
| `mJRt` | func | 3529 | `(i32 i32 i32 i32) -> ()` |
| `mOrW` | func | 2315 | `(i32 i32) -> ()` |
| `Ca4o` | func | 2477 | `(i32 f64) -> (i32)` |
| `Lcct` | func | 2108 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `MxMP` | func | 1620 | `(i32 f64 f64) -> (i32)` |
| `HQvX` | func | 3464 | `(i32 i32 i32) -> (i32 i32)` |
| `IqBx` | func | 1553 | `(i32 i32) -> (i32)` |
| `A56d` | func | 2866 | `(i32) -> (i32)` |
| `K8uR` | func | 712 | `(i32 i32 i32) -> (i32)` |
| `CqSr` | func | 913 | `(i32 i32 i32) -> (i32)` |
| `rVnd` | func | 3477 | `(i32 i32) -> (i32 i32)` |
| `NBqz` | func | 1432 | `(i32 i32 i32 i32) -> (i32)` |
| `U7ym` | func | 2887 | `(i32 i32) -> ()` |
| `T3Ic` | func | 2705 | `(i32 i32) -> (i32)` |
| `zP7J` | func | 3090 | `(i32 i32 i32) -> (i32)` |
| `RY5B` | func | 2691 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `SL19` | func | 1688 | `() -> (i32)` |
| `vlTl` | func | 3540 | `(i32 i32 i32) -> ()` |
| `AM8L` | func | 2759 | `(i32 i32 i32 i32) -> (i32)` |
| `yPUs` | func | 2613 | `(i32 i32) -> ()` |
| `RB4Z` | func | 1068 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `mqa4` | func | 1526 | `(i32 i32) -> (i32)` |
| `BrKX` | func | 1485 | `(i32 i32 i32) -> (i32)` |
| `LR8O` | func | 2812 | `(i32) -> (i32)` |
| `aPAh` | func | 2909 | `(i32 i32) -> ()` |
| `MiZL` | func | 3490 | `(i32) -> (i32 i32)` |
| `porw` | func | 1990 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `TuAG` | func | 766 | `(i32 i32) -> (i32)` |
| `El9T` | func | 3686 | `(f64) -> (f64)` |
| `j51D` | func | 1782 | `(i32 f64) -> (f64)` |
| `ExFm` | func | 2847 | `(i32) -> (i32)` |
| `Vnen` | func | 1431 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Iwim` | func | 3201 | `(i32) -> (i32)` |
| `DL5N` | func | 2898 | `(i32 i32) -> (i32)` |
| `OIob` | func | 2957 | `() -> (i32)` |
| `ip84` | func | 811 | `(i32 i32) -> (i32)` |
| `x4iA` | func | 2869 | `(i32) -> (i32)` |
| `LyhA` | func | 3486 | `(i32) -> (i32 i32)` |
| `KLmA` | func | 892 | `(i32 i32 i32 i32) -> (i32)` |
| `bBFQ` | func | 3611 | `() -> ()` |
| `dmk3` | func | 1713 | `(i32 i32 i32 i32) -> ()` |
| `bldb` | func | 3701 | `(i32) -> ()` |
| `njTR` | func | 2956 | `(i32) -> ()` |
| `fx0B` | func | 2862 | `(i32) -> (i32)` |
| `oF6w` | func | 2343 | `(i32 f64) -> (i32)` |
| `qxJ8` | func | 1873 | `(i32 f64 f64 f64) -> (i32)` |
| `AO8v` | func | 1747 | `(i32 i32) -> (i32)` |
| `tGrM` | func | 1734 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fAwB` | func | 898 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `jk9J` | func | 3465 | `(i32 i32 i32) -> (i32 i32)` |
| `B1sc` | func | 3609 | `(i32) -> ()` |
| `aKKK` | func | 1550 | `(i32) -> ()` |
| `u6kF` | func | 3690 | `() -> (i32)` |
| `q0S7` | func | 2865 | `(i32) -> (i32)` |
| `LXq8` | func | 1097 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `a7jY` | func | 2883 | `(i32 i32 i32) -> (i32)` |
| `qkNw` | func | 3209 | `(i32) -> (i32)` |
| `wBKA` | func | 2870 | `(i32) -> (i32)` |
| `TGcy` | func | 2994 | `(i32 i32) -> ()` |
| `tXKr` | func | 863 | `(i32 i32) -> (i32)` |
| `LTSB` | func | 1693 | `(i32) -> (i32)` |
| `yxBV` | func | 3478 | `(i32 i32) -> (i32 i32)` |
| `RARC` | func | 3691 | `() -> (i32)` |
| `aeBV` | func | 2614 | `(i32 f64) -> (i32)` |
| `XgJ9` | func | 2906 | `(i32) -> (i32)` |
| `vXCL` | func | 1947 | `(i32) -> ()` |
| `SzO1` | func | 2888 | `(i32) -> (i32)` |
| `mLXQ` | func | 1842 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `P0gS` | func | 3658 | `() -> (f64)` |
| `GPCX` | func | 2885 | `(i32) -> (i32)` |
| `fJIX` | func | 3227 | `(i32) -> (i32)` |
| `Tth2` | func | 1024 | `(i32 i32) -> (i32)` |
| `jlFF` | func | 3275 | `(i32) -> (i32)` |
| `kGqJ` | func | 1643 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `gKs7` | global | 2 | `` |
| `jOjZ` | func | 2489 | `(i32 i32) -> (i32)` |
| `IbJe` | func | 3475 | `(i32 i32) -> (i32 i32)` |
| `Smbw` | func | 2360 | `(i32 f64 f64 f64) -> (i32)` |
| `RZEF` | func | 3087 | `(i32 i32) -> ()` |
| `jPXu` | func | 555 | `(i32 f64 i32) -> (i32)` |
| `h8Kd` | func | 3439 | `(i32 i32 i32 i32) -> (i32)` |
| `iOGa` | func | 1927 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nwta` | func | 2190 | `(i32 i32) -> (i32)` |
| `zahJ` | func | 1619 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rA8c` | func | 1465 | `(i32 i32 i32) -> ()` |
| `yOP0` | func | 2170 | `(i32 i32 f64 f64 f64) -> ()` |
| `v7jS` | global | 1 | `` |
| `BV5g` | func | 3465 | `(i32 i32 i32) -> (i32 i32)` |
| `DHif` | func | 3664 | `(i32) -> ()` |
| `oDEh` | func | 2117 | `() -> (i32)` |
| `NCTj` | func | 1792 | `(i32 i32 i32) -> (i32)` |
| `CEjI` | func | 852 | `(i32) -> (i32)` |
| `jUBm` | func | 1856 | `(i32 i32) -> (i32)` |
| `oSN1` | func | 1763 | `(i32 i32) -> (i32)` |
| `k9oP` | func | 3538 | `(i32 i32 i32) -> (i32)` |
| `e24h` | func | 3487 | `(i32) -> (i32 i32)` |
| `ZegD` | func | 3472 | `(i32 i32) -> (i32 i32)` |
| `Joxt` | func | 2899 | `(i32 i32) -> (i32)` |
| `uL6J` | func | 2886 | `(i32) -> (i32)` |
| `isC9` | func | 2055 | `(i32 i32) -> (i32)` |
| `X4bx` | func | 2868 | `(i32) -> (i32)` |
| `gOUT` | func | 3445 | `(i32 i32) -> ()` |
| `hPM0` | func | 2254 | `(i32) -> (i32)` |
| `KcxM` | func | 2454 | `(i32) -> (i32)` |
| `AtFL` | func | 3432 | `(i32 i32) -> (i32)` |
| `rAbb` | func | 2273 | `(i32 i32 i32 i32) -> ()` |
| `CP5q` | func | 1780 | `(i32 i32) -> (i32)` |
| `QPXl` | func | 2861 | `(i32) -> (f64)` |
| `jvDE` | func | 3465 | `(i32 i32 i32) -> (i32 i32)` |
| `ThOs` | func | 2380 | `(i32 i32) -> ()` |
| `DjIc` | func | 1009 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `VtQe` | func | 1915 | `(i32 i32 i32 i32) -> (i32)` |
| `AYSR` | func | 3476 | `(i32 i32) -> (i32 i32)` |
| `PODM` | func | 3599 | `(i32 i32 i32) -> ()` |
| `lpkk` | func | 2177 | `(i32 i32) -> ()` |
| `wzUL` | func | 1815 | `(i32 i32 i32 i32) -> (i32)` |
| `feZN` | func | 3465 | `(i32 i32 i32) -> (i32 i32)` |
| `TZTz` | func | 1648 | `(i32 i32) -> (i32)` |
| `BKGp` | func | 2974 | `(i32) -> ()` |
| `sdfE` | func | 2995 | `() -> (i32)` |
| `PIBE` | func | 3502 | `() -> (i32 i32)` |
| `jp9f` | func | 1315 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 895 · max 895
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2536256, `i32` = i32.const 2537172

## Functions

- 3,307 bodies · 4,606,113 code bytes · avg 1.4 KB
- instruction scan: 3,307 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 181 |
| <= 64 bytes | 117 |
| <= 128 bytes | 297 |
| <= 256 bytes | 435 |
| <= 512 bytes | 760 |
| <= 1024 bytes | 676 |
| <= 2048 bytes | 462 |
| <= 4096 bytes | 197 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 197,985 | 89,641 | local.get×26375, i32.const×9892, i32.load×5665, local.set×4863, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 108,509 | 52,390 | local.get×14802, i32.const×6177, i32.add×3116, local.set×2967, i32.load×2908 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 100,397 | 44,623 | local.get×13503, i32.const×5481, local.set×2425, i32.load×2104, i32.add×2046 |
| 3 | `(i32 i32 i32) -> ()` | 68 | 35,508 | 15,855 | local.get×4526, i32.const×2181, i32.load×975, i32.add×734, local.tee×707 |
| 4 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,885 | 19,789 | local.get×5151, i32.const×2295, local.tee×1171, i32.add×1057, local.set×1016 |
| 6 | `(i32 i32) -> ()` | 104 | 32,826 | 15,160 | local.get×4212, i32.const×1457, local.set×902, local.tee×822, i32.load×761 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 30,445 | 14,356 | local.get×4095, i32.const×1804, local.set×835, br_if×631, i32.load×599 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 21,569 | 10,227 | local.get×2475, i32.load×1198, i32.const×1089, local.tee×1018, end×767 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,110 | 9,063 | local.get×3344, i32.const×1064, i64.store×948, i32.store×707, i64.const×577 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 21 | `(i32 i32) -> ()` | 96 | 32,051 | 14,958 | local.get×4520, i32.const×1920, i32.add×766, local.set×694, i32.load×677 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 39 | `(i32 i32 i32 i32) -> (i32)` | 176 | 35,272 | 15,765 | local.get×4536, i32.const×1748, local.set×873, i32.load×770, br_if×742 |
| 54 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,008 | 14,584 | local.get×4175, i32.const×2090, i32.add×840, local.set×823, end×645 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 220 | `(i32 i32) -> ()` | 10 | 36,319 | 17,543 | local.get×6222, i32.load×1717, i32.const×1299, end×1113, i32.add×993 |
| 242 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 800 | `(i32 i32 i32 i32) -> ()` | 73 | 31,283 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1028 | `(i32 i32) -> (i32)` | 70 | 24,861 | 9,872 | local.get×3026, i32.const×1209, i64.store×652, local.set×489, i32.load×441 |
| 1793 | `(i32 i32) -> (i32)` | 178 | 54,598 | 19,739 | local.get×6604, i32.const×2530, i64.store×1976, i64.load×1096, i64.const×1095 |
| 2238 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2945 | `(i32 i32) -> ()` | 404 | 144,216 | 64,813 | local.get×18589, i32.const×8105, local.set×3858, i32.load×3157, end×2814 |
| 3249 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3271 | `(i32 i32) -> ()` | 146 | 34,294 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDista
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 617,079 |
| `i32.const` | 259,809 |
| `local.tee` | 112,666 |
| `local.set` | 108,854 |
| `i32.load` | 104,604 |
| `i32.add` | 98,789 |
| `end` | 90,209 |
| `br_if` | 72,588 |
| `i32.store` | 52,575 |
| `block` | 42,185 |
| `i64.store` | 37,876 |
| `i64.const` | 35,831 |
| `if` | 34,659 |
| `call` | 34,649 |
| `i64.load` | 28,028 |
| `i32.sub` | 27,524 |
| `br` | 26,353 |
| `i32.eqz` | 21,911 |
| `select` | 19,701 |
| `i32.and` | 18,834 |
| `i32.load8_u` | 18,615 |
| `i32.shl` | 18,220 |
| `i32.ne` | 18,053 |
| `i32.eq` | 15,885 |
| `i32.store8` | 15,213 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,307/3,307 (degraded: 0)
