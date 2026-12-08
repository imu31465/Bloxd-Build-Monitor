# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `i61msn.7a9e44af` · analyzed 2026-12-09T00:41:59+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.8fae8833c02b1f92edc3.wasm
> 6,213,972 bytes (5.9 MB) · sha256 `770485a895076e15…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,198,190 → 6,213,972 bytes (+15,782)
- defined functions 3,122 → 3,134
- code bytes 4,350,363 → 4,365,769
- data bytes 1,787,205 → 1,787,348
- name-section module id `374bb0cd0dd6d8ab.11457` → `69da214e600528a7.11474`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `render-gpu (gl): AMD on Apple's OpenGL driver: terrain draws`
- removed embedded strings: `HovercraftYellow KartWhite KartRed KartPurple KartPink KartO`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,134 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,365,769 (4.2 MB) |
| Total local variables | 33,479 |
| Instructions (scanable bodies) | 2,043,177 |
| Data segments / bytes | 5,402 / 1,787,348 |
| Element segments / entries | 1 / 775 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `69da214e600528a7.11474` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,632 | 190 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,198 | 3134 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,557 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,371,530 | 3134 |
| 11 | data | 1,830,932 | 5402 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `JKXV.PLIn` | memory | `[128..14648]` |
| 0 | `JKXV.iS6x` | func | `(i32) -> (f64)` |
| 1 | `JKXV.iZgU` | func | `() -> (i32)` |
| 2 | `JKXV.DPgF` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `JKXV.oFPp` | func | `(i32) -> ()` |
| 4 | `JKXV.ADyP` | func | `(i32 i32) -> (i32)` |
| 5 | `JKXV.bFU5` | func | `(i32) -> (i32)` |
| 6 | `JKXV.TPxl` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `JKXV.Quez` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `JKXV.GYtp` | func | `(i32) -> (i32)` |
| 9 | `JKXV.DFGO` | func | `(i32 i32) -> ()` |
| 10 | `JKXV.eKbs` | func | `(i32 i32) -> ()` |
| 11 | `JKXV.ZEx0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `JKXV.NDTY` | func | `(i32 i32) -> (i32)` |
| 13 | `JKXV.uENs` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `JKXV.tpp3` | func | `(i32) -> (i32)` |
| 15 | `JKXV.aD3U` | func | `(i32 i32) -> (i32)` |
| 16 | `JKXV.vRt0` | func | `(i32 i32) -> (i32)` |
| 17 | `JKXV.iQQe` | func | `(i32 i32) -> ()` |
| 18 | `JKXV.A8Gc` | func | `(i32) -> (i32)` |
| 19 | `JKXV.EfVi` | func | `(i32) -> (i32)` |
| 20 | `JKXV.t68B` | func | `(i32) -> (i32)` |
| 21 | `JKXV.hDdI` | func | `(i32) -> ()` |
| 22 | `JKXV.ZUUP` | func | `(i32 i32) -> ()` |
| 23 | `JKXV.el9M` | func | `(i32 i32) -> ()` |
| 24 | `JKXV.nZY4` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `JKXV.Z35J` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `JKXV.DLa7` | func | `(i32 i32) -> (i32)` |
| 27 | `JKXV.bRMz` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `JKXV.m7wR` | func | `(i32) -> (i32)` |
| 29 | `JKXV.zUUc` | func | `(i32 i32) -> ()` |
| 30 | `JKXV.YcHw` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `JKXV.RnRh` | func | `(i32) -> (i32)` |
| 32 | `JKXV.I7Cr` | func | `(i32) -> (i32)` |
| 33 | `JKXV.wxLR` | func | `(i32) -> (i32)` |
| 34 | `JKXV.oIcx` | func | `(i32 i32) -> (i32)` |
| 35 | `JKXV.koBo` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `JKXV.avTm` | func | `(i32) -> (i32)` |
| 37 | `JKXV.ifAc` | func | `(i32 i32) -> ()` |
| 38 | `JKXV.kLm4` | func | `(i32 i32) -> (i32)` |
| 39 | `JKXV.dzk1` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `JKXV.Zlmx` | func | `(i32) -> (i32)` |
| 41 | `JKXV.cI1q` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `JKXV.b4B2` | func | `(i32) -> (i32)` |
| 43 | `JKXV.N0dv` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `JKXV.sJmf` | func | `() -> (f64)` |
| 45 | `JKXV.BDNp` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `JKXV.AHFu` | func | `(i32) -> ()` |
| 47 | `JKXV.Kl38` | func | `(i32 i32 i32) -> ()` |
| 48 | `JKXV.bTii` | func | `(i32 i32 i32) -> ()` |
| 49 | `JKXV.Hu3R` | func | `(i32 i32 i32) -> ()` |
| 50 | `JKXV.ydHr` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `JKXV.Gsjt` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `JKXV.wXm1` | func | `(i32 i32) -> ()` |
| 53 | `JKXV.nQCo` | func | `(i32 i32) -> ()` |
| 54 | `JKXV.D6jt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `JKXV.PZo3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `JKXV.EDM2` | func | `(i32 f32 f32) -> ()` |
| 57 | `JKXV.M4Mg` | func | `(i32 f32 f32) -> ()` |
| 58 | `JKXV.zTsM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `JKXV.hLMT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `JKXV.M7Z7` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `JKXV.YOi2` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `JKXV.Ldv9` | func | `(i32 i32 i32) -> ()` |
| 63 | `JKXV.jyX9` | func | `(i32 i32 i32) -> ()` |
| 64 | `JKXV.X1tI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `JKXV.kFlx` | func | `(i32 i32 i32) -> ()` |
| 66 | `JKXV.wqdL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `JKXV.l46V` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `JKXV.c9bP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `JKXV.a74I` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `JKXV.BtWO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `JKXV.r07N` | func | `(i32) -> (i32)` |
| 72 | `JKXV.wo9H` | func | `(i32) -> ()` |
| 73 | `JKXV.sXVf` | func | `(i32) -> ()` |
| 74 | `JKXV.pNoE` | func | `(i32) -> ()` |
| 75 | `JKXV.LGRF` | func | `(i32) -> (i32)` |
| 76 | `JKXV.gYCi` | func | `(i32 i32) -> (i32)` |
| 77 | `JKXV.Z1oa` | func | `(i32 i32 i32) -> (i32)` |
| 78 | `JKXV.aLRz` | func | `(i32 i32 i32) -> ()` |
| 79 | `JKXV.smne` | func | `(i32 i32 i32 i32) -> (i32)` |
| 80 | `JKXV.Ou9h` | func | `() -> (f64)` |
| 81 | `JKXV.w2RB` | func | `() -> (f64)` |
| 82 | `JKXV.GNll` | func | `(i32 i32) -> ()` |
| 83 | `JKXV.UbaR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 84 | `JKXV.FoT7` | func | `(i32 i32 i32) -> (i32)` |
| 85 | `JKXV.K67S` | func | `(i32 i32 i32) -> ()` |
| 86 | `JKXV.uGs3` | func | `(i32 i32 i32) -> ()` |
| 87 | `JKXV.Vk1S` | func | `(i32 i32) -> ()` |
| 88 | `JKXV.qrU1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `JKXV.yRQb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `JKXV.AjHL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `JKXV.NMu2` | func | `(i32 i32) -> ()` |
| 92 | `JKXV.fwaD` | func | `(i32 i32) -> ()` |
| 93 | `JKXV.f9Fz` | func | `(i32) -> (i32)` |
| 94 | `JKXV.i5om` | func | `(i32 i32 i32) -> ()` |
| 95 | `JKXV.wS7e` | func | `(i32 i32 i32) -> ()` |
| 96 | `JKXV.EBtF` | func | `(i32) -> (i32)` |
| 97 | `JKXV.Jb9v` | func | `(i32) -> (i32)` |
| 98 | `JKXV.Uw3B` | func | `(i32 i32) -> ()` |
| 99 | `JKXV.L4Q4` | func | `(i32 i32) -> ()` |
| 100 | `JKXV.QzpH` | func | `(i32 i32) -> ()` |
| 101 | `JKXV.JDyC` | func | `(i32 i32) -> ()` |
| 102 | `JKXV.lsOL` | func | `(i32 i32 i32) -> ()` |
| 103 | `JKXV.bk80` | func | `(i32 i32 i32) -> ()` |
| 104 | `JKXV.PtnO` | func | `(i32 i32 f32) -> ()` |
| 105 | `JKXV.LkmJ` | func | `(i32 i32 f32) -> ()` |
| 106 | `JKXV.Mr7M` | func | `(i32 i32 i32) -> ()` |
| 107 | `JKXV.X0d0` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `JKXV.KJYr` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `JKXV.mjR1` | func | `(i32 i32) -> ()` |
| 110 | `JKXV.VpSD` | func | `(i32 i32) -> ()` |
| 111 | `JKXV.S9CJ` | func | `(i32 i32) -> ()` |
| 112 | `JKXV.eA8s` | func | `(i32 i32) -> ()` |
| 113 | `JKXV.lQvP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 114 | `JKXV.IglA` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `JKXV.fpnI` | func | `(i32 i32 i32) -> ()` |
| 116 | `JKXV.jUla` | func | `(i32 i32 i32) -> ()` |
| 117 | `JKXV.e3Pz` | func | `(i32 i32 i32 i32) -> ()` |
| 118 | `JKXV.zVC9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 119 | `JKXV.zfx8` | func | `(i32 i32) -> ()` |
| 120 | `JKXV.hmMb` | func | `(i32 i32) -> ()` |
| 121 | `JKXV.taT3` | func | `(i32 i32) -> (i32)` |
| 122 | `JKXV.hP6d` | func | `(i32 i32) -> (i32)` |
| 123 | `JKXV.l6kZ` | func | `(i32 i32) -> ()` |
| 124 | `JKXV.INhh` | func | `(i32 i32) -> ()` |
| 125 | `JKXV.StM8` | func | `(i32) -> (i32)` |
| 126 | `JKXV.LE1I` | func | `(i32 i32) -> ()` |
| 127 | `JKXV.Oz7M` | func | `(i32 i32) -> ()` |
| 128 | `JKXV.MXzq` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `JKXV.J4h9` | func | `(i32 i32 i32) -> ()` |
| 130 | `JKXV.ckFe` | func | `(i32 i32 i32) -> ()` |
| 131 | `JKXV.rydA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 132 | `JKXV.fuZE` | func | `(i32 i32) -> ()` |
| 133 | `JKXV.LXXP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 134 | `JKXV.soAP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `JKXV.hniu` | func | `(i32 i32 i32) -> ()` |
| 136 | `JKXV.QDN0` | func | `(i32 i32 i32) -> ()` |
| 137 | `JKXV.wZOS` | func | `(i32) -> ()` |
| 138 | `JKXV.Mpxx` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `JKXV.jXyb` | func | `(i32 i32 i32) -> ()` |
| 140 | `JKXV.Mx64` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `JKXV.PxUG` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `JKXV.tLFf` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `JKXV.sMIb` | func | `(i32 i32) -> ()` |
| 144 | `JKXV.gMvr` | func | `(i32) -> (i32)` |
| 145 | `JKXV.dTLe` | func | `(i32 i32) -> ()` |
| 146 | `JKXV.yofi` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `JKXV.sF2T` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `JKXV.LpUz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `JKXV.cuVc` | func | `(i32 i32) -> ()` |
| 150 | `JKXV.ndmr` | func | `(i32 i32) -> ()` |
| 151 | `JKXV.uyKK` | func | `(i32 i32) -> ()` |
| 152 | `JKXV.FrEj` | func | `(i32 i32) -> ()` |
| 153 | `JKXV.WqP7` | func | `(i32) -> (i32)` |
| 154 | `JKXV.smk7` | func | `(i32) -> (i32)` |
| 155 | `JKXV.OonM` | func | `(i32) -> (i32)` |
| 156 | `JKXV.bL5V` | func | `(i32) -> (i32)` |
| 157 | `JKXV.td9z` | func | `(i32) -> (i32)` |
| 158 | `JKXV.lxAc` | func | `(i32) -> (i32)` |
| 159 | `JKXV.dldT` | func | `() -> (i32)` |
| 160 | `JKXV.JWMf` | func | `() -> (i32)` |
| 161 | `JKXV.I3Yg` | func | `() -> (i32)` |
| 162 | `JKXV.RH5f` | func | `() -> (i32)` |
| 163 | `JKXV.J3O5` | func | `(i32 i32) -> (i32)` |
| 164 | `JKXV.wap1` | func | `(i32) -> ()` |
| 165 | `JKXV.EILT` | func | `(i32 i32) -> (i32)` |
| 166 | `JKXV.CDay` | func | `(i32) -> (i32)` |
| 167 | `JKXV.zn4n` | func | `(i32) -> (i32)` |
| 168 | `JKXV.fES8` | func | `(i32 i32) -> ()` |
| 169 | `JKXV.CPzz` | func | `(i32) -> (i32)` |
| 170 | `JKXV.iSi3` | func | `(i32 i32) -> ()` |
| 171 | `JKXV.WmZx` | func | `(i32) -> (i32)` |
| 172 | `JKXV.J4hg` | func | `(i32) -> (i32)` |
| 173 | `JKXV.YTBr` | func | `(i32) -> ()` |
| 174 | `JKXV.euY5` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `JKXV.IiLx` | func | `(i32) -> (i32)` |
| 176 | `JKXV.TG6K` | func | `(i32) -> (i32)` |
| 177 | `JKXV.JLcm` | func | `(i32 i32) -> (i32)` |
| 178 | `JKXV.XHgD` | func | `(i32) -> ()` |
| 179 | `JKXV.kepc` | func | `(i32) -> (i32)` |
| 180 | `JKXV.crV8` | func | `(i32 i32) -> (i32)` |
| 181 | `JKXV.cS4u` | func | `() -> (i32)` |
| 182 | `JKXV.HILw` | func | `(i32 i32) -> (i32)` |
| 183 | `JKXV.wv85` | func | `(i32 i32) -> ()` |
| 184 | `JKXV.e9tt` | func | `(i32 i32) -> ()` |
| 185 | `JKXV.fGhb` | func | `(i32) -> ()` |
| 186 | `JKXV.TtvK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `JKXV.Xo7F` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `JKXV.liGm` | func | `(i32 i32) -> ()` |
| 189 | `JKXV.LEpc` | func | `(i32 i32) -> ()` |
| 190 | `JKXV.RwqD` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `JKXV.lNuf` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `JKXV.xiYC` | func | `(i32 f32) -> ()` |
| 193 | `JKXV.zgbw` | func | `(i32 f32) -> ()` |
| 194 | `JKXV.Jv5J` | func | `(i32 i32) -> ()` |
| 195 | `JKXV.MLrv` | func | `(i32 i32) -> ()` |
| 196 | `JKXV.wrMo` | func | `(i32) -> (i32)` |
| 197 | `JKXV.ZVLr` | func | `(i32) -> (i32)` |
| 198 | `JKXV.Cj1S` | func | `(i32) -> (i32)` |
| 199 | `JKXV.xQVQ` | func | `(i32) -> (i32)` |
| 200 | `JKXV.RlDv` | func | `(i32 i32 i32) -> ()` |
| 201 | `JKXV.DbXX` | func | `(i32 i32 i32) -> ()` |
| 202 | `JKXV.KHIe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `JKXV.kddF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `JKXV.d4O1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `JKXV.F5Ql` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `JKXV.cfiW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `JKXV.X6s1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `JKXV.a6GB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `JKXV.T3kA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `JKXV.qGn8` | func | `(i32) -> (i32)` |
| 211 | `JKXV.FQmu` | func | `(i32) -> (i32)` |
| 212 | `JKXV.Cth2` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `JKXV.IB5m` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `JKXV.wugD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `JKXV.RpTt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `JKXV.Yj4c` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `JKXV.rugH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `JKXV.qKYh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `JKXV.jlkG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `JKXV.ELJF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `JKXV.uoYV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `JKXV.b3Xn` | func | `(i32 i32 i32) -> ()` |
| 223 | `JKXV.PsSW` | func | `(i32 i32 i32) -> ()` |
| 224 | `JKXV.gl2M` | func | `(i32 i32) -> ()` |
| 225 | `JKXV.YCPB` | func | `(i32 i32) -> ()` |
| 226 | `JKXV.rvBc` | func | `(i32 i32) -> ()` |
| 227 | `JKXV.e6Pe` | func | `(i32 i32) -> ()` |
| 228 | `JKXV.GIZ3` | func | `(i32 i32) -> ()` |
| 229 | `JKXV.XG3D` | func | `(i32 i32) -> ()` |
| 230 | `JKXV.lJCd` | func | `(i32 f32 f32) -> ()` |
| 231 | `JKXV.o0uj` | func | `(i32 f32 f32) -> ()` |
| 232 | `JKXV.F8aj` | func | `(i32 i32) -> ()` |
| 233 | `JKXV.kpp3` | func | `(i32 i32) -> ()` |
| 234 | `JKXV.xLfI` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `JKXV.NdYj` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `JKXV.BuT7` | func | `(i32 i32 i32) -> ()` |
| 237 | `JKXV.gk9l` | func | `(i32) -> (i32)` |
| 238 | `JKXV.YGIS` | func | `(i32) -> (i32)` |
| 239 | `JKXV.udL4` | func | `(i32 i32) -> ()` |
| 240 | `JKXV.bPuk` | func | `(i32 i32) -> ()` |
| 241 | `JKXV.BUjt` | func | `(i32 i32 i32) -> ()` |
| 242 | `JKXV.t8eW` | func | `(i32 i32 i32) -> ()` |
| 243 | `JKXV.EYm8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `JKXV.I2P5` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `JKXV.K8Z4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `JKXV.rCoW` | func | `(i32 i32 i32) -> ()` |
| 247 | `JKXV.ycVr` | func | `(i32 i32 i32) -> ()` |
| 248 | `JKXV.waHW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `JKXV.aBFj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `JKXV.nHjo` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `JKXV.KfYz` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `JKXV.rEtU` | func | `(i32) -> (i32)` |
| 253 | `JKXV.nCnK` | func | `(i32) -> (i32)` |
| 254 | `JKXV.lsFT` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `JKXV.plAJ` | func | `(i32 i32) -> ()` |
| 256 | `JKXV.JHrW` | func | `(i32 i32) -> ()` |
| 257 | `JKXV.hro9` | func | `(i32 i32) -> (i32)` |
| 258 | `JKXV.db7b` | func | `(i32 i32) -> (i32)` |
| 259 | `JKXV.gneC` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `JKXV.b4vP` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `JKXV.GpMa` | func | `(i32 i32) -> ()` |
| 262 | `JKXV.dnCJ` | func | `(i32 i32) -> ()` |
| 263 | `JKXV.yjpE` | func | `(i32) -> (i32)` |
| 264 | `JKXV.alfA` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `JKXV.xSv0` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `JKXV.OVjq` | func | `(i32) -> ()` |
| 267 | `JKXV.VaIl` | func | `(i32 i32) -> ()` |
| 268 | `JKXV.CBtA` | func | `(i32 i32) -> ()` |
| 269 | `JKXV.nHJO` | func | `(i32 i32) -> ()` |
| 270 | `JKXV.qOAz` | func | `(i32 i32) -> ()` |
| 271 | `JKXV.wlI6` | func | `(i32 i32) -> ()` |
| 272 | `JKXV.Qa1i` | func | `(i32 i32) -> ()` |
| 273 | `JKXV.TjMm` | func | `(i32 i32) -> ()` |
| 274 | `JKXV.KfCq` | func | `(i32 i32) -> ()` |
| 275 | `JKXV.sYUy` | func | `(i32) -> (i32)` |
| 276 | `JKXV.yr3c` | func | `(i32) -> (i32)` |
| 277 | `JKXV.ZsOe` | func | `(i32) -> (i32)` |
| 278 | `JKXV.MZDT` | func | `(i32) -> (i32)` |
| 279 | `JKXV.GAmR` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `JKXV.f8jP` | func | `(i32) -> ()` |
| 281 | `JKXV.egLe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `JKXV.knYp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `JKXV.UeSC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `JKXV.sgXM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `JKXV.Gfis` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `JKXV.lZKg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `JKXV.ArgQ` | func | `(i32) -> (i32)` |
| 288 | `JKXV.MsHF` | func | `(i32) -> (i32)` |
| 289 | `JKXV.rkP6` | func | `(i32 i32) -> ()` |
| 290 | `JKXV.JI2n` | func | `(i32) -> ()` |
| 291 | `JKXV.mO2K` | func | `(i32 i32) -> ()` |
| 292 | `JKXV.ZfpF` | func | `(i32) -> (i32)` |
| 293 | `JKXV.bPfF` | func | `(i32 i32) -> (i32)` |
| 294 | `JKXV.dLKQ` | func | `(i32 i32) -> (i32)` |
| 295 | `JKXV.juuY` | func | `(i32 i32) -> (i32)` |
| 296 | `JKXV.opWh` | func | `(f64) -> (i32)` |
| 297 | `JKXV.UNOV` | func | `(i32 i32) -> (i32)` |
| 298 | `JKXV.agez` | func | `(i32 i32) -> (i32)` |
| 299 | `JKXV.dHY2` | func | `(i32 i32) -> (i32)` |
| 300 | `JKXV.PWlK` | func | `(i32 i32) -> (i32)` |
| 301 | `JKXV.kCo4` | func | `(i32 i32) -> (i32)` |
| 302 | `JKXV.mkil` | func | `(i32 i32) -> (i32)` |
| 303 | `JKXV.FVXp` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `hpv8` | func | 708 | `(i32 i32) -> (i32)` |
| `FA6q` | func | 719 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fosG` | func | 1858 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dfcy` | func | 3239 | `(i32) -> (i32 i32)` |
| `Y17K` | func | 1405 | `(i32 i32) -> (i32)` |
| `qkUH` | func | 750 | `(i32 i32) -> (i32)` |
| `kFmt` | func | 3191 | `(i32 i32 i32 i32) -> (i32)` |
| `I3dF` | func | 2685 | `(i32) -> (i32)` |
| `k3e9` | func | 935 | `(i32 i32) -> (i32)` |
| `ofvX` | func | 1691 | `(i32 i32) -> ()` |
| `qpIX` | func | 2657 | `(i32) -> (i32)` |
| `c9Uc` | func | 3342 | `(i32 i32 i32) -> ()` |
| `oqR3` | func | 2190 | `(i32 i32) -> ()` |
| `jsje` | func | 1584 | `(i32 i32 i32 i32) -> (i32)` |
| `AWBX` | func | 740 | `(i32) -> (i32)` |
| `UgvC` | func | 1927 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `iXjv` | func | 3219 | `(i32 i32 i32) -> (i32 i32)` |
| `AE68` | func | 2458 | `(i32 i32) -> ()` |
| `o7ZM` | func | 1341 | `(i32 i32 i32) -> ()` |
| `LeGm` | func | 3402 | `(i32) -> ()` |
| `ud8B` | func | 2694 | `(i32) -> (i32)` |
| `a4hO` | func | 2675 | `(i32) -> (i32)` |
| `ZO9D` | func | 1237 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ji67` | func | 1536 | `() -> (i32)` |
| `RnnA` | func | 2169 | `(i32 f64 f64 f64) -> (i32)` |
| `NAmN` | func | 3241 | `(i32) -> (i32 i32)` |
| `ZM9o` | func | 2783 | `() -> (i32)` |
| `n4uX` | func | 1340 | `(i32 i32 i32) -> (i32)` |
| `AOyi` | func | 2274 | `(i32) -> (i32)` |
| `RYCe` | func | 934 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `K6qL` | global | 1 | `` |
| `jdll` | func | 665 | `(i32 i32) -> (i32)` |
| `VKQK` | func | 1767 | `(i32) -> ()` |
| `QIX9` | func | 1678 | `(i32 i32) -> (i32)` |
| `MJif` | func | 2663 | `(i32) -> (i32)` |
| `MKux` | func | 2511 | `(i32 i32) -> (i32)` |
| `ILmm` | func | 2010 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `kizD` | func | 2729 | `(i32 i32) -> ()` |
| `pYFN` | func | 3225 | `(i32 i32) -> (i32 i32)` |
| `pCe4` | func | 3240 | `(i32) -> (i32 i32)` |
| `qCcf` | func | 3012 | `(i32) -> ()` |
| `b7Tj` | func | 2744 | `() -> (i32)` |
| `L53F` | func | 3230 | `(i32 i32) -> (i32 i32)` |
| `tNC2` | func | 2655 | `(i32) -> (i32)` |
| `vnpA` | func | 1401 | `(i32) -> ()` |
| `OSIP` | func | 2217 | `(i32 i32) -> (i32)` |
| `KxfB` | func | 778 | `(i32 i32 i32 i32) -> (i32)` |
| `Nybi` | func | 2152 | `(i32 f64) -> (i32)` |
| `pwbg` | func | 2313 | `(i32 i32) -> (i32)` |
| `kR2p` | func | 3396 | `() -> (f64)` |
| `H3N8` | global | 2 | `` |
| `jI9W` | func | 1590 | `(i32 i32) -> (i32)` |
| `YOk5` | func | 2514 | `(i32 i32) -> (i32)` |
| `J37a` | func | 1531 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `xGBl` | func | 2687 | `(i32 i32) -> (i32)` |
| `lxni` | func | 1695 | `(i32 f64 f64 f64) -> (i32)` |
| `a6Yz` | func | 3287 | `(i32 i32) -> ()` |
| `rvDT` | func | 3350 | `() -> ()` |
| `ygAo` | func | 455 | `(i32 f64 i32) -> (i32)` |
| `Z2VX` | func | 2662 | `(i32) -> (i32)` |
| `eK7K` | func | 3278 | `(i32 i32 i32 i32) -> ()` |
| `kDvh` | func | 2127 | `(i32 i32) -> ()` |
| `nqcs` | func | 2863 | `(i32 i32) -> ()` |
| `K79b` | func | 2659 | `(i32) -> (i32)` |
| `JCTr` | func | 631 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FOfD` | func | 1500 | `(i32 i32) -> (i32)` |
| `fg9h` | func | 804 | `(i32 i32 i32) -> (i32)` |
| `oDrB` | func | 1480 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `sA0f` | func | 3228 | `(i32 i32) -> (i32 i32)` |
| `JjOT` | func | 1358 | `(i32) -> (i32)` |
| `W9to` | func | 3164 | `() -> ()` |
| `Pv0C` | func | 2589 | `(i32) -> (i32)` |
| `zUWX` | func | 738 | `(f64) -> (f64)` |
| `Jn1o` | func | 954 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `vnos` | func | 3401 | `(i32) -> (i32)` |
| `lCXi` | func | 2505 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `tgqw` | func | 2069 | `(i32) -> (i32)` |
| `A1AT` | func | 2002 | `(i32 i32) -> (i32)` |
| `pZcs` | func | 3224 | `(i32 i32) -> (i32 i32)` |
| `KWpe` | func | 1287 | `(i32 i32 i32 i32) -> (i32)` |
| `z6ND` | func | 3229 | `(i32 i32) -> (i32 i32)` |
| `K38L` | func | 2427 | `(i32 i32) -> ()` |
| `Yoy2` | func | 1871 | `(i32 i32) -> (i32)` |
| `pN2r` | func | 2609 | `(i32) -> (i32)` |
| `kRvm` | func | 1292 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `YKbG` | func | 3253 | `() -> (i32 i32)` |
| `yK2p` | func | 2343 | `(i32 i32) -> (i32)` |
| `fugx` | func | 1936 | `() -> (i32)` |
| `RJvn` | func | 966 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `w0Ge` | func | 1959 | `(i32 i32 i32 i32) -> (i32)` |
| `mH0q` | func | 3286 | `(i32 i32 i32) -> ()` |
| `Z4Cf` | func | 2560 | `(i32 i32 i32 i32) -> (i32)` |
| `id31` | func | 2465 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `uLHw` | func | 2486 | `(i32 i32 i32 i32) -> ()` |
| `E6q4` | func | 3358 | `(i32) -> ()` |
| `RqmS` | func | 2656 | `(i32) -> (i32)` |
| `Wdes` | func | 2674 | `(i32) -> (i32)` |
| `PqkD` | func | 2676 | `(i32 i32) -> ()` |
| `mdMK` | func | 895 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vNf7` | func | 2671 | `(i32) -> ()` |
| `BQZw` | func | 3227 | `(i32 i32) -> (i32 i32)` |
| `Id5u` | func | 1563 | `(i32 i32 i32 i32) -> ()` |
| `da7X` | func | 2670 | `(i32 i32) -> ()` |
| `c84T` | func | 2089 | `(i32 i32 i32 i32) -> ()` |
| `gXJd` | func | 2654 | `(i32) -> (f64)` |
| `NCnx` | func | 1615 | `(i32 i32) -> (i32)` |
| `NhKM` | func | 1942 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `W0P2` | func | 2020 | `(i32) -> ()` |
| `DCME` | func | 3198 | `(i32 i32) -> ()` |
| `Wb9X` | func | 2088 | `(i32) -> (i32)` |
| `KEsc` | func | 2686 | `(i32 i32) -> (i32)` |
| `STpJ` | func | 2513 | `(i32 i32) -> (i32)` |
| `XvcJ` | func | 3427 | `() -> (i32)` |
| `CPxd` | func | 3034 | `(i32) -> (i32)` |
| `snT0` | func | 2549 | `(i32 i32) -> (i32)` |
| `f6ar` | func | 2368 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JeK0` | func | 3314 | `() -> (i32)` |
| `HDN2` | func | 2641 | `(i32) -> (i32)` |
| `eS2Y` | func | 3255 | `() -> (i32 i32)` |
| `jibP` | func | 1540 | `(i32) -> (i32)` |
| `ytxU` | func | 2782 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `IbeV` | func | 2969 | `(i32) -> (i32)` |
| `jfFD` | func | 605 | `(i32 i32 i32) -> (i32)` |
| `K4eV` | func | 1419 | `(i32 i32 i32) -> (i32)` |
| `OplW` | func | 2677 | `(i32) -> (i32)` |
| `xNY3` | func | 1853 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hVaX` | func | 2512 | `(i32 i32) -> (i32)` |
| `xPG5` | func | 3226 | `(i32 i32) -> (i32 i32)` |
| `pIaL` | func | 2852 | `(i32 i32) -> ()` |
| `vqAr` | func | 3241 | `(i32) -> (i32 i32)` |
| `uiqI` | func | 2658 | `(i32) -> (i32)` |
| `gsMp` | func | 3254 | `() -> (i32 i32)` |
| `hLDH` | func | 2660 | `(i32) -> (i32)` |
| `bKxq` | func | 1603 | `(i32 i32) -> (i32)` |
| `ESaI` | func | 1649 | `(i32 i32 i32 i32) -> (i32)` |
| `C5VS` | func | 1616 | `(i32 i32) -> (i32)` |
| `upsv` | func | 1472 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KALM` | func | 1173 | `(i32 i32) -> (i32)` |
| `jBJD` | func | 3238 | `(i32) -> (i32 i32)` |
| `sHln` | func | 3242 | `(i32) -> (i32 i32)` |
| `ONrC` | func | 2743 | `(i32) -> ()` |
| `G3Xu` | func | 1991 | `(i32 i32) -> ()` |
| `lHXL` | func | 2977 | `(i32) -> (i32)` |
| `gSdW` | func | 2761 | `(i32) -> ()` |
| `OZJk` | func | 3349 | `(i32) -> ()` |
| `TiXX` | func | 2989 | `(i32) -> (i32)` |
| `iQ4e` | func | 1983 | `(i32 i32 f64 f64 f64) -> ()` |
| `GoZX` | func | 1628 | `(i32 i32 i32) -> (i32)` |
| `Wvym` | func | 1811 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `zdXy` | func | 1579 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wKU4` | func | 1174 | `(i32 i32) -> ()` |
| `XLW7` | func | 1473 | `(i32 f64 f64) -> (i32)` |
| `c7eT` | func | 2640 | `(i32 i32) -> ()` |
| `k0N6` | func | 2661 | `(i32) -> (i32)` |
| `szpJ` | func | 2300 | `(i32 f64) -> (i32)` |
| `o1Dv` | func | 3185 | `(i32 i32) -> (i32)` |
| `xZwN` | func | 1366 | `(i32) -> (i32)` |
| `L9x4` | func | 1318 | `(i32 i32) -> (i32)` |
| `bUoo` | func | 2696 | `(i32) -> (i32)` |
| `eNW7` | func | 3218 | `(i32 i32 i32) -> (i32 i32)` |
| `ySO1` | func | 1380 | `(i32 i32) -> (i32)` |
| `fkdz` | func | 2428 | `(i32 f64) -> (i32)` |
| `yFzT` | func | 1286 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `espX` | func | 1736 | `(i32 i32 i32 i32) -> (i32)` |
| `VtCP` | func | 3001 | `(i32) -> (i32)` |
| `MerM` | func | 3426 | `() -> (i32)` |
| `NIff` | func | 1618 | `(i32 f64) -> (f64)` |
| `Y5gN` | func | 2695 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 776 · max 776
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3020680, `i32` = i32.const 3021332

