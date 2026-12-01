# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `pvr3rl.a3e107be` · analyzed 2026-12-02T00:22:27+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.f7fb30852180782be668.wasm
> 5,569,701 bytes (5.3 MB) · sha256 `0b3797c7a18b4853…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,391,444 → 5,569,701 bytes (+178,257)
- defined functions 3,102 → 3,178
- imported functions 394 → 396
- code bytes 4,284,300 → 4,433,064
- data bytes 1,059,596 → 1,088,741
- name-section module id `ee48c9cdda36b37a.12644` → `f4a4ce6d672df217.12782`
- import signatures: +1 × `(i32 i32 i32 i32) -> (i32)`; +1 × `(i32 i32 i32 i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `bloxd-client-wasm: the WebGPU device after the loss is on a `; `bloxdFragmentBlockPositionposition: vec3f, normal: vec3fblox`; `if (CANVAS_ALPHA_ONE) { colour.a = select(1.0, clamp(bloxdSp`; `return vec4f(vec3f(earthSkyStars(input.worldPosition - sky.v`; `targetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientm`
- removed embedded strings: `                                                            `; `DEEJJJJJJHHHHEEEHHHHHHEDDDDDDDDDDDEEEEEEEEEEEEEEEEEEEEEEEEEE`; `fn vs_mesh_004c8020053(@location(0) position: vec3f, @locati`; `fn vs_mesh_004c8020073(@location(0) position: vec3f, @locati`; `packLightLevels.rgb, packLightLevels.w, frame.uAmbientLightC`; `targetcolourmaxUpSpeedforceinclinationazimuthturbiditylumina`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,178 / 396 |
| Exports / imports | 172 / 397 |
| Code bytes (function bodies) | 4,433,064 (4.2 MB) |
| Total local variables | 33,958 |
| Instructions (scanable bodies) | 2,072,614 |
| Data segments / bytes | 3,616 / 1,088,741 |
| Element segments / entries | 1 / 862 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `f4a4ce6d672df217.12782` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,599 | 185 |
| 2 | import | 4,770 | 397 |
| 3 | function | 3,237 | 3178 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,731 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,438,885 | 3178 |
| 11 | data | 1,117,998 | 3616 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

397 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ruY0.d1ow` | memory | `[128..14648]` |
| 0 | `ruY0.gypq` | func | `(i32) -> (i32)` |
| 1 | `ruY0.qfQw` | func | `(i32) -> (f64)` |
| 2 | `ruY0.SoU3` | func | `() -> (i32)` |
| 3 | `ruY0.VKv3` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `ruY0.XiZf` | func | `(i32) -> ()` |
| 5 | `ruY0.Dxgj` | func | `(i32 i32) -> (i32)` |
| 6 | `ruY0.iQj7` | func | `(i32) -> (i32)` |
| 7 | `ruY0.iYNc` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `ruY0.tyJK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `ruY0.bzQs` | func | `(i32) -> (i32)` |
| 10 | `ruY0.kllA` | func | `(i32 i32) -> ()` |
| 11 | `ruY0.tgW4` | func | `(i32 i32) -> ()` |
| 12 | `ruY0.Jbsw` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `ruY0.ObkJ` | func | `(i32 i32) -> (i32)` |
| 14 | `ruY0.SJJB` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `ruY0.Njyx` | func | `(i32) -> (i32)` |
| 16 | `ruY0.n61T` | func | `(i32 i32) -> (i32)` |
| 17 | `ruY0.VXLw` | func | `(i32 i32) -> (i32)` |
| 18 | `ruY0.xv3k` | func | `(i32 i32) -> ()` |
| 19 | `ruY0.Vkcv` | func | `(i32) -> (i32)` |
| 20 | `ruY0.quMD` | func | `(i32) -> (i32)` |
| 21 | `ruY0.OsfA` | func | `(i32) -> (i32)` |
| 22 | `ruY0.EKoA` | func | `(i32 i32) -> (i32)` |
| 23 | `ruY0.KM5L` | func | `(i32 i32 i32) -> ()` |
| 24 | `ruY0.aXl0` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `ruY0.LI3f` | func | `(i32) -> (i32)` |
| 26 | `ruY0.x7l4` | func | `(i32 i32) -> (i32)` |
| 27 | `ruY0.EuES` | func | `(i32 i32) -> ()` |
| 28 | `ruY0.yAyw` | func | `(i32) -> (i32)` |
| 29 | `ruY0.RYue` | func | `(i32) -> (i32)` |
| 30 | `ruY0.ek3y` | func | `(i32) -> (i32)` |
| 31 | `ruY0.TEYc` | func | `(i32) -> (i32)` |
| 32 | `ruY0.hfqD` | func | `(i32) -> (i32)` |
| 33 | `ruY0.zoqE` | func | `(i32 i32 i32) -> ()` |
| 34 | `ruY0.QkYM` | func | `(i32 i32) -> (i32)` |
| 35 | `ruY0.tWYM` | func | `(i32) -> (i32)` |
| 36 | `ruY0.L5Uq` | func | `(i32) -> (i32)` |
| 37 | `ruY0.px6L` | func | `(i32) -> ()` |
| 38 | `ruY0.k0d3` | func | `(i32) -> (i32)` |
| 39 | `ruY0.YFlM` | func | `(i32) -> (i32)` |
| 40 | `ruY0.swyk` | func | `(i32) -> ()` |
| 41 | `ruY0.K47v` | func | `(i32 i32) -> (i32)` |
| 42 | `ruY0.Zr7J` | func | `(i32) -> ()` |
| 43 | `ruY0.Ds7Q` | func | `(i32 i32) -> ()` |
| 44 | `ruY0.bcIg` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `ruY0.y33Y` | func | `(i32) -> ()` |
| 46 | `ruY0.zRbR` | func | `(i32) -> ()` |
| 47 | `ruY0.xHR4` | func | `() -> (i32)` |
| 48 | `ruY0.CWoT` | func | `(i32 i32) -> (i32)` |
| 49 | `ruY0.pgI5` | func | `(i32 i32) -> (i32)` |
| 50 | `ruY0.TgTu` | func | `(i32) -> (i32)` |
| 51 | `ruY0.SlW0` | func | `(i32) -> (i32)` |
| 52 | `ruY0.P97V` | func | `(i32) -> (i32)` |
| 53 | `ruY0.zvxM` | func | `(i32) -> (i32)` |
| 54 | `ruY0.kSXr` | func | `(i32) -> ()` |
| 55 | `ruY0.mdpy` | func | `(i32 i32) -> (i32)` |
| 56 | `ruY0.HrfX` | func | `(i32) -> (i32)` |
| 57 | `ruY0.FjxQ` | func | `(i32 i32) -> ()` |
| 58 | `ruY0.FS2P` | func | `(i32 i32) -> (i32)` |
| 59 | `ruY0.MMrh` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `ruY0.yDaB` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `ruY0.c0J0` | func | `(i32) -> (i32)` |
| 62 | `ruY0.Cm1P` | func | `(i32 i32 i32 i32) -> (i32)` |
| 63 | `ruY0.obAo` | func | `(i32 i32 i32) -> ()` |
| 64 | `ruY0.wtgV` | func | `(i32 i32) -> ()` |
| 65 | `ruY0.eL2b` | func | `(i32) -> (i32)` |
| 66 | `ruY0.xR5h` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 67 | `ruY0.Vkb6` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 68 | `ruY0.vdes` | func | `(i32) -> ()` |
| 69 | `ruY0.USTe` | func | `(i32 i32 i32) -> ()` |
| 70 | `ruY0.sImQ` | func | `(i32 i32) -> ()` |
| 71 | `ruY0.kAi7` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 72 | `ruY0.pxyF` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `ruY0.NSxp` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 74 | `ruY0.rd5X` | func | `(i32 i32 f64) -> ()` |
| 75 | `ruY0.gr4Y` | func | `(i32) -> (i32)` |
| 76 | `ruY0.LZNP` | func | `(i32 i32) -> ()` |
| 77 | `ruY0.PChU` | func | `(i32 i32 i32) -> ()` |
| 78 | `ruY0.IitI` | func | `(i32 i32 i32 i32) -> ()` |
| 79 | `ruY0.ToEB` | func | `(i32 i32) -> ()` |
| 80 | `ruY0.UnL0` | func | `(i32 i32 i32) -> ()` |
| 81 | `ruY0.yqHo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 82 | `ruY0.QI7t` | func | `(i32) -> ()` |
| 83 | `ruY0.Yivz` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 84 | `ruY0.Rqmp` | func | `(i32 i32 i32) -> ()` |
| 85 | `ruY0.zHqL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `ruY0.tmD6` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `ruY0.iKfC` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 88 | `ruY0.DX7A` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 89 | `ruY0.AXrW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `ruY0.CPaH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 91 | `ruY0.Cmnl` | func | `(i32 i32 i32) -> ()` |
| 92 | `ruY0.sD6B` | func | `(i32) -> ()` |
| 93 | `ruY0.iXbs` | func | `(i32) -> (i32)` |
| 94 | `ruY0.gxii` | func | `(i32 i32) -> (i32)` |
| 95 | `ruY0.pBz0` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `ruY0.rk8w` | func | `(i32 i32 i32) -> ()` |
| 97 | `ruY0.gvLv` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `ruY0.iWkT` | func | `() -> (f64)` |
| 99 | `ruY0.ItUv` | func | `() -> (f64)` |
| 100 | `ruY0.lX1N` | func | `(i32 i32) -> ()` |
| 101 | `ruY0.nS0l` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `ruY0.rOWG` | func | `(i32) -> (i32)` |
| 103 | `ruY0.pcfV` | func | `(i32) -> (i32)` |
| 104 | `ruY0.iCyb` | func | `() -> (i32)` |
| 105 | `ruY0.Reo0` | func | `() -> (i32)` |
| 106 | `ruY0.akoT` | func | `() -> (i32)` |
| 107 | `ruY0.eAGm` | func | `() -> (i32)` |
| 108 | `ruY0.liGJ` | func | `(i32 i32) -> (i32)` |
| 109 | `ruY0.yNrp` | func | `(i32) -> ()` |
| 110 | `ruY0.RFhK` | func | `(i32) -> (i32)` |
| 111 | `ruY0.zt7m` | func | `(i32 i32) -> (i32)` |
| 112 | `ruY0.LyRK` | func | `() -> (f64)` |
| 113 | `ruY0.V9o0` | func | `(i32) -> (i32)` |
| 114 | `ruY0.JQZR` | func | `(i32 i32) -> ()` |
| 115 | `ruY0.cxVu` | func | `(i32 i32) -> ()` |
| 116 | `ruY0.yt55` | func | `(i32 i32) -> ()` |
| 117 | `ruY0.ZKk9` | func | `(i32 f32) -> ()` |
| 118 | `ruY0.nnqU` | func | `(i32 f32) -> ()` |
| 119 | `ruY0.Scxp` | func | `(i32 i32) -> ()` |
| 120 | `ruY0.IpOR` | func | `(i32 i32) -> ()` |
| 121 | `ruY0.mxqe` | func | `(i32 i32) -> ()` |
| 122 | `ruY0.hHtR` | func | `(i32 i32) -> ()` |
| 123 | `ruY0.fIi5` | func | `(i32 i32 i32) -> ()` |
| 124 | `ruY0.pPti` | func | `(i32 i32) -> (i32)` |
| 125 | `ruY0.HW19` | func | `(i32 i32) -> ()` |
| 126 | `ruY0.mEJm` | func | `(i32 i32) -> ()` |
| 127 | `ruY0.IWmS` | func | `(i32 i32) -> ()` |
| 128 | `ruY0.kjd3` | func | `(i32 i32) -> ()` |
| 129 | `ruY0.ECA7` | func | `(i32 f64) -> ()` |
| 130 | `ruY0.kfEQ` | func | `(i32 f64) -> ()` |
| 131 | `ruY0.K0V5` | func | `(i32 i32) -> ()` |
| 132 | `ruY0.Kxia` | func | `(i32 i32 i32) -> ()` |
| 133 | `ruY0.QER0` | func | `(i32 i32) -> ()` |
| 134 | `ruY0.Wf5O` | func | `(i32 i32) -> (i32)` |
| 135 | `ruY0.krWq` | func | `(i32 i32 i32) -> ()` |
| 136 | `ruY0.kkVT` | func | `(i32 i32 i32) -> ()` |
| 137 | `ruY0.hJx6` | func | `(i32 i32) -> (i32)` |
| 138 | `ruY0.cM9C` | func | `(i32 i32) -> (i32)` |
| 139 | `ruY0.nctI` | func | `(i32 i32 i32) -> ()` |
| 140 | `ruY0.N3SE` | func | `(i32 i32 i32) -> ()` |
| 141 | `ruY0.OwFD` | func | `(i32 i32) -> (i32)` |
| 142 | `ruY0.BrQ9` | func | `(i32) -> (i32)` |
| 143 | `ruY0.KIRO` | func | `(i32) -> (i32)` |
| 144 | `ruY0.p0qb` | func | `(i32 i32) -> ()` |
| 145 | `ruY0.Y73Q` | func | `(i32 i32) -> ()` |
| 146 | `ruY0.piCw` | func | `(i32 i32) -> ()` |
| 147 | `ruY0.iBSB` | func | `(i32 i32) -> ()` |
| 148 | `ruY0.pLoz` | func | `(i32 i32) -> ()` |
| 149 | `ruY0.Px1F` | func | `(i32 i32) -> ()` |
| 150 | `ruY0.Htop` | func | `(i32 i32) -> ()` |
| 151 | `ruY0.k7cs` | func | `(i32 f64) -> ()` |
| 152 | `ruY0.U5S6` | func | `(i32 i32) -> ()` |
| 153 | `ruY0.aC5z` | func | `(i32 i32) -> ()` |
| 154 | `ruY0.knwX` | func | `(i32 i32) -> ()` |
| 155 | `ruY0.wo1b` | func | `(i32 i32) -> ()` |
| 156 | `ruY0.qusQ` | func | `(i32 i32) -> ()` |
| 157 | `ruY0.fQWV` | func | `(i32 i32) -> ()` |
| 158 | `ruY0.IxRQ` | func | `(i32 i32) -> ()` |
| 159 | `ruY0.C188` | func | `(i32 i32) -> ()` |
| 160 | `ruY0.SCgN` | func | `(i32 i32) -> ()` |
| 161 | `ruY0.vjcn` | func | `(i32 i32 i32) -> ()` |
| 162 | `ruY0.f534` | func | `(i32 i32 i32) -> ()` |
| 163 | `ruY0.RTAC` | func | `(i32 i32) -> (i32)` |
| 164 | `ruY0.Skt1` | func | `(i32 i32) -> (i32)` |
| 165 | `ruY0.pE7b` | func | `(i32 i32) -> ()` |
| 166 | `ruY0.cOv9` | func | `(i32 i32) -> ()` |
| 167 | `ruY0.Jwff` | func | `(i32 f64) -> ()` |
| 168 | `ruY0.ojWj` | func | `(i32 i32) -> ()` |
| 169 | `ruY0.gear` | func | `(i32 i32) -> ()` |
| 170 | `ruY0.rNuX` | func | `(i32 i32) -> ()` |
| 171 | `ruY0.bV85` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 172 | `ruY0.WrvC` | func | `(i32 f64) -> ()` |
| 173 | `ruY0.GLJC` | func | `(i32 f64) -> ()` |
| 174 | `ruY0.PfvN` | func | `(i32 f64) -> ()` |
| 175 | `ruY0.vCGR` | func | `(i32 f64) -> ()` |
| 176 | `ruY0.e61l` | func | `(i32 i32) -> ()` |
| 177 | `ruY0.UQP8` | func | `(i32 i32) -> ()` |
| 178 | `ruY0.TMdv` | func | `(i32 i32) -> ()` |
| 179 | `ruY0.tWll` | func | `(i32 i32) -> ()` |
| 180 | `ruY0.kdj7` | func | `(i32 i32) -> ()` |
| 181 | `ruY0.kKmM` | func | `(i32 i32 i32) -> ()` |
| 182 | `ruY0.Wooc` | func | `(i32 i32) -> ()` |
| 183 | `ruY0.e9BF` | func | `(i32 f32) -> ()` |
| 184 | `ruY0.wQFC` | func | `(i32 i32) -> ()` |
| 185 | `ruY0.aUbV` | func | `(i32 i32) -> ()` |
| 186 | `ruY0.VLPd` | func | `(i32 i32) -> ()` |
| 187 | `ruY0.BU3e` | func | `(i32 i32) -> ()` |
| 188 | `ruY0.R2xZ` | func | `(i32 i32) -> ()` |
| 189 | `ruY0.jfwL` | func | `(i32 i32) -> ()` |
| 190 | `ruY0.mbSh` | func | `(i32 i32) -> ()` |
| 191 | `ruY0.qHCa` | func | `(i32 i32) -> ()` |
| 192 | `ruY0.ym5Y` | func | `(i32 i32) -> ()` |
| 193 | `ruY0.m9gG` | func | `(i32 i32) -> ()` |
| 194 | `ruY0.Pl29` | func | `(i32 i32) -> ()` |
| 195 | `ruY0.chnJ` | func | `(i32 i32) -> ()` |
| 196 | `ruY0.CY5w` | func | `(i32 i32) -> (i32)` |
| 197 | `ruY0.tgx5` | func | `(i32 i32 i32 i32) -> ()` |
| 198 | `ruY0.B3sr` | func | `(i32 i32) -> ()` |
| 199 | `ruY0.pHqp` | func | `(i32 i32 i32) -> ()` |
| 200 | `ruY0.Wm6W` | func | `(i32 i32) -> (i32)` |
| 201 | `ruY0.uVZe` | func | `(i32) -> (i32)` |
| 202 | `ruY0.epMI` | func | `(i32 i32) -> ()` |
| 203 | `ruY0.tHTL` | func | `(i32 i32) -> ()` |
| 204 | `ruY0.JkBM` | func | `(i32 i32) -> ()` |
| 205 | `ruY0.egDH` | func | `(i32 i32) -> ()` |
| 206 | `ruY0.q2vn` | func | `(i32 i32) -> ()` |
| 207 | `ruY0.zgnO` | func | `(i32 i32) -> ()` |
| 208 | `ruY0.HCmX` | func | `(i32 i32) -> ()` |
| 209 | `ruY0.fMMf` | func | `(i32 i32) -> ()` |
| 210 | `ruY0.w2KI` | func | `(i32) -> (i32)` |
| 211 | `ruY0.tNUB` | func | `(i32 i32 i32) -> ()` |
| 212 | `ruY0.hYdX` | func | `(i32 i32) -> ()` |
| 213 | `ruY0.L9WJ` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `ruY0.j79U` | func | `(i32 i32) -> ()` |
| 215 | `ruY0.DxgO` | func | `(i32) -> ()` |
| 216 | `ruY0.L8cS` | func | `(i32 i32) -> ()` |
| 217 | `ruY0.dBJK` | func | `(i32) -> (i32)` |
| 218 | `ruY0.uibt` | func | `(i32 i32 i32) -> ()` |
| 219 | `ruY0.vMR6` | func | `(i32 i32) -> ()` |
| 220 | `ruY0.dX5Z` | func | `(i32 i32) -> ()` |
| 221 | `ruY0.pA3O` | func | `(i32 i32) -> ()` |
| 222 | `ruY0.hLdC` | func | `(i32 i32) -> ()` |
| 223 | `ruY0.trT2` | func | `(i32 i32) -> (i32)` |
| 224 | `ruY0.rb9n` | func | `(i32 i32) -> ()` |
| 225 | `ruY0.tpvi` | func | `(i32 i32) -> ()` |
| 226 | `ruY0.lVxV` | func | `(i32 i32) -> ()` |
| 227 | `ruY0.E4dz` | func | `(i32 i32) -> ()` |
| 228 | `ruY0.anup` | func | `(i32 i32) -> ()` |
| 229 | `ruY0.XfW9` | func | `(i32 i32) -> ()` |
| 230 | `ruY0.RgsC` | func | `(i32 i32) -> ()` |
| 231 | `ruY0.Zr3W` | func | `(i32 i32 f64 f64) -> (i32)` |
| 232 | `ruY0.O5BH` | func | `(i32) -> (i32)` |
| 233 | `ruY0.MO1p` | func | `(i32) -> ()` |
| 234 | `ruY0.BMLU` | func | `(i32 f64) -> ()` |
| 235 | `ruY0.SyJ9` | func | `(i32 i32) -> ()` |
| 236 | `ruY0.UqCs` | func | `(i32 i32) -> ()` |
| 237 | `ruY0.yYWP` | func | `(i32 i32 i32) -> ()` |
| 238 | `ruY0.ZuSQ` | func | `(i32 i32) -> (i32)` |
| 239 | `ruY0.hZhn` | func | `(i32 i32) -> ()` |
| 240 | `ruY0.voE0` | func | `(i32 i32) -> ()` |
| 241 | `ruY0.qPWR` | func | `(i32 i32) -> ()` |
| 242 | `ruY0.fCxx` | func | `(i32 i32 i32) -> ()` |
| 243 | `ruY0.AGTI` | func | `(i32 i32) -> ()` |
| 244 | `ruY0.Qi2n` | func | `(i32 i32) -> ()` |
| 245 | `ruY0.R6Hu` | func | `(i32 i32) -> ()` |
| 246 | `ruY0.Dy3b` | func | `(i32 i32 i32) -> ()` |
| 247 | `ruY0.MuvQ` | func | `(i32 i32) -> ()` |
| 248 | `ruY0.zySI` | func | `(i32 i32) -> ()` |
| 249 | `ruY0.lq6A` | func | `(i32 i32 i32) -> ()` |
| 250 | `ruY0.lRke` | func | `(i32 i32) -> (i32)` |
| 251 | `ruY0.bUAi` | func | `(i32 i32) -> ()` |
| 252 | `ruY0.hSsJ` | func | `(i32 i32 i32) -> ()` |
| 253 | `ruY0.CDlL` | func | `(i32 i32) -> ()` |
| 254 | `ruY0.YsCs` | func | `(i32 f64) -> ()` |
| 255 | `ruY0.EhUw` | func | `(i32 i32) -> ()` |
| 256 | `ruY0.C538` | func | `(i32 f64) -> ()` |
| 257 | `ruY0.inaQ` | func | `(i32 i32 i32) -> ()` |
| 258 | `ruY0.HRlt` | func | `(i32 i32) -> ()` |
| 259 | `ruY0.zHuf` | func | `(i32 i32 i32) -> ()` |
| 260 | `ruY0.NYGZ` | func | `(i32 i32) -> ()` |
| 261 | `ruY0.hU5X` | func | `(i32 i32) -> ()` |
| 262 | `ruY0.YCRS` | func | `(i32 i32) -> ()` |
| 263 | `ruY0.spwR` | func | `(i32 i32 i32) -> ()` |
| 264 | `ruY0.gG9S` | func | `(i32 i32) -> ()` |
| 265 | `ruY0.IN04` | func | `(i32 i32) -> ()` |
| 266 | `ruY0.OGqU` | func | `(i32 i32) -> ()` |
| 267 | `ruY0.ocqp` | func | `(i32 i32) -> ()` |
| 268 | `ruY0.yrLl` | func | `(i32 f32) -> ()` |
| 269 | `ruY0.uaG9` | func | `(i32 f32) -> ()` |
| 270 | `ruY0.MOfI` | func | `(i32 i32) -> ()` |
| 271 | `ruY0.Zp1X` | func | `(i32 i32) -> ()` |
| 272 | `ruY0.lYNK` | func | `(i32 i32) -> ()` |
| 273 | `ruY0.sQeT` | func | `(i32 i32) -> ()` |
| 274 | `ruY0.mxkm` | func | `(i32 i32) -> ()` |
| 275 | `ruY0.sOps` | func | `(i32 i32) -> ()` |
| 276 | `ruY0.b5eM` | func | `(i32 i32) -> ()` |
| 277 | `ruY0.N5iX` | func | `(i32 i32) -> ()` |
| 278 | `ruY0.OAYR` | func | `(i32 i32) -> ()` |
| 279 | `ruY0.ItTs` | func | `(i32 i32) -> ()` |
| 280 | `ruY0.I43y` | func | `(i32 i32) -> ()` |
| 281 | `ruY0.uI65` | func | `(i32 i32) -> ()` |
| 282 | `ruY0.hP1i` | func | `(i32 i32) -> ()` |
| 283 | `ruY0.poNl` | func | `(i32 i32) -> ()` |
| 284 | `ruY0.DrVO` | func | `(i32 i32) -> ()` |
| 285 | `ruY0.UKPM` | func | `(i32 i32) -> ()` |
| 286 | `ruY0.N2j9` | func | `(i32 i32) -> ()` |
| 287 | `ruY0.oB6y` | func | `(i32 i32) -> ()` |
| 288 | `ruY0.qLVr` | func | `(i32 i32 i32) -> ()` |
| 289 | `ruY0.hoVB` | func | `(i32 i32 i32) -> ()` |
| 290 | `ruY0.rOEs` | func | `(i32 i32) -> ()` |
| 291 | `ruY0.vNeD` | func | `(i32 i32) -> ()` |
| 292 | `ruY0.LIqq` | func | `(i32 i32) -> ()` |
| 293 | `ruY0.fNve` | func | `(i32 i32) -> ()` |
| 294 | `ruY0.TKgv` | func | `(i32 i32) -> ()` |
| 295 | `ruY0.hd2G` | func | `(i32 i32) -> ()` |
| 296 | `ruY0.W3re` | func | `(i32 i32) -> ()` |
| 297 | `ruY0.xl6T` | func | `(i32 i32) -> ()` |
| 298 | `ruY0.MtDr` | func | `(i32 i32) -> ()` |
| 299 | `ruY0.Uneo` | func | `(i32 i32) -> ()` |
| 300 | `ruY0.QqCd` | func | `(i32 i32) -> ()` |
| 301 | `ruY0.yTzk` | func | `(i32 i32) -> (i32)` |
| 302 | `ruY0.oX32` | func | `(i32 i32) -> ()` |
| 303 | `ruY0.QB4i` | func | `(i32 i32 i32) -> ()` |
| 304 | `ruY0.R6iX` | func | `(i32 i32) -> ()` |
| 305 | `ruY0.bveV` | func | `(i32 i32) -> ()` |
| 306 | `ruY0.ELQI` | func | `(i32 i32) -> ()` |
| 307 | `ruY0.mCht` | func | `(i32 i32 i32) -> ()` |
| 308 | `ruY0.OQkt` | func | `(i32 i32) -> (i32)` |
| 309 | `ruY0.FuYt` | func | `(i32 i32 i32) -> ()` |
| 310 | `ruY0.QrRb` | func | `(i32 i32 i32) -> ()` |
| 311 | `ruY0.c8g1` | func | `(i32 i32) -> ()` |
| 312 | `ruY0.vCoY` | func | `(i32 i32) -> ()` |
| 313 | `ruY0.qhA4` | func | `(i32 i32) -> ()` |
| 314 | `ruY0.Ir67` | func | `(i32 i32) -> ()` |
| 315 | `ruY0.gzyo` | func | `(i32 i32) -> (i32)` |
| 316 | `ruY0.zRmt` | func | `(i32) -> (i32)` |
| 317 | `ruY0.JLWY` | func | `(i32) -> (i32)` |
| 318 | `ruY0.Y2Ij` | func | `(i32) -> (i32)` |
| 319 | `ruY0.xJGJ` | func | `(i32) -> (i32)` |
| 320 | `ruY0.c68m` | func | `(i32) -> (i32)` |
| 321 | `ruY0.YEkr` | func | `(i32) -> (i32)` |
| 322 | `ruY0.YZ2I` | func | `(i32) -> (i32)` |
| 323 | `ruY0.Rop5` | func | `(i32) -> (i32)` |
| 324 | `ruY0.S9g1` | func | `(i32) -> (i32)` |
| 325 | `ruY0.KUyZ` | func | `(i32) -> (i32)` |
| 326 | `ruY0.mBNg` | func | `(i32) -> (i32)` |
| 327 | `ruY0.dVSQ` | func | `(i32) -> (i32)` |
| 328 | `ruY0.gkvg` | func | `(i32) -> (i32)` |
| 329 | `ruY0.RaZl` | func | `(i32) -> (i32)` |
| 330 | `ruY0.kqBP` | func | `(i32) -> (f64)` |
| 331 | `ruY0.VVRt` | func | `(i32) -> (f64)` |
| 332 | `ruY0.W9up` | func | `(i32) -> (i32)` |
| 333 | `ruY0.EqWD` | func | `(i32) -> (f64)` |
| 334 | `ruY0.fjAU` | func | `(i32) -> (i32)` |
| 335 | `ruY0.E6eX` | func | `(i32) -> (i32)` |
| 336 | `ruY0.deoc` | func | `(i32) -> (i32)` |
| 337 | `ruY0.fyJb` | func | `(i32) -> (i32)` |
| 338 | `ruY0.vLEz` | func | `(i32) -> (i32)` |
| 339 | `ruY0.LSdE` | func | `(i32) -> (i32)` |
| 340 | `ruY0.JoQa` | func | `(i32) -> (i32)` |
| 341 | `ruY0.lNNF` | func | `(i32) -> (i32)` |
| 342 | `ruY0.o9S0` | func | `(i32) -> (i32)` |
| 343 | `ruY0.wsIf` | func | `(i32) -> (i32)` |
| 344 | `ruY0.XI3m` | func | `(i32) -> (i32)` |
| 345 | `ruY0.Jwg5` | func | `(i32) -> (i32)` |
| 346 | `ruY0.tvAj` | func | `(i32) -> (i32)` |
| 347 | `ruY0.uT9n` | func | `(i32 i32 i32) -> (i32)` |
| 348 | `ruY0.AmFO` | func | `() -> (i32)` |
| 349 | `ruY0.ZHpz` | func | `(i32 i32) -> ()` |
| 350 | `ruY0.sluK` | func | `(i32 i32 i32) -> ()` |
| 351 | `ruY0.AcNB` | func | `(i32 i32 i32) -> ()` |
| 352 | `ruY0.stDv` | func | `(i32 i32) -> (i32)` |
| 353 | `ruY0.JaOO` | func | `(i32) -> (i32)` |
| 354 | `ruY0.Nubg` | func | `(i32 i32 i32) -> (i32)` |
| 355 | `ruY0.iJMS` | func | `(i32) -> ()` |
| 356 | `ruY0.Dzp3` | func | `(i32) -> (i32)` |
| 357 | `ruY0.bSTK` | func | `(i32 i32) -> ()` |
| 358 | `ruY0.DTzU` | func | `(i32) -> (i32)` |
| 359 | `ruY0.NviE` | func | `(i32) -> (i32)` |
| 360 | `ruY0.eYQI` | func | `(i32) -> (i32)` |
| 361 | `ruY0.QDuP` | func | `(i32) -> (i32)` |
| 362 | `ruY0.fUL7` | func | `(i32) -> (i32)` |
| 363 | `ruY0.afmC` | func | `(i32 i32) -> ()` |
| 364 | `ruY0.lA2P` | func | `(i32 i32) -> ()` |
| 365 | `ruY0.U48g` | func | `(i32 i32) -> ()` |
| 366 | `ruY0.QYr5` | func | `(i32 i32) -> ()` |
| 367 | `ruY0.g8n2` | func | `(i32 i32) -> ()` |
| 368 | `ruY0.tpY1` | func | `(i32 i32) -> ()` |
| 369 | `ruY0.pb0w` | func | `(i32 i32) -> ()` |
| 370 | `ruY0.YlZD` | func | `(i32 i32 i32) -> ()` |
| 371 | `ruY0.udNc` | func | `(i32 i32) -> ()` |
| 372 | `ruY0.cPNF` | func | `(i32 i32) -> (i32)` |
| 373 | `ruY0.vtnh` | func | `(i32) -> (i32)` |
| 374 | `ruY0.dP7B` | func | `(i32) -> (i32)` |
| 375 | `ruY0.AiZ7` | func | `(i32 i32) -> ()` |
| 376 | `ruY0.Brny` | func | `(i32) -> (i32)` |
| 377 | `ruY0.rTL2` | func | `(i32 f64 f64) -> (i32)` |
| 378 | `ruY0.QKVN` | func | `(i32 i32 i32) -> (i32)` |
| 379 | `ruY0.b1nT` | func | `(i32 i32) -> ()` |
| 380 | `ruY0.uIkG` | func | `(i32) -> (i32)` |
| 381 | `ruY0.B9MH` | func | `(i32) -> (i32)` |
| 382 | `ruY0.e17q` | func | `(i32) -> (i32)` |
| 383 | `ruY0.zw9s` | func | `(i32) -> (i32)` |
| 384 | `ruY0.pg0T` | func | `(i32) -> (i32)` |
| 385 | `ruY0.w6sm` | func | `(i32) -> (i32)` |
| 386 | `ruY0.vBMD` | func | `(i32 i32) -> ()` |
| 387 | `ruY0.aNvQ` | func | `(i32 i32) -> (i32)` |
| 388 | `ruY0.gzP9` | func | `(i32 i32) -> (i32)` |
| 389 | `ruY0.M9PG` | func | `(i32 i32) -> (i32)` |
| 390 | `ruY0.CvZP` | func | `(i32 i32) -> (i32)` |
| 391 | `ruY0.yTJA` | func | `(i32 i32) -> (i32)` |
| 392 | `ruY0.mE4p` | func | `(i32 i32) -> (i32)` |
| 393 | `ruY0.nOCd` | func | `(f64) -> (i32)` |
| 394 | `ruY0.wPln` | func | `(i32 i32) -> (i32)` |
| 395 | `ruY0.QAUW` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `XzAR` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `kQ74` | func | 2779 | `(i32 i32) -> ()` |
| `NayS` | func | 3367 | `(i32) -> (i32 i32)` |
| `WwB6` | func | 1625 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `oXUY` | func | 2067 | `(i32 i32 i32 i32) -> (i32)` |
| `hpRD` | global | 2 | `` |
| `cCsu` | func | 1788 | `(i32 i32) -> (i32)` |
| `Ltfr` | func | 1871 | `(i32) -> ()` |
| `m4ac` | func | 1800 | `(i32 i32) -> ()` |
| `CvGm` | func | 1912 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `jmMA` | func | 1422 | `(i32 i32) -> (i32)` |
| `tnl1` | func | 1350 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `piFz` | func | 2747 | `(i32 i32) -> ()` |
| `UcGd` | func | 1461 | `(i32) -> (i32)` |
| `jqV9` | func | 2609 | `(i32 i32) -> (i32)` |
| `XFbd` | func | 1637 | `(i32) -> (i32)` |
| `oEyC` | func | 2461 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BZZf` | func | 2765 | `(i32) -> (i32)` |
| `C9ld` | func | 1690 | `(i32 i32) -> (i32)` |
| `cBSM` | func | 3349 | `(i32 i32) -> (i32 i32)` |
| `Ku75` | func | 1064 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WWZQ` | func | 2793 | `(i32) -> (i32)` |
| `kSCH` | func | 840 | `(i32 i32) -> (i32)` |
| `m8w1` | func | 3109 | `(i32) -> (i32)` |
| `Hdxt` | func | 2868 | `(i32) -> ()` |
| `Y1Br` | func | 2795 | `(i32 i32) -> (i32)` |
| `t8Uj` | func | 893 | `(i32 i32 i32) -> (i32)` |
| `UQJP` | func | 2099 | `(i32 i32) -> ()` |
| `KORc` | func | 1469 | `(i32) -> (i32)` |
| `IFRl` | func | 1521 | `(i32 i32 i32) -> (i32)` |
| `Q624` | func | 3290 | `() -> ()` |
| `fzlj` | func | 1736 | `(i32 i32 i32) -> (i32)` |
| `vIxp` | func | 2190 | `(i32) -> (i32)` |
| `ebVG` | func | 1284 | `(i32 i32) -> (i32)` |
| `IsOI` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `I8Ki` | func | 2191 | `(i32 i32 i32 i32) -> ()` |
| `Wvhe` | func | 3352 | `(i32 i32) -> (i32 i32)` |
| `OMt6` | func | 1678 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FYPi` | func | 2803 | `(i32) -> (i32)` |
| `seQa` | func | 2385 | `(i32 f64) -> (i32)` |
| `gWFc` | func | 2761 | `(i32) -> (f64)` |
| `ggwr` | func | 3473 | `(i32 i32 i32) -> ()` |
| `LAlh` | func | 2852 | `(i32) -> ()` |
| `buIQ` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `CWS7` | func | 3560 | `() -> (i32)` |
| `fBmD` | func | 1441 | `(i32 i32 i32) -> (i32)` |
| `xacw` | func | 736 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hng7` | func | 876 | `(i32) -> (i32)` |
| `JOd5` | func | 2032 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `PzdQ` | func | 989 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `kdcG` | func | 3317 | `(i32 i32 i32 i32) -> (i32)` |
| `Bh2g` | func | 2785 | `(i32 i32) -> ()` |
| `eoMZ` | func | 3561 | `() -> (i32)` |
| `WVNG` | func | 2275 | `(i32 f64 f64 f64) -> (i32)` |
| `XoOx` | func | 1395 | `(i32 i32 i32 i32) -> (i32)` |
| `gCnr` | func | 2784 | `(i32) -> (i32)` |
| `fAGA` | func | 2769 | `(i32) -> (i32)` |
| `QxFa` | func | 2634 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `xzb6` | func | 1725 | `(i32 f64) -> (f64)` |
| `bLS8` | func | 3381 | `() -> (i32 i32)` |
| `VgAc` | func | 2396 | `(i32 i32) -> (i32)` |
| `RQcN` | func | 1496 | `(i32) -> ()` |
| `gGY0` | func | 3366 | `(i32) -> (i32 i32)` |
| `PSDX` | func | 2436 | `(i32 i32) -> (i32)` |
| `oPT3` | func | 2766 | `(i32) -> (i32)` |
| `Xz2i` | func | 2662 | `(i32 i32 i32 i32) -> (i32)` |
| `KGOm` | func | 2117 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `ZTq2` | func | 796 | `(i32 i32) -> (i32)` |
| `i5VF` | func | 2318 | `(i32 i32) -> (i32)` |
| `Ck2r` | func | 2585 | `(i32 i32 i32 i32) -> ()` |
| `OjIE` | func | 1030 | `(i32 i32) -> (i32)` |
| `aYKt` | func | 3156 | `(i32) -> (i32)` |
| `LZRz` | func | 2768 | `(i32) -> (i32)` |
| `kRx4` | func | 2607 | `(i32 i32) -> (i32)` |
| `I8fa` | func | 2049 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `FQQN` | func | 1723 | `(i32 i32) -> (i32)` |
| `CBfN` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `pNNC` | func | 2764 | `(i32) -> (i32)` |
| `tGdQ` | func | 2748 | `(i32) -> (i32)` |
| `zVBt` | func | 546 | `(i32 f64 i32) -> (i32)` |
| `R1cy` | func | 3120 | `(i32) -> (i32)` |
| `lNbh` | func | 2770 | `(i32) -> (i32)` |
| `hHIv` | func | 3092 | `(i32) -> (i32)` |
| `l6lm` | func | 2832 | `(i32 i32) -> ()` |
| `FDs7` | func | 2783 | `(i32) -> (i32)` |
| `RTE4` | func | 2608 | `(i32 i32) -> (i32)` |
| `STqO` | func | 3351 | `(i32 i32) -> (i32 i32)` |
| `Th2k` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `JVY6` | func | 2888 | `(i32 i32) -> ()` |
| `bSa6` | func | 2889 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `phrM` | func | 2767 | `(i32) -> (i32)` |
| `IOXc` | func | 3310 | `(i32 i32) -> (i32)` |
| `x3s8` | func | 2853 | `() -> (i32)` |
| `OQA0` | func | 1445 | `(i32 i32 i32) -> ()` |
| `mj8v` | func | 2648 | `(i32 i32) -> (i32)` |
| `UFIX` | func | 1394 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `naJb` | global | 1 | `` |
| `OC4z` | func | 3380 | `() -> (i32 i32)` |
| `fVhO` | func | 2975 | `(i32 i32) -> ()` |
| `nHOG` | func | 2258 | `(i32 f64) -> (i32)` |
| `gy1t` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `zn9V` | func | 1400 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `wjsG` | func | 1051 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `yHPr` | func | 1601 | `(i32 i32) -> (i32)` |
| `omzQ` | func | 3353 | `(i32 i32) -> (i32 i32)` |
| `WdbT` | func | 2786 | `(i32) -> (i32)` |
| `CLyQ` | func | 3530 | `() -> (f64)` |
| `ls4F` | func | 1683 | `(i32 i32 i32 i32) -> (i32)` |
| `VKn1` | func | 1722 | `(i32 i32) -> (i32)` |
| `BFO0` | func | 3355 | `(i32 i32) -> (i32 i32)` |
| `IPPr` | func | 1285 | `(i32 i32) -> ()` |
| `y2Hm` | func | 3350 | `(i32 i32) -> (i32 i32)` |
| `WvmK` | func | 3364 | `(i32) -> (i32 i32)` |
| `JeI2` | func | 2111 | `(i32 i32) -> (i32)` |
| `FOmK` | func | 2691 | `(i32) -> (i32)` |
| `oIfF` | func | 3323 | `(i32 i32) -> ()` |
| `QK5t` | func | 3535 | `(i32) -> ()` |
| `ZAde` | func | 3442 | `() -> (i32)` |
| `nL7x` | func | 1962 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Hklt` | func | 3362 | `(i32) -> (i32 i32)` |
| `DnK6` | func | 3083 | `(i32) -> (i32)` |
| `sPRm` | func | 2960 | `(i32 i32) -> ()` |
| `hxBO` | func | 2802 | `(i32) -> (i32)` |
| `KiOK` | func | 3556 | `(f64) -> (f64)` |
| `eJBi` | func | 1579 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Ofzt` | func | 2763 | `(i32) -> (i32)` |
| `Dl7c` | func | 1508 | `(i32 i32) -> (i32)` |
| `vtu4` | func | 1481 | `(i32 i32) -> (i32)` |
| `l9cP` | func | 2124 | `(i32) -> ()` |
| `AnIu` | func | 2293 | `(i32 i32) -> ()` |
| `bJbq` | func | 3363 | `(i32) -> (i32 i32)` |
| `fPZ1` | func | 809 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vMzd` | func | 1705 | `(i32 i32) -> (i32)` |
| `maXA` | func | 2042 | `() -> (i32)` |
| `IPvO` | func | 3571 | `(i32) -> ()` |
| `m4LU` | func | 1841 | `(i32 i32 i32 i32) -> (i32)` |
| `jmmQ` | func | 2610 | `(i32 i32) -> (i32)` |
| `Hzsz` | func | 2794 | `(i32 i32) -> (i32)` |
| `ldxJ` | func | 3354 | `(i32 i32) -> (i32 i32)` |
| `Gmdg` | func | 879 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qjsh` | func | 1573 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dcOz` | func | 2762 | `(i32) -> (i32)` |
| `fZpg` | func | 3482 | `(i32) -> ()` |
| `WeoN` | func | 2092 | `(i32 i32 f64 f64 f64) -> ()` |
| `OfPx` | func | 3379 | `() -> (i32 i32)` |
| `AK7o` | func | 2550 | `(i32 i32) -> ()` |
| `blFZ` | func | 1574 | `(i32 f64 f64) -> (i32)` |
| `ZsFb` | func | 2780 | `(i32) -> ()` |
| `QuP2` | func | 750 | `(i32 i32) -> (i32)` |
| `Bisa` | func | 1029 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tWNS` | func | 3413 | `(i32 i32 i32) -> (i32)` |
| `TK1D` | func | 2712 | `(i32) -> (i32)` |
| `hHrg` | func | 1633 | `() -> (i32)` |
| `do7h` | func | 3365 | `(i32) -> (i32 i32)` |
| `hzbV` | func | 2804 | `(i32) -> (i32)` |
| `DXvZ` | func | 1976 | `(i32 i32) -> (i32)` |
| `VVBK` | func | 1804 | `(i32 f64 f64 f64) -> (i32)` |
| `osGr` | func | 2364 | `(i32) -> (i32)` |
| `g9DJ` | func | 3534 | `(i32) -> (i32)` |
| `cGJZ` | func | 3484 | `() -> ()` |
| `AJQn` | func | 2229 | `(i32 i32) -> ()` |
| `p6Ep` | func | 2520 | `(i32 f64) -> (i32)` |
| `Fj6g` | func | 1954 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nmGO` | func | 2519 | `(i32 i32) -> ()` |
| `Vxzz` | func | 692 | `(i32 i32 i32) -> (i32)` |
| `meg0` | func | 2170 | `(i32) -> (i32)` |
| `MECV` | func | 3415 | `(i32 i32 i32) -> ()` |
| `gUsS` | func | 3131 | `(i32) -> ()` |
| `l1np` | func | 3404 | `(i32 i32 i32 i32) -> ()` |
| `QGSO` | func | 873 | `(i32 i32 i32 i32) -> (i32)` |
| `BHFU` | func | 1657 | `(i32 i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 863 · max 863
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2298144, `i32` = i32.const 2298772

## Functions

- 3,178 bodies · 4,433,064 code bytes · avg 1.4 KB
- instruction scan: 3,178 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 113 |
| <= 128 bytes | 289 |
| <= 256 bytes | 415 |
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
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32 i32) -> ()` | 66 | 33,386 | 14,825 | local.get×4286, i32.const×2023, i32.load×927, i32.add×674, local.tee×655 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 9 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 23,743 | 11,209 | local.get×3269, i32.const×1368, local.set×656, br_if×494, i32.load×486 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,468 | 8,478 | local.get×3151, i32.const×1021, i64.store×881, i32.store×704, i64.const×516 |
| 21 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 24 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,804 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 48 | `(i32 i32 i32 i32 i32) -> ()` | 80 | 27,920 | 13,103 | local.get×3731, i32.const×1900, i32.add×766, local.set×728, end×584 |
| 54 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,353 | 10,826 | local.get×3280, i32.const×1098, local.set×617, i32.load×541, br_if×489 |
| 73 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 217 | `(i32 i32) -> ()` | 10 | 32,283 | 15,580 | local.get×5508, i32.load×1508, i32.const×1186, end×982, i32.add×885 |
| 239 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 778 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1055 | `(i32 i32) -> (i32)` | 43 | 22,263 | 8,531 | local.get×2719, i32.const×970, i64.store×647, i32.load×411, local.set×391 |
| 1715 | `(i32 i32) -> (i32)` | 179 | 53,758 | 19,435 | local.get×6476, i32.const×2531, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2145 | `(i32 i32) -> ()` | 111 | 39,748 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2826 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 3123 | `(i32 i32 i32 i32) -> ()` | 137 | 31,668 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3143 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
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
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 593,336 |
| `i32.const` | 249,316 |
| `local.tee` | 108,430 |
| `local.set` | 104,239 |
| `i32.load` | 100,902 |
| `i32.add` | 94,768 |
| `end` | 86,523 |
| `br_if` | 69,388 |
| `i32.store` | 50,966 |
| `block` | 40,416 |
| `i64.store` | 36,769 |
| `i64.const` | 34,885 |
| `if` | 33,374 |
| `call` | 33,357 |
| `i64.load` | 27,290 |
| `i32.sub` | 26,298 |
| `br` | 25,358 |
| `i32.eqz` | 20,913 |
| `select` | 18,482 |
| `i32.and` | 17,976 |
| `i32.shl` | 17,576 |
| `i32.load8_u` | 17,336 |
| `i32.ne` | 17,099 |
| `i32.eq` | 15,025 |
| `i32.store8` | 14,600 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,178/3,178 (degraded: 0)
