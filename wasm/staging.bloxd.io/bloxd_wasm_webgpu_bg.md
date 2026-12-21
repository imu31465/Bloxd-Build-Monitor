# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `dgk76.0ac415f8` · analyzed 2026-12-21T13:26:07+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.10cf7a7407150b9d4e62.wasm
> 6,132,461 bytes (5.8 MB) · sha256 `da83e0b83a9ca19a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `76589eadb9e0b6cd.13190` → `cf46526743b9c2e2.13190` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/182 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,367 / 397 |
| Exports / imports | 182 / 398 |
| Code bytes (function bodies) | 4,710,599 (4.5 MB) |
| Total local variables | 35,912 |
| Instructions (scanable bodies) | 2,203,747 |
| Data segments / bytes | 4,133 / 1,369,016 |
| Element segments / entries | 1 / 899 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `cf46526743b9c2e2.13190` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,647 | 190 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,431 | 3367 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,457 | 182 |
| 9 | element | 1,805 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,716,777 | 3367 |
| 11 | data | 1,402,458 | 4133 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `sTXV.W14O` | memory | `[128..14648]` |
| 0 | `sTXV.rnC9` | func | `(i32) -> (i32)` |
| 1 | `sTXV.W5K5` | func | `(i32) -> (f64)` |
| 2 | `sTXV.IT22` | func | `(i32) -> (i32)` |
| 3 | `sTXV.rX1T` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `sTXV.IjQL` | func | `(i32) -> (i32)` |
| 5 | `sTXV.RWgQ` | func | `(i32) -> ()` |
| 6 | `sTXV.i9zT` | func | `(i32 i32) -> ()` |
| 7 | `sTXV.DSel` | func | `(i32 i32) -> ()` |
| 8 | `sTXV.QL1N` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `sTXV.tKOh` | func | `(i32 i32) -> (i32)` |
| 10 | `sTXV.PacG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `sTXV.w735` | func | `(i32 i32) -> (i32)` |
| 12 | `sTXV.kVmd` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `sTXV.fP4X` | func | `(i32) -> (i32)` |
| 14 | `sTXV.zG1z` | func | `(i32 i32) -> (i32)` |
| 15 | `sTXV.rYMX` | func | `(i32 i32) -> (i32)` |
| 16 | `sTXV.jIfE` | func | `(i32 i32) -> ()` |
| 17 | `sTXV.Z8pP` | func | `(i32) -> (i32)` |
| 18 | `sTXV.Rf0d` | func | `(i32) -> (i32)` |
| 19 | `sTXV.K85F` | func | `(i32) -> (i32)` |
| 20 | `sTXV.snhG` | func | `(i32 i32) -> (i32)` |
| 21 | `sTXV.z80q` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `sTXV.sc5F` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `sTXV.th2o` | func | `(i32) -> (i32)` |
| 24 | `sTXV.rDX9` | func | `(i32) -> (i32)` |
| 25 | `sTXV.voMt` | func | `(i32) -> (i32)` |
| 26 | `sTXV.WYOq` | func | `(i32) -> (i32)` |
| 27 | `sTXV.D0f2` | func | `(i32) -> (i32)` |
| 28 | `sTXV.gfNn` | func | `(i32) -> (i32)` |
| 29 | `sTXV.GebV` | func | `() -> (i32)` |
| 30 | `sTXV.FpHT` | func | `(i32 i32 i32) -> ()` |
| 31 | `sTXV.J4SJ` | func | `(i32 i32) -> (i32)` |
| 32 | `sTXV.scYI` | func | `(i32) -> (i32)` |
| 33 | `sTXV.kBoc` | func | `(i32) -> (i32)` |
| 34 | `sTXV.f6j3` | func | `(i32) -> ()` |
| 35 | `sTXV.rZC3` | func | `(i32) -> (i32)` |
| 36 | `sTXV.SzUY` | func | `(i32) -> (i32)` |
| 37 | `sTXV.S6Ci` | func | `(i32) -> ()` |
| 38 | `sTXV.YHFx` | func | `(i32 i32) -> (i32)` |
| 39 | `sTXV.DEoK` | func | `(i32 i32) -> ()` |
| 40 | `sTXV.hG3B` | func | `(i32 i32 i32) -> (i32)` |
| 41 | `sTXV.MuI3` | func | `(i32) -> ()` |
| 42 | `sTXV.sptw` | func | `(i32) -> ()` |
| 43 | `sTXV.KDjK` | func | `() -> (i32)` |
| 44 | `sTXV.yZ5w` | func | `(i32 i32) -> (i32)` |
| 45 | `sTXV.mO1P` | func | `(i32 i32) -> (i32)` |
| 46 | `sTXV.vjsu` | func | `(i32) -> (i32)` |
| 47 | `sTXV.UvJn` | func | `(i32) -> (i32)` |
| 48 | `sTXV.Youp` | func | `(i32) -> (i32)` |
| 49 | `sTXV.Tv40` | func | `(i32 i32) -> ()` |
| 50 | `sTXV.pRwE` | func | `(i32) -> (i32)` |
| 51 | `sTXV.JhwI` | func | `(i32) -> ()` |
| 52 | `sTXV.Bf3v` | func | `(i32 i32) -> (i32)` |
| 53 | `sTXV.Rr0o` | func | `(i32) -> (i32)` |
| 54 | `sTXV.eIJg` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `sTXV.baFV` | func | `(i32) -> (i32)` |
| 56 | `sTXV.BENG` | func | `(i32 i32) -> ()` |
| 57 | `sTXV.pyjT` | func | `(i32 i32) -> (i32)` |
| 58 | `sTXV.iz5X` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `sTXV.Qmyp` | func | `(i32 i32 i32) -> (i32)` |
| 60 | `sTXV.GN7r` | func | `(i32) -> ()` |
| 61 | `sTXV.ZyT2` | func | `(i32 i32 i32) -> ()` |
| 62 | `sTXV.EntR` | func | `(i32 i32) -> ()` |
| 63 | `sTXV.sUES` | func | `(i32) -> (i32)` |
| 64 | `sTXV.LNvB` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 65 | `sTXV.V5wt` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 66 | `sTXV.KLmx` | func | `(i32 i32 i32) -> ()` |
| 67 | `sTXV.rU3P` | func | `(i32) -> ()` |
| 68 | `sTXV.DUqE` | func | `(i32 i32 i32) -> ()` |
| 69 | `sTXV.cbRp` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `sTXV.jbXH` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `sTXV.ElRy` | func | `(i32 i32 f64) -> ()` |
| 72 | `sTXV.SzRX` | func | `(i32) -> (i32)` |
| 73 | `sTXV.ZPqT` | func | `(i32 i32) -> ()` |
| 74 | `sTXV.odLR` | func | `(i32 i32 i32) -> ()` |
| 75 | `sTXV.wa5y` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `sTXV.T9ES` | func | `(i32 i32) -> ()` |
| 77 | `sTXV.Ki4B` | func | `(i32 i32 i32) -> ()` |
| 78 | `sTXV.gazo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `sTXV.q7og` | func | `(i32) -> ()` |
| 80 | `sTXV.trAu` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `sTXV.B6C2` | func | `(i32 i32 i32) -> ()` |
| 82 | `sTXV.DkSb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `sTXV.rNbt` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `sTXV.jV9u` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `sTXV.Yniy` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `sTXV.jJrJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `sTXV.yOFB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `sTXV.QkU4` | func | `(i32 i32 i32) -> ()` |
| 89 | `sTXV.ClrJ` | func | `(i32) -> ()` |
| 90 | `sTXV.J9nV` | func | `(i32) -> (i32)` |
| 91 | `sTXV.efPQ` | func | `(i32 i32) -> (i32)` |
| 92 | `sTXV.aNqQ` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `sTXV.jZHO` | func | `(i32 i32 i32) -> ()` |
| 94 | `sTXV.P0Oo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `sTXV.tCbs` | func | `() -> (f64)` |
| 96 | `sTXV.o7qd` | func | `() -> (f64)` |
| 97 | `sTXV.EreJ` | func | `(i32 i32) -> ()` |
| 98 | `sTXV.Nx3K` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `sTXV.xShe` | func | `(i32) -> (i32)` |
| 100 | `sTXV.yQPK` | func | `(i32) -> (i32)` |
| 101 | `sTXV.QeOq` | func | `(i32) -> (i32)` |
| 102 | `sTXV.Q0Xn` | func | `() -> (i32)` |
| 103 | `sTXV.u0F0` | func | `() -> (i32)` |
| 104 | `sTXV.sQze` | func | `() -> (i32)` |
| 105 | `sTXV.iYRn` | func | `() -> (i32)` |
| 106 | `sTXV.mHDH` | func | `(i32 i32) -> (i32)` |
| 107 | `sTXV.gNsf` | func | `(i32) -> ()` |
| 108 | `sTXV.xQNs` | func | `(i32 i32) -> (i32)` |
| 109 | `sTXV.pjth` | func | `(i32) -> (i32)` |
| 110 | `sTXV.MUq3` | func | `() -> (f64)` |
| 111 | `sTXV.IJXc` | func | `(i32 i32) -> (i32)` |
| 112 | `sTXV.bwEI` | func | `(i32) -> (i32)` |
| 113 | `sTXV.Ve9q` | func | `(i32 i32) -> ()` |
| 114 | `sTXV.Rdms` | func | `(i32 i32) -> ()` |
| 115 | `sTXV.IITh` | func | `(i32 i32) -> ()` |
| 116 | `sTXV.QdPf` | func | `(i32 f32) -> ()` |
| 117 | `sTXV.UqLT` | func | `(i32 f32) -> ()` |
| 118 | `sTXV.UMwg` | func | `(i32 i32) -> ()` |
| 119 | `sTXV.hb8Q` | func | `(i32 i32) -> ()` |
| 120 | `sTXV.tzCm` | func | `(i32 i32) -> ()` |
| 121 | `sTXV.FSma` | func | `(i32 i32) -> ()` |
| 122 | `sTXV.Un6w` | func | `(i32 i32 i32) -> ()` |
| 123 | `sTXV.IgWP` | func | `(i32 i32) -> (i32)` |
| 124 | `sTXV.aZ5t` | func | `(i32 i32) -> (i32)` |
| 125 | `sTXV.LUSe` | func | `(i32 i32) -> ()` |
| 126 | `sTXV.eils` | func | `(i32 i32) -> ()` |
| 127 | `sTXV.cwUp` | func | `(i32 i32) -> ()` |
| 128 | `sTXV.t5pA` | func | `(i32 i32) -> ()` |
| 129 | `sTXV.hLSA` | func | `(i32 f64) -> ()` |
| 130 | `sTXV.d0Bf` | func | `(i32 f64) -> ()` |
| 131 | `sTXV.dURI` | func | `(i32 i32) -> ()` |
| 132 | `sTXV.z6tP` | func | `(i32 i32 i32) -> ()` |
| 133 | `sTXV.Mx6G` | func | `(i32 i32) -> ()` |
| 134 | `sTXV.IVCL` | func | `(i32 i32) -> (i32)` |
| 135 | `sTXV.j2E1` | func | `(i32 i32 i32) -> ()` |
| 136 | `sTXV.XDT3` | func | `(i32 i32 i32) -> ()` |
| 137 | `sTXV.kU77` | func | `(i32 i32) -> (i32)` |
| 138 | `sTXV.mqdj` | func | `(i32 i32) -> (i32)` |
| 139 | `sTXV.Axtd` | func | `(i32 i32 i32) -> ()` |
| 140 | `sTXV.VI0y` | func | `(i32 i32 i32) -> ()` |
| 141 | `sTXV.LUuZ` | func | `(i32 i32) -> (i32)` |
| 142 | `sTXV.eAjH` | func | `(i32) -> (i32)` |
| 143 | `sTXV.YGnJ` | func | `(i32) -> (i32)` |
| 144 | `sTXV.Z4av` | func | `(i32 i32) -> ()` |
| 145 | `sTXV.VWUV` | func | `(i32 i32) -> ()` |
| 146 | `sTXV.Qhci` | func | `(i32 i32) -> ()` |
| 147 | `sTXV.SPER` | func | `(i32 i32) -> ()` |
| 148 | `sTXV.aT3Z` | func | `(i32 i32) -> ()` |
| 149 | `sTXV.EB0a` | func | `(i32 i32) -> ()` |
| 150 | `sTXV.DS2r` | func | `(i32 i32) -> ()` |
| 151 | `sTXV.ZJgt` | func | `(i32 f64) -> ()` |
| 152 | `sTXV.l090` | func | `(i32 i32) -> ()` |
| 153 | `sTXV.XDws` | func | `(i32 i32) -> ()` |
| 154 | `sTXV.DxAT` | func | `(i32 i32) -> ()` |
| 155 | `sTXV.AVXL` | func | `(i32 i32) -> ()` |
| 156 | `sTXV.Mwdm` | func | `(i32 i32) -> ()` |
| 157 | `sTXV.Y0iT` | func | `(i32 i32) -> ()` |
| 158 | `sTXV.DeQu` | func | `(i32 i32) -> ()` |
| 159 | `sTXV.deAW` | func | `(i32 i32) -> ()` |
| 160 | `sTXV.Uh6y` | func | `(i32 i32) -> ()` |
| 161 | `sTXV.SNVt` | func | `(i32 i32 i32) -> ()` |
| 162 | `sTXV.Xuds` | func | `(i32 i32 i32) -> ()` |
| 163 | `sTXV.JO1j` | func | `(i32 i32) -> (i32)` |
| 164 | `sTXV.dKnC` | func | `(i32 i32) -> ()` |
| 165 | `sTXV.Xlqd` | func | `(i32 i32) -> ()` |
| 166 | `sTXV.RZdg` | func | `(i32 f64) -> ()` |
| 167 | `sTXV.KRTh` | func | `(i32 i32) -> ()` |
| 168 | `sTXV.BBVR` | func | `(i32 i32) -> ()` |
| 169 | `sTXV.l1rP` | func | `(i32 i32) -> ()` |
| 170 | `sTXV.UXtI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `sTXV.rLZc` | func | `(i32 i32) -> ()` |
| 172 | `sTXV.zEdC` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `sTXV.uQwn` | func | `(i32 f64) -> ()` |
| 174 | `sTXV.Gw69` | func | `(i32 f64) -> ()` |
| 175 | `sTXV.gmXP` | func | `(i32 f64) -> ()` |
| 176 | `sTXV.kWTE` | func | `(i32 f64) -> ()` |
| 177 | `sTXV.Sxp7` | func | `(i32 i32) -> ()` |
| 178 | `sTXV.iXH5` | func | `(i32 i32) -> ()` |
| 179 | `sTXV.YTKt` | func | `(i32 i32) -> ()` |
| 180 | `sTXV.psii` | func | `(i32 i32) -> ()` |
| 181 | `sTXV.qSLI` | func | `(i32 i32) -> ()` |
| 182 | `sTXV.Jg62` | func | `(i32 i32 i32) -> ()` |
| 183 | `sTXV.ijrG` | func | `(i32 i32) -> ()` |
| 184 | `sTXV.FBdC` | func | `(i32 f32) -> ()` |
| 185 | `sTXV.C88x` | func | `(i32 i32) -> ()` |
| 186 | `sTXV.xnVE` | func | `(i32 i32) -> ()` |
| 187 | `sTXV.eqif` | func | `(i32 i32) -> ()` |
| 188 | `sTXV.uXXX` | func | `(i32 i32) -> ()` |
| 189 | `sTXV.OXtU` | func | `(i32 i32) -> ()` |
| 190 | `sTXV.zskz` | func | `(i32 i32) -> ()` |
| 191 | `sTXV.Sd9P` | func | `(i32 i32) -> ()` |
| 192 | `sTXV.Y5uR` | func | `(i32 i32) -> ()` |
| 193 | `sTXV.StS4` | func | `(i32 i32) -> ()` |
| 194 | `sTXV.zOrn` | func | `(i32 i32) -> ()` |
| 195 | `sTXV.FvDQ` | func | `(i32 i32) -> ()` |
| 196 | `sTXV.AaJa` | func | `(i32 i32) -> ()` |
| 197 | `sTXV.QxoU` | func | `(i32 i32) -> (i32)` |
| 198 | `sTXV.dCTr` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `sTXV.lhAe` | func | `(i32 i32) -> ()` |
| 200 | `sTXV.bjW8` | func | `(i32 i32 i32) -> ()` |
| 201 | `sTXV.cf87` | func | `(i32 i32) -> (i32)` |
| 202 | `sTXV.bLKi` | func | `(i32) -> (i32)` |
| 203 | `sTXV.UB2Q` | func | `(i32 i32) -> ()` |
| 204 | `sTXV.xcwi` | func | `(i32 i32) -> ()` |
| 205 | `sTXV.a3lc` | func | `(i32 i32) -> ()` |
| 206 | `sTXV.X9Lq` | func | `(i32 i32) -> ()` |
| 207 | `sTXV.KBV4` | func | `(i32 i32) -> ()` |
| 208 | `sTXV.gZqJ` | func | `(i32 i32) -> ()` |
| 209 | `sTXV.xBZn` | func | `(i32 i32) -> ()` |
| 210 | `sTXV.o63i` | func | `(i32 i32) -> ()` |
| 211 | `sTXV.sxG2` | func | `(i32) -> (i32)` |
| 212 | `sTXV.gWeE` | func | `(i32 i32 i32) -> ()` |
| 213 | `sTXV.LGvo` | func | `(i32 i32) -> ()` |
| 214 | `sTXV.XbqX` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `sTXV.L9Fn` | func | `(i32 i32) -> ()` |
| 216 | `sTXV.KSer` | func | `(i32) -> ()` |
| 217 | `sTXV.BduI` | func | `(i32 i32) -> ()` |
| 218 | `sTXV.bdnc` | func | `(i32) -> (i32)` |
| 219 | `sTXV.cI9h` | func | `(i32 i32 i32) -> ()` |
| 220 | `sTXV.p9Lu` | func | `(i32 i32) -> ()` |
| 221 | `sTXV.wExB` | func | `(i32 i32) -> ()` |
| 222 | `sTXV.eBs9` | func | `(i32 i32) -> ()` |
| 223 | `sTXV.UNiT` | func | `(i32 i32) -> ()` |
| 224 | `sTXV.bfax` | func | `(i32 i32) -> (i32)` |
| 225 | `sTXV.KHy9` | func | `(i32 i32) -> ()` |
| 226 | `sTXV.R1XZ` | func | `(i32 i32) -> ()` |
| 227 | `sTXV.ZmM9` | func | `(i32 i32) -> ()` |
| 228 | `sTXV.U5tz` | func | `(i32 i32) -> ()` |
| 229 | `sTXV.u9IN` | func | `(i32 i32) -> ()` |
| 230 | `sTXV.dzXm` | func | `(i32 i32) -> ()` |
| 231 | `sTXV.j4pj` | func | `(i32 i32) -> ()` |
| 232 | `sTXV.A8Bz` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `sTXV.O8cA` | func | `(i32) -> (i32)` |
| 234 | `sTXV.Oedu` | func | `(i32) -> ()` |
| 235 | `sTXV.xkf1` | func | `(i32 f64) -> ()` |
| 236 | `sTXV.aIyF` | func | `(i32 i32) -> ()` |
| 237 | `sTXV.Ifzw` | func | `(i32 i32) -> ()` |
| 238 | `sTXV.vpuA` | func | `(i32 i32 i32) -> ()` |
| 239 | `sTXV.BqOk` | func | `(i32 i32) -> (i32)` |
| 240 | `sTXV.YNCZ` | func | `(i32 i32) -> ()` |
| 241 | `sTXV.XCTq` | func | `(i32 i32) -> ()` |
| 242 | `sTXV.qIRS` | func | `(i32 i32) -> ()` |
| 243 | `sTXV.I328` | func | `(i32 i32 i32) -> ()` |
| 244 | `sTXV.N2vJ` | func | `(i32 i32) -> ()` |
| 245 | `sTXV.tSVq` | func | `(i32 i32) -> ()` |
| 246 | `sTXV.ECGP` | func | `(i32 i32) -> ()` |
| 247 | `sTXV.GnFc` | func | `(i32 i32 i32) -> ()` |
| 248 | `sTXV.WaAA` | func | `(i32 i32) -> ()` |
| 249 | `sTXV.IJOp` | func | `(i32 i32) -> ()` |
| 250 | `sTXV.Dn6m` | func | `(i32 i32 i32) -> ()` |
| 251 | `sTXV.Mu38` | func | `(i32 i32) -> (i32)` |
| 252 | `sTXV.MJAy` | func | `(i32 i32) -> ()` |
| 253 | `sTXV.Ith6` | func | `(i32 i32 i32) -> ()` |
| 254 | `sTXV.ya2k` | func | `(i32 i32) -> ()` |
| 255 | `sTXV.a6Pw` | func | `(i32 f64) -> ()` |
| 256 | `sTXV.oPyo` | func | `(i32 i32) -> ()` |
| 257 | `sTXV.JUQk` | func | `(i32 f64) -> ()` |
| 258 | `sTXV.JVXQ` | func | `(i32 i32 i32) -> ()` |
| 259 | `sTXV.oaVh` | func | `(i32 i32) -> ()` |
| 260 | `sTXV.cCFV` | func | `(i32 i32 i32) -> ()` |
| 261 | `sTXV.tK7P` | func | `(i32 i32) -> ()` |
| 262 | `sTXV.L6LP` | func | `(i32 i32) -> ()` |
| 263 | `sTXV.DSLB` | func | `(i32 i32) -> ()` |
| 264 | `sTXV.mUkn` | func | `(i32 i32 i32) -> ()` |
| 265 | `sTXV.Nfdl` | func | `(i32 i32) -> ()` |
| 266 | `sTXV.rIQB` | func | `(i32 i32) -> ()` |
| 267 | `sTXV.n3dq` | func | `(i32 i32) -> ()` |
| 268 | `sTXV.BI76` | func | `(i32 i32) -> ()` |
| 269 | `sTXV.mdTk` | func | `(i32 f32) -> ()` |
| 270 | `sTXV.Lbds` | func | `(i32 f32) -> ()` |
| 271 | `sTXV.bWkF` | func | `(i32 i32) -> ()` |
| 272 | `sTXV.LAsZ` | func | `(i32 i32) -> ()` |
| 273 | `sTXV.NAjU` | func | `(i32 i32) -> ()` |
| 274 | `sTXV.fXJt` | func | `(i32 i32) -> ()` |
| 275 | `sTXV.uVcP` | func | `(i32 i32) -> ()` |
| 276 | `sTXV.KwIx` | func | `(i32 i32) -> ()` |
| 277 | `sTXV.ie6S` | func | `(i32 i32) -> ()` |
| 278 | `sTXV.KNzW` | func | `(i32 i32) -> ()` |
| 279 | `sTXV.Pmyb` | func | `(i32 i32) -> ()` |
| 280 | `sTXV.ckKG` | func | `(i32 i32) -> ()` |
| 281 | `sTXV.tP7z` | func | `(i32 i32) -> ()` |
| 282 | `sTXV.ZfSQ` | func | `(i32 i32) -> ()` |
| 283 | `sTXV.cJ43` | func | `(i32 i32) -> ()` |
| 284 | `sTXV.OrVT` | func | `(i32 i32) -> ()` |
| 285 | `sTXV.sSyw` | func | `(i32 i32) -> ()` |
| 286 | `sTXV.COOM` | func | `(i32 i32) -> ()` |
| 287 | `sTXV.AV2M` | func | `(i32 i32) -> ()` |
| 288 | `sTXV.xeKM` | func | `(i32 i32) -> ()` |
| 289 | `sTXV.OSzj` | func | `(i32 i32 i32) -> ()` |
| 290 | `sTXV.B0Wz` | func | `(i32 i32 i32) -> ()` |
| 291 | `sTXV.qJAB` | func | `(i32 i32) -> ()` |
| 292 | `sTXV.Ibod` | func | `(i32 i32) -> ()` |
| 293 | `sTXV.ctFv` | func | `(i32 i32) -> ()` |
| 294 | `sTXV.KJv5` | func | `(i32 i32) -> ()` |
| 295 | `sTXV.lvys` | func | `(i32 i32) -> ()` |
| 296 | `sTXV.bNFo` | func | `(i32 i32) -> ()` |
| 297 | `sTXV.t2oc` | func | `(i32 i32) -> ()` |
| 298 | `sTXV.Ag1x` | func | `(i32 i32) -> ()` |
| 299 | `sTXV.pJCk` | func | `(i32 i32) -> ()` |
| 300 | `sTXV.PY6H` | func | `(i32 i32) -> ()` |
| 301 | `sTXV.R6nU` | func | `(i32 i32) -> ()` |
| 302 | `sTXV.p9TG` | func | `(i32 i32) -> (i32)` |
| 303 | `sTXV.IzOc` | func | `(i32 i32) -> ()` |
| 304 | `sTXV.C1dW` | func | `(i32 i32 i32) -> ()` |
| 305 | `sTXV.NM5D` | func | `(i32 i32) -> ()` |
| 306 | `sTXV.CLmP` | func | `(i32 i32) -> ()` |
| 307 | `sTXV.EON0` | func | `(i32 i32) -> ()` |
| 308 | `sTXV.bdvq` | func | `(i32 i32 i32) -> ()` |
| 309 | `sTXV.zDp9` | func | `(i32 i32) -> (i32)` |
| 310 | `sTXV.QC8t` | func | `(i32 i32 i32) -> ()` |
| 311 | `sTXV.ZNsU` | func | `(i32 i32 i32) -> ()` |
| 312 | `sTXV.xwDb` | func | `(i32 i32) -> ()` |
| 313 | `sTXV.WNM7` | func | `(i32 i32) -> ()` |
| 314 | `sTXV.r90q` | func | `(i32 i32) -> ()` |
| 315 | `sTXV.vd0j` | func | `(i32 i32) -> ()` |
| 316 | `sTXV.tVyK` | func | `(i32 i32) -> (i32)` |
| 317 | `sTXV.gIX1` | func | `(i32) -> (i32)` |
| 318 | `sTXV.fzH0` | func | `(i32) -> (i32)` |
| 319 | `sTXV.pItk` | func | `(i32) -> (i32)` |
| 320 | `sTXV.ETqn` | func | `(i32) -> (i32)` |
| 321 | `sTXV.kyoU` | func | `(i32) -> (i32)` |
| 322 | `sTXV.VAKH` | func | `(i32) -> (i32)` |
| 323 | `sTXV.z8db` | func | `(i32) -> (i32)` |
| 324 | `sTXV.L7DQ` | func | `(i32) -> (i32)` |
| 325 | `sTXV.oTDR` | func | `(i32) -> (i32)` |
| 326 | `sTXV.QJv9` | func | `(i32) -> (i32)` |
| 327 | `sTXV.OsEh` | func | `(i32) -> (i32)` |
| 328 | `sTXV.FfSt` | func | `(i32) -> (i32)` |
| 329 | `sTXV.T95w` | func | `(i32) -> (i32)` |
| 330 | `sTXV.El9s` | func | `(i32) -> (i32)` |
| 331 | `sTXV.Aecs` | func | `(i32) -> (f64)` |
| 332 | `sTXV.ZB3p` | func | `(i32) -> (f64)` |
| 333 | `sTXV.agdH` | func | `(i32) -> (i32)` |
| 334 | `sTXV.d9St` | func | `(i32) -> (f64)` |
| 335 | `sTXV.xeJd` | func | `(i32) -> (i32)` |
| 336 | `sTXV.AfSP` | func | `(i32) -> (i32)` |
| 337 | `sTXV.isXo` | func | `(i32) -> (i32)` |
| 338 | `sTXV.GVQ1` | func | `(i32) -> (i32)` |
| 339 | `sTXV.Wpst` | func | `(i32) -> (i32)` |
| 340 | `sTXV.RiiT` | func | `(i32) -> (i32)` |
| 341 | `sTXV.gagy` | func | `(i32) -> (i32)` |
| 342 | `sTXV.vTro` | func | `(i32) -> (i32)` |
| 343 | `sTXV.KhLw` | func | `(i32) -> (i32)` |
| 344 | `sTXV.LRt3` | func | `(i32) -> (i32)` |
| 345 | `sTXV.P3aC` | func | `(i32) -> (i32)` |
| 346 | `sTXV.tOo3` | func | `(i32) -> (i32)` |
| 347 | `sTXV.cs2U` | func | `(i32) -> (i32)` |
| 348 | `sTXV.I3sV` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `sTXV.DBle` | func | `() -> (i32)` |
| 350 | `sTXV.XPDw` | func | `(i32 i32) -> ()` |
| 351 | `sTXV.A8St` | func | `(i32 i32 i32) -> ()` |
| 352 | `sTXV.UNKo` | func | `(i32 i32 i32) -> ()` |
| 353 | `sTXV.wpWZ` | func | `(i32 i32) -> (i32)` |
| 354 | `sTXV.hPNS` | func | `(i32) -> (i32)` |
| 355 | `sTXV.klJE` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `sTXV.ds6H` | func | `(i32) -> ()` |
| 357 | `sTXV.korM` | func | `(i32) -> (i32)` |
| 358 | `sTXV.Ayex` | func | `(i32 i32) -> ()` |
| 359 | `sTXV.xZAP` | func | `(i32) -> (i32)` |
| 360 | `sTXV.Io0z` | func | `(i32) -> (i32)` |
| 361 | `sTXV.Cu2w` | func | `(i32) -> (i32)` |
| 362 | `sTXV.zQVC` | func | `(i32) -> (i32)` |
| 363 | `sTXV.fWBU` | func | `(i32) -> (i32)` |
| 364 | `sTXV.QV0H` | func | `(i32 i32) -> ()` |
| 365 | `sTXV.bp0T` | func | `(i32 i32) -> ()` |
| 366 | `sTXV.nN4X` | func | `(i32 i32) -> ()` |
| 367 | `sTXV.VS2V` | func | `(i32 i32) -> ()` |
| 368 | `sTXV.Q5le` | func | `(i32 i32) -> ()` |
| 369 | `sTXV.vUiD` | func | `(i32 i32) -> ()` |
| 370 | `sTXV.ia4A` | func | `(i32 i32) -> ()` |
| 371 | `sTXV.RqCw` | func | `(i32 i32 i32) -> ()` |
| 372 | `sTXV.dSdH` | func | `(i32 i32) -> ()` |
| 373 | `sTXV.H8kz` | func | `(i32 i32) -> (i32)` |
| 374 | `sTXV.zfg7` | func | `(i32) -> (i32)` |
| 375 | `sTXV.C7ky` | func | `(i32) -> (i32)` |
| 376 | `sTXV.k9E2` | func | `(i32 i32) -> ()` |
| 377 | `sTXV.z2dV` | func | `(i32) -> (i32)` |
| 378 | `sTXV.N9v6` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `sTXV.WM3F` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `sTXV.O6hH` | func | `(i32 i32) -> ()` |
| 381 | `sTXV.lZIV` | func | `(i32) -> (i32)` |
| 382 | `sTXV.M9D8` | func | `(i32) -> (i32)` |
| 383 | `sTXV.ze7e` | func | `(i32) -> (i32)` |
| 384 | `sTXV.WbjP` | func | `(i32) -> (i32)` |
| 385 | `sTXV.GLd8` | func | `(i32) -> (i32)` |
| 386 | `sTXV.Kh1k` | func | `(i32) -> (i32)` |
| 387 | `sTXV.yMjD` | func | `(i32 i32) -> ()` |
| 388 | `sTXV.cXW1` | func | `(i32 i32) -> (i32)` |
| 389 | `sTXV.HKVq` | func | `(i32 i32) -> (i32)` |
| 390 | `sTXV.fruc` | func | `(i32 i32) -> (i32)` |
| 391 | `sTXV.j2bY` | func | `(i32 i32) -> (i32)` |
| 392 | `sTXV.iEaR` | func | `(i32 i32) -> (i32)` |
| 393 | `sTXV.l18B` | func | `(i32 i32) -> (i32)` |
| 394 | `sTXV.xISt` | func | `(f64) -> (i32)` |
| 395 | `sTXV.hsqc` | func | `(i32 i32) -> (i32)` |
| 396 | `sTXV.nNUh` | func | `(i32 i32) -> (i32)` |

