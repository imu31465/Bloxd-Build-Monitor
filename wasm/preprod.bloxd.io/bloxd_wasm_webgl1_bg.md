# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `gzjsf9.ce86c1f8` · analyzed 2026-12-30T00:03:11+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.ba48c796f66997575276.wasm
> 5,608,811 bytes (5.3 MB) · sha256 `5bbaccf108313fa6…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,600,134 → 5,608,811 bytes (+8,677)
- defined functions 3,239 → 3,244
- code bytes 4,540,646 → 4,549,084
- data bytes 1,004,792 → 1,004,774
- name-section module id `c7936b84c1fcb0ef.11601` → `754bbf847cb465e9.11602`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)`; +1 × `(i32) -> (i32 i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/184 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `heldAtBackstoprender-gpu (gl): AMD on Apple's OpenGL driver:`
- removed embedded strings: `heldAtBackstoprender-gpu (gl): AMD on Apple's OpenGL driver:`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,244 / 291 |
| Exports / imports | 184 / 292 |
| Code bytes (function bodies) | 4,549,084 (4.3 MB) |
| Total local variables | 34,635 |
| Instructions (scanable bodies) | 2,128,513 |
| Data segments / bytes | 4,620 / 1,004,774 |
| Element segments / entries | 1 / 813 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `754bbf847cb465e9.11602` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,612 | 188 |
| 2 | import | 3,510 | 292 |
| 3 | function | 3,306 | 3244 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,473 | 184 |
| 9 | element | 1,633 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,555,051 | 3244 |
| 11 | data | 1,042,122 | 4620 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

