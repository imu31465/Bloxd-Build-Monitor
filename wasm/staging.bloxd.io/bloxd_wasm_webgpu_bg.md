# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `0b7cto.2022fe5f` · analyzed 2026-12-08T03:49:03+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.3f44ccfccf62a7439c72.wasm
> 5,768,642 bytes (5.5 MB) · sha256 `66f3d9eaef063afd…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,769,098 → 5,768,642 bytes (-456)
- defined functions 3,263 → 3,262
- code bytes 4,562,086 → 4,561,626
- data bytes 1,156,102 → 1,156,127
- name-section module id `8cb0f467411c3093.12937` → `9ed495687f8e5147.12936`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,262 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,561,626 (4.4 MB) |
| Total local variables | 34,975 |
| Instructions (scanable bodies) | 2,133,002 |
| Data segments / bytes | 3,947 / 1,156,127 |
| Element segments / entries | 1 / 868 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `9ed495687f8e5147.12936` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,641 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,325 | 3262 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,743 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,567,605 | 3262 |
| 11 | data | 1,188,065 | 3947 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `fSQP.cJdz` | memory | `[128..14648]` |
| 0 | `fSQP.hWhg` | func | `(i32) -> (i32)` |
| 1 | `fSQP.MTu5` | func | `(i32) -> (f64)` |
| 2 | `fSQP.Ho1h` | func | `() -> (i32)` |
| 3 | `fSQP.w7Kn` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `fSQP.vCB3` | func | `(i32) -> ()` |
| 5 | `fSQP.QzyP` | func | `(i32 i32) -> (i32)` |
| 6 | `fSQP.ns4w` | func | `(i32) -> (i32)` |
| 7 | `fSQP.pK7S` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `fSQP.yRAy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `fSQP.iNRi` | func | `(i32) -> (i32)` |
| 10 | `fSQP.cBNy` | func | `(i32 i32) -> ()` |
| 11 | `fSQP.ekHo` | func | `(i32 i32) -> ()` |
| 12 | `fSQP.q9er` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `fSQP.hEsU` | func | `(i32 i32) -> (i32)` |
| 14 | `fSQP.tFqU` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `fSQP.Ww3W` | func | `(i32) -> (i32)` |
| 16 | `fSQP.bXp3` | func | `(i32 i32) -> (i32)` |
| 17 | `fSQP.zLkp` | func | `(i32 i32) -> (i32)` |
| 18 | `fSQP.zb9u` | func | `(i32 i32) -> ()` |
| 19 | `fSQP.zKEs` | func | `(i32) -> (i32)` |
| 20 | `fSQP.TEMV` | func | `(i32) -> (i32)` |
| 21 | `fSQP.UpPO` | func | `(i32) -> (i32)` |
| 22 | `fSQP.Pmnp` | func | `(i32 i32) -> (i32)` |
| 23 | `fSQP.kctA` | func | `(i32 i32 i32) -> ()` |
| 24 | `fSQP.gxXp` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `fSQP.FNo1` | func | `(i32) -> (i32)` |
| 26 | `fSQP.r6QU` | func | `(i32) -> (i32)` |
| 27 | `fSQP.CB7w` | func | `(i32) -> (i32)` |
| 28 | `fSQP.sYPH` | func | `(i32) -> (i32)` |
| 29 | `fSQP.hkpq` | func | `(i32) -> (i32)` |
| 30 | `fSQP.IkBs` | func | `(i32) -> (i32)` |
| 31 | `fSQP.Eo1x` | func | `(i32 i32 i32) -> ()` |
| 32 | `fSQP.wHaj` | func | `(i32 i32) -> (i32)` |
| 33 | `fSQP.ok3t` | func | `(i32) -> (i32)` |
| 34 | `fSQP.AkGx` | func | `(i32) -> (i32)` |
| 35 | `fSQP.IIUJ` | func | `(i32) -> ()` |
| 36 | `fSQP.svfh` | func | `(i32) -> (i32)` |
| 37 | `fSQP.ajpt` | func | `(i32) -> (i32)` |
| 38 | `fSQP.qkue` | func | `(i32) -> ()` |
| 39 | `fSQP.h75u` | func | `(i32 i32) -> (i32)` |
| 40 | `fSQP.faCG` | func | `(i32 i32) -> ()` |
| 41 | `fSQP.gQUt` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `fSQP.bMIv` | func | `(i32) -> ()` |
| 43 | `fSQP.CGs1` | func | `(i32) -> ()` |
| 44 | `fSQP.RDnj` | func | `() -> (i32)` |
| 45 | `fSQP.gZ0C` | func | `(i32 i32) -> (i32)` |
| 46 | `fSQP.kTKO` | func | `(i32 i32) -> (i32)` |
| 47 | `fSQP.p0mO` | func | `(i32) -> (i32)` |
| 48 | `fSQP.HMcw` | func | `(i32) -> (i32)` |
| 49 | `fSQP.Jvff` | func | `(i32) -> (i32)` |
| 50 | `fSQP.BWr3` | func | `(i32 i32) -> ()` |
| 51 | `fSQP.sIIF` | func | `(i32) -> (i32)` |
| 52 | `fSQP.qUe8` | func | `(i32) -> ()` |
| 53 | `fSQP.rt8t` | func | `(i32 i32) -> (i32)` |
| 54 | `fSQP.NuMu` | func | `(i32) -> (i32)` |
| 55 | `fSQP.xvL0` | func | `(i32 i32) -> ()` |
| 56 | `fSQP.Ir5e` | func | `(i32 i32) -> (i32)` |
| 57 | `fSQP.cxK4` | func | `(i32 i32 i32 i32) -> ()` |
| 58 | `fSQP.NRnL` | func | `(i32) -> (i32)` |
| 59 | `fSQP.R5U1` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `fSQP.QFgM` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `fSQP.u7X6` | func | `(i32) -> ()` |
| 62 | `fSQP.kBqm` | func | `(i32 i32 i32) -> ()` |
| 63 | `fSQP.DC3W` | func | `(i32 i32) -> ()` |
| 64 | `fSQP.Dm3Y` | func | `(i32) -> (i32)` |
| 65 | `fSQP.kC7X` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `fSQP.sZ3s` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `fSQP.G7x1` | func | `(i32) -> ()` |
| 68 | `fSQP.iNxg` | func | `(i32 i32 i32) -> ()` |
| 69 | `fSQP.cXbq` | func | `(i32 i32) -> ()` |
| 70 | `fSQP.PcIw` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 71 | `fSQP.ZzXS` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 72 | `fSQP.mfRx` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `fSQP.yvNz` | func | `(i32 i32 f64) -> ()` |
| 74 | `fSQP.yWKC` | func | `(i32) -> (i32)` |
| 75 | `fSQP.fzMb` | func | `(i32 i32) -> ()` |
| 76 | `fSQP.SVW4` | func | `(i32 i32 i32) -> ()` |
| 77 | `fSQP.tYon` | func | `(i32 i32 i32 i32) -> ()` |
| 78 | `fSQP.Edfb` | func | `(i32 i32) -> ()` |
| 79 | `fSQP.DMX8` | func | `(i32 i32 i32) -> ()` |
| 80 | `fSQP.jGI8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 81 | `fSQP.yy9b` | func | `(i32) -> ()` |
| 82 | `fSQP.FyCO` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 83 | `fSQP.cmim` | func | `(i32 i32 i32) -> ()` |
| 84 | `fSQP.A3RJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `fSQP.TtL5` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `fSQP.BUk6` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 87 | `fSQP.PEjl` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 88 | `fSQP.bTkQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `fSQP.FxVU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 90 | `fSQP.ubZh` | func | `(i32 i32 i32) -> ()` |
| 91 | `fSQP.R6cE` | func | `(i32) -> ()` |
| 92 | `fSQP.qoPc` | func | `(i32) -> (i32)` |
| 93 | `fSQP.QF5C` | func | `(i32 i32) -> (i32)` |
| 94 | `fSQP.GCB8` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `fSQP.A3gw` | func | `(i32 i32 i32) -> ()` |
| 96 | `fSQP.hdKX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `fSQP.p8Lz` | func | `() -> (f64)` |
| 98 | `fSQP.iJcm` | func | `() -> (f64)` |
| 99 | `fSQP.SH93` | func | `(i32 i32) -> ()` |
| 100 | `fSQP.ahyI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `fSQP.HjFO` | func | `(i32) -> (i32)` |
| 102 | `fSQP.G7tJ` | func | `(i32) -> (i32)` |
| 103 | `fSQP.Xx2F` | func | `(i32) -> (i32)` |
| 104 | `fSQP.TSN0` | func | `() -> (i32)` |
| 105 | `fSQP.wC75` | func | `() -> (i32)` |
| 106 | `fSQP.go0w` | func | `() -> (i32)` |
| 107 | `fSQP.OyYL` | func | `() -> (i32)` |
| 108 | `fSQP.OIuF` | func | `(i32 i32) -> (i32)` |
| 109 | `fSQP.zJhG` | func | `(i32) -> ()` |
| 110 | `fSQP.Ygtc` | func | `(i32 i32) -> (i32)` |
| 111 | `fSQP.sb0J` | func | `(i32) -> (i32)` |
| 112 | `fSQP.fVFZ` | func | `() -> (f64)` |
| 113 | `fSQP.na3F` | func | `(i32 i32) -> (i32)` |
| 114 | `fSQP.Rf64` | func | `(i32) -> (i32)` |
| 115 | `fSQP.SHWl` | func | `(i32 i32) -> ()` |
| 116 | `fSQP.aVPJ` | func | `(i32 i32) -> ()` |
| 117 | `fSQP.rCh4` | func | `(i32 i32) -> ()` |
| 118 | `fSQP.FsBB` | func | `(i32 f32) -> ()` |
| 119 | `fSQP.KZ3K` | func | `(i32 f32) -> ()` |
| 120 | `fSQP.QinB` | func | `(i32 i32) -> ()` |
| 121 | `fSQP.QOZ0` | func | `(i32 i32) -> ()` |
| 122 | `fSQP.ip8f` | func | `(i32 i32) -> ()` |
| 123 | `fSQP.bgox` | func | `(i32 i32) -> ()` |
| 124 | `fSQP.Autg` | func | `(i32 i32 i32) -> ()` |
| 125 | `fSQP.ze3O` | func | `(i32 i32) -> (i32)` |
| 126 | `fSQP.NVCs` | func | `(i32 i32) -> (i32)` |
| 127 | `fSQP.t2TY` | func | `(i32 i32) -> ()` |
| 128 | `fSQP.Uiwg` | func | `(i32 i32) -> ()` |
| 129 | `fSQP.jrMo` | func | `(i32 i32) -> ()` |
| 130 | `fSQP.Cr8r` | func | `(i32 i32) -> ()` |
| 131 | `fSQP.jvSE` | func | `(i32 f64) -> ()` |
| 132 | `fSQP.KFeP` | func | `(i32 f64) -> ()` |
| 133 | `fSQP.Q3N7` | func | `(i32 i32) -> ()` |
| 134 | `fSQP.aMOZ` | func | `(i32 i32 i32) -> ()` |
| 135 | `fSQP.ZzC0` | func | `(i32 i32) -> ()` |
| 136 | `fSQP.dlW8` | func | `(i32 i32) -> (i32)` |
| 137 | `fSQP.lDBc` | func | `(i32 i32 i32) -> ()` |
| 138 | `fSQP.I2TZ` | func | `(i32 i32 i32) -> ()` |
| 139 | `fSQP.LNZZ` | func | `(i32 i32) -> (i32)` |
| 140 | `fSQP.PSD6` | func | `(i32 i32) -> (i32)` |
| 141 | `fSQP.u8iZ` | func | `(i32 i32 i32) -> ()` |
| 142 | `fSQP.qUD5` | func | `(i32 i32 i32) -> ()` |
| 143 | `fSQP.J6mC` | func | `(i32 i32) -> (i32)` |
| 144 | `fSQP.pYRM` | func | `(i32) -> (i32)` |
| 145 | `fSQP.Zrty` | func | `(i32) -> (i32)` |
| 146 | `fSQP.ic5l` | func | `(i32 i32) -> ()` |
| 147 | `fSQP.k0Fo` | func | `(i32 i32) -> ()` |
| 148 | `fSQP.PecQ` | func | `(i32 i32) -> ()` |
| 149 | `fSQP.ixX1` | func | `(i32 i32) -> ()` |
| 150 | `fSQP.hTXE` | func | `(i32 i32) -> ()` |
| 151 | `fSQP.X7IZ` | func | `(i32 i32) -> ()` |
| 152 | `fSQP.lneL` | func | `(i32 i32) -> ()` |
| 153 | `fSQP.AjtD` | func | `(i32 f64) -> ()` |
| 154 | `fSQP.Vcmk` | func | `(i32 i32) -> ()` |
| 155 | `fSQP.xsWc` | func | `(i32 i32) -> ()` |
| 156 | `fSQP.iITz` | func | `(i32 i32) -> ()` |
| 157 | `fSQP.cXuV` | func | `(i32 i32) -> ()` |
| 158 | `fSQP.nRG0` | func | `(i32 i32) -> ()` |
| 159 | `fSQP.NAal` | func | `(i32 i32) -> ()` |
| 160 | `fSQP.PxbD` | func | `(i32 i32) -> ()` |
| 161 | `fSQP.xw88` | func | `(i32 i32) -> ()` |
| 162 | `fSQP.imwM` | func | `(i32 i32) -> ()` |
| 163 | `fSQP.Ea39` | func | `(i32 i32 i32) -> ()` |
| 164 | `fSQP.QYEu` | func | `(i32 i32 i32) -> ()` |
| 165 | `fSQP.MMDY` | func | `(i32 i32) -> (i32)` |
| 166 | `fSQP.Er0l` | func | `(i32 i32) -> ()` |
| 167 | `fSQP.e1ZG` | func | `(i32 i32) -> ()` |
| 168 | `fSQP.Ov0J` | func | `(i32 f64) -> ()` |
| 169 | `fSQP.XBIz` | func | `(i32 i32) -> ()` |
| 170 | `fSQP.YF9V` | func | `(i32 i32) -> ()` |
| 171 | `fSQP.BXeJ` | func | `(i32 i32) -> ()` |
| 172 | `fSQP.zqo5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `fSQP.wDcF` | func | `(i32 f64) -> ()` |
| 174 | `fSQP.c2rG` | func | `(i32 f64) -> ()` |
| 175 | `fSQP.jpU1` | func | `(i32 f64) -> ()` |
| 176 | `fSQP.uZJj` | func | `(i32 f64) -> ()` |
| 177 | `fSQP.BhzO` | func | `(i32 i32) -> ()` |
| 178 | `fSQP.CI1T` | func | `(i32 i32) -> ()` |
| 179 | `fSQP.RESN` | func | `(i32 i32) -> ()` |
| 180 | `fSQP.Y49b` | func | `(i32 i32) -> ()` |
| 181 | `fSQP.P13f` | func | `(i32 i32) -> ()` |
| 182 | `fSQP.Yn2B` | func | `(i32 i32 i32) -> ()` |
| 183 | `fSQP.GYeo` | func | `(i32 i32) -> ()` |
| 184 | `fSQP.gF4F` | func | `(i32 f32) -> ()` |
| 185 | `fSQP.oPpp` | func | `(i32 i32) -> ()` |
| 186 | `fSQP.noPK` | func | `(i32 i32) -> ()` |
| 187 | `fSQP.Im3V` | func | `(i32 i32) -> ()` |
| 188 | `fSQP.ZJbH` | func | `(i32 i32) -> ()` |
| 189 | `fSQP.AGG7` | func | `(i32 i32) -> ()` |
| 190 | `fSQP.oUgK` | func | `(i32 i32) -> ()` |
| 191 | `fSQP.o9Mx` | func | `(i32 i32) -> ()` |
| 192 | `fSQP.KHBc` | func | `(i32 i32) -> ()` |
| 193 | `fSQP.g8cB` | func | `(i32 i32) -> ()` |
| 194 | `fSQP.edmj` | func | `(i32 i32) -> ()` |
| 195 | `fSQP.V5bM` | func | `(i32 i32) -> ()` |
| 196 | `fSQP.RRrP` | func | `(i32 i32) -> ()` |
| 197 | `fSQP.RU5f` | func | `(i32 i32) -> (i32)` |
| 198 | `fSQP.t9LB` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `fSQP.S2G3` | func | `(i32 i32) -> ()` |
| 200 | `fSQP.FVdu` | func | `(i32 i32 i32) -> ()` |
| 201 | `fSQP.fOO3` | func | `(i32 i32) -> (i32)` |
| 202 | `fSQP.wOra` | func | `(i32) -> (i32)` |
| 203 | `fSQP.AkmQ` | func | `(i32 i32) -> ()` |
| 204 | `fSQP.vGgF` | func | `(i32 i32) -> ()` |
| 205 | `fSQP.sLPE` | func | `(i32 i32) -> ()` |
| 206 | `fSQP.kdED` | func | `(i32 i32) -> ()` |
| 207 | `fSQP.mNjf` | func | `(i32 i32) -> ()` |
| 208 | `fSQP.zzhs` | func | `(i32 i32) -> ()` |
| 209 | `fSQP.JCAW` | func | `(i32 i32) -> ()` |
| 210 | `fSQP.u7VX` | func | `(i32 i32) -> ()` |
| 211 | `fSQP.eqMk` | func | `(i32) -> (i32)` |
| 212 | `fSQP.t4GV` | func | `(i32 i32 i32) -> ()` |
| 213 | `fSQP.XpKD` | func | `(i32 i32) -> ()` |
| 214 | `fSQP.QEom` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `fSQP.hvVi` | func | `(i32 i32) -> ()` |
| 216 | `fSQP.ThNE` | func | `(i32) -> ()` |
| 217 | `fSQP.oKhj` | func | `(i32 i32) -> ()` |
| 218 | `fSQP.szdQ` | func | `(i32) -> (i32)` |
| 219 | `fSQP.EwgW` | func | `(i32 i32 i32) -> ()` |
| 220 | `fSQP.BHA6` | func | `(i32 i32) -> ()` |
| 221 | `fSQP.fIrk` | func | `(i32 i32) -> ()` |
| 222 | `fSQP.tNX6` | func | `(i32 i32) -> ()` |
| 223 | `fSQP.AdMi` | func | `(i32 i32) -> ()` |
| 224 | `fSQP.z2Tf` | func | `(i32 i32) -> (i32)` |
| 225 | `fSQP.ABRf` | func | `(i32 i32) -> ()` |
| 226 | `fSQP.wCz7` | func | `(i32 i32) -> ()` |
| 227 | `fSQP.mZg1` | func | `(i32 i32) -> ()` |
| 228 | `fSQP.shYm` | func | `(i32 i32) -> ()` |
| 229 | `fSQP.sPI8` | func | `(i32 i32) -> ()` |
| 230 | `fSQP.pnTJ` | func | `(i32 i32) -> ()` |
| 231 | `fSQP.OnfL` | func | `(i32 i32) -> ()` |
| 232 | `fSQP.oGZc` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `fSQP.pPZr` | func | `(i32) -> (i32)` |
| 234 | `fSQP.Oo93` | func | `(i32) -> ()` |
| 235 | `fSQP.EOwx` | func | `(i32 f64) -> ()` |
| 236 | `fSQP.inRt` | func | `(i32 i32) -> ()` |
| 237 | `fSQP.dB0s` | func | `(i32 i32) -> ()` |
| 238 | `fSQP.q4Eu` | func | `(i32 i32 i32) -> ()` |
| 239 | `fSQP.dyL3` | func | `(i32 i32) -> (i32)` |
| 240 | `fSQP.e4Bh` | func | `(i32 i32) -> ()` |
| 241 | `fSQP.EkeT` | func | `(i32 i32) -> ()` |
| 242 | `fSQP.F6Bh` | func | `(i32 i32) -> ()` |
| 243 | `fSQP.PJ6d` | func | `(i32 i32 i32) -> ()` |
| 244 | `fSQP.CTIl` | func | `(i32 i32) -> ()` |
| 245 | `fSQP.bvAD` | func | `(i32 i32) -> ()` |
| 246 | `fSQP.NJ6e` | func | `(i32 i32) -> ()` |
| 247 | `fSQP.CsMh` | func | `(i32 i32 i32) -> ()` |
| 248 | `fSQP.c9ff` | func | `(i32 i32) -> ()` |
| 249 | `fSQP.HYUT` | func | `(i32 i32) -> ()` |
| 250 | `fSQP.MQVc` | func | `(i32 i32 i32) -> ()` |
| 251 | `fSQP.XkEA` | func | `(i32 i32) -> (i32)` |
| 252 | `fSQP.o3QM` | func | `(i32 i32) -> ()` |
| 253 | `fSQP.Hnnw` | func | `(i32 i32 i32) -> ()` |
| 254 | `fSQP.eqro` | func | `(i32 i32) -> ()` |
| 255 | `fSQP.FRaN` | func | `(i32 f64) -> ()` |
| 256 | `fSQP.CqOM` | func | `(i32 i32) -> ()` |
| 257 | `fSQP.cd7b` | func | `(i32 f64) -> ()` |
| 258 | `fSQP.EOCW` | func | `(i32 i32 i32) -> ()` |
| 259 | `fSQP.NkSs` | func | `(i32 i32) -> ()` |
| 260 | `fSQP.GQ9O` | func | `(i32 i32 i32) -> ()` |
| 261 | `fSQP.uRE3` | func | `(i32 i32) -> ()` |
| 262 | `fSQP.RPdo` | func | `(i32 i32) -> ()` |
| 263 | `fSQP.BtQx` | func | `(i32 i32) -> ()` |
| 264 | `fSQP.Rjcs` | func | `(i32 i32 i32) -> ()` |
| 265 | `fSQP.xIdx` | func | `(i32 i32) -> ()` |
| 266 | `fSQP.txR4` | func | `(i32 i32) -> ()` |
| 267 | `fSQP.FhKt` | func | `(i32 i32) -> ()` |
| 268 | `fSQP.P4Mq` | func | `(i32 i32) -> ()` |
| 269 | `fSQP.JfJv` | func | `(i32 f32) -> ()` |
| 270 | `fSQP.gQC6` | func | `(i32 f32) -> ()` |
| 271 | `fSQP.aYbs` | func | `(i32 i32) -> ()` |
| 272 | `fSQP.yBWA` | func | `(i32 i32) -> ()` |
| 273 | `fSQP.NfRj` | func | `(i32 i32) -> ()` |
| 274 | `fSQP.HdbC` | func | `(i32 i32) -> ()` |
| 275 | `fSQP.etyB` | func | `(i32 i32) -> ()` |
| 276 | `fSQP.trkO` | func | `(i32 i32) -> ()` |
| 277 | `fSQP.Wyt5` | func | `(i32 i32) -> ()` |
| 278 | `fSQP.AbxD` | func | `(i32 i32) -> ()` |
| 279 | `fSQP.Bp4l` | func | `(i32 i32) -> ()` |
| 280 | `fSQP.vFdH` | func | `(i32 i32) -> ()` |
| 281 | `fSQP.ZKIg` | func | `(i32 i32) -> ()` |
| 282 | `fSQP.xHyX` | func | `(i32 i32) -> ()` |
| 283 | `fSQP.DLns` | func | `(i32 i32) -> ()` |
| 284 | `fSQP.xTd0` | func | `(i32 i32) -> ()` |
| 285 | `fSQP.IkK4` | func | `(i32 i32) -> ()` |
| 286 | `fSQP.M8wL` | func | `(i32 i32) -> ()` |
| 287 | `fSQP.Zcgc` | func | `(i32 i32) -> ()` |
| 288 | `fSQP.ajXO` | func | `(i32 i32) -> ()` |
| 289 | `fSQP.JeY1` | func | `(i32 i32 i32) -> ()` |
| 290 | `fSQP.DtKG` | func | `(i32 i32 i32) -> ()` |
| 291 | `fSQP.X1vb` | func | `(i32 i32) -> ()` |
| 292 | `fSQP.Nacm` | func | `(i32 i32) -> ()` |
| 293 | `fSQP.FUj6` | func | `(i32 i32) -> ()` |
| 294 | `fSQP.uWL5` | func | `(i32 i32) -> ()` |
| 295 | `fSQP.AHX9` | func | `(i32 i32) -> ()` |
| 296 | `fSQP.HgHK` | func | `(i32 i32) -> ()` |
| 297 | `fSQP.QxA5` | func | `(i32 i32) -> ()` |
| 298 | `fSQP.xG5n` | func | `(i32 i32) -> ()` |
| 299 | `fSQP.RLZH` | func | `(i32 i32) -> ()` |
| 300 | `fSQP.Rd6H` | func | `(i32 i32) -> ()` |
| 301 | `fSQP.gGVR` | func | `(i32 i32) -> ()` |
| 302 | `fSQP.ueBz` | func | `(i32 i32) -> (i32)` |
| 303 | `fSQP.sKqG` | func | `(i32 i32) -> ()` |
| 304 | `fSQP.i8ld` | func | `(i32 i32 i32) -> ()` |
| 305 | `fSQP.SKb0` | func | `(i32 i32) -> ()` |
| 306 | `fSQP.Ci8P` | func | `(i32 i32) -> ()` |
| 307 | `fSQP.mKzG` | func | `(i32 i32) -> ()` |
| 308 | `fSQP.FDmB` | func | `(i32 i32 i32) -> ()` |
| 309 | `fSQP.MV4p` | func | `(i32 i32) -> (i32)` |
| 310 | `fSQP.XnoM` | func | `(i32 i32 i32) -> ()` |
| 311 | `fSQP.yCcm` | func | `(i32 i32 i32) -> ()` |
| 312 | `fSQP.i5bd` | func | `(i32 i32) -> ()` |
| 313 | `fSQP.fJtD` | func | `(i32 i32) -> ()` |
| 314 | `fSQP.dEZP` | func | `(i32 i32) -> ()` |
| 315 | `fSQP.V2ig` | func | `(i32 i32) -> ()` |
| 316 | `fSQP.iX8P` | func | `(i32 i32) -> (i32)` |
| 317 | `fSQP.MMTe` | func | `(i32) -> (i32)` |
| 318 | `fSQP.y4W0` | func | `(i32) -> (i32)` |
| 319 | `fSQP.nUfC` | func | `(i32) -> (i32)` |
| 320 | `fSQP.a4Xs` | func | `(i32) -> (i32)` |
| 321 | `fSQP.EDzE` | func | `(i32) -> (i32)` |
| 322 | `fSQP.GMJX` | func | `(i32) -> (i32)` |
| 323 | `fSQP.Nj3q` | func | `(i32) -> (i32)` |
| 324 | `fSQP.QlAE` | func | `(i32) -> (i32)` |
| 325 | `fSQP.hLcJ` | func | `(i32) -> (i32)` |
| 326 | `fSQP.vqg3` | func | `(i32) -> (i32)` |
| 327 | `fSQP.NGbm` | func | `(i32) -> (i32)` |
| 328 | `fSQP.ahB7` | func | `(i32) -> (i32)` |
| 329 | `fSQP.qdnu` | func | `(i32) -> (i32)` |
| 330 | `fSQP.m8aR` | func | `(i32) -> (i32)` |
| 331 | `fSQP.j4Fq` | func | `(i32) -> (f64)` |
| 332 | `fSQP.KaRl` | func | `(i32) -> (f64)` |
| 333 | `fSQP.iTj6` | func | `(i32) -> (i32)` |
| 334 | `fSQP.dezc` | func | `(i32) -> (f64)` |
| 335 | `fSQP.WfWM` | func | `(i32) -> (i32)` |
| 336 | `fSQP.o7J4` | func | `(i32) -> (i32)` |
| 337 | `fSQP.Co6z` | func | `(i32) -> (i32)` |
| 338 | `fSQP.ihHq` | func | `(i32) -> (i32)` |
| 339 | `fSQP.DNVK` | func | `(i32) -> (i32)` |
| 340 | `fSQP.xiV8` | func | `(i32) -> (i32)` |
| 341 | `fSQP.pxyb` | func | `(i32) -> (i32)` |
| 342 | `fSQP.U2Yt` | func | `(i32) -> (i32)` |
| 343 | `fSQP.M3Ff` | func | `(i32) -> (i32)` |
| 344 | `fSQP.pQvk` | func | `(i32) -> (i32)` |
| 345 | `fSQP.eACr` | func | `(i32) -> (i32)` |
| 346 | `fSQP.Ae3p` | func | `(i32) -> (i32)` |
| 347 | `fSQP.xr1c` | func | `(i32) -> (i32)` |
| 348 | `fSQP.Neje` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `fSQP.N8lH` | func | `() -> (i32)` |
| 350 | `fSQP.GrWv` | func | `(i32 i32) -> ()` |
| 351 | `fSQP.dLpk` | func | `(i32 i32 i32) -> ()` |
| 352 | `fSQP.gdPf` | func | `(i32 i32 i32) -> ()` |
| 353 | `fSQP.oAT1` | func | `(i32 i32) -> (i32)` |
| 354 | `fSQP.ChJt` | func | `(i32) -> (i32)` |
| 355 | `fSQP.W6OZ` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `fSQP.H3jx` | func | `(i32) -> ()` |
| 357 | `fSQP.TicS` | func | `(i32) -> (i32)` |
| 358 | `fSQP.LVR7` | func | `(i32 i32) -> ()` |
| 359 | `fSQP.vwOt` | func | `(i32) -> (i32)` |
| 360 | `fSQP.dk1l` | func | `(i32) -> (i32)` |
| 361 | `fSQP.NvBK` | func | `(i32) -> (i32)` |
| 362 | `fSQP.I94A` | func | `(i32) -> (i32)` |
| 363 | `fSQP.x8qF` | func | `(i32) -> (i32)` |
| 364 | `fSQP.Q59O` | func | `(i32 i32) -> ()` |
| 365 | `fSQP.XRxP` | func | `(i32 i32) -> ()` |
| 366 | `fSQP.YuA3` | func | `(i32 i32) -> ()` |
| 367 | `fSQP.Voz5` | func | `(i32 i32) -> ()` |
| 368 | `fSQP.RqRW` | func | `(i32 i32) -> ()` |
| 369 | `fSQP.cvmH` | func | `(i32 i32) -> ()` |
| 370 | `fSQP.si6O` | func | `(i32 i32) -> ()` |
| 371 | `fSQP.z4We` | func | `(i32 i32 i32) -> ()` |
| 372 | `fSQP.YnB1` | func | `(i32 i32) -> ()` |
| 373 | `fSQP.Juoo` | func | `(i32 i32) -> (i32)` |
| 374 | `fSQP.kvfS` | func | `(i32) -> (i32)` |
| 375 | `fSQP.exMx` | func | `(i32) -> (i32)` |
| 376 | `fSQP.sVzY` | func | `(i32 i32) -> ()` |
| 377 | `fSQP.cYzR` | func | `(i32) -> (i32)` |
| 378 | `fSQP.Qog4` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `fSQP.WWdt` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `fSQP.TRH7` | func | `(i32 i32) -> ()` |
| 381 | `fSQP.oo4u` | func | `(i32) -> (i32)` |
| 382 | `fSQP.S68v` | func | `(i32) -> (i32)` |
| 383 | `fSQP.maeT` | func | `(i32) -> (i32)` |
| 384 | `fSQP.JOuy` | func | `(i32) -> (i32)` |
| 385 | `fSQP.yp3F` | func | `(i32) -> (i32)` |
| 386 | `fSQP.dqi8` | func | `(i32) -> (i32)` |
| 387 | `fSQP.sdQ6` | func | `(i32 i32) -> ()` |
| 388 | `fSQP.n4zA` | func | `(i32 i32) -> (i32)` |
| 389 | `fSQP.mGAP` | func | `(i32 i32) -> (i32)` |
| 390 | `fSQP.bKWZ` | func | `(i32 i32) -> (i32)` |
| 391 | `fSQP.qyH0` | func | `(i32 i32) -> (i32)` |
| 392 | `fSQP.yFHJ` | func | `(i32 i32) -> (i32)` |
| 393 | `fSQP.SEyk` | func | `(i32 i32) -> (i32)` |
| 394 | `fSQP.Pfzk` | func | `(f64) -> (i32)` |
| 395 | `fSQP.Fu3n` | func | `(i32 i32) -> (i32)` |
| 396 | `fSQP.PBPV` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `drBv` | func | 3390 | `(i32 i32) -> (i32)` |
| `Bxl9` | func | 2098 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `r1vy` | func | 3448 | `(i32) -> (i32 i32)` |
| `uopW` | func | 765 | `(i32 i32) -> (i32)` |
| `I78M` | func | 3234 | `(i32) -> (i32)` |
| `rRod` | func | 3403 | `(i32 i32) -> ()` |
| `kfA2` | func | 2834 | `(i32) -> (i32)` |
| `gmLN` | func | 3447 | `(i32) -> (i32 i32)` |
| `njwi` | func | 3568 | `() -> ()` |
| `BDpg` | func | 2710 | `(i32 i32) -> (i32)` |
| `RMUp` | func | 1761 | `(i32 f64) -> (f64)` |
| `zVeH` | func | 1487 | `(i32) -> (i32)` |
| `UYre` | func | 2830 | `(i32) -> (i32)` |
| `gmft` | func | 2670 | `(i32 i32) -> (i32)` |
| `onfA` | func | 3566 | `(i32) -> ()` |
| `Ydoe` | func | 3198 | `(i32) -> (i32)` |
| `zajM` | func | 2163 | `(i32 i32) -> (i32)` |
| `CWle` | func | 892 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TOXk` | func | 3209 | `(i32) -> ()` |
| `a6Io` | func | 3656 | `(i32) -> ()` |
| `EG8b` | func | 3423 | `(i32 i32 i32) -> (i32 i32)` |
| `MJyP` | func | 824 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QNmK` | func | 3444 | `(i32) -> (i32 i32)` |
| `iJsg` | func | 2873 | `(i32) -> (i32)` |
| `DK0C` | func | 3431 | `(i32 i32) -> (i32 i32)` |
| `pSol` | func | 1844 | `(i32 i32) -> ()` |
| `KeW7` | func | 3369 | `() -> ()` |
| `NpM6` | func | 1301 | `(i32 i32) -> (i32)` |
| `TIwM` | func | 1424 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `LRDn` | func | 3050 | `(i32 i32) -> ()` |
| `z8pk` | func | 3462 | `() -> (i32 i32)` |
| `lb2N` | func | 1470 | `(i32 i32 i32) -> (i32)` |
| `UeqH` | func | 2863 | `(i32) -> (i32)` |
| `ymC5` | func | 3461 | `() -> (i32 i32)` |
| `alEB` | func | 3430 | `(i32 i32) -> (i32 i32)` |
| `ndhO` | func | 2496 | `(i32 i32) -> (i32)` |
| `Lqr0` | func | 1496 | `(i32) -> (i32)` |
| `N07v` | func | 2081 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `k6cu` | func | 1889 | `(i32 i32 i32 i32) -> (i32)` |
| `nEOz` | func | 2445 | `(i32 f64) -> (i32)` |
| `GBL6` | func | 2177 | `(i32) -> ()` |
| `Op8s` | func | 2832 | `(i32) -> (i32)` |
| `uiop` | func | 1919 | `(i32) -> ()` |
| `N4gJ` | func | 2144 | `(i32 i32 f64 f64 f64) -> ()` |
| `JqYA` | func | 2672 | `(i32 i32) -> (i32)` |
| `iFp2` | func | 1302 | `(i32 i32) -> ()` |
| `ehL2` | func | 2961 | `(i32 i32) -> ()` |
| `L7M7` | func | 1668 | `() -> (i32)` |
| `rxm9` | func | 2831 | `(i32) -> (i32)` |
| `nndh` | func | 3641 | `(f64) -> (f64)` |
| `hRga` | func | 1366 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Rljz` | func | 2865 | `(i32 i32) -> (i32)` |
| `XjMR` | func | 2833 | `(i32) -> (i32)` |
| `ZyHp` | func | 1962 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `pd6s` | func | 3435 | `(i32 i32) -> (i32 i32)` |
| `mZtw` | func | 3397 | `(i32 i32 i32 i32) -> (i32)` |
| `v7sf` | global | 1 | `` |
| `UNal` | func | 3436 | `(i32 i32) -> (i32 i32)` |
| `pXH0` | func | 2422 | `(i32) -> (i32)` |
| `Ny9z` | func | 3161 | `(i32) -> (i32)` |
| `unXq` | func | 1608 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `mkf2` | func | 2648 | `(i32 i32 i32 i32) -> ()` |
| `aIXh` | func | 2836 | `(i32) -> (i32)` |
| `TnUj` | func | 848 | `(i32) -> (i32)` |
| `ecJR` | func | 2962 | `() -> (i32)` |
| `KmFx` | func | 2940 | `(i32) -> ()` |
| `Uzr6` | func | 1075 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RLPj` | func | 1534 | `(i32) -> ()` |
| `zlPq` | func | 1060 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `kqOT` | func | 2151 | `(i32 i32) -> ()` |
| `RRG7` | func | 858 | `(i32 i32) -> (i32)` |
| `q81e` | func | 3445 | `(i32) -> (i32 i32)` |
| `dmC2` | func | 1601 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Svmg` | func | 2091 | `() -> (i32)` |
| `yqTe` | func | 2002 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qNJe` | func | 703 | `(i32 i32 i32) -> (i32)` |
| `aZVo` | func | 2673 | `(i32 i32) -> (i32)` |
| `FPe8` | func | 1758 | `(i32 i32) -> (i32)` |
| `Z6Co` | func | 909 | `(i32 i32 i32) -> (i32)` |
| `pdpC` | func | 2671 | `(i32 i32) -> (i32)` |
| `wGUI` | func | 2457 | `(i32 i32) -> (i32)` |
| `LfKY` | func | 1673 | `(i32) -> (i32)` |
| `hP6e` | func | 3433 | `(i32 i32) -> (i32 i32)` |
| `bvVk` | func | 2924 | `() -> (i32)` |
| `CqXO` | func | 3460 | `() -> (i32 i32)` |
| `zHpo` | func | 554 | `(i32 f64 i32) -> (i32)` |
| `kITB` | func | 2583 | `(i32 i32) -> ()` |
| `m5Tp` | func | 2855 | `(i32) -> (i32)` |
| `V27x` | func | 1509 | `(i32 i32) -> (i32)` |
| `D622` | func | 1602 | `(i32 f64 f64) -> (i32)` |
| `rAE8` | func | 3434 | `(i32 i32) -> (i32 i32)` |
| `Et2z` | func | 2923 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `ja5a` | func | 1721 | `(i32 i32 i32 i32) -> (i32)` |
| `yyMc` | func | 2244 | `(i32) -> (i32)` |
| `CcNr` | func | 1794 | `(i32 i32 i32 i32) -> (i32)` |
| `uSvy` | func | 1551 | `(i32 i32 i32) -> (i32)` |
| `y7LD` | func | 2780 | `(i32) -> (i32)` |
| `Ju5q` | func | 2118 | `(i32 i32 i32 i32) -> (i32)` |
| `yd0y` | func | 1848 | `(i32 f64 f64 f64) -> (i32)` |
| `nrv6` | func | 2854 | `(i32 i32) -> ()` |
| `RnVX` | func | 1002 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `WiE6` | func | 1742 | `(i32 i32) -> (i32)` |
| `gpXO` | func | 1471 | `(i32 i32 i32) -> ()` |
| `sehQ` | func | 3432 | `(i32 i32) -> (i32 i32)` |
| `NGCR` | func | 2848 | `(i32 i32) -> ()` |
| `RkrH` | func | 2726 | `(i32 i32 i32 i32) -> (i32)` |
| `wT6F` | func | 3619 | `(i32) -> ()` |
| `vHGS` | func | 2313 | `(i32 f64) -> (i32)` |
| `u8JC` | func | 2522 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bgPJ` | func | 1831 | `(i32 i32) -> (i32)` |
| `ztnt` | func | 3556 | `(i32 i32 i32) -> ()` |
| `bOHa` | func | 2681 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `VLxO` | func | 2837 | `(i32) -> (i32)` |
| `J3Uy` | func | 2010 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fSBQ` | func | 3443 | `(i32) -> (i32 i32)` |
| `A1tb` | func | 887 | `(i32 i32 i32 i32) -> (i32)` |
| `rO8i` | func | 809 | `(i32 i32) -> (i32)` |
| `SyX1` | func | 2835 | `(i32) -> (i32)` |
| `r3zF` | func | 3423 | `(i32 i32 i32) -> (i32 i32)` |
| `zqQu` | func | 2373 | `(i32 i32) -> (i32)` |
| `mzvI` | func | 2815 | `(i32) -> (i32)` |
| `TYE8` | func | 1661 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Vxbx` | func | 3423 | `(i32 i32 i32) -> (i32 i32)` |
| `ThBy` | func | 3524 | `() -> (i32)` |
| `c0ot` | func | 3035 | `(i32 i32) -> ()` |
| `Bdl5` | func | 3187 | `(i32) -> (i32)` |
| `H5om` | func | 3646 | `() -> (i32)` |
| `bgi5` | func | 2227 | `(i32) -> (i32)` |
| `hCVS` | func | 3614 | `() -> (f64)` |
| `doz3` | func | 1417 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `BOeo` | func | 2864 | `(i32 i32) -> (i32)` |
| `Adf9` | func | 2349 | `(i32 i32) -> ()` |
| `hjhr` | func | 2024 | `(i32 i32) -> (i32)` |
| `bzmF` | func | 1041 | `(i32 i32) -> (i32)` |
| `bbsz` | func | 2872 | `(i32) -> (i32)` |
| `ARiM` | func | 3446 | `(i32) -> (i32 i32)` |
| `VUDn` | func | 3645 | `() -> (i32)` |
| `O1ZK` | func | 1449 | `(i32 i32) -> (i32)` |
| `ixI8` | func | 2285 | `(i32 i32) -> ()` |
| `WYkW` | func | 730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WBKr` | func | 1418 | `(i32 i32 i32 i32) -> (i32)` |
| `psbO` | func | 3618 | `(i32) -> (i32)` |
| `ubyu` | func | 3497 | `(i32 i32 i32) -> ()` |
| `FviB` | func | 2874 | `(i32) -> (i32)` |
| `mnqt` | func | 2902 | `(i32 i32) -> ()` |
| `dyQP` | func | 2852 | `(i32) -> (i32)` |
| `JQL4` | func | 2829 | `(i32) -> (i32)` |
| `t9hz` | func | 3486 | `(i32 i32 i32 i32) -> ()` |
| `XfNR` | func | 1772 | `(i32 i32 i32) -> (i32)` |
| `uiii` | func | 3170 | `(i32) -> (i32)` |
| `EJm3` | func | 3423 | `(i32 i32 i32) -> (i32 i32)` |
| `odSb` | func | 2614 | `(i32 i32) -> ()` |
| `wx1B` | func | 3495 | `(i32 i32 i32) -> (i32)` |
| `oFNu` | func | 1759 | `(i32 i32) -> (i32)` |
| `Nckt` | func | 3422 | `(i32 i32 i32) -> (i32 i32)` |
| `DaxP` | func | 2329 | `(i32 f64 f64 f64) -> (i32)` |
| `tntq` | func | 2849 | `(i32) -> ()` |
| `RMq9` | global | 2 | `` |
| `G6sK` | func | 1714 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VZ40` | func | 2853 | `(i32) -> (i32)` |
| `bt0Z` | func | 1694 | `(i32 i32 i32 i32) -> ()` |
| `pYZM` | func | 1631 | `(i32 i32) -> (i32)` |
| `hS2M` | func | 2828 | `(i32) -> (f64)` |
| `k2hf` | func | 2814 | `(i32 i32) -> ()` |
| `IZdP` | func | 1537 | `(i32 i32) -> (i32)` |
| `v7ad` | func | 1040 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `b7Gw` | func | 2758 | `(i32) -> (i32)` |
| `b3vE` | func | 1727 | `(i32 i32) -> (i32)` |
| `YDTe` | func | 2584 | `(i32 f64) -> (i32)` |
| `HK2t` | func | 2245 | `(i32 i32 i32 i32) -> ()` |
| `DQEg` | func | 2170 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 869 · max 869
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2370568, `i32` = i32.const 2371492

