# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `f5x29.8b65fa83` · analyzed 2026-12-16T01:15:35+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.39f0bc5f4e298ec97207.wasm
> 6,079,163 bytes (5.8 MB) · sha256 `60768b75b0fcfc3e…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,038,716 → 6,079,163 bytes (+40,447)
- defined functions 3,329 → 3,342
- code bytes 4,645,645 → 4,671,537
- data bytes 1,341,449 → 1,355,437
- name-section module id `874a8e62faabc931.13100` → `886abebf6ce6080b.13148`
- export signatures: +1 × `(i32) -> ()`; +2 × `() -> (i32)`
- export identifiers rotated by the obfuscator: 1/179 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                skin_1_0skin_1_1skin_1_2skin`; `fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040`
- removed embedded strings: `                                                            `; `fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,342 / 397 |
| Exports / imports | 179 / 398 |
| Code bytes (function bodies) | 4,671,537 (4.5 MB) |
| Total local variables | 35,656 |
| Instructions (scanable bodies) | 2,185,136 |
| Data segments / bytes | 4,062 / 1,355,437 |
| Element segments / entries | 1 / 895 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `886abebf6ce6080b.13148` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,661 | 191 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,407 | 3342 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,433 | 179 |
| 9 | element | 1,797 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,677,669 | 3342 |
| 11 | data | 1,388,310 | 4062 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `gouv.RQxP` | memory | `[128..14648]` |
| 0 | `gouv.PsJr` | func | `(i32) -> (i32)` |
| 1 | `gouv.aSEJ` | func | `(i32) -> (f64)` |
| 2 | `gouv.KjC7` | func | `(i32) -> (i32)` |
| 3 | `gouv.Y1o4` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `gouv.Zmqg` | func | `(i32) -> (i32)` |
| 5 | `gouv.wW4G` | func | `(i32) -> ()` |
| 6 | `gouv.hLqt` | func | `(i32 i32) -> ()` |
| 7 | `gouv.A5NW` | func | `(i32 i32) -> ()` |
| 8 | `gouv.NuFa` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `gouv.t63E` | func | `(i32 i32) -> (i32)` |
| 10 | `gouv.L8fb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `gouv.TMDA` | func | `(i32 i32) -> (i32)` |
| 12 | `gouv.PLE3` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `gouv.bDQP` | func | `(i32) -> (i32)` |
| 14 | `gouv.qTS3` | func | `(i32 i32) -> (i32)` |
| 15 | `gouv.N53l` | func | `(i32 i32) -> (i32)` |
| 16 | `gouv.uCLN` | func | `(i32 i32) -> ()` |
| 17 | `gouv.ai11` | func | `(i32) -> (i32)` |
| 18 | `gouv.UCjG` | func | `(i32) -> (i32)` |
| 19 | `gouv.Ufpr` | func | `(i32) -> (i32)` |
| 20 | `gouv.izyw` | func | `(i32 i32) -> (i32)` |
| 21 | `gouv.sIVy` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `gouv.GGXO` | func | `(i32 i32 i32) -> ()` |
| 23 | `gouv.kVlW` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `gouv.Diaq` | func | `(i32) -> (i32)` |
| 25 | `gouv.n4Cw` | func | `(i32) -> (i32)` |
| 26 | `gouv.HGZc` | func | `(i32) -> (i32)` |
| 27 | `gouv.rfp8` | func | `(i32) -> (i32)` |
| 28 | `gouv.zno8` | func | `(i32) -> (i32)` |
| 29 | `gouv.ZDSv` | func | `(i32) -> (i32)` |
| 30 | `gouv.k4No` | func | `() -> (i32)` |
| 31 | `gouv.HA3G` | func | `(i32 i32 i32) -> ()` |
| 32 | `gouv.xw2H` | func | `(i32 i32) -> (i32)` |
| 33 | `gouv.wagL` | func | `(i32) -> (i32)` |
| 34 | `gouv.pwWR` | func | `(i32) -> (i32)` |
| 35 | `gouv.vJGK` | func | `(i32) -> ()` |
| 36 | `gouv.kc1R` | func | `(i32) -> (i32)` |
| 37 | `gouv.No3F` | func | `(i32) -> (i32)` |
| 38 | `gouv.XKfh` | func | `(i32) -> ()` |
| 39 | `gouv.R1R9` | func | `(i32 i32) -> (i32)` |
| 40 | `gouv.ifSM` | func | `(i32 i32) -> ()` |
| 41 | `gouv.nGZE` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `gouv.BSTe` | func | `(i32) -> ()` |
| 43 | `gouv.XkXe` | func | `(i32) -> ()` |
| 44 | `gouv.EjbW` | func | `() -> (i32)` |
| 45 | `gouv.HLDx` | func | `(i32 i32) -> (i32)` |
| 46 | `gouv.sol5` | func | `(i32 i32) -> (i32)` |
| 47 | `gouv.Ljkv` | func | `(i32) -> (i32)` |
| 48 | `gouv.aU87` | func | `(i32) -> (i32)` |
| 49 | `gouv.bWOX` | func | `(i32) -> (i32)` |
| 50 | `gouv.Y1GF` | func | `(i32 i32) -> ()` |
| 51 | `gouv.wdOA` | func | `(i32) -> (i32)` |
| 52 | `gouv.CXG7` | func | `(i32) -> ()` |
| 53 | `gouv.AHBb` | func | `(i32 i32) -> (i32)` |
| 54 | `gouv.MGi2` | func | `(i32) -> (i32)` |
| 55 | `gouv.vEYp` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `gouv.affF` | func | `(i32) -> (i32)` |
| 57 | `gouv.zQnv` | func | `(i32 i32) -> ()` |
| 58 | `gouv.j7dJ` | func | `(i32 i32) -> (i32)` |
| 59 | `gouv.XtEg` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `gouv.wLz0` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `gouv.UC72` | func | `(i32) -> ()` |
| 62 | `gouv.O9FO` | func | `(i32 i32 i32) -> ()` |
| 63 | `gouv.Uobo` | func | `(i32 i32) -> ()` |
| 64 | `gouv.T9v7` | func | `(i32) -> (i32)` |
| 65 | `gouv.DCj5` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `gouv.ZYsP` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `gouv.Q2Fw` | func | `(i32) -> ()` |
| 68 | `gouv.nKTH` | func | `(i32 i32 i32) -> ()` |
| 69 | `gouv.lmFm` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `gouv.acEi` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `gouv.oZ3I` | func | `(i32 i32 f64) -> ()` |
| 72 | `gouv.h7Hr` | func | `(i32) -> (i32)` |
| 73 | `gouv.j4Bi` | func | `(i32 i32) -> ()` |
| 74 | `gouv.DU0M` | func | `(i32 i32 i32) -> ()` |
| 75 | `gouv.mQPT` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `gouv.jFHB` | func | `(i32 i32) -> ()` |
| 77 | `gouv.nLYX` | func | `(i32 i32 i32) -> ()` |
| 78 | `gouv.m5nC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `gouv.RzwO` | func | `(i32) -> ()` |
| 80 | `gouv.evtO` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `gouv.H2mz` | func | `(i32 i32 i32) -> ()` |
| 82 | `gouv.B3a6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `gouv.RhXa` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `gouv.y8QE` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `gouv.QQEI` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `gouv.m7XI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `gouv.M1Hw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `gouv.rkCP` | func | `(i32 i32 i32) -> ()` |
| 89 | `gouv.RfTn` | func | `(i32) -> ()` |
| 90 | `gouv.fg97` | func | `(i32) -> (i32)` |
| 91 | `gouv.PFFq` | func | `(i32 i32) -> (i32)` |
| 92 | `gouv.nRUB` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `gouv.rw68` | func | `(i32 i32 i32) -> ()` |
| 94 | `gouv.LIyA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `gouv.b0IR` | func | `() -> (f64)` |
| 96 | `gouv.jGGy` | func | `() -> (f64)` |
| 97 | `gouv.jMr1` | func | `(i32 i32) -> ()` |
| 98 | `gouv.ZGfQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `gouv.aueQ` | func | `(i32) -> (i32)` |
| 100 | `gouv.Zlqh` | func | `(i32) -> (i32)` |
| 101 | `gouv.sPmE` | func | `(i32) -> (i32)` |
| 102 | `gouv.YCK7` | func | `() -> (i32)` |
| 103 | `gouv.XrAh` | func | `() -> (i32)` |
| 104 | `gouv.LCfZ` | func | `() -> (i32)` |
| 105 | `gouv.w3qI` | func | `() -> (i32)` |
| 106 | `gouv.SRNm` | func | `(i32 i32) -> (i32)` |
| 107 | `gouv.Vi0d` | func | `(i32) -> ()` |
| 108 | `gouv.wFh5` | func | `(i32 i32) -> (i32)` |
| 109 | `gouv.jN5j` | func | `(i32) -> (i32)` |
| 110 | `gouv.vJPW` | func | `() -> (f64)` |
| 111 | `gouv.YLEX` | func | `(i32 i32) -> (i32)` |
| 112 | `gouv.nzCp` | func | `(i32) -> (i32)` |
| 113 | `gouv.sXZc` | func | `(i32 i32) -> ()` |
| 114 | `gouv.YIN2` | func | `(i32 i32) -> ()` |
| 115 | `gouv.uGcy` | func | `(i32 i32) -> ()` |
| 116 | `gouv.lq5t` | func | `(i32 f32) -> ()` |
| 117 | `gouv.MyBF` | func | `(i32 f32) -> ()` |
| 118 | `gouv.hJRI` | func | `(i32 i32) -> ()` |
| 119 | `gouv.SEkD` | func | `(i32 i32) -> ()` |
| 120 | `gouv.CCgd` | func | `(i32 i32) -> ()` |
| 121 | `gouv.cyzl` | func | `(i32 i32) -> ()` |
| 122 | `gouv.B3Dl` | func | `(i32 i32 i32) -> ()` |
| 123 | `gouv.CRRw` | func | `(i32 i32) -> (i32)` |
| 124 | `gouv.nVoF` | func | `(i32 i32) -> (i32)` |
| 125 | `gouv.pQIK` | func | `(i32 i32) -> ()` |
| 126 | `gouv.nl3S` | func | `(i32 i32) -> ()` |
| 127 | `gouv.YV3m` | func | `(i32 i32) -> ()` |
| 128 | `gouv.sTQS` | func | `(i32 i32) -> ()` |
| 129 | `gouv.tIPc` | func | `(i32 f64) -> ()` |
| 130 | `gouv.r9JU` | func | `(i32 f64) -> ()` |
| 131 | `gouv.gmQA` | func | `(i32 i32) -> ()` |
| 132 | `gouv.ETkB` | func | `(i32 i32 i32) -> ()` |
| 133 | `gouv.s0Ws` | func | `(i32 i32) -> ()` |
| 134 | `gouv.GuXF` | func | `(i32 i32) -> (i32)` |
| 135 | `gouv.rYRs` | func | `(i32 i32 i32) -> ()` |
| 136 | `gouv.WOXM` | func | `(i32 i32 i32) -> ()` |
| 137 | `gouv.bgmy` | func | `(i32 i32) -> (i32)` |
| 138 | `gouv.Le9Y` | func | `(i32 i32) -> (i32)` |
| 139 | `gouv.xIFe` | func | `(i32 i32 i32) -> ()` |
| 140 | `gouv.q4Sr` | func | `(i32 i32 i32) -> ()` |
| 141 | `gouv.q3sM` | func | `(i32 i32) -> (i32)` |
| 142 | `gouv.wrUK` | func | `(i32) -> (i32)` |
| 143 | `gouv.O2we` | func | `(i32) -> (i32)` |
| 144 | `gouv.CBeF` | func | `(i32 i32) -> ()` |
| 145 | `gouv.zjWX` | func | `(i32 i32) -> ()` |
| 146 | `gouv.VEwU` | func | `(i32 i32) -> ()` |
| 147 | `gouv.MqXp` | func | `(i32 i32) -> ()` |
| 148 | `gouv.IN7q` | func | `(i32 i32) -> ()` |
| 149 | `gouv.Q1pB` | func | `(i32 i32) -> ()` |
| 150 | `gouv.JzF5` | func | `(i32 i32) -> ()` |
| 151 | `gouv.l4Q2` | func | `(i32 f64) -> ()` |
| 152 | `gouv.w7fe` | func | `(i32 i32) -> ()` |
| 153 | `gouv.f3Nj` | func | `(i32 i32) -> ()` |
| 154 | `gouv.XGrB` | func | `(i32 i32) -> ()` |
| 155 | `gouv.zPJ5` | func | `(i32 i32) -> ()` |
| 156 | `gouv.TzwJ` | func | `(i32 i32) -> ()` |
| 157 | `gouv.n3Sn` | func | `(i32 i32) -> ()` |
| 158 | `gouv.v3AW` | func | `(i32 i32) -> ()` |
| 159 | `gouv.ND5F` | func | `(i32 i32) -> ()` |
| 160 | `gouv.BqiD` | func | `(i32 i32) -> ()` |
| 161 | `gouv.ak86` | func | `(i32 i32 i32) -> ()` |
| 162 | `gouv.OS5W` | func | `(i32 i32 i32) -> ()` |
| 163 | `gouv.JqwQ` | func | `(i32 i32) -> (i32)` |
| 164 | `gouv.V1ZH` | func | `(i32 i32) -> ()` |
| 165 | `gouv.UuLk` | func | `(i32 i32) -> ()` |
| 166 | `gouv.cL16` | func | `(i32 f64) -> ()` |
| 167 | `gouv.B93Q` | func | `(i32 i32) -> ()` |
| 168 | `gouv.HNxR` | func | `(i32 i32) -> ()` |
| 169 | `gouv.M6EX` | func | `(i32 i32) -> ()` |
| 170 | `gouv.Icst` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `gouv.L1yG` | func | `(i32 i32) -> ()` |
| 172 | `gouv.ghsO` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `gouv.dKuS` | func | `(i32 f64) -> ()` |
| 174 | `gouv.V8zm` | func | `(i32 f64) -> ()` |
| 175 | `gouv.CITf` | func | `(i32 f64) -> ()` |
| 176 | `gouv.QbaP` | func | `(i32 f64) -> ()` |
| 177 | `gouv.QdE1` | func | `(i32 i32) -> ()` |
| 178 | `gouv.rkOc` | func | `(i32 i32) -> ()` |
| 179 | `gouv.T3hc` | func | `(i32 i32) -> ()` |
| 180 | `gouv.iKnZ` | func | `(i32 i32) -> ()` |
| 181 | `gouv.UYhO` | func | `(i32 i32) -> ()` |
| 182 | `gouv.ixzc` | func | `(i32 i32 i32) -> ()` |
| 183 | `gouv.wqR5` | func | `(i32 i32) -> ()` |
| 184 | `gouv.gAGQ` | func | `(i32 f32) -> ()` |
| 185 | `gouv.UZVG` | func | `(i32 i32) -> ()` |
| 186 | `gouv.qHwH` | func | `(i32 i32) -> ()` |
| 187 | `gouv.DTrx` | func | `(i32 i32) -> ()` |
| 188 | `gouv.viAu` | func | `(i32 i32) -> ()` |
| 189 | `gouv.aeEq` | func | `(i32 i32) -> ()` |
| 190 | `gouv.v1Cr` | func | `(i32 i32) -> ()` |
| 191 | `gouv.Vujd` | func | `(i32 i32) -> ()` |
| 192 | `gouv.jxNQ` | func | `(i32 i32) -> ()` |
| 193 | `gouv.os7s` | func | `(i32 i32) -> ()` |
| 194 | `gouv.C9bW` | func | `(i32 i32) -> ()` |
| 195 | `gouv.HJy3` | func | `(i32 i32) -> ()` |
| 196 | `gouv.TO8K` | func | `(i32 i32) -> ()` |
| 197 | `gouv.KeXV` | func | `(i32 i32) -> (i32)` |
| 198 | `gouv.beyY` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `gouv.espF` | func | `(i32 i32) -> ()` |
| 200 | `gouv.pnhH` | func | `(i32 i32 i32) -> ()` |
| 201 | `gouv.pXvy` | func | `(i32 i32) -> (i32)` |
| 202 | `gouv.IJqp` | func | `(i32) -> (i32)` |
| 203 | `gouv.v2xk` | func | `(i32 i32) -> ()` |
| 204 | `gouv.n4OO` | func | `(i32 i32) -> ()` |
| 205 | `gouv.ZcnO` | func | `(i32 i32) -> ()` |
| 206 | `gouv.CQ9d` | func | `(i32 i32) -> ()` |
| 207 | `gouv.Vo9K` | func | `(i32 i32) -> ()` |
| 208 | `gouv.kLHo` | func | `(i32 i32) -> ()` |
| 209 | `gouv.tlSi` | func | `(i32 i32) -> ()` |
| 210 | `gouv.Ion4` | func | `(i32 i32) -> ()` |
| 211 | `gouv.zWWl` | func | `(i32) -> (i32)` |
| 212 | `gouv.jka9` | func | `(i32 i32 i32) -> ()` |
| 213 | `gouv.llYz` | func | `(i32 i32) -> ()` |
| 214 | `gouv.UzPC` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `gouv.xmRs` | func | `(i32 i32) -> ()` |
| 216 | `gouv.GnxW` | func | `(i32) -> ()` |
| 217 | `gouv.ANut` | func | `(i32 i32) -> ()` |
| 218 | `gouv.F9mV` | func | `(i32) -> (i32)` |
| 219 | `gouv.peYz` | func | `(i32 i32 i32) -> ()` |
| 220 | `gouv.hu3k` | func | `(i32 i32) -> ()` |
| 221 | `gouv.ybPa` | func | `(i32 i32) -> ()` |
| 222 | `gouv.EHwB` | func | `(i32 i32) -> ()` |
| 223 | `gouv.e7wH` | func | `(i32 i32) -> ()` |
| 224 | `gouv.yj4U` | func | `(i32 i32) -> (i32)` |
| 225 | `gouv.lkgf` | func | `(i32 i32) -> ()` |
| 226 | `gouv.hUPz` | func | `(i32 i32) -> ()` |
| 227 | `gouv.wTCR` | func | `(i32 i32) -> ()` |
| 228 | `gouv.gObH` | func | `(i32 i32) -> ()` |
| 229 | `gouv.pXLr` | func | `(i32 i32) -> ()` |
| 230 | `gouv.xtk2` | func | `(i32 i32) -> ()` |
| 231 | `gouv.sWGH` | func | `(i32 i32) -> ()` |
| 232 | `gouv.aW1Y` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `gouv.bwpZ` | func | `(i32) -> (i32)` |
| 234 | `gouv.GGB0` | func | `(i32) -> ()` |
| 235 | `gouv.nIQ3` | func | `(i32 f64) -> ()` |
| 236 | `gouv.NTV9` | func | `(i32 i32) -> ()` |
| 237 | `gouv.TMZc` | func | `(i32 i32) -> ()` |
| 238 | `gouv.BBG0` | func | `(i32 i32 i32) -> ()` |
| 239 | `gouv.Izlf` | func | `(i32 i32) -> (i32)` |
| 240 | `gouv.liLZ` | func | `(i32 i32) -> ()` |
| 241 | `gouv.yZbr` | func | `(i32 i32) -> ()` |
| 242 | `gouv.nAWp` | func | `(i32 i32) -> ()` |
| 243 | `gouv.RirR` | func | `(i32 i32 i32) -> ()` |
| 244 | `gouv.gNNI` | func | `(i32 i32) -> ()` |
| 245 | `gouv.RvNI` | func | `(i32 i32) -> ()` |
| 246 | `gouv.JLvM` | func | `(i32 i32) -> ()` |
| 247 | `gouv.wP2t` | func | `(i32 i32 i32) -> ()` |
| 248 | `gouv.nT9X` | func | `(i32 i32) -> ()` |
| 249 | `gouv.HcbP` | func | `(i32 i32) -> ()` |
| 250 | `gouv.gLP5` | func | `(i32 i32 i32) -> ()` |
| 251 | `gouv.ieVr` | func | `(i32 i32) -> (i32)` |
| 252 | `gouv.y0LV` | func | `(i32 i32) -> ()` |
| 253 | `gouv.pLIg` | func | `(i32 i32 i32) -> ()` |
| 254 | `gouv.U8zf` | func | `(i32 i32) -> ()` |
| 255 | `gouv.HQtt` | func | `(i32 f64) -> ()` |
| 256 | `gouv.CP5x` | func | `(i32 i32) -> ()` |
| 257 | `gouv.GZMe` | func | `(i32 f64) -> ()` |
| 258 | `gouv.d6kQ` | func | `(i32 i32 i32) -> ()` |
| 259 | `gouv.Dfpg` | func | `(i32 i32) -> ()` |
| 260 | `gouv.Nkp4` | func | `(i32 i32 i32) -> ()` |
| 261 | `gouv.Bm3z` | func | `(i32 i32) -> ()` |
| 262 | `gouv.loac` | func | `(i32 i32) -> ()` |
| 263 | `gouv.x4R5` | func | `(i32 i32) -> ()` |
| 264 | `gouv.rLbJ` | func | `(i32 i32 i32) -> ()` |
| 265 | `gouv.PkMM` | func | `(i32 i32) -> ()` |
| 266 | `gouv.zS0T` | func | `(i32 i32) -> ()` |
| 267 | `gouv.qayH` | func | `(i32 i32) -> ()` |
| 268 | `gouv.KLZe` | func | `(i32 i32) -> ()` |
| 269 | `gouv.J7jH` | func | `(i32 f32) -> ()` |
| 270 | `gouv.yq6n` | func | `(i32 f32) -> ()` |
| 271 | `gouv.DfTq` | func | `(i32 i32) -> ()` |
| 272 | `gouv.ujgy` | func | `(i32 i32) -> ()` |
| 273 | `gouv.lKLs` | func | `(i32 i32) -> ()` |
| 274 | `gouv.uFZG` | func | `(i32 i32) -> ()` |
| 275 | `gouv.VOaD` | func | `(i32 i32) -> ()` |
| 276 | `gouv.vw8A` | func | `(i32 i32) -> ()` |
| 277 | `gouv.Nab6` | func | `(i32 i32) -> ()` |
| 278 | `gouv.gwqu` | func | `(i32 i32) -> ()` |
| 279 | `gouv.usil` | func | `(i32 i32) -> ()` |
| 280 | `gouv.xlXn` | func | `(i32 i32) -> ()` |
| 281 | `gouv.PAOj` | func | `(i32 i32) -> ()` |
| 282 | `gouv.y8e2` | func | `(i32 i32) -> ()` |
| 283 | `gouv.VAfp` | func | `(i32 i32) -> ()` |
| 284 | `gouv.bhza` | func | `(i32 i32) -> ()` |
| 285 | `gouv.jHLq` | func | `(i32 i32) -> ()` |
| 286 | `gouv.fLVi` | func | `(i32 i32) -> ()` |
| 287 | `gouv.kh3b` | func | `(i32 i32) -> ()` |
| 288 | `gouv.eciS` | func | `(i32 i32) -> ()` |
| 289 | `gouv.besI` | func | `(i32 i32 i32) -> ()` |
| 290 | `gouv.xWs7` | func | `(i32 i32 i32) -> ()` |
| 291 | `gouv.tO9H` | func | `(i32 i32) -> ()` |
| 292 | `gouv.NLkl` | func | `(i32 i32) -> ()` |
| 293 | `gouv.PkhK` | func | `(i32 i32) -> ()` |
| 294 | `gouv.XvlN` | func | `(i32 i32) -> ()` |
| 295 | `gouv.PODy` | func | `(i32 i32) -> ()` |
| 296 | `gouv.Meq7` | func | `(i32 i32) -> ()` |
| 297 | `gouv.MQVy` | func | `(i32 i32) -> ()` |
| 298 | `gouv.NQgi` | func | `(i32 i32) -> ()` |
| 299 | `gouv.NXv6` | func | `(i32 i32) -> ()` |
| 300 | `gouv.vB5w` | func | `(i32 i32) -> ()` |
| 301 | `gouv.mq3h` | func | `(i32 i32) -> ()` |
| 302 | `gouv.VDmm` | func | `(i32 i32) -> (i32)` |
| 303 | `gouv.IWfM` | func | `(i32 i32) -> ()` |
| 304 | `gouv.TwFb` | func | `(i32 i32 i32) -> ()` |
| 305 | `gouv.YcnH` | func | `(i32 i32) -> ()` |
| 306 | `gouv.H7Se` | func | `(i32 i32) -> ()` |
| 307 | `gouv.DzuF` | func | `(i32 i32) -> ()` |
| 308 | `gouv.NiOM` | func | `(i32 i32 i32) -> ()` |
| 309 | `gouv.pXpM` | func | `(i32 i32) -> (i32)` |
| 310 | `gouv.kTXZ` | func | `(i32 i32 i32) -> ()` |
| 311 | `gouv.W5aS` | func | `(i32 i32 i32) -> ()` |
| 312 | `gouv.fGv9` | func | `(i32 i32) -> ()` |
| 313 | `gouv.FlRN` | func | `(i32 i32) -> ()` |
| 314 | `gouv.eh0d` | func | `(i32 i32) -> ()` |
| 315 | `gouv.hnaI` | func | `(i32 i32) -> ()` |
| 316 | `gouv.JuJE` | func | `(i32 i32) -> (i32)` |
| 317 | `gouv.dYIe` | func | `(i32) -> (i32)` |
| 318 | `gouv.JYtn` | func | `(i32) -> (i32)` |
| 319 | `gouv.SVJR` | func | `(i32) -> (i32)` |
| 320 | `gouv.cmp4` | func | `(i32) -> (i32)` |
| 321 | `gouv.E4O6` | func | `(i32) -> (i32)` |
| 322 | `gouv.LXEW` | func | `(i32) -> (i32)` |
| 323 | `gouv.l8Vy` | func | `(i32) -> (i32)` |
| 324 | `gouv.b4cR` | func | `(i32) -> (i32)` |
| 325 | `gouv.CU80` | func | `(i32) -> (i32)` |
| 326 | `gouv.ospj` | func | `(i32) -> (i32)` |
| 327 | `gouv.hzKH` | func | `(i32) -> (i32)` |
| 328 | `gouv.Fs4O` | func | `(i32) -> (i32)` |
| 329 | `gouv.sGEm` | func | `(i32) -> (i32)` |
| 330 | `gouv.fcrJ` | func | `(i32) -> (i32)` |
| 331 | `gouv.YuNs` | func | `(i32) -> (f64)` |
| 332 | `gouv.nwL9` | func | `(i32) -> (f64)` |
| 333 | `gouv.TYKC` | func | `(i32) -> (i32)` |
| 334 | `gouv.LmpP` | func | `(i32) -> (f64)` |
| 335 | `gouv.Zqan` | func | `(i32) -> (i32)` |
| 336 | `gouv.b18e` | func | `(i32) -> (i32)` |
| 337 | `gouv.zzfs` | func | `(i32) -> (i32)` |
| 338 | `gouv.X394` | func | `(i32) -> (i32)` |
| 339 | `gouv.Rv4D` | func | `(i32) -> (i32)` |
| 340 | `gouv.QDg9` | func | `(i32) -> (i32)` |
| 341 | `gouv.gXcB` | func | `(i32) -> (i32)` |
| 342 | `gouv.POrD` | func | `(i32) -> (i32)` |
| 343 | `gouv.jz3s` | func | `(i32) -> (i32)` |
| 344 | `gouv.KPAg` | func | `(i32) -> (i32)` |
| 345 | `gouv.NpI9` | func | `(i32) -> (i32)` |
| 346 | `gouv.M9g8` | func | `(i32) -> (i32)` |
| 347 | `gouv.Ly7g` | func | `(i32) -> (i32)` |
| 348 | `gouv.Upq1` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `gouv.Xviw` | func | `() -> (i32)` |
| 350 | `gouv.XgWl` | func | `(i32 i32) -> ()` |
| 351 | `gouv.YdDe` | func | `(i32 i32 i32) -> ()` |
| 352 | `gouv.Izhx` | func | `(i32 i32 i32) -> ()` |
| 353 | `gouv.Cfhp` | func | `(i32 i32) -> (i32)` |
| 354 | `gouv.MaOY` | func | `(i32) -> (i32)` |
| 355 | `gouv.DqfL` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `gouv.RsV9` | func | `(i32) -> ()` |
| 357 | `gouv.FBsk` | func | `(i32) -> (i32)` |
| 358 | `gouv.txYJ` | func | `(i32 i32) -> ()` |
| 359 | `gouv.nNjs` | func | `(i32) -> (i32)` |
| 360 | `gouv.pNmw` | func | `(i32) -> (i32)` |
| 361 | `gouv.C6GJ` | func | `(i32) -> (i32)` |
| 362 | `gouv.vKa0` | func | `(i32) -> (i32)` |
| 363 | `gouv.lQKK` | func | `(i32) -> (i32)` |
| 364 | `gouv.Vh4P` | func | `(i32 i32) -> ()` |
| 365 | `gouv.x1K4` | func | `(i32 i32) -> ()` |
| 366 | `gouv.ou1O` | func | `(i32 i32) -> ()` |
| 367 | `gouv.cyKF` | func | `(i32 i32) -> ()` |
| 368 | `gouv.t12y` | func | `(i32 i32) -> ()` |
| 369 | `gouv.xJKD` | func | `(i32 i32) -> ()` |
| 370 | `gouv.uJM0` | func | `(i32 i32) -> ()` |
| 371 | `gouv.bUst` | func | `(i32 i32 i32) -> ()` |
| 372 | `gouv.P6M5` | func | `(i32 i32) -> ()` |
| 373 | `gouv.dUcG` | func | `(i32 i32) -> (i32)` |
| 374 | `gouv.wTXI` | func | `(i32) -> (i32)` |
| 375 | `gouv.G8B1` | func | `(i32) -> (i32)` |
| 376 | `gouv.Mm9P` | func | `(i32 i32) -> ()` |
| 377 | `gouv.w2qX` | func | `(i32) -> (i32)` |
| 378 | `gouv.F1oS` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `gouv.grLi` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `gouv.yBNT` | func | `(i32 i32) -> ()` |
| 381 | `gouv.IHSB` | func | `(i32) -> (i32)` |
| 382 | `gouv.NYIG` | func | `(i32) -> (i32)` |
| 383 | `gouv.dgqX` | func | `(i32) -> (i32)` |
| 384 | `gouv.tzMb` | func | `(i32) -> (i32)` |
| 385 | `gouv.mdiE` | func | `(i32) -> (i32)` |
| 386 | `gouv.AXKw` | func | `(i32) -> (i32)` |
| 387 | `gouv.czbI` | func | `(i32 i32) -> ()` |
| 388 | `gouv.pAK6` | func | `(i32 i32) -> (i32)` |
| 389 | `gouv.Yitj` | func | `(i32 i32) -> (i32)` |
| 390 | `gouv.cVn2` | func | `(i32 i32) -> (i32)` |
| 391 | `gouv.uvFh` | func | `(i32 i32) -> (i32)` |
| 392 | `gouv.muSt` | func | `(i32 i32) -> (i32)` |
| 393 | `gouv.cO4e` | func | `(i32 i32) -> (i32)` |
| 394 | `gouv.D03Z` | func | `(f64) -> (i32)` |
| 395 | `gouv.GsfJ` | func | `(i32 i32) -> (i32)` |
| 396 | `gouv.rfO5` | func | `(i32 i32) -> (i32)` |

