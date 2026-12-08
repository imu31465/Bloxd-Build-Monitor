# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `i61msn.7a9e44af` · analyzed 2026-12-09T00:41:59+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.6b3a6ac42a4c4cf37569.wasm
> 5,191,237 bytes (5.0 MB) · sha256 `fe0540a7df6f2dd0…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,179,240 → 5,191,237 bytes (+11,997)
- defined functions 3,039 → 3,049
- code bytes 4,266,261 → 4,277,958
- data bytes 862,518 → 862,600
- name-section module id `127b56159496cb30.11081` → `243d14391516884d.11095`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,049 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,277,958 (4.1 MB) |
| Total local variables | 32,792 |
| Instructions (scanable bodies) | 2,003,880 |
| Data segments / bytes | 4,199 / 862,600 |
| Element segments / entries | 1 / 754 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `243d14391516884d.11095` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,599 | 187 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,110 | 3049 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,515 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,283,566 | 3049 |
| 11 | data | 896,540 | 4199 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `AmZh.g6Kt` | memory | `[128..14648]` |
| 0 | `AmZh.CFj0` | func | `(i32) -> (f64)` |
| 1 | `AmZh.wH7E` | func | `() -> (i32)` |
| 2 | `AmZh.OdJH` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `AmZh.XOAK` | func | `(i32) -> ()` |
| 4 | `AmZh.OxkZ` | func | `(i32 i32) -> (i32)` |
| 5 | `AmZh.pm0B` | func | `(i32) -> (i32)` |
| 6 | `AmZh.BqXT` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `AmZh.ZBGB` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `AmZh.wnAZ` | func | `(i32) -> (i32)` |
| 9 | `AmZh.DvIh` | func | `(i32 i32) -> ()` |
| 10 | `AmZh.uwvA` | func | `(i32 i32) -> ()` |
| 11 | `AmZh.SoNf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `AmZh.gVpA` | func | `(i32 i32) -> (i32)` |
| 13 | `AmZh.OZaE` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `AmZh.a6Or` | func | `(i32) -> (i32)` |
| 15 | `AmZh.IG4R` | func | `(i32 i32) -> (i32)` |
| 16 | `AmZh.Cptg` | func | `(i32 i32) -> (i32)` |
| 17 | `AmZh.F29q` | func | `(i32 i32) -> ()` |
| 18 | `AmZh.C0va` | func | `(i32) -> (i32)` |
| 19 | `AmZh.uNiK` | func | `(i32) -> (i32)` |
| 20 | `AmZh.iK40` | func | `(i32) -> (i32)` |
| 21 | `AmZh.vrmC` | func | `(i32) -> ()` |
| 22 | `AmZh.KiTv` | func | `(i32 i32) -> ()` |
| 23 | `AmZh.utFg` | func | `(i32 i32) -> ()` |
| 24 | `AmZh.IgGL` | func | `(i32 i32) -> (i32)` |
| 25 | `AmZh.UPi6` | func | `(i32 i32 i32) -> (i32)` |
| 26 | `AmZh.F56H` | func | `(i32) -> (i32)` |
| 27 | `AmZh.xGio` | func | `() -> (f64)` |
| 28 | `AmZh.tzus` | func | `(i32 i32) -> ()` |
| 29 | `AmZh.TvkB` | func | `(i32) -> (i32)` |
| 30 | `AmZh.nBl5` | func | `(i32) -> (i32)` |
| 31 | `AmZh.lhrN` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `AmZh.WtzE` | func | `(i32) -> (i32)` |
| 33 | `AmZh.WbJQ` | func | `(i32) -> (i32)` |
| 34 | `AmZh.HTj0` | func | `(i32) -> (i32)` |
| 35 | `AmZh.c59j` | func | `(i32 i32) -> (i32)` |
| 36 | `AmZh.YcEt` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `AmZh.q1tO` | func | `(i32) -> (i32)` |
| 38 | `AmZh.JANw` | func | `(i32 i32) -> ()` |
| 39 | `AmZh.O9cQ` | func | `(i32 i32) -> (i32)` |
| 40 | `AmZh.iwml` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `AmZh.FQGS` | func | `(i32) -> (i32)` |
| 42 | `AmZh.VoNa` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `AmZh.zyVn` | func | `(i32) -> (i32)` |
| 44 | `AmZh.e1R2` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `AmZh.YBeb` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `AmZh.DcmU` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 47 | `AmZh.uJkr` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 48 | `AmZh.H3JD` | func | `(i32) -> ()` |
| 49 | `AmZh.kgAY` | func | `(i32 i32 i32) -> ()` |
| 50 | `AmZh.Vx20` | func | `(i32 i32 i32) -> ()` |
| 51 | `AmZh.PRJV` | func | `(i32 i32 i32) -> ()` |
| 52 | `AmZh.DiZ1` | func | `(i32 i32) -> ()` |
| 53 | `AmZh.eFMr` | func | `(i32 i32) -> ()` |
| 54 | `AmZh.vMQv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `AmZh.ue1E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `AmZh.vmwI` | func | `(i32 f32 f32) -> ()` |
| 57 | `AmZh.US3o` | func | `(i32 f32 f32) -> ()` |
| 58 | `AmZh.MrxU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `AmZh.RCts` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `AmZh.DTme` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `AmZh.ifAo` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `AmZh.D7bw` | func | `(i32 i32 i32) -> ()` |
| 63 | `AmZh.IJBJ` | func | `(i32 i32 i32) -> ()` |
| 64 | `AmZh.CRzd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `AmZh.vL0b` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `AmZh.IERE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `AmZh.Cvsd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 68 | `AmZh.d2wz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `AmZh.fFNb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `AmZh.MxHF` | func | `(i32) -> (i32)` |
| 71 | `AmZh.XvdB` | func | `(i32) -> ()` |
| 72 | `AmZh.zhsr` | func | `(i32) -> (i32)` |
| 73 | `AmZh.KJUR` | func | `(i32 i32) -> (i32)` |
| 74 | `AmZh.H82b` | func | `(i32 i32 i32) -> (i32)` |
| 75 | `AmZh.f5ON` | func | `(i32 i32 i32) -> ()` |
| 76 | `AmZh.cugq` | func | `(i32 i32 i32 i32) -> (i32)` |
| 77 | `AmZh.Cld8` | func | `() -> (f64)` |
| 78 | `AmZh.zg1T` | func | `() -> (f64)` |
| 79 | `AmZh.LxNz` | func | `(i32 i32) -> ()` |
| 80 | `AmZh.cDmh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 81 | `AmZh.Bot0` | func | `(i32 i32 i32) -> ()` |
| 82 | `AmZh.jIA4` | func | `(i32 i32 i32) -> ()` |
| 83 | `AmZh.UEkm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `AmZh.RTWj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `AmZh.Gyyt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `AmZh.hVAY` | func | `(i32 i32) -> ()` |
| 87 | `AmZh.iXw9` | func | `(i32 i32) -> ()` |
| 88 | `AmZh.tIte` | func | `(i32) -> (i32)` |
| 89 | `AmZh.X2Cl` | func | `(i32 i32) -> ()` |
| 90 | `AmZh.vC4I` | func | `(i32 i32) -> ()` |
| 91 | `AmZh.v0au` | func | `(i32 i32 i32) -> ()` |
| 92 | `AmZh.WOMw` | func | `(i32 i32 i32) -> ()` |
| 93 | `AmZh.UHPJ` | func | `(i32) -> (i32)` |
| 94 | `AmZh.fR1w` | func | `(i32) -> (i32)` |
| 95 | `AmZh.FoyC` | func | `(i32 i32) -> (i32)` |
| 96 | `AmZh.QVOm` | func | `(i32 i32) -> (i32)` |
| 97 | `AmZh.KfnK` | func | `(i32 i32) -> ()` |
| 98 | `AmZh.sdZ4` | func | `(i32 i32) -> ()` |
| 99 | `AmZh.ZZ9d` | func | `(i32 i32 i32) -> ()` |
| 100 | `AmZh.nBMd` | func | `(i32 i32 i32) -> ()` |
| 101 | `AmZh.gala` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `AmZh.LPmG` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `AmZh.MTUm` | func | `(i32 i32 f32) -> ()` |
| 104 | `AmZh.u5yc` | func | `(i32 i32 f32) -> ()` |
| 105 | `AmZh.WK4l` | func | `(i32 i32 i32) -> ()` |
| 106 | `AmZh.Vm9a` | func | `(i32 i32 i32) -> ()` |
| 107 | `AmZh.R7Zc` | func | `(i32 i32 i32) -> ()` |
| 108 | `AmZh.NdLa` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `AmZh.sE9M` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `AmZh.Gx1w` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `AmZh.n7Oh` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `AmZh.RZTd` | func | `(i32 i32) -> ()` |
| 113 | `AmZh.Scby` | func | `(i32 i32) -> ()` |
| 114 | `AmZh.HIQA` | func | `(i32 i32) -> ()` |
| 115 | `AmZh.ZAB3` | func | `(i32 i32) -> ()` |
| 116 | `AmZh.aPR9` | func | `(i32) -> (i32)` |
| 117 | `AmZh.kBKP` | func | `(i32) -> (i32)` |
| 118 | `AmZh.Izh1` | func | `(i32) -> (i32)` |
| 119 | `AmZh.KVL1` | func | `(i32) -> (i32)` |
| 120 | `AmZh.UmkU` | func | `(i32 i32) -> ()` |
| 121 | `AmZh.wuz4` | func | `(i32 i32) -> ()` |
| 122 | `AmZh.JJms` | func | `(i32 i32) -> ()` |
| 123 | `AmZh.Hv1V` | func | `(i32 i32) -> ()` |
| 124 | `AmZh.r9dq` | func | `(i32 i32) -> ()` |
| 125 | `AmZh.faWS` | func | `(i32 i32) -> ()` |
| 126 | `AmZh.gtOy` | func | `(i32 i32) -> (i32)` |
| 127 | `AmZh.DTLI` | func | `(i32 i32) -> (i32)` |
| 128 | `AmZh.SeEW` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `AmZh.zMm9` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `AmZh.tBAM` | func | `(i32 i32) -> ()` |
| 131 | `AmZh.DjTp` | func | `(i32 i32) -> ()` |
| 132 | `AmZh.KYtQ` | func | `(i32) -> (i32)` |
| 133 | `AmZh.o28J` | func | `(i32) -> (i32)` |
| 134 | `AmZh.sDNa` | func | `(i32) -> (i32)` |
| 135 | `AmZh.POSW` | func | `(i32 i32) -> ()` |
| 136 | `AmZh.xAWF` | func | `(i32 i32) -> ()` |
| 137 | `AmZh.m0Qj` | func | `(i32 i32 i32) -> ()` |
| 138 | `AmZh.VOkd` | func | `(i32 i32 i32) -> ()` |
| 139 | `AmZh.XdiB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `AmZh.IzPq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `AmZh.yN9I` | func | `(i32 i32) -> ()` |
| 142 | `AmZh.enxY` | func | `(i32 i32 i32) -> ()` |
| 143 | `AmZh.omc9` | func | `(i32 i32 i32) -> ()` |
| 144 | `AmZh.Tqp4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `AmZh.yUIl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `AmZh.nmzv` | func | `(i32 i32 i32) -> ()` |
| 147 | `AmZh.hMag` | func | `(i32 i32 i32) -> ()` |
| 148 | `AmZh.Mv4s` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `AmZh.PyGS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `AmZh.mt97` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `AmZh.ydXH` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `AmZh.tOtd` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `AmZh.UpSe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 154 | `AmZh.n35N` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `AmZh.xVzu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `AmZh.QHlO` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `AmZh.pqyo` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `AmZh.lqOH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `AmZh.Dzd0` | func | `(i32) -> (i32)` |
| 160 | `AmZh.onhY` | func | `(i32) -> (i32)` |
| 161 | `AmZh.sL8j` | func | `(i32) -> (i32)` |
| 162 | `AmZh.OIaD` | func | `(i32) -> (i32)` |
| 163 | `AmZh.vYHk` | func | `() -> (i32)` |
| 164 | `AmZh.uDnN` | func | `() -> (i32)` |
| 165 | `AmZh.q436` | func | `() -> (i32)` |
| 166 | `AmZh.GdEN` | func | `() -> (i32)` |
| 167 | `AmZh.G0qf` | func | `(i32 i32) -> (i32)` |
| 168 | `AmZh.kvjB` | func | `(i32) -> ()` |
| 169 | `AmZh.hixu` | func | `(i32 i32) -> (i32)` |
| 170 | `AmZh.Y33j` | func | `(i32) -> (i32)` |
| 171 | `AmZh.Dk8L` | func | `(i32) -> (i32)` |
| 172 | `AmZh.pXf8` | func | `(i32 i32) -> ()` |
| 173 | `AmZh.lzs6` | func | `(i32) -> (i32)` |
| 174 | `AmZh.t4QH` | func | `(i32 i32) -> ()` |
| 175 | `AmZh.fajK` | func | `(i32) -> (i32)` |
| 176 | `AmZh.toij` | func | `(i32) -> (i32)` |
| 177 | `AmZh.s4LJ` | func | `(i32) -> ()` |
| 178 | `AmZh.KX2n` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `AmZh.r7ce` | func | `(i32) -> (i32)` |
| 180 | `AmZh.H2Ii` | func | `(i32) -> (i32)` |
| 181 | `AmZh.j85J` | func | `(i32 i32) -> (i32)` |
| 182 | `AmZh.YGYp` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `AmZh.DUg9` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `AmZh.R2cc` | func | `(i32) -> (i32)` |
| 185 | `AmZh.I5dL` | func | `(i32) -> (i32)` |
| 186 | `AmZh.hyQD` | func | `(i32) -> (i32)` |
| 187 | `AmZh.nveC` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `AmZh.nO0C` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `AmZh.LWh0` | func | `(i32 i32) -> ()` |
| 190 | `AmZh.seVb` | func | `(i32 i32 i32) -> ()` |
| 191 | `AmZh.BWcb` | func | `(i32 i32) -> ()` |
| 192 | `AmZh.P8Jp` | func | `(i32 i32 i32) -> ()` |
| 193 | `AmZh.Pjgt` | func | `(i32 i32) -> ()` |
| 194 | `AmZh.wrBi` | func | `(i32 i32) -> ()` |
| 195 | `AmZh.XUXM` | func | `(i32) -> (i32)` |
| 196 | `AmZh.Klo9` | func | `(i32 i32) -> (i32)` |
| 197 | `AmZh.IQIV` | func | `(i32) -> ()` |
| 198 | `AmZh.G2t0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `AmZh.nW2O` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `AmZh.q43t` | func | `(i32 i32) -> ()` |
| 201 | `AmZh.Eb6B` | func | `(i32 i32) -> ()` |
| 202 | `AmZh.q0eA` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `AmZh.IuXq` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `AmZh.tsyR` | func | `(i32 f32) -> ()` |
| 205 | `AmZh.Utia` | func | `(i32 f32) -> ()` |
| 206 | `AmZh.Kobx` | func | `(i32 i32) -> ()` |
| 207 | `AmZh.P5VA` | func | `(i32 i32) -> ()` |
| 208 | `AmZh.n0wp` | func | `(i32) -> (i32)` |
| 209 | `AmZh.cNHH` | func | `(i32) -> (i32)` |
| 210 | `AmZh.C51I` | func | `(i32) -> (i32)` |
| 211 | `AmZh.UQ6o` | func | `(i32) -> (i32)` |
| 212 | `AmZh.BQNz` | func | `(i32 i32 i32) -> ()` |
| 213 | `AmZh.FPmv` | func | `(i32 i32 i32) -> ()` |
| 214 | `AmZh.ffE4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `AmZh.Sc0Y` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `AmZh.tczC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `AmZh.W9JN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `AmZh.fqm2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `AmZh.jaKo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `AmZh.drQX` | func | `(i32 i32) -> ()` |
| 221 | `AmZh.HXZ7` | func | `(i32 i32) -> ()` |
| 222 | `AmZh.aze3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `AmZh.TOZ9` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `AmZh.xV7j` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `AmZh.bEjR` | func | `(i32 i32) -> ()` |
| 226 | `AmZh.K8LH` | func | `(i32 i32) -> ()` |
| 227 | `AmZh.Zgu0` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `AmZh.s3XU` | func | `(i32) -> (i32)` |
| 229 | `AmZh.PGCi` | func | `(i32) -> (i32)` |
| 230 | `AmZh.cyDM` | func | `(i32 i32) -> ()` |
| 231 | `AmZh.PuDR` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `AmZh.e0jx` | func | `(i32 i32) -> ()` |
| 233 | `AmZh.mm49` | func | `(i32 i32) -> ()` |
| 234 | `AmZh.b5Uo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `AmZh.hxwZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `AmZh.Yrfe` | func | `(i32 i32 i32) -> ()` |
| 237 | `AmZh.bEOU` | func | `(i32 i32 i32) -> ()` |
| 238 | `AmZh.biSK` | func | `(i32 i32) -> ()` |
| 239 | `AmZh.gRxa` | func | `(i32 i32) -> ()` |
| 240 | `AmZh.ZVlP` | func | `(i32 i32) -> ()` |
| 241 | `AmZh.vQ3g` | func | `(i32 i32) -> ()` |
| 242 | `AmZh.v8uu` | func | `(i32 i32) -> ()` |
| 243 | `AmZh.lGrl` | func | `(i32 i32) -> ()` |
| 244 | `AmZh.QXcz` | func | `(i32 f32 f32) -> ()` |
| 245 | `AmZh.ZA2Y` | func | `(i32 f32 f32) -> ()` |
| 246 | `AmZh.pdBo` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `AmZh.jo0K` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `AmZh.vvNI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `AmZh.FvDJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `AmZh.g6y1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `AmZh.Fm2Z` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `AmZh.LdCw` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `AmZh.Jur9` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `AmZh.uffy` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `AmZh.Yr0x` | func | `(i32) -> ()` |
| 256 | `AmZh.AAsu` | func | `(i32 i32) -> ()` |
| 257 | `AmZh.PJCw` | func | `(i32 i32) -> ()` |
| 258 | `AmZh.eNTO` | func | `(i32 i32) -> ()` |
| 259 | `AmZh.rk2j` | func | `(i32 i32) -> ()` |
| 260 | `AmZh.c45V` | func | `(i32 i32) -> ()` |
| 261 | `AmZh.iyHC` | func | `(i32 i32) -> ()` |
| 262 | `AmZh.JVuJ` | func | `(i32 i32) -> ()` |
| 263 | `AmZh.srIc` | func | `(i32 i32) -> ()` |
| 264 | `AmZh.Ceib` | func | `(i32) -> (i32)` |
| 265 | `AmZh.WCxJ` | func | `(i32) -> (i32)` |
| 266 | `AmZh.cZwy` | func | `(i32) -> (i32)` |
| 267 | `AmZh.MTAI` | func | `(i32) -> (i32)` |
| 268 | `AmZh.BgwN` | func | `(i32) -> ()` |
| 269 | `AmZh.Gy1L` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `AmZh.L9k1` | func | `(i32) -> ()` |
| 271 | `AmZh.XhaJ` | func | `(i32) -> (i32)` |
| 272 | `AmZh.npvg` | func | `(i32) -> (i32)` |
| 273 | `AmZh.v0Uq` | func | `(i32 i32) -> ()` |
| 274 | `AmZh.HXcC` | func | `(i32) -> ()` |
| 275 | `AmZh.ZLMD` | func | `(i32 i32) -> ()` |
| 276 | `AmZh.axsB` | func | `(i32) -> (i32)` |
| 277 | `AmZh.kCjp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `AmZh.ThZj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `AmZh.d4Si` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `AmZh.qFU3` | func | `(i32 i32) -> (i32)` |
| 281 | `AmZh.RqbT` | func | `(i32 i32) -> (i32)` |
| 282 | `AmZh.pIDD` | func | `(i32 i32) -> (i32)` |
| 283 | `AmZh.NE5h` | func | `(f64) -> (i32)` |
| 284 | `AmZh.QXlF` | func | `(i32 i32) -> (i32)` |
| 285 | `AmZh.vSgw` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `m8Zo` | func | 1568 | `(i32 i32) -> (i32)` |
| `fFA2` | func | 1366 | `(i32) -> ()` |
| `x9A5` | func | 2475 | `(i32 i32) -> (i32)` |
| `flQH` | func | 2681 | `(i32) -> ()` |
| `S2zx` | func | 1486 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `sEUU` | func | 2597 | `(i32) -> (i32)` |
| `GSub` | func | 2580 | `(i32) -> (i32)` |
| `CuvD` | func | 1543 | `(i32 i32) -> (i32)` |
| `OwH6` | func | 1139 | `(i32 i32) -> (i32)` |
| `DGbB` | func | 3143 | `(i32) -> (i32 i32)` |
| `M5MI` | func | 781 | `(i32 i32 i32) -> (i32)` |
| `obiM` | func | 2700 | `(i32 i32) -> ()` |
| `Ru4h` | func | 1960 | `(i32) -> ()` |
| `dwjW` | func | 3133 | `(i32 i32) -> (i32 i32)` |
| `hVDK` | func | 2531 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `gq81` | func | 2586 | `(i32) -> (i32)` |
| `I1i2` | func | 2583 | `(i32) -> (i32)` |
| `LsXh` | func | 2578 | `(i32) -> (i32)` |
| `gmrr` | func | 2563 | `(i32 i32) -> ()` |
| `uHDb` | func | 2106 | `(i32 f64 f64 f64) -> (i32)` |
| `DBeT` | func | 3131 | `(i32 i32) -> (i32 i32)` |
| `ee3r` | func | 2769 | `(i32 i32) -> ()` |
| `SXUS` | func | 3132 | `(i32 i32) -> (i32 i32)` |
| `hI4u` | func | 1533 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `F7rM` | func | 3130 | `(i32 i32) -> (i32 i32)` |
| `WjIO` | func | 717 | `(f64) -> (f64)` |
| `ReLO` | func | 2361 | `(i32 i32) -> ()` |
| `I5ss` | func | 2582 | `(i32) -> (i32)` |
| `cjnb` | func | 1901 | `(i32 i32 i32 i32) -> (i32)` |
| `nh2W` | func | 2916 | `(i32) -> (i32)` |
| `Ak2I` | func | 2392 | `(i32 i32) -> ()` |
| `uBQX` | func | 3144 | `(i32) -> (i32 i32)` |
| `DM0o` | func | 3302 | `(i32) -> ()` |
| `DGl9` | func | 1343 | `(i32 i32) -> (i32)` |
| `fkhL` | func | 2608 | `(i32 i32) -> (i32)` |
| `wcnc` | func | 2598 | `(i32 i32) -> ()` |
| `QlcJ` | func | 3177 | `(i32 i32 i32 i32) -> ()` |
| `Jvhx` | func | 3257 | `(i32) -> ()` |
| `go28` | func | 1801 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rWnY` | func | 1815 | `(i32 i32) -> (i32)` |
| `TXD6` | func | 3101 | `(i32 i32 i32 i32) -> (i32)` |
| `UlUN` | func | 719 | `(i32) -> (i32)` |
| `QJQ7` | func | 3296 | `() -> (f64)` |
| `UJsW` | func | 2594 | `(i32) -> ()` |
| `oyg8` | func | 3143 | `(i32) -> (i32 i32)` |
| `ozja` | func | 3301 | `(i32) -> (i32)` |
| `d0ZK` | func | 2024 | `(i32 i32 i32 i32) -> ()` |
| `XLa7` | func | 939 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rJZv` | func | 3249 | `() -> ()` |
| `dC9M` | func | 3136 | `(i32 i32) -> (i32 i32)` |
| `QLOI` | func | 1284 | `(i32 i32) -> (i32)` |
| `P8Uj` | func | 642 | `(i32 i32) -> (i32)` |
| `nILN` | func | 3241 | `(i32 i32 i32) -> ()` |
| `NoF0` | func | 911 | `(i32 i32) -> (i32)` |
| `Vy95` | func | 698 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kYt3` | func | 2362 | `(i32 f64) -> (i32)` |
| `gdsD` | func | 2062 | `(i32 i32) -> ()` |
| `T4LU` | func | 1252 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `A12q` | func | 2585 | `(i32) -> (i32)` |
| `xKmT` | func | 2007 | `(i32) -> (i32)` |
| `gfQs` | func | 1440 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xkCF` | func | 1305 | `(i32 i32 i32) -> ()` |
| `Hia8` | func | 3074 | `() -> ()` |
| `Deiw` | func | 2089 | `(i32 f64) -> (i32)` |
| `jqjc` | func | 2234 | `(i32 f64) -> (i32)` |
| `Bjr3` | func | 2581 | `(i32) -> (i32)` |
| `kWaA` | func | 1952 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `pgd5` | func | 580 | `(i32 i32 i32) -> (i32)` |
| `Dnpl` | func | 1688 | `(i32 i32 i32 i32) -> (i32)` |
| `jEfm` | func | 2607 | `(i32) -> (i32)` |
| `rC8O` | func | 3134 | `(i32 i32) -> (i32 i32)` |
| `LxuQ` | func | 2023 | `(i32) -> (i32)` |
| `zXBI` | func | 1796 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lYxx` | func | 2126 | `(i32 i32) -> ()` |
| `Q3kV` | func | 757 | `(i32 i32 i32 i32) -> (i32)` |
| `k98M` | func | 1868 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `S741` | func | 3107 | `(i32 i32) -> ()` |
| `ql6r` | func | 2662 | `(i32) -> ()` |
| `aTY5` | func | 2420 | `(i32 i32 i32 i32) -> ()` |
| `IJnV` | func | 2609 | `(i32 i32) -> (i32)` |
| `fDTw` | func | 2663 | `() -> (i32)` |
| `izVf` | func | 3125 | `(i32 i32 i32) -> (i32 i32)` |
| `cVJZ` | func | 1556 | `(i32 i32) -> (i32)` |
| `Rbfb` | func | 2701 | `() -> (i32)` |
| `AIJa` | func | 1926 | `(i32 i32 f64 f64 f64) -> ()` |
| `L7wl` | func | 3186 | `(i32 i32) -> ()` |
| `p6sJ` | func | 1491 | `() -> (i32)` |
| `t9hx` | func | 1604 | `(i32 i32 i32 i32) -> (i32)` |
| `a0WF` | func | 1304 | `(i32 i32 i32) -> (i32)` |
| `iJJn` | func | 3142 | `(i32) -> (i32 i32)` |
| `V0EK` | func | 2577 | `(i32) -> (f64)` |
| `Bu3E` | func | 2596 | `(i32) -> (i32)` |
| `keKx` | func | 1203 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rInr` | func | 1537 | `(i32 i32 i32 i32) -> (i32)` |
| `KZcG` | func | 729 | `(i32 i32) -> (i32)` |
| `aJRl` | func | 2438 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `JHSh` | func | 1717 | `(i32) -> ()` |
| `rP7q` | func | 1758 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `bXSX` | func | 2246 | `(i32 i32) -> (i32)` |
| `InEz` | func | 2303 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OCgo` | func | 3154 | `() -> (i32 i32)` |
| `xOhD` | func | 2618 | `(i32) -> (i32)` |
| `f8Cj` | func | 2579 | `(i32) -> (i32)` |
| `On4e` | func | 1433 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `kz8r` | func | 874 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `arqK` | func | 685 | `(i32 i32) -> (i32)` |
| `cSzV` | func | 1934 | `(i32 i32) -> ()` |
| `HGVi` | func | 2487 | `(i32 i32 i32 i32) -> (i32)` |
| `YRCd` | func | 2906 | `(i32) -> (i32)` |
| `B95e` | func | 1253 | `(i32 i32 i32 i32) -> (i32)` |
| `Tytj` | func | 2444 | `(i32 i32) -> (i32)` |
| `NPom` | func | 1945 | `(i32 i32) -> (i32)` |
| `EXkl` | func | 2207 | `(i32) -> (i32)` |
| `ibZy` | func | 3213 | `() -> (i32)` |
| `EnMR` | func | 1583 | `(i32 i32 i32) -> (i32)` |
| `Sp2t` | func | 2152 | `(i32 i32) -> (i32)` |
| `iIAr` | global | 2 | `` |
| `xjih` | func | 929 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `C8ak` | func | 1459 | `(i32 i32) -> (i32)` |
| `OoER` | func | 3126 | `(i32 i32 i32) -> (i32 i32)` |
| `kcxS` | func | 2781 | `(i32 i32) -> ()` |
| `zASb` | func | 2446 | `(i32 i32) -> (i32)` |
| `K6Yw` | func | 1385 | `(i32 i32 i32) -> (i32)` |
| `LULf` | func | 3135 | `(i32 i32) -> (i32 i32)` |
| `alJ5` | func | 434 | `(i32 f64 i32) -> (i32)` |
| `Vg4P` | func | 1878 | `() -> (i32)` |
| `Cyhp` | func | 1434 | `(i32 f64 f64) -> (i32)` |
| `Ujrm` | func | 1645 | `(i32 i32) -> ()` |
| `Hncg` | func | 1515 | `(i32 i32 i32 i32) -> ()` |
| `g2g4` | func | 2616 | `(i32) -> (i32)` |
| `bOKR` | func | 1495 | `(i32) -> (i32)` |
| `T2CJ` | func | 3248 | `(i32) -> ()` |
| `cLYD` | func | 3156 | `() -> (i32 i32)` |
| `zNAn` | func | 2564 | `(i32) -> (i32)` |
| `zpLq` | func | 910 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `BeLO` | func | 3325 | `() -> (i32)` |
| `y2R3` | func | 1369 | `(i32 i32) -> (i32)` |
| `bSgJ` | func | 2893 | `(i32) -> (i32)` |
| `jkJE` | func | 2445 | `(i32 i32) -> (i32)` |
| `xCx5` | func | 3141 | `(i32) -> (i32 i32)` |
| `sIkJ` | func | 2617 | `(i32) -> (i32)` |
| `KJnZ` | func | 609 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IeSk` | func | 2599 | `(i32) -> (i32)` |
| `WQC4` | func | 2886 | `(i32) -> (i32)` |
| `zSQT` | func | 1649 | `(i32 f64 f64 f64) -> (i32)` |
| `CKOP` | func | 2648 | `(i32 i32) -> ()` |
| `Luts` | func | 2949 | `(i32) -> (i32)` |
| `ADv3` | func | 3155 | `() -> (i32 i32)` |
| `o12a` | func | 1569 | `(i32 i32) -> (i32)` |
| `DIUW` | func | 1633 | `(i32 i32) -> (i32)` |
| `bnWf` | func | 2443 | `(i32 i32) -> (i32)` |
| `Cmfl` | func | 2533 | `(i32) -> (i32)` |
| `riRH` | func | 1320 | `(i32) -> (i32)` |
| `FB2e` | func | 3185 | `(i32 i32 i32) -> ()` |
| `KE8D` | func | 1328 | `(i32) -> (i32)` |
| `kOXD` | func | 2584 | `(i32) -> (i32)` |
| `lqEM` | func | 3324 | `() -> (i32)` |
| `gKrN` | global | 1 | `` |
| `H0Ma` | func | 1258 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `eOQT` | func | 2514 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `RhG6` | func | 3140 | `(i32) -> (i32 i32)` |
| `yMRy` | func | 2593 | `(i32 i32) -> ()` |
| `amJN` | func | 1883 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `AGRg` | func | 2277 | `(i32 i32) -> (i32)` |
| `AMr8` | func | 1140 | `(i32 i32) -> ()` |
| `e5ZK` | func | 2927 | `(i32) -> ()` |
| `gl6y` | func | 3095 | `(i32 i32) -> (i32)` |
| `jIzV` | func | 1572 | `(i32 f64) -> (f64)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 755 · max 755
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2082096, `i32` = i32.const 2082740

## Functions

- 3,049 bodies · 4,277,958 code bytes · avg 1.4 KB
- instruction scan: 3,049 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 164 |
| <= 64 bytes | 104 |
| <= 128 bytes | 262 |
| <= 256 bytes | 389 |
| <= 512 bytes | 728 |
| <= 1024 bytes | 612 |
| <= 2048 bytes | 428 |
| <= 4096 bytes | 193 |
| <= 8192 bytes | 99 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,972 | 89,884 | local.get×26492, i32.const×9934, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 141 | 110,453 | 53,561 | local.get×14986, i32.const×6396, i32.add×3142, local.set×3026, i32.load×2962 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 133 | 60,096 | 27,232 | local.get×7949, i32.const×3455, local.set×1478, i32.add×1346, i32.load×1312 |
| 3 | `(i32 i32) -> ()` | 69 | 36,740 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,967 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,702 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 19,810 | 9,435 | local.get×2348, i32.load×1221, local.tee×990, i32.const×925, end×668 |
| 8 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,966 | 8,628 | local.get×2441, i32.const×1133, i32.load×509, local.tee×395, i32.add×393 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,892 | 8,918 | local.get×2505, i32.const×1116, local.set×435, local.tee×387, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,307 | 9,046 | local.get×2814, i32.const×1016, local.set×579, i32.load×453, i32.add×439 |
| 19 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 69 | 28,863 | 13,363 | local.get×3670, i32.const×1683, i32.load×731, local.set×720, i32.add×685 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,349 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,863 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 213 | `(i32 i32) -> ()` | 10 | 34,647 | 16,729 | local.get×5925, i32.load×1629, i32.const×1255, end×1058, i32.add×949 |
| 235 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 751 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1659 | `(i32 i32) -> (i32)` | 181 | 55,562 | 20,088 | local.get×6682, i32.const×2606, i64.store×1974, i64.const×1095, i64.load×1094 |
| 2096 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2722 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 2998 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3019 | `(i32 i32) -> ()` | 146 | 34,377 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020489f0053-underwatermesh-020581f0043-underwatermesh-020589f0043-underwatermesh-04408040052-underwatermesh-044480
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 571,567 |
| `i32.const` | 239,427 |
| `local.tee` | 104,024 |
| `local.set` | 100,863 |
| `i32.load` | 99,318 |
| `i32.add` | 91,800 |
| `end` | 84,437 |
| `br_if` | 69,024 |
| `i32.store` | 49,059 |
| `block` | 39,786 |
| `i64.store` | 34,360 |
| `i64.const` | 34,113 |
| `if` | 32,305 |
| `call` | 31,338 |
| `i32.sub` | 25,594 |
| `i64.load` | 25,321 |
| `br` | 24,923 |
| `i32.eqz` | 20,982 |
| `i32.and` | 17,766 |
| `select` | 17,410 |
| `i32.shl` | 17,302 |
| `i32.ne` | 16,965 |
| `i32.load8_u` | 16,791 |
| `i32.eq` | 15,199 |
| `i32.store8` | 13,543 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,049/3,049 (degraded: 0)
