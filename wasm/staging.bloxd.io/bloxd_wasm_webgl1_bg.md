# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `dgk76.0ac415f8` · analyzed 2026-12-21T13:26:07+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.cb8b9245774a17684c8a.wasm
> 5,321,678 bytes (5.1 MB) · sha256 `57c35e645e7655ac…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `321d01583644bf65.11355` → `5100686043a015a0.11355` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/179 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,137 / 288 |
| Exports / imports | 179 / 289 |
| Code bytes (function bodies) | 4,381,984 (4.2 MB) |
| Total local variables | 33,435 |
| Instructions (scanable bodies) | 2,052,756 |
| Data segments / bytes | 4,350 / 887,371 |
| Element segments / entries | 1 / 785 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `5100686043a015a0.11355` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,605 | 187 |
| 2 | import | 3,474 | 289 |
| 3 | function | 3,198 | 3137 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,433 | 179 |
| 9 | element | 1,577 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,387,757 | 3137 |
| 11 | data | 922,530 | 4350 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

289 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `LJFM.xC5G` | memory | `[128..14648]` |
| 0 | `LJFM.S5oO` | func | `(i32) -> (f64)` |
| 1 | `LJFM.Qx3K` | func | `(i32) -> (i32)` |
| 2 | `LJFM.j4Xb` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `LJFM.FI78` | func | `(i32) -> (i32)` |
| 4 | `LJFM.uPJz` | func | `(i32) -> ()` |
| 5 | `LJFM.Hmmk` | func | `(i32 i32) -> ()` |
| 6 | `LJFM.MNS9` | func | `(i32 i32) -> ()` |
| 7 | `LJFM.E1j7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `LJFM.Iiqi` | func | `(i32 i32) -> (i32)` |
| 9 | `LJFM.KXqY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `LJFM.l0ml` | func | `(i32 i32) -> (i32)` |
| 11 | `LJFM.GO2m` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `LJFM.Yjw4` | func | `(i32) -> (i32)` |
| 13 | `LJFM.wnWu` | func | `(i32 i32) -> (i32)` |
| 14 | `LJFM.itj2` | func | `(i32 i32) -> (i32)` |
| 15 | `LJFM.W5Sd` | func | `(i32 i32) -> ()` |
| 16 | `LJFM.V6Mc` | func | `(i32) -> (i32)` |
| 17 | `LJFM.D5vi` | func | `(i32) -> (i32)` |
| 18 | `LJFM.BSxx` | func | `(i32) -> (i32)` |
| 19 | `LJFM.fZpv` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `LJFM.GLpz` | func | `(i32) -> ()` |
| 21 | `LJFM.uS0J` | func | `(i32 i32) -> ()` |
| 22 | `LJFM.Z60T` | func | `(i32 i32) -> ()` |
| 23 | `LJFM.jMWu` | func | `(i32 i32) -> (i32)` |
| 24 | `LJFM.jF44` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `LJFM.i23q` | func | `(i32) -> (i32)` |
| 26 | `LJFM.GnAN` | func | `() -> (f64)` |
| 27 | `LJFM.vskJ` | func | `(i32 i32) -> ()` |
| 28 | `LJFM.D8TA` | func | `(i32) -> (i32)` |
| 29 | `LJFM.ZrJY` | func | `(i32) -> (i32)` |
| 30 | `LJFM.r4NH` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `LJFM.vIna` | func | `(i32) -> (i32)` |
| 32 | `LJFM.SAh5` | func | `(i32) -> (i32)` |
| 33 | `LJFM.vk9d` | func | `(i32) -> (i32)` |
| 34 | `LJFM.rvR1` | func | `(i32 i32) -> (i32)` |
| 35 | `LJFM.deYp` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `LJFM.q3Yf` | func | `(i32) -> (i32)` |
| 37 | `LJFM.CFnk` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `LJFM.lal2` | func | `(i32) -> (i32)` |
| 39 | `LJFM.cNvy` | func | `(i32 i32) -> ()` |
| 40 | `LJFM.RnZV` | func | `(i32 i32) -> (i32)` |
| 41 | `LJFM.f3Nf` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `LJFM.ImGD` | func | `(i32) -> (i32)` |
| 43 | `LJFM.OiWG` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `LJFM.LOpv` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `LJFM.V1Ya` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `LJFM.MTa2` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `LJFM.S1KO` | func | `() -> (i32)` |
| 48 | `LJFM.jlin` | func | `(i32) -> ()` |
| 49 | `LJFM.h3rA` | func | `(i32 i32 i32) -> ()` |
| 50 | `LJFM.hEvL` | func | `(i32 i32) -> ()` |
| 51 | `LJFM.Kjdr` | func | `(i32 i32) -> ()` |
| 52 | `LJFM.f5K3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `LJFM.b5PO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `LJFM.Xyvl` | func | `(i32 f32 f32) -> ()` |
| 55 | `LJFM.YTL8` | func | `(i32 f32 f32) -> ()` |
| 56 | `LJFM.mGO8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `LJFM.Rjsb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `LJFM.b8Qu` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `LJFM.CWDg` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `LJFM.L25R` | func | `(i32 i32 i32) -> ()` |
| 61 | `LJFM.Vcsj` | func | `(i32 i32 i32) -> ()` |
| 62 | `LJFM.Ddfo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `LJFM.v34A` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `LJFM.yJqS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `LJFM.qkj2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `LJFM.F8uA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `LJFM.GLPS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `LJFM.ptxt` | func | `(i32) -> (i32)` |
| 69 | `LJFM.P4Rc` | func | `(i32) -> ()` |
| 70 | `LJFM.bHRh` | func | `(i32) -> (i32)` |
| 71 | `LJFM.H2T2` | func | `(i32 i32) -> (i32)` |
| 72 | `LJFM.t6wP` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `LJFM.u5tc` | func | `(i32 i32 i32) -> ()` |
| 74 | `LJFM.xNfo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `LJFM.XidU` | func | `() -> (f64)` |
| 76 | `LJFM.jNTE` | func | `() -> (f64)` |
| 77 | `LJFM.NXoU` | func | `(i32 i32) -> ()` |
| 78 | `LJFM.PGwV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `LJFM.wZj3` | func | `(i32 i32 i32) -> ()` |
| 80 | `LJFM.c8cv` | func | `(i32 i32 i32) -> ()` |
| 81 | `LJFM.PRyu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `LJFM.MYAV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `LJFM.a9nN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `LJFM.pm39` | func | `(i32 i32) -> ()` |
| 85 | `LJFM.fnFd` | func | `(i32 i32) -> ()` |
| 86 | `LJFM.SFNd` | func | `(i32 i32 i32) -> ()` |
| 87 | `LJFM.oCcB` | func | `(i32 i32 i32) -> ()` |
| 88 | `LJFM.wcyA` | func | `(i32) -> (i32)` |
| 89 | `LJFM.zuAE` | func | `(i32 i32) -> ()` |
| 90 | `LJFM.f6Q3` | func | `(i32 i32) -> ()` |
| 91 | `LJFM.qWff` | func | `(i32 i32 i32) -> ()` |
| 92 | `LJFM.HxHH` | func | `(i32 i32 i32) -> ()` |
| 93 | `LJFM.ciJ3` | func | `(i32) -> (i32)` |
| 94 | `LJFM.jEQL` | func | `(i32) -> (i32)` |
| 95 | `LJFM.QqC4` | func | `(i32 i32) -> (i32)` |
| 96 | `LJFM.PgYr` | func | `(i32 i32) -> (i32)` |
| 97 | `LJFM.wGtj` | func | `(i32 i32) -> ()` |
| 98 | `LJFM.Vv2l` | func | `(i32 i32) -> ()` |
| 99 | `LJFM.E7a9` | func | `(i32 i32 i32) -> ()` |
| 100 | `LJFM.Tk7s` | func | `(i32 i32 i32) -> ()` |
| 101 | `LJFM.SJ59` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `LJFM.zQSC` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `LJFM.C7GT` | func | `(i32 i32 f32) -> ()` |
| 104 | `LJFM.BO2Z` | func | `(i32 i32 f32) -> ()` |
| 105 | `LJFM.oNxG` | func | `(i32 i32 i32) -> ()` |
| 106 | `LJFM.fL1K` | func | `(i32 i32 i32) -> ()` |
| 107 | `LJFM.CFTc` | func | `(i32 i32 i32) -> ()` |
| 108 | `LJFM.hhch` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `LJFM.RP8e` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `LJFM.J0AQ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `LJFM.uiIT` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `LJFM.xQ3x` | func | `(i32 i32) -> ()` |
| 113 | `LJFM.HaXJ` | func | `(i32 i32) -> ()` |
| 114 | `LJFM.CNsU` | func | `(i32 i32) -> ()` |
| 115 | `LJFM.mMN0` | func | `(i32 i32) -> ()` |
| 116 | `LJFM.tE3Z` | func | `(i32) -> (i32)` |
| 117 | `LJFM.Dq5R` | func | `(i32) -> (i32)` |
| 118 | `LJFM.kF9h` | func | `(i32) -> (i32)` |
| 119 | `LJFM.e4l7` | func | `(i32) -> (i32)` |
| 120 | `LJFM.lmcF` | func | `(i32 i32) -> ()` |
| 121 | `LJFM.mZeY` | func | `(i32 i32) -> ()` |
| 122 | `LJFM.IsYi` | func | `(i32 i32) -> ()` |
| 123 | `LJFM.zz23` | func | `(i32 i32) -> ()` |
| 124 | `LJFM.QSlT` | func | `(i32 i32) -> (i32)` |
| 125 | `LJFM.jpXq` | func | `(i32 i32) -> (i32)` |
| 126 | `LJFM.baop` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `LJFM.AqEP` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `LJFM.NK40` | func | `(i32) -> (i32)` |
| 129 | `LJFM.snzp` | func | `(i32) -> (i32)` |
| 130 | `LJFM.fQKZ` | func | `(i32 i32) -> ()` |
| 131 | `LJFM.KOV3` | func | `(i32 i32) -> ()` |
| 132 | `LJFM.MRAp` | func | `(i32) -> (i32)` |
| 133 | `LJFM.TCeT` | func | `(i32) -> (i32)` |
| 134 | `LJFM.diY0` | func | `(i32) -> (i32)` |
| 135 | `LJFM.sC6N` | func | `(i32 i32) -> ()` |
| 136 | `LJFM.OMTe` | func | `(i32 i32) -> ()` |
| 137 | `LJFM.R2qL` | func | `(i32 i32 i32) -> ()` |
| 138 | `LJFM.ycvR` | func | `(i32 i32 i32) -> ()` |
| 139 | `LJFM.Mf9M` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `LJFM.DMRQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `LJFM.LFAO` | func | `(i32 i32) -> ()` |
| 142 | `LJFM.jto4` | func | `(i32 i32 i32) -> ()` |
| 143 | `LJFM.MwEi` | func | `(i32 i32 i32) -> ()` |
| 144 | `LJFM.dx6w` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `LJFM.gR6y` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `LJFM.v7A3` | func | `(i32 i32 i32) -> ()` |
| 147 | `LJFM.J7Pa` | func | `(i32 i32 i32) -> ()` |
| 148 | `LJFM.U6b4` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `LJFM.iDFz` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `LJFM.ufHI` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `LJFM.dkjj` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `LJFM.DItq` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `LJFM.VHEa` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `LJFM.XSjS` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `LJFM.ig8r` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `LJFM.H4r0` | func | `(i32) -> (i32)` |
| 157 | `LJFM.FawR` | func | `(i32) -> (i32)` |
| 158 | `LJFM.LduI` | func | `(i32) -> (i32)` |
| 159 | `LJFM.jr3Z` | func | `(i32) -> (i32)` |
| 160 | `LJFM.YKRR` | func | `() -> (i32)` |
| 161 | `LJFM.hWQw` | func | `() -> (i32)` |
| 162 | `LJFM.Un6j` | func | `() -> (i32)` |
| 163 | `LJFM.ZSmd` | func | `() -> (i32)` |
| 164 | `LJFM.JdY5` | func | `(i32 i32) -> (i32)` |
| 165 | `LJFM.kyeq` | func | `(i32) -> ()` |
| 166 | `LJFM.DF2h` | func | `(i32 i32) -> (i32)` |
| 167 | `LJFM.eTBk` | func | `(i32) -> (i32)` |
| 168 | `LJFM.w92F` | func | `(i32) -> (i32)` |
| 169 | `LJFM.RZH2` | func | `(i32 i32) -> ()` |
| 170 | `LJFM.FB1p` | func | `(i32) -> (i32)` |
| 171 | `LJFM.tCu3` | func | `(i32 i32) -> ()` |
| 172 | `LJFM.nr6G` | func | `(i32) -> (i32)` |
| 173 | `LJFM.QId5` | func | `(i32) -> (i32)` |
| 174 | `LJFM.U4Rv` | func | `(i32) -> ()` |
| 175 | `LJFM.QUtr` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `LJFM.LTi9` | func | `(i32) -> (i32)` |
| 177 | `LJFM.kKbo` | func | `(i32) -> (i32)` |
| 178 | `LJFM.NOi4` | func | `(i32 i32) -> (i32)` |
| 179 | `LJFM.OxhO` | func | `(i32 i32 i32) -> (i32)` |
| 180 | `LJFM.JyuD` | func | `(i32 i32 i32) -> (i32)` |
| 181 | `LJFM.RtE4` | func | `(i32) -> (i32)` |
| 182 | `LJFM.Wd1E` | func | `(i32) -> (i32)` |
| 183 | `LJFM.bieB` | func | `(i32) -> (i32)` |
| 184 | `LJFM.xfWZ` | func | `(i32 i32 i32 i32) -> ()` |
| 185 | `LJFM.DaN4` | func | `(i32 i32 i32 i32) -> ()` |
| 186 | `LJFM.CJx4` | func | `(i32) -> ()` |
| 187 | `LJFM.VMWM` | func | `(i32 i32) -> ()` |
| 188 | `LJFM.YvCm` | func | `(i32 i32 i32) -> ()` |
| 189 | `LJFM.XVtT` | func | `(i32 i32) -> ()` |
| 190 | `LJFM.PePn` | func | `(i32 i32 i32) -> ()` |
| 191 | `LJFM.qjKe` | func | `(i32 i32) -> ()` |
| 192 | `LJFM.wLVa` | func | `(i32 i32) -> ()` |
| 193 | `LJFM.w1pd` | func | `(i32 i32) -> ()` |
| 194 | `LJFM.axlj` | func | `(i32 i32) -> ()` |
| 195 | `LJFM.msGi` | func | `(i32) -> (i32)` |
| 196 | `LJFM.OzmI` | func | `(i32 i32) -> (i32)` |
| 197 | `LJFM.zhMF` | func | `(i32) -> ()` |
| 198 | `LJFM.Tdqf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `LJFM.Q7pf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `LJFM.Oy0T` | func | `(i32 i32) -> ()` |
| 201 | `LJFM.XaLk` | func | `(i32 i32) -> ()` |
| 202 | `LJFM.LyDc` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `LJFM.gXcN` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `LJFM.VNqf` | func | `(i32 f32) -> ()` |
| 205 | `LJFM.I4HT` | func | `(i32 f32) -> ()` |
| 206 | `LJFM.ALqf` | func | `(i32 i32) -> ()` |
| 207 | `LJFM.cdFB` | func | `(i32 i32) -> ()` |
| 208 | `LJFM.WWKY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `LJFM.voDs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `LJFM.byLh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `LJFM.bikP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `LJFM.mQ70` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `LJFM.hpqD` | func | `(i32) -> (i32)` |
| 214 | `LJFM.OsP5` | func | `(i32) -> (i32)` |
| 215 | `LJFM.X5ye` | func | `(i32 i32 i32) -> ()` |
| 216 | `LJFM.nKII` | func | `(i32 i32 i32) -> ()` |
| 217 | `LJFM.fXOg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `LJFM.vaIp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `LJFM.JEFb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `LJFM.LxHl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `LJFM.AFOd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `LJFM.pNhr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `LJFM.vvrg` | func | `(i32 i32) -> ()` |
| 224 | `LJFM.ADYf` | func | `(i32 i32) -> ()` |
| 225 | `LJFM.S2Hz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `LJFM.UP8U` | func | `(i32 i32 i32 f32) -> ()` |
| 227 | `LJFM.rv21` | func | `(i32 i32 i32 f32) -> ()` |
| 228 | `LJFM.JekR` | func | `(i32 i32) -> ()` |
| 229 | `LJFM.NxdG` | func | `(i32 i32) -> ()` |
| 230 | `LJFM.yNfx` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `LJFM.uWXC` | func | `(i32) -> (i32)` |
| 232 | `LJFM.q51X` | func | `(i32) -> (i32)` |
| 233 | `LJFM.CyJ0` | func | `(i32 i32) -> ()` |
| 234 | `LJFM.nytT` | func | `(i32 i32 i32) -> (i32)` |
| 235 | `LJFM.OIpa` | func | `(i32 i32) -> ()` |
| 236 | `LJFM.lgdx` | func | `(i32 i32) -> ()` |
| 237 | `LJFM.Aqv0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 238 | `LJFM.KaWF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 239 | `LJFM.gzmu` | func | `(i32 i32 i32) -> ()` |
| 240 | `LJFM.UMjW` | func | `(i32 i32 i32) -> ()` |
| 241 | `LJFM.Ftiy` | func | `(i32 i32) -> ()` |
| 242 | `LJFM.URYk` | func | `(i32 i32) -> ()` |
| 243 | `LJFM.arhh` | func | `(i32 i32) -> ()` |
| 244 | `LJFM.sig3` | func | `(i32 i32) -> ()` |
| 245 | `LJFM.lyge` | func | `(i32 i32) -> ()` |
| 246 | `LJFM.tC6O` | func | `(i32 i32) -> ()` |
| 247 | `LJFM.ZBEX` | func | `(i32 f32 f32) -> ()` |
| 248 | `LJFM.pWW6` | func | `(i32 f32 f32) -> ()` |
| 249 | `LJFM.cjxR` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `LJFM.pDJD` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `LJFM.GHrI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `LJFM.BTee` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 253 | `LJFM.nvrn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 254 | `LJFM.LfAL` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 255 | `LJFM.Dv6b` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 256 | `LJFM.Vsk2` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `LJFM.GlhH` | func | `(i32 i32 i32 i32) -> ()` |
| 258 | `LJFM.hNyl` | func | `(i32 i32) -> ()` |
| 259 | `LJFM.TxVB` | func | `(i32 i32) -> ()` |
| 260 | `LJFM.psD4` | func | `(i32 i32) -> ()` |
| 261 | `LJFM.wunj` | func | `(i32 i32) -> ()` |
| 262 | `LJFM.urxw` | func | `(i32 i32) -> ()` |
| 263 | `LJFM.fJhh` | func | `(i32 i32) -> ()` |
| 264 | `LJFM.a1Y5` | func | `(i32 i32) -> ()` |
| 265 | `LJFM.soE9` | func | `(i32 i32) -> ()` |
| 266 | `LJFM.xZ5y` | func | `(i32) -> (i32)` |
| 267 | `LJFM.EYwv` | func | `(i32) -> (i32)` |
| 268 | `LJFM.Nap6` | func | `(i32) -> (i32)` |
| 269 | `LJFM.sEYs` | func | `(i32) -> (i32)` |
| 270 | `LJFM.VOye` | func | `(i32) -> ()` |
| 271 | `LJFM.wCfF` | func | `(i32 i32 i32 i32) -> ()` |
| 272 | `LJFM.Ks3H` | func | `(i32) -> ()` |
| 273 | `LJFM.atx2` | func | `(i32) -> (i32)` |
| 274 | `LJFM.xH0s` | func | `(i32) -> (i32)` |
| 275 | `LJFM.euUy` | func | `(i32 i32) -> ()` |
| 276 | `LJFM.Qdi6` | func | `(i32) -> ()` |
| 277 | `LJFM.h8ja` | func | `(i32 i32) -> ()` |
| 278 | `LJFM.WFot` | func | `(i32) -> (i32)` |
| 279 | `LJFM.a6J4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `LJFM.fjZ7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `LJFM.Ac4I` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `LJFM.RPNq` | func | `(i32 i32) -> (i32)` |
| 283 | `LJFM.STQi` | func | `(i32 i32) -> (i32)` |
| 284 | `LJFM.Mnmt` | func | `(i32 i32) -> (i32)` |
| 285 | `LJFM.TB6s` | func | `(f64) -> (i32)` |
| 286 | `LJFM.z0fh` | func | `(i32 i32) -> (i32)` |
| 287 | `LJFM.faYp` | func | `(i32 i32) -> (i32)` |

