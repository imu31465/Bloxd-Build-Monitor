# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `u1vbvt.471173eb` · analyzed 2026-12-01T00:58:04+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.1131975bd17d2d40684d.wasm
> 5,391,444 bytes (5.1 MB) · sha256 `9434e63f3e1e1f44…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,238,928 → 5,391,444 bytes (+152,516)
- defined functions 3,025 → 3,102
- code bytes 4,142,840 → 4,284,300
- data bytes 1,049,293 → 1,059,596
- name-section module id `ff813e331777b6ac.12491` → `ee48c9cdda36b37a.12644`
- export signatures: +1 × `(i32 f64) -> (i32)`; +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)`; +1 × `(i32 f64 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `  !!""##$$%%&&''(())**++,,--.#/#############################`; `fn vs_mesh_3180000007f(@location(0) position: vec3f, @locati`; `fn vs_mesh_3184000007f(@location(0) position: vec3f, @locati`; `ue:keydownkeyupmousedownmouseuptouchstarttouchendotherMouse1`
- removed embedded strings: `fn vs_mesh_0040d000053_l7(@location(0) position: vec3f, @loc`; `fn vs_mesh_004c80b0053(@location(0) position: vec3f, @locati`; `fn vs_mesh_004c80b0073(@location(0) position: vec3f, @locati`; `ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,102 / 394 |
| Exports / imports | 172 / 395 |
| Code bytes (function bodies) | 4,284,300 (4.1 MB) |
| Total local variables | 33,160 |
| Instructions (scanable bodies) | 2,006,764 |
| Data segments / bytes | 3,608 / 1,059,596 |
| Element segments / entries | 1 / 850 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `ee48c9cdda36b37a.12644` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,586 | 184 |
| 2 | import | 4,746 | 395 |
| 3 | function | 3,160 | 3102 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,707 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,289,981 | 3102 |
| 11 | data | 1,088,783 | 3608 |
| 0 | custom:name | 30 | — |

## Types

184 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

395 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Wa7w.N2Dj` | memory | `[128..14648]` |
| 0 | `Wa7w.PI32` | func | `(i32) -> (i32)` |
| 1 | `Wa7w.mqWg` | func | `(i32) -> (f64)` |
| 2 | `Wa7w.WuLE` | func | `() -> (i32)` |
| 3 | `Wa7w.zMn7` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `Wa7w.PW0b` | func | `(i32) -> ()` |
| 5 | `Wa7w.sGfN` | func | `(i32 i32) -> (i32)` |
| 6 | `Wa7w.AlYU` | func | `(i32) -> (i32)` |
| 7 | `Wa7w.dzKT` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `Wa7w.wRbb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `Wa7w.OlHK` | func | `(i32) -> (i32)` |
| 10 | `Wa7w.lBdY` | func | `(i32 i32) -> ()` |
| 11 | `Wa7w.Imox` | func | `(i32 i32) -> ()` |
| 12 | `Wa7w.kakZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `Wa7w.RnRA` | func | `(i32 i32) -> (i32)` |
| 14 | `Wa7w.mncX` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `Wa7w.cmf2` | func | `(i32) -> (i32)` |
| 16 | `Wa7w.gbZj` | func | `(i32 i32) -> (i32)` |
| 17 | `Wa7w.YtnO` | func | `(i32 i32) -> (i32)` |
| 18 | `Wa7w.qn4z` | func | `(i32 i32) -> ()` |
| 19 | `Wa7w.v8zC` | func | `(i32) -> (i32)` |
| 20 | `Wa7w.uR0r` | func | `(i32) -> (i32)` |
| 21 | `Wa7w.PXhM` | func | `(i32 i32 i32) -> ()` |
| 22 | `Wa7w.q9GP` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `Wa7w.ek5x` | func | `(i32) -> (i32)` |
| 24 | `Wa7w.QOZa` | func | `(i32 i32) -> (i32)` |
| 25 | `Wa7w.okiY` | func | `(i32 i32) -> ()` |
| 26 | `Wa7w.jeqR` | func | `(i32) -> (i32)` |
| 27 | `Wa7w.nBkb` | func | `(i32) -> (i32)` |
| 28 | `Wa7w.lhii` | func | `(i32) -> (i32)` |
| 29 | `Wa7w.m7Kz` | func | `(i32) -> (i32)` |
| 30 | `Wa7w.xXPb` | func | `(i32) -> (i32)` |
| 31 | `Wa7w.LPrz` | func | `(i32 i32 i32) -> ()` |
| 32 | `Wa7w.rbZl` | func | `(i32 i32) -> (i32)` |
| 33 | `Wa7w.lOtf` | func | `(i32) -> (i32)` |
| 34 | `Wa7w.RCmK` | func | `(i32) -> ()` |
| 35 | `Wa7w.tMzy` | func | `(i32) -> (i32)` |
| 36 | `Wa7w.H8zj` | func | `(i32) -> (i32)` |
| 37 | `Wa7w.VLyF` | func | `(i32) -> ()` |
| 38 | `Wa7w.ro0N` | func | `(i32 i32) -> (i32)` |
| 39 | `Wa7w.uuMU` | func | `(i32) -> ()` |
| 40 | `Wa7w.PbBS` | func | `(i32 i32) -> ()` |
| 41 | `Wa7w.HmfR` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `Wa7w.EHGQ` | func | `(i32) -> ()` |
| 43 | `Wa7w.ASBV` | func | `(i32) -> ()` |
| 44 | `Wa7w.Il2H` | func | `() -> (i32)` |
| 45 | `Wa7w.HqeM` | func | `(i32 i32) -> (i32)` |
| 46 | `Wa7w.Ptfq` | func | `(i32 i32) -> (i32)` |
| 47 | `Wa7w.pqEC` | func | `(i32) -> (i32)` |
| 48 | `Wa7w.Z01s` | func | `(i32) -> (i32)` |
| 49 | `Wa7w.u7Fz` | func | `(i32) -> (i32)` |
| 50 | `Wa7w.G45o` | func | `(i32) -> (i32)` |
| 51 | `Wa7w.rY4l` | func | `(i32) -> ()` |
| 52 | `Wa7w.I6wK` | func | `(i32 i32) -> (i32)` |
| 53 | `Wa7w.LH7a` | func | `(i32) -> (i32)` |
| 54 | `Wa7w.U9pN` | func | `(i32 i32) -> ()` |
| 55 | `Wa7w.UByU` | func | `(i32 i32) -> (i32)` |
| 56 | `Wa7w.ny6J` | func | `(i32 i32 i32 i32) -> ()` |
| 57 | `Wa7w.UQ5K` | func | `(i32 i32 i32) -> (i32)` |
| 58 | `Wa7w.LZb9` | func | `(i32) -> (i32)` |
| 59 | `Wa7w.l553` | func | `(i32 i32 i32) -> ()` |
| 60 | `Wa7w.gBNX` | func | `(i32 i32) -> ()` |
| 61 | `Wa7w.yZyy` | func | `(i32) -> (i32)` |
| 62 | `Wa7w.xUkw` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 63 | `Wa7w.h0xR` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 64 | `Wa7w.B5YM` | func | `(i32) -> ()` |
| 65 | `Wa7w.y5Uz` | func | `(i32 i32 i32) -> ()` |
| 66 | `Wa7w.P0A9` | func | `(i32 i32) -> ()` |
| 67 | `Wa7w.e5qT` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 68 | `Wa7w.Uc0k` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 69 | `Wa7w.c0RZ` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 70 | `Wa7w.XWUO` | func | `(i32 i32 f64) -> ()` |
| 71 | `Wa7w.IS0n` | func | `(i32) -> (i32)` |
| 72 | `Wa7w.Gxd8` | func | `(i32 i32) -> ()` |
| 73 | `Wa7w.Lft7` | func | `(i32 i32 i32) -> ()` |
| 74 | `Wa7w.BiO6` | func | `(i32 i32 i32 i32) -> ()` |
| 75 | `Wa7w.CnFZ` | func | `(i32) -> ()` |
| 76 | `Wa7w.qbCK` | func | `(i32 i32 i32) -> ()` |
| 77 | `Wa7w.gn9W` | func | `(i32 i32) -> ()` |
| 78 | `Wa7w.a4YG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `Wa7w.OUFn` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 80 | `Wa7w.zKjJ` | func | `(i32 i32 i32) -> ()` |
| 81 | `Wa7w.JgJm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `Wa7w.wiXf` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 83 | `Wa7w.hsAo` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 84 | `Wa7w.VeER` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 85 | `Wa7w.cgdb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `Wa7w.kBN4` | func | `(i32 i32 i32) -> ()` |
| 87 | `Wa7w.HjaZ` | func | `(i32 i32) -> (i32)` |
| 88 | `Wa7w.refA` | func | `(i32) -> (i32)` |
| 89 | `Wa7w.IcAF` | func | `(i32) -> (i32)` |
| 90 | `Wa7w.kHox` | func | `(i32) -> (i32)` |
| 91 | `Wa7w.mAok` | func | `(i32 i32) -> (i32)` |
| 92 | `Wa7w.IMoy` | func | `(i32) -> ()` |
| 93 | `Wa7w.GhlY` | func | `(i32) -> (i32)` |
| 94 | `Wa7w.bb3c` | func | `(i32 i32) -> (i32)` |
| 95 | `Wa7w.HuvA` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `Wa7w.y1G6` | func | `(i32 i32 i32) -> ()` |
| 97 | `Wa7w.eOBw` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `Wa7w.jRX5` | func | `() -> (f64)` |
| 99 | `Wa7w.wttl` | func | `() -> (f64)` |
| 100 | `Wa7w.WZqt` | func | `(i32 i32) -> ()` |
| 101 | `Wa7w.zPII` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `Wa7w.OIae` | func | `(i32) -> (i32)` |
| 103 | `Wa7w.cX0G` | func | `(i32) -> (i32)` |
| 104 | `Wa7w.zDID` | func | `(i32) -> (i32)` |
| 105 | `Wa7w.AhOE` | func | `() -> (i32)` |
| 106 | `Wa7w.aZx2` | func | `() -> (i32)` |
| 107 | `Wa7w.Gpze` | func | `() -> (i32)` |
| 108 | `Wa7w.xZ3d` | func | `() -> (i32)` |
| 109 | `Wa7w.PxsP` | func | `(i32 i32) -> (i32)` |
| 110 | `Wa7w.jZcP` | func | `(i32) -> ()` |
| 111 | `Wa7w.bOqy` | func | `(i32) -> (i32)` |
| 112 | `Wa7w.Nl9S` | func | `() -> (f64)` |
| 113 | `Wa7w.DFQU` | func | `(i32) -> (i32)` |
| 114 | `Wa7w.DH7V` | func | `(i32 i32) -> ()` |
| 115 | `Wa7w.lDiD` | func | `(i32 i32) -> ()` |
| 116 | `Wa7w.cQ07` | func | `(i32 i32) -> ()` |
| 117 | `Wa7w.vITx` | func | `(i32 f32) -> ()` |
| 118 | `Wa7w.jvWW` | func | `(i32 f32) -> ()` |
| 119 | `Wa7w.C5YU` | func | `(i32 i32) -> ()` |
| 120 | `Wa7w.xYXM` | func | `(i32 i32) -> ()` |
| 121 | `Wa7w.ZoEg` | func | `(i32 i32) -> ()` |
| 122 | `Wa7w.YEAg` | func | `(i32 i32) -> ()` |
| 123 | `Wa7w.KJkG` | func | `(i32 i32 i32) -> ()` |
| 124 | `Wa7w.TEcq` | func | `(i32 i32) -> (i32)` |
| 125 | `Wa7w.nXEU` | func | `(i32 i32) -> ()` |
| 126 | `Wa7w.r67u` | func | `(i32 i32) -> ()` |
| 127 | `Wa7w.noYB` | func | `(i32 i32) -> ()` |
| 128 | `Wa7w.fD5F` | func | `(i32 i32) -> ()` |
| 129 | `Wa7w.awnm` | func | `(i32 f64) -> ()` |
| 130 | `Wa7w.yCF4` | func | `(i32 f64) -> ()` |
| 131 | `Wa7w.bgic` | func | `(i32 i32) -> ()` |
| 132 | `Wa7w.wPX6` | func | `(i32 i32 i32) -> ()` |
| 133 | `Wa7w.OuG9` | func | `(i32 i32) -> ()` |
| 134 | `Wa7w.XBgC` | func | `(i32 i32) -> (i32)` |
| 135 | `Wa7w.QWbr` | func | `(i32 i32 i32) -> ()` |
| 136 | `Wa7w.yBsq` | func | `(i32 i32 i32) -> ()` |
| 137 | `Wa7w.RQis` | func | `(i32 i32) -> (i32)` |
| 138 | `Wa7w.agpf` | func | `(i32 i32) -> (i32)` |
| 139 | `Wa7w.NUAU` | func | `(i32 i32 i32) -> ()` |
| 140 | `Wa7w.k1IJ` | func | `(i32 i32 i32) -> ()` |
| 141 | `Wa7w.uYK3` | func | `(i32 i32) -> (i32)` |
| 142 | `Wa7w.YST4` | func | `(i32 i32) -> ()` |
| 143 | `Wa7w.M2W3` | func | `(i32 i32) -> ()` |
| 144 | `Wa7w.EiMf` | func | `(i32 i32) -> ()` |
| 145 | `Wa7w.LQQa` | func | `(i32 i32) -> ()` |
| 146 | `Wa7w.vv1d` | func | `(i32 i32) -> ()` |
| 147 | `Wa7w.z3cM` | func | `(i32 i32) -> ()` |
| 148 | `Wa7w.JcWA` | func | `(i32 i32) -> ()` |
| 149 | `Wa7w.fhDg` | func | `(i32 f64) -> ()` |
| 150 | `Wa7w.CANx` | func | `(i32 i32) -> ()` |
| 151 | `Wa7w.QjEg` | func | `(i32 i32) -> ()` |
| 152 | `Wa7w.AnYH` | func | `(i32 i32) -> ()` |
| 153 | `Wa7w.p4GN` | func | `(i32 i32) -> ()` |
| 154 | `Wa7w.hrwE` | func | `(i32 i32) -> ()` |
| 155 | `Wa7w.XfkN` | func | `(i32 i32) -> ()` |
| 156 | `Wa7w.zZXV` | func | `(i32 i32) -> ()` |
| 157 | `Wa7w.widw` | func | `(i32 i32) -> ()` |
| 158 | `Wa7w.Osw5` | func | `(i32 i32) -> ()` |
| 159 | `Wa7w.eRyQ` | func | `(i32 i32 i32) -> ()` |
| 160 | `Wa7w.zRYm` | func | `(i32 i32 i32) -> ()` |
| 161 | `Wa7w.N66j` | func | `(i32 i32) -> (i32)` |
| 162 | `Wa7w.vLbQ` | func | `(i32 i32) -> (i32)` |
| 163 | `Wa7w.q1W6` | func | `(i32 i32) -> ()` |
| 164 | `Wa7w.i9Ey` | func | `(i32 i32) -> ()` |
| 165 | `Wa7w.PDU9` | func | `(i32 f64) -> ()` |
| 166 | `Wa7w.PU4U` | func | `(i32 i32) -> ()` |
| 167 | `Wa7w.Ni3e` | func | `(i32 i32) -> ()` |
| 168 | `Wa7w.yxEf` | func | `(i32 i32) -> ()` |
| 169 | `Wa7w.BbKs` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 170 | `Wa7w.z4t0` | func | `(i32 f64) -> ()` |
| 171 | `Wa7w.cHWO` | func | `(i32 f64) -> ()` |
| 172 | `Wa7w.iz3T` | func | `(i32 f64) -> ()` |
| 173 | `Wa7w.LCOp` | func | `(i32 f64) -> ()` |
| 174 | `Wa7w.XSvl` | func | `(i32 i32) -> ()` |
| 175 | `Wa7w.GzTL` | func | `(i32 i32) -> ()` |
| 176 | `Wa7w.BHZy` | func | `(i32 i32) -> ()` |
| 177 | `Wa7w.dIgQ` | func | `(i32 i32) -> ()` |
| 178 | `Wa7w.Cfav` | func | `(i32 i32) -> ()` |
| 179 | `Wa7w.LGxg` | func | `(i32 i32 i32) -> ()` |
| 180 | `Wa7w.AjPM` | func | `(i32 i32) -> ()` |
| 181 | `Wa7w.xrbe` | func | `(i32 f32) -> ()` |
| 182 | `Wa7w.gukr` | func | `(i32 i32) -> ()` |
| 183 | `Wa7w.tIIh` | func | `(i32 i32) -> ()` |
| 184 | `Wa7w.qDQm` | func | `(i32 i32) -> ()` |
| 185 | `Wa7w.CBb1` | func | `(i32 i32) -> ()` |
| 186 | `Wa7w.Ee29` | func | `(i32 i32) -> ()` |
| 187 | `Wa7w.Bbmw` | func | `(i32 i32) -> ()` |
| 188 | `Wa7w.OUsk` | func | `(i32 i32) -> ()` |
| 189 | `Wa7w.oiYI` | func | `(i32 i32) -> ()` |
| 190 | `Wa7w.ObQC` | func | `(i32 i32) -> ()` |
| 191 | `Wa7w.CSp5` | func | `(i32 i32) -> ()` |
| 192 | `Wa7w.F513` | func | `(i32 i32) -> ()` |
| 193 | `Wa7w.sFEK` | func | `(i32 i32) -> ()` |
| 194 | `Wa7w.SoPP` | func | `(i32 i32) -> (i32)` |
| 195 | `Wa7w.CAl3` | func | `(i32 i32 i32 i32) -> ()` |
| 196 | `Wa7w.ST0h` | func | `(i32 i32) -> ()` |
| 197 | `Wa7w.eEiP` | func | `(i32 i32 i32) -> ()` |
| 198 | `Wa7w.Txfg` | func | `(i32 i32) -> (i32)` |
| 199 | `Wa7w.SL9O` | func | `(i32) -> (i32)` |
| 200 | `Wa7w.pELZ` | func | `(i32 i32) -> ()` |
| 201 | `Wa7w.s5bk` | func | `(i32 i32) -> ()` |
| 202 | `Wa7w.lRR1` | func | `(i32 i32) -> ()` |
| 203 | `Wa7w.FTB0` | func | `(i32 i32) -> ()` |
| 204 | `Wa7w.xDwv` | func | `(i32 i32) -> ()` |
| 205 | `Wa7w.vmyb` | func | `(i32 i32) -> ()` |
| 206 | `Wa7w.bAVJ` | func | `(i32 i32) -> ()` |
| 207 | `Wa7w.L99M` | func | `(i32 i32) -> ()` |
| 208 | `Wa7w.OP87` | func | `(i32) -> (i32)` |
| 209 | `Wa7w.xLur` | func | `(i32 i32 i32) -> ()` |
| 210 | `Wa7w.mBRx` | func | `(i32 i32) -> ()` |
| 211 | `Wa7w.SW0G` | func | `(i32 i32 i32 i32) -> ()` |
| 212 | `Wa7w.FA3l` | func | `(i32 i32) -> ()` |
| 213 | `Wa7w.I17w` | func | `(i32) -> ()` |
| 214 | `Wa7w.ankB` | func | `(i32 i32) -> ()` |
| 215 | `Wa7w.eBy9` | func | `(i32) -> (i32)` |
| 216 | `Wa7w.lCbZ` | func | `(i32 i32 i32) -> ()` |
| 217 | `Wa7w.Woik` | func | `(i32 i32) -> ()` |
| 218 | `Wa7w.EDUi` | func | `(i32 i32) -> ()` |
| 219 | `Wa7w.oeDZ` | func | `(i32 i32) -> ()` |
| 220 | `Wa7w.EhFp` | func | `(i32 i32) -> ()` |
| 221 | `Wa7w.XVQB` | func | `(i32 i32) -> (i32)` |
| 222 | `Wa7w.xJig` | func | `(i32 i32) -> ()` |
| 223 | `Wa7w.x9G4` | func | `(i32 i32) -> ()` |
| 224 | `Wa7w.oUT3` | func | `(i32 i32) -> ()` |
| 225 | `Wa7w.qfY3` | func | `(i32 i32) -> ()` |
| 226 | `Wa7w.SWLU` | func | `(i32 i32) -> ()` |
| 227 | `Wa7w.UCRU` | func | `(i32 i32) -> ()` |
| 228 | `Wa7w.Z4sh` | func | `(i32 i32) -> ()` |
| 229 | `Wa7w.lea7` | func | `(i32 i32 f64 f64) -> (i32)` |
| 230 | `Wa7w.prSO` | func | `(i32) -> (i32)` |
| 231 | `Wa7w.sp9L` | func | `(i32) -> ()` |
| 232 | `Wa7w.Hyt5` | func | `(i32 f64) -> ()` |
| 233 | `Wa7w.Pab5` | func | `(i32 i32) -> ()` |
| 234 | `Wa7w.m7I0` | func | `(i32 i32) -> ()` |
| 235 | `Wa7w.w13n` | func | `(i32 i32 i32) -> ()` |
| 236 | `Wa7w.Coc0` | func | `(i32 i32) -> (i32)` |
| 237 | `Wa7w.QVGV` | func | `(i32 i32) -> ()` |
| 238 | `Wa7w.r1NB` | func | `(i32 i32) -> ()` |
| 239 | `Wa7w.rv1n` | func | `(i32 i32) -> ()` |
| 240 | `Wa7w.UXpW` | func | `(i32 i32 i32) -> ()` |
| 241 | `Wa7w.Bf1q` | func | `(i32 i32) -> ()` |
| 242 | `Wa7w.zuEV` | func | `(i32 i32) -> ()` |
| 243 | `Wa7w.reEw` | func | `(i32 i32) -> ()` |
| 244 | `Wa7w.AsaR` | func | `(i32 i32 i32) -> ()` |
| 245 | `Wa7w.UbnY` | func | `(i32 i32) -> ()` |
| 246 | `Wa7w.MzlC` | func | `(i32 i32) -> ()` |
| 247 | `Wa7w.dkHj` | func | `(i32 i32 i32) -> ()` |
| 248 | `Wa7w.TwPb` | func | `(i32 i32) -> (i32)` |
| 249 | `Wa7w.uneh` | func | `(i32 i32) -> ()` |
| 250 | `Wa7w.bxXQ` | func | `(i32 i32 i32) -> ()` |
| 251 | `Wa7w.IuqB` | func | `(i32 i32) -> ()` |
| 252 | `Wa7w.RNNs` | func | `(i32 f64) -> ()` |
| 253 | `Wa7w.Af66` | func | `(i32 i32) -> ()` |
| 254 | `Wa7w.pn0d` | func | `(i32 f64) -> ()` |
| 255 | `Wa7w.gC8x` | func | `(i32 i32 i32) -> ()` |
| 256 | `Wa7w.Raoi` | func | `(i32 i32) -> ()` |
| 257 | `Wa7w.GP4Z` | func | `(i32 i32 i32) -> ()` |
| 258 | `Wa7w.wWZI` | func | `(i32 i32) -> ()` |
| 259 | `Wa7w.Jozk` | func | `(i32 i32) -> ()` |
| 260 | `Wa7w.enwH` | func | `(i32 i32) -> ()` |
| 261 | `Wa7w.LS5o` | func | `(i32 i32 i32) -> ()` |
| 262 | `Wa7w.SgZs` | func | `(i32 i32) -> ()` |
| 263 | `Wa7w.iwHh` | func | `(i32 i32) -> ()` |
| 264 | `Wa7w.fCJV` | func | `(i32 i32) -> ()` |
| 265 | `Wa7w.BnmI` | func | `(i32 i32) -> ()` |
| 266 | `Wa7w.GneE` | func | `(i32 f32) -> ()` |
| 267 | `Wa7w.cd1q` | func | `(i32 f32) -> ()` |
| 268 | `Wa7w.EGzu` | func | `(i32 i32) -> ()` |
| 269 | `Wa7w.kcW4` | func | `(i32 i32) -> ()` |
| 270 | `Wa7w.mEml` | func | `(i32 i32) -> ()` |
| 271 | `Wa7w.ijid` | func | `(i32 i32) -> ()` |
| 272 | `Wa7w.HiRY` | func | `(i32 i32) -> ()` |
| 273 | `Wa7w.ACYO` | func | `(i32 i32) -> ()` |
| 274 | `Wa7w.xjp1` | func | `(i32 i32) -> ()` |
| 275 | `Wa7w.W7X2` | func | `(i32 i32) -> ()` |
| 276 | `Wa7w.kyHe` | func | `(i32 i32) -> ()` |
| 277 | `Wa7w.VnYk` | func | `(i32 i32) -> ()` |
| 278 | `Wa7w.BSHf` | func | `(i32 i32) -> ()` |
| 279 | `Wa7w.Azb1` | func | `(i32 i32) -> ()` |
| 280 | `Wa7w.OvmJ` | func | `(i32 i32) -> ()` |
| 281 | `Wa7w.LpOA` | func | `(i32 i32) -> ()` |
| 282 | `Wa7w.Lmt1` | func | `(i32 i32) -> ()` |
| 283 | `Wa7w.wvms` | func | `(i32 i32) -> ()` |
| 284 | `Wa7w.kCPS` | func | `(i32 i32) -> ()` |
| 285 | `Wa7w.Frvu` | func | `(i32 i32) -> ()` |
| 286 | `Wa7w.Fi7B` | func | `(i32 i32 i32) -> ()` |
| 287 | `Wa7w.OVmX` | func | `(i32 i32 i32) -> ()` |
| 288 | `Wa7w.gY76` | func | `(i32 i32) -> ()` |
| 289 | `Wa7w.eShQ` | func | `(i32 i32) -> ()` |
| 290 | `Wa7w.ihIZ` | func | `(i32 i32) -> ()` |
| 291 | `Wa7w.u3KD` | func | `(i32 i32) -> ()` |
| 292 | `Wa7w.i4eB` | func | `(i32 i32) -> ()` |
| 293 | `Wa7w.ZesS` | func | `(i32 i32) -> ()` |
| 294 | `Wa7w.OsXG` | func | `(i32 i32) -> ()` |
| 295 | `Wa7w.HGcU` | func | `(i32 i32) -> ()` |
| 296 | `Wa7w.uXky` | func | `(i32 i32) -> ()` |
| 297 | `Wa7w.Kj6x` | func | `(i32 i32) -> ()` |
| 298 | `Wa7w.H06S` | func | `(i32 i32) -> ()` |
| 299 | `Wa7w.n6MX` | func | `(i32 i32) -> (i32)` |
| 300 | `Wa7w.wAxQ` | func | `(i32 i32) -> ()` |
| 301 | `Wa7w.bvk9` | func | `(i32 i32 i32) -> ()` |
| 302 | `Wa7w.gTz0` | func | `(i32 i32) -> ()` |
| 303 | `Wa7w.TbR1` | func | `(i32 i32) -> ()` |
| 304 | `Wa7w.BIwG` | func | `(i32 i32) -> ()` |
| 305 | `Wa7w.v8QI` | func | `(i32 i32 i32) -> ()` |
| 306 | `Wa7w.JWff` | func | `(i32 i32) -> (i32)` |
| 307 | `Wa7w.s56m` | func | `(i32 i32 i32) -> ()` |
| 308 | `Wa7w.Daq8` | func | `(i32 i32 i32) -> ()` |
| 309 | `Wa7w.xCe6` | func | `(i32 i32) -> ()` |
| 310 | `Wa7w.xhoJ` | func | `(i32 i32) -> ()` |
| 311 | `Wa7w.OJ3A` | func | `(i32 i32) -> ()` |
| 312 | `Wa7w.ooH1` | func | `(i32 i32) -> ()` |
| 313 | `Wa7w.yf21` | func | `(i32 i32) -> (i32)` |
| 314 | `Wa7w.SKn5` | func | `(i32) -> (i32)` |
| 315 | `Wa7w.adgt` | func | `(i32) -> (i32)` |
| 316 | `Wa7w.fmFa` | func | `(i32) -> (i32)` |
| 317 | `Wa7w.tcmm` | func | `(i32) -> (i32)` |
| 318 | `Wa7w.t945` | func | `(i32) -> (i32)` |
| 319 | `Wa7w.pm6x` | func | `(i32) -> (i32)` |
| 320 | `Wa7w.fpvP` | func | `(i32) -> (i32)` |
| 321 | `Wa7w.FZ1C` | func | `(i32) -> (i32)` |
| 322 | `Wa7w.ByJI` | func | `(i32) -> (i32)` |
| 323 | `Wa7w.nMW1` | func | `(i32) -> (i32)` |
| 324 | `Wa7w.eb5P` | func | `(i32) -> (i32)` |
| 325 | `Wa7w.LoFm` | func | `(i32) -> (i32)` |
| 326 | `Wa7w.iiXU` | func | `(i32) -> (i32)` |
| 327 | `Wa7w.hdG0` | func | `(i32) -> (i32)` |
| 328 | `Wa7w.OuLQ` | func | `(i32) -> (f64)` |
| 329 | `Wa7w.hzhu` | func | `(i32) -> (f64)` |
| 330 | `Wa7w.wKQe` | func | `(i32) -> (i32)` |
| 331 | `Wa7w.Qg3V` | func | `(i32) -> (f64)` |
| 332 | `Wa7w.EAWT` | func | `(i32) -> (i32)` |
| 333 | `Wa7w.MH1t` | func | `(i32) -> (i32)` |
| 334 | `Wa7w.uQmr` | func | `(i32) -> (i32)` |
| 335 | `Wa7w.t5g0` | func | `(i32) -> (i32)` |
| 336 | `Wa7w.Lq1m` | func | `(i32) -> (i32)` |
| 337 | `Wa7w.dXFC` | func | `(i32) -> (i32)` |
| 338 | `Wa7w.MKAU` | func | `(i32) -> (i32)` |
| 339 | `Wa7w.vZTE` | func | `(i32) -> (i32)` |
| 340 | `Wa7w.mPHu` | func | `(i32) -> (i32)` |
| 341 | `Wa7w.pK8F` | func | `(i32) -> (i32)` |
| 342 | `Wa7w.afmr` | func | `(i32) -> (i32)` |
| 343 | `Wa7w.u2mO` | func | `(i32) -> (i32)` |
| 344 | `Wa7w.liFv` | func | `(i32) -> (i32)` |
| 345 | `Wa7w.Rlcn` | func | `(i32 i32 i32) -> (i32)` |
| 346 | `Wa7w.X2Nn` | func | `() -> (i32)` |
| 347 | `Wa7w.XViH` | func | `(i32 i32) -> ()` |
| 348 | `Wa7w.AN7G` | func | `(i32 i32 i32) -> ()` |
| 349 | `Wa7w.RKq6` | func | `(i32 i32 i32) -> ()` |
| 350 | `Wa7w.Qy68` | func | `(i32 i32) -> (i32)` |
| 351 | `Wa7w.C1Ff` | func | `(i32) -> (i32)` |
| 352 | `Wa7w.oUQK` | func | `(i32 i32 i32) -> (i32)` |
| 353 | `Wa7w.mUiP` | func | `(i32) -> ()` |
| 354 | `Wa7w.VmDO` | func | `(i32) -> (i32)` |
| 355 | `Wa7w.kvW6` | func | `(i32 i32) -> ()` |
| 356 | `Wa7w.FNjX` | func | `(i32) -> (i32)` |
| 357 | `Wa7w.uHH5` | func | `(i32) -> (i32)` |
| 358 | `Wa7w.bLH9` | func | `(i32) -> (i32)` |
| 359 | `Wa7w.qSo4` | func | `(i32) -> (i32)` |
| 360 | `Wa7w.wEMy` | func | `(i32) -> (i32)` |
| 361 | `Wa7w.pQzZ` | func | `(i32 i32) -> ()` |
| 362 | `Wa7w.tpGk` | func | `(i32 i32) -> ()` |
| 363 | `Wa7w.FOSl` | func | `(i32 i32) -> ()` |
| 364 | `Wa7w.aFpX` | func | `(i32 i32) -> ()` |
| 365 | `Wa7w.MEzw` | func | `(i32 i32) -> ()` |
| 366 | `Wa7w.wQ9l` | func | `(i32 i32) -> ()` |
| 367 | `Wa7w.UJjr` | func | `(i32 i32) -> ()` |
| 368 | `Wa7w.LYEQ` | func | `(i32 i32 i32) -> ()` |
| 369 | `Wa7w.SU8H` | func | `(i32 i32) -> ()` |
| 370 | `Wa7w.GhKy` | func | `(i32 i32) -> (i32)` |
| 371 | `Wa7w.m1XQ` | func | `(i32) -> (i32)` |
| 372 | `Wa7w.tV0y` | func | `(i32) -> (i32)` |
| 373 | `Wa7w.f95t` | func | `(i32 i32) -> ()` |
| 374 | `Wa7w.Fvit` | func | `(i32) -> (i32)` |
| 375 | `Wa7w.px7n` | func | `(i32 f64 f64) -> (i32)` |
| 376 | `Wa7w.GYvU` | func | `(i32 i32 i32) -> (i32)` |
| 377 | `Wa7w.Jyss` | func | `(i32 i32) -> ()` |
| 378 | `Wa7w.DiMK` | func | `(i32) -> (i32)` |
| 379 | `Wa7w.WzmZ` | func | `(i32) -> (i32)` |
| 380 | `Wa7w.B3be` | func | `(i32) -> (i32)` |
| 381 | `Wa7w.xc9q` | func | `(i32) -> (i32)` |
| 382 | `Wa7w.pdhX` | func | `(i32) -> (i32)` |
| 383 | `Wa7w.z5w3` | func | `(i32) -> (i32)` |
| 384 | `Wa7w.r0GC` | func | `(i32 i32) -> ()` |
| 385 | `Wa7w.JYSV` | func | `(i32 i32) -> (i32)` |
| 386 | `Wa7w.YgdH` | func | `(i32 i32) -> (i32)` |
| 387 | `Wa7w.xmS5` | func | `(i32 i32) -> (i32)` |
| 388 | `Wa7w.DNcO` | func | `(i32 i32) -> (i32)` |
| 389 | `Wa7w.N7PA` | func | `(i32 i32) -> (i32)` |
| 390 | `Wa7w.aZna` | func | `(i32 i32) -> (i32)` |
| 391 | `Wa7w.vjhT` | func | `(f64) -> (i32)` |
| 392 | `Wa7w.lv9h` | func | `(i32 i32) -> (i32)` |
| 393 | `Wa7w.etbi` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `wjiu` | func | 2388 | `(i32 i32) -> (i32)` |
| `LmIJ` | func | 1725 | `(i32 i32 i32 i32) -> (i32)` |
| `ILfG` | func | 2743 | `(i32) -> (i32)` |
| `KhhU` | func | 883 | `(i32 i32 i32) -> (i32)` |
| `qmuF` | func | 2724 | `(i32) -> (i32)` |
| `GhM1` | func | 1011 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `GJXv` | func | 2145 | `(i32 i32 i32 i32) -> ()` |
| `Gw5L` | func | 2771 | `(i32 i32) -> ()` |
| `KP9p` | func | 788 | `(i32 i32) -> (i32)` |
| `Zecn` | func | 3041 | `(i32) -> (i32)` |
| `FscG` | func | 1874 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `oTcC` | func | 2549 | `(i32 i32) -> (i32)` |
| `zCtz` | func | 832 | `(i32 i32) -> (i32)` |
| `V7vJ` | func | 2411 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `P1pF` | func | 1477 | `(i32 i32) -> (i32)` |
| `VGP3` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `A3fM` | func | 2701 | `(i32) -> (f64)` |
| `BDQq` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `hQe9` | func | 1012 | `(i32 i32) -> (i32)` |
| `kDIN` | func | 1694 | `(i32 f64) -> (f64)` |
| `Ydpo` | func | 1392 | `(i32 i32) -> (i32)` |
| `cTz9` | func | 2806 | `(i32) -> ()` |
| `AeiC` | func | 3288 | `(i32) -> (i32 i32)` |
| `yCTC` | func | 806 | `(i32 i32) -> (i32)` |
| `lfqr` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `pawG` | func | 1319 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WHnt` | func | 2026 | `(i32 i32 i32 i32) -> (i32)` |
| `vQAG` | func | 973 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `y2le` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `BmPz` | func | 1411 | `(i32 i32 i32) -> (i32)` |
| `Pksv` | func | 2707 | `(i32) -> (i32)` |
| `QLev` | func | 1258 | `(i32 i32) -> ()` |
| `N6ew` | func | 2702 | `(i32) -> (i32)` |
| `t40A` | func | 3457 | `(i32) -> (i32)` |
| `VdGB` | func | 3087 | `(i32) -> (i32)` |
| `jCkX` | func | 2826 | `(i32 i32) -> ()` |
| `sJQF` | func | 1439 | `(i32) -> (i32)` |
| `vYeJ` | func | 3478 | `(f64) -> (f64)` |
| `CnhW` | func | 1917 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tRHO` | func | 3482 | `() -> (i32)` |
| `anV4` | func | 3493 | `(i32) -> ()` |
| `knRn` | func | 2896 | `(i32 i32) -> ()` |
| `OyN2` | global | 2 | `` |
| `afJ4` | func | 730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kTYe` | func | 2213 | `(i32 f64) -> (i32)` |
| `uRzR` | func | 3408 | `() -> ()` |
| `XA0D` | func | 2551 | `(i32 i32) -> (i32)` |
| `jnnn` | func | 1542 | `(i32 f64 f64) -> (i32)` |
| `Vusi` | func | 2465 | `(i32 i32) -> ()` |
| `Hihz` | func | 2710 | `(i32) -> (i32)` |
| `Wo5H` | func | 2704 | `(i32) -> (i32)` |
| `aPLS` | func | 2723 | `(i32) -> (i32)` |
| `H9d0` | func | 2575 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `rzZ2` | func | 2654 | `(i32) -> (i32)` |
| `pFEf` | func | 1675 | `(i32 i32) -> (i32)` |
| `LyQV` | func | 3216 | `() -> ()` |
| `aNs4` | func | 1991 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Mbgb` | func | 1604 | `() -> (i32)` |
| `JO4X` | func | 2910 | `(i32 i32) -> ()` |
| `ynWz` | func | 1808 | `(i32 i32 i32 i32) -> (i32)` |
| `AEGm` | func | 1662 | `(i32 i32) -> (i32)` |
| `pqHy` | func | 2686 | `(i32 i32) -> ()` |
| `Dm56` | func | 2073 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `IAmh` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `gOFe` | func | 686 | `(i32 i32 i32) -> (i32)` |
| `uS3n` | func | 3305 | `() -> (i32 i32)` |
| `mBB3` | global | 1 | `` |
| `kkSZ` | func | 3338 | `(i32 i32 i32) -> (i32)` |
| `VDoa` | func | 2827 | `() -> (i32)` |
| `rKeN` | func | 1655 | `(i32 i32 i32 i32) -> (i32)` |
| `gRN6` | func | 1937 | `(i32 i32) -> (i32)` |
| `kzAQ` | func | 2708 | `(i32) -> (i32)` |
| `wcMp` | func | 1835 | `(i32) -> ()` |
| `YTU2` | func | 3329 | `(i32 i32 i32 i32) -> ()` |
| `qNYj` | func | 1649 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IgCW` | func | 2002 | `() -> (i32)` |
| `ZNhy` | func | 2066 | `(i32 i32) -> (i32)` |
| `wI24` | func | 1548 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QMoD` | func | 2080 | `(i32) -> ()` |
| `npkT` | func | 1474 | `(i32) -> ()` |
| `QfwI` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `CJM2` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `xQaQ` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `QkWb` | func | 2144 | `(i32) -> (i32)` |
| `KkEx` | func | 2603 | `(i32 i32 i32 i32) -> (i32)` |
| `XSX7` | func | 3291 | `(i32) -> (i32 i32)` |
| `zKjh` | func | 1363 | `(i32 i32 i32 i32) -> (i32)` |
| `d9df` | func | 3306 | `() -> (i32 i32)` |
| `hJMF` | func | 1923 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FLGH` | func | 3015 | `(i32) -> (i32)` |
| `uvwW` | func | 3397 | `(i32 i32 i32) -> ()` |
| `BhG0` | func | 3063 | `(i32) -> ()` |
| `m94D` | func | 3243 | `(i32 i32 i32 i32) -> (i32)` |
| `nnP0` | func | 3292 | `(i32) -> (i32 i32)` |
| `DX20` | func | 2733 | `(i32 i32) -> (i32)` |
| `AGpH` | func | 2632 | `(i32) -> (i32)` |
| `lU7k` | func | 1033 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `UhNa` | func | 3024 | `(i32) -> (i32)` |
| `Ulk2` | func | 538 | `(i32 f64 i32) -> (i32)` |
| `tZlg` | func | 1629 | `(i32 i32 i32 i32) -> ()` |
| `aZ2c` | func | 1416 | `(i32 i32 i32) -> ()` |
| `lo9s` | func | 3483 | `() -> (i32)` |
| `uN9J` | func | 3453 | `() -> (f64)` |
| `SVeR` | func | 1257 | `(i32 i32) -> (i32)` |
| `Yr6r` | func | 2725 | `(i32 i32) -> ()` |
| `Gjyy` | func | 1608 | `(i32) -> (i32)` |
| `qKzS` | func | 2272 | `(i32 i32) -> (i32)` |
| `vYIW` | func | 2703 | `(i32) -> (i32)` |
| `T19n` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `MmqF` | func | 3052 | `(i32) -> (i32)` |
| `ca1E` | func | 1898 | `(i32) -> (i32)` |
| `W1eh` | func | 1758 | `(i32 i32) -> (i32)` |
| `LmXo` | func | 800 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YX1p` | func | 2494 | `(i32 i32) -> ()` |
| `K6JL` | func | 1541 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `TYpn` | func | 3304 | `() -> (i32 i32)` |
| `P3CH` | func | 3289 | `(i32) -> (i32 i32)` |
| `HGEV` | func | 2247 | `(i32 i32) -> ()` |
| `eglB` | func | 3249 | `(i32 i32) -> ()` |
| `vdcJ` | func | 2718 | `(i32 i32) -> ()` |
| `MBdV` | func | 2229 | `(i32 f64 f64 f64) -> (i32)` |
| `ezdH` | func | 2466 | `(i32 f64) -> (i32)` |
| `yQ3S` | func | 1362 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `nqkG` | func | 1369 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `lAtO` | func | 2726 | `(i32) -> (i32)` |
| `NCoK` | func | 1705 | `(i32 i32 i32) -> (i32)` |
| `zoRd` | func | 2338 | `(i32 f64) -> (i32)` |
| `ytEO` | func | 2790 | `(i32) -> ()` |
| `O5ot` | func | 2182 | `(i32 i32) -> ()` |
| `YZww` | func | 1045 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `a6xh` | func | 2126 | `(i32) -> (i32)` |
| `pTiz` | func | 3275 | `(i32 i32) -> (i32 i32)` |
| `PBPq` | func | 3236 | `(i32 i32) -> (i32)` |
| `XsgC` | func | 2719 | `(i32) -> ()` |
| `f8DE` | func | 2709 | `(i32) -> (i32)` |
| `X5mS` | func | 3276 | `(i32 i32) -> (i32 i32)` |
| `hfLp` | func | 1490 | `(i32 i32 i32) -> (i32)` |
| `KLK7` | func | 2009 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `cAxo` | func | 2529 | `(i32 i32 i32 i32) -> ()` |
| `QV96` | func | 867 | `(i32) -> (i32)` |
| `KuCb` | func | 864 | `(i32 i32 i32 i32) -> (i32)` |
| `sTgH` | func | 3274 | `(i32 i32) -> (i32 i32)` |
| `IxDN` | func | 2687 | `(i32) -> (i32)` |
| `kImX` | func | 3287 | `(i32) -> (i32 i32)` |
| `QU3a` | func | 3367 | `() -> (i32)` |
| `s66O` | func | 3290 | `(i32) -> (i32 i32)` |
| `CTHo` | func | 1431 | `(i32) -> (i32)` |
| `AsRD` | func | 3266 | `(i32 i32 i32) -> (i32 i32)` |
| `XFKl` | func | 2550 | `(i32 i32) -> (i32)` |
| `DipQ` | func | 2589 | `(i32 i32) -> (i32)` |
| `K8ij` | func | 1769 | `(i32 i32) -> ()` |
| `XCwt` | func | 2552 | `(i32 i32) -> (i32)` |
| `tqxx` | func | 2741 | `(i32) -> (i32)` |
| `NcmJ` | func | 2734 | `(i32 i32) -> (i32)` |
| `WBMt` | func | 3340 | `(i32 i32 i32) -> ()` |
| `yd5j` | func | 2742 | `(i32) -> (i32)` |
| `rYDi` | func | 3458 | `(i32) -> ()` |
| `hfgg` | func | 2791 | `() -> (i32)` |
| `QPIk` | func | 1597 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `xD1K` | func | 1692 | `(i32 i32) -> (i32)` |
| `zPJR` | func | 1569 | `(i32 i32) -> (i32)` |
| `lFua` | func | 2705 | `(i32) -> (i32)` |
| `LrdD` | func | 1773 | `(i32 f64 f64 f64) -> (i32)` |
| `qrSP` | func | 2055 | `(i32 i32) -> ()` |
| `lUqb` | func | 2348 | `(i32 i32) -> (i32)` |
| `Blvu` | func | 3406 | `(i32) -> ()` |
| `AKoH` | func | 2049 | `(i32 i32 f64 f64 f64) -> ()` |
| `OML8` | func | 2732 | `(i32) -> (i32)` |
| `GA23` | func | 2706 | `(i32) -> (i32)` |
| `InXQ` | func | 1691 | `(i32 i32) -> (i32)` |
| `s0d5` | func | 1450 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 851 · max 851
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2268920, `i32` = i32.const 2269492

## Functions

- 3,102 bodies · 4,284,300 code bytes · avg 1.3 KB
- instruction scan: 3,102 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 172 |
| <= 64 bytes | 113 |
| <= 128 bytes | 280 |
| <= 256 bytes | 406 |
| <= 512 bytes | 712 |
| <= 1024 bytes | 620 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 190 |
| <= 8192 bytes | 102 |
| <= 16384 bytes | 29 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 117,693 | 56,558 | local.get×16079, i32.const×6741, i32.add×3294, local.set×3241, i32.load×3008 |
| 1 | `(i32 i32 i32 i32) -> ()` | 206 | 194,694 | 88,432 | local.get×26046, i32.const×9841, i32.load×5607, local.set×4855, local.tee×4551 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 132 | 56,258 | 25,605 | local.get×7564, i32.const×3391, local.set×1401, i32.add×1293, i32.load×1168 |
| 3 | `(i32 i32) -> ()` | 105 | 36,577 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,745 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1045 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,834 | 19,823 | local.get×5158, i32.const×2316, local.tee×1177, i32.add×1064, local.set×999 |
| 6 | `(i32 i32 i32) -> ()` | 66 | 30,661 | 13,617 | local.get×3991, i32.const×1839, i32.load×847, i32.add×623, local.tee×591 |
| 7 | `(i32 i32) -> ()` | 92 | 25,549 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 9 | `(i32 i32 i32 i32 i32 i32) -> ()` | 170 | 23,746 | 11,210 | local.get×3269, i32.const×1369, local.set×657, br_if×494, i32.load×485 |
| 10 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 106 | 20,597 | 7,887 | local.get×2961, i32.const×902, i64.store×837, i32.store×633, i64.const×485 |
| 24 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 46 | `(i32 i32 i32 i32 i32) -> ()` | 82 | 27,582 | 12,950 | local.get×3686, i32.const×1878, i32.add×765, local.set×717, end×580 |
| 53 | `(i32 i32 i32 i32) -> (i32)` | 171 | 23,981 | 10,739 | local.get×3258, i32.const×1093, local.set×614, i32.load×540, br_if×485 |
| 71 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 110 | 27,569 | 13,050 | local.get×3796, i32.const×1688, i32.load×857, local.set×787, i32.add×673 |
| 214 | `(i32 i32) -> ()` | 10 | 31,958 | 15,423 | local.get×5451, i32.load×1490, i32.const×1178, end×971, i32.add×877 |
| 232 | `(i32) -> ()` | 19 | 22,512 | 10,554 | local.get×2642, i32.load×1431, i32.const×1155, local.tee×969, end×828 |
| 756 | `(i32 i32 i32 i32) -> ()` | 73 | 31,251 | 14,677 | local.get×4321, i32.const×1833, i32.load×1038, i32.add×858, local.set×828 |
| 1028 | `(i32 i32) -> (i32)` | 45 | 21,125 | 8,226 | local.get×2621, i32.const×928, i64.store×611, i32.load×403, local.set×382 |
| 1672 | `(i32 i32) -> (i32)` | 180 | 53,454 | 19,331 | local.get×6422, i32.const×2532, i64.store×1860, i64.const×1049, i64.load×1026 |
| 2092 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2757 | `(i32 i32) -> ()` | 401 | 142,573 | 64,254 | local.get×18439, i32.const×8018, local.set×3832, i32.load×3146, end×2806 |
| 3048 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 3068 | `(i32 i32) -> ()` | 146 | 34,377 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
ue:keydownkeyupmousedownmouseuptouchstarttouchendotherMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyA
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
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
| `local.get` | 573,121 |
| `i32.const` | 241,665 |
| `local.tee` | 104,763 |
| `local.set` | 101,265 |
| `i32.load` | 98,263 |
| `i32.add` | 92,135 |
| `end` | 84,157 |
| `br_if` | 67,569 |
| `i32.store` | 49,141 |
| `block` | 39,310 |
| `i64.store` | 34,876 |
| `i64.const` | 33,862 |
| `if` | 32,382 |
| `call` | 31,880 |
| `i64.load` | 25,991 |
| `i32.sub` | 25,560 |
| `br` | 24,729 |
| `i32.eqz` | 20,170 |
| `i32.and` | 17,678 |
| `select` | 17,637 |
| `i32.shl` | 17,217 |
| `i32.ne` | 16,726 |
| `i32.load8_u` | 16,625 |
| `i32.eq` | 14,667 |
| `i32.store8` | 14,014 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,102/3,102 (degraded: 0)