## Functions

- 3,134 bodies · 4,365,769 code bytes · avg 1.4 KB
- instruction scan: 3,134 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 117 |
| <= 128 bytes | 267 |
| <= 256 bytes | 405 |
| <= 512 bytes | 740 |
| <= 1024 bytes | 632 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 193 |
| <= 8192 bytes | 102 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,990 | 89,884 | local.get×26492, i32.const×9934, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,224 | 52,843 | local.get×14831, i32.const×6263, i32.add×3109, local.set×2982, i32.load×2953 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 61,319 | 27,806 | local.get×8117, i32.const×3493, local.set×1503, i32.add×1352, i32.load×1306 |
| 3 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,974 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,702 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 19,952 | 9,503 | local.get×2366, i32.load×1231, local.tee×1000, i32.const×928, end×671 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 66 | 19,962 | 9,067 | local.get×2546, i32.const×1189, i32.load×537, i32.add×420, local.tee×417 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,943 | 9,287 | local.get×2897, i32.const×1022, local.set×609, i32.load×455, i32.add×409 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,892 | 8,918 | local.get×2505, i32.const×1116, local.set×435, local.tee×387, i32.load×382 |
| 19 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32) -> ()` | 78 | 20,187 | 9,395 | local.get×2605, i32.const×1112, i32.add×573, local.tee×514, local.set×493 |
| 23 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 153 | 35,572 | 16,500 | local.get×4676, i32.const×1829, local.set×907, i32.load×871, br_if×849 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 32 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 54 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 215 | `(i32 i32) -> ()` | 10 | 34,647 | 16,729 | local.get×5925, i32.load×1629, i32.const×1255, end×1058, i32.add×949 |
| 239 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 763 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1698 | `(i32 i32) -> (i32)` | 181 | 55,562 | 20,088 | local.get×6682, i32.const×2606, i64.store×1974, i64.const×1095, i64.load×1094 |
| 2143 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2794 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 3081 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3101 | `(i32 i32) -> ()` | 146 | 34,377 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatD2D2ArrayCubeD3Some..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 582,924 |
| `i32.const` | 244,067 |
| `local.tee` | 105,781 |
| `local.set` | 102,733 |
| `i32.load` | 101,534 |
| `i32.add` | 93,499 |
| `end` | 86,157 |
| `br_if` | 70,311 |
| `i32.store` | 50,275 |
| `block` | 40,540 |
| `i64.store` | 35,374 |
| `i64.const` | 34,737 |
| `if` | 33,045 |
| `call` | 32,385 |
| `i64.load` | 26,217 |
| `i32.sub` | 25,980 |
| `br` | 25,317 |
| `i32.eqz` | 21,558 |
| `i32.and` | 18,023 |
| `select` | 17,626 |
| `i32.shl` | 17,466 |
| `i32.load8_u` | 17,333 |
| `i32.ne` | 17,310 |
| `i32.eq` | 15,496 |
| `i32.store8` | 13,934 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,134/3,134 (degraded: 0)