## Functions

- 3,262 bodies · 4,561,626 code bytes · avg 1.4 KB
- instruction scan: 3,262 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 178 |
| <= 64 bytes | 116 |
| <= 128 bytes | 293 |
| <= 256 bytes | 429 |
| <= 512 bytes | 753 |
| <= 1024 bytes | 664 |
| <= 2048 bytes | 452 |
| <= 4096 bytes | 196 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,828 | 89,811 | local.get×26474, i32.const×9916, i32.load×5726, local.set×4936, local.tee×4623 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 146 | 108,526 | 52,395 | local.get×14789, i32.const×6188, i32.add×3114, local.set×2964, i32.load×2903 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 97,314 | 43,330 | local.get×13085, i32.const×5298, local.set×2363, i32.load×2028, i32.add×1996 |
| 3 | `(i32 i32 i32) -> ()` | 67 | 35,400 | 15,797 | local.get×4508, i32.const×2173, i32.load×974, i32.add×731, local.tee×705 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,993 | 19,823 | local.get×5161, i32.const×2297, local.tee×1170, i32.add×1058, local.set×1022 |
| 6 | `(i32 i32) -> ()` | 101 | 32,974 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 27,779 | 13,068 | local.get×3798, i32.const×1608, local.set×784, br_if×563, i32.load×554 |
| 8 | `(i32 i32) -> ()` | 92 | 25,553 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 13 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 121 | 23,882 | 8,993 | local.get×3317, i32.const×1069, i64.store×924, i32.store×717, i64.const×556 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 23 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 50 | `(i32 i32 i32 i32) -> (i32)` | 175 | 29,583 | 13,261 | local.get×3902, i32.const×1430, local.set×757, i32.load×664, br_if×636 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 30,918 | 14,540 | local.get×4162, i32.const×2085, i32.add×838, local.set×822, end×642 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 220 | `(i32 i32) -> ()` | 10 | 34,011 | 16,418 | local.get×5815, i32.load×1598, i32.const×1231, end×1038, i32.add×930 |
| 245 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 789 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1080 | `(i32 i32) -> (i32)` | 60 | 24,217 | 9,514 | local.get×2931, i32.const×1137, i64.store×642, local.set×454, i32.load×439 |
| 1766 | `(i32 i32) -> (i32)` | 181 | 54,661 | 19,719 | local.get×6591, i32.const×2537, i64.store×1969, i64.load×1094, i64.const×1090 |
| 2208 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2904 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 3206 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3226 | `(i32 i32) -> ()` | 146 | 34,383 | 15,292 | local.get×4289, i32.const×1997, local.set×814, local.tee×744, i32.add×690 |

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
| `local.get` | 610,695 |
| `i32.const` | 256,480 |
| `local.tee` | 111,416 |
| `local.set` | 107,461 |
| `i32.load` | 103,991 |
| `i32.add` | 97,604 |
| `end` | 89,150 |
| `br_if` | 71,834 |
| `i32.store` | 52,306 |
| `block` | 41,795 |
| `i64.store` | 37,467 |
| `i64.const` | 35,450 |
| `call` | 34,248 |
| `if` | 34,232 |
| `i64.load` | 27,669 |
| `i32.sub` | 27,167 |
| `br` | 26,102 |
| `i32.eqz` | 21,675 |
| `select` | 19,191 |
| `i32.and` | 18,559 |
| `i32.load8_u` | 18,177 |
| `i32.shl` | 17,977 |
| `i32.ne` | 17,758 |
| `i32.eq` | 15,678 |
| `i32.store8` | 15,080 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,262/3,262 (degraded: 0)