## Exports

179 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `sg00` | func | 3400 | `() -> (i32)` |
| `yQFZ` | func | 2668 | `(i32) -> (i32)` |
| `x6le` | func | 695 | `(i32 i32) -> (i32)` |
| `KNFW` | func | 1605 | `(i32 i32) -> (i32)` |
| `Udrc` | func | 2634 | `(i32 i32) -> ()` |
| `smuV` | func | 3414 | `() -> (i32)` |
| `KpTl` | func | 1935 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `PYqo` | func | 890 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `w3K9` | func | 3210 | `(i32 i32 i32) -> (i32 i32)` |
| `nXof` | func | 1686 | `(i32 i32) -> ()` |
| `A5vx` | func | 2510 | `(i32 i32) -> (i32)` |
| `FiZ6` | func | 1592 | `(i32 i32) -> (i32)` |
| `NNfU` | func | 3327 | `(i32 i32 i32) -> ()` |
| `BerB` | func | 2005 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `mumV` | func | 2635 | `(i32) -> (i32)` |
| `MUbf` | func | 3050 | `(i32) -> (f64)` |
| `umZY` | func | 2338 | `(i32 i32) -> (i32)` |
| `qYq8` | func | 792 | `(i32 i32 i32) -> (i32)` |
| `a3Wz` | func | 3218 | `(i32 i32) -> (i32 i32)` |
| `DzBM` | func | 2511 | `(i32 i32) -> (i32)` |
| `nX2o` | func | 1333 | `(i32 i32 i32) -> (i32)` |
| `lCLi` | func | 770 | `(i32 i32 i32 i32) -> (i32)` |
| `ya56` | func | 2361 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RodC` | func | 1954 | `(i32 i32 i32 i32) -> (i32)` |
| `PEt9` | func | 1357 | `(i32) -> (i32)` |
| `qAxS` | func | 742 | `(i32 i32) -> (i32)` |
| `G4YP` | func | 3334 | `(i32) -> ()` |
| `Gd53` | func | 1609 | `(i32 f64) -> (f64)` |
| `zhMl` | func | 3415 | `() -> (i32)` |
| `UMcS` | func | 2972 | `(i32) -> (i32)` |
| `o2j9` | func | 2666 | `(i32) -> ()` |
| `DaYi` | func | 2061 | `(i32) -> (i32)` |
| `Xm75` | func | 3343 | `(i32) -> ()` |
| `AKKT` | func | 2667 | `(i32 i32 i32) -> (i32)` |
| `Q801` | func | 3225 | `(i32) -> (i32 i32)` |
| `ySJI` | func | 933 | `(i32 i32) -> (i32)` |
| `D4hm` | func | 2653 | `(i32) -> (i32)` |
| `ztCv` | func | 972 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HCCs` | func | 1373 | `(i32 i32) -> (i32)` |
| `cP2k` | global | 1 | `` |
| `FHce` | func | 1546 | `(i32 i32 i32 i32) -> ()` |
| `pCiP` | func | 2680 | `(i32) -> (i32)` |
| `pIfi` | func | 2563 | `(i32) -> (f64)` |
| `Pe16` | func | 1734 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TzAq` | func | 3384 | `() -> (f64)` |
| `EeoR` | func | 2166 | `(i32 f64 f64 f64) -> (i32)` |
| `ejjR` | func | 1524 | `(i32) -> (i32)` |
| `PSE0` | func | 1520 | `() -> (i32)` |
| `ntnH` | func | 3227 | `(i32) -> (i32 i32)` |
| `a2Vy` | func | 2735 | `(i32) -> ()` |
| `OUXg` | func | 1674 | `(i32 i32) -> (i32)` |
| `r3sj` | func | 1606 | `(i32 i32) -> (i32)` |
| `Ou0w` | func | 2652 | `(i32) -> (i32)` |
| `iU3z` | func | 2645 | `() -> (i32)` |
| `DU7D` | func | 3031 | `(i32) -> (i32)` |
| `kXxU` | func | 1166 | `(i32 i32) -> (i32)` |
| `ibAr` | func | 3184 | `(i32 i32 i32 i32) -> (i32)` |
| `WZfV` | func | 3158 | `() -> ()` |
| `dgBF` | func | 2079 | `(i32) -> (i32)` |
| `rKcv` | func | 3345 | `(i32) -> ()` |
| `aGos` | func | 1399 | `(i32 i32) -> (i32)` |
| `ilPm` | func | 733 | `(i32) -> (i32)` |
| `MaN6` | func | 2188 | `(i32 i32) -> (i32)` |
| `rAuD` | func | 1986 | `(i32 i32) -> ()` |
| `f9fT` | func | 2693 | `(i32 i32) -> ()` |
| `z732` | func | 2187 | `(i32 i32) -> ()` |
| `nKq2` | func | 2692 | `(i32) -> (i32)` |
| `R2Ie` | func | 932 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `GrgO` | func | 1167 | `(i32 i32) -> ()` |
| `Wtvu` | func | 2681 | `(i32 i32) -> (i32)` |
| `JHlm` | func | 732 | `(f64) -> (f64)` |
| `iQRg` | func | 2986 | `(i32) -> (i32)` |
| `z49G` | func | 1763 | `(i32) -> ()` |
| `hkDF` | func | 2486 | `(i32 i32 i32 i32) -> ()` |
| `sWAF` | func | 1690 | `(i32 f64 f64 f64) -> (i32)` |
| `HkoA` | func | 3228 | `(i32) -> (i32 i32)` |
| `Rtyl` | func | 3007 | `(i32) -> ()` |
| `TxPG` | func | 1563 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lWJ2` | func | 1848 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GOOc` | func | 3219 | `(i32 i32) -> (i32 i32)` |
| `IPHM` | func | 1929 | `() -> (i32)` |
| `OVB1` | func | 609 | `(i32 i32) -> (i32)` |
| `SCRH` | func | 2425 | `(i32 i32) -> ()` |
| `YWxu` | func | 3240 | `() -> (i32 i32)` |
| `qndJ` | func | 440 | `(i32 f64 i32) -> (i32)` |
| `jaGu` | func | 2508 | `(i32 i32) -> (i32)` |
| `BRaj` | func | 2682 | `(i32 i32) -> (i32)` |
| `ytcb` | func | 3209 | `(i32 i32 i32) -> (i32 i32)` |
| `em1p` | func | 2504 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `PH0J` | func | 2773 | `(i32 i32) -> ()` |
| `rqU5` | func | 1480 | `(i32 i32) -> (i32)` |
| `w9at` | func | 3229 | `(i32) -> (i32 i32)` |
| `Covp` | func | 2307 | `(i32 i32) -> (i32)` |
| `EZry` | func | 2658 | `(i32) -> (i32)` |
| `G83k` | func | 1314 | `(i32 i32 i32) -> ()` |
| `dQlG` | func | 3271 | `(i32 i32 i32) -> ()` |
| `ZNCw` | func | 1569 | `(i32 i32 i32 i32) -> (i32)` |
| `IRlw` | func | 1279 | `(i32 i32 i32 i32) -> (i32)` |
| `g6kJ` | func | 3241 | `() -> (i32 i32)` |
| `Aogm` | func | 1803 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Bav9` | func | 2860 | `(i32 i32 i32) -> (i32)` |
| `cDol` | func | 2269 | `(i32) -> (i32)` |
| `H1nO` | func | 3390 | `(i32) -> ()` |
| `sTEv` | func | 1733 | `(i32 i32 i32 i32) -> (i32)` |
| `Krxt` | func | 2651 | `(i32) -> (i32)` |
| `kEWS` | func | 2858 | `(i32 i32) -> ()` |
| `XEI9` | func | 2966 | `(i32) -> (i32)` |
| `gTfe` | func | 1483 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Rbd6` | func | 593 | `(i32 i32 i32) -> (i32)` |
| `ggYV` | func | 2603 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `zCXf` | func | 3335 | `() -> ()` |
| `fhkD` | func | 1368 | `(i32) -> ()` |
| `D4Eq` | func | 2656 | `(i32) -> (i32)` |
| `LQre` | func | 1458 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `uNXp` | func | 1459 | `(i32 f64 f64) -> (i32)` |
| `c26a` | func | 1660 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kFUF` | func | 947 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `WyQJ` | func | 3272 | `(i32 i32) -> ()` |
| `GfPG` | func | 1642 | `(i32 i32 i32 i32) -> (i32)` |
| `gbR0` | func | 2671 | `(i32) -> (i32)` |
| `tux4` | func | 2665 | `(i32 i32) -> ()` |
| `NBvw` | func | 1464 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `NhJo` | func | 3220 | `(i32 i32) -> (i32 i32)` |
| `PTOD` | func | 2295 | `(i32 f64) -> (i32)` |
| `k5XL` | func | 1278 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `D4VV` | func | 2669 | `(i32) -> (i32)` |
| `AB6Z` | func | 2650 | `(i32) -> (f64)` |
| `IOCy` | func | 2659 | `(i32) -> (i32)` |
| `rFZr` | global | 2 | `` |
| `z5jO` | func | 2721 | `(i32 i32) -> ()` |
| `x9pg` | func | 1619 | `(i32 i32 i32) -> (i32)` |
| `cb1R` | func | 2846 | `(i32 i32) -> ()` |
| `palY` | func | 3216 | `(i32 i32) -> (i32 i32)` |
| `psxg` | func | 1862 | `(i32 i32) -> (i32)` |
| `dY5N` | func | 2011 | `(i32) -> ()` |
| `eXDb` | func | 3239 | `() -> (i32 i32)` |
| `aSKl` | func | 2121 | `(i32 i32) -> ()` |
| `CtW8` | func | 2150 | `(i32 f64) -> (i32)` |
| `KS3H` | func | 2690 | `(i32) -> (i32)` |
| `cJaa` | func | 2212 | `(i32 i32 f64) -> ()` |
| `wCg5` | func | 2654 | `(i32) -> (i32)` |
| `N9gD` | func | 2691 | `(i32) -> (i32)` |
| `Hjnv` | func | 3402 | `() -> (i32)` |
| `oube` | func | 3190 | `(i32 i32) -> ()` |
| `YzEs` | func | 1415 | `(i32 i32 i32) -> (i32)` |
| `PLuy` | func | 3298 | `() -> (i32)` |
| `woWr` | func | 1576 | `(i32 i32) -> (i32)` |
| `Fqus` | func | 3226 | `(i32) -> (i32 i32)` |
| `kazS` | func | 1718 | `(i32 i32 i32 i32 i32) -> ()` |
| `PC6S` | func | 3263 | `(i32 i32 i32 i32) -> ()` |
| `d7OP` | func | 2670 | `(i32 i32) -> ()` |
| `YOXi` | func | 1349 | `(i32) -> (i32)` |
| `a8lo` | func | 1516 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `lN8l` | func | 2456 | `(i32 i32) -> ()` |
| `H2tX` | func | 2452 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `CujE` | func | 1916 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xnD7` | func | 2996 | `(i32) -> (i32)` |
| `yGqM` | func | 2080 | `(i32 i32 i32 i32) -> ()` |
| `jiA2` | func | 2585 | `(i32) -> (i32)` |
| `gIio` | func | 907 | `(i32 i32) -> (i32)` |
| `B3ME` | func | 2387 | `(i32 f64) -> (i32)` |
| `IyrB` | func | 3215 | `(i32 i32) -> (i32 i32)` |
| `HrVz` | func | 2774 | `() -> (i32)` |
| `izBb` | func | 2556 | `(i32 i32 i32 i32) -> (i32)` |
| `imZ3` | func | 2509 | `(i32 i32) -> (i32)` |
| `QUU4` | func | 3178 | `(i32 i32) -> (i32)` |
| `JgLk` | func | 1979 | `(i32 i32 f64 f64 f64) -> ()` |
| `cNhp` | func | 1842 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `p6Fq` | func | 2755 | `(i32) -> ()` |
| `U2xj` | func | 3389 | `(i32) -> (i32)` |
| `JQSo` | func | 707 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mSs7` | func | 1998 | `(i32 i32) -> (i32)` |
| `Udrf` | func | 2655 | `(i32) -> (i32)` |
| `jhql` | func | 3221 | `(i32 i32) -> (i32 i32)` |
| `WMh2` | func | 2541 | `(i32 i32) -> (i32)` |
| `yK0b` | func | 3217 | `(i32 i32) -> (i32 i32)` |
| `RwN7` | func | 3228 | `(i32) -> (i32 i32)` |
| `iyXD` | func | 2657 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 786 · max 786
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2108840, `i32` = i32.const 2109476