## Exports

179 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Qydn` | func | 3518 | `(i32) -> (i32 i32)` |
| `CVdY` | func | 2203 | `(i32 i32 f64 f64 f64) -> ()` |
| `S9tK` | func | 2933 | `(i32) -> (i32)` |
| `e6zF` | func | 3695 | `(i32) -> (i32)` |
| `F1Km` | func | 2650 | `(i32 i32) -> ()` |
| `Nwno` | func | 1329 | `(i32 i32) -> ()` |
| `WLzU` | func | 3505 | `(i32 i32) -> (i32 i32)` |
| `Ei3y` | func | 2974 | `(i32 i32) -> ()` |
| `wRmO` | func | 3010 | `(i32) -> ()` |
| `Vcli` | func | 3517 | `(i32) -> (i32 i32)` |
| `e0do` | func | 2904 | `(i32) -> (i32)` |
| `YoQi` | func | 2901 | `(i32) -> (i32)` |
| `WGyt` | func | 1759 | `(i32 i32 i32 i32) -> (i32)` |
| `aISp` | func | 2943 | `(i32) -> (i32)` |
| `Pp89` | func | 3560 | `(i32 i32 i32 i32) -> ()` |
| `f6ex` | func | 715 | `(i32 i32 i32) -> (i32)` |
| `nmM9` | func | 3534 | `() -> (i32 i32)` |
| `yUbQ` | func | 557 | `(i32 f64 i32) -> (i32)` |
| `fo7i` | func | 828 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LLum` | func | 2209 | `(i32 i32) -> ()` |
| `ptOL` | func | 2067 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `D5Ea` | func | 1949 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kO9R` | func | 2934 | `(i32 i32) -> (i32)` |
| `CwyE` | func | 2712 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `nG8Q` | func | 2413 | `(i32 i32) -> ()` |
| `i28M` | func | 1328 | `(i32 i32) -> (i32)` |
| `zUKa` | func | 916 | `(i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `Eiye` | func | 3652 | `(i32) -> ()` |
| `B8AY` | func | 3122 | `(i32 i32) -> ()` |
| `Gy9u` | func | 3597 | `() -> (i32)` |
| `eaPq` | func | 3495 | `(i32 i32 i32) -> (i32 i32)` |
| `Zc1s` | func | 1892 | `(i32 i32) -> ()` |
| `SUIM` | func | 2651 | `(i32 f64) -> (i32)` |
| `EKnD` | func | 3504 | `(i32 i32) -> (i32 i32)` |
| `YsRg` | func | 2414 | `(i32 i32) -> (i32)` |
| `oXAI` | func | 2287 | `(i32) -> (i32)` |
| `qm1b` | func | 3520 | `(i32) -> (i32 i32)` |
| `Kxfa` | func | 2376 | `(i32 f64) -> (i32)` |
| `DpF1` | func | 2884 | `(i32 i32) -> ()` |
| `xMHv` | func | 2486 | `(i32) -> (i32)` |
| `mKxw` | func | 2899 | `(i32) -> (i32)` |
| `NCy3` | func | 1500 | `(i32 i32 i32) -> (i32)` |
| `By6h` | func | 3503 | `(i32 i32) -> (i32 i32)` |
| `JsGG` | func | 3280 | `(i32) -> ()` |
| `TBKn` | func | 1938 | `(i32 i32 i32 i32) -> (i32)` |
| `WPcK` | func | 1077 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `OnfR` | func | 817 | `(i32 i32) -> (i32)` |
| `Nczg` | func | 2924 | `(i32) -> (i32)` |
| `Vbrv` | func | 1732 | `(i32 i32 i32 i32) -> ()` |
| `v2nf` | func | 1751 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Wre3` | func | 2744 | `(i32 i32) -> (i32)` |
| `zTs3` | func | 1659 | `(i32 i32) -> (i32)` |
| `XJLR` | func | 2016 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ZaKf` | func | 1015 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `J4yK` | func | 2177 | `(i32 i32 i32 i32) -> (i32)` |
| `Vvcs` | func | 2150 | `() -> (i32)` |
| `fhnL` | func | 2885 | `(i32) -> (i32)` |
| `L7uA` | func | 2917 | `(i32 i32) -> ()` |
| `c5y4` | func | 3712 | `() -> (i32)` |
| `deJN` | global | 2 | `` |
| `fpDT` | func | 3521 | `(i32) -> (i32 i32)` |
| `rRVZ` | func | 1765 | `(i32 i32) -> (i32)` |
| `Kn8o` | func | 2223 | `(i32 i32) -> (i32)` |
| `OwQc` | func | 2935 | `(i32 i32) -> (i32)` |
| `s2Xj` | func | 2993 | `(i32) -> ()` |
| `d1Kl` | func | 3461 | `(i32 i32) -> (i32)` |
| `MPyL` | func | 2794 | `(i32 i32 i32 i32) -> (i32)` |
| `MMdh` | func | 2918 | `(i32) -> ()` |
| `kBNI` | func | 2082 | `(i32 i32) -> (i32)` |
| `zqgm` | func | 2946 | `(i32 i32) -> ()` |
| `w5Dm` | func | 3569 | `(i32 i32 i32) -> (i32)` |
| `iyIT` | func | 2907 | `(i32) -> (i32)` |
| `J5Rm` | func | 868 | `(i32 i32) -> (i32)` |
| `DxmP` | func | 1798 | `(i32 i32) -> (i32)` |
| `ywYI` | func | 3495 | `(i32 i32 i32) -> (i32 i32)` |
| `TwkJ` | func | 1862 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pg4X` | func | 2742 | `(i32 i32) -> (i32)` |
| `i8C5` | func | 1528 | `(i32) -> (i32)` |
| `al9C` | func | 2235 | `(i32) -> ()` |
| `k8sG` | func | 3440 | `() -> ()` |
| `rbuX` | func | 2902 | `(i32) -> (i32)` |
| `tIfG` | func | 1638 | `(i32 f64 f64) -> (i32)` |
| `FWWM` | func | 1799 | `(i32 i32) -> (i32)` |
| `gWV1` | func | 2944 | `(i32) -> (i32)` |
| `xxW0` | func | 3696 | `(i32) -> ()` |
| `IDJN` | func | 3507 | `(i32 i32) -> (i32 i32)` |
| `rB2e` | func | 2158 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `w343` | func | 3509 | `(i32 i32) -> (i32 i32)` |
| `pg6A` | func | 857 | `(i32) -> (i32)` |
| `yn5c` | func | 3508 | `(i32 i32) -> (i32 i32)` |
| `TOdS` | func | 2057 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `a4Wd` | func | 2945 | `(i32) -> (i32)` |
| `MwBn` | func | 3495 | `(i32 i32 i32) -> (i32 i32)` |
| `KIiF` | func | 1058 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wgLl` | func | 3469 | `(i32 i32 i32 i32) -> (i32)` |
| `aAvT` | func | 1572 | `(i32 i32) -> (i32)` |
| `SFaB` | func | 1701 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `GMfb` | func | 1032 | `(i32 i32) -> (i32)` |
| `pmrh` | func | 2777 | `(i32 i32) -> (i32)` |
| `rMul` | func | 3475 | `(i32 i32) -> ()` |
| `CfBX` | func | 1586 | `(i32 i32 i32) -> (i32)` |
| `BIJ4` | func | 3519 | `(i32) -> (i32 i32)` |
| `achu` | func | 3506 | `(i32 i32) -> (i32 i32)` |
| `SSaS` | func | 2905 | `(i32) -> (i32)` |
| `hVkt` | func | 3242 | `(i32) -> (i32)` |
| `c8Sx` | func | 1707 | `() -> (i32)` |
| `Bwh9` | global | 1 | `` |
| `sfDU` | func | 2584 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wnAC` | func | 1059 | `(i32 i32) -> (i32)` |
| `jWc9` | func | 3629 | `(i32 i32 i32) -> ()` |
| `umnY` | func | 2903 | `(i32) -> (i32)` |
| `xJop` | func | 1519 | `(i32) -> (i32)` |
| `cTN2` | func | 3690 | `() -> (f64)` |
| `s5MK` | func | 3516 | `(i32) -> (i32 i32)` |
| `kRYc` | func | 1811 | `(i32 i32 i32) -> (i32)` |
| `My01` | func | 2393 | `(i32 f64 f64 f64) -> (i32)` |
| `VKRr` | func | 771 | `(i32 i32) -> (i32)` |
| `FfEm` | func | 2900 | `(i32) -> (i32)` |
| `sxy4` | func | 2803 | `(i32) -> (f64)` |
| `U7HK` | func | 3031 | `() -> (i32)` |
| `urcB` | func | 1644 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Az3y` | func | 3639 | `(i32) -> ()` |
| `KWtS` | func | 3270 | `(i32) -> (i32)` |
| `lm0O` | func | 2849 | `(i32) -> (i32)` |
| `SwOy` | func | 2898 | `(i32) -> (f64)` |
| `HPkr` | func | 2307 | `(i32 i32 i32 i32) -> ()` |
| `fkQJ` | func | 2719 | `(i32 i32 i32 i32) -> ()` |
| `l2jd` | func | 3494 | `(i32 i32 i32) -> (i32 i32)` |
| `feox` | func | 2522 | `(i32 i32) -> (i32)` |
| `xPhs` | func | 3533 | `() -> (i32 i32)` |
| `HRCL` | func | 2558 | `(i32 i32) -> (i32)` |
| `fDhg` | func | 1543 | `(i32 i32) -> (i32)` |
| `zucv` | func | 897 | `(i32 i32 i32 i32) -> (i32)` |
| `namb` | func | 2510 | `(i32 f64) -> (i32)` |
| `OPIO` | func | 3235 | `(i32) -> (i32)` |
| `QHCg` | func | 2906 | `(i32) -> (i32)` |
| `cyxd` | func | 1109 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ihXA` | func | 1480 | `(i32 i32 i32) -> ()` |
| `saty` | func | 1712 | `(i32) -> (i32)` |
| `AkGW` | func | 2828 | `(i32) -> (i32)` |
| `gQsp` | func | 3107 | `(i32 i32) -> ()` |
| `ZSYd` | func | 2743 | `(i32 i32) -> (i32)` |
| `wYfB` | func | 3725 | `() -> (i32)` |
| `utLR` | func | 1637 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pMRD` | func | 3641 | `() -> ()` |
| `plSQ` | func | 2306 | `(i32) -> (i32)` |
| `AZHO` | func | 3307 | `(i32) -> (i32)` |
| `zimt` | func | 3030 | `(i32 i32) -> ()` |
| `Gq8d` | func | 3721 | `(f64) -> (f64)` |
| `ncib` | func | 1972 | `(i32) -> ()` |
| `MFdW` | func | 3720 | `() -> (i32)` |
| `hisk` | func | 3125 | `(i32 i32 i32) -> (i32)` |
| `CBHY` | func | 3736 | `(i32) -> ()` |
| `k1gL` | func | 2349 | `(i32 i32) -> ()` |
| `vFtq` | func | 2968 | `() -> (i32)` |
| `cU8e` | func | 3259 | `(i32) -> (i32)` |
| `WZYL` | func | 1834 | `(i32 i32 i32 i32) -> (i32)` |
| `Xn4x` | func | 3726 | `() -> (i32)` |
| `DB9t` | func | 2923 | `(i32 i32) -> ()` |
| `t8q7` | func | 1782 | `(i32 i32) -> (i32)` |
| `In2s` | func | 1801 | `(i32 f64) -> (f64)` |
| `VVSH` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `DQUc` | func | 2230 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `OhZT` | func | 3495 | `(i32 i32 i32) -> (i32 i32)` |
| `QIPY` | func | 3535 | `() -> (i32 i32)` |
| `cPMz` | func | 1539 | `(i32) -> ()` |
| `J2fH` | func | 1662 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `AW29` | func | 2741 | `(i32 i32) -> (i32)` |
| `gO5f` | func | 3571 | `(i32 i32 i32) -> ()` |
| `SmL1` | func | 2922 | `(i32) -> (i32)` |
| `lH3c` | func | 1445 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Dmyj` | func | 2919 | `(i32 i32 i32) -> (i32)` |
| `cd0y` | func | 1446 | `(i32 i32 i32 i32) -> (i32)` |
| `e6AA` | func | 2682 | `(i32 i32) -> ()` |
| `FMPp` | func | 2921 | `(i32) -> (i32)` |
| `A6cp` | func | 2139 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ulU6` | func | 1879 | `(i32 i32) -> (i32)` |
| `sWaT` | func | 1896 | `(i32 f64 f64 f64) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 896 · max 896
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2571592, `i32` = i32.const 2572564

## Functions

- 3,342 bodies · 4,671,537 code bytes · avg 1.4 KB
- instruction scan: 3,342 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 185 |
| <= 64 bytes | 119 |
| <= 128 bytes | 291 |
| <= 256 bytes | 435 |
| <= 512 bytes | 771 |
| <= 1024 bytes | 685 |
| <= 2048 bytes | 474 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 109 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,242 | 90,156 | local.get×26553, i32.const×9927, i32.load×5679, local.set×4938, local.tee×4655 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 108,559 | 52,415 | local.get×14813, i32.const×6178, i32.add×3116, local.set×2977, i32.load×2908 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 181 | 102,843 | 45,718 | local.get×13803, i32.const×5597, local.set×2488, i32.load×2122, i32.add×2077 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1528, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 5 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,103 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 72 | 28,289 | 13,644 | local.get×3641, i32.const×1869, local.set×702, br_if×625, i32.load×578 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 21,807 | 10,327 | local.get×2500, i32.load×1212, i32.const×1098, local.tee×1028, end×775 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 13 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,529 | 9,202 | local.get×3411, i32.const×1069, i64.store×976, i32.store×710, i64.const×578 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 24 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 35 | `(i32 i32 i32 i32) -> (i32)` | 175 | 37,605 | 16,878 | local.get×4763, i32.const×1928, local.set×940, br_if×837, i32.load×814 |
| 57 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,515 | 14,819 | local.get×4256, i32.const×2105, local.set×850, i32.add×849, i32.load×662 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 223 | `(i32 i32) -> ()` | 10 | 37,535 | 18,135 | local.get×6438, i32.load×1781, i32.const×1331, end×1153, i32.add×1025 |
| 246 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 815 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1042 | `(i32 i32) -> (i32)` | 70 | 25,175 | 9,995 | local.get×3049, i32.const×1262, i64.store×638, local.set×496, i32.load×445 |
| 1826 | `(i32 i32) -> (i32)` | 178 | 55,280 | 19,895 | local.get×6661, i32.const×2552, i64.store×2004, i64.const×1111, i64.load×1108 |
| 2275 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2975 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3280 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3303 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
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
| `local.get` | 625,074 |
| `i32.const` | 263,273 |
| `local.tee` | 114,000 |
| `local.set` | 110,115 |
| `i32.load` | 105,717 |
| `i32.add` | 99,913 |
| `end` | 91,275 |
| `br_if` | 73,902 |
| `i32.store` | 53,120 |
| `block` | 42,713 |
| `i64.store` | 38,366 |
| `i64.const` | 36,434 |
| `call` | 35,121 |
| `if` | 35,057 |
| `i64.load` | 28,338 |
| `i32.sub` | 27,867 |
| `br` | 26,668 |
| `i32.eqz` | 22,297 |
| `select` | 19,974 |
| `i32.and` | 19,129 |
| `i32.load8_u` | 19,080 |
| `i32.ne` | 18,402 |
| `i32.shl` | 18,315 |
| `i32.eq` | 16,126 |
| `i32.store8` | 15,270 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,342/3,342 (degraded: 0)
