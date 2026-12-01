# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `2goem.1258214c` · analyzed 2026-12-01T10:41:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.05a74f0385f78ac8efe7.wasm
> 5,391,444 bytes (5.1 MB) · sha256 `7a4f474f0ca2bcb8…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `3b484dadea041677.12644` → `e9ae8e5b3a1b7913.12644` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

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
| name-section module id | `e9ae8e5b3a1b7913.12644` |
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
| 0 | `K7t6.WjOg` | memory | `[128..14648]` |
| 0 | `K7t6.r0zQ` | func | `(i32) -> (i32)` |
| 1 | `K7t6.xb3n` | func | `(i32) -> (f64)` |
| 2 | `K7t6.BKY0` | func | `() -> (i32)` |
| 3 | `K7t6.KyNG` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `K7t6.hH6i` | func | `(i32) -> ()` |
| 5 | `K7t6.DnFa` | func | `(i32 i32) -> (i32)` |
| 6 | `K7t6.Gj5r` | func | `(i32) -> (i32)` |
| 7 | `K7t6.XpOE` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `K7t6.hRUy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `K7t6.DYUF` | func | `(i32) -> (i32)` |
| 10 | `K7t6.EUmp` | func | `(i32 i32) -> ()` |
| 11 | `K7t6.O7sr` | func | `(i32 i32) -> ()` |
| 12 | `K7t6.o1GT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `K7t6.RpkC` | func | `(i32 i32) -> (i32)` |
| 14 | `K7t6.y082` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `K7t6.R2Kt` | func | `(i32) -> (i32)` |
| 16 | `K7t6.Q7Ps` | func | `(i32 i32) -> (i32)` |
| 17 | `K7t6.YwWN` | func | `(i32 i32) -> (i32)` |
| 18 | `K7t6.r8nh` | func | `(i32 i32) -> ()` |
| 19 | `K7t6.ko9H` | func | `(i32) -> (i32)` |
| 20 | `K7t6.xG5l` | func | `(i32) -> (i32)` |
| 21 | `K7t6.YOYB` | func | `(i32 i32 i32) -> ()` |
| 22 | `K7t6.Lbls` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `K7t6.tDDP` | func | `(i32) -> (i32)` |
| 24 | `K7t6.bvch` | func | `(i32 i32) -> (i32)` |
| 25 | `K7t6.Lb9F` | func | `(i32 i32) -> ()` |
| 26 | `K7t6.jQR4` | func | `(i32) -> (i32)` |
| 27 | `K7t6.QNrw` | func | `(i32) -> (i32)` |
| 28 | `K7t6.bMnz` | func | `(i32) -> (i32)` |
| 29 | `K7t6.k33N` | func | `(i32) -> (i32)` |
| 30 | `K7t6.o5hA` | func | `(i32) -> (i32)` |
| 31 | `K7t6.vE75` | func | `(i32 i32 i32) -> ()` |
| 32 | `K7t6.qlFv` | func | `(i32 i32) -> (i32)` |
| 33 | `K7t6.afpF` | func | `(i32) -> (i32)` |
| 34 | `K7t6.rDNY` | func | `(i32) -> ()` |
| 35 | `K7t6.EfkX` | func | `(i32) -> (i32)` |
| 36 | `K7t6.tx35` | func | `(i32) -> (i32)` |
| 37 | `K7t6.c9ES` | func | `(i32) -> ()` |
| 38 | `K7t6.pwJd` | func | `(i32 i32) -> (i32)` |
| 39 | `K7t6.ySqd` | func | `(i32) -> ()` |
| 40 | `K7t6.LwP9` | func | `(i32 i32) -> ()` |
| 41 | `K7t6.opYC` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `K7t6.LLES` | func | `(i32) -> ()` |
| 43 | `K7t6.bD1i` | func | `(i32) -> ()` |
| 44 | `K7t6.cAdB` | func | `() -> (i32)` |
| 45 | `K7t6.GygO` | func | `(i32 i32) -> (i32)` |
| 46 | `K7t6.dFUY` | func | `(i32 i32) -> (i32)` |
| 47 | `K7t6.dCGN` | func | `(i32) -> (i32)` |
| 48 | `K7t6.VeWA` | func | `(i32) -> (i32)` |
| 49 | `K7t6.h2dD` | func | `(i32) -> (i32)` |
| 50 | `K7t6.PWIY` | func | `(i32) -> (i32)` |
| 51 | `K7t6.F96s` | func | `(i32) -> ()` |
| 52 | `K7t6.Mp1h` | func | `(i32 i32) -> (i32)` |
| 53 | `K7t6.Feal` | func | `(i32) -> (i32)` |
| 54 | `K7t6.qtVx` | func | `(i32 i32) -> ()` |
| 55 | `K7t6.ojyM` | func | `(i32 i32) -> (i32)` |
| 56 | `K7t6.jb2V` | func | `(i32 i32 i32 i32) -> ()` |
| 57 | `K7t6.rrfu` | func | `(i32 i32 i32) -> (i32)` |
| 58 | `K7t6.HS37` | func | `(i32) -> (i32)` |
| 59 | `K7t6.sz2j` | func | `(i32 i32 i32) -> ()` |
| 60 | `K7t6.qYkz` | func | `(i32 i32) -> ()` |
| 61 | `K7t6.u1sx` | func | `(i32) -> (i32)` |
| 62 | `K7t6.lt0r` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 63 | `K7t6.CDzp` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 64 | `K7t6.Lfue` | func | `(i32) -> ()` |
| 65 | `K7t6.jAaG` | func | `(i32 i32 i32) -> ()` |
| 66 | `K7t6.sp78` | func | `(i32 i32) -> ()` |
| 67 | `K7t6.CskP` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 68 | `K7t6.BXbx` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 69 | `K7t6.WYSK` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 70 | `K7t6.E5lm` | func | `(i32 i32 f64) -> ()` |
| 71 | `K7t6.gJDO` | func | `(i32) -> (i32)` |
| 72 | `K7t6.JyAm` | func | `(i32 i32) -> ()` |
| 73 | `K7t6.IQio` | func | `(i32 i32 i32) -> ()` |
| 74 | `K7t6.vtLS` | func | `(i32 i32 i32 i32) -> ()` |
| 75 | `K7t6.WjyW` | func | `(i32) -> ()` |
| 76 | `K7t6.T6My` | func | `(i32 i32 i32) -> ()` |
| 77 | `K7t6.qb61` | func | `(i32 i32) -> ()` |
| 78 | `K7t6.UwgE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `K7t6.T2Qd` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 80 | `K7t6.zvJx` | func | `(i32 i32 i32) -> ()` |
| 81 | `K7t6.aQMx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `K7t6.jrJi` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 83 | `K7t6.wbUp` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 84 | `K7t6.sbaV` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 85 | `K7t6.LtLB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `K7t6.gTnE` | func | `(i32 i32 i32) -> ()` |
| 87 | `K7t6.Ux99` | func | `(i32 i32) -> (i32)` |
| 88 | `K7t6.WDzj` | func | `(i32) -> (i32)` |
| 89 | `K7t6.ROhi` | func | `(i32) -> (i32)` |
| 90 | `K7t6.MpwO` | func | `(i32) -> (i32)` |
| 91 | `K7t6.FsbV` | func | `(i32 i32) -> (i32)` |
| 92 | `K7t6.P13G` | func | `(i32) -> ()` |
| 93 | `K7t6.suCI` | func | `(i32) -> (i32)` |
| 94 | `K7t6.we2u` | func | `(i32 i32) -> (i32)` |
| 95 | `K7t6.WiNm` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `K7t6.j23c` | func | `(i32 i32 i32) -> ()` |
| 97 | `K7t6.FGy6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `K7t6.Z93k` | func | `() -> (f64)` |
| 99 | `K7t6.CabY` | func | `() -> (f64)` |
| 100 | `K7t6.nLK1` | func | `(i32 i32) -> ()` |
| 101 | `K7t6.gcCr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `K7t6.T5HB` | func | `(i32) -> (i32)` |
| 103 | `K7t6.NaED` | func | `(i32) -> (i32)` |
| 104 | `K7t6.fG9i` | func | `(i32) -> (i32)` |
| 105 | `K7t6.Y7eq` | func | `() -> (i32)` |
| 106 | `K7t6.FCfz` | func | `() -> (i32)` |
| 107 | `K7t6.PNRG` | func | `() -> (i32)` |
| 108 | `K7t6.zAb3` | func | `() -> (i32)` |
| 109 | `K7t6.eV4t` | func | `(i32 i32) -> (i32)` |
| 110 | `K7t6.el2l` | func | `(i32) -> ()` |
| 111 | `K7t6.i9Zm` | func | `(i32) -> (i32)` |
| 112 | `K7t6.V3n4` | func | `() -> (f64)` |
| 113 | `K7t6.pEUV` | func | `(i32) -> (i32)` |
| 114 | `K7t6.lwZX` | func | `(i32 i32) -> ()` |
| 115 | `K7t6.PwPT` | func | `(i32 i32) -> ()` |
| 116 | `K7t6.GKWO` | func | `(i32 i32) -> ()` |
| 117 | `K7t6.QPve` | func | `(i32 f32) -> ()` |
| 118 | `K7t6.lgUl` | func | `(i32 f32) -> ()` |
| 119 | `K7t6.KGk0` | func | `(i32 i32) -> ()` |
| 120 | `K7t6.Y1Cj` | func | `(i32 i32) -> ()` |
| 121 | `K7t6.XDEH` | func | `(i32 i32) -> ()` |
| 122 | `K7t6.TrYV` | func | `(i32 i32) -> ()` |
| 123 | `K7t6.lcTt` | func | `(i32 i32 i32) -> ()` |
| 124 | `K7t6.rZVZ` | func | `(i32 i32) -> (i32)` |
| 125 | `K7t6.W4pK` | func | `(i32 i32) -> ()` |
| 126 | `K7t6.bprx` | func | `(i32 i32) -> ()` |
| 127 | `K7t6.cqqp` | func | `(i32 i32) -> ()` |
| 128 | `K7t6.n7lB` | func | `(i32 i32) -> ()` |
| 129 | `K7t6.hJaS` | func | `(i32 f64) -> ()` |
| 130 | `K7t6.Gemg` | func | `(i32 f64) -> ()` |
| 131 | `K7t6.PZrW` | func | `(i32 i32) -> ()` |
| 132 | `K7t6.msai` | func | `(i32 i32 i32) -> ()` |
| 133 | `K7t6.mWpn` | func | `(i32 i32) -> ()` |
| 134 | `K7t6.KSom` | func | `(i32 i32) -> (i32)` |
| 135 | `K7t6.ggWK` | func | `(i32 i32 i32) -> ()` |
| 136 | `K7t6.btXl` | func | `(i32 i32 i32) -> ()` |
| 137 | `K7t6.cJDe` | func | `(i32 i32) -> (i32)` |
| 138 | `K7t6.flJa` | func | `(i32 i32) -> (i32)` |
| 139 | `K7t6.Vlyr` | func | `(i32 i32 i32) -> ()` |
| 140 | `K7t6.F3we` | func | `(i32 i32 i32) -> ()` |
| 141 | `K7t6.fQeT` | func | `(i32 i32) -> (i32)` |
| 142 | `K7t6.WtZ6` | func | `(i32 i32) -> ()` |
| 143 | `K7t6.aYcm` | func | `(i32 i32) -> ()` |
| 144 | `K7t6.e3fr` | func | `(i32 i32) -> ()` |
| 145 | `K7t6.RCWz` | func | `(i32 i32) -> ()` |
| 146 | `K7t6.wZDH` | func | `(i32 i32) -> ()` |
| 147 | `K7t6.k9o8` | func | `(i32 i32) -> ()` |
| 148 | `K7t6.nwUZ` | func | `(i32 i32) -> ()` |
| 149 | `K7t6.kRgl` | func | `(i32 f64) -> ()` |
| 150 | `K7t6.iaL9` | func | `(i32 i32) -> ()` |
| 151 | `K7t6.wF5G` | func | `(i32 i32) -> ()` |
| 152 | `K7t6.wB8k` | func | `(i32 i32) -> ()` |
| 153 | `K7t6.EGSW` | func | `(i32 i32) -> ()` |
| 154 | `K7t6.mWBt` | func | `(i32 i32) -> ()` |
| 155 | `K7t6.L2E3` | func | `(i32 i32) -> ()` |
| 156 | `K7t6.p8lP` | func | `(i32 i32) -> ()` |
| 157 | `K7t6.wbRs` | func | `(i32 i32) -> ()` |
| 158 | `K7t6.wUyy` | func | `(i32 i32) -> ()` |
| 159 | `K7t6.Ia3c` | func | `(i32 i32 i32) -> ()` |
| 160 | `K7t6.un43` | func | `(i32 i32 i32) -> ()` |
| 161 | `K7t6.A3Bo` | func | `(i32 i32) -> (i32)` |
| 162 | `K7t6.p3Jm` | func | `(i32 i32) -> (i32)` |
| 163 | `K7t6.FZOr` | func | `(i32 i32) -> ()` |
| 164 | `K7t6.xWfo` | func | `(i32 i32) -> ()` |
| 165 | `K7t6.likO` | func | `(i32 f64) -> ()` |
| 166 | `K7t6.hrVw` | func | `(i32 i32) -> ()` |
| 167 | `K7t6.ZQKd` | func | `(i32 i32) -> ()` |
| 168 | `K7t6.NiKG` | func | `(i32 i32) -> ()` |
| 169 | `K7t6.MS5v` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 170 | `K7t6.VL3T` | func | `(i32 f64) -> ()` |
| 171 | `K7t6.KI4U` | func | `(i32 f64) -> ()` |
| 172 | `K7t6.XhJW` | func | `(i32 f64) -> ()` |
| 173 | `K7t6.jpI4` | func | `(i32 f64) -> ()` |
| 174 | `K7t6.mlkQ` | func | `(i32 i32) -> ()` |
| 175 | `K7t6.HI3D` | func | `(i32 i32) -> ()` |
| 176 | `K7t6.kGbz` | func | `(i32 i32) -> ()` |
| 177 | `K7t6.UDMC` | func | `(i32 i32) -> ()` |
| 178 | `K7t6.Yq3X` | func | `(i32 i32) -> ()` |
| 179 | `K7t6.BZcg` | func | `(i32 i32 i32) -> ()` |
| 180 | `K7t6.nQvA` | func | `(i32 i32) -> ()` |
| 181 | `K7t6.Ta5f` | func | `(i32 f32) -> ()` |
| 182 | `K7t6.kbSZ` | func | `(i32 i32) -> ()` |
| 183 | `K7t6.BdJ1` | func | `(i32 i32) -> ()` |
| 184 | `K7t6.bHPw` | func | `(i32 i32) -> ()` |
| 185 | `K7t6.mJtZ` | func | `(i32 i32) -> ()` |
| 186 | `K7t6.gjEh` | func | `(i32 i32) -> ()` |
| 187 | `K7t6.nrrJ` | func | `(i32 i32) -> ()` |
| 188 | `K7t6.hdV9` | func | `(i32 i32) -> ()` |
| 189 | `K7t6.VVqG` | func | `(i32 i32) -> ()` |
| 190 | `K7t6.qly7` | func | `(i32 i32) -> ()` |
| 191 | `K7t6.uw5E` | func | `(i32 i32) -> ()` |
| 192 | `K7t6.f8rm` | func | `(i32 i32) -> ()` |
| 193 | `K7t6.z1NZ` | func | `(i32 i32) -> ()` |
| 194 | `K7t6.LdWc` | func | `(i32 i32) -> (i32)` |
| 195 | `K7t6.QIjq` | func | `(i32 i32 i32 i32) -> ()` |
| 196 | `K7t6.O2p7` | func | `(i32 i32) -> ()` |
| 197 | `K7t6.Z0qe` | func | `(i32 i32 i32) -> ()` |
| 198 | `K7t6.TTdL` | func | `(i32 i32) -> (i32)` |
| 199 | `K7t6.KWa4` | func | `(i32) -> (i32)` |
| 200 | `K7t6.PyV5` | func | `(i32 i32) -> ()` |
| 201 | `K7t6.YFuE` | func | `(i32 i32) -> ()` |
| 202 | `K7t6.ZAUE` | func | `(i32 i32) -> ()` |
| 203 | `K7t6.j00t` | func | `(i32 i32) -> ()` |
| 204 | `K7t6.u72G` | func | `(i32 i32) -> ()` |
| 205 | `K7t6.qMzt` | func | `(i32 i32) -> ()` |
| 206 | `K7t6.mJjq` | func | `(i32 i32) -> ()` |
| 207 | `K7t6.oWaZ` | func | `(i32 i32) -> ()` |
| 208 | `K7t6.lHKu` | func | `(i32) -> (i32)` |
| 209 | `K7t6.h5KC` | func | `(i32 i32 i32) -> ()` |
| 210 | `K7t6.vCQD` | func | `(i32 i32) -> ()` |
| 211 | `K7t6.hV3X` | func | `(i32 i32 i32 i32) -> ()` |
| 212 | `K7t6.U7ox` | func | `(i32 i32) -> ()` |
| 213 | `K7t6.Rd3U` | func | `(i32) -> ()` |
| 214 | `K7t6.pown` | func | `(i32 i32) -> ()` |
| 215 | `K7t6.eCHH` | func | `(i32) -> (i32)` |
| 216 | `K7t6.Y1qR` | func | `(i32 i32 i32) -> ()` |
| 217 | `K7t6.R6Dk` | func | `(i32 i32) -> ()` |
| 218 | `K7t6.Rdlz` | func | `(i32 i32) -> ()` |
| 219 | `K7t6.K2Zh` | func | `(i32 i32) -> ()` |
| 220 | `K7t6.F22B` | func | `(i32 i32) -> ()` |
| 221 | `K7t6.x15T` | func | `(i32 i32) -> (i32)` |
| 222 | `K7t6.RRxc` | func | `(i32 i32) -> ()` |
| 223 | `K7t6.XYqA` | func | `(i32 i32) -> ()` |
| 224 | `K7t6.HUZj` | func | `(i32 i32) -> ()` |
| 225 | `K7t6.gEpJ` | func | `(i32 i32) -> ()` |
| 226 | `K7t6.t0dL` | func | `(i32 i32) -> ()` |
| 227 | `K7t6.MWsu` | func | `(i32 i32) -> ()` |
| 228 | `K7t6.NmrX` | func | `(i32 i32) -> ()` |
| 229 | `K7t6.ZxA3` | func | `(i32 i32 f64 f64) -> (i32)` |
| 230 | `K7t6.fjpz` | func | `(i32) -> (i32)` |
| 231 | `K7t6.SyNG` | func | `(i32) -> ()` |
| 232 | `K7t6.zEWX` | func | `(i32 f64) -> ()` |
| 233 | `K7t6.TcBY` | func | `(i32 i32) -> ()` |
| 234 | `K7t6.V1ns` | func | `(i32 i32) -> ()` |
| 235 | `K7t6.mA4r` | func | `(i32 i32 i32) -> ()` |
| 236 | `K7t6.GBSk` | func | `(i32 i32) -> (i32)` |
| 237 | `K7t6.HH2x` | func | `(i32 i32) -> ()` |
| 238 | `K7t6.kK5L` | func | `(i32 i32) -> ()` |
| 239 | `K7t6.qlum` | func | `(i32 i32) -> ()` |
| 240 | `K7t6.f2Kc` | func | `(i32 i32 i32) -> ()` |
| 241 | `K7t6.RtEe` | func | `(i32 i32) -> ()` |
| 242 | `K7t6.BOTS` | func | `(i32 i32) -> ()` |
| 243 | `K7t6.EBzE` | func | `(i32 i32) -> ()` |
| 244 | `K7t6.iQA2` | func | `(i32 i32 i32) -> ()` |
| 245 | `K7t6.kFeL` | func | `(i32 i32) -> ()` |
| 246 | `K7t6.HM1d` | func | `(i32 i32) -> ()` |
| 247 | `K7t6.faNA` | func | `(i32 i32 i32) -> ()` |
| 248 | `K7t6.s0It` | func | `(i32 i32) -> (i32)` |
| 249 | `K7t6.JX7h` | func | `(i32 i32) -> ()` |
| 250 | `K7t6.YAs0` | func | `(i32 i32 i32) -> ()` |
| 251 | `K7t6.nEz0` | func | `(i32 i32) -> ()` |
| 252 | `K7t6.Ulb3` | func | `(i32 f64) -> ()` |
| 253 | `K7t6.AGgO` | func | `(i32 i32) -> ()` |
| 254 | `K7t6.YVGo` | func | `(i32 f64) -> ()` |
| 255 | `K7t6.sR5i` | func | `(i32 i32 i32) -> ()` |
| 256 | `K7t6.kA8q` | func | `(i32 i32) -> ()` |
| 257 | `K7t6.Njxu` | func | `(i32 i32 i32) -> ()` |
| 258 | `K7t6.UpVs` | func | `(i32 i32) -> ()` |
| 259 | `K7t6.lNEY` | func | `(i32 i32) -> ()` |
| 260 | `K7t6.G3yL` | func | `(i32 i32) -> ()` |
| 261 | `K7t6.Cme9` | func | `(i32 i32 i32) -> ()` |
| 262 | `K7t6.A6cz` | func | `(i32 i32) -> ()` |
| 263 | `K7t6.fvFq` | func | `(i32 i32) -> ()` |
| 264 | `K7t6.qkvE` | func | `(i32 i32) -> ()` |
| 265 | `K7t6.DPya` | func | `(i32 i32) -> ()` |
| 266 | `K7t6.C4fV` | func | `(i32 f32) -> ()` |
| 267 | `K7t6.kQ3i` | func | `(i32 f32) -> ()` |
| 268 | `K7t6.CkNm` | func | `(i32 i32) -> ()` |
| 269 | `K7t6.RPmf` | func | `(i32 i32) -> ()` |
| 270 | `K7t6.YotT` | func | `(i32 i32) -> ()` |
| 271 | `K7t6.VVM5` | func | `(i32 i32) -> ()` |
| 272 | `K7t6.t6b9` | func | `(i32 i32) -> ()` |
| 273 | `K7t6.go0h` | func | `(i32 i32) -> ()` |
| 274 | `K7t6.EY8f` | func | `(i32 i32) -> ()` |
| 275 | `K7t6.eyTD` | func | `(i32 i32) -> ()` |
| 276 | `K7t6.vJX0` | func | `(i32 i32) -> ()` |
| 277 | `K7t6.FZB0` | func | `(i32 i32) -> ()` |
| 278 | `K7t6.lizl` | func | `(i32 i32) -> ()` |
| 279 | `K7t6.Ttct` | func | `(i32 i32) -> ()` |
| 280 | `K7t6.HTRn` | func | `(i32 i32) -> ()` |
| 281 | `K7t6.yqy6` | func | `(i32 i32) -> ()` |
| 282 | `K7t6.urAk` | func | `(i32 i32) -> ()` |
| 283 | `K7t6.tSQ8` | func | `(i32 i32) -> ()` |
| 284 | `K7t6.yZpc` | func | `(i32 i32) -> ()` |
| 285 | `K7t6.mei2` | func | `(i32 i32) -> ()` |
| 286 | `K7t6.z8dz` | func | `(i32 i32 i32) -> ()` |
| 287 | `K7t6.Yjby` | func | `(i32 i32 i32) -> ()` |
| 288 | `K7t6.Rrdb` | func | `(i32 i32) -> ()` |
| 289 | `K7t6.f0lg` | func | `(i32 i32) -> ()` |
| 290 | `K7t6.Ab1U` | func | `(i32 i32) -> ()` |
| 291 | `K7t6.mueu` | func | `(i32 i32) -> ()` |
| 292 | `K7t6.oijb` | func | `(i32 i32) -> ()` |
| 293 | `K7t6.BWgR` | func | `(i32 i32) -> ()` |
| 294 | `K7t6.elpY` | func | `(i32 i32) -> ()` |
| 295 | `K7t6.yknp` | func | `(i32 i32) -> ()` |
| 296 | `K7t6.j13M` | func | `(i32 i32) -> ()` |
| 297 | `K7t6.n9Ro` | func | `(i32 i32) -> ()` |
| 298 | `K7t6.GADo` | func | `(i32 i32) -> ()` |
| 299 | `K7t6.i5Ce` | func | `(i32 i32) -> (i32)` |
| 300 | `K7t6.Hxa0` | func | `(i32 i32) -> ()` |
| 301 | `K7t6.o6rs` | func | `(i32 i32 i32) -> ()` |
| 302 | `K7t6.z6L1` | func | `(i32 i32) -> ()` |
| 303 | `K7t6.i6rw` | func | `(i32 i32) -> ()` |
| 304 | `K7t6.c2BP` | func | `(i32 i32) -> ()` |
| 305 | `K7t6.Wl6o` | func | `(i32 i32 i32) -> ()` |
| 306 | `K7t6.J8ZL` | func | `(i32 i32) -> (i32)` |
| 307 | `K7t6.hlQv` | func | `(i32 i32 i32) -> ()` |
| 308 | `K7t6.m5tz` | func | `(i32 i32 i32) -> ()` |
| 309 | `K7t6.BLoD` | func | `(i32 i32) -> ()` |
| 310 | `K7t6.g7TZ` | func | `(i32 i32) -> ()` |
| 311 | `K7t6.qpJz` | func | `(i32 i32) -> ()` |
| 312 | `K7t6.SciD` | func | `(i32 i32) -> ()` |
| 313 | `K7t6.F1jm` | func | `(i32 i32) -> (i32)` |
| 314 | `K7t6.vk6K` | func | `(i32) -> (i32)` |
| 315 | `K7t6.EZOw` | func | `(i32) -> (i32)` |
| 316 | `K7t6.LbAG` | func | `(i32) -> (i32)` |
| 317 | `K7t6.KHZ4` | func | `(i32) -> (i32)` |
| 318 | `K7t6.rG0d` | func | `(i32) -> (i32)` |
| 319 | `K7t6.Sm8S` | func | `(i32) -> (i32)` |
| 320 | `K7t6.aZFM` | func | `(i32) -> (i32)` |
| 321 | `K7t6.ZEVe` | func | `(i32) -> (i32)` |
| 322 | `K7t6.Uljs` | func | `(i32) -> (i32)` |
| 323 | `K7t6.wXcy` | func | `(i32) -> (i32)` |
| 324 | `K7t6.brIi` | func | `(i32) -> (i32)` |
| 325 | `K7t6.RCgU` | func | `(i32) -> (i32)` |
| 326 | `K7t6.Svqh` | func | `(i32) -> (i32)` |
| 327 | `K7t6.YuZp` | func | `(i32) -> (i32)` |
| 328 | `K7t6.Dz4b` | func | `(i32) -> (f64)` |
| 329 | `K7t6.n0b9` | func | `(i32) -> (f64)` |
| 330 | `K7t6.mkZf` | func | `(i32) -> (i32)` |
| 331 | `K7t6.lwI5` | func | `(i32) -> (f64)` |
| 332 | `K7t6.vxfG` | func | `(i32) -> (i32)` |
| 333 | `K7t6.TcsO` | func | `(i32) -> (i32)` |
| 334 | `K7t6.is5i` | func | `(i32) -> (i32)` |
| 335 | `K7t6.YPRW` | func | `(i32) -> (i32)` |
| 336 | `K7t6.Ge09` | func | `(i32) -> (i32)` |
| 337 | `K7t6.OMJc` | func | `(i32) -> (i32)` |
| 338 | `K7t6.edQK` | func | `(i32) -> (i32)` |
| 339 | `K7t6.W5Wo` | func | `(i32) -> (i32)` |
| 340 | `K7t6.UY8b` | func | `(i32) -> (i32)` |
| 341 | `K7t6.u0NA` | func | `(i32) -> (i32)` |
| 342 | `K7t6.Utl2` | func | `(i32) -> (i32)` |
| 343 | `K7t6.m7wy` | func | `(i32) -> (i32)` |
| 344 | `K7t6.cvhE` | func | `(i32) -> (i32)` |
| 345 | `K7t6.R4dk` | func | `(i32 i32 i32) -> (i32)` |
| 346 | `K7t6.XJ0J` | func | `() -> (i32)` |
| 347 | `K7t6.bxbd` | func | `(i32 i32) -> ()` |
| 348 | `K7t6.LA9r` | func | `(i32 i32 i32) -> ()` |
| 349 | `K7t6.ZTzu` | func | `(i32 i32 i32) -> ()` |
| 350 | `K7t6.A6fM` | func | `(i32 i32) -> (i32)` |
| 351 | `K7t6.QdDD` | func | `(i32) -> (i32)` |
| 352 | `K7t6.qrLR` | func | `(i32 i32 i32) -> (i32)` |
| 353 | `K7t6.Q6o9` | func | `(i32) -> ()` |
| 354 | `K7t6.Ph92` | func | `(i32) -> (i32)` |
| 355 | `K7t6.Hd0v` | func | `(i32 i32) -> ()` |
| 356 | `K7t6.ZFNs` | func | `(i32) -> (i32)` |
| 357 | `K7t6.dH7O` | func | `(i32) -> (i32)` |
| 358 | `K7t6.WvKf` | func | `(i32) -> (i32)` |
| 359 | `K7t6.rHfU` | func | `(i32) -> (i32)` |
| 360 | `K7t6.bd42` | func | `(i32) -> (i32)` |
| 361 | `K7t6.fSq7` | func | `(i32 i32) -> ()` |
| 362 | `K7t6.oQ0g` | func | `(i32 i32) -> ()` |
| 363 | `K7t6.W0bE` | func | `(i32 i32) -> ()` |
| 364 | `K7t6.Wf8m` | func | `(i32 i32) -> ()` |
| 365 | `K7t6.hmwi` | func | `(i32 i32) -> ()` |
| 366 | `K7t6.Ld7f` | func | `(i32 i32) -> ()` |
| 367 | `K7t6.ZJSS` | func | `(i32 i32) -> ()` |
| 368 | `K7t6.jOdu` | func | `(i32 i32 i32) -> ()` |
| 369 | `K7t6.hnlb` | func | `(i32 i32) -> ()` |
| 370 | `K7t6.e1zA` | func | `(i32 i32) -> (i32)` |
| 371 | `K7t6.VADP` | func | `(i32) -> (i32)` |
| 372 | `K7t6.o0oa` | func | `(i32) -> (i32)` |
| 373 | `K7t6.NTif` | func | `(i32 i32) -> ()` |
| 374 | `K7t6.q5Dp` | func | `(i32) -> (i32)` |
| 375 | `K7t6.mmA4` | func | `(i32 f64 f64) -> (i32)` |
| 376 | `K7t6.wzcd` | func | `(i32 i32 i32) -> (i32)` |
| 377 | `K7t6.nFZA` | func | `(i32 i32) -> ()` |
| 378 | `K7t6.wiV1` | func | `(i32) -> (i32)` |
| 379 | `K7t6.tjsK` | func | `(i32) -> (i32)` |
| 380 | `K7t6.uhUw` | func | `(i32) -> (i32)` |
| 381 | `K7t6.YsIS` | func | `(i32) -> (i32)` |
| 382 | `K7t6.SutE` | func | `(i32) -> (i32)` |
| 383 | `K7t6.I7je` | func | `(i32) -> (i32)` |
| 384 | `K7t6.lJ5x` | func | `(i32 i32) -> ()` |
| 385 | `K7t6.hCEm` | func | `(i32 i32) -> (i32)` |
| 386 | `K7t6.r4Yb` | func | `(i32 i32) -> (i32)` |
| 387 | `K7t6.vF4W` | func | `(i32 i32) -> (i32)` |
| 388 | `K7t6.DgTy` | func | `(i32 i32) -> (i32)` |
| 389 | `K7t6.KxYP` | func | `(i32 i32) -> (i32)` |
| 390 | `K7t6.bt2K` | func | `(i32 i32) -> (i32)` |
| 391 | `K7t6.dKig` | func | `(f64) -> (i32)` |
| 392 | `K7t6.GsQ7` | func | `(i32 i32) -> (i32)` |
| 393 | `K7t6.o43q` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `ISsz` | func | 1662 | `(i32 i32) -> (i32)` |
| `XrBd` | func | 2702 | `(i32) -> (i32)` |
| `VMvV` | func | 2718 | `(i32 i32) -> ()` |
| `mCj4` | func | 973 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ytD6` | func | 2466 | `(i32 f64) -> (i32)` |
| `vNUi` | func | 1033 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `OFsy` | func | 2710 | `(i32) -> (i32)` |
| `JMJT` | func | 3274 | `(i32 i32) -> (i32 i32)` |
| `zXk0` | func | 1675 | `(i32 i32) -> (i32)` |
| `RxEI` | func | 2632 | `(i32) -> (i32)` |
| `Kn5j` | func | 864 | `(i32 i32 i32 i32) -> (i32)` |
| `U8Mn` | func | 2126 | `(i32) -> (i32)` |
| `n5P1` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `nIYU` | func | 883 | `(i32 i32 i32) -> (i32)` |
| `ORv5` | func | 2687 | `(i32) -> (i32)` |
| `Y3uX` | func | 3397 | `(i32 i32 i32) -> ()` |
| `qiez` | func | 2182 | `(i32 i32) -> ()` |
| `PbSF` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `Gyqt` | func | 2733 | `(i32 i32) -> (i32)` |
| `Antg` | func | 1411 | `(i32 i32 i32) -> (i32)` |
| `ZTon` | func | 2002 | `() -> (i32)` |
| `WujJ` | func | 2726 | `(i32) -> (i32)` |
| `IyL7` | func | 2743 | `(i32) -> (i32)` |
| `eiv9` | func | 2213 | `(i32 f64) -> (i32)` |
| `cdVr` | func | 2144 | `(i32) -> (i32)` |
| `TlIL` | func | 2589 | `(i32 i32) -> (i32)` |
| `ewdd` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `AXHG` | func | 2229 | `(i32 f64 f64 f64) -> (i32)` |
| `Q5So` | func | 3304 | `() -> (i32 i32)` |
| `zu7Y` | func | 1991 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `BVmI` | func | 3288 | `(i32) -> (i32 i32)` |
| `vMA2` | func | 3458 | `(i32) -> ()` |
| `d84u` | func | 538 | `(i32 f64 i32) -> (i32)` |
| `zP5u` | func | 2771 | `(i32 i32) -> ()` |
| `phhD` | func | 2725 | `(i32 i32) -> ()` |
| `bfGQ` | func | 2338 | `(i32 f64) -> (i32)` |
| `bulK` | func | 2575 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `S3E8` | func | 1937 | `(i32 i32) -> (i32)` |
| `IFTs` | func | 1835 | `(i32) -> ()` |
| `u9uf` | func | 2791 | `() -> (i32)` |
| `v6eu` | func | 2724 | `(i32) -> (i32)` |
| `bUef` | func | 2549 | `(i32 i32) -> (i32)` |
| `r5ii` | func | 3236 | `(i32 i32) -> (i32)` |
| `d6h7` | func | 2465 | `(i32 i32) -> ()` |
| `Qpgp` | func | 867 | `(i32) -> (i32)` |
| `pqNu` | func | 1694 | `(i32 f64) -> (f64)` |
| `L6ET` | func | 832 | `(i32 i32) -> (i32)` |
| `v4zJ` | global | 2 | `` |
| `Rq35` | func | 2009 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `iNNf` | func | 2686 | `(i32 i32) -> ()` |
| `HWJY` | func | 1548 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `VU0r` | func | 1542 | `(i32 f64 f64) -> (i32)` |
| `j4tf` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `sosd` | func | 3291 | `(i32) -> (i32 i32)` |
| `RO4H` | func | 3306 | `() -> (i32 i32)` |
| `Ujjx` | global | 1 | `` |
| `q4gz` | func | 2654 | `(i32) -> (i32)` |
| `KUd9` | func | 2704 | `(i32) -> (i32)` |
| `db2v` | func | 2827 | `() -> (i32)` |
| `Dutl` | func | 3249 | `(i32 i32) -> ()` |
| `dSZ2` | func | 3329 | `(i32 i32 i32 i32) -> ()` |
| `BD8X` | func | 3087 | `(i32) -> (i32)` |
| `kJ8P` | func | 2603 | `(i32 i32 i32 i32) -> (i32)` |
| `hZVL` | func | 1431 | `(i32) -> (i32)` |
| `WKL6` | func | 686 | `(i32 i32 i32) -> (i32)` |
| `EJFk` | func | 1649 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uar7` | func | 1490 | `(i32 i32 i32) -> (i32)` |
| `Qc51` | func | 2272 | `(i32 i32) -> (i32)` |
| `tsvi` | func | 1369 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `vJtj` | func | 3276 | `(i32 i32) -> (i32 i32)` |
| `WR1y` | func | 2734 | `(i32 i32) -> (i32)` |
| `izRu` | func | 2806 | `(i32) -> ()` |
| `SPus` | func | 3406 | `(i32) -> ()` |
| `RMHB` | func | 3453 | `() -> (f64)` |
| `vloA` | func | 3478 | `(f64) -> (f64)` |
| `OceX` | func | 1439 | `(i32) -> (i32)` |
| `p2t8` | func | 3338 | `(i32 i32 i32) -> (i32)` |
| `q9xT` | func | 1655 | `(i32 i32 i32 i32) -> (i32)` |
| `zKTG` | func | 3243 | `(i32 i32 i32 i32) -> (i32)` |
| `wpYH` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `VKDO` | func | 1416 | `(i32 i32 i32) -> ()` |
| `dsEf` | func | 1691 | `(i32 i32) -> (i32)` |
| `fev2` | func | 2080 | `(i32) -> ()` |
| `Jqcg` | func | 3340 | `(i32 i32 i32) -> ()` |
| `cDSr` | func | 3024 | `(i32) -> (i32)` |
| `ZAve` | func | 2411 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sXos` | func | 730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `B39k` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `bTQB` | func | 1597 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `O0V0` | func | 1705 | `(i32 i32 i32) -> (i32)` |
| `vZk7` | func | 1898 | `(i32) -> (i32)` |
| `m8gn` | func | 2732 | `(i32) -> (i32)` |
| `Z26P` | func | 3305 | `() -> (i32 i32)` |
| `mvBq` | func | 3292 | `(i32) -> (i32 i32)` |
| `exaC` | func | 3493 | `(i32) -> ()` |
| `AQOR` | func | 2719 | `(i32) -> ()` |
| `E8Bu` | func | 3289 | `(i32) -> (i32 i32)` |
| `YJWT` | func | 1725 | `(i32 i32 i32 i32) -> (i32)` |
| `LvuM` | func | 2552 | `(i32 i32) -> (i32)` |
| `r1it` | func | 1692 | `(i32 i32) -> (i32)` |
| `JhuQ` | func | 3483 | `() -> (i32)` |
| `Sgd3` | func | 2529 | `(i32 i32 i32 i32) -> ()` |
| `j3GT` | func | 2742 | `(i32) -> (i32)` |
| `dytZ` | func | 788 | `(i32 i32) -> (i32)` |
| `hdUC` | func | 3015 | `(i32) -> (i32)` |
| `f9MM` | func | 2550 | `(i32 i32) -> (i32)` |
| `ppCl` | func | 3482 | `() -> (i32)` |
| `MXRr` | func | 2247 | `(i32 i32) -> ()` |
| `YveU` | func | 2551 | `(i32 i32) -> (i32)` |
| `DNvF` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `hqFA` | func | 2707 | `(i32) -> (i32)` |
| `rDgn` | func | 3408 | `() -> ()` |
| `H4b7` | func | 2026 | `(i32 i32 i32 i32) -> (i32)` |
| `LmrN` | func | 3275 | `(i32 i32) -> (i32 i32)` |
| `Lxhb` | func | 1362 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `lHgS` | func | 2790 | `(i32) -> ()` |
| `VfTz` | func | 3041 | `(i32) -> (i32)` |
| `pNZQ` | func | 1758 | `(i32 i32) -> (i32)` |
| `w834` | func | 3216 | `() -> ()` |
| `yDc3` | func | 800 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `y4l4` | func | 2701 | `(i32) -> (f64)` |
| `DbX2` | func | 1319 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ieF9` | func | 1608 | `(i32) -> (i32)` |
| `mXP6` | func | 3287 | `(i32) -> (i32 i32)` |
| `ab04` | func | 3063 | `(i32) -> ()` |
| `Ta2r` | func | 2896 | `(i32 i32) -> ()` |
| `kw5E` | func | 1392 | `(i32 i32) -> (i32)` |
| `NPze` | func | 1773 | `(i32 f64 f64 f64) -> (i32)` |
| `UK3R` | func | 806 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `VM19` | func | 1011 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `fyGF` | func | 2348 | `(i32 i32) -> (i32)` |
| `PmA1` | func | 1604 | `() -> (i32)` |
| `UkFm` | func | 1363 | `(i32 i32 i32 i32) -> (i32)` |
| `DwDJ` | func | 1045 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `v2wa` | func | 2705 | `(i32) -> (i32)` |
| `MDqD` | func | 1569 | `(i32 i32) -> (i32)` |
| `RjE6` | func | 1257 | `(i32 i32) -> (i32)` |
| `aKlf` | func | 2910 | `(i32 i32) -> ()` |
| `JjkS` | func | 2145 | `(i32 i32 i32 i32) -> ()` |
| `QSS3` | func | 1923 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oQCZ` | func | 1874 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `m2sL` | func | 3457 | `(i32) -> (i32)` |
| `EOXD` | func | 2494 | `(i32 i32) -> ()` |
| `TYoE` | func | 3266 | `(i32 i32 i32) -> (i32 i32)` |
| `n7lV` | func | 2049 | `(i32 i32 f64 f64 f64) -> ()` |
| `zNpe` | func | 3367 | `() -> (i32)` |
| `jkjC` | func | 1769 | `(i32 i32) -> ()` |
| `CfrR` | func | 3290 | `(i32) -> (i32 i32)` |
| `tZgA` | func | 1450 | `(i32 i32) -> (i32)` |
| `As4I` | func | 1477 | `(i32 i32) -> (i32)` |
| `oufh` | func | 1629 | `(i32 i32 i32 i32) -> ()` |
| `YDFB` | func | 1541 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `uqcW` | func | 2073 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `nvFb` | func | 2055 | `(i32 i32) -> ()` |
| `qAiP` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `scCt` | func | 1808 | `(i32 i32 i32 i32) -> (i32)` |
| `Rrin` | func | 3052 | `(i32) -> (i32)` |
| `ljGc` | func | 1917 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PINZ` | func | 1474 | `(i32) -> ()` |
| `nsVO` | func | 3267 | `(i32 i32 i32) -> (i32 i32)` |
| `DudX` | func | 2703 | `(i32) -> (i32)` |
| `M6Vq` | func | 1258 | `(i32 i32) -> ()` |
| `ucYw` | func | 2741 | `(i32) -> (i32)` |
| `FOxW` | func | 2826 | `(i32 i32) -> ()` |
| `vbKn` | func | 1012 | `(i32 i32) -> (i32)` |
| `VEuW` | func | 2706 | `(i32) -> (i32)` |
| `hTtW` | func | 2388 | `(i32 i32) -> (i32)` |
| `YmlS` | func | 2709 | `(i32) -> (i32)` |
| `nYiP` | func | 2708 | `(i32) -> (i32)` |
| `uaq2` | func | 2723 | `(i32) -> (i32)` |
| `aYB4` | func | 2066 | `(i32 i32) -> (i32)` |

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