## Functions

- 3,137 bodies · 4,381,984 code bytes · avg 1.4 KB
- instruction scan: 3,137 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 169 |
| <= 64 bytes | 108 |
| <= 128 bytes | 266 |
| <= 256 bytes | 400 |
| <= 512 bytes | 750 |
| <= 1024 bytes | 634 |
| <= 2048 bytes | 442 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 99 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 199,096 | 90,109 | local.get×26539, i32.const×9941, i32.load×5678, local.set×4931, local.tee×4654 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,355 | 53,381 | local.get×14998, i32.const×6317, i32.add×3138, local.set×3030, i32.load×2955 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 136 | 65,893 | 29,839 | local.get×8698, i32.const×3755, local.set×1642, i32.add×1450, i32.load×1383 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,710 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 20,832 | 9,839 | local.get×2454, i32.load×1271, local.tee×1031, i32.const×963, end×698 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,653 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 65 | 20,635 | 9,804 | local.get×2810, i32.const×1204, local.set×567, i32.add×529, i32.load×468 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 13 | `(i32 i32 i32) -> ()` | 65 | 19,615 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 20 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 71 | 33,234 | 15,250 | local.get×4156, i32.const×1875, local.set×824, i32.load×806, i32.add×761 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,185 | 11,134 | local.get×2692, i32.const×1729, local.set×743, end×610, block×467 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 209 | `(i32 i32) -> ()` | 10 | 39,278 | 18,981 | local.get×6736, i32.load×1864, i32.const×1390, end×1207, i32.add×1074 |
| 230 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 771 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1710 | `(i32 i32) -> (i32)` | 179 | 56,173 | 20,260 | local.get×6741, i32.const×2637, i64.store×1993, i64.const×1112, i64.load×1096 |
| 2156 | `(i32 i32) -> ()` | 112 | 41,549 | 18,413 | local.get×5364, i32.const×1762, local.set×958, local.tee×779, end×705 |
| 2802 | `(i32 i32) -> ()` | 405 | 145,072 | 65,057 | local.get×18663, i32.const×8134, local.set×3864, i32.load×3160, end×2821 |
| 3083 | `(i32 i32 i32 i32) -> ()` | 135 | 26,948 | 12,234 | local.get×3613, i32.const×1360, local.tee×612, br_if×591, local.set×579 |
| 3105 | `(i32 i32) -> ()` | 157 | 35,027 | 15,597 | local.get×4403, i32.const×2007, local.set×848, local.tee×743, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCame
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020489f0053-underwatermesh-020581f0043-underwatermesh-020589f0043-underwatermesh-04408040052-underwatermesh-044480
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 585,329 |
| `i32.const` | 245,479 |
| `local.tee` | 106,553 |
| `local.set` | 103,380 |
| `i32.load` | 100,978 |
| `i32.add` | 94,234 |
| `end` | 86,496 |
| `br_if` | 70,855 |
| `i32.store` | 49,899 |
| `block` | 40,631 |
| `i64.store` | 35,107 |
| `i64.const` | 34,893 |
| `if` | 33,103 |
| `call` | 32,073 |
| `i32.sub` | 26,080 |
| `i64.load` | 25,923 |
| `br` | 25,449 |
| `i32.eqz` | 21,596 |
| `i32.and` | 18,276 |
| `select` | 18,270 |
| `i32.shl` | 17,750 |
| `i32.ne` | 17,478 |
| `i32.load8_u` | 17,462 |
| `i32.eq` | 15,586 |
| `i32.store8` | 13,770 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,137/3,137 (degraded: 0)
