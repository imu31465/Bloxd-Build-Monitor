# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `a7xjci.ad8fa6df` · analyzed 2026-12-18T04:27:45+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.773831a2cfaa71f3cbb3.wasm
> 6,122,630 bytes (5.8 MB) · sha256 `7f80a44f345e5c96…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `59ca4d6e94331fe5.13173` → `8ae5b885dc2f3630.13173` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/180 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,363 / 397 |
| Exports / imports | 180 / 398 |
| Code bytes (function bodies) | 4,701,734 (4.5 MB) |
| Total local variables | 35,830 |
| Instructions (scanable bodies) | 2,199,608 |
| Data segments / bytes | 4,136 / 1,368,050 |
| Element segments / entries | 1 / 897 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `8ae5b885dc2f3630.13173` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,653 | 191 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,428 | 3363 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,441 | 180 |
| 9 | element | 1,801 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,707,904 | 3363 |
| 11 | data | 1,401,517 | 4136 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Rrd6.KjMz` | memory | `[128..14648]` |
| 0 | `Rrd6.c3WR` | func | `(i32) -> (i32)` |
| 1 | `Rrd6.tD96` | func | `(i32) -> (f64)` |
| 2 | `Rrd6.SiDk` | func | `(i32) -> (i32)` |
| 3 | `Rrd6.Wmxj` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `Rrd6.c76W` | func | `(i32) -> (i32)` |
| 5 | `Rrd6.BX3J` | func | `(i32) -> ()` |
| 6 | `Rrd6.liZN` | func | `(i32 i32) -> ()` |
| 7 | `Rrd6.qlsG` | func | `(i32 i32) -> ()` |
| 8 | `Rrd6.Y4XR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `Rrd6.szkO` | func | `(i32 i32) -> (i32)` |
| 10 | `Rrd6.ewLT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `Rrd6.GTvp` | func | `(i32 i32) -> (i32)` |
| 12 | `Rrd6.TqDg` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `Rrd6.GtW2` | func | `(i32) -> (i32)` |
| 14 | `Rrd6.LiLY` | func | `(i32 i32) -> (i32)` |
| 15 | `Rrd6.VN0h` | func | `(i32 i32) -> (i32)` |
| 16 | `Rrd6.HYt3` | func | `(i32 i32) -> ()` |
| 17 | `Rrd6.VcMy` | func | `(i32) -> (i32)` |
| 18 | `Rrd6.NbOb` | func | `(i32) -> (i32)` |
| 19 | `Rrd6.NIHZ` | func | `(i32) -> (i32)` |
| 20 | `Rrd6.aPA1` | func | `(i32 i32) -> (i32)` |
| 21 | `Rrd6.ueKl` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `Rrd6.BqEz` | func | `(i32 i32 i32) -> ()` |
| 23 | `Rrd6.BEfq` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `Rrd6.WPgO` | func | `(i32) -> (i32)` |
| 25 | `Rrd6.wNTU` | func | `(i32) -> (i32)` |
| 26 | `Rrd6.O7qg` | func | `(i32) -> (i32)` |
| 27 | `Rrd6.LvFM` | func | `(i32) -> (i32)` |
| 28 | `Rrd6.U8hd` | func | `(i32) -> (i32)` |
| 29 | `Rrd6.ujYM` | func | `(i32) -> (i32)` |
| 30 | `Rrd6.nS2e` | func | `() -> (i32)` |
| 31 | `Rrd6.NkIy` | func | `(i32 i32 i32) -> ()` |
| 32 | `Rrd6.MkFn` | func | `(i32 i32) -> (i32)` |
| 33 | `Rrd6.TY3d` | func | `(i32) -> (i32)` |
| 34 | `Rrd6.S4dw` | func | `(i32) -> (i32)` |
| 35 | `Rrd6.fm1O` | func | `(i32) -> ()` |
| 36 | `Rrd6.Fjs1` | func | `(i32) -> (i32)` |
| 37 | `Rrd6.H69d` | func | `(i32) -> (i32)` |
| 38 | `Rrd6.TPxt` | func | `(i32) -> ()` |
| 39 | `Rrd6.DxeM` | func | `(i32 i32) -> (i32)` |
| 40 | `Rrd6.X0O4` | func | `(i32 i32) -> ()` |
| 41 | `Rrd6.famh` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `Rrd6.v7ed` | func | `(i32) -> ()` |
| 43 | `Rrd6.yb3p` | func | `(i32) -> ()` |
| 44 | `Rrd6.F8kk` | func | `() -> (i32)` |
| 45 | `Rrd6.YkHz` | func | `(i32 i32) -> (i32)` |
| 46 | `Rrd6.mCva` | func | `(i32 i32) -> (i32)` |
| 47 | `Rrd6.QyLn` | func | `(i32) -> (i32)` |
| 48 | `Rrd6.dlFq` | func | `(i32) -> (i32)` |
| 49 | `Rrd6.P8K5` | func | `(i32) -> (i32)` |
| 50 | `Rrd6.DTHz` | func | `(i32 i32) -> ()` |
| 51 | `Rrd6.gDqK` | func | `(i32) -> (i32)` |
| 52 | `Rrd6.AMyq` | func | `(i32) -> ()` |
| 53 | `Rrd6.O6Mu` | func | `(i32 i32) -> (i32)` |
| 54 | `Rrd6.CIXa` | func | `(i32) -> (i32)` |
| 55 | `Rrd6.GuGJ` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `Rrd6.jMhr` | func | `(i32) -> (i32)` |
| 57 | `Rrd6.x1EO` | func | `(i32 i32) -> ()` |
| 58 | `Rrd6.rY7t` | func | `(i32 i32) -> (i32)` |
| 59 | `Rrd6.gk10` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `Rrd6.if1D` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `Rrd6.KXPD` | func | `(i32) -> ()` |
| 62 | `Rrd6.P45Q` | func | `(i32 i32 i32) -> ()` |
| 63 | `Rrd6.arU3` | func | `(i32 i32) -> ()` |
| 64 | `Rrd6.NRuf` | func | `(i32) -> (i32)` |
| 65 | `Rrd6.Ldqc` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `Rrd6.VcQ8` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `Rrd6.CkKH` | func | `(i32) -> ()` |
| 68 | `Rrd6.hiv6` | func | `(i32 i32 i32) -> ()` |
| 69 | `Rrd6.mtsj` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `Rrd6.JGtj` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `Rrd6.ebRI` | func | `(i32 i32 f64) -> ()` |
| 72 | `Rrd6.Z1oz` | func | `(i32) -> (i32)` |
| 73 | `Rrd6.d9p7` | func | `(i32 i32) -> ()` |
| 74 | `Rrd6.DlLg` | func | `(i32 i32 i32) -> ()` |
| 75 | `Rrd6.KvCY` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `Rrd6.KlnF` | func | `(i32 i32) -> ()` |
| 77 | `Rrd6.XpNS` | func | `(i32 i32 i32) -> ()` |
| 78 | `Rrd6.pO4j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `Rrd6.QwME` | func | `(i32) -> ()` |
| 80 | `Rrd6.by4s` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `Rrd6.C6QJ` | func | `(i32 i32 i32) -> ()` |
| 82 | `Rrd6.xAJO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `Rrd6.mViz` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `Rrd6.LHLt` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `Rrd6.IqRv` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `Rrd6.QwTP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `Rrd6.RdqH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `Rrd6.dCQA` | func | `(i32 i32 i32) -> ()` |
| 89 | `Rrd6.NqVz` | func | `(i32) -> ()` |
| 90 | `Rrd6.Ye1M` | func | `(i32) -> (i32)` |
| 91 | `Rrd6.vZVK` | func | `(i32 i32) -> (i32)` |
| 92 | `Rrd6.YuvY` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `Rrd6.NalE` | func | `(i32 i32 i32) -> ()` |
| 94 | `Rrd6.Uf1V` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `Rrd6.jNCI` | func | `() -> (f64)` |
| 96 | `Rrd6.Fdt2` | func | `() -> (f64)` |
| 97 | `Rrd6.mZxB` | func | `(i32 i32) -> ()` |
| 98 | `Rrd6.Wb9K` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `Rrd6.tJvx` | func | `(i32) -> (i32)` |
| 100 | `Rrd6.kJBw` | func | `(i32) -> (i32)` |
| 101 | `Rrd6.Efra` | func | `(i32) -> (i32)` |
| 102 | `Rrd6.B4Wm` | func | `() -> (i32)` |
| 103 | `Rrd6.nKEY` | func | `() -> (i32)` |
| 104 | `Rrd6.dwgF` | func | `() -> (i32)` |
| 105 | `Rrd6.mgij` | func | `() -> (i32)` |
| 106 | `Rrd6.frfZ` | func | `(i32 i32) -> (i32)` |
| 107 | `Rrd6.bdDi` | func | `(i32) -> ()` |
| 108 | `Rrd6.MSbA` | func | `(i32 i32) -> (i32)` |
| 109 | `Rrd6.uaeP` | func | `(i32) -> (i32)` |
| 110 | `Rrd6.mP9f` | func | `() -> (f64)` |
| 111 | `Rrd6.boUM` | func | `(i32 i32) -> (i32)` |
| 112 | `Rrd6.AHWZ` | func | `(i32) -> (i32)` |
| 113 | `Rrd6.Btlc` | func | `(i32 i32) -> ()` |
| 114 | `Rrd6.dccj` | func | `(i32 i32) -> ()` |
| 115 | `Rrd6.FoOC` | func | `(i32 i32) -> ()` |
| 116 | `Rrd6.i6Ez` | func | `(i32 f32) -> ()` |
| 117 | `Rrd6.XP2H` | func | `(i32 f32) -> ()` |
| 118 | `Rrd6.Zof4` | func | `(i32 i32) -> ()` |
| 119 | `Rrd6.fFRi` | func | `(i32 i32) -> ()` |
| 120 | `Rrd6.A4yG` | func | `(i32 i32) -> ()` |
| 121 | `Rrd6.FWeF` | func | `(i32 i32) -> ()` |
| 122 | `Rrd6.Xe2X` | func | `(i32 i32 i32) -> ()` |
| 123 | `Rrd6.CNAw` | func | `(i32 i32) -> (i32)` |
| 124 | `Rrd6.glfa` | func | `(i32 i32) -> (i32)` |
| 125 | `Rrd6.vFda` | func | `(i32 i32) -> ()` |
| 126 | `Rrd6.J1Xc` | func | `(i32 i32) -> ()` |
| 127 | `Rrd6.KvAZ` | func | `(i32 i32) -> ()` |
| 128 | `Rrd6.JqDT` | func | `(i32 i32) -> ()` |
| 129 | `Rrd6.qmv7` | func | `(i32 f64) -> ()` |
| 130 | `Rrd6.jfnC` | func | `(i32 f64) -> ()` |
| 131 | `Rrd6.Kr8g` | func | `(i32 i32) -> ()` |
| 132 | `Rrd6.Wn3T` | func | `(i32 i32 i32) -> ()` |
| 133 | `Rrd6.XQXM` | func | `(i32 i32) -> ()` |
| 134 | `Rrd6.YO9G` | func | `(i32 i32) -> (i32)` |
| 135 | `Rrd6.sgzY` | func | `(i32 i32 i32) -> ()` |
| 136 | `Rrd6.hg7N` | func | `(i32 i32 i32) -> ()` |
| 137 | `Rrd6.SKgc` | func | `(i32 i32) -> (i32)` |
| 138 | `Rrd6.W5yo` | func | `(i32 i32) -> (i32)` |
| 139 | `Rrd6.BaM6` | func | `(i32 i32 i32) -> ()` |
| 140 | `Rrd6.xflm` | func | `(i32 i32 i32) -> ()` |
| 141 | `Rrd6.wpLU` | func | `(i32 i32) -> (i32)` |
| 142 | `Rrd6.pLJ7` | func | `(i32) -> (i32)` |
| 143 | `Rrd6.eVxZ` | func | `(i32) -> (i32)` |
| 144 | `Rrd6.Zdf3` | func | `(i32 i32) -> ()` |
| 145 | `Rrd6.ZOF2` | func | `(i32 i32) -> ()` |
| 146 | `Rrd6.xeTc` | func | `(i32 i32) -> ()` |
| 147 | `Rrd6.FNte` | func | `(i32 i32) -> ()` |
| 148 | `Rrd6.yAUf` | func | `(i32 i32) -> ()` |
| 149 | `Rrd6.SHlZ` | func | `(i32 i32) -> ()` |
| 150 | `Rrd6.xIqK` | func | `(i32 i32) -> ()` |
| 151 | `Rrd6.HnlE` | func | `(i32 f64) -> ()` |
| 152 | `Rrd6.s7D3` | func | `(i32 i32) -> ()` |
| 153 | `Rrd6.mWAL` | func | `(i32 i32) -> ()` |
| 154 | `Rrd6.njPz` | func | `(i32 i32) -> ()` |
| 155 | `Rrd6.Eu9v` | func | `(i32 i32) -> ()` |
| 156 | `Rrd6.GNfC` | func | `(i32 i32) -> ()` |
| 157 | `Rrd6.k7zg` | func | `(i32 i32) -> ()` |
| 158 | `Rrd6.cVLR` | func | `(i32 i32) -> ()` |
| 159 | `Rrd6.En9n` | func | `(i32 i32) -> ()` |
| 160 | `Rrd6.Hul4` | func | `(i32 i32) -> ()` |
| 161 | `Rrd6.RJJQ` | func | `(i32 i32 i32) -> ()` |
| 162 | `Rrd6.dlvj` | func | `(i32 i32 i32) -> ()` |
| 163 | `Rrd6.sZS0` | func | `(i32 i32) -> (i32)` |
| 164 | `Rrd6.WuFX` | func | `(i32 i32) -> ()` |
| 165 | `Rrd6.Vf1J` | func | `(i32 i32) -> ()` |
| 166 | `Rrd6.Yyfz` | func | `(i32 f64) -> ()` |
| 167 | `Rrd6.PMcd` | func | `(i32 i32) -> ()` |
| 168 | `Rrd6.CPhx` | func | `(i32 i32) -> ()` |
| 169 | `Rrd6.mUra` | func | `(i32 i32) -> ()` |
| 170 | `Rrd6.JEWl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `Rrd6.pfDg` | func | `(i32 i32) -> ()` |
| 172 | `Rrd6.ZX3u` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `Rrd6.GHPm` | func | `(i32 f64) -> ()` |
| 174 | `Rrd6.Um6e` | func | `(i32 f64) -> ()` |
| 175 | `Rrd6.MVEq` | func | `(i32 f64) -> ()` |
| 176 | `Rrd6.ZQwh` | func | `(i32 f64) -> ()` |
| 177 | `Rrd6.ZFFx` | func | `(i32 i32) -> ()` |
| 178 | `Rrd6.r3MK` | func | `(i32 i32) -> ()` |
| 179 | `Rrd6.GUiC` | func | `(i32 i32) -> ()` |
| 180 | `Rrd6.Hfld` | func | `(i32 i32) -> ()` |
| 181 | `Rrd6.lkvJ` | func | `(i32 i32) -> ()` |
| 182 | `Rrd6.xlqx` | func | `(i32 i32 i32) -> ()` |
| 183 | `Rrd6.P2J6` | func | `(i32 i32) -> ()` |
| 184 | `Rrd6.Cue0` | func | `(i32 f32) -> ()` |
| 185 | `Rrd6.d0jr` | func | `(i32 i32) -> ()` |
| 186 | `Rrd6.xQxw` | func | `(i32 i32) -> ()` |
| 187 | `Rrd6.GYHN` | func | `(i32 i32) -> ()` |
| 188 | `Rrd6.DKcf` | func | `(i32 i32) -> ()` |
| 189 | `Rrd6.dXoK` | func | `(i32 i32) -> ()` |
| 190 | `Rrd6.goa9` | func | `(i32 i32) -> ()` |
| 191 | `Rrd6.phlu` | func | `(i32 i32) -> ()` |
| 192 | `Rrd6.S3Fa` | func | `(i32 i32) -> ()` |
| 193 | `Rrd6.peIj` | func | `(i32 i32) -> ()` |
| 194 | `Rrd6.mpno` | func | `(i32 i32) -> ()` |
| 195 | `Rrd6.YBgs` | func | `(i32 i32) -> ()` |
| 196 | `Rrd6.UqCC` | func | `(i32 i32) -> ()` |
| 197 | `Rrd6.SvmY` | func | `(i32 i32) -> (i32)` |
| 198 | `Rrd6.oJuy` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `Rrd6.GzTQ` | func | `(i32 i32) -> ()` |
| 200 | `Rrd6.B9e4` | func | `(i32 i32 i32) -> ()` |
| 201 | `Rrd6.j5fu` | func | `(i32 i32) -> (i32)` |
| 202 | `Rrd6.Tbx2` | func | `(i32) -> (i32)` |
| 203 | `Rrd6.xIbJ` | func | `(i32 i32) -> ()` |
| 204 | `Rrd6.d4UJ` | func | `(i32 i32) -> ()` |
| 205 | `Rrd6.WmAr` | func | `(i32 i32) -> ()` |
| 206 | `Rrd6.YNgw` | func | `(i32 i32) -> ()` |
| 207 | `Rrd6.i5mF` | func | `(i32 i32) -> ()` |
| 208 | `Rrd6.HMp9` | func | `(i32 i32) -> ()` |
| 209 | `Rrd6.hKUj` | func | `(i32 i32) -> ()` |
| 210 | `Rrd6.syxt` | func | `(i32 i32) -> ()` |
| 211 | `Rrd6.x4aB` | func | `(i32) -> (i32)` |
| 212 | `Rrd6.xvXu` | func | `(i32 i32 i32) -> ()` |
| 213 | `Rrd6.tluz` | func | `(i32 i32) -> ()` |
| 214 | `Rrd6.RPN1` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `Rrd6.Gctj` | func | `(i32 i32) -> ()` |
| 216 | `Rrd6.rP4N` | func | `(i32) -> ()` |
| 217 | `Rrd6.Rrxo` | func | `(i32 i32) -> ()` |
| 218 | `Rrd6.UdDC` | func | `(i32) -> (i32)` |
| 219 | `Rrd6.fGlr` | func | `(i32 i32 i32) -> ()` |
| 220 | `Rrd6.OEww` | func | `(i32 i32) -> ()` |
| 221 | `Rrd6.nSgj` | func | `(i32 i32) -> ()` |
| 222 | `Rrd6.E4aJ` | func | `(i32 i32) -> ()` |
| 223 | `Rrd6.aFX3` | func | `(i32 i32) -> ()` |
| 224 | `Rrd6.LYYj` | func | `(i32 i32) -> (i32)` |
| 225 | `Rrd6.AJvy` | func | `(i32 i32) -> ()` |
| 226 | `Rrd6.w3hy` | func | `(i32 i32) -> ()` |
| 227 | `Rrd6.aAIl` | func | `(i32 i32) -> ()` |
| 228 | `Rrd6.FGD7` | func | `(i32 i32) -> ()` |
| 229 | `Rrd6.RTMV` | func | `(i32 i32) -> ()` |
| 230 | `Rrd6.GMw0` | func | `(i32 i32) -> ()` |
| 231 | `Rrd6.BNUl` | func | `(i32 i32) -> ()` |
| 232 | `Rrd6.TeCI` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `Rrd6.x1Rh` | func | `(i32) -> (i32)` |
| 234 | `Rrd6.cyb1` | func | `(i32) -> ()` |
| 235 | `Rrd6.a3um` | func | `(i32 f64) -> ()` |
| 236 | `Rrd6.DvHI` | func | `(i32 i32) -> ()` |
| 237 | `Rrd6.f2uv` | func | `(i32 i32) -> ()` |
| 238 | `Rrd6.dRZb` | func | `(i32 i32 i32) -> ()` |
| 239 | `Rrd6.cLdm` | func | `(i32 i32) -> (i32)` |
| 240 | `Rrd6.t9ih` | func | `(i32 i32) -> ()` |
| 241 | `Rrd6.yRD9` | func | `(i32 i32) -> ()` |
| 242 | `Rrd6.gdla` | func | `(i32 i32) -> ()` |
| 243 | `Rrd6.SEOC` | func | `(i32 i32 i32) -> ()` |
| 244 | `Rrd6.GGX3` | func | `(i32 i32) -> ()` |
| 245 | `Rrd6.g5zr` | func | `(i32 i32) -> ()` |
| 246 | `Rrd6.tDo6` | func | `(i32 i32) -> ()` |
| 247 | `Rrd6.LXOI` | func | `(i32 i32 i32) -> ()` |
| 248 | `Rrd6.M6h3` | func | `(i32 i32) -> ()` |
| 249 | `Rrd6.IBmd` | func | `(i32 i32) -> ()` |
| 250 | `Rrd6.wZhf` | func | `(i32 i32 i32) -> ()` |
| 251 | `Rrd6.mzTA` | func | `(i32 i32) -> (i32)` |
| 252 | `Rrd6.JmSE` | func | `(i32 i32) -> ()` |
| 253 | `Rrd6.MHxb` | func | `(i32 i32 i32) -> ()` |
| 254 | `Rrd6.NFKn` | func | `(i32 i32) -> ()` |
| 255 | `Rrd6.U6sF` | func | `(i32 f64) -> ()` |
| 256 | `Rrd6.AFvG` | func | `(i32 i32) -> ()` |
| 257 | `Rrd6.jPsQ` | func | `(i32 f64) -> ()` |
| 258 | `Rrd6.ix7P` | func | `(i32 i32 i32) -> ()` |
| 259 | `Rrd6.IBRx` | func | `(i32 i32) -> ()` |
| 260 | `Rrd6.UBUb` | func | `(i32 i32 i32) -> ()` |
| 261 | `Rrd6.gfeJ` | func | `(i32 i32) -> ()` |
| 262 | `Rrd6.JAPK` | func | `(i32 i32) -> ()` |
| 263 | `Rrd6.XITb` | func | `(i32 i32) -> ()` |
| 264 | `Rrd6.e5I5` | func | `(i32 i32 i32) -> ()` |
| 265 | `Rrd6.W8DE` | func | `(i32 i32) -> ()` |
| 266 | `Rrd6.NfI5` | func | `(i32 i32) -> ()` |
| 267 | `Rrd6.WHZl` | func | `(i32 i32) -> ()` |
| 268 | `Rrd6.WrL4` | func | `(i32 i32) -> ()` |
| 269 | `Rrd6.hgec` | func | `(i32 f32) -> ()` |
| 270 | `Rrd6.iRal` | func | `(i32 f32) -> ()` |
| 271 | `Rrd6.URWW` | func | `(i32 i32) -> ()` |
| 272 | `Rrd6.SluD` | func | `(i32 i32) -> ()` |
| 273 | `Rrd6.SgEY` | func | `(i32 i32) -> ()` |
| 274 | `Rrd6.DF6c` | func | `(i32 i32) -> ()` |
| 275 | `Rrd6.owNY` | func | `(i32 i32) -> ()` |
| 276 | `Rrd6.K3yO` | func | `(i32 i32) -> ()` |
| 277 | `Rrd6.qdqM` | func | `(i32 i32) -> ()` |
| 278 | `Rrd6.Nyzq` | func | `(i32 i32) -> ()` |
| 279 | `Rrd6.SHdH` | func | `(i32 i32) -> ()` |
| 280 | `Rrd6.LdSd` | func | `(i32 i32) -> ()` |
| 281 | `Rrd6.bimY` | func | `(i32 i32) -> ()` |
| 282 | `Rrd6.Ea5g` | func | `(i32 i32) -> ()` |
| 283 | `Rrd6.SoB6` | func | `(i32 i32) -> ()` |
| 284 | `Rrd6.EDQZ` | func | `(i32 i32) -> ()` |
| 285 | `Rrd6.frto` | func | `(i32 i32) -> ()` |
| 286 | `Rrd6.S1f6` | func | `(i32 i32) -> ()` |
| 287 | `Rrd6.zY07` | func | `(i32 i32) -> ()` |
| 288 | `Rrd6.QRnB` | func | `(i32 i32) -> ()` |
| 289 | `Rrd6.He5T` | func | `(i32 i32 i32) -> ()` |
| 290 | `Rrd6.CNKe` | func | `(i32 i32 i32) -> ()` |
| 291 | `Rrd6.EMkA` | func | `(i32 i32) -> ()` |
| 292 | `Rrd6.LRAk` | func | `(i32 i32) -> ()` |
| 293 | `Rrd6.k4Do` | func | `(i32 i32) -> ()` |
| 294 | `Rrd6.xL2E` | func | `(i32 i32) -> ()` |
| 295 | `Rrd6.m8kl` | func | `(i32 i32) -> ()` |
| 296 | `Rrd6.wdrI` | func | `(i32 i32) -> ()` |
| 297 | `Rrd6.lDxm` | func | `(i32 i32) -> ()` |
| 298 | `Rrd6.juYf` | func | `(i32 i32) -> ()` |
| 299 | `Rrd6.K6PN` | func | `(i32 i32) -> ()` |
| 300 | `Rrd6.oVe3` | func | `(i32 i32) -> ()` |
| 301 | `Rrd6.yKT7` | func | `(i32 i32) -> ()` |
| 302 | `Rrd6.zI8e` | func | `(i32 i32) -> (i32)` |
| 303 | `Rrd6.NNOO` | func | `(i32 i32) -> ()` |
| 304 | `Rrd6.bQjH` | func | `(i32 i32 i32) -> ()` |
| 305 | `Rrd6.YdUg` | func | `(i32 i32) -> ()` |
| 306 | `Rrd6.w4jA` | func | `(i32 i32) -> ()` |
| 307 | `Rrd6.F679` | func | `(i32 i32) -> ()` |
| 308 | `Rrd6.e1sP` | func | `(i32 i32 i32) -> ()` |
| 309 | `Rrd6.PcVS` | func | `(i32 i32) -> (i32)` |
| 310 | `Rrd6.r49r` | func | `(i32 i32 i32) -> ()` |
| 311 | `Rrd6.qXqf` | func | `(i32 i32 i32) -> ()` |
| 312 | `Rrd6.ypKs` | func | `(i32 i32) -> ()` |
| 313 | `Rrd6.tHCR` | func | `(i32 i32) -> ()` |
| 314 | `Rrd6.K3D2` | func | `(i32 i32) -> ()` |
| 315 | `Rrd6.SXEw` | func | `(i32 i32) -> ()` |
| 316 | `Rrd6.V6HC` | func | `(i32 i32) -> (i32)` |
| 317 | `Rrd6.HRTJ` | func | `(i32) -> (i32)` |
| 318 | `Rrd6.mQOK` | func | `(i32) -> (i32)` |
| 319 | `Rrd6.IfZy` | func | `(i32) -> (i32)` |
| 320 | `Rrd6.aUZd` | func | `(i32) -> (i32)` |
| 321 | `Rrd6.uNt2` | func | `(i32) -> (i32)` |
| 322 | `Rrd6.lKe0` | func | `(i32) -> (i32)` |
| 323 | `Rrd6.xfOb` | func | `(i32) -> (i32)` |
| 324 | `Rrd6.wfzf` | func | `(i32) -> (i32)` |
| 325 | `Rrd6.dtDt` | func | `(i32) -> (i32)` |
| 326 | `Rrd6.tjm4` | func | `(i32) -> (i32)` |
| 327 | `Rrd6.Zila` | func | `(i32) -> (i32)` |
| 328 | `Rrd6.JhYK` | func | `(i32) -> (i32)` |
| 329 | `Rrd6.k1Ng` | func | `(i32) -> (i32)` |
| 330 | `Rrd6.NM9D` | func | `(i32) -> (i32)` |
| 331 | `Rrd6.fGA0` | func | `(i32) -> (f64)` |
| 332 | `Rrd6.oUQI` | func | `(i32) -> (f64)` |
| 333 | `Rrd6.yksl` | func | `(i32) -> (i32)` |
| 334 | `Rrd6.Tu6Q` | func | `(i32) -> (f64)` |
| 335 | `Rrd6.EHB6` | func | `(i32) -> (i32)` |
| 336 | `Rrd6.qzR1` | func | `(i32) -> (i32)` |
| 337 | `Rrd6.flEO` | func | `(i32) -> (i32)` |
| 338 | `Rrd6.zVDb` | func | `(i32) -> (i32)` |
| 339 | `Rrd6.T7xl` | func | `(i32) -> (i32)` |
| 340 | `Rrd6.sEbX` | func | `(i32) -> (i32)` |
| 341 | `Rrd6.uoAU` | func | `(i32) -> (i32)` |
| 342 | `Rrd6.eHQq` | func | `(i32) -> (i32)` |
| 343 | `Rrd6.Ljbi` | func | `(i32) -> (i32)` |
| 344 | `Rrd6.SnmW` | func | `(i32) -> (i32)` |
| 345 | `Rrd6.XPw3` | func | `(i32) -> (i32)` |
| 346 | `Rrd6.RRuW` | func | `(i32) -> (i32)` |
| 347 | `Rrd6.RZsz` | func | `(i32) -> (i32)` |
| 348 | `Rrd6.txYK` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `Rrd6.mrMw` | func | `() -> (i32)` |
| 350 | `Rrd6.A4j8` | func | `(i32 i32) -> ()` |
| 351 | `Rrd6.HEtF` | func | `(i32 i32 i32) -> ()` |
| 352 | `Rrd6.QLJV` | func | `(i32 i32 i32) -> ()` |
| 353 | `Rrd6.u5jY` | func | `(i32 i32) -> (i32)` |
| 354 | `Rrd6.SwOd` | func | `(i32) -> (i32)` |
| 355 | `Rrd6.grYU` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `Rrd6.fvJO` | func | `(i32) -> ()` |
| 357 | `Rrd6.SaXz` | func | `(i32) -> (i32)` |
| 358 | `Rrd6.cXpE` | func | `(i32 i32) -> ()` |
| 359 | `Rrd6.j7p0` | func | `(i32) -> (i32)` |
| 360 | `Rrd6.nLzi` | func | `(i32) -> (i32)` |
| 361 | `Rrd6.kQAq` | func | `(i32) -> (i32)` |
| 362 | `Rrd6.zlGF` | func | `(i32) -> (i32)` |
| 363 | `Rrd6.S4gL` | func | `(i32) -> (i32)` |
| 364 | `Rrd6.jvRa` | func | `(i32 i32) -> ()` |
| 365 | `Rrd6.zooH` | func | `(i32 i32) -> ()` |
| 366 | `Rrd6.XeLB` | func | `(i32 i32) -> ()` |
| 367 | `Rrd6.GZ0H` | func | `(i32 i32) -> ()` |
| 368 | `Rrd6.iisk` | func | `(i32 i32) -> ()` |
| 369 | `Rrd6.vnxh` | func | `(i32 i32) -> ()` |
| 370 | `Rrd6.nOF4` | func | `(i32 i32) -> ()` |
| 371 | `Rrd6.nXIY` | func | `(i32 i32 i32) -> ()` |
| 372 | `Rrd6.Rzel` | func | `(i32 i32) -> ()` |
| 373 | `Rrd6.JITn` | func | `(i32 i32) -> (i32)` |
| 374 | `Rrd6.NxGj` | func | `(i32) -> (i32)` |
| 375 | `Rrd6.IXDA` | func | `(i32) -> (i32)` |
| 376 | `Rrd6.Kttf` | func | `(i32 i32) -> ()` |
| 377 | `Rrd6.h1BN` | func | `(i32) -> (i32)` |
| 378 | `Rrd6.pVOd` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `Rrd6.vZ82` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `Rrd6.JCPg` | func | `(i32 i32) -> ()` |
| 381 | `Rrd6.p2lo` | func | `(i32) -> (i32)` |
| 382 | `Rrd6.ABqq` | func | `(i32) -> (i32)` |
| 383 | `Rrd6.d1cn` | func | `(i32) -> (i32)` |
| 384 | `Rrd6.eXAv` | func | `(i32) -> (i32)` |
| 385 | `Rrd6.rvyx` | func | `(i32) -> (i32)` |
| 386 | `Rrd6.G1Ib` | func | `(i32) -> (i32)` |
| 387 | `Rrd6.oHNn` | func | `(i32 i32) -> ()` |
| 388 | `Rrd6.qVVa` | func | `(i32 i32) -> (i32)` |
| 389 | `Rrd6.B9n8` | func | `(i32 i32) -> (i32)` |
| 390 | `Rrd6.hNvr` | func | `(i32 i32) -> (i32)` |
| 391 | `Rrd6.AtUZ` | func | `(i32 i32) -> (i32)` |
| 392 | `Rrd6.P7Sl` | func | `(i32 i32) -> (i32)` |
| 393 | `Rrd6.zKrr` | func | `(i32 i32) -> (i32)` |
| 394 | `Rrd6.EVZ9` | func | `(f64) -> (i32)` |
| 395 | `Rrd6.PnWk` | func | `(i32 i32) -> (i32)` |
| 396 | `Rrd6.x5Pb` | func | `(i32 i32) -> (i32)` |

## Exports

180 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `l53C` | func | 3732 | `() -> (i32)` |
| `UUb3` | func | 3514 | `(i32 i32 i32) -> (i32 i32)` |
| `Xnja` | func | 2862 | `(i32) -> (i32)` |
| `zj5R` | func | 2427 | `(i32 i32) -> (i32)` |
| `xEkY` | func | 2757 | `(i32 i32) -> (i32)` |
| `HzY2` | func | 3126 | `(i32 i32) -> ()` |
| `ciAt` | func | 918 | `(i32 i32 i32) -> (i32)` |
| `nUf7` | func | 1594 | `(i32 i32 i32) -> (i32)` |
| `FDyr` | func | 3458 | `() -> ()` |
| `h94O` | func | 1772 | `(i32 i32) -> (i32)` |
| `tpA8` | func | 3522 | `(i32 i32) -> (i32 i32)` |
| `muYE` | func | 3277 | `(i32) -> (i32)` |
| `bDJY` | func | 2920 | `(i32) -> (i32)` |
| `BIFM` | func | 2790 | `(i32 i32) -> (i32)` |
| `GXJl` | func | 1871 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mjcL` | func | 2571 | `(i32 i32) -> (i32)` |
| `wMCl` | func | 1336 | `(i32 i32) -> ()` |
| `ZhQz` | func | 556 | `(i32 f64 i32) -> (i32)` |
| `tFuk` | func | 3047 | `(i32 i32) -> ()` |
| `plyo` | func | 3535 | `(i32) -> (i32 i32)` |
| `R5nn` | func | 715 | `(i32 i32 i32) -> (i32)` |
| `xPqb` | func | 1020 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `NGM8` | func | 2756 | `(i32 i32) -> (i32)` |
| `U68e` | func | 3672 | `(i32) -> ()` |
| `TPX8` | func | 2962 | `(i32 i32) -> ()` |
| `Vjyj` | func | 3144 | `(i32 i32 i32) -> (i32)` |
| `doMG` | func | 2170 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `udKM` | func | 2914 | `(i32) -> (f64)` |
| `QyUd` | func | 1335 | `(i32 i32) -> (i32)` |
| `clbE` | func | 3523 | `(i32 i32) -> (i32 i32)` |
| `hAnI` | func | 2598 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `na6t` | func | 1714 | `() -> (i32)` |
| `fanb` | func | 3513 | `(i32 i32 i32) -> (i32 i32)` |
| `n6cu` | func | 1948 | `(i32 i32 i32 i32) -> (i32)` |
| `aELk` | func | 1063 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `JPjI` | func | 1525 | `(i32) -> (i32)` |
| `x43r` | func | 3554 | `() -> (i32 i32)` |
| `sVDi` | func | 2665 | `(i32 i32) -> ()` |
| `AxvH` | func | 3527 | `(i32 i32) -> (i32 i32)` |
| `y5QM` | func | 1719 | `(i32) -> (i32)` |
| `lgpP` | func | 3716 | `(i32) -> ()` |
| `ttwl` | func | 3661 | `() -> ()` |
| `b3gw` | func | 3025 | `(i32) -> ()` |
| `bGGR` | func | 3757 | `(i32) -> ()` |
| `LSMU` | func | 1115 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `e5MD` | func | 1806 | `(i32 i32) -> (i32)` |
| `kOOF` | func | 2151 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `q6Lv` | func | 3616 | `() -> (i32)` |
| `LRmu` | func | 2247 | `(i32) -> ()` |
| `I2LF` | func | 1644 | `(i32 f64 f64) -> (i32)` |
| `jUIf` | func | 1739 | `(i32 i32 i32 i32) -> ()` |
| `wBxJ` | func | 2916 | `(i32) -> (i32)` |
| `M2EK` | func | 2426 | `(i32 i32) -> ()` |
| `dNbc` | func | 2406 | `(i32 f64 f64 f64) -> (i32)` |
| `XWUv` | func | 2300 | `(i32) -> (i32)` |
| `w3uV` | func | 3346 | `(i32) -> (f64)` |
| `LqKJ` | func | 2389 | `(i32 f64) -> (i32)` |
| `rDRB` | func | 3659 | `(i32) -> ()` |
| `wI6r` | func | 3514 | `(i32 i32 i32) -> (i32 i32)` |
| `q27p` | func | 2940 | `(i32) -> (i32)` |
| `IuHZ` | func | 1485 | `(i32 i32 i32) -> ()` |
| `zD0c` | func | 2163 | `() -> (i32)` |
| `wrDY` | func | 3141 | `(i32 i32) -> ()` |
| `EdgQ` | func | 2535 | `(i32 i32) -> (i32)` |
| `H9Be` | func | 899 | `(i32 i32 i32 i32) -> (i32)` |
| `zl8G` | func | 1545 | `(i32) -> ()` |
| `m57U` | func | 3540 | `(i32) -> (i32 i32)` |
| `fcWy` | func | 1450 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `X0qo` | func | 3579 | `(i32 i32 i32 i32) -> ()` |
| `TyRM` | func | 2899 | `(i32) -> (i32)` |
| `Udxi` | func | 3742 | `(f64) -> (f64)` |
| `YMRA` | func | 2918 | `(i32) -> (i32)` |
| `WDBL` | func | 1580 | `(i32 i32) -> (i32)` |
| `wG5f` | func | 2938 | `(i32) -> (i32)` |
| `p6m9` | func | 2726 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `JOzK` | func | 2949 | `(i32) -> (i32)` |
| `mkG7` | func | 3493 | `(i32 i32) -> ()` |
| `POkS` | func | 772 | `(i32 i32) -> (i32)` |
| `EAel` | global | 2 | `` |
| `vTNq` | func | 1888 | `(i32 i32) -> (i32)` |
| `MzVy` | func | 2696 | `(i32 i32) -> ()` |
| `yosK` | func | 3479 | `(i32 i32) -> (i32)` |
| `QiTr` | func | 3537 | `(i32) -> (i32 i32)` |
| `JVFf` | func | 1766 | `(i32 i32 i32 i32) -> (i32)` |
| `AOTM` | func | 1665 | `(i32 i32) -> (i32)` |
| `Epch` | func | 1668 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `YVXd` | func | 3588 | `(i32 i32 i32) -> (i32)` |
| `mAU1` | func | 1082 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `QPK4` | func | 3524 | `(i32 i32) -> (i32 i32)` |
| `GLxb` | func | 1650 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `k2IV` | func | 3741 | `() -> (i32)` |
| `mbga` | func | 3746 | `() -> (i32)` |
| `zl2j` | func | 1643 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `kDYs` | func | 3288 | `(i32) -> (i32)` |
| `eSgZ` | func | 3514 | `(i32 i32 i32) -> (i32 i32)` |
| `mIlc` | func | 859 | `(i32) -> (i32)` |
| `VmMP` | func | 1037 | `(i32 i32) -> (i32)` |
| `GNHb` | func | 2242 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `nfmE` | func | 3747 | `() -> (i32)` |
| `MWjx` | func | 3552 | `() -> (i32 i32)` |
| `vQCW` | func | 2807 | `(i32 i32 i32 i32) -> (i32)` |
| `hJbG` | func | 1844 | `(i32 i32 i32 i32) -> (i32)` |
| `Mkht` | func | 2989 | `(i32 i32) -> ()` |
| `hbjD` | func | 904 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `uTri` | func | 2960 | `(i32) -> (i32)` |
| `QuJa` | func | 1534 | `(i32) -> (i32)` |
| `oXSM` | func | 2951 | `(i32 i32) -> (i32)` |
| `l2Jv` | func | 2919 | `(i32) -> (i32)` |
| `sWZs` | func | 2755 | `(i32 i32) -> (i32)` |
| `fuhr` | func | 3048 | `() -> (i32)` |
| `RhrU` | func | 3525 | `(i32 i32) -> (i32 i32)` |
| `zkRf` | func | 2758 | `(i32 i32) -> (i32)` |
| `mEtF` | func | 2092 | `(i32 i32) -> (i32)` |
| `WYNu` | func | 3536 | `(i32) -> (i32 i32)` |
| `YNkm` | global | 1 | `` |
| `BHld` | func | 3326 | `(i32) -> (i32)` |
| `SolI` | func | 1810 | `(i32 f64) -> (f64)` |
| `zbG1` | func | 3526 | `(i32 i32) -> (i32 i32)` |
| `oNm2` | func | 1708 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `nM3y` | func | 1949 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `n5Y2` | func | 2933 | `(i32 i32) -> ()` |
| `CpQD` | func | 2935 | `(i32 i32 i32) -> (i32)` |
| `i8CK` | func | 2841 | `(i32) -> (i32)` |
| `FURk` | func | 3553 | `() -> (i32 i32)` |
| `qMWS` | func | 1901 | `(i32 i32) -> ()` |
| `DgE8` | func | 3299 | `(i32) -> ()` |
| `xvMe` | func | 2816 | `(i32) -> (f64)` |
| `c2Qe` | func | 1905 | `(i32 f64 f64 f64) -> (i32)` |
| `EIlI` | func | 3514 | `(i32 i32 i32) -> (i32 i32)` |
| `V9Mb` | func | 2921 | `(i32) -> (i32)` |
| `SUBX` | func | 3590 | `(i32 i32 i32) -> ()` |
| `hese` | func | 3528 | `(i32 i32) -> (i32 i32)` |
| `arEK` | func | 2362 | `(i32 i32) -> ()` |
| `vh2y` | func | 2235 | `(i32 i32) -> (i32)` |
| `yyDW` | func | 3261 | `(i32) -> (i32)` |
| `CwmP` | func | 3715 | `(i32) -> (i32)` |
| `Lzvp` | func | 2499 | `(i32) -> (i32)` |
| `wXW8` | func | 2939 | `(i32 i32) -> ()` |
| `lLEC` | func | 2959 | `(i32) -> (i32)` |
| `Kt6B` | func | 1451 | `(i32 i32 i32 i32) -> (i32)` |
| `ZNIC` | func | 1758 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MeDr` | func | 2934 | `(i32) -> ()` |
| `QjGW` | func | 3710 | `() -> (f64)` |
| `dsbn` | func | 2923 | `(i32) -> (i32)` |
| `PO3X` | func | 1807 | `(i32 i32) -> (i32)` |
| `h9qe` | func | 2523 | `(i32 f64) -> (i32)` |
| `KB12` | func | 2950 | `(i32 i32) -> (i32)` |
| `eLk4` | func | 2961 | `(i32) -> (i32)` |
| `FES6` | func | 2026 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `i0d6` | func | 2733 | `(i32 i32 i32 i32) -> ()` |
| `cPaB` | func | 2898 | `(i32 i32) -> ()` |
| `ydcm` | func | 2915 | `(i32) -> (i32)` |
| `wZs1` | func | 818 | `(i32 i32) -> (i32)` |
| `iLWX` | func | 2067 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NOku` | func | 1549 | `(i32 i32) -> (i32)` |
| `AHvd` | func | 1064 | `(i32 i32) -> (i32)` |
| `ho3T` | func | 3254 | `(i32) -> (i32)` |
| `X330` | func | 1790 | `(i32 i32) -> (i32)` |
| `qcDT` | func | 3538 | `(i32) -> (i32 i32)` |
| `HxRO` | func | 1820 | `(i32 i32 i32) -> (i32)` |
| `M32C` | func | 2215 | `(i32 i32 f64 f64 f64) -> ()` |
| `fZo6` | func | 3649 | `(i32 i32 i32) -> ()` |
| `FW25` | func | 1505 | `(i32 i32 i32) -> (i32)` |
| `ymM7` | func | 3539 | `(i32) -> (i32 i32)` |
| `asr6` | func | 1983 | `(i32) -> ()` |
| `WfKV` | func | 2922 | `(i32) -> (i32)` |
| `rQmB` | func | 2221 | `(i32 i32) -> ()` |
| `NZ6y` | func | 3487 | `(i32 i32 i32 i32) -> (i32)` |
| `Vbut` | func | 870 | `(i32 i32) -> (i32)` |
| `OkcV` | func | 2189 | `(i32 i32 i32 i32) -> (i32)` |
| `PXYa` | func | 2626 | `(i32 f64) -> (i32)` |
| `EmX1` | func | 2077 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ROkU` | func | 2319 | `(i32) -> (i32)` |
| `idJU` | func | 830 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `h1ki` | func | 3007 | `(i32) -> ()` |
| `gRe6` | func | 2937 | `(i32) -> (i32)` |
| `sG8f` | func | 2909 | `() -> (i32)` |
| `RezW` | func | 2917 | `(i32) -> (i32)` |
| `cook` | func | 2320 | `(i32 i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 898 · max 898
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2584984, `i32` = i32.const 2585972

## Functions

- 3,363 bodies · 4,701,734 code bytes · avg 1.4 KB
- instruction scan: 3,363 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 187 |
| <= 64 bytes | 120 |
| <= 128 bytes | 293 |
| <= 256 bytes | 437 |
| <= 512 bytes | 777 |
| <= 1024 bytes | 688 |
| <= 2048 bytes | 476 |
| <= 4096 bytes | 201 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 39 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 198,871 | 90,016 | local.get×26510, i32.const×9921, i32.load×5676, local.set×4930, local.tee×4652 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 109,672 | 52,929 | local.get×14945, i32.const×6246, i32.add×3137, local.set×2995, i32.load×2924 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 104,312 | 46,446 | local.get×14002, i32.const×5660, local.set×2541, i32.load×2173, i32.add×2124 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 5 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,104 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 75 | 29,603 | 14,235 | local.get×3820, i32.const×1919, local.set×726, br_if×647, i32.load×600 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 22,287 | 10,563 | local.get×2556, i32.load×1241, i32.const×1125, local.tee×1053, end×791 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 13 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,883 | 9,342 | local.get×3467, i32.const×1110, i64.store×977, i32.store×748, i64.const×569 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,394 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 24 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 32 | `(i32 i32 i32 i32) -> (i32)` | 173 | 41,498 | 18,612 | local.get×5277, i32.const×2102, local.set×1024, i32.load×942, br_if×921 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 219 | `(i32 i32) -> ()` | 10 | 38,822 | 18,759 | local.get×6655, i32.load×1840, i32.const×1378, end×1192, i32.add×1062 |
| 248 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 820 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1047 | `(i32 i32) -> (i32)` | 68 | 25,058 | 9,916 | local.get×3012, i32.const×1260, i64.store×622, local.set×494, i32.load×440 |
| 1838 | `(i32 i32) -> (i32)` | 179 | 55,225 | 19,896 | local.get×6651, i32.const×2569, i64.store×1989, i64.const×1108, i64.load×1096 |
| 2289 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2995 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3300 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3323 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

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
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDista
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 629,140 |
| `i32.const` | 265,058 |
| `local.tee` | 114,751 |
| `local.set` | 110,813 |
| `i32.load` | 106,483 |
| `i32.add` | 100,724 |
| `end` | 91,945 |
| `br_if` | 74,408 |
| `i32.store` | 53,378 |
| `block` | 43,007 |
| `i64.store` | 38,522 |
| `i64.const` | 36,623 |
| `call` | 35,371 |
| `if` | 35,321 |
| `i64.load` | 28,470 |
| `i32.sub` | 28,082 |
| `br` | 26,865 |
| `i32.eqz` | 22,486 |
| `select` | 20,162 |
| `i32.load8_u` | 19,295 |
| `i32.and` | 19,264 |
| `i32.ne` | 18,546 |
| `i32.shl` | 18,486 |
| `i32.eq` | 16,252 |
| `i32.store8` | 15,392 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,363/3,363 (degraded: 0)
