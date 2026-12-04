# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `d74n7s.47e0d8cb` · analyzed 2026-12-05T00:18:19+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.47fda4b3c8b426743879.wasm
> 5,865,658 bytes (5.6 MB) · sha256 `efce9d57f44617c1…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,853,866 → 5,865,658 bytes (+11,792)
- defined functions 3,077 → 3,083
- code bytes 4,270,283 → 4,281,389
- data bytes 1,530,682 → 1,531,360
- name-section module id `a43d1332fd86cb75.11384` → `4aea159207b98487.11390`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,083 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,281,389 (4.1 MB) |
| Total local variables | 32,954 |
| Instructions (scanable bodies) | 2,004,874 |
| Data segments / bytes | 4,438 / 1,531,360 |
| Element segments / entries | 1 / 771 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `4aea159207b98487.11390` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,609 | 188 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,145 | 3083 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,549 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,287,052 | 3083 |
| 11 | data | 1,567,180 | 4438 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Za4W.JOz1` | memory | `[128..14648]` |
| 0 | `Za4W.UiMa` | func | `(i32) -> (f64)` |
| 1 | `Za4W.vcxp` | func | `() -> (i32)` |
| 2 | `Za4W.wJM2` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Za4W.MySK` | func | `(i32) -> ()` |
| 4 | `Za4W.sMCV` | func | `(i32 i32) -> (i32)` |
| 5 | `Za4W.d0sb` | func | `(i32) -> (i32)` |
| 6 | `Za4W.RUcO` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `Za4W.YyVe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Za4W.WLCB` | func | `(i32) -> (i32)` |
| 9 | `Za4W.xzPm` | func | `(i32 i32) -> ()` |
| 10 | `Za4W.DK2f` | func | `(i32 i32) -> ()` |
| 11 | `Za4W.HDpo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `Za4W.XKKS` | func | `(i32 i32) -> (i32)` |
| 13 | `Za4W.ktbC` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `Za4W.kBo9` | func | `(i32) -> (i32)` |
| 15 | `Za4W.MvgN` | func | `(i32 i32) -> (i32)` |
| 16 | `Za4W.eJ8j` | func | `(i32 i32) -> (i32)` |
| 17 | `Za4W.ZFcu` | func | `(i32 i32) -> ()` |
| 18 | `Za4W.TEzr` | func | `(i32) -> (i32)` |
| 19 | `Za4W.TWLy` | func | `(i32) -> (i32)` |
| 20 | `Za4W.J8up` | func | `(i32) -> (i32)` |
| 21 | `Za4W.uAkz` | func | `(i32) -> ()` |
| 22 | `Za4W.eVII` | func | `(i32 i32) -> ()` |
| 23 | `Za4W.DqCj` | func | `(i32 i32) -> ()` |
| 24 | `Za4W.JTWm` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `Za4W.UqHi` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `Za4W.imxA` | func | `(i32 i32) -> (i32)` |
| 27 | `Za4W.xWwa` | func | `(i32 i32) -> ()` |
| 28 | `Za4W.DbdS` | func | `(i32 i32) -> (i32)` |
| 29 | `Za4W.OHve` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `Za4W.l5Ne` | func | `(i32) -> (i32)` |
| 31 | `Za4W.z3iz` | func | `() -> (f64)` |
| 32 | `Za4W.rhbR` | func | `(i32 i32) -> ()` |
| 33 | `Za4W.Jzhr` | func | `(i32) -> ()` |
| 34 | `Za4W.cElB` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `Za4W.ccKj` | func | `(i32) -> (i32)` |
| 36 | `Za4W.nSXu` | func | `(i32) -> (i32)` |
| 37 | `Za4W.NE5c` | func | `(i32) -> (i32)` |
| 38 | `Za4W.PDoc` | func | `(i32 i32) -> (i32)` |
| 39 | `Za4W.ilpN` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `Za4W.zAEi` | func | `(i32) -> (i32)` |
| 41 | `Za4W.viZp` | func | `(i32 i32) -> ()` |
| 42 | `Za4W.jNlV` | func | `(i32 i32) -> (i32)` |
| 43 | `Za4W.goUG` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `Za4W.wnLB` | func | `(i32) -> (i32)` |
| 45 | `Za4W.cdvp` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `Za4W.BOmX` | func | `(i32) -> (i32)` |
| 47 | `Za4W.RxJq` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `Za4W.m9MX` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `Za4W.jiac` | func | `(i32 i32 i32) -> ()` |
| 50 | `Za4W.MPiZ` | func | `(i32 i32 i32) -> ()` |
| 51 | `Za4W.NJGB` | func | `(i32 i32 i32) -> ()` |
| 52 | `Za4W.TjIr` | func | `(i32 i32 i32 i32) -> ()` |
| 53 | `Za4W.LYD3` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `Za4W.ju7I` | func | `(i32 i32) -> ()` |
| 55 | `Za4W.werf` | func | `(i32 i32) -> ()` |
| 56 | `Za4W.PZNj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `Za4W.qGb6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `Za4W.mqKt` | func | `(i32 f32 f32) -> ()` |
| 59 | `Za4W.t4Hm` | func | `(i32 f32 f32) -> ()` |
| 60 | `Za4W.Vy9j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `Za4W.fenk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `Za4W.DhSS` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `Za4W.qSfm` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `Za4W.MHSv` | func | `(i32 i32 i32) -> ()` |
| 65 | `Za4W.OPRG` | func | `(i32 i32 i32) -> ()` |
| 66 | `Za4W.ENv7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `Za4W.vUGK` | func | `(i32 i32 i32) -> ()` |
| 68 | `Za4W.pxi6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `Za4W.mvf6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `Za4W.EvAI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `Za4W.rHl0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `Za4W.Kp1M` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `Za4W.Fy0D` | func | `(i32) -> (i32)` |
| 74 | `Za4W.fKkF` | func | `(i32) -> ()` |
| 75 | `Za4W.D4oI` | func | `(i32) -> ()` |
| 76 | `Za4W.hzAI` | func | `(i32) -> ()` |
| 77 | `Za4W.NF6D` | func | `(i32) -> (i32)` |
| 78 | `Za4W.cSzD` | func | `(i32 i32) -> (i32)` |
| 79 | `Za4W.bcHg` | func | `(i32 i32 i32) -> (i32)` |
| 80 | `Za4W.EyJT` | func | `(i32 i32 i32) -> ()` |
| 81 | `Za4W.F0yI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 82 | `Za4W.kZ3q` | func | `() -> (f64)` |
| 83 | `Za4W.t5db` | func | `() -> (f64)` |
| 84 | `Za4W.HMTi` | func | `(i32 i32) -> ()` |
| 85 | `Za4W.v6kA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 86 | `Za4W.rabH` | func | `(i32 i32 i32) -> (i32)` |
| 87 | `Za4W.RLUD` | func | `(i32 i32 i32) -> ()` |
| 88 | `Za4W.KffQ` | func | `(i32 i32 i32) -> ()` |
| 89 | `Za4W.EX4T` | func | `(i32 i32) -> ()` |
| 90 | `Za4W.AfPG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `Za4W.rpeu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `Za4W.R70Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `Za4W.XUpn` | func | `(i32 i32) -> ()` |
| 94 | `Za4W.D8Ts` | func | `(i32 i32) -> ()` |
| 95 | `Za4W.Fg5B` | func | `(i32) -> (i32)` |
| 96 | `Za4W.ANSb` | func | `(i32 i32 i32) -> ()` |
| 97 | `Za4W.NVDA` | func | `(i32 i32 i32) -> ()` |
| 98 | `Za4W.c1G4` | func | `(i32) -> (i32)` |
| 99 | `Za4W.MnAC` | func | `(i32) -> (i32)` |
| 100 | `Za4W.w7Jz` | func | `(i32 i32) -> ()` |
| 101 | `Za4W.NTRP` | func | `(i32 i32) -> ()` |
| 102 | `Za4W.gaBf` | func | `(i32 i32) -> ()` |
| 103 | `Za4W.UXFq` | func | `(i32 i32) -> ()` |
| 104 | `Za4W.tKSG` | func | `(i32 i32 i32) -> ()` |
| 105 | `Za4W.FNlm` | func | `(i32 i32 i32) -> ()` |
| 106 | `Za4W.MuEF` | func | `(i32 i32 f32) -> ()` |
| 107 | `Za4W.TNxk` | func | `(i32 i32 f32) -> ()` |
| 108 | `Za4W.mUeG` | func | `(i32 i32 i32) -> ()` |
| 109 | `Za4W.vrNZ` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `Za4W.gCHS` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `Za4W.cHll` | func | `(i32 i32) -> ()` |
| 112 | `Za4W.gsH6` | func | `(i32 i32) -> ()` |
| 113 | `Za4W.Y6SY` | func | `(i32 i32) -> ()` |
| 114 | `Za4W.ZkAw` | func | `(i32 i32) -> ()` |
| 115 | `Za4W.oaPP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `Za4W.zJkL` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `Za4W.X6YX` | func | `(i32 i32 i32) -> ()` |
| 118 | `Za4W.qQi5` | func | `(i32 i32 i32) -> ()` |
| 119 | `Za4W.metF` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `Za4W.Ui5r` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 121 | `Za4W.vbGr` | func | `(i32 i32) -> ()` |
| 122 | `Za4W.UTP9` | func | `(i32 i32) -> ()` |
| 123 | `Za4W.GCg1` | func | `(i32 i32) -> (i32)` |
| 124 | `Za4W.aw28` | func | `(i32 i32) -> (i32)` |
| 125 | `Za4W.jZEO` | func | `(i32 i32) -> ()` |
| 126 | `Za4W.AhGl` | func | `(i32 i32) -> ()` |
| 127 | `Za4W.W5jh` | func | `(i32) -> (i32)` |
| 128 | `Za4W.txrU` | func | `(i32 i32) -> ()` |
| 129 | `Za4W.xiXm` | func | `(i32 i32) -> ()` |
| 130 | `Za4W.HoOp` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `Za4W.BAF7` | func | `(i32 i32 i32) -> ()` |
| 132 | `Za4W.Oa8H` | func | `(i32 i32 i32) -> ()` |
| 133 | `Za4W.W2ZX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 134 | `Za4W.um2U` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `Za4W.UCsf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `Za4W.dScb` | func | `(i32 i32 i32) -> ()` |
| 137 | `Za4W.EbtK` | func | `(i32 i32 i32) -> ()` |
| 138 | `Za4W.DCqi` | func | `(i32) -> ()` |
| 139 | `Za4W.L9pP` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `Za4W.IPUv` | func | `(i32 i32 i32) -> ()` |
| 141 | `Za4W.GPW1` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `Za4W.LuEs` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `Za4W.Uj2M` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `Za4W.K3qo` | func | `(i32 i32) -> ()` |
| 145 | `Za4W.g05S` | func | `(i32) -> (i32)` |
| 146 | `Za4W.HG82` | func | `(i32 i32) -> ()` |
| 147 | `Za4W.nS1W` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `Za4W.F903` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `Za4W.I7Qp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `Za4W.SNfr` | func | `(i32 i32) -> ()` |
| 151 | `Za4W.cRKg` | func | `(i32 i32) -> ()` |
| 152 | `Za4W.cVQM` | func | `(i32 i32) -> ()` |
| 153 | `Za4W.SPYa` | func | `(i32 i32) -> ()` |
| 154 | `Za4W.supr` | func | `(i32) -> (i32)` |
| 155 | `Za4W.sDlO` | func | `(i32) -> (i32)` |
| 156 | `Za4W.W2Kl` | func | `(i32) -> (i32)` |
| 157 | `Za4W.VUcE` | func | `(i32) -> (i32)` |
| 158 | `Za4W.bk14` | func | `(i32) -> (i32)` |
| 159 | `Za4W.fVLT` | func | `(i32) -> (i32)` |
| 160 | `Za4W.HM8W` | func | `() -> (i32)` |
| 161 | `Za4W.THam` | func | `() -> (i32)` |
| 162 | `Za4W.HwaW` | func | `() -> (i32)` |
| 163 | `Za4W.XVyz` | func | `() -> (i32)` |
| 164 | `Za4W.pD0Y` | func | `(i32 i32) -> (i32)` |
| 165 | `Za4W.kCA2` | func | `(i32) -> ()` |
| 166 | `Za4W.b2Cu` | func | `(i32) -> (i32)` |
| 167 | `Za4W.RUmb` | func | `(i32) -> (i32)` |
| 168 | `Za4W.oS0n` | func | `(i32 i32) -> ()` |
| 169 | `Za4W.jQZA` | func | `(i32) -> (i32)` |
| 170 | `Za4W.N28f` | func | `(i32 i32) -> ()` |
| 171 | `Za4W.pFoQ` | func | `(i32) -> (i32)` |
| 172 | `Za4W.GgIZ` | func | `(i32) -> (i32)` |
| 173 | `Za4W.MRT7` | func | `(i32) -> ()` |
| 174 | `Za4W.SF1M` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `Za4W.vLfd` | func | `(i32) -> (i32)` |
| 176 | `Za4W.ufIJ` | func | `(i32) -> (i32)` |
| 177 | `Za4W.A1wt` | func | `(i32 i32) -> (i32)` |
| 178 | `Za4W.BM67` | func | `(i32) -> ()` |
| 179 | `Za4W.Rsoq` | func | `() -> (i32)` |
| 180 | `Za4W.Mu3w` | func | `(i32 i32) -> (i32)` |
| 181 | `Za4W.OqVk` | func | `(i32 i32) -> ()` |
| 182 | `Za4W.zZeP` | func | `(i32 i32) -> ()` |
| 183 | `Za4W.i7Hp` | func | `(i32) -> (i32)` |
| 184 | `Za4W.zLlt` | func | `(i32 i32) -> (i32)` |
| 185 | `Za4W.eoD7` | func | `(i32) -> ()` |
| 186 | `Za4W.UpCO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `Za4W.WfJl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `Za4W.Cjys` | func | `(i32 i32) -> ()` |
| 189 | `Za4W.vKei` | func | `(i32 i32) -> ()` |
| 190 | `Za4W.NGek` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `Za4W.Zrcw` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `Za4W.UCU2` | func | `(i32 f32) -> ()` |
| 193 | `Za4W.Axtl` | func | `(i32 f32) -> ()` |
| 194 | `Za4W.YPTD` | func | `(i32 i32) -> ()` |
| 195 | `Za4W.cXi5` | func | `(i32 i32) -> ()` |
| 196 | `Za4W.BtHt` | func | `(i32) -> (i32)` |
| 197 | `Za4W.Xwa8` | func | `(i32) -> (i32)` |
| 198 | `Za4W.q1Jz` | func | `(i32) -> (i32)` |
| 199 | `Za4W.xTTk` | func | `(i32) -> (i32)` |
| 200 | `Za4W.M6PZ` | func | `(i32 i32 i32) -> ()` |
| 201 | `Za4W.bDxI` | func | `(i32 i32 i32) -> ()` |
| 202 | `Za4W.wXwA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `Za4W.UF4w` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `Za4W.OuBi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `Za4W.GHKL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `Za4W.dl94` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `Za4W.mfQq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `Za4W.egD1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `Za4W.FfAy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `Za4W.Odbf` | func | `(i32) -> (i32)` |
| 211 | `Za4W.PUUm` | func | `(i32) -> (i32)` |
| 212 | `Za4W.FpwF` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `Za4W.nqVy` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `Za4W.TLUw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `Za4W.l0vb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `Za4W.y0Jr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `Za4W.BqaY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `Za4W.htho` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `Za4W.yrDo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `Za4W.wa25` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `Za4W.FI0R` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `Za4W.MbFl` | func | `(i32 i32 i32) -> ()` |
| 223 | `Za4W.cRLF` | func | `(i32 i32 i32) -> ()` |
| 224 | `Za4W.kjsS` | func | `(i32 i32) -> ()` |
| 225 | `Za4W.KEbi` | func | `(i32 i32) -> ()` |
| 226 | `Za4W.De5Z` | func | `(i32 i32) -> ()` |
| 227 | `Za4W.vB5h` | func | `(i32 i32) -> ()` |
| 228 | `Za4W.UfIh` | func | `(i32 i32) -> ()` |
| 229 | `Za4W.WOY8` | func | `(i32 i32) -> ()` |
| 230 | `Za4W.cF1r` | func | `(i32 f32 f32) -> ()` |
| 231 | `Za4W.Nfd4` | func | `(i32 f32 f32) -> ()` |
| 232 | `Za4W.F9Yv` | func | `(i32 i32) -> ()` |
| 233 | `Za4W.GCOJ` | func | `(i32 i32) -> ()` |
| 234 | `Za4W.yeq7` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `Za4W.hVoW` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `Za4W.vXNd` | func | `(i32 i32 i32) -> ()` |
| 237 | `Za4W.gw0k` | func | `(i32) -> (i32)` |
| 238 | `Za4W.kEol` | func | `(i32) -> (i32)` |
| 239 | `Za4W.by1J` | func | `(i32 i32) -> ()` |
| 240 | `Za4W.g4iE` | func | `(i32 i32) -> ()` |
| 241 | `Za4W.VOLC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `Za4W.EQ07` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `Za4W.Xtex` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `Za4W.Wr0f` | func | `(i32 i32 i32) -> ()` |
| 245 | `Za4W.JUGd` | func | `(i32 i32 i32) -> ()` |
| 246 | `Za4W.Es2l` | func | `(i32 i32 i32) -> ()` |
| 247 | `Za4W.Hfbp` | func | `(i32 i32 i32) -> ()` |
| 248 | `Za4W.sS6D` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `Za4W.qHGN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `Za4W.vE2a` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `Za4W.GowQ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `Za4W.Wirw` | func | `(i32) -> (i32)` |
| 253 | `Za4W.hJj4` | func | `(i32) -> (i32)` |
| 254 | `Za4W.Pi3X` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `Za4W.g9JW` | func | `(i32 i32) -> ()` |
| 256 | `Za4W.Zf2d` | func | `(i32 i32) -> ()` |
| 257 | `Za4W.mb4p` | func | `(i32 i32) -> (i32)` |
| 258 | `Za4W.ghli` | func | `(i32 i32) -> (i32)` |
| 259 | `Za4W.HKZA` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `Za4W.GbRN` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `Za4W.jknC` | func | `(i32 i32) -> ()` |
| 262 | `Za4W.qVYU` | func | `(i32 i32) -> ()` |
| 263 | `Za4W.GjaX` | func | `(i32) -> (i32)` |
| 264 | `Za4W.VRl1` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `Za4W.ELEV` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `Za4W.Dcmv` | func | `(i32) -> ()` |
| 267 | `Za4W.Kh7t` | func | `(i32 i32) -> ()` |
| 268 | `Za4W.TT9Z` | func | `(i32 i32) -> ()` |
| 269 | `Za4W.w2On` | func | `(i32 i32) -> ()` |
| 270 | `Za4W.TVq5` | func | `(i32 i32) -> ()` |
| 271 | `Za4W.io5u` | func | `(i32 i32) -> ()` |
| 272 | `Za4W.Lo0O` | func | `(i32 i32) -> ()` |
| 273 | `Za4W.eAzf` | func | `(i32 i32) -> ()` |
| 274 | `Za4W.FFVO` | func | `(i32 i32) -> ()` |
| 275 | `Za4W.uDvA` | func | `(i32) -> (i32)` |
| 276 | `Za4W.l1Vf` | func | `(i32) -> (i32)` |
| 277 | `Za4W.t80S` | func | `(i32) -> (i32)` |
| 278 | `Za4W.F9c6` | func | `(i32) -> (i32)` |
| 279 | `Za4W.KNHp` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `Za4W.XNzr` | func | `(i32) -> ()` |
| 281 | `Za4W.YkbX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `Za4W.QwgW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `Za4W.qSdE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `Za4W.Kzt4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `Za4W.fuCo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `Za4W.aeXZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `Za4W.MBra` | func | `(i32) -> (i32)` |
| 288 | `Za4W.zNes` | func | `(i32) -> (i32)` |
| 289 | `Za4W.DA5e` | func | `(i32 i32) -> ()` |
| 290 | `Za4W.ern9` | func | `(i32) -> ()` |
| 291 | `Za4W.oLCi` | func | `(i32 i32) -> ()` |
| 292 | `Za4W.Sebn` | func | `(i32) -> (i32)` |
| 293 | `Za4W.fWYH` | func | `(i32 i32) -> (i32)` |
| 294 | `Za4W.j4xJ` | func | `(i32 i32) -> (i32)` |
| 295 | `Za4W.Himy` | func | `(i32 i32) -> (i32)` |
| 296 | `Za4W.AUeu` | func | `(f64) -> (i32)` |
| 297 | `Za4W.BgvK` | func | `(i32 i32) -> (i32)` |
| 298 | `Za4W.hWkz` | func | `(i32 i32) -> (i32)` |
| 299 | `Za4W.jwYc` | func | `(i32 i32) -> (i32)` |
| 300 | `Za4W.pgXN` | func | `(i32 i32) -> (i32)` |
| 301 | `Za4W.Kw9E` | func | `(i32 i32) -> (i32)` |
| 302 | `Za4W.ThhS` | func | `(i32 i32) -> (i32)` |
| 303 | `Za4W.tym7` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `iIBX` | func | 1829 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YduI` | func | 3152 | `(i32 i32) -> ()` |
| `gmos` | func | 3173 | `(i32 i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `sYMo` | func | 1979 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `pZZK` | func | 1352 | `(i32) -> (i32)` |
| `scuB` | func | 3180 | `(i32 i32) -> (i32 i32)` |
| `AUD7` | func | 1223 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Z0Cl` | func | 2629 | `(i32) -> ()` |
| `CCZs` | func | 1897 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `sTES` | func | 1160 | `(i32 i32) -> ()` |
| `RJgs` | func | 625 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pTCc` | func | 3195 | `(i32) -> (i32 i32)` |
| `W3mR` | func | 3196 | `(i32) -> (i32 i32)` |
| `gQPE` | func | 2990 | `(i32) -> (i32)` |
| `uJDX` | func | 1403 | `(i32 i32 i32) -> (i32)` |
| `y4Id` | func | 2385 | `(i32 i32) -> ()` |
| `ecJQ` | func | 1594 | `(i32 f64) -> (f64)` |
| `JIQL` | func | 2472 | `(i32 i32) -> (i32)` |
| `l2wf` | func | 2327 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TTqy` | func | 3207 | `() -> (i32 i32)` |
| `Lu0D` | func | 3145 | `(i32 i32 i32 i32) -> (i32)` |
| `EVsI` | func | 3194 | `(i32) -> (i32 i32)` |
| `hbw4` | func | 1326 | `(i32 i32 i32) -> (i32)` |
| `NwpV` | func | 2616 | `(i32) -> (i32)` |
| `eHYl` | func | 1272 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `gdaa` | func | 2628 | `(i32 i32) -> ()` |
| `RkVQ` | global | 2 | `` |
| `KeUJ` | func | 1327 | `(i32 i32 i32) -> ()` |
| `LnT2` | func | 1454 | `(i32 f64 f64) -> (i32)` |
| `w24z` | func | 451 | `(i32 f64 i32) -> (i32)` |
| `bXEL` | func | 1666 | `(i32 i32) -> ()` |
| `vrV5` | func | 2568 | `(i32) -> (i32)` |
| `wFGR` | func | 2470 | `(i32 i32) -> (i32)` |
| `lxcx` | func | 2957 | `(i32) -> (i32)` |
| `DNQI` | func | 2416 | `(i32 i32) -> ()` |
| `VSb3` | func | 1567 | `(i32 i32) -> (i32)` |
| `gPP7` | func | 2257 | `(i32 f64) -> (i32)` |
| `iqDR` | func | 2634 | `(i32) -> (i32)` |
| `FDwQ` | func | 950 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `IBBh` | func | 3239 | `(i32 i32 i32) -> ()` |
| `Bt2w` | func | 2463 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `CtpO` | func | 1907 | `() -> (i32)` |
| `IFmu` | func | 2469 | `(i32 i32) -> (i32)` |
| `fa36` | func | 3375 | `() -> (i32)` |
| `eG6Z` | func | 1929 | `(i32 i32 i32 i32) -> (i32)` |
| `bwHy` | func | 1961 | `(i32 i32) -> ()` |
| `sKCo` | func | 3346 | `() -> (f64)` |
| `rNgR` | func | 3195 | `(i32) -> (i32 i32)` |
| `Yyor` | func | 1386 | `(i32) -> ()` |
| `zPjc` | func | 3231 | `(i32 i32 i32 i32) -> ()` |
| `tpZO` | func | 930 | `(i32 i32) -> (i32)` |
| `Awsa` | func | 800 | `(i32 i32 i32) -> (i32)` |
| `cHEw` | func | 1592 | `(i32 i32) -> (i32)` |
| `JW40` | func | 663 | `(i32 i32) -> (i32)` |
| `jy5W` | func | 2034 | `(i32) -> (i32)` |
| `l9V5` | func | 3181 | `(i32 i32) -> (i32 i32)` |
| `Vnpu` | func | 1517 | `(i32) -> (i32)` |
| `nmwq` | func | 3184 | `(i32 i32) -> (i32 i32)` |
| `QIXd` | func | 2701 | `() -> (i32)` |
| `qkp4` | func | 2614 | `(i32) -> (i32)` |
| `SQz1` | func | 2968 | `(i32) -> ()` |
| `Satz` | func | 2386 | `(i32 f64) -> (i32)` |
| `kjpK` | func | 1453 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oW6Z` | func | 3179 | `(i32 i32) -> (i32 i32)` |
| `MR45` | func | 2270 | `(i32 i32) -> (i32)` |
| `Aw16` | func | 2945 | `(i32) -> (i32)` |
| `YYdx` | func | 929 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QVFG` | func | 2612 | `(i32) -> (i32)` |
| `wLT3` | func | 2548 | `(i32) -> (i32)` |
| `dwnd` | func | 3182 | `(i32 i32) -> (i32 i32)` |
| `Auc5` | func | 2738 | `(i32 i32) -> ()` |
| `r3jo` | func | 2615 | `(i32) -> (i32)` |
| `lwQZ` | func | 2631 | `(i32) -> (i32)` |
| `seeB` | func | 3138 | `(i32 i32) -> (i32)` |
| `I5QQ` | func | 1273 | `(i32 i32 i32 i32) -> (i32)` |
| `xiG7` | func | 1625 | `(i32 i32 i32 i32) -> (i32)` |
| `fOHS` | func | 3294 | `(i32 i32 i32) -> ()` |
| `WvuZ` | func | 1953 | `(i32 i32 f64 f64 f64) -> ()` |
| `zwvG` | func | 1781 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `RJsX` | func | 777 | `(i32 i32 i32 i32) -> (i32)` |
| `U0rU` | func | 2134 | `(i32 f64 f64 f64) -> (i32)` |
| `htHy` | func | 2053 | `(i32) -> (i32)` |
| `RZtu` | func | 3240 | `(i32 i32) -> ()` |
| `tnDH` | func | 1460 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `GlMK` | func | 741 | `(i32) -> (i32)` |
| `gtJC` | func | 2807 | `(i32 i32) -> ()` |
| `ZxUc` | func | 3351 | `(i32) -> ()` |
| `jxgg` | func | 2597 | `(i32 i32) -> ()` |
| `tiP7` | func | 2617 | `(i32) -> (i32)` |
| `iKAT` | func | 3172 | `(i32 i32 i32) -> (i32 i32)` |
| `kHT4` | func | 3267 | `() -> (i32)` |
| `aDmF` | func | 2507 | `(i32 i32) -> (i32)` |
| `Zvos` | func | 1912 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `NgrC` | func | 2700 | `(i32) -> ()` |
| `Uo1P` | func | 3301 | `(i32) -> ()` |
| `K00f` | func | 1514 | `() -> (i32)` |
| `byLY` | func | 2654 | `(i32) -> (i32)` |
| `uF6B` | func | 2613 | `(i32) -> (i32)` |
| `ks77` | func | 890 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `CQGS` | func | 2933 | `(i32) -> (i32)` |
| `na59` | func | 3178 | `(i32 i32) -> (i32 i32)` |
| `iMK4` | func | 2459 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)` |
| `CV98` | func | 1741 | `(i32) -> ()` |
| `EtKZ` | func | 2618 | `(i32) -> (i32)` |
| `smiH` | func | 1986 | `(i32) -> ()` |
| `c1Kh` | func | 3193 | `(i32) -> (i32 i32)` |
| `DzDt` | func | 2818 | `(i32 i32) -> ()` |
| `FVAe` | func | 3308 | `(i32) -> ()` |
| `RJ17` | func | 2233 | `(i32) -> (i32)` |
| `j11j` | func | 3208 | `() -> (i32 i32)` |
| `S1FX` | func | 1670 | `(i32 f64 f64 f64) -> (i32)` |
| `Rciw` | func | 1561 | `(i32 i32 i32 i32) -> (i32)` |
| `MItv` | func | 2633 | `(i32 i32) -> ()` |
| `LcWJ` | func | 3183 | `(i32 i32) -> (i32 i32)` |
| `wowA` | func | 3209 | `() -> (i32 i32)` |
| `hZfM` | func | 3302 | `() -> ()` |
| `KZKw` | func | 1591 | `(i32 i32) -> (i32)` |
| `JDEm` | func | 2471 | `(i32 i32) -> (i32)` |
| `NUR2` | func | 961 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PW2f` | func | 2632 | `(i32) -> (i32)` |
| `gwlB` | func | 1557 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Tyh3` | func | 750 | `(i32 i32) -> (i32)` |
| `vf27` | func | 1605 | `(i32 i32 i32) -> (i32)` |
| `yhtz` | func | 1509 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `nlZJ` | func | 2653 | `(i32) -> (i32)` |
| `mSKO` | func | 1842 | `(i32 i32) -> (i32)` |
| `EHMw` | func | 2645 | `(i32 i32) -> (i32)` |
| `AVFP` | func | 1305 | `(i32 i32) -> (i32)` |
| `DbNn` | func | 1972 | `(i32 i32) -> (i32)` |
| `xrGr` | func | 1653 | `(i32 i32) -> (i32)` |
| `thaX` | func | 2739 | `() -> (i32)` |
| `EnN4` | func | 1344 | `(i32) -> (i32)` |
| `d9hI` | func | 739 | `(f64) -> (f64)` |
| `nWvL` | func | 3350 | `(i32) -> (i32)` |
| `p1vp` | func | 2717 | `(i32) -> ()` |
| `BdLq` | func | 1480 | `(i32 i32) -> (i32)` |
| `meN3` | func | 1278 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `w1TL` | func | 597 | `(i32 i32 i32) -> (i32)` |
| `XNsj` | func | 1539 | `(i32 i32 i32 i32) -> ()` |
| `Aiok` | func | 1579 | `(i32 i32) -> (i32)` |
| `fLjI` | func | 705 | `(i32 i32) -> (i32)` |
| `YFGF` | func | 2686 | `(i32 i32) -> ()` |
| `LkkS` | func | 1159 | `(i32 i32) -> (i32)` |
| `T0x7` | func | 2620 | `(i32) -> (i32)` |
| `nLHn` | func | 2619 | `(i32) -> (i32)` |
| `kGi7` | func | 1365 | `(i32 i32) -> (i32)` |
| `DTNV` | func | 2302 | `(i32 i32) -> (i32)` |
| `aqdo` | func | 3376 | `() -> (i32)` |
| `STnx` | func | 2092 | `(i32 i32) -> ()` |
| `l4Fa` | global | 1 | `` |
| `AuiF` | func | 2117 | `(i32 f64) -> (i32)` |
| `zOTs` | func | 1708 | `(i32 i32 i32 i32) -> (i32)` |
| `DCjl` | func | 717 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jH5C` | func | 2598 | `(i32) -> (i32)` |
| `P3xa` | func | 3118 | `() -> ()` |
| `Sslh` | func | 2925 | `(i32) -> (i32)` |
| `GYIB` | func | 2644 | `(i32 i32) -> (i32)` |
| `PJrz` | func | 2179 | `(i32 i32) -> (i32)` |
| `Z3QX` | func | 2643 | `(i32) -> (i32)` |
| `May0` | func | 2054 | `(i32 i32 i32 i32) -> ()` |
| `dKH7` | func | 1389 | `(i32 i32) -> (i32)` |
| `fxtT` | func | 2518 | `(i32 i32 i32 i32) -> (i32)` |
| `jPFg` | func | 2652 | `(i32) -> (i32)` |
| `rrmI` | func | 2611 | `(i32) -> (f64)` |
| `ED4k` | func | 3192 | `(i32) -> (i32 i32)` |
| `vD5V` | func | 2443 | `(i32 i32 i32 i32) -> ()` |
| `W5bE` | func | 1824 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yoZ0` | func | 2153 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 772 · max 772
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2751992, `i32` = i32.const 2752644

## Functions

- 3,083 bodies · 4,281,389 code bytes · avg 1.4 KB
- instruction scan: 3,083 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 116 |
| <= 128 bytes | 266 |
| <= 256 bytes | 402 |
| <= 512 bytes | 728 |
| <= 1024 bytes | 612 |
| <= 2048 bytes | 437 |
| <= 4096 bytes | 190 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 195,634 | 88,884 | local.get×26197, i32.const×9899, i32.load×5647, local.set×4870, local.tee×4578 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 109,292 | 52,854 | local.get×14838, i32.const×6268, i32.add×3112, local.set×2997, i32.load×2952 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,984 | 25,930 | local.get×7613, i32.const×3363, local.set×1421, i32.add×1326, i32.load×1283 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 9 | `(i32) -> ()` | 15 | 19,183 | 9,142 | local.get×2275, i32.load×1181, local.tee×961, i32.const×892, end×648 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 66 | 19,410 | 8,807 | local.get×2497, i32.const×1158, i32.load×532, i32.add×412, local.tee×405 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 21 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32) -> (i32)` | 153 | 24,878 | 11,420 | local.get×3361, i32.const×1183, local.set×627, i32.load×601, br_if×556 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 210 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 234 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 755 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1668 | `(i32 i32) -> (i32)` | 180 | 54,723 | 19,871 | local.get×6589, i32.const×2602, i64.store×1921, i64.const×1076, i64.load×1060 |
| 2101 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2749 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 3032 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3050 | `(i32 i32) -> ()` | 146 | 34,411 | 15,292 | local.get×4289, i32.const×1997, local.set×814, local.tee×744, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatD2D2ArrayCubeD3Some..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 571,916 |
| `i32.const` | 239,823 |
| `local.tee` | 103,975 |
| `local.set` | 100,811 |
| `i32.load` | 99,744 |
| `i32.add` | 92,159 |
| `end` | 84,504 |
| `br_if` | 68,688 |
| `i32.store` | 49,625 |
| `block` | 39,655 |
| `i64.store` | 34,584 |
| `i64.const` | 34,128 |
| `if` | 32,475 |
| `call` | 31,668 |
| `i64.load` | 25,743 |
| `i32.sub` | 25,648 |
| `br` | 24,859 |
| `i32.eqz` | 21,002 |
| `i32.and` | 17,668 |
| `i32.shl` | 17,211 |
| `select` | 17,075 |
| `i32.ne` | 16,920 |
| `i32.load8_u` | 16,789 |
| `i32.eq` | 15,087 |
| `i32.store8` | 13,602 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,083/3,083 (degraded: 0)
