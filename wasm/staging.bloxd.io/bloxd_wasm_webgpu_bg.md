# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `usu52f.2792ba6c` · analyzed 2026-12-10T21:20:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.368aa8f1b905d8de0ad5.wasm
> 5,800,113 bytes (5.5 MB) · sha256 `a92df0eeda071d8a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `b3d6b34c7aba670f.13019` → `8fea53e1e045cace.13019` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,299 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,591,392 (4.4 MB) |
| Total local variables | 35,286 |
| Instructions (scanable bodies) | 2,148,244 |
| Data segments / bytes | 3,974 / 1,157,459 |
| Element segments / entries | 1 / 890 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `8fea53e1e045cace.13019` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,643 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,362 | 3299 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,787 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,597,441 | 3299 |
| 11 | data | 1,189,617 | 3974 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `g8Mi.IRhx` | memory | `[128..14648]` |
| 0 | `g8Mi.Nfei` | func | `(i32) -> (i32)` |
| 1 | `g8Mi.EZtv` | func | `(i32) -> (f64)` |
| 2 | `g8Mi.YMEs` | func | `(i32) -> (i32)` |
| 3 | `g8Mi.Vsi7` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `g8Mi.A5JK` | func | `(i32) -> (i32)` |
| 5 | `g8Mi.cBRI` | func | `(i32) -> ()` |
| 6 | `g8Mi.dOad` | func | `(i32 i32) -> ()` |
| 7 | `g8Mi.d2st` | func | `(i32 i32) -> ()` |
| 8 | `g8Mi.gDDs` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `g8Mi.BNhS` | func | `(i32 i32) -> (i32)` |
| 10 | `g8Mi.DbOp` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `g8Mi.oKHp` | func | `(i32 i32) -> (i32)` |
| 12 | `g8Mi.vMqn` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `g8Mi.kYu7` | func | `(i32) -> (i32)` |
| 14 | `g8Mi.AdKW` | func | `(i32 i32) -> (i32)` |
| 15 | `g8Mi.JIFh` | func | `(i32 i32) -> (i32)` |
| 16 | `g8Mi.JdVS` | func | `(i32 i32) -> ()` |
| 17 | `g8Mi.YTHV` | func | `(i32) -> (i32)` |
| 18 | `g8Mi.eVOE` | func | `(i32) -> (i32)` |
| 19 | `g8Mi.h7On` | func | `(i32) -> (i32)` |
| 20 | `g8Mi.zd83` | func | `(i32 i32) -> (i32)` |
| 21 | `g8Mi.QyBl` | func | `(i32 i32 i32) -> ()` |
| 22 | `g8Mi.eptx` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `g8Mi.gYvP` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `g8Mi.BVSV` | func | `(i32) -> (i32)` |
| 25 | `g8Mi.ZIgA` | func | `(i32) -> (i32)` |
| 26 | `g8Mi.UzY9` | func | `(i32) -> (i32)` |
| 27 | `g8Mi.JOuu` | func | `(i32) -> (i32)` |
| 28 | `g8Mi.SmZr` | func | `(i32) -> (i32)` |
| 29 | `g8Mi.uCKJ` | func | `(i32) -> (i32)` |
| 30 | `g8Mi.pGXt` | func | `() -> (i32)` |
| 31 | `g8Mi.liDH` | func | `(i32 i32 i32) -> ()` |
| 32 | `g8Mi.aPeB` | func | `(i32 i32) -> (i32)` |
| 33 | `g8Mi.rDlr` | func | `(i32) -> (i32)` |
| 34 | `g8Mi.JOma` | func | `(i32) -> (i32)` |
| 35 | `g8Mi.Ej8v` | func | `(i32) -> ()` |
| 36 | `g8Mi.ozju` | func | `(i32) -> (i32)` |
| 37 | `g8Mi.PXu3` | func | `(i32) -> (i32)` |
| 38 | `g8Mi.F6un` | func | `(i32) -> ()` |
| 39 | `g8Mi.Jpzh` | func | `(i32 i32) -> (i32)` |
| 40 | `g8Mi.jofb` | func | `(i32 i32) -> ()` |
| 41 | `g8Mi.j94f` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `g8Mi.Z38V` | func | `(i32) -> ()` |
| 43 | `g8Mi.R5Fg` | func | `(i32) -> ()` |
| 44 | `g8Mi.ixnr` | func | `() -> (i32)` |
| 45 | `g8Mi.Qkg2` | func | `(i32 i32) -> (i32)` |
| 46 | `g8Mi.iADq` | func | `(i32 i32) -> (i32)` |
| 47 | `g8Mi.cXIO` | func | `(i32) -> (i32)` |
| 48 | `g8Mi.Fd07` | func | `(i32) -> (i32)` |
| 49 | `g8Mi.rCgD` | func | `(i32) -> (i32)` |
| 50 | `g8Mi.Z1e6` | func | `(i32 i32) -> ()` |
| 51 | `g8Mi.DxKw` | func | `(i32) -> (i32)` |
| 52 | `g8Mi.G5X5` | func | `(i32) -> ()` |
| 53 | `g8Mi.YA8m` | func | `(i32 i32) -> (i32)` |
| 54 | `g8Mi.t67O` | func | `(i32) -> (i32)` |
| 55 | `g8Mi.w6Wj` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `g8Mi.eFKF` | func | `(i32) -> (i32)` |
| 57 | `g8Mi.g8Kn` | func | `(i32 i32) -> ()` |
| 58 | `g8Mi.wrTQ` | func | `(i32 i32) -> (i32)` |
| 59 | `g8Mi.Mcga` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `g8Mi.MJxo` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `g8Mi.FvoE` | func | `(i32) -> ()` |
| 62 | `g8Mi.RcD8` | func | `(i32 i32 i32) -> ()` |
| 63 | `g8Mi.DIhm` | func | `(i32 i32) -> ()` |
| 64 | `g8Mi.Izxs` | func | `(i32) -> (i32)` |
| 65 | `g8Mi.h1vg` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `g8Mi.IxEl` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `g8Mi.Aabb` | func | `(i32) -> ()` |
| 68 | `g8Mi.kD7X` | func | `(i32 i32 i32) -> ()` |
| 69 | `g8Mi.t0C6` | func | `(i32 i32) -> ()` |
| 70 | `g8Mi.cwdJ` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 71 | `g8Mi.hnrT` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 72 | `g8Mi.MPaP` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `g8Mi.pbmE` | func | `(i32 i32 f64) -> ()` |
| 74 | `g8Mi.pF8j` | func | `(i32) -> (i32)` |
| 75 | `g8Mi.tlxM` | func | `(i32 i32) -> ()` |
| 76 | `g8Mi.ANde` | func | `(i32 i32 i32) -> ()` |
| 77 | `g8Mi.LzTa` | func | `(i32 i32 i32 i32) -> ()` |
| 78 | `g8Mi.UFL5` | func | `(i32 i32) -> ()` |
| 79 | `g8Mi.Vn0H` | func | `(i32 i32 i32) -> ()` |
| 80 | `g8Mi.tCYl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 81 | `g8Mi.Cq0j` | func | `(i32) -> ()` |
| 82 | `g8Mi.M2Q5` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 83 | `g8Mi.ZF4q` | func | `(i32 i32 i32) -> ()` |
| 84 | `g8Mi.vywh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `g8Mi.zxIY` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `g8Mi.TL0P` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 87 | `g8Mi.NXjw` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 88 | `g8Mi.O8kA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `g8Mi.Eo4A` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 90 | `g8Mi.mJTf` | func | `(i32 i32 i32) -> ()` |
| 91 | `g8Mi.CLA2` | func | `(i32) -> ()` |
| 92 | `g8Mi.ev4k` | func | `(i32) -> (i32)` |
| 93 | `g8Mi.Vja9` | func | `(i32 i32) -> (i32)` |
| 94 | `g8Mi.wtSU` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `g8Mi.bQTg` | func | `(i32 i32 i32) -> ()` |
| 96 | `g8Mi.Fq03` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `g8Mi.Z8sa` | func | `() -> (f64)` |
| 98 | `g8Mi.GYXV` | func | `() -> (f64)` |
| 99 | `g8Mi.P5l7` | func | `(i32 i32) -> ()` |
| 100 | `g8Mi.kcs1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `g8Mi.XDjM` | func | `(i32) -> (i32)` |
| 102 | `g8Mi.ZCLc` | func | `(i32) -> (i32)` |
| 103 | `g8Mi.qk4y` | func | `(i32) -> (i32)` |
| 104 | `g8Mi.VcAZ` | func | `() -> (i32)` |
| 105 | `g8Mi.vsB0` | func | `() -> (i32)` |
| 106 | `g8Mi.VtPn` | func | `() -> (i32)` |
| 107 | `g8Mi.GkDq` | func | `() -> (i32)` |
| 108 | `g8Mi.JUb1` | func | `(i32 i32) -> (i32)` |
| 109 | `g8Mi.Aqpd` | func | `(i32) -> ()` |
| 110 | `g8Mi.xosn` | func | `(i32 i32) -> (i32)` |
| 111 | `g8Mi.xIBQ` | func | `(i32) -> (i32)` |
| 112 | `g8Mi.vuBt` | func | `() -> (f64)` |
| 113 | `g8Mi.oFrW` | func | `(i32 i32) -> (i32)` |
| 114 | `g8Mi.RIxy` | func | `(i32) -> (i32)` |
| 115 | `g8Mi.y7JL` | func | `(i32 i32) -> ()` |
| 116 | `g8Mi.LnNg` | func | `(i32 i32) -> ()` |
| 117 | `g8Mi.h9fV` | func | `(i32 i32) -> ()` |
| 118 | `g8Mi.KqNB` | func | `(i32 f32) -> ()` |
| 119 | `g8Mi.Jiyp` | func | `(i32 f32) -> ()` |
| 120 | `g8Mi.GPwZ` | func | `(i32 i32) -> ()` |
| 121 | `g8Mi.i6Hr` | func | `(i32 i32) -> ()` |
| 122 | `g8Mi.gWVP` | func | `(i32 i32) -> ()` |
| 123 | `g8Mi.dQLG` | func | `(i32 i32) -> ()` |
| 124 | `g8Mi.CB5C` | func | `(i32 i32 i32) -> ()` |
| 125 | `g8Mi.hWbU` | func | `(i32 i32) -> (i32)` |
| 126 | `g8Mi.sBt0` | func | `(i32 i32) -> (i32)` |
| 127 | `g8Mi.jubY` | func | `(i32 i32) -> ()` |
| 128 | `g8Mi.McOy` | func | `(i32 i32) -> ()` |
| 129 | `g8Mi.rOlK` | func | `(i32 i32) -> ()` |
| 130 | `g8Mi.j8ds` | func | `(i32 i32) -> ()` |
| 131 | `g8Mi.CFQU` | func | `(i32 f64) -> ()` |
| 132 | `g8Mi.vraL` | func | `(i32 f64) -> ()` |
| 133 | `g8Mi.gA13` | func | `(i32 i32) -> ()` |
| 134 | `g8Mi.x2nB` | func | `(i32 i32 i32) -> ()` |
| 135 | `g8Mi.EIz4` | func | `(i32 i32) -> ()` |
| 136 | `g8Mi.E1Sf` | func | `(i32 i32) -> (i32)` |
| 137 | `g8Mi.pfKG` | func | `(i32 i32 i32) -> ()` |
| 138 | `g8Mi.oOwR` | func | `(i32 i32 i32) -> ()` |
| 139 | `g8Mi.gcig` | func | `(i32 i32) -> (i32)` |
| 140 | `g8Mi.mjrY` | func | `(i32 i32) -> (i32)` |
| 141 | `g8Mi.SUmF` | func | `(i32 i32 i32) -> ()` |
| 142 | `g8Mi.CoSh` | func | `(i32 i32 i32) -> ()` |
| 143 | `g8Mi.vldd` | func | `(i32 i32) -> (i32)` |
| 144 | `g8Mi.YHUr` | func | `(i32) -> (i32)` |
| 145 | `g8Mi.Z1Z2` | func | `(i32) -> (i32)` |
| 146 | `g8Mi.z2TW` | func | `(i32 i32) -> ()` |
| 147 | `g8Mi.GLQg` | func | `(i32 i32) -> ()` |
| 148 | `g8Mi.izaa` | func | `(i32 i32) -> ()` |
| 149 | `g8Mi.r5sL` | func | `(i32 i32) -> ()` |
| 150 | `g8Mi.rOjm` | func | `(i32 i32) -> ()` |
| 151 | `g8Mi.aewU` | func | `(i32 i32) -> ()` |
| 152 | `g8Mi.YJyy` | func | `(i32 i32) -> ()` |
| 153 | `g8Mi.BVjk` | func | `(i32 f64) -> ()` |
| 154 | `g8Mi.j7gq` | func | `(i32 i32) -> ()` |
| 155 | `g8Mi.M6i7` | func | `(i32 i32) -> ()` |
| 156 | `g8Mi.oiGH` | func | `(i32 i32) -> ()` |
| 157 | `g8Mi.EgOr` | func | `(i32 i32) -> ()` |
| 158 | `g8Mi.t4Zy` | func | `(i32 i32) -> ()` |
| 159 | `g8Mi.JUji` | func | `(i32 i32) -> ()` |
| 160 | `g8Mi.uI5z` | func | `(i32 i32) -> ()` |
| 161 | `g8Mi.BhDe` | func | `(i32 i32) -> ()` |
| 162 | `g8Mi.LGVf` | func | `(i32 i32) -> ()` |
| 163 | `g8Mi.MRuy` | func | `(i32 i32 i32) -> ()` |
| 164 | `g8Mi.jpHd` | func | `(i32 i32 i32) -> ()` |
| 165 | `g8Mi.QGel` | func | `(i32 i32) -> (i32)` |
| 166 | `g8Mi.Ca1J` | func | `(i32 i32) -> ()` |
| 167 | `g8Mi.j1l2` | func | `(i32 i32) -> ()` |
| 168 | `g8Mi.G897` | func | `(i32 f64) -> ()` |
| 169 | `g8Mi.agUr` | func | `(i32 i32) -> ()` |
| 170 | `g8Mi.kSZf` | func | `(i32 i32) -> ()` |
| 171 | `g8Mi.YXvK` | func | `(i32 i32) -> ()` |
| 172 | `g8Mi.Fxyq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `g8Mi.mqrv` | func | `(i32 f64) -> ()` |
| 174 | `g8Mi.qOLA` | func | `(i32 f64) -> ()` |
| 175 | `g8Mi.AYs5` | func | `(i32 f64) -> ()` |
| 176 | `g8Mi.xCFX` | func | `(i32 f64) -> ()` |
| 177 | `g8Mi.tbSh` | func | `(i32 i32) -> ()` |
| 178 | `g8Mi.XgkC` | func | `(i32 i32) -> ()` |
| 179 | `g8Mi.RpFR` | func | `(i32 i32) -> ()` |
| 180 | `g8Mi.Vrsh` | func | `(i32 i32) -> ()` |
| 181 | `g8Mi.XWH4` | func | `(i32 i32) -> ()` |
| 182 | `g8Mi.I69R` | func | `(i32 i32 i32) -> ()` |
| 183 | `g8Mi.x6uf` | func | `(i32 i32) -> ()` |
| 184 | `g8Mi.DT2s` | func | `(i32 f32) -> ()` |
| 185 | `g8Mi.R7Zd` | func | `(i32 i32) -> ()` |
| 186 | `g8Mi.JrSX` | func | `(i32 i32) -> ()` |
| 187 | `g8Mi.Ain9` | func | `(i32 i32) -> ()` |
| 188 | `g8Mi.HrTr` | func | `(i32 i32) -> ()` |
| 189 | `g8Mi.smCH` | func | `(i32 i32) -> ()` |
| 190 | `g8Mi.xgvq` | func | `(i32 i32) -> ()` |
| 191 | `g8Mi.ac7h` | func | `(i32 i32) -> ()` |
| 192 | `g8Mi.UyRX` | func | `(i32 i32) -> ()` |
| 193 | `g8Mi.dRlK` | func | `(i32 i32) -> ()` |
| 194 | `g8Mi.bPFr` | func | `(i32 i32) -> ()` |
| 195 | `g8Mi.qXXs` | func | `(i32 i32) -> ()` |
| 196 | `g8Mi.oibL` | func | `(i32 i32) -> ()` |
| 197 | `g8Mi.adof` | func | `(i32 i32) -> (i32)` |
| 198 | `g8Mi.Wfvu` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `g8Mi.cy5w` | func | `(i32 i32) -> ()` |
| 200 | `g8Mi.Cg6v` | func | `(i32 i32 i32) -> ()` |
| 201 | `g8Mi.jZmQ` | func | `(i32 i32) -> (i32)` |
| 202 | `g8Mi.LFVv` | func | `(i32) -> (i32)` |
| 203 | `g8Mi.oTBx` | func | `(i32 i32) -> ()` |
| 204 | `g8Mi.M3RS` | func | `(i32 i32) -> ()` |
| 205 | `g8Mi.tOz4` | func | `(i32 i32) -> ()` |
| 206 | `g8Mi.K1wZ` | func | `(i32 i32) -> ()` |
| 207 | `g8Mi.x789` | func | `(i32 i32) -> ()` |
| 208 | `g8Mi.clpG` | func | `(i32 i32) -> ()` |
| 209 | `g8Mi.N8h6` | func | `(i32 i32) -> ()` |
| 210 | `g8Mi.OBYM` | func | `(i32 i32) -> ()` |
| 211 | `g8Mi.gCxN` | func | `(i32) -> (i32)` |
| 212 | `g8Mi.yeqA` | func | `(i32 i32 i32) -> ()` |
| 213 | `g8Mi.jKjO` | func | `(i32 i32) -> ()` |
| 214 | `g8Mi.Nus0` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `g8Mi.RL4l` | func | `(i32 i32) -> ()` |
| 216 | `g8Mi.U5xS` | func | `(i32) -> ()` |
| 217 | `g8Mi.btUT` | func | `(i32 i32) -> ()` |
| 218 | `g8Mi.r5JP` | func | `(i32) -> (i32)` |
| 219 | `g8Mi.aMVp` | func | `(i32 i32 i32) -> ()` |
| 220 | `g8Mi.Vmkg` | func | `(i32 i32) -> ()` |
| 221 | `g8Mi.jCSm` | func | `(i32 i32) -> ()` |
| 222 | `g8Mi.AR2Q` | func | `(i32 i32) -> ()` |
| 223 | `g8Mi.VURW` | func | `(i32 i32) -> ()` |
| 224 | `g8Mi.FwJP` | func | `(i32 i32) -> (i32)` |
| 225 | `g8Mi.yROf` | func | `(i32 i32) -> ()` |
| 226 | `g8Mi.jr83` | func | `(i32 i32) -> ()` |
| 227 | `g8Mi.Za4i` | func | `(i32 i32) -> ()` |
| 228 | `g8Mi.CHU5` | func | `(i32 i32) -> ()` |
| 229 | `g8Mi.xa2r` | func | `(i32 i32) -> ()` |
| 230 | `g8Mi.Vke7` | func | `(i32 i32) -> ()` |
| 231 | `g8Mi.VlDr` | func | `(i32 i32) -> ()` |
| 232 | `g8Mi.ij6d` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `g8Mi.DobC` | func | `(i32) -> (i32)` |
| 234 | `g8Mi.eaBJ` | func | `(i32) -> ()` |
| 235 | `g8Mi.h7Bz` | func | `(i32 f64) -> ()` |
| 236 | `g8Mi.g4Lu` | func | `(i32 i32) -> ()` |
| 237 | `g8Mi.lw8M` | func | `(i32 i32) -> ()` |
| 238 | `g8Mi.vW5G` | func | `(i32 i32 i32) -> ()` |
| 239 | `g8Mi.NX8K` | func | `(i32 i32) -> (i32)` |
| 240 | `g8Mi.Jmd9` | func | `(i32 i32) -> ()` |
| 241 | `g8Mi.OTvT` | func | `(i32 i32) -> ()` |
| 242 | `g8Mi.pblX` | func | `(i32 i32) -> ()` |
| 243 | `g8Mi.E8hT` | func | `(i32 i32 i32) -> ()` |
| 244 | `g8Mi.p5hY` | func | `(i32 i32) -> ()` |
| 245 | `g8Mi.z90c` | func | `(i32 i32) -> ()` |
| 246 | `g8Mi.BJZk` | func | `(i32 i32) -> ()` |
| 247 | `g8Mi.xPDL` | func | `(i32 i32 i32) -> ()` |
| 248 | `g8Mi.mKYc` | func | `(i32 i32) -> ()` |
| 249 | `g8Mi.GMn2` | func | `(i32 i32) -> ()` |
| 250 | `g8Mi.Ms0E` | func | `(i32 i32 i32) -> ()` |
| 251 | `g8Mi.qniX` | func | `(i32 i32) -> (i32)` |
| 252 | `g8Mi.UrEO` | func | `(i32 i32) -> ()` |
| 253 | `g8Mi.U5oF` | func | `(i32 i32 i32) -> ()` |
| 254 | `g8Mi.SKX5` | func | `(i32 i32) -> ()` |
| 255 | `g8Mi.t3M7` | func | `(i32 f64) -> ()` |
| 256 | `g8Mi.HIIH` | func | `(i32 i32) -> ()` |
| 257 | `g8Mi.uhpj` | func | `(i32 f64) -> ()` |
| 258 | `g8Mi.ozSi` | func | `(i32 i32 i32) -> ()` |
| 259 | `g8Mi.KESY` | func | `(i32 i32) -> ()` |
| 260 | `g8Mi.JHkl` | func | `(i32 i32 i32) -> ()` |
| 261 | `g8Mi.UDQ9` | func | `(i32 i32) -> ()` |
| 262 | `g8Mi.zg6R` | func | `(i32 i32) -> ()` |
| 263 | `g8Mi.iY15` | func | `(i32 i32) -> ()` |
| 264 | `g8Mi.ZQaa` | func | `(i32 i32 i32) -> ()` |
| 265 | `g8Mi.EH2p` | func | `(i32 i32) -> ()` |
| 266 | `g8Mi.L3ER` | func | `(i32 i32) -> ()` |
| 267 | `g8Mi.d8lX` | func | `(i32 i32) -> ()` |
| 268 | `g8Mi.ywHg` | func | `(i32 i32) -> ()` |
| 269 | `g8Mi.rtgU` | func | `(i32 f32) -> ()` |
| 270 | `g8Mi.us12` | func | `(i32 f32) -> ()` |
| 271 | `g8Mi.iclr` | func | `(i32 i32) -> ()` |
| 272 | `g8Mi.Q6oE` | func | `(i32 i32) -> ()` |
| 273 | `g8Mi.u6mg` | func | `(i32 i32) -> ()` |
| 274 | `g8Mi.Yn1h` | func | `(i32 i32) -> ()` |
| 275 | `g8Mi.VTzT` | func | `(i32 i32) -> ()` |
| 276 | `g8Mi.W5zv` | func | `(i32 i32) -> ()` |
| 277 | `g8Mi.Hlut` | func | `(i32 i32) -> ()` |
| 278 | `g8Mi.ixMc` | func | `(i32 i32) -> ()` |
| 279 | `g8Mi.TDl3` | func | `(i32 i32) -> ()` |
| 280 | `g8Mi.Z1wR` | func | `(i32 i32) -> ()` |
| 281 | `g8Mi.LJZX` | func | `(i32 i32) -> ()` |
| 282 | `g8Mi.OgVQ` | func | `(i32 i32) -> ()` |
| 283 | `g8Mi.lhuz` | func | `(i32 i32) -> ()` |
| 284 | `g8Mi.mbo1` | func | `(i32 i32) -> ()` |
| 285 | `g8Mi.erPh` | func | `(i32 i32) -> ()` |
| 286 | `g8Mi.oWft` | func | `(i32 i32) -> ()` |
| 287 | `g8Mi.zlwZ` | func | `(i32 i32) -> ()` |
| 288 | `g8Mi.MXb2` | func | `(i32 i32) -> ()` |
| 289 | `g8Mi.sRgw` | func | `(i32 i32 i32) -> ()` |
| 290 | `g8Mi.yYnu` | func | `(i32 i32 i32) -> ()` |
| 291 | `g8Mi.FUBb` | func | `(i32 i32) -> ()` |
| 292 | `g8Mi.a56n` | func | `(i32 i32) -> ()` |
| 293 | `g8Mi.EX8S` | func | `(i32 i32) -> ()` |
| 294 | `g8Mi.hUc5` | func | `(i32 i32) -> ()` |
| 295 | `g8Mi.GMne` | func | `(i32 i32) -> ()` |
| 296 | `g8Mi.lA2x` | func | `(i32 i32) -> ()` |
| 297 | `g8Mi.mY9N` | func | `(i32 i32) -> ()` |
| 298 | `g8Mi.KiVA` | func | `(i32 i32) -> ()` |
| 299 | `g8Mi.qdxp` | func | `(i32 i32) -> ()` |
| 300 | `g8Mi.d57b` | func | `(i32 i32) -> ()` |
| 301 | `g8Mi.DLpO` | func | `(i32 i32) -> ()` |
| 302 | `g8Mi.nBqL` | func | `(i32 i32) -> (i32)` |
| 303 | `g8Mi.euSa` | func | `(i32 i32) -> ()` |
| 304 | `g8Mi.Eu6M` | func | `(i32 i32 i32) -> ()` |
| 305 | `g8Mi.YnuY` | func | `(i32 i32) -> ()` |
| 306 | `g8Mi.hzV2` | func | `(i32 i32) -> ()` |
| 307 | `g8Mi.rifI` | func | `(i32 i32) -> ()` |
| 308 | `g8Mi.MXp7` | func | `(i32 i32 i32) -> ()` |
| 309 | `g8Mi.DFcy` | func | `(i32 i32) -> (i32)` |
| 310 | `g8Mi.cWKS` | func | `(i32 i32 i32) -> ()` |
| 311 | `g8Mi.sk5G` | func | `(i32 i32 i32) -> ()` |
| 312 | `g8Mi.DO5t` | func | `(i32 i32) -> ()` |
| 313 | `g8Mi.KJGn` | func | `(i32 i32) -> ()` |
| 314 | `g8Mi.QM5K` | func | `(i32 i32) -> ()` |
| 315 | `g8Mi.RtBY` | func | `(i32 i32) -> ()` |
| 316 | `g8Mi.nl6P` | func | `(i32 i32) -> (i32)` |
| 317 | `g8Mi.V8d0` | func | `(i32) -> (i32)` |
| 318 | `g8Mi.Uydl` | func | `(i32) -> (i32)` |
| 319 | `g8Mi.LuIL` | func | `(i32) -> (i32)` |
| 320 | `g8Mi.YOje` | func | `(i32) -> (i32)` |
| 321 | `g8Mi.E6d0` | func | `(i32) -> (i32)` |
| 322 | `g8Mi.EZUu` | func | `(i32) -> (i32)` |
| 323 | `g8Mi.hFrm` | func | `(i32) -> (i32)` |
| 324 | `g8Mi.i6NR` | func | `(i32) -> (i32)` |
| 325 | `g8Mi.zkpD` | func | `(i32) -> (i32)` |
| 326 | `g8Mi.inVK` | func | `(i32) -> (i32)` |
| 327 | `g8Mi.evyA` | func | `(i32) -> (i32)` |
| 328 | `g8Mi.qz6H` | func | `(i32) -> (i32)` |
| 329 | `g8Mi.qgW8` | func | `(i32) -> (i32)` |
| 330 | `g8Mi.XBBN` | func | `(i32) -> (i32)` |
| 331 | `g8Mi.w3GF` | func | `(i32) -> (f64)` |
| 332 | `g8Mi.Giq9` | func | `(i32) -> (f64)` |
| 333 | `g8Mi.wqQd` | func | `(i32) -> (i32)` |
| 334 | `g8Mi.uIJk` | func | `(i32) -> (f64)` |
| 335 | `g8Mi.x8az` | func | `(i32) -> (i32)` |
| 336 | `g8Mi.ZWV1` | func | `(i32) -> (i32)` |
| 337 | `g8Mi.KZ8c` | func | `(i32) -> (i32)` |
| 338 | `g8Mi.hus1` | func | `(i32) -> (i32)` |
| 339 | `g8Mi.Jlzs` | func | `(i32) -> (i32)` |
| 340 | `g8Mi.aJ1c` | func | `(i32) -> (i32)` |
| 341 | `g8Mi.ARUH` | func | `(i32) -> (i32)` |
| 342 | `g8Mi.cbxS` | func | `(i32) -> (i32)` |
| 343 | `g8Mi.nB0T` | func | `(i32) -> (i32)` |
| 344 | `g8Mi.bwPI` | func | `(i32) -> (i32)` |
| 345 | `g8Mi.XmmS` | func | `(i32) -> (i32)` |
| 346 | `g8Mi.SXxq` | func | `(i32) -> (i32)` |
| 347 | `g8Mi.VxaT` | func | `(i32) -> (i32)` |
| 348 | `g8Mi.TMPV` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `g8Mi.GpxR` | func | `() -> (i32)` |
| 350 | `g8Mi.RUDA` | func | `(i32 i32) -> ()` |
| 351 | `g8Mi.LU0x` | func | `(i32 i32 i32) -> ()` |
| 352 | `g8Mi.gRh5` | func | `(i32 i32 i32) -> ()` |
| 353 | `g8Mi.wSsD` | func | `(i32 i32) -> (i32)` |
| 354 | `g8Mi.rzmz` | func | `(i32) -> (i32)` |
| 355 | `g8Mi.P1pl` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `g8Mi.UsSO` | func | `(i32) -> ()` |
| 357 | `g8Mi.WnzH` | func | `(i32) -> (i32)` |
| 358 | `g8Mi.m9AS` | func | `(i32 i32) -> ()` |
| 359 | `g8Mi.wZWd` | func | `(i32) -> (i32)` |
| 360 | `g8Mi.PxcY` | func | `(i32) -> (i32)` |
| 361 | `g8Mi.zrkZ` | func | `(i32) -> (i32)` |
| 362 | `g8Mi.O9hh` | func | `(i32) -> (i32)` |
| 363 | `g8Mi.hA8r` | func | `(i32) -> (i32)` |
| 364 | `g8Mi.jlWR` | func | `(i32 i32) -> ()` |
| 365 | `g8Mi.eIBv` | func | `(i32 i32) -> ()` |
| 366 | `g8Mi.nmyX` | func | `(i32 i32) -> ()` |
| 367 | `g8Mi.Q37R` | func | `(i32 i32) -> ()` |
| 368 | `g8Mi.PTkb` | func | `(i32 i32) -> ()` |
| 369 | `g8Mi.OdAF` | func | `(i32 i32) -> ()` |
| 370 | `g8Mi.puUG` | func | `(i32 i32) -> ()` |
| 371 | `g8Mi.RTCn` | func | `(i32 i32 i32) -> ()` |
| 372 | `g8Mi.mmZU` | func | `(i32 i32) -> ()` |
| 373 | `g8Mi.ybfd` | func | `(i32 i32) -> (i32)` |
| 374 | `g8Mi.AQbr` | func | `(i32) -> (i32)` |
| 375 | `g8Mi.Rs9G` | func | `(i32) -> (i32)` |
| 376 | `g8Mi.QAj3` | func | `(i32 i32) -> ()` |
| 377 | `g8Mi.k425` | func | `(i32) -> (i32)` |
| 378 | `g8Mi.M0Bo` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `g8Mi.ZtTB` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `g8Mi.rjO9` | func | `(i32 i32) -> ()` |
| 381 | `g8Mi.z2Sn` | func | `(i32) -> (i32)` |
| 382 | `g8Mi.ns6U` | func | `(i32) -> (i32)` |
| 383 | `g8Mi.AfHa` | func | `(i32) -> (i32)` |
| 384 | `g8Mi.E5hk` | func | `(i32) -> (i32)` |
| 385 | `g8Mi.S7e7` | func | `(i32) -> (i32)` |
| 386 | `g8Mi.pcyU` | func | `(i32) -> (i32)` |
| 387 | `g8Mi.JoKF` | func | `(i32 i32) -> ()` |
| 388 | `g8Mi.MBFj` | func | `(i32 i32) -> (i32)` |
| 389 | `g8Mi.f3fb` | func | `(i32 i32) -> (i32)` |
| 390 | `g8Mi.rVWk` | func | `(i32 i32) -> (i32)` |
| 391 | `g8Mi.nOJZ` | func | `(i32 i32) -> (i32)` |
| 392 | `g8Mi.TKTj` | func | `(i32 i32) -> (i32)` |
| 393 | `g8Mi.kqBO` | func | `(i32 i32) -> (i32)` |
| 394 | `g8Mi.dMpM` | func | `(f64) -> (i32)` |
| 395 | `g8Mi.GBOB` | func | `(i32 i32) -> (i32)` |
| 396 | `g8Mi.px4F` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `R254` | func | 2643 | `(i32 i32) -> ()` |
| `XKmG` | func | 828 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WSzS` | func | 3497 | `() -> (i32 i32)` |
| `xj9l` | func | 2884 | `(i32) -> (i32)` |
| `iVb4` | func | 2880 | `(i32) -> ()` |
| `nWWS` | func | 867 | `(i32 i32) -> (i32)` |
| `kvx3` | func | 2895 | `(i32 i32) -> (i32)` |
| `mCdU` | func | 3471 | `(i32 i32) -> (i32 i32)` |
| `jJhx` | func | 3479 | `(i32) -> (i32 i32)` |
| `Wn48` | func | 2896 | `(i32 i32) -> (i32)` |
| `qU5q` | func | 3483 | `(i32) -> (i32 i32)` |
| `x1so` | func | 1744 | `(i32 i32) -> (i32)` |
| `DYsq` | func | 2860 | `(i32) -> (i32)` |
| `iTEs` | func | 1909 | `(i32 i32 i32 i32) -> (i32)` |
| `tcyJ` | func | 3084 | `(i32 i32) -> ()` |
| `b21p` | func | 1811 | `(i32 i32 i32 i32) -> (i32)` |
| `Twrb` | func | 1553 | `(i32 i32) -> (i32)` |
| `P1Sq` | func | 2886 | `(i32) -> (i32)` |
| `MOI8` | func | 2375 | `(i32 i32) -> ()` |
| `v91h` | func | 3232 | `(i32) -> (i32)` |
| `WoW4` | func | 3470 | `(i32 i32) -> (i32 i32)` |
| `QW8X` | func | 2485 | `(i32 i32) -> (i32)` |
| `BPh5` | func | 2673 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `b9uN` | func | 3650 | `() -> (f64)` |
| `jYI2` | func | 3425 | `(i32 i32) -> (i32)` |
| `IK7i` | func | 1511 | `(i32) -> (i32)` |
| `ebgH` | func | 3466 | `(i32 i32) -> (i32 i32)` |
| `Tqrz` | func | 2904 | `(i32) -> (i32)` |
| `ENG6` | func | 3655 | `(i32) -> (i32)` |
| `UUpA` | func | 3195 | `(i32) -> (i32)` |
| `aPE8` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `sm2T` | func | 3457 | `(i32 i32 i32) -> (i32 i32)` |
| `Mibg` | global | 1 | `` |
| `ShV3` | func | 2354 | `(i32 f64 f64 f64) -> (i32)` |
| `IpOL` | func | 1069 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `oe4D` | func | 2788 | `(i32) -> (i32)` |
| `UWSP` | func | 3530 | `(i32 i32 i32) -> (i32)` |
| `V79D` | func | 1983 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `m8LI` | func | 1851 | `(i32 i32) -> (i32)` |
| `pJrU` | func | 2310 | `(i32 i32) -> ()` |
| `FNOA` | func | 2993 | `() -> (i32)` |
| `rdJ5` | func | 3469 | `(i32 i32) -> (i32 i32)` |
| `tThO` | func | 3559 | `() -> (i32)` |
| `sloi` | func | 1437 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `KazM` | func | 856 | `(i32) -> (i32)` |
| `mAAN` | func | 813 | `(i32 i32) -> (i32)` |
| `JWWF` | func | 2845 | `(i32 i32) -> ()` |
| `H6SC` | func | 768 | `(i32 i32) -> (i32)` |
| `TpaG` | func | 2198 | `(i32) -> ()` |
| `QXMs` | func | 3495 | `() -> (i32 i32)` |
| `OCQb` | func | 2140 | `(i32 i32 i32 i32) -> (i32)` |
| `CcRH` | func | 3438 | `(i32 i32) -> ()` |
| `COku` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Lc1a` | func | 2883 | `(i32) -> (i32)` |
| `m9L7` | func | 3496 | `() -> (i32 i32)` |
| `K8LM` | func | 2119 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `HZVE` | func | 3603 | `() -> ()` |
| `RBqv` | func | 2932 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `fW8T` | func | 2032 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gCCa` | func | 1940 | `(i32) -> ()` |
| `UTJl` | func | 1550 | `(i32) -> ()` |
| `oTE1` | func | 3467 | `(i32 i32) -> (i32 i32)` |
| `bbQ4` | func | 896 | `(i32 i32 i32 i32) -> (i32)` |
| `DqVf` | func | 2971 | `(i32) -> ()` |
| `ZK3K` | func | 3243 | `(i32) -> ()` |
| `SDcu` | func | 2863 | `(i32) -> (i32)` |
| `bdVc` | func | 2337 | `(i32 f64) -> (i32)` |
| `EbsH` | func | 3591 | `(i32 i32 i32) -> ()` |
| `gCNd` | func | 2101 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `eJ2K` | func | 1378 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vq9i` | func | 2400 | `(i32 i32) -> (i32)` |
| `VN0d` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `iCe0` | func | 2250 | `(i32) -> (i32)` |
| `U3NV` | func | 2701 | `(i32 i32) -> (i32)` |
| `PBGV` | func | 3601 | `(i32) -> ()` |
| `b6O5` | func | 2954 | `() -> (i32)` |
| `uceq` | func | 1689 | `(i32) -> (i32)` |
| `XwI7` | func | 2879 | `(i32 i32) -> ()` |
| `p4Zi` | func | 1485 | `(i32 i32 i32) -> ()` |
| `cyQq` | func | 1431 | `(i32 i32 i32 i32) -> (i32)` |
| `e8Ox` | func | 2885 | `(i32 i32) -> ()` |
| `iVrx` | func | 3693 | `(i32) -> ()` |
| `BiEh` | func | 2269 | `(i32 i32 i32 i32) -> ()` |
| `AXWx` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `mZ6x` | func | 1525 | `(i32 i32) -> (i32)` |
| `waqn` | func | 1619 | `(i32 f64 f64) -> (i32)` |
| `TxFW` | func | 2173 | `(i32 i32) -> ()` |
| `Idoq` | func | 3532 | `(i32 i32 i32) -> ()` |
| `Z5tp` | func | 1779 | `(i32 f64) -> (f64)` |
| `AW4i` | func | 2894 | `(i32) -> (i32)` |
| `D2C2` | func | 3678 | `(f64) -> (f64)` |
| `Uj1o` | func | 3069 | `(i32 i32) -> ()` |
| `lrkg` | func | 3404 | `() -> ()` |
| `K8ZW` | func | 1868 | `(i32 f64 f64 f64) -> (i32)` |
| `F1a0` | func | 735 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kNb4` | func | 1624 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Ye1W` | func | 2702 | `(i32 i32) -> (i32)` |
| `naND` | func | 3482 | `(i32) -> (i32 i32)` |
| `enfs` | func | 3432 | `(i32 i32 i32 i32) -> (i32)` |
| `AJyM` | func | 2111 | `() -> (i32)` |
| `b1Zc` | func | 2862 | `(i32) -> (i32)` |
| `EUhT` | func | 1084 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CewF` | func | 1315 | `(i32 i32) -> ()` |
| `IT4o` | func | 1484 | `(i32 i32 i32) -> (i32)` |
| `WXkl` | func | 3682 | `() -> (i32)` |
| `JNz4` | global | 2 | `` |
| `EjhM` | func | 2868 | `(i32) -> (i32)` |
| `KpTW` | func | 1731 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WRYM` | func | 2864 | `(i32) -> (i32)` |
| `UVJQ` | func | 2866 | `(i32) -> (i32)` |
| `LdNR` | func | 1048 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `JNVr` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `pjI6` | func | 2905 | `(i32) -> (i32)` |
| `iOXJ` | func | 3221 | `(i32) -> (i32)` |
| `Q52w` | func | 1760 | `(i32 i32) -> (i32)` |
| `Cotg` | func | 1710 | `(i32 i32 i32 i32) -> ()` |
| `kNUW` | func | 2846 | `(i32) -> (i32)` |
| `FasX` | func | 2992 | `(i32 i32) -> ()` |
| `sdKt` | func | 2613 | `(i32 f64) -> (i32)` |
| `LQIC` | func | 2679 | `(i32 i32 i32 i32) -> ()` |
| `tK4B` | func | 1646 | `(i32 i32) -> (i32)` |
| `z3Z4` | func | 3683 | `() -> (i32)` |
| `zfP6` | func | 3465 | `(i32 i32) -> (i32 i32)` |
| `hv57` | func | 2865 | `(i32) -> (i32)` |
| `I6SL` | func | 555 | `(i32 f64 i32) -> (i32)` |
| `vViK` | func | 2757 | `(i32 i32 i32 i32) -> (i32)` |
| `SuHi` | func | 1776 | `(i32 i32) -> (i32)` |
| `KM57` | func | 1789 | `(i32 i32 i32) -> (i32)` |
| `nu3B` | func | 2450 | `(i32) -> (i32)` |
| `ATiS` | func | 3204 | `(i32) -> (i32)` |
| `mid4` | func | 2192 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `sCjn` | func | 2953 | `(i32) -> ()` |
| `Dc18` | func | 2612 | `(i32 i32) -> ()` |
| `GWZ7` | func | 2811 | `(i32) -> (i32)` |
| `D9Kn` | func | 2859 | `(i32) -> (f64)` |
| `JILw` | func | 1864 | `(i32 i32) -> ()` |
| `vvur` | func | 705 | `(i32 i32 i32) -> (i32)` |
| `nLtN` | func | 1502 | `(i32) -> (i32)` |
| `NGAs` | func | 2740 | `(i32 i32) -> (i32)` |
| `xRbJ` | func | 1567 | `(i32 i32 i32) -> (i32)` |
| `DmpD` | func | 1049 | `(i32 i32) -> (i32)` |
| `PcbX` | func | 3268 | `(i32) -> (i32)` |
| `i1XX` | func | 2046 | `(i32 i32) -> (i32)` |
| `uycz` | func | 2903 | `(i32) -> (i32)` |
| `JZ4z` | func | 2524 | `(i32 i32) -> (i32)` |
| `sGsy` | func | 2861 | `(i32) -> (i32)` |
| `HVXE` | func | 1010 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `To8o` | func | 1777 | `(i32 i32) -> (i32)` |
| `QfZi` | func | 1430 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `gSQE` | func | 3521 | `(i32 i32 i32 i32) -> ()` |
| `Lh3C` | func | 918 | `(i32 i32 i32) -> (i32)` |
| `y5S0` | func | 1463 | `(i32 i32) -> (i32)` |
| `ib3G` | func | 1684 | `() -> (i32)` |
| `u5DQ` | func | 3478 | `(i32) -> (i32 i32)` |
| `goQf` | func | 1618 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `LNlR` | func | 2268 | `(i32) -> (i32)` |
| `y4PA` | func | 2867 | `(i32) -> (i32)` |
| `UmDH` | func | 2550 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rlNe` | func | 1678 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `hbRc` | func | 2473 | `(i32 f64) -> (i32)` |
| `hmpW` | func | 1314 | `(i32 i32) -> (i32)` |
| `bxNh` | func | 2704 | `(i32 i32) -> (i32)` |
| `VYqF` | func | 3480 | `(i32) -> (i32 i32)` |
| `Qq29` | func | 2023 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pOcN` | func | 1738 | `(i32 i32 i32 i32) -> (i32)` |
| `eOxu` | func | 3468 | `(i32 i32) -> (i32 i32)` |
| `GSrj` | func | 3481 | `(i32) -> (i32 i32)` |
| `U8np` | func | 2703 | `(i32 i32) -> (i32)` |
| `RSW7` | func | 3656 | `(i32) -> ()` |
| `DXhZ` | func | 2185 | `(i32 i32) -> (i32)` |
| `m221` | func | 2166 | `(i32 i32 f64 f64 f64) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 891 · max 891
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2372264, `i32` = i32.const 2373188

## Functions

- 3,299 bodies · 4,591,392 code bytes · avg 1.4 KB
- instruction scan: 3,299 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 180 |
| <= 64 bytes | 117 |
| <= 128 bytes | 293 |
| <= 256 bytes | 434 |
| <= 512 bytes | 762 |
| <= 1024 bytes | 673 |
| <= 2048 bytes | 459 |
| <= 4096 bytes | 200 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,836 | 89,814 | local.get×26475, i32.const×9917, i32.load×5726, local.set×4936, local.tee×4623 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 108,483 | 52,384 | local.get×14798, i32.const×6177, i32.add×3116, local.set×2971, i32.load×2906 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 100,396 | 44,623 | local.get×13503, i32.const×5481, local.set×2425, i32.load×2104, i32.add×2046 |
| 3 | `(i32 i32 i32) -> ()` | 67 | 35,400 | 15,797 | local.get×4508, i32.const×2173, i32.load×974, i32.add×731, local.tee×705 |
| 4 | `(i32 i32) -> ()` | 69 | 36,715 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,968 | 19,823 | local.get×5161, i32.const×2297, local.tee×1170, i32.add×1058, local.set×1022 |
| 6 | `(i32 i32) -> ()` | 101 | 32,766 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 28,485 | 13,413 | local.get×3876, i32.const×1663, local.set×799, br_if×581, i32.load×566 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 10 | `(i32) -> ()` | 17 | 21,569 | 10,227 | local.get×2475, i32.load×1198, i32.const×1089, local.tee×1018, end×767 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,062 | 9,045 | local.get×3338, i32.const×1060, i64.store×945, i32.store×708, i64.const×575 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32) -> ()` | 96 | 31,854 | 14,868 | local.get×4485, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 47 | `(i32 i32 i32 i32) -> (i32)` | 171 | 34,586 | 15,480 | local.get×4475, i32.const×1732, local.set×867, i32.load×752, br_if×705 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,008 | 14,584 | local.get×4175, i32.const×2090, i32.add×840, local.set×823, end×645 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 223 | `(i32 i32) -> ()` | 10 | 35,103 | 16,951 | local.get×6006, i32.load×1653, i32.const×1267, end×1073, i32.add×961 |
| 247 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 799 | `(i32 i32 i32 i32) -> ()` | 73 | 31,254 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1027 | `(i32 i32) -> (i32)` | 66 | 24,316 | 9,703 | local.get×2941, i32.const×1195, i64.store×631, local.set×484, i32.load×426 |
| 1788 | `(i32 i32) -> (i32)` | 179 | 54,712 | 19,802 | local.get×6626, i32.const×2548, i64.store×1975, i64.load×1101, i64.const×1089 |
| 2237 | `(i32 i32) -> ()` | 111 | 40,001 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2938 | `(i32 i32) -> ()` | 404 | 143,799 | 64,602 | local.get×18534, i32.const×8072, local.set×3851, i32.load×3149, end×2806 |
| 3241 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3263 | `(i32 i32) -> ()` | 146 | 34,292 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
| `local.get` | 615,112 |
| `i32.const` | 258,366 |
| `local.tee` | 112,206 |
| `local.set` | 108,112 |
| `i32.load` | 104,455 |
| `i32.add` | 98,265 |
| `end` | 89,733 |
| `br_if` | 72,301 |
| `i32.store` | 52,517 |
| `block` | 42,044 |
| `i64.store` | 37,908 |
| `i64.const` | 35,700 |
| `call` | 34,543 |
| `if` | 34,459 |
| `i64.load` | 28,140 |
| `i32.sub` | 27,386 |
| `br` | 26,230 |
| `i32.eqz` | 21,812 |
| `select` | 19,404 |
| `i32.and` | 18,735 |
| `i32.load8_u` | 18,497 |
| `i32.shl` | 18,102 |
| `i32.ne` | 17,880 |
| `i32.eq` | 15,821 |
| `i32.store8` | 15,186 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,299/3,299 (degraded: 0)