## Exports

182 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `u1SB` | func | 3745 | `() -> (i32)` |
| `yby0` | func | 832 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nQr6` | func | 3761 | `(i32) -> ()` |
| `CMdH` | func | 3539 | `(i32) -> (i32 i32)` |
| `C1Vg` | func | 1952 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `f1e7` | func | 2927 | `(i32) -> (i32)` |
| `bLC5` | func | 2220 | `(i32 i32 f64 f64 f64) -> ()` |
| `xFBK` | func | 1774 | `(i32 i32) -> (i32)` |
| `kLbW` | func | 2938 | `(i32) -> ()` |
| `UVtK` | func | 2918 | `(i32) -> (f64)` |
| `Uc0R` | func | 2226 | `(i32 i32) -> ()` |
| `Nrhp` | func | 2239 | `(i32 i32) -> (i32)` |
| `U14o` | func | 2941 | `(i32) -> (i32)` |
| `yrYJ` | func | 1065 | `(i32 i32) -> (i32)` |
| `JfGs` | func | 2921 | `(i32) -> (i32)` |
| `sksE` | func | 3029 | `(i32) -> ()` |
| `Getb` | func | 2630 | `(i32 f64) -> (i32)` |
| `hRRd` | func | 2080 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `X9WF` | func | 1768 | `(i32 i32 i32 i32) -> (i32)` |
| `U8Hw` | func | 2944 | `(i32) -> (i32)` |
| `vdUq` | func | 2394 | `(i32 f64) -> (i32)` |
| `QQm7` | global | 1 | `` |
| `TrJH` | func | 1536 | `(i32) -> (i32)` |
| `GzMn` | func | 2759 | `(i32 i32) -> (i32)` |
| `LoI5` | func | 3145 | `(i32 i32) -> ()` |
| `jvY5` | func | 3531 | `(i32 i32) -> (i32 i32)` |
| `eqUf` | func | 2793 | `(i32 i32) -> (i32)` |
| `LYlo` | func | 1451 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `if7o` | func | 3518 | `(i32 i32 i32) -> (i32 i32)` |
| `W1i9` | func | 3558 | `() -> (i32 i32)` |
| `jQdz` | func | 2953 | `(i32) -> (i32)` |
| `NhIz` | func | 2070 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XYhV` | func | 716 | `(i32 i32 i32) -> (i32)` |
| `EsTT` | func | 3518 | `(i32 i32 i32) -> (i32 i32)` |
| `uOnL` | func | 3665 | `() -> ()` |
| `uT5j` | func | 2966 | `(i32 i32) -> ()` |
| `PQ6M` | func | 1038 | `(i32 i32) -> (i32)` |
| `RNlE` | func | 3592 | `(i32 i32 i32) -> (i32)` |
| `DXd3` | func | 820 | `(i32 i32) -> (i32)` |
| `aPRS` | func | 2431 | `(i32 i32) -> (i32)` |
| `NKD6` | func | 1487 | `(i32 i32 i32) -> ()` |
| `Okge` | func | 3529 | `(i32 i32) -> (i32 i32)` |
| `K47x` | func | 1021 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `nqz7` | func | 3583 | `(i32 i32 i32 i32) -> ()` |
| `ID4t` | func | 2943 | `(i32 i32) -> ()` |
| `X5RN` | func | 2923 | `(i32) -> (i32)` |
| `E7d4` | func | 3497 | `(i32 i32) -> ()` |
| `PkWU` | func | 2760 | `(i32 i32) -> (i32)` |
| `adhP` | func | 1666 | `(i32 i32) -> (i32)` |
| `g0xX` | func | 2993 | `(i32 i32) -> ()` |
| `SRPC` | func | 2167 | `() -> (i32)` |
| `w6br` | func | 1741 | `(i32 i32 i32 i32) -> ()` |
| `VGwx` | func | 1083 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `pTKB` | func | 3265 | `(i32) -> (i32)` |
| `NgC0` | func | 2965 | `(i32) -> (i32)` |
| `mULD` | func | 2174 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `IX1m` | func | 1812 | `(i32 f64) -> (f64)` |
| `t72x` | func | 3051 | `(i32 i32) -> ()` |
| `Ud8S` | func | 2411 | `(i32 f64 f64 f64) -> (i32)` |
| `HncJ` | func | 2913 | `() -> (i32)` |
| `DsIR` | func | 3518 | `(i32 i32 i32) -> (i32 i32)` |
| `Lj3p` | func | 2735 | `(i32 i32 i32 i32) -> ()` |
| `Ldzb` | func | 2820 | `(i32) -> (f64)` |
| `AFKD` | func | 3540 | `(i32) -> (i32 i32)` |
| `d6WX` | global | 2 | `` |
| `eEBN` | func | 2963 | `(i32) -> (i32)` |
| `sAkX` | func | 1846 | `(i32 i32 i32 i32) -> (i32)` |
| `Ml6l` | func | 3720 | `(i32) -> ()` |
| `rsDQ` | func | 1527 | `(i32) -> (i32)` |
| `xxfP` | func | 2504 | `(i32) -> (i32)` |
| `eain` | func | 3052 | `() -> (i32)` |
| `yxvg` | func | 2454 | `(i32 i32 f64) -> ()` |
| `QHuH` | func | 2250 | `(i32) -> ()` |
| `xqhV` | func | 3676 | `(i32) -> ()` |
| `YCNZ` | func | 3530 | `(i32 i32) -> (i32 i32)` |
| `ta2D` | func | 3620 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `ZfAg` | func | 2902 | `(i32 i32) -> ()` |
| `LSSO` | func | 901 | `(i32 i32 i32 i32) -> (i32)` |
| `IuhW` | func | 1986 | `(i32) -> ()` |
| `Ww50` | func | 2964 | `(i32) -> (i32)` |
| `UlH6` | func | 1337 | `(i32 i32) -> (i32)` |
| `OtIB` | func | 2670 | `(i32 i32) -> ()` |
| `fpPa` | func | 1116 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PDfb` | func | 3532 | `(i32 i32) -> (i32 i32)` |
| `V8KC` | func | 2540 | `(i32 i32) -> (i32)` |
| `meJ2` | func | 2324 | `(i32 i32 i32 i32) -> ()` |
| `iXAy` | func | 2304 | `(i32) -> (i32)` |
| `BNGN` | func | 1551 | `(i32 i32) -> (i32)` |
| `qBdL` | func | 556 | `(i32 f64 i32) -> (i32)` |
| `QreH` | func | 2366 | `(i32 i32) -> ()` |
| `PexC` | func | 3751 | `() -> (i32)` |
| `xbM1` | func | 1721 | `(i32) -> (i32)` |
| `AyBf` | func | 3544 | `(i32) -> (i32 i32)` |
| `is0p` | func | 3714 | `() -> (f64)` |
| `tmya` | func | 1669 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `iwt0` | func | 2866 | `(i32) -> (i32)` |
| `c373` | func | 1792 | `(i32 i32) -> (i32)` |
| `A9Gb` | func | 2528 | `(i32 f64) -> (i32)` |
| `qvfQ` | func | 2029 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Bh57` | func | 3483 | `(i32 i32) -> (i32)` |
| `ARtu` | func | 1651 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Busc` | func | 1582 | `(i32 i32) -> (i32)` |
| `hpX1` | func | 3527 | `(i32 i32) -> (i32 i32)` |
| `qbbU` | func | 2323 | `(i32) -> (i32)` |
| `cCPo` | func | 3011 | `(i32) -> ()` |
| `LdzP` | func | 1822 | `(i32 i32 i32) -> (i32)` |
| `FoJ9` | func | 1890 | `(i32 i32) -> (i32)` |
| `SyP9` | func | 730 | `(i32 i32) -> (i32)` |
| `MzLR` | func | 1596 | `(i32 i32 i32) -> (i32)` |
| `DIGA` | func | 2942 | `(i32) -> (i32)` |
| `mJUK` | func | 1907 | `(i32 f64 f64 f64) -> (i32)` |
| `yh05` | func | 2700 | `(i32 i32) -> ()` |
| `kWOP` | func | 2925 | `(i32) -> (i32)` |
| `jm6P` | func | 2811 | `(i32 i32 i32 i32) -> (i32)` |
| `tWEw` | func | 2922 | `(i32) -> (i32)` |
| `vg7M` | func | 3462 | `() -> ()` |
| `O9nC` | func | 1645 | `(i32 f64 f64) -> (i32)` |
| `qvjY` | func | 1710 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `nYui` | func | 2095 | `(i32 i32) -> (i32)` |
| `ovhR` | func | 3594 | `(i32 i32 i32) -> ()` |
| `FcQS` | func | 3653 | `(i32 i32 i32) -> ()` |
| `S2me` | func | 2955 | `(i32 i32) -> (i32)` |
| `fJMk` | func | 3663 | `(i32) -> ()` |
| `eext` | func | 3543 | `(i32) -> (i32 i32)` |
| `x4gn` | func | 1903 | `(i32 i32) -> ()` |
| `T8pK` | func | 2939 | `(i32 i32 i32) -> (i32)` |
| `MJJz` | func | 1951 | `(i32 i32 i32 i32) -> (i32)` |
| `HF0T` | func | 1644 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `aUU9` | func | 2194 | `(i32 i32 i32 i32) -> (i32)` |
| `yQCm` | func | 3281 | `(i32) -> (i32)` |
| `xnkF` | func | 3148 | `(i32 i32 i32) -> (i32)` |
| `CXYa` | func | 1808 | `(i32 i32) -> (i32)` |
| `Pw0H` | func | 2903 | `(i32) -> (i32)` |
| `Ohym` | func | 1547 | `(i32) -> ()` |
| `NrKr` | func | 3541 | `(i32) -> (i32 i32)` |
| `iJIC` | func | 872 | `(i32 i32) -> (i32)` |
| `Djjw` | func | 3292 | `(i32) -> (i32)` |
| `RKsV` | func | 2602 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zOXQ` | func | 1507 | `(i32 i32 i32) -> (i32)` |
| `jDwy` | func | 2937 | `(i32 i32) -> ()` |
| `y7x6` | func | 3517 | `(i32 i32 i32) -> (i32 i32)` |
| `tS6S` | func | 1338 | `(i32 i32) -> ()` |
| `vDVF` | func | 3303 | `(i32) -> ()` |
| `oHqY` | func | 2954 | `(i32 i32) -> (i32)` |
| `AJQn` | func | 2919 | `(i32) -> (i32)` |
| `bqRn` | func | 3542 | `(i32) -> (i32 i32)` |
| `xQ7A` | func | 1873 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TIGN` | func | 2658 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `d8QO` | func | 2924 | `(i32) -> (i32)` |
| `y4yP` | func | 3750 | `() -> (i32)` |
| `KKvz` | func | 2758 | `(i32 i32) -> (i32)` |
| `es7O` | func | 3556 | `() -> (i32 i32)` |
| `eK32` | func | 3491 | `(i32 i32 i32 i32) -> (i32)` |
| `UCR3` | func | 3130 | `(i32 i32) -> ()` |
| `qRiG` | func | 3719 | `(i32) -> (i32)` |
| `tcBq` | func | 3557 | `() -> (i32 i32)` |
| `wQkA` | func | 1452 | `(i32 i32 i32 i32) -> (i32)` |
| `MHMa` | func | 3736 | `() -> (i32)` |
| `AxeE` | func | 2576 | `(i32 i32) -> (i32)` |
| `jk7v` | func | 3350 | `(i32) -> (f64)` |
| `FFvI` | func | 3258 | `(i32) -> (i32)` |
| `ndOh` | func | 3518 | `(i32 i32 i32) -> (i32 i32)` |
| `Nti4` | func | 2926 | `(i32) -> (i32)` |
| `bI2r` | func | 1809 | `(i32 i32) -> (i32)` |
| `fbwP` | func | 2757 | `(i32 i32) -> (i32)` |
| `NZMh` | func | 2246 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `CLVQ` | func | 862 | `(i32) -> (i32)` |
| `js6h` | func | 3528 | `(i32 i32) -> (i32 i32)` |
| `YuO5` | func | 2920 | `(i32) -> (i32)` |
| `YxvI` | func | 3526 | `(i32 i32) -> (i32 i32)` |
| `H2Pi` | func | 1064 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ANcC` | func | 3330 | `(i32) -> (i32)` |
| `c9Fs` | func | 2845 | `(i32) -> (i32)` |
| `aos7` | func | 1760 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bwHX` | func | 919 | `(i32 i32 i32) -> (i32)` |
| `twHZ` | func | 1935 | `(i32 i32 i32 i32 i32) -> ()` |
| `EQYw` | func | 2430 | `(i32 i32) -> ()` |
| `aonF` | func | 2154 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Mw00` | func | 3746 | `(f64) -> (f64)` |
| `KtcP` | func | 1716 | `() -> (i32)` |
| `gS5G` | func | 906 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 900 · max 900
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2585896, `i32` = i32.const 2586884