292 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `RmZY.IjW9` | memory | `[128..14648]` |
| 0 | `RmZY.rkqc` | func | `(i32) -> (f64)` |
| 1 | `RmZY.JTv1` | func | `(i32 i32) -> (i32)` |
| 2 | `RmZY.UrDN` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `RmZY.jILo` | func | `(i32) -> ()` |
| 4 | `RmZY.Fc5V` | func | `(i32) -> (i32)` |
| 5 | `RmZY.MKmn` | func | `(i32 i32 i32) -> ()` |
| 6 | `RmZY.X71V` | func | `(i32) -> (i32)` |
| 7 | `RmZY.WoPe` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `RmZY.vhsi` | func | `(i32) -> (i32)` |
| 9 | `RmZY.stYv` | func | `(i32 i32) -> ()` |
| 10 | `RmZY.dXHR` | func | `(i32 i32) -> ()` |
| 11 | `RmZY.jdua` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `RmZY.v9e4` | func | `(i32 i32) -> (i32)` |
| 13 | `RmZY.zojy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `RmZY.IE4q` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `RmZY.d2c1` | func | `(i32) -> (i32)` |
| 16 | `RmZY.x029` | func | `(i32 i32) -> (i32)` |
| 17 | `RmZY.f9Cg` | func | `(i32 i32) -> (i32)` |
| 18 | `RmZY.qWJM` | func | `(i32 i32) -> ()` |
| 19 | `RmZY.xMhr` | func | `(i32) -> (i32)` |
| 20 | `RmZY.Aey1` | func | `(i32) -> (i32)` |
| 21 | `RmZY.XMgV` | func | `(i32) -> (i32)` |
| 22 | `RmZY.ckwd` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `RmZY.rcv3` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `RmZY.v7hl` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `RmZY.vane` | func | `(i32) -> ()` |
| 26 | `RmZY.TG5t` | func | `(i32 i32) -> ()` |
| 27 | `RmZY.KBzB` | func | `(i32 i32) -> ()` |
| 28 | `RmZY.WjAi` | func | `(i32 i32) -> (i32)` |
| 29 | `RmZY.ERPa` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `RmZY.s9MC` | func | `(i32) -> (i32)` |
| 31 | `RmZY.l6P7` | func | `() -> (f64)` |
| 32 | `RmZY.mfyG` | func | `(i32 i32) -> ()` |
| 33 | `RmZY.xZ6y` | func | `(i32) -> (i32)` |
| 34 | `RmZY.DzRs` | func | `(i32) -> (i32)` |
| 35 | `RmZY.jsY6` | func | `(i32 i32 i32) -> (i32)` |
| 36 | `RmZY.LQqi` | func | `(i32) -> (i32)` |
| 37 | `RmZY.UkKv` | func | `(i32) -> (i32)` |
| 38 | `RmZY.zHV3` | func | `(i32) -> (i32)` |
| 39 | `RmZY.RsPN` | func | `(i32 i32) -> (i32)` |
| 40 | `RmZY.I0Gj` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `RmZY.o1FP` | func | `(i32) -> (i32)` |
| 42 | `RmZY.wnDH` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `RmZY.CL4J` | func | `(i32) -> (i32)` |
| 44 | `RmZY.MCwD` | func | `(i32 i32) -> ()` |
| 45 | `RmZY.rYKa` | func | `(i32 i32) -> (i32)` |
| 46 | `RmZY.Pohw` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `RmZY.G9ZG` | func | `(i32) -> (i32)` |
| 48 | `RmZY.aq7h` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `RmZY.Iz7A` | func | `(i32) -> ()` |
| 50 | `RmZY.q32t` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `RmZY.KjbP` | func | `() -> (i32)` |
| 52 | `RmZY.th0t` | func | `(i32 i32 i32) -> ()` |
| 53 | `RmZY.WWxU` | func | `(i32 i32) -> ()` |
| 54 | `RmZY.MbxW` | func | `(i32 i32) -> ()` |
| 55 | `RmZY.mGrA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `RmZY.Qo2s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `RmZY.eSYC` | func | `(i32 f32 f32) -> ()` |
| 58 | `RmZY.tNZR` | func | `(i32 f32 f32) -> ()` |
| 59 | `RmZY.Gxps` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `RmZY.Sq8J` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `RmZY.RxqI` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `RmZY.MXKJ` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `RmZY.UuTL` | func | `(i32 i32 i32) -> ()` |
| 64 | `RmZY.BCn4` | func | `(i32 i32 i32) -> ()` |
| 65 | `RmZY.IuIk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `RmZY.wUVf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `RmZY.w9Gw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `RmZY.VnrW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `RmZY.vwxr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `RmZY.s8QC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `RmZY.t7ZW` | func | `(i32) -> (i32)` |
| 72 | `RmZY.nIdg` | func | `(i32) -> ()` |
| 73 | `RmZY.BfuP` | func | `(i32) -> (i32)` |
| 74 | `RmZY.aMXK` | func | `(i32 i32) -> (i32)` |
| 75 | `RmZY.mybJ` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `RmZY.Sxdj` | func | `(i32 i32 i32) -> ()` |
| 77 | `RmZY.DaWe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `RmZY.xgBO` | func | `() -> (f64)` |
| 79 | `RmZY.tD6A` | func | `() -> (f64)` |
| 80 | `RmZY.tfVU` | func | `(i32 i32) -> ()` |
| 81 | `RmZY.dncG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `RmZY.WNqw` | func | `(i32 i32 i32) -> ()` |
| 83 | `RmZY.DzgE` | func | `(i32 i32 i32) -> ()` |
| 84 | `RmZY.VJZJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `RmZY.lCNI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `RmZY.HS58` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `RmZY.qvOV` | func | `(i32 i32) -> ()` |
| 88 | `RmZY.SYWS` | func | `(i32 i32) -> ()` |
| 89 | `RmZY.LQpl` | func | `(i32 i32 i32) -> ()` |
| 90 | `RmZY.pFI2` | func | `(i32 i32 i32) -> ()` |
| 91 | `RmZY.D7vZ` | func | `(i32) -> (i32)` |
| 92 | `RmZY.y9pZ` | func | `(i32 i32) -> ()` |
| 93 | `RmZY.w2F3` | func | `(i32 i32) -> ()` |
| 94 | `RmZY.Fjol` | func | `(i32 i32 i32) -> ()` |
| 95 | `RmZY.WLFR` | func | `(i32 i32 i32) -> ()` |
| 96 | `RmZY.AqJr` | func | `(i32) -> (i32)` |
| 97 | `RmZY.z36W` | func | `(i32) -> (i32)` |
| 98 | `RmZY.D9qb` | func | `(i32 i32) -> (i32)` |
| 99 | `RmZY.VYFh` | func | `(i32 i32) -> (i32)` |
| 100 | `RmZY.C4jJ` | func | `(i32 i32) -> ()` |
| 101 | `RmZY.llvC` | func | `(i32 i32) -> ()` |
| 102 | `RmZY.wDLQ` | func | `(i32 i32 i32) -> ()` |
| 103 | `RmZY.JkhF` | func | `(i32 i32 i32) -> ()` |
| 104 | `RmZY.EZKA` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `RmZY.TV7f` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `RmZY.rU4o` | func | `(i32 i32 f32) -> ()` |
| 107 | `RmZY.mmW8` | func | `(i32 i32 f32) -> ()` |
| 108 | `RmZY.bPWS` | func | `(i32 i32 i32) -> ()` |
| 109 | `RmZY.wPCC` | func | `(i32 i32 i32) -> ()` |
| 110 | `RmZY.lzk8` | func | `(i32 i32 i32) -> ()` |
| 111 | `RmZY.F2fV` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `RmZY.yYtM` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `RmZY.TIQV` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `RmZY.F3Cs` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `RmZY.eOyl` | func | `(i32 i32) -> ()` |
| 116 | `RmZY.rU8H` | func | `(i32 i32) -> ()` |
| 117 | `RmZY.P6xr` | func | `(i32 i32) -> ()` |
| 118 | `RmZY.AmHi` | func | `(i32 i32) -> ()` |
| 119 | `RmZY.Ngce` | func | `(i32) -> (i32)` |
| 120 | `RmZY.o8pl` | func | `(i32) -> (i32)` |
| 121 | `RmZY.fNd0` | func | `(i32) -> (i32)` |
| 122 | `RmZY.Lrkl` | func | `(i32) -> (i32)` |
| 123 | `RmZY.D4oU` | func | `(i32 i32) -> ()` |
| 124 | `RmZY.b4cT` | func | `(i32 i32) -> ()` |
| 125 | `RmZY.KvI2` | func | `(i32 i32) -> ()` |
| 126 | `RmZY.kjiK` | func | `(i32 i32) -> ()` |
| 127 | `RmZY.Mq0Y` | func | `(i32 i32) -> (i32)` |
| 128 | `RmZY.bhw9` | func | `(i32 i32) -> (i32)` |
| 129 | `RmZY.KHad` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `RmZY.EH8M` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `RmZY.QhsM` | func | `(i32) -> (i32)` |
| 132 | `RmZY.vhbx` | func | `(i32) -> (i32)` |
| 133 | `RmZY.Zw0m` | func | `(i32 i32) -> ()` |
| 134 | `RmZY.Fh4o` | func | `(i32 i32) -> ()` |
| 135 | `RmZY.hNdO` | func | `(i32) -> (i32)` |
| 136 | `RmZY.ZOfO` | func | `(i32 i32) -> ()` |
| 137 | `RmZY.i2BU` | func | `(i32 i32) -> ()` |
| 138 | `RmZY.sqdf` | func | `(i32 i32 i32) -> ()` |
| 139 | `RmZY.Ba8C` | func | `(i32 i32 i32) -> ()` |
| 140 | `RmZY.GR40` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `RmZY.dhjT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `RmZY.mbcq` | func | `(i32 i32) -> ()` |
| 143 | `RmZY.my6V` | func | `(i32 i32 i32) -> ()` |
| 144 | `RmZY.BreK` | func | `(i32 i32 i32) -> ()` |
| 145 | `RmZY.WxNy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `RmZY.nOYr` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `RmZY.EDPE` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `RmZY.EfYI` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `RmZY.sGoY` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `RmZY.eDA1` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `RmZY.OhLF` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `RmZY.rzHS` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `RmZY.dp4C` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `RmZY.emSd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `RmZY.Evp4` | func | `(i32) -> (i32)` |
| 156 | `RmZY.X7TY` | func | `(i32) -> (i32)` |
| 157 | `RmZY.XSjw` | func | `(i32) -> (i32)` |
| 158 | `RmZY.pODH` | func | `(i32) -> (i32)` |
| 159 | `RmZY.sx5Q` | func | `() -> (i32)` |
| 160 | `RmZY.d9G6` | func | `() -> (i32)` |
| 161 | `RmZY.PkcP` | func | `() -> (i32)` |
| 162 | `RmZY.W3Xe` | func | `() -> (i32)` |
| 163 | `RmZY.zeCx` | func | `(i32 i32) -> (i32)` |
| 164 | `RmZY.t5Vf` | func | `(i32) -> ()` |
| 165 | `RmZY.t3Jd` | func | `(i32 i32) -> (i32)` |
| 166 | `RmZY.bNQ9` | func | `(i32) -> (i32)` |
| 167 | `RmZY.SZb3` | func | `(i32) -> (i32)` |
| 168 | `RmZY.XB2C` | func | `(i32 i32) -> ()` |
| 169 | `RmZY.ftT3` | func | `(i32) -> (i32)` |
| 170 | `RmZY.I3iy` | func | `(i32 i32) -> ()` |
| 171 | `RmZY.o9x2` | func | `(i32) -> (i32)` |
| 172 | `RmZY.Ocyz` | func | `(i32) -> (i32)` |
| 173 | `RmZY.tjYk` | func | `(i32) -> ()` |
| 174 | `RmZY.S9vd` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `RmZY.ch6N` | func | `(i32) -> (i32)` |
| 176 | `RmZY.A4W1` | func | `(i32) -> (i32)` |
| 177 | `RmZY.dCKH` | func | `(i32 i32) -> (i32)` |
| 178 | `RmZY.UWzh` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `RmZY.RGLx` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `RmZY.Yvfg` | func | `(i32) -> (i32)` |
| 181 | `RmZY.leWl` | func | `(i32) -> (i32)` |
| 182 | `RmZY.kCWI` | func | `(i32) -> (i32)` |
| 183 | `RmZY.NeiB` | func | `(i32) -> ()` |
| 184 | `RmZY.aO64` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `RmZY.M7Mn` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `RmZY.sNKu` | func | `(i32 i32) -> ()` |
| 187 | `RmZY.ZSCm` | func | `(i32 i32 i32) -> ()` |
| 188 | `RmZY.gw2N` | func | `(i32 i32) -> ()` |
| 189 | `RmZY.F7dN` | func | `(i32 i32 i32) -> ()` |
| 190 | `RmZY.a1kL` | func | `(i32 i32) -> ()` |
| 191 | `RmZY.DNjz` | func | `(i32 i32) -> ()` |
| 192 | `RmZY.uIvo` | func | `(i32 i32) -> ()` |
| 193 | `RmZY.Dh3Z` | func | `(i32 i32) -> ()` |
| 194 | `RmZY.uYiw` | func | `(i32) -> (i32)` |
| 195 | `RmZY.DCDk` | func | `(i32 i32) -> (i32)` |
| 196 | `RmZY.y5x8` | func | `(i32) -> ()` |
| 197 | `RmZY.DHuO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `RmZY.l0xA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `RmZY.rB4r` | func | `(i32 i32) -> ()` |
| 200 | `RmZY.V0BF` | func | `(i32 i32) -> ()` |
| 201 | `RmZY.m3aq` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `RmZY.cyGC` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `RmZY.U7Z8` | func | `(i32 f32) -> ()` |
| 204 | `RmZY.KDNa` | func | `(i32 f32) -> ()` |
| 205 | `RmZY.pWUA` | func | `(i32 i32) -> ()` |
| 206 | `RmZY.rV3y` | func | `(i32 i32) -> ()` |
| 207 | `RmZY.If3j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `RmZY.o6h3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `RmZY.he6A` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `RmZY.GxNB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `RmZY.Dq7L` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `RmZY.h6ME` | func | `(i32) -> (i32)` |
| 213 | `RmZY.zo8r` | func | `(i32) -> (i32)` |
| 214 | `RmZY.DwXy` | func | `(i32 i32 i32) -> ()` |
| 215 | `RmZY.t0BP` | func | `(i32 i32 i32) -> ()` |
| 216 | `RmZY.QMJN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `RmZY.yxg5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `RmZY.cnkf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `RmZY.GETq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `RmZY.rUfx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `RmZY.gDXG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `RmZY.hNA4` | func | `(i32) -> (i32)` |
| 223 | `RmZY.wKpF` | func | `(i32) -> (i32)` |
| 224 | `RmZY.g488` | func | `(i32 i32) -> ()` |
| 225 | `RmZY.CPha` | func | `(i32 i32) -> ()` |
| 226 | `RmZY.W4ts` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `RmZY.l42o` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `RmZY.hKyS` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `RmZY.USqb` | func | `(i32) -> (i32)` |
| 230 | `RmZY.KD8g` | func | `(i32) -> (i32)` |
| 231 | `RmZY.OloD` | func | `(i32 i32) -> ()` |
| 232 | `RmZY.t7Ue` | func | `(i32 i32) -> ()` |
| 233 | `RmZY.lX22` | func | `(i32 i32 i32) -> ()` |
| 234 | `RmZY.c7Fu` | func | `(i32 i32 i32) -> ()` |
| 235 | `RmZY.Hy2m` | func | `(i32 i32 i32) -> (i32)` |
| 236 | `RmZY.CLAh` | func | `(i32) -> (i32)` |
| 237 | `RmZY.eMjg` | func | `(i32) -> (i32)` |
| 238 | `RmZY.kVrC` | func | `(i32 i32) -> ()` |
| 239 | `RmZY.s275` | func | `(i32 i32 i32) -> (i32)` |
| 240 | `RmZY.uWpD` | func | `(i32 i32) -> ()` |
| 241 | `RmZY.iFIi` | func | `(i32 i32) -> ()` |
| 242 | `RmZY.HJeD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 243 | `RmZY.wFFr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 244 | `RmZY.j46G` | func | `(i32 i32 i32) -> ()` |
| 245 | `RmZY.bIWL` | func | `(i32 i32 i32) -> ()` |
| 246 | `RmZY.kcx9` | func | `(i32 i32) -> ()` |
| 247 | `RmZY.lPvI` | func | `(i32 i32) -> ()` |
| 248 | `RmZY.c2sc` | func | `(i32 i32) -> ()` |
| 249 | `RmZY.lpvu` | func | `(i32 i32) -> ()` |
| 250 | `RmZY.llCz` | func | `(i32 i32) -> ()` |
| 251 | `RmZY.A8Fa` | func | `(i32 i32) -> ()` |
| 252 | `RmZY.vfx8` | func | `(i32 f32 f32) -> ()` |
| 253 | `RmZY.y3it` | func | `(i32 f32 f32) -> ()` |
| 254 | `RmZY.oeYL` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `RmZY.zKxL` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `RmZY.cmGx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `RmZY.IGui` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `RmZY.RVPy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 259 | `RmZY.yKjf` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `RmZY.Dgqg` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 261 | `RmZY.Jp8e` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `RmZY.HaUd` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `RmZY.qVfq` | func | `(i32 i32) -> ()` |
| 264 | `RmZY.HZ5t` | func | `(i32 i32) -> ()` |
| 265 | `RmZY.NpLO` | func | `(i32 i32) -> ()` |
| 266 | `RmZY.Kwej` | func | `(i32 i32) -> ()` |
| 267 | `RmZY.Bik7` | func | `(i32 i32) -> ()` |
| 268 | `RmZY.vRYQ` | func | `(i32 i32) -> ()` |
| 269 | `RmZY.eLXb` | func | `(i32 i32) -> ()` |
| 270 | `RmZY.oB4A` | func | `(i32 i32) -> ()` |
| 271 | `RmZY.jt6C` | func | `(i32) -> (i32)` |
| 272 | `RmZY.dASb` | func | `(i32) -> (i32)` |
| 273 | `RmZY.T00t` | func | `(i32) -> (i32)` |
| 274 | `RmZY.Uf8G` | func | `(i32) -> (i32)` |
| 275 | `RmZY.oipQ` | func | `(i32) -> ()` |
| 276 | `RmZY.QS2P` | func | `(i32 i32 i32 i32) -> ()` |
| 277 | `RmZY.J2jL` | func | `(i32) -> ()` |
| 278 | `RmZY.ClcG` | func | `(i32 i32) -> ()` |
| 279 | `RmZY.xYmH` | func | `(i32) -> ()` |
| 280 | `RmZY.C6fN` | func | `(i32 i32) -> ()` |
| 281 | `RmZY.axCx` | func | `(i32) -> (i32)` |
| 282 | `RmZY.ikU4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `RmZY.kY96` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `RmZY.zjUI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `RmZY.BqP0` | func | `(i32 i32) -> (i32)` |
| 286 | `RmZY.pa2y` | func | `(i32 i32) -> (i32)` |
| 287 | `RmZY.eemr` | func | `(i32 i32) -> (i32)` |
| 288 | `RmZY.a0VI` | func | `(f64) -> (i32)` |
| 289 | `RmZY.Nq5R` | func | `(i32 i32) -> (i32)` |
| 290 | `RmZY.YWhV` | func | `(i32 i32) -> (i32)` |

## Exports

184 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Ac9D` | func | 3254 | `() -> ()` |
| `O0fs` | func | 1587 | `(i32 i32 i32 i32) -> ()` |
| `xpFG` | func | 3316 | `(i32 i32) -> (i32 i32)` |
| `jxJN` | func | 2151 | `(i32) -> (i32)` |
| `hvEA` | func | 1898 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FRa0` | func | 3319 | `(i32 i32) -> (i32 i32)` |
| `Qaid` | func | 2715 | `(i32 i32) -> ()` |
| `cqFG` | func | 2585 | `(i32 i32) -> (i32)` |
| `Egpt` | func | 3318 | `(i32 i32) -> (i32 i32)` |
| `WTVn` | func | 1608 | `(i32 i32 i32 i32) -> (i32)` |
| `LCFx` | func | 603 | `(i32 i32 i32) -> (i32)` |
| `yCP7` | func | 621 | `(i32 i32) -> (i32)` |
| `JteG` | func | 3143 | `(i32) -> (f64)` |
| `sdTf` | func | 2841 | `(i32) -> ()` |
| `KgBp` | func | 1378 | `(i32) -> (i32)` |
| `NpD7` | func | 1196 | `(i32 i32) -> ()` |
| `nlxe` | func | 2776 | `(i32 i32) -> ()` |
| `cLdo` | func | 2753 | `(i32 i32) -> ()` |
| `C4Bd` | func | 3524 | `() -> (i32)` |
| `hxWF` | func | 2738 | `(i32) -> (i32)` |
| `aU1W` | func | 2558 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `e1Op` | func | 3123 | `(i32) -> (i32)` |
| `XmDn` | func | 2192 | `(i32 i32) -> ()` |
| `T6Qg` | func | 2259 | `(i32 i32) -> (i32)` |
| `MJSq` | func | 419 | `(i32 f64 i32) -> (i32)` |
| `WMfB` | func | 968 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `GIAS` | func | 1987 | `() -> (i32)` |
| `IPl4` | func | 2765 | `(i32 i32) -> (i32)` |
| `oDZy` | func | 3365 | `(i32 i32 i32 i32) -> ()` |
| `xz1Q` | func | 785 | `(i32 i32 i32 i32) -> (i32)` |
| `bS8r` | func | 3307 | `(i32 i32 i32) -> (i32 i32)` |
| `E9AZ` | func | 1399 | `(i32) -> ()` |
| `Z70T` | func | 2861 | `() -> (i32)` |
| `UDur` | func | 908 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `kJ3J` | func | 2152 | `(i32 i32 i32 i32) -> ()` |
| `KXwI` | func | 3075 | `(i32) -> (i32)` |
| `oRHx` | func | 1363 | `(i32) -> (i32)` |
| `Qbdb` | func | 2931 | `(i32 i32) -> ()` |
| `mHa1` | func | 757 | `(i32 i32) -> (i32)` |
| `WHoF` | func | 1618 | `(i32 i32) -> (i32)` |
| `MMhZ` | func | 1501 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `eSGk` | func | 2502 | `(i32 i32 i32 i32 i32) -> ()` |
| `SQYB` | func | 2220 | `(i32 f64) -> (i32)` |
| `QP30` | func | 1648 | `(i32 i32) -> (i32)` |
| `qUJL` | func | 950 | `(i32 i32) -> (i32)` |
| `FQJ5` | func | 2682 | `(i32) -> (i32)` |
| `DpmF` | func | 1563 | `() -> (i32)` |
| `tGWo` | func | 3453 | `(i32) -> ()` |
| `hPaj` | func | 3313 | `(i32 i32) -> (i32 i32)` |
| `lWP7` | func | 2740 | `(i32) -> (i32)` |
| `t6G5` | func | 746 | `(i32) -> (i32)` |
| `X6Ba` | func | 2440 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YAcw` | func | 2587 | `(i32 i32) -> (i32)` |
| `ybse` | func | 722 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `orM0` | func | 3054 | `(i32) -> (i32)` |
| `LcnG` | func | 3324 | `(i32) -> (i32 i32)` |
| `Epor` | func | 3510 | `() -> (i32)` |
| `QY9j` | func | 2129 | `(i32) -> (i32)` |
| `dboa` | func | 2076 | `(i32) -> ()` |
| `Jsi5` | global | 2 | `` |
| `yWYV` | func | 2015 | `(i32 i32 i32 i32) -> (i32)` |
| `Si7b` | func | 3442 | `(i32) -> ()` |
| `Rx0Y` | func | 2237 | `(i32 f64 f64 f64) -> (i32)` |
| `giAZ` | func | 1604 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rCcX` | func | 2579 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `rmOw` | func | 2070 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `nzIG` | func | 3375 | `(i32 i32 i32) -> ()` |
| `fp6c` | func | 1779 | `(i32 i32 i32 i32) -> (i32)` |
| `dY9f` | func | 3326 | `(i32) -> (i32 i32)` |
| `DkwC` | func | 710 | `(i32 i32) -> (i32)` |
| `aZ5Y` | func | 2734 | `(i32) -> (i32)` |
| `zKw1` | func | 3451 | `(i32) -> ()` |
| `cWv7` | func | 3443 | `() -> ()` |
| `FAeR` | func | 2822 | `(i32) -> ()` |
| `sezr` | func | 3315 | `(i32 i32) -> (i32 i32)` |
| `yz3r` | func | 2775 | `(i32) -> (i32)` |
| `Y7YB` | func | 1904 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TBPR` | func | 3085 | `(i32) -> (i32)` |
| `xMDP` | func | 1975 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `u0az` | func | 2533 | `(i32 i32) -> ()` |
| `XjbN` | func | 2041 | `(i32 i32 f64 f64 f64) -> ()` |
| `H0vd` | func | 3433 | `(i32 i32 i32) -> ()` |
| `Aus7` | func | 3402 | `() -> (i32)` |
| `GwaE` | func | 2943 | `(i32 i32) -> ()` |
| `TDHr` | func | 3329 | `(i32) -> (i32 i32)` |
| `QKTw` | func | 926 | `(i32 i32) -> (i32)` |
| `QAvy` | func | 3500 | `(i32) -> ()` |
| `QNnF` | func | 1732 | `(i32 f64 f64 f64) -> (i32)` |
| `CWwr` | func | 1309 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `fDvT` | func | 2763 | `(i32) -> (i32)` |
| `jgSd` | func | 2061 | `(i32 i32) -> (i32)` |
| `mPyn` | func | 1310 | `(i32 i32 i32 i32) -> (i32)` |
| `p9L6` | func | 1495 | `(i32 f64 f64) -> (i32)` |
| `d2hN` | func | 1523 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `x8Rp` | func | 993 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CUtR` | func | 2748 | `(i32 i32) -> ()` |
| `AcKB` | func | 1705 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DOpq` | func | 1762 | `(i32 i32 i32 i32 i32) -> ()` |
| `v1ZU` | func | 1686 | `(i32 i32 i32 i32) -> (i32)` |
| `OzhC` | func | 2736 | `(i32) -> (i32)` |
| `zt3q` | func | 3499 | `(i32) -> (i32)` |
| `ouQB` | func | 2806 | `(i32 i32) -> ()` |
| `JnNk` | func | 3340 | `() -> (i32 i32)` |
| `CMMI` | func | 2741 | `(i32) -> (i32)` |
| `biZO` | func | 3317 | `(i32 i32) -> (i32 i32)` |
| `X7E5` | func | 1988 | `(i32 f64) -> (f64)` |
| `ps3B` | func | 3276 | `(i32 i32) -> (i32)` |
| `aDph` | func | 1919 | `(i32 i32) -> (i32)` |
| `czYG` | func | 2860 | `(i32 i32) -> ()` |
| `wTyr` | func | 3512 | `() -> (i32)` |
| `oOvl` | global | 1 | `` |
| `zpfy` | func | 3341 | `() -> (i32 i32)` |
| `G2X2` | func | 2285 | `(i32 i32 f64) -> ()` |
| `yKOB` | func | 2735 | `(i32) -> (i32)` |
| `pMrZ` | func | 1404 | `(i32 i32) -> (i32)` |
| `SW1w` | func | 3327 | `(i32) -> (i32 i32)` |
| `Hjkd` | func | 1855 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `wIyH` | func | 3323 | `(i32) -> (i32 i32)` |
| `UW2t` | func | 2764 | `(i32 i32) -> (i32)` |
| `FErq` | func | 2742 | `(i32) -> (i32)` |
| `kAcb` | func | 2737 | `(i32) -> (i32)` |
| `Plxj` | func | 3525 | `() -> (i32)` |
| `GiNE` | func | 1812 | `(i32) -> ()` |
| `PaJT` | func | 2049 | `(i32 i32) -> ()` |
| `uxCY` | func | 2733 | `(i32) -> (f64)` |
| `xo37` | func | 2749 | `(i32) -> ()` |
| `pnAj` | func | 2774 | `(i32) -> (i32)` |
| `Lykp` | func | 3325 | `(i32) -> (i32 i32)` |
| `W6Em` | func | 2773 | `(i32) -> (i32)` |
| `UlIj` | func | 2618 | `(i32 i32) -> (i32)` |
| `hAQf` | func | 2344 | `(i32) -> (i32)` |
| `LSng` | func | 1560 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `USBx` | func | 2372 | `(i32 f64) -> (i32)` |
| `dS1C` | func | 3061 | `(i32) -> (i32)` |
| `kFdt` | func | 1342 | `(i32 i32 i32) -> ()` |
| `sYVZ` | func | 1652 | `(i32 f64) -> (f64)` |
| `VwyR` | func | 745 | `(f64) -> (f64)` |
| `fRvK` | func | 1195 | `(i32 i32) -> (i32)` |
| `amYB` | func | 3288 | `(i32 i32) -> ()` |
| `qClo` | func | 2663 | `(i32 i32 f64) -> ()` |
| `ygPh` | func | 1649 | `(i32 i32) -> (i32)` |
| `Eftt` | func | 2662 | `(i32) -> (i32)` |
| `FvcS` | func | 1386 | `(i32) -> (i32)` |
| `CnGm` | func | 1728 | `(i32 i32) -> ()` |
| `dt60` | func | 3326 | `(i32) -> (i32 i32)` |
| `UmNI` | func | 2505 | `(i32 i32) -> ()` |
| `q9yr` | func | 807 | `(i32 i32 i32) -> (i32)` |
| `KHYU` | func | 1494 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `fUPd` | func | 2728 | `() -> (i32)` |
| `LlJx` | func | 1520 | `(i32 i32) -> (i32)` |
| `suK2` | func | 2366 | `(i32 i32) -> ()` |
| `uewv` | func | 1636 | `(i32 i32) -> (i32)` |
| `hJqI` | func | 1446 | `(i32 i32 i32) -> (i32)` |
| `FmDk` | func | 3282 | `(i32 i32 i32 i32) -> (i32)` |
| `wjMu` | func | 2466 | `(i32 f64) -> (i32)` |
| `U5e4` | func | 2750 | `(i32 i32 i32) -> (i32)` |
| `lMyd` | func | 2633 | `(i32 i32 i32 i32) -> (i32)` |
| `laAn` | func | 3376 | `(i32 i32) -> ()` |
| `m0e0` | func | 2258 | `(i32 i32) -> ()` |
| `HX4M` | func | 1780 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JJBT` | func | 951 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `l7lT` | func | 2716 | `(i32) -> (i32)` |
| `nLEu` | func | 3308 | `(i32 i32 i32) -> (i32 i32)` |
| `kqfV` | func | 1431 | `(i32 i32) -> (i32)` |
| `qYTT` | func | 1716 | `(i32 i32) -> (i32)` |
| `Cpnd` | func | 2383 | `(i32 i32) -> (i32)` |
| `ZPI2` | func | 2586 | `(i32 i32) -> (i32)` |
| `NVMb` | func | 3096 | `(i32) -> ()` |
| `VnRR` | func | 1362 | `(i32 i32 i32) -> (i32)` |
| `fbJA` | func | 2584 | `(i32 i32) -> (i32)` |
| `QEKx` | func | 1994 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `GNuw` | func | 2739 | `(i32) -> (i32)` |
| `jsgY` | func | 3339 | `() -> (i32 i32)` |
| `qC54` | func | 2945 | `(i32 i32 i32) -> (i32)` |
| `yltT` | func | 2751 | `(i32) -> (i32)` |
| `KOd8` | func | 3328 | `(i32) -> (i32 i32)` |
| `z600` | func | 3494 | `() -> (f64)` |
| `D03w` | func | 2640 | `(i32) -> (f64)` |
| `memory` | memory | 0 | `` |
| `sXxm` | func | 2415 | `(i32 i32) -> (i32)` |
| `Evsu` | func | 3314 | `(i32 i32) -> (i32 i32)` |
| `fUdz` | func | 1662 | `(i32 i32 i32) -> (i32)` |
| `SCgi` | func | 2752 | `(i32) -> (i32)` |
| `R4LG` | func | 2754 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 814 · max 814
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2245176, `i32` = i32.const 2245876

## Functions

- 3,244 bodies · 4,549,084 code bytes · avg 1.4 KB
- instruction scan: 3,244 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 117 |
| <= 128 bytes | 271 |
| <= 256 bytes | 411 |
| <= 512 bytes | 782 |
| <= 1024 bytes | 655 |
| <= 2048 bytes | 456 |
| <= 4096 bytes | 203 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,510 | 90,785 | local.get×26708, i32.const×9959, i32.load×5721, local.set×4980, local.tee×4703 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 115,127 | 55,490 | local.get×15641, i32.const×6592, i32.add×3224, i32.load×3102, local.set×3094 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 156 | 69,461 | 31,266 | local.get×9185, i32.const×3843, local.set×1729, i32.add×1481, local.tee×1427 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 5 | `(i32 i32 i32) -> (i32)` | 78 | 29,086 | 13,887 | local.get×3922, i32.const×1657, i32.load×1008, local.set×692, br_if×590 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 20,976 | 9,905 | local.get×2472, i32.load×1280, local.tee×1038, i32.const×967, end×702 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 10 | `(i32 i32 i32) -> ()` | 67 | 21,612 | 9,728 | local.get×2747, i32.const×1246, i32.load×572, local.tee×447, i32.add×431 |
| 11 | `(i32 i32) -> ()` | 95 | 19,446 | 9,347 | local.get×2707, i32.const×1030, local.tee×562, i32.load×544, local.set×544 |
| 12 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 66 | 20,759 | 9,870 | local.get×2830, i32.const×1204, local.set×570, i32.add×530, i32.load×463 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 95 | 19,795 | 8,768 | local.get×2355, i32.const×1524, local.set×490, end×405, call×328 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32) -> (i32)` | 75 | 31,700 | 14,456 | local.get×3909, i32.const×1763, local.set×788, i32.load×745, end×675 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,688 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 214 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 236 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 789 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1770 | `(i32 i32) -> (i32)` | 180 | 65,218 | 23,180 | local.get×7987, i32.const×2786, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2231 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2681 | `(i32 i32) -> ()` | 403 | 150,629 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3187 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3188 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3212 | `(i32 i32) -> ()` | 157 | 35,505 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrus
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
              !!!!!!!!!!!!!!""""""""""""""##############$$$$$$$$$$$$$$%%%%%%%%%%%%%%&&&&&&&&&&&&&&''''''''''''''(((((((((((((())))))))))))))**************++++++++++++++,,,,,,,,,,,,,,--------------....
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
one-time initialization may not be performed recursively|Top|FreshlyGrownAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGold G
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 606,552 |
| `i32.const` | 254,878 |
| `local.tee` | 110,238 |
| `local.set` | 106,830 |
| `i32.load` | 104,061 |
| `i32.add` | 97,439 |
| `end` | 89,223 |
| `br_if` | 73,531 |
| `i32.store` | 51,643 |
| `block` | 41,993 |
| `i64.store` | 36,958 |
| `i64.const` | 36,373 |
| `if` | 34,086 |
| `call` | 33,077 |
| `i64.load` | 27,107 |
| `i32.sub` | 26,848 |
| `br` | 26,278 |
| `i32.eqz` | 22,469 |
| `i32.and` | 19,270 |
| `select` | 19,183 |
| `i32.shl` | 18,395 |
| `i32.load8_u` | 18,236 |
| `i32.ne` | 18,194 |
| `i32.eq` | 16,128 |
| `i32.store8` | 14,245 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,244/3,244 (degraded: 0)
