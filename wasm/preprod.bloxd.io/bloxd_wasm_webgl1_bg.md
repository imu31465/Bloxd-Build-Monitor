# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `0vgmun.d6cc5321` · analyzed 2026-12-04T02:08:49+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.aa4e49956da98792986f.wasm
> 5,073,756 bytes (4.8 MB) · sha256 `cf751e7df0afb454…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `555787d1dd5a5404.11016` → `fd7f0ef1e9e3b694.11016` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,001 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,199,996 (4.0 MB) |
| Total local variables | 32,260 |
| Instructions (scanable bodies) | 1,968,269 |
| Data segments / bytes | 3,896 / 825,704 |
| Element segments / entries | 1 / 750 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `fd7f0ef1e9e3b694.11016` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,578 | 185 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,060 | 3001 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,507 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,205,514 | 3001 |
| 11 | data | 857,190 | 3896 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `PJCq.oDhK` | memory | `[128..14648]` |
| 0 | `PJCq.mtpw` | func | `(i32) -> (f64)` |
| 1 | `PJCq.Lb6z` | func | `() -> (i32)` |
| 2 | `PJCq.eC00` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `PJCq.j8Iq` | func | `(i32) -> ()` |
| 4 | `PJCq.BTHB` | func | `(i32 i32) -> (i32)` |
| 5 | `PJCq.cv13` | func | `(i32) -> (i32)` |
| 6 | `PJCq.k4QR` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `PJCq.GO4f` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `PJCq.a43d` | func | `(i32) -> (i32)` |
| 9 | `PJCq.jbcP` | func | `(i32 i32) -> ()` |
| 10 | `PJCq.fGly` | func | `(i32 i32) -> ()` |
| 11 | `PJCq.h4eC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `PJCq.V5AF` | func | `(i32 i32) -> (i32)` |
| 13 | `PJCq.vmxl` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `PJCq.N9oO` | func | `(i32) -> (i32)` |
| 15 | `PJCq.ubIt` | func | `(i32 i32) -> (i32)` |
| 16 | `PJCq.I7cl` | func | `(i32 i32) -> (i32)` |
| 17 | `PJCq.vXvx` | func | `(i32 i32) -> ()` |
| 18 | `PJCq.S96n` | func | `(i32) -> (i32)` |
| 19 | `PJCq.Z0UR` | func | `(i32) -> (i32)` |
| 20 | `PJCq.NhXw` | func | `(i32) -> (i32)` |
| 21 | `PJCq.WgXM` | func | `(i32) -> ()` |
| 22 | `PJCq.mFJX` | func | `(i32 i32) -> ()` |
| 23 | `PJCq.rwbr` | func | `(i32 i32) -> ()` |
| 24 | `PJCq.DL3M` | func | `(i32 i32) -> (i32)` |
| 25 | `PJCq.nuQm` | func | `(i32 i32) -> ()` |
| 26 | `PJCq.fF2u` | func | `(i32 i32) -> (i32)` |
| 27 | `PJCq.dIRT` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `PJCq.bAs9` | func | `(i32) -> (i32)` |
| 29 | `PJCq.kDK4` | func | `() -> (f64)` |
| 30 | `PJCq.XnoD` | func | `(i32 i32) -> ()` |
| 31 | `PJCq.tHDP` | func | `(i32) -> (i32)` |
| 32 | `PJCq.bymn` | func | `(i32) -> (i32)` |
| 33 | `PJCq.J97R` | func | `(i32) -> ()` |
| 34 | `PJCq.fNgr` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `PJCq.M3cp` | func | `(i32) -> (i32)` |
| 36 | `PJCq.mj6h` | func | `(i32) -> (i32)` |
| 37 | `PJCq.Hpe2` | func | `(i32) -> (i32)` |
| 38 | `PJCq.boOp` | func | `(i32 i32) -> (i32)` |
| 39 | `PJCq.oxm1` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `PJCq.lXZX` | func | `(i32) -> (i32)` |
| 41 | `PJCq.DnCw` | func | `(i32 i32) -> ()` |
| 42 | `PJCq.Udya` | func | `(i32 i32) -> (i32)` |
| 43 | `PJCq.RjNW` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `PJCq.tmP7` | func | `(i32) -> (i32)` |
| 45 | `PJCq.EmkT` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `PJCq.dki1` | func | `(i32) -> (i32)` |
| 47 | `PJCq.tC9y` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `PJCq.ZssT` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `PJCq.EBuG` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 50 | `PJCq.H8oR` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 51 | `PJCq.bsIY` | func | `(i32 i32 i32) -> ()` |
| 52 | `PJCq.umOJ` | func | `(i32 i32 i32) -> ()` |
| 53 | `PJCq.vr57` | func | `(i32 i32 i32) -> ()` |
| 54 | `PJCq.z5Du` | func | `(i32 i32) -> ()` |
| 55 | `PJCq.bY3s` | func | `(i32 i32) -> ()` |
| 56 | `PJCq.uG3I` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `PJCq.EGSF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `PJCq.cQMH` | func | `(i32 f32 f32) -> ()` |
| 59 | `PJCq.jSBH` | func | `(i32 f32 f32) -> ()` |
| 60 | `PJCq.ssxm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `PJCq.GEaH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `PJCq.zF2g` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `PJCq.c3rB` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `PJCq.TQtA` | func | `(i32 i32 i32) -> ()` |
| 65 | `PJCq.pJb5` | func | `(i32 i32 i32) -> ()` |
| 66 | `PJCq.j7tl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `PJCq.J1bW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `PJCq.YRXm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `PJCq.bJw8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `PJCq.MdRv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `PJCq.GD5H` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `PJCq.tRv5` | func | `(i32) -> (i32)` |
| 73 | `PJCq.tR5n` | func | `(i32) -> ()` |
| 74 | `PJCq.MY9z` | func | `(i32) -> (i32)` |
| 75 | `PJCq.y9MG` | func | `(i32 i32) -> (i32)` |
| 76 | `PJCq.BjLL` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `PJCq.zKd1` | func | `(i32 i32 i32) -> ()` |
| 78 | `PJCq.dekZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `PJCq.Dr97` | func | `() -> (f64)` |
| 80 | `PJCq.nmR1` | func | `() -> (f64)` |
| 81 | `PJCq.wnZ0` | func | `(i32 i32) -> ()` |
| 82 | `PJCq.kgMh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `PJCq.zKTM` | func | `(i32 i32 i32) -> ()` |
| 84 | `PJCq.l8OC` | func | `(i32 i32 i32) -> ()` |
| 85 | `PJCq.eegn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `PJCq.DvAp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `PJCq.Nxd5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `PJCq.Iyyj` | func | `(i32 i32) -> ()` |
| 89 | `PJCq.LJvP` | func | `(i32 i32) -> ()` |
| 90 | `PJCq.NbtA` | func | `(i32) -> (i32)` |
| 91 | `PJCq.XKxh` | func | `(i32 i32) -> ()` |
| 92 | `PJCq.nmlm` | func | `(i32 i32) -> ()` |
| 93 | `PJCq.h6ZN` | func | `(i32 i32 i32) -> ()` |
| 94 | `PJCq.ruud` | func | `(i32 i32 i32) -> ()` |
| 95 | `PJCq.G5wN` | func | `(i32) -> (i32)` |
| 96 | `PJCq.fTWQ` | func | `(i32) -> (i32)` |
| 97 | `PJCq.UgPA` | func | `(i32 i32) -> (i32)` |
| 98 | `PJCq.Xra5` | func | `(i32 i32) -> (i32)` |
| 99 | `PJCq.VQUA` | func | `(i32 i32) -> ()` |
| 100 | `PJCq.k2Kh` | func | `(i32 i32) -> ()` |
| 101 | `PJCq.KF98` | func | `(i32 i32 i32) -> ()` |
| 102 | `PJCq.oHM9` | func | `(i32 i32 i32) -> ()` |
| 103 | `PJCq.wVDK` | func | `(i32 i32 i32 i32) -> ()` |
| 104 | `PJCq.RsrM` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `PJCq.GtIt` | func | `(i32 i32 f32) -> ()` |
| 106 | `PJCq.MjD0` | func | `(i32 i32 f32) -> ()` |
| 107 | `PJCq.nC6j` | func | `(i32 i32 i32) -> ()` |
| 108 | `PJCq.px7K` | func | `(i32 i32 i32) -> ()` |
| 109 | `PJCq.iV9t` | func | `(i32 i32 i32) -> ()` |
| 110 | `PJCq.xBkg` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `PJCq.ZOxK` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `PJCq.Tyu8` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 113 | `PJCq.U8Tw` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `PJCq.JwR0` | func | `(i32 i32) -> ()` |
| 115 | `PJCq.mIKA` | func | `(i32 i32) -> ()` |
| 116 | `PJCq.D4Sg` | func | `(i32 i32) -> ()` |
| 117 | `PJCq.uIPt` | func | `(i32 i32) -> ()` |
| 118 | `PJCq.TZoE` | func | `(i32) -> (i32)` |
| 119 | `PJCq.lluq` | func | `(i32) -> (i32)` |
| 120 | `PJCq.ZMWX` | func | `(i32) -> (i32)` |
| 121 | `PJCq.i4lu` | func | `(i32) -> (i32)` |
| 122 | `PJCq.KMPC` | func | `(i32 i32) -> ()` |
| 123 | `PJCq.VGqW` | func | `(i32 i32) -> ()` |
| 124 | `PJCq.hqz6` | func | `(i32 i32) -> ()` |
| 125 | `PJCq.ky4L` | func | `(i32 i32) -> ()` |
| 126 | `PJCq.LpkF` | func | `(i32 i32) -> ()` |
| 127 | `PJCq.eKsh` | func | `(i32 i32) -> ()` |
| 128 | `PJCq.DQPU` | func | `(i32 i32) -> (i32)` |
| 129 | `PJCq.k1Ta` | func | `(i32 i32) -> (i32)` |
| 130 | `PJCq.PFFV` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `PJCq.D88G` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `PJCq.rAXK` | func | `(i32 i32) -> ()` |
| 133 | `PJCq.TMNZ` | func | `(i32 i32) -> ()` |
| 134 | `PJCq.AdDy` | func | `(i32) -> (i32)` |
| 135 | `PJCq.SrBh` | func | `(i32) -> (i32)` |
| 136 | `PJCq.besg` | func | `(i32) -> (i32)` |
| 137 | `PJCq.IQiy` | func | `(i32 i32) -> ()` |
| 138 | `PJCq.dqVv` | func | `(i32 i32) -> ()` |
| 139 | `PJCq.vZ3b` | func | `(i32 i32 i32) -> ()` |
| 140 | `PJCq.Drux` | func | `(i32 i32 i32) -> ()` |
| 141 | `PJCq.hs1N` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `PJCq.pXrG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `PJCq.OPBy` | func | `(i32 i32 i32) -> ()` |
| 144 | `PJCq.Lajv` | func | `(i32 i32 i32) -> ()` |
| 145 | `PJCq.sclz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `PJCq.MnIT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `PJCq.auuU` | func | `(i32 i32 i32) -> ()` |
| 148 | `PJCq.ianA` | func | `(i32 i32 i32) -> ()` |
| 149 | `PJCq.vTSw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `PJCq.F41Q` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `PJCq.sDRx` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `PJCq.UxJR` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `PJCq.sgO7` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `PJCq.KySc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `PJCq.KuNb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `PJCq.RDv3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `PJCq.DCwu` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `PJCq.hyLV` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `PJCq.W1lV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `PJCq.Kp8z` | func | `(i32) -> (i32)` |
| 161 | `PJCq.gLPh` | func | `(i32) -> (i32)` |
| 162 | `PJCq.WstA` | func | `(i32) -> (i32)` |
| 163 | `PJCq.S4qp` | func | `(i32) -> (i32)` |
| 164 | `PJCq.g4I4` | func | `() -> (i32)` |
| 165 | `PJCq.gYOi` | func | `() -> (i32)` |
| 166 | `PJCq.qSgY` | func | `() -> (i32)` |
| 167 | `PJCq.ayto` | func | `() -> (i32)` |
| 168 | `PJCq.Evf9` | func | `(i32 i32) -> (i32)` |
| 169 | `PJCq.Q5Xd` | func | `(i32) -> ()` |
| 170 | `PJCq.e3wl` | func | `(i32) -> (i32)` |
| 171 | `PJCq.Zr6p` | func | `(i32) -> (i32)` |
| 172 | `PJCq.RqNh` | func | `(i32 i32) -> ()` |
| 173 | `PJCq.h9df` | func | `(i32) -> (i32)` |
| 174 | `PJCq.skQD` | func | `(i32 i32) -> ()` |
| 175 | `PJCq.Cbay` | func | `(i32) -> (i32)` |
| 176 | `PJCq.eN5F` | func | `(i32) -> (i32)` |
| 177 | `PJCq.nSdB` | func | `(i32) -> ()` |
| 178 | `PJCq.NBaW` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `PJCq.gHR8` | func | `(i32) -> (i32)` |
| 180 | `PJCq.o09e` | func | `(i32) -> (i32)` |
| 181 | `PJCq.p6KN` | func | `(i32 i32) -> (i32)` |
| 182 | `PJCq.eBTR` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `PJCq.dz1X` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `PJCq.xFWE` | func | `(i32) -> (i32)` |
| 185 | `PJCq.NQ4F` | func | `(i32) -> (i32)` |
| 186 | `PJCq.E0az` | func | `(i32) -> (i32)` |
| 187 | `PJCq.hNiA` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `PJCq.g8bO` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `PJCq.Yk8j` | func | `(i32 i32) -> ()` |
| 190 | `PJCq.lXFY` | func | `(i32 i32 i32) -> ()` |
| 191 | `PJCq.KHvW` | func | `(i32 i32) -> ()` |
| 192 | `PJCq.eWLK` | func | `(i32 i32 i32) -> ()` |
| 193 | `PJCq.XYo6` | func | `(i32 i32) -> ()` |
| 194 | `PJCq.QD61` | func | `(i32 i32) -> ()` |
| 195 | `PJCq.mRfk` | func | `(i32) -> (i32)` |
| 196 | `PJCq.mcrs` | func | `(i32 i32) -> (i32)` |
| 197 | `PJCq.Zkaq` | func | `(i32) -> ()` |
| 198 | `PJCq.NM4s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `PJCq.gPVv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `PJCq.fZEr` | func | `(i32 i32) -> ()` |
| 201 | `PJCq.GbX4` | func | `(i32 i32) -> ()` |
| 202 | `PJCq.TqtV` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `PJCq.BTf0` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `PJCq.w78C` | func | `(i32 f32) -> ()` |
| 205 | `PJCq.kyuY` | func | `(i32 f32) -> ()` |
| 206 | `PJCq.Xtn9` | func | `(i32 i32) -> ()` |
| 207 | `PJCq.C0e6` | func | `(i32 i32) -> ()` |
| 208 | `PJCq.FYZ3` | func | `(i32) -> (i32)` |
| 209 | `PJCq.F2tK` | func | `(i32) -> (i32)` |
| 210 | `PJCq.Xvb2` | func | `(i32) -> (i32)` |
| 211 | `PJCq.SVtq` | func | `(i32) -> (i32)` |
| 212 | `PJCq.REuf` | func | `(i32 i32 i32) -> ()` |
| 213 | `PJCq.akwy` | func | `(i32 i32 i32) -> ()` |
| 214 | `PJCq.UBIE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `PJCq.M2ds` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `PJCq.IfxV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `PJCq.hN40` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `PJCq.mO2y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `PJCq.Fw1O` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `PJCq.hsAi` | func | `(i32 i32) -> ()` |
| 221 | `PJCq.W5KX` | func | `(i32 i32) -> ()` |
| 222 | `PJCq.JFIY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `PJCq.qRAV` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `PJCq.ZFBg` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `PJCq.YcWl` | func | `(i32 i32) -> ()` |
| 226 | `PJCq.ZzUE` | func | `(i32 i32) -> ()` |
| 227 | `PJCq.NBtq` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `PJCq.UVDw` | func | `(i32) -> (i32)` |
| 229 | `PJCq.O82H` | func | `(i32) -> (i32)` |
| 230 | `PJCq.Z22P` | func | `(i32 i32) -> ()` |
| 231 | `PJCq.q7n3` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `PJCq.EW4W` | func | `(i32 i32) -> ()` |
| 233 | `PJCq.iDU2` | func | `(i32 i32) -> ()` |
| 234 | `PJCq.nCTH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `PJCq.Vjkt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `PJCq.Yklq` | func | `(i32 i32 i32) -> ()` |
| 237 | `PJCq.Mnsu` | func | `(i32 i32 i32) -> ()` |
| 238 | `PJCq.ja5L` | func | `(i32 i32) -> ()` |
| 239 | `PJCq.ZJam` | func | `(i32 i32) -> ()` |
| 240 | `PJCq.ieRG` | func | `(i32 i32) -> ()` |
| 241 | `PJCq.Yvl1` | func | `(i32 i32) -> ()` |
| 242 | `PJCq.NYWK` | func | `(i32 i32) -> ()` |
| 243 | `PJCq.nU7o` | func | `(i32 i32) -> ()` |
| 244 | `PJCq.xhi0` | func | `(i32 f32 f32) -> ()` |
| 245 | `PJCq.gs6y` | func | `(i32 f32 f32) -> ()` |
| 246 | `PJCq.RRG7` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `PJCq.VSoR` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `PJCq.mU4X` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `PJCq.DNBi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `PJCq.tuf1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `PJCq.aCWv` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `PJCq.CRAi` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `PJCq.uBHQ` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `PJCq.rz4g` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `PJCq.x97n` | func | `(i32) -> ()` |
| 256 | `PJCq.LyFL` | func | `(i32 i32) -> ()` |
| 257 | `PJCq.fUVk` | func | `(i32 i32) -> ()` |
| 258 | `PJCq.aQeR` | func | `(i32 i32) -> ()` |
| 259 | `PJCq.ZTJV` | func | `(i32 i32) -> ()` |
| 260 | `PJCq.iMVZ` | func | `(i32 i32) -> ()` |
| 261 | `PJCq.DOwe` | func | `(i32 i32) -> ()` |
| 262 | `PJCq.m8NA` | func | `(i32 i32) -> ()` |
| 263 | `PJCq.qJmC` | func | `(i32 i32) -> ()` |
| 264 | `PJCq.Z05E` | func | `(i32) -> (i32)` |
| 265 | `PJCq.tOxE` | func | `(i32) -> (i32)` |
| 266 | `PJCq.qvDS` | func | `(i32) -> (i32)` |
| 267 | `PJCq.wDRS` | func | `(i32) -> (i32)` |
| 268 | `PJCq.xhn8` | func | `(i32) -> ()` |
| 269 | `PJCq.KT7k` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `PJCq.bF3c` | func | `(i32) -> ()` |
| 271 | `PJCq.B6Zi` | func | `(i32) -> (i32)` |
| 272 | `PJCq.J5NL` | func | `(i32) -> (i32)` |
| 273 | `PJCq.rgK4` | func | `(i32 i32) -> ()` |
| 274 | `PJCq.nTXC` | func | `(i32) -> ()` |
| 275 | `PJCq.f4g4` | func | `(i32 i32) -> ()` |
| 276 | `PJCq.m42R` | func | `(i32) -> (i32)` |
| 277 | `PJCq.jQVQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `PJCq.HyC5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `PJCq.OFZp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `PJCq.irc1` | func | `(i32 i32) -> (i32)` |
| 281 | `PJCq.FwIN` | func | `(i32 i32) -> (i32)` |
| 282 | `PJCq.XRag` | func | `(i32 i32) -> (i32)` |
| 283 | `PJCq.tonF` | func | `(f64) -> (i32)` |
| 284 | `PJCq.Z2ot` | func | `(i32 i32) -> (i32)` |
| 285 | `PJCq.etC2` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `wr9B` | func | 904 | `(i32 i32) -> (i32)` |
| `WEMC` | func | 1995 | `(i32 i32 i32 i32) -> ()` |
| `UXh9` | func | 2406 | `(i32 i32) -> (i32)` |
| `Y8fd` | func | 2661 | `() -> (i32)` |
| `yVrK` | func | 1545 | `(i32 i32) -> (i32)` |
| `dq4s` | func | 2867 | `(i32) -> (i32)` |
| `Pec1` | func | 1925 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `pc1e` | func | 868 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qQlJ` | func | 1466 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `D1FJ` | func | 2323 | `(i32 i32) -> ()` |
| `qveL` | func | 3100 | `(i32) -> (i32 i32)` |
| `afT2` | func | 3169 | `() -> (i32)` |
| `Qo6C` | func | 2451 | `(i32 i32 i32 i32) -> (i32)` |
| `NHoB` | func | 2573 | `(i32 i32) -> (i32)` |
| `KYFV` | func | 2400 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `nNlI` | func | 1994 | `(i32) -> (i32)` |
| `vydk` | func | 3210 | `(i32) -> ()` |
| `fDcT` | func | 2478 | `(i32) -> (i32)` |
| `OKjI` | func | 1855 | `() -> (i32)` |
| `aDB1` | func | 1521 | `(i32 i32) -> (i32)` |
| `zbpg` | func | 1272 | `(i32 i32) -> (i32)` |
| `uSeP` | func | 2547 | `(i32) -> (i32)` |
| `qCjO` | func | 3064 | `(i32 i32) -> ()` |
| `cNU7` | func | 1471 | `() -> (i32)` |
| `nPFR` | func | 2557 | `(i32) -> ()` |
| `x6Hr` | func | 1900 | `(i32 i32 f64 f64 f64) -> ()` |
| `afM7` | func | 1919 | `(i32 i32) -> (i32)` |
| `IEP8` | func | 2544 | `(i32) -> (i32)` |
| `FKuV` | func | 1327 | `(i32 i32) -> (i32)` |
| `ZVJW` | func | 2888 | `(i32) -> ()` |
| `O66U` | func | 3099 | `(i32) -> (i32 i32)` |
| `fzqi` | func | 3032 | `() -> ()` |
| `Pr4v` | func | 1515 | `(i32 i32 i32 i32) -> (i32)` |
| `c5tr` | func | 2559 | `(i32) -> (i32)` |
| `CWpr` | func | 2642 | `(i32) -> ()` |
| `PjlO` | func | 2660 | `(i32 i32) -> ()` |
| `CXVs` | func | 2854 | `(i32) -> (i32)` |
| `Kgt7` | func | 2199 | `(i32 f64) -> (i32)` |
| `EFm9` | func | 3093 | `(i32 i32) -> (i32 i32)` |
| `w2tM` | func | 3101 | `(i32) -> (i32 i32)` |
| `IZRF` | func | 751 | `(i32 i32 i32 i32) -> (i32)` |
| `v1An` | func | 3142 | `(i32 i32) -> ()` |
| `xIJm` | func | 3113 | `() -> (i32 i32)` |
| `mN2h` | func | 2611 | `(i32 i32) -> ()` |
| `dLWk` | func | 3249 | `() -> (f64)` |
| `m7m0` | func | 1734 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `VIPN` | func | 2582 | `(i32) -> (i32)` |
| `ZD4r` | func | 2241 | `(i32 i32) -> (i32)` |
| `jOLN` | func | 1845 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `NCgM` | func | 3083 | `(i32 i32 i32) -> (i32 i32)` |
| `w94N` | func | 2572 | `(i32 i32) -> (i32)` |
| `Ropm` | func | 2408 | `(i32 i32) -> (i32)` |
| `N9y5` | func | 3052 | `(i32 i32) -> (i32)` |
| `PiLX` | func | 1291 | `(i32 i32 i32) -> (i32)` |
| `QqQU` | func | 573 | `(i32 i32 i32) -> (i32)` |
| `YEFB` | func | 1368 | `(i32 i32 i32) -> (i32)` |
| `Ejsz` | func | 2060 | `(i32 f64) -> (i32)` |
| `sesE` | func | 3092 | `(i32 i32) -> (i32 i32)` |
| `LTuf` | func | 2174 | `(i32) -> (i32)` |
| `bIwR` | func | 2625 | `() -> (i32)` |
| `ZtKP` | func | 3089 | `(i32 i32) -> (i32 i32)` |
| `zocV` | func | 2543 | `(i32) -> (i32)` |
| `oJju` | func | 3111 | `() -> (i32 i32)` |
| `UEny` | func | 3098 | `(i32) -> (i32 i32)` |
| `xIBX` | func | 3097 | `(i32) -> (i32 i32)` |
| `SQqp` | func | 1611 | `(i32 i32) -> (i32)` |
| `maqL` | func | 714 | `(i32) -> (i32)` |
| `zOT9` | func | 2121 | `(i32 i32) -> (i32)` |
| `nRQz` | func | 1511 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MkNM` | func | 2405 | `(i32 i32) -> (i32)` |
| `a6YP` | func | 3058 | `(i32 i32 i32 i32) -> (i32)` |
| `Elqd` | func | 2545 | `(i32) -> (i32)` |
| `FBhO` | func | 2571 | `(i32) -> (i32)` |
| `YMhI` | global | 2 | `` |
| `PWQ3` | func | 1773 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jgRT` | func | 1623 | `(i32 i32) -> ()` |
| `Aof1` | func | 2546 | `(i32) -> (i32)` |
| `hLS0` | func | 1413 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xYJo` | func | 1627 | `(i32 f64 f64 f64) -> (i32)` |
| `RrQc` | func | 2560 | `(i32) -> (i32)` |
| `xTUz` | func | 2481 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `memory` | memory | 0 | `` |
| `wOFz` | func | 2324 | `(i32 f64) -> (i32)` |
| `D0XQ` | func | 431 | `(i32 f64 i32) -> (i32)` |
| `bxCB` | func | 1243 | `(i32 i32 i32 i32) -> (i32)` |
| `Rl9v` | func | 2382 | `(i32 i32 i32 i32) -> ()` |
| `tt0M` | func | 1292 | `(i32 i32 i32) -> ()` |
| `bx9F` | func | 2542 | `(i32) -> (i32)` |
| `ijkp` | func | 3087 | `(i32 i32) -> (i32 i32)` |
| `toWR` | func | 2266 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XgmJ` | func | 3253 | `(i32) -> (i32)` |
| `hiCg` | func | 1932 | `(i32) -> ()` |
| `pwn3` | func | 1908 | `(i32 i32) -> ()` |
| `cboc` | func | 1533 | `(i32 i32) -> (i32)` |
| `hWqD` | func | 2354 | `(i32 i32) -> ()` |
| `uxOT` | func | 2581 | `(i32) -> (i32)` |
| `j5Ky` | func | 3203 | `(i32) -> ()` |
| `XABL` | func | 2561 | `(i32 i32) -> ()` |
| `CF03` | func | 1977 | `(i32) -> (i32)` |
| `vWkK` | func | 1314 | `(i32) -> (i32)` |
| `WNEc` | func | 2438 | `(i32 i32) -> (i32)` |
| `CDY6` | func | 3088 | `(i32 i32) -> (i32 i32)` |
| `RCuR` | func | 903 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `CsMU` | func | 2548 | `(i32) -> (i32)` |
| `PFFS` | func | 2095 | `(i32 i32) -> ()` |
| `Fbd4` | func | 3276 | `() -> (i32)` |
| `JkVO` | func | 2526 | `(i32 i32) -> ()` |
| `XMFK` | func | 1549 | `(i32 f64) -> (f64)` |
| `TNJ4` | func | 1193 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vw1c` | func | 1129 | `(i32 i32) -> ()` |
| `hpK2` | func | 2562 | `(i32) -> (i32)` |
| `aLLA` | func | 1664 | `(i32 i32 i32 i32) -> (i32)` |
| `E5RV` | func | 2877 | `(i32) -> (i32)` |
| `l060` | func | 1128 | `(i32 i32) -> (i32)` |
| `nG8i` | func | 1414 | `(i32 f64 f64) -> (i32)` |
| `RqVY` | func | 932 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VvJU` | func | 1581 | `(i32 i32 i32 i32) -> (i32)` |
| `wBi2` | func | 3100 | `(i32) -> (i32 i32)` |
| `ruPf` | func | 1242 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `JYUe` | func | 1694 | `(i32) -> ()` |
| `vfee` | func | 2556 | `(i32 i32) -> ()` |
| `mtm6` | func | 2540 | `(i32) -> (f64)` |
| `ym9R` | func | 712 | `(f64) -> (f64)` |
| `M2tI` | func | 923 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `ABZW` | func | 692 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xf2v` | func | 604 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Oejs` | func | 2580 | `(i32) -> (i32)` |
| `oEgz` | func | 1350 | `(i32) -> ()` |
| `dHV0` | func | 1560 | `(i32 i32 i32) -> (i32)` |
| `DfRe` | func | 1877 | `(i32 i32 i32 i32) -> (i32)` |
| `fG87` | func | 3196 | `(i32 i32 i32) -> ()` |
| `pkAN` | func | 1307 | `(i32) -> (i32)` |
| `eJ3J` | func | 2740 | `(i32 i32) -> ()` |
| `BUW0` | func | 3091 | `(i32 i32) -> (i32 i32)` |
| `vuzu` | func | 1791 | `(i32 i32) -> (i32)` |
| `u4MW` | func | 2077 | `(i32 f64 f64 f64) -> (i32)` |
| `HGU0` | global | 1 | `` |
| `W8Cr` | func | 2527 | `(i32) -> (i32)` |
| `HIvT` | func | 2210 | `(i32 i32) -> (i32)` |
| `Ws0j` | func | 2847 | `(i32) -> (i32)` |
| `KXfo` | func | 2033 | `(i32 i32) -> ()` |
| `sbsv` | func | 3090 | `(i32 i32) -> (i32 i32)` |
| `xKYl` | func | 2541 | `(i32) -> (i32)` |
| `Mjwh` | func | 3254 | `(i32) -> ()` |
| `bp6X` | func | 774 | `(i32 i32 i32) -> (i32)` |
| `Rmdl` | func | 3133 | `(i32 i32 i32 i32) -> ()` |
| `wo0B` | func | 3204 | `() -> ()` |
| `vXUu` | func | 1352 | `(i32 i32) -> (i32)` |
| `dmpE` | func | 3277 | `() -> (i32)` |
| `mhH6` | func | 1778 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vJPb` | func | 3141 | `(i32 i32 i32) -> ()` |
| `hSqW` | func | 1474 | `(i32) -> (i32)` |
| `iu3P` | func | 1546 | `(i32 i32) -> (i32)` |
| `Kg2u` | func | 1860 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `AaMk` | func | 1248 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `MyoB` | func | 1420 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `OaCk` | func | 2624 | `(i32) -> ()` |
| `rPSk` | func | 2910 | `(i32) -> (i32)` |
| `JGFy` | func | 637 | `(i32 i32) -> (i32)` |
| `YuIM` | func | 3112 | `() -> (i32 i32)` |
| `Zu6U` | func | 2497 | `(i32) -> (i32)` |
| `Wu9b` | func | 2407 | `(i32 i32) -> (i32)` |
| `TIaT` | func | 1440 | `(i32 i32) -> (i32)` |
| `KDHm` | func | 2728 | `(i32 i32) -> ()` |
| `Yx4o` | func | 681 | `(i32 i32) -> (i32)` |
| `udeZ` | func | 2549 | `(i32) -> (i32)` |
| `hzdW` | func | 724 | `(i32 i32) -> (i32)` |
| `yCzm` | func | 1492 | `(i32 i32 i32 i32) -> ()` |
| `XzEt` | func | 3082 | `(i32 i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 751 · max 751
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2041352, `i32` = i32.const 2041988

## Functions

- 3,001 bodies · 4,199,996 code bytes · avg 1.4 KB
- instruction scan: 3,001 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 102 |
| <= 128 bytes | 260 |
| <= 256 bytes | 385 |
| <= 512 bytes | 715 |
| <= 1024 bytes | 597 |
| <= 2048 bytes | 426 |
| <= 4096 bytes | 189 |
| <= 8192 bytes | 97 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 33 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,568 | 88,861 | local.get×26185, i32.const×9896, i32.load×5647, local.set×4874, local.tee×4580 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 110,592 | 53,600 | local.get×14997, i32.const×6406, i32.add×3145, local.set×3043, i32.load×2963 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 57,079 | 25,967 | local.get×7604, i32.const×3375, local.set×1420, i32.add×1326, i32.load×1296 |
| 3 | `(i32 i32) -> ()` | 105 | 36,497 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,740 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32) -> ()` | 15 | 18,989 | 9,046 | local.get×2251, i32.load×1169, local.tee×948, i32.const×885, end×644 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,783 | 8,539 | local.get×2421, i32.const×1119, i32.load×508, i32.add×391, local.tee×390 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 20 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,863 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 38 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 207 | `(i32 i32) -> ()` | 10 | 32,795 | 15,826 | local.get×5599, i32.load×1534, i32.const×1199, end×998, i32.add×898 |
| 230 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 744 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1633 | `(i32 i32) -> (i32)` | 180 | 54,699 | 19,834 | local.get×6575, i32.const×2602, i64.store×1912, i64.const×1067, i64.load×1060 |
| 2058 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2682 | `(i32 i32) -> ()` | 401 | 143,258 | 64,493 | local.get×18498, i32.const×8066, local.set×3848, i32.load×3148, end×2806 |
| 2952 | `(i32 i32 i32 i32) -> ()` | 135 | 27,279 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 2971 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 561,177 |
| `i32.const` | 235,628 |
| `local.tee` | 102,215 |
| `local.set` | 99,171 |
| `i32.load` | 97,727 |
| `i32.add` | 90,343 |
| `end` | 82,979 |
| `br_if` | 67,700 |
| `i32.store` | 48,521 |
| `block` | 39,031 |
| `i64.store` | 33,517 |
| `i64.const` | 33,380 |
| `if` | 31,800 |
| `call` | 30,747 |
| `i32.sub` | 25,241 |
| `i64.load` | 24,864 |
| `br` | 24,589 |
| `i32.eqz` | 20,548 |
| `i32.and` | 17,458 |
| `i32.shl` | 16,973 |
| `select` | 16,846 |
| `i32.ne` | 16,682 |
| `i32.load8_u` | 16,310 |
| `i32.eq` | 14,886 |
| `i32.store8` | 13,279 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,001/3,001 (degraded: 0)