## Functions

- 3,367 bodies · 4,710,599 code bytes · avg 1.4 KB
- instruction scan: 3,367 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 187 |
| <= 64 bytes | 120 |
| <= 128 bytes | 293 |
| <= 256 bytes | 438 |
| <= 512 bytes | 777 |
| <= 1024 bytes | 689 |
| <= 2048 bytes | 476 |
| <= 4096 bytes | 204 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 39 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 199,042 | 90,089 | local.get×26535, i32.const×9933, i32.load×5678, local.set×4931, local.tee×4653 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 109,672 | 52,929 | local.get×14945, i32.const×6246, i32.add×3137, local.set×2995, i32.load×2924 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 104,760 | 46,673 | local.get×14054, i32.const×5704, local.set×2564, i32.load×2181, i32.add×2135 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 5 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,104 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 75 | 29,603 | 14,235 | local.get×3820, i32.const×1919, local.set×726, br_if×647, i32.load×600 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 22,312 | 10,574 | local.get×2559, i32.load×1243, i32.const×1126, local.tee×1054, end×792 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 12 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 123 | 25,236 | 9,484 | local.get×3503, i32.const×1137, i64.store×981, i32.store×751, i64.const×571 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,394 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 24 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,188 | 11,134 | local.get×2692, i32.const×1729, local.set×743, end×610, block×467 |
| 32 | `(i32 i32 i32 i32) -> (i32)` | 173 | 41,584 | 18,656 | local.get×5288, i32.const×2111, local.set×1027, i32.load×942, br_if×922 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 219 | `(i32 i32) -> ()` | 10 | 39,278 | 18,981 | local.get×6736, i32.load×1864, i32.const×1390, end×1207, i32.add×1074 |
| 247 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 822 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 915 | `(i32 i32) -> (i32)` | 73 | 25,508 | 10,149 | local.get×3100, i32.const×1287, i64.store×640, local.set×526, i32.load×446 |
| 1842 | `(i32 i32) -> (i32)` | 179 | 55,241 | 19,896 | local.get×6651, i32.const×2569, i64.store×1989, i64.const×1108, i64.load×1096 |
| 2293 | `(i32 i32) -> ()` | 112 | 41,555 | 18,413 | local.get×5364, i32.const×1762, local.set×958, local.tee×779, end×705 |
| 2999 | `(i32 i32) -> ()` | 405 | 145,072 | 65,057 | local.get×18663, i32.const×8134, local.set×3864, i32.load×3160, end×2821 |
| 3304 | `(i32 i32 i32 i32) -> ()` | 135 | 26,948 | 12,234 | local.get×3613, i32.const×1360, local.tee×612, br_if×591, local.set×579 |
| 3327 | `(i32 i32) -> ()` | 157 | 35,027 | 15,597 | local.get×4403, i32.const×2007, local.set×848, local.tee×743, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDist
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 630,398 |
| `i32.const` | 265,557 |
| `local.tee` | 114,918 |
| `local.set` | 110,975 |
| `i32.load` | 106,630 |
| `i32.add` | 100,919 |
| `end` | 92,052 |
| `br_if` | 74,634 |
| `i32.store` | 53,453 |
| `block` | 43,091 |
| `i64.store` | 38,600 |
| `i64.const` | 36,671 |
| `call` | 35,428 |
| `if` | 35,318 |
| `i64.load` | 28,526 |
| `i32.sub` | 28,110 |
| `br` | 26,845 |
| `i32.eqz` | 22,541 |
| `select` | 20,206 |
| `i32.load8_u` | 19,310 |
| `i32.and` | 19,301 |
| `i32.ne` | 18,581 |
| `i32.shl` | 18,543 |
| `i32.eq` | 16,294 |
| `i32.store8` | 15,411 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,367/3,367 (degraded: 0)
