# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `g2svyd.62c6887b` · analyzed 2026-12-07T06:03:42+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.785b9cb5844c4d39033f.wasm
> 5,634,151 bytes (5.4 MB) · sha256 `ace36ee56f85d7d3…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `06aca936ac2aac3c.12862` → `2ec3c1971aa690e4.12862` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,215 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,486,903 (4.3 MB) |
| Total local variables | 34,448 |
| Instructions (scanable bodies) | 2,099,541 |
| Data segments / bytes | 3,666 / 1,098,804 |
| Element segments / entries | 1 / 866 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `2ec3c1971aa690e4.12862` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,620 | 187 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,276 | 3215 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,739 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,492,792 | 3215 |
| 11 | data | 1,128,461 | 3666 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `xrFk.jjCz` | memory | `[128..14648]` |
| 0 | `xrFk.YMps` | func | `(i32) -> (i32)` |
| 1 | `xrFk.D0L5` | func | `(i32) -> (f64)` |
| 2 | `xrFk.SKVP` | func | `() -> (i32)` |
| 3 | `xrFk.WjVD` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `xrFk.UIl8` | func | `(i32) -> ()` |
| 5 | `xrFk.kw0s` | func | `(i32 i32) -> (i32)` |
| 6 | `xrFk.Lku9` | func | `(i32) -> (i32)` |
| 7 | `xrFk.N8EY` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `xrFk.xcoV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `xrFk.yQeR` | func | `(i32) -> (i32)` |
| 10 | `xrFk.ARxQ` | func | `(i32 i32) -> ()` |
| 11 | `xrFk.GpTz` | func | `(i32 i32) -> ()` |
| 12 | `xrFk.HLsI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `xrFk.oZWt` | func | `(i32 i32) -> (i32)` |
| 14 | `xrFk.DVMP` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `xrFk.Z7HT` | func | `(i32) -> (i32)` |
| 16 | `xrFk.y3L9` | func | `(i32 i32) -> (i32)` |
| 17 | `xrFk.v8va` | func | `(i32 i32) -> (i32)` |
| 18 | `xrFk.oSrN` | func | `(i32 i32) -> ()` |
| 19 | `xrFk.yRj8` | func | `(i32) -> (i32)` |
| 20 | `xrFk.IqgX` | func | `(i32) -> (i32)` |
| 21 | `xrFk.Xyex` | func | `(i32) -> (i32)` |
| 22 | `xrFk.eeMB` | func | `(i32 i32) -> (i32)` |
| 23 | `xrFk.JnxQ` | func | `(i32 i32 i32) -> ()` |
| 24 | `xrFk.fwL2` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `xrFk.O5py` | func | `(i32) -> (i32)` |
| 26 | `xrFk.zSBh` | func | `(i32) -> (i32)` |
| 27 | `xrFk.J3wF` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `xrFk.r8Of` | func | `(i32 i32) -> (i32)` |
| 29 | `xrFk.fsLc` | func | `(i32 i32) -> ()` |
| 30 | `xrFk.Lx7m` | func | `(i32) -> (i32)` |
| 31 | `xrFk.e8yf` | func | `(i32) -> (i32)` |
| 32 | `xrFk.xGCZ` | func | `(i32) -> (i32)` |
| 33 | `xrFk.noXW` | func | `(i32) -> (i32)` |
| 34 | `xrFk.Y8Gp` | func | `(i32) -> (i32)` |
| 35 | `xrFk.pRIH` | func | `(i32 i32 i32) -> ()` |
| 36 | `xrFk.wQC2` | func | `(i32 i32) -> (i32)` |
| 37 | `xrFk.Nthy` | func | `(i32) -> (i32)` |
| 38 | `xrFk.OZFz` | func | `(i32) -> (i32)` |
| 39 | `xrFk.wgUi` | func | `(i32) -> ()` |
| 40 | `xrFk.owEE` | func | `(i32) -> (i32)` |
| 41 | `xrFk.T5T1` | func | `(i32) -> (i32)` |
| 42 | `xrFk.WhME` | func | `(i32) -> ()` |
| 43 | `xrFk.ZToI` | func | `(i32 i32) -> (i32)` |
| 44 | `xrFk.NHX2` | func | `(i32) -> ()` |
| 45 | `xrFk.eAJC` | func | `(i32 i32) -> ()` |
| 46 | `xrFk.m53E` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `xrFk.nQgf` | func | `(i32) -> ()` |
| 48 | `xrFk.P0sU` | func | `(i32) -> ()` |
| 49 | `xrFk.EKe8` | func | `() -> (i32)` |
| 50 | `xrFk.HPab` | func | `(i32 i32) -> (i32)` |
| 51 | `xrFk.HRmZ` | func | `(i32 i32) -> (i32)` |
| 52 | `xrFk.sRvJ` | func | `(i32) -> (i32)` |
| 53 | `xrFk.PgYx` | func | `(i32) -> (i32)` |
| 54 | `xrFk.q7Lx` | func | `(i32) -> (i32)` |
| 55 | `xrFk.iS52` | func | `(i32) -> (i32)` |
| 56 | `xrFk.g2O3` | func | `(i32) -> ()` |
| 57 | `xrFk.UROg` | func | `(i32 i32) -> (i32)` |
| 58 | `xrFk.fZOB` | func | `(i32) -> (i32)` |
| 59 | `xrFk.n63Q` | func | `(i32 i32) -> ()` |
| 60 | `xrFk.qNHd` | func | `(i32 i32) -> (i32)` |
| 61 | `xrFk.rohj` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `xrFk.SSeM` | func | `(i32 i32 i32) -> (i32)` |
| 63 | `xrFk.OJdm` | func | `(i32 i32 i32) -> ()` |
| 64 | `xrFk.BCPL` | func | `(i32 i32) -> ()` |
| 65 | `xrFk.zQGG` | func | `(i32) -> (i32)` |
| 66 | `xrFk.Lptg` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 67 | `xrFk.YnwZ` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 68 | `xrFk.xfTe` | func | `(i32) -> ()` |
| 69 | `xrFk.Lhh7` | func | `(i32 i32 i32) -> ()` |
| 70 | `xrFk.C5F4` | func | `(i32 i32) -> ()` |
| 71 | `xrFk.GCt1` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 72 | `xrFk.HS6R` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `xrFk.rIX4` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 74 | `xrFk.MxxJ` | func | `(i32 i32 f64) -> ()` |
| 75 | `xrFk.KNBW` | func | `(i32) -> (i32)` |
| 76 | `xrFk.ujna` | func | `(i32 i32) -> ()` |
| 77 | `xrFk.vrQi` | func | `(i32 i32 i32) -> ()` |
| 78 | `xrFk.R9Ru` | func | `(i32 i32 i32 i32) -> ()` |
| 79 | `xrFk.Ib7P` | func | `(i32 i32) -> ()` |
| 80 | `xrFk.EZVT` | func | `(i32 i32 i32) -> ()` |
| 81 | `xrFk.D78V` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 82 | `xrFk.QtRg` | func | `(i32) -> ()` |
| 83 | `xrFk.J3UX` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 84 | `xrFk.bef3` | func | `(i32 i32 i32) -> ()` |
| 85 | `xrFk.BmJq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `xrFk.pQjT` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `xrFk.WlY1` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 88 | `xrFk.Pges` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 89 | `xrFk.Rl0w` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `xrFk.kFuC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 91 | `xrFk.n98S` | func | `(i32 i32 i32) -> ()` |
| 92 | `xrFk.qUIv` | func | `(i32) -> ()` |
| 93 | `xrFk.LlV6` | func | `(i32) -> (i32)` |
| 94 | `xrFk.CYoj` | func | `(i32 i32) -> (i32)` |
| 95 | `xrFk.PuN8` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `xrFk.qf4H` | func | `(i32 i32 i32) -> ()` |
| 97 | `xrFk.b0wK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `xrFk.Iw38` | func | `() -> (f64)` |
| 99 | `xrFk.JUiO` | func | `() -> (f64)` |
| 100 | `xrFk.t5w9` | func | `(i32 i32) -> ()` |
| 101 | `xrFk.MBVS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `xrFk.dSdX` | func | `(i32) -> (i32)` |
| 103 | `xrFk.M5S1` | func | `(i32) -> (i32)` |
| 104 | `xrFk.hfmi` | func | `(i32) -> (i32)` |
| 105 | `xrFk.cp1n` | func | `() -> (i32)` |
| 106 | `xrFk.DHlz` | func | `() -> (i32)` |
| 107 | `xrFk.Nh0F` | func | `() -> (i32)` |
| 108 | `xrFk.NAIv` | func | `() -> (i32)` |
| 109 | `xrFk.JVH5` | func | `(i32 i32) -> (i32)` |
| 110 | `xrFk.IYNd` | func | `(i32) -> ()` |
| 111 | `xrFk.OQr5` | func | `(i32) -> (i32)` |
| 112 | `xrFk.Am2g` | func | `(i32 i32) -> (i32)` |
| 113 | `xrFk.xFBq` | func | `() -> (f64)` |
| 114 | `xrFk.Jkt3` | func | `(i32) -> (i32)` |
| 115 | `xrFk.rjEm` | func | `(i32 i32) -> ()` |
| 116 | `xrFk.vL4A` | func | `(i32 i32) -> ()` |
| 117 | `xrFk.pPQe` | func | `(i32 i32) -> ()` |
| 118 | `xrFk.jlcN` | func | `(i32 f32) -> ()` |
| 119 | `xrFk.By1R` | func | `(i32 f32) -> ()` |
| 120 | `xrFk.htGT` | func | `(i32 i32) -> ()` |
| 121 | `xrFk.x1et` | func | `(i32 i32) -> ()` |
| 122 | `xrFk.w15R` | func | `(i32 i32) -> ()` |
| 123 | `xrFk.TKOB` | func | `(i32 i32) -> ()` |
| 124 | `xrFk.w2oJ` | func | `(i32 i32 i32) -> ()` |
| 125 | `xrFk.qXxH` | func | `(i32 i32) -> (i32)` |
| 126 | `xrFk.mhkC` | func | `(i32 i32) -> ()` |
| 127 | `xrFk.Quej` | func | `(i32 i32) -> ()` |
| 128 | `xrFk.v7NC` | func | `(i32 i32) -> ()` |
| 129 | `xrFk.kXQZ` | func | `(i32 i32) -> ()` |
| 130 | `xrFk.pmjO` | func | `(i32 f64) -> ()` |
| 131 | `xrFk.E807` | func | `(i32 f64) -> ()` |
| 132 | `xrFk.TwMM` | func | `(i32 i32) -> ()` |
| 133 | `xrFk.yItN` | func | `(i32 i32 i32) -> ()` |
| 134 | `xrFk.BEZm` | func | `(i32 i32) -> ()` |
| 135 | `xrFk.LgGd` | func | `(i32 i32) -> (i32)` |
| 136 | `xrFk.uBzu` | func | `(i32 i32 i32) -> ()` |
| 137 | `xrFk.wQeA` | func | `(i32 i32 i32) -> ()` |
| 138 | `xrFk.DZhv` | func | `(i32 i32) -> (i32)` |
| 139 | `xrFk.jktm` | func | `(i32 i32) -> (i32)` |
| 140 | `xrFk.Y3QL` | func | `(i32 i32 i32) -> ()` |
| 141 | `xrFk.fyea` | func | `(i32 i32 i32) -> ()` |
| 142 | `xrFk.CPWR` | func | `(i32 i32) -> (i32)` |
| 143 | `xrFk.t183` | func | `(i32) -> (i32)` |
| 144 | `xrFk.wDGt` | func | `(i32) -> (i32)` |
| 145 | `xrFk.Qlac` | func | `(i32 i32) -> ()` |
| 146 | `xrFk.Dx2U` | func | `(i32 i32) -> ()` |
| 147 | `xrFk.klKz` | func | `(i32 i32) -> ()` |
| 148 | `xrFk.O80M` | func | `(i32 i32) -> ()` |
| 149 | `xrFk.B6nt` | func | `(i32 i32) -> ()` |
| 150 | `xrFk.xQ2E` | func | `(i32 i32) -> ()` |
| 151 | `xrFk.tk2Q` | func | `(i32 i32) -> ()` |
| 152 | `xrFk.cfl6` | func | `(i32 f64) -> ()` |
| 153 | `xrFk.tD05` | func | `(i32 i32) -> ()` |
| 154 | `xrFk.PC9n` | func | `(i32 i32) -> ()` |
| 155 | `xrFk.PVUW` | func | `(i32 i32) -> ()` |
| 156 | `xrFk.x3jE` | func | `(i32 i32) -> ()` |
| 157 | `xrFk.Ua5h` | func | `(i32 i32) -> ()` |
| 158 | `xrFk.E5Md` | func | `(i32 i32) -> ()` |
| 159 | `xrFk.EU6C` | func | `(i32 i32) -> ()` |
| 160 | `xrFk.x5Qw` | func | `(i32 i32) -> ()` |
| 161 | `xrFk.oQJ6` | func | `(i32 i32) -> ()` |
| 162 | `xrFk.kIvH` | func | `(i32 i32 i32) -> ()` |
| 163 | `xrFk.XyKG` | func | `(i32 i32 i32) -> ()` |
| 164 | `xrFk.Hbko` | func | `(i32 i32) -> (i32)` |
| 165 | `xrFk.Qjue` | func | `(i32 i32) -> (i32)` |
| 166 | `xrFk.DZR1` | func | `(i32 i32) -> ()` |
| 167 | `xrFk.uuU1` | func | `(i32 i32) -> ()` |
| 168 | `xrFk.FUoI` | func | `(i32 f64) -> ()` |
| 169 | `xrFk.tkPc` | func | `(i32 i32) -> ()` |
| 170 | `xrFk.I6SV` | func | `(i32 i32) -> ()` |
| 171 | `xrFk.L6X9` | func | `(i32 i32) -> ()` |
| 172 | `xrFk.FhBH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `xrFk.poKI` | func | `(i32 f64) -> ()` |
| 174 | `xrFk.C9hJ` | func | `(i32 f64) -> ()` |
| 175 | `xrFk.zBlu` | func | `(i32 f64) -> ()` |
| 176 | `xrFk.wg6i` | func | `(i32 f64) -> ()` |
| 177 | `xrFk.qmEx` | func | `(i32 i32) -> ()` |
| 178 | `xrFk.JU41` | func | `(i32 i32) -> ()` |
| 179 | `xrFk.TOv8` | func | `(i32 i32) -> ()` |
| 180 | `xrFk.SEcQ` | func | `(i32 i32) -> ()` |
| 181 | `xrFk.sKdt` | func | `(i32 i32) -> ()` |
| 182 | `xrFk.hFaD` | func | `(i32 i32 i32) -> ()` |
| 183 | `xrFk.WOeY` | func | `(i32 i32) -> ()` |
| 184 | `xrFk.qUME` | func | `(i32 f32) -> ()` |
| 185 | `xrFk.qsZD` | func | `(i32 i32) -> ()` |
| 186 | `xrFk.FczL` | func | `(i32 i32) -> ()` |
| 187 | `xrFk.QQJ8` | func | `(i32 i32) -> ()` |
| 188 | `xrFk.JnJg` | func | `(i32 i32) -> ()` |
| 189 | `xrFk.m5nF` | func | `(i32 i32) -> ()` |
| 190 | `xrFk.i4AY` | func | `(i32 i32) -> ()` |
| 191 | `xrFk.QtXX` | func | `(i32 i32) -> ()` |
| 192 | `xrFk.aqfL` | func | `(i32 i32) -> ()` |
| 193 | `xrFk.sIxU` | func | `(i32 i32) -> ()` |
| 194 | `xrFk.q9FN` | func | `(i32 i32) -> ()` |
| 195 | `xrFk.FWV8` | func | `(i32 i32) -> ()` |
| 196 | `xrFk.CtiJ` | func | `(i32 i32) -> ()` |
| 197 | `xrFk.A06s` | func | `(i32 i32) -> (i32)` |
| 198 | `xrFk.FjDK` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `xrFk.Zb92` | func | `(i32 i32) -> ()` |
| 200 | `xrFk.hrIo` | func | `(i32 i32 i32) -> ()` |
| 201 | `xrFk.ETtR` | func | `(i32 i32) -> (i32)` |
| 202 | `xrFk.z5GU` | func | `(i32) -> (i32)` |
| 203 | `xrFk.Fdwr` | func | `(i32 i32) -> ()` |
| 204 | `xrFk.hqnY` | func | `(i32 i32) -> ()` |
| 205 | `xrFk.sJQ2` | func | `(i32 i32) -> ()` |
| 206 | `xrFk.pWWy` | func | `(i32 i32) -> ()` |
| 207 | `xrFk.lpXY` | func | `(i32 i32) -> ()` |
| 208 | `xrFk.cWRk` | func | `(i32 i32) -> ()` |
| 209 | `xrFk.mtdT` | func | `(i32 i32) -> ()` |
| 210 | `xrFk.g6JJ` | func | `(i32 i32) -> ()` |
| 211 | `xrFk.eevm` | func | `(i32) -> (i32)` |
| 212 | `xrFk.nfVP` | func | `(i32 i32 i32) -> ()` |
| 213 | `xrFk.KrTg` | func | `(i32 i32) -> ()` |
| 214 | `xrFk.PGTW` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `xrFk.NnvE` | func | `(i32 i32) -> ()` |
| 216 | `xrFk.WSia` | func | `(i32) -> ()` |
| 217 | `xrFk.lTpC` | func | `(i32 i32) -> ()` |
| 218 | `xrFk.VQht` | func | `(i32) -> (i32)` |
| 219 | `xrFk.lVzK` | func | `(i32 i32 i32) -> ()` |
| 220 | `xrFk.HEvJ` | func | `(i32 i32) -> ()` |
| 221 | `xrFk.BtzI` | func | `(i32 i32) -> ()` |
| 222 | `xrFk.E5Uy` | func | `(i32 i32) -> ()` |
| 223 | `xrFk.rVMp` | func | `(i32 i32) -> ()` |
| 224 | `xrFk.pTQ5` | func | `(i32 i32) -> (i32)` |
| 225 | `xrFk.EpNR` | func | `(i32 i32) -> ()` |
| 226 | `xrFk.DpNr` | func | `(i32 i32) -> ()` |
| 227 | `xrFk.OmPF` | func | `(i32 i32) -> ()` |
| 228 | `xrFk.vVYc` | func | `(i32 i32) -> ()` |
| 229 | `xrFk.o6T7` | func | `(i32 i32) -> ()` |
| 230 | `xrFk.HP7E` | func | `(i32 i32) -> ()` |
| 231 | `xrFk.Cqqr` | func | `(i32 i32) -> ()` |
| 232 | `xrFk.vJdk` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `xrFk.eeRv` | func | `(i32) -> (i32)` |
| 234 | `xrFk.JRtC` | func | `(i32) -> ()` |
| 235 | `xrFk.vGfS` | func | `(i32 f64) -> ()` |
| 236 | `xrFk.mgrq` | func | `(i32 i32) -> ()` |
| 237 | `xrFk.wmj0` | func | `(i32 i32) -> ()` |
| 238 | `xrFk.Jbw3` | func | `(i32 i32 i32) -> ()` |
| 239 | `xrFk.LVjO` | func | `(i32 i32) -> (i32)` |
| 240 | `xrFk.P2ta` | func | `(i32 i32) -> ()` |
| 241 | `xrFk.b9qA` | func | `(i32 i32) -> ()` |
| 242 | `xrFk.ptpZ` | func | `(i32 i32) -> ()` |
| 243 | `xrFk.VXih` | func | `(i32 i32 i32) -> ()` |
| 244 | `xrFk.nZhB` | func | `(i32 i32) -> ()` |
| 245 | `xrFk.iYKH` | func | `(i32 i32) -> ()` |
| 246 | `xrFk.M3AH` | func | `(i32 i32) -> ()` |
| 247 | `xrFk.JeZK` | func | `(i32 i32 i32) -> ()` |
| 248 | `xrFk.kbsV` | func | `(i32 i32) -> ()` |
| 249 | `xrFk.duTv` | func | `(i32 i32) -> ()` |
| 250 | `xrFk.UVUx` | func | `(i32 i32 i32) -> ()` |
| 251 | `xrFk.HML1` | func | `(i32 i32) -> (i32)` |
| 252 | `xrFk.KCUD` | func | `(i32 i32) -> ()` |
| 253 | `xrFk.qIcP` | func | `(i32 i32 i32) -> ()` |
| 254 | `xrFk.sKVX` | func | `(i32 i32) -> ()` |
| 255 | `xrFk.T4CM` | func | `(i32 f64) -> ()` |
| 256 | `xrFk.zfse` | func | `(i32 i32) -> ()` |
| 257 | `xrFk.Tvfm` | func | `(i32 f64) -> ()` |
| 258 | `xrFk.ujF9` | func | `(i32 i32 i32) -> ()` |
| 259 | `xrFk.uVAC` | func | `(i32 i32) -> ()` |
| 260 | `xrFk.raHg` | func | `(i32 i32 i32) -> ()` |
| 261 | `xrFk.SpXQ` | func | `(i32 i32) -> ()` |
| 262 | `xrFk.xGdH` | func | `(i32 i32) -> ()` |
| 263 | `xrFk.CL91` | func | `(i32 i32) -> ()` |
| 264 | `xrFk.PmAd` | func | `(i32 i32 i32) -> ()` |
| 265 | `xrFk.BqZJ` | func | `(i32 i32) -> ()` |
| 266 | `xrFk.MwUj` | func | `(i32 i32) -> ()` |
| 267 | `xrFk.j708` | func | `(i32 i32) -> ()` |
| 268 | `xrFk.sbb2` | func | `(i32 i32) -> ()` |
| 269 | `xrFk.mYQt` | func | `(i32 f32) -> ()` |
| 270 | `xrFk.Nmv3` | func | `(i32 f32) -> ()` |
| 271 | `xrFk.hcBd` | func | `(i32 i32) -> ()` |
| 272 | `xrFk.d0F9` | func | `(i32 i32) -> ()` |
| 273 | `xrFk.mCJ5` | func | `(i32 i32) -> ()` |
| 274 | `xrFk.h95D` | func | `(i32 i32) -> ()` |
| 275 | `xrFk.ssc2` | func | `(i32 i32) -> ()` |
| 276 | `xrFk.S6nx` | func | `(i32 i32) -> ()` |
| 277 | `xrFk.OGMJ` | func | `(i32 i32) -> ()` |
| 278 | `xrFk.aQLo` | func | `(i32 i32) -> ()` |
| 279 | `xrFk.o29y` | func | `(i32 i32) -> ()` |
| 280 | `xrFk.E5iy` | func | `(i32 i32) -> ()` |
| 281 | `xrFk.BeDv` | func | `(i32 i32) -> ()` |
| 282 | `xrFk.VyqP` | func | `(i32 i32) -> ()` |
| 283 | `xrFk.B9dH` | func | `(i32 i32) -> ()` |
| 284 | `xrFk.UShl` | func | `(i32 i32) -> ()` |
| 285 | `xrFk.BOA2` | func | `(i32 i32) -> ()` |
| 286 | `xrFk.Yng1` | func | `(i32 i32) -> ()` |
| 287 | `xrFk.sh2k` | func | `(i32 i32) -> ()` |
| 288 | `xrFk.PWnp` | func | `(i32 i32) -> ()` |
| 289 | `xrFk.br60` | func | `(i32 i32 i32) -> ()` |
| 290 | `xrFk.V0N5` | func | `(i32 i32 i32) -> ()` |
| 291 | `xrFk.fz1X` | func | `(i32 i32) -> ()` |
| 292 | `xrFk.EtqE` | func | `(i32 i32) -> ()` |
| 293 | `xrFk.n4tP` | func | `(i32 i32) -> ()` |
| 294 | `xrFk.MCjj` | func | `(i32 i32) -> ()` |
| 295 | `xrFk.Rvil` | func | `(i32 i32) -> ()` |
| 296 | `xrFk.cjKw` | func | `(i32 i32) -> ()` |
| 297 | `xrFk.shyY` | func | `(i32 i32) -> ()` |
| 298 | `xrFk.fY68` | func | `(i32 i32) -> ()` |
| 299 | `xrFk.KQU8` | func | `(i32 i32) -> ()` |
| 300 | `xrFk.N7N0` | func | `(i32 i32) -> ()` |
| 301 | `xrFk.murz` | func | `(i32 i32) -> ()` |
| 302 | `xrFk.A8gl` | func | `(i32 i32) -> (i32)` |
| 303 | `xrFk.igDo` | func | `(i32 i32) -> ()` |
| 304 | `xrFk.yZNP` | func | `(i32 i32 i32) -> ()` |
| 305 | `xrFk.b1IZ` | func | `(i32 i32) -> ()` |
| 306 | `xrFk.x8sJ` | func | `(i32 i32) -> ()` |
| 307 | `xrFk.yGap` | func | `(i32 i32) -> ()` |
| 308 | `xrFk.LNvI` | func | `(i32 i32 i32) -> ()` |
| 309 | `xrFk.mPzz` | func | `(i32 i32) -> (i32)` |
| 310 | `xrFk.Qe0t` | func | `(i32 i32 i32) -> ()` |
| 311 | `xrFk.xA3G` | func | `(i32 i32 i32) -> ()` |
| 312 | `xrFk.M78c` | func | `(i32 i32) -> ()` |
| 313 | `xrFk.fYyl` | func | `(i32 i32) -> ()` |
| 314 | `xrFk.NUgR` | func | `(i32 i32) -> ()` |
| 315 | `xrFk.XqgA` | func | `(i32 i32) -> ()` |
| 316 | `xrFk.BdAh` | func | `(i32 i32) -> (i32)` |
| 317 | `xrFk.I6bQ` | func | `(i32) -> (i32)` |
| 318 | `xrFk.FwHL` | func | `(i32) -> (i32)` |
| 319 | `xrFk.fE9h` | func | `(i32) -> (i32)` |
| 320 | `xrFk.Aka9` | func | `(i32) -> (i32)` |
| 321 | `xrFk.MAcH` | func | `(i32) -> (i32)` |
| 322 | `xrFk.xDh6` | func | `(i32) -> (i32)` |
| 323 | `xrFk.gRdr` | func | `(i32) -> (i32)` |
| 324 | `xrFk.DAcQ` | func | `(i32) -> (i32)` |
| 325 | `xrFk.QoH8` | func | `(i32) -> (i32)` |
| 326 | `xrFk.tf2x` | func | `(i32) -> (i32)` |
| 327 | `xrFk.TWLO` | func | `(i32) -> (i32)` |
| 328 | `xrFk.hE8X` | func | `(i32) -> (i32)` |
| 329 | `xrFk.R7PZ` | func | `(i32) -> (i32)` |
| 330 | `xrFk.Rc9q` | func | `(i32) -> (i32)` |
| 331 | `xrFk.zQ1Y` | func | `(i32) -> (f64)` |
| 332 | `xrFk.iEqt` | func | `(i32) -> (f64)` |
| 333 | `xrFk.iVnB` | func | `(i32) -> (i32)` |
| 334 | `xrFk.FTcI` | func | `(i32) -> (f64)` |
| 335 | `xrFk.yvSR` | func | `(i32) -> (i32)` |
| 336 | `xrFk.EU8S` | func | `(i32) -> (i32)` |
| 337 | `xrFk.hGZq` | func | `(i32) -> (i32)` |
| 338 | `xrFk.vaFE` | func | `(i32) -> (i32)` |
| 339 | `xrFk.zpOX` | func | `(i32) -> (i32)` |
| 340 | `xrFk.yEZv` | func | `(i32) -> (i32)` |
| 341 | `xrFk.atxN` | func | `(i32) -> (i32)` |
| 342 | `xrFk.zJ2e` | func | `(i32) -> (i32)` |
| 343 | `xrFk.y0Oz` | func | `(i32) -> (i32)` |
| 344 | `xrFk.wtkr` | func | `(i32) -> (i32)` |
| 345 | `xrFk.XOX9` | func | `(i32) -> (i32)` |
| 346 | `xrFk.b1HN` | func | `(i32) -> (i32)` |
| 347 | `xrFk.q6aN` | func | `(i32) -> (i32)` |
| 348 | `xrFk.HfOK` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `xrFk.yIqT` | func | `() -> (i32)` |
| 350 | `xrFk.sJI0` | func | `(i32 i32) -> ()` |
| 351 | `xrFk.gAdi` | func | `(i32 i32 i32) -> ()` |
| 352 | `xrFk.dygb` | func | `(i32 i32 i32) -> ()` |
| 353 | `xrFk.bxhz` | func | `(i32 i32) -> (i32)` |
| 354 | `xrFk.srTC` | func | `(i32) -> (i32)` |
| 355 | `xrFk.U4c2` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `xrFk.JRUC` | func | `(i32) -> ()` |
| 357 | `xrFk.ds6J` | func | `(i32) -> (i32)` |
| 358 | `xrFk.r2q0` | func | `(i32 i32) -> ()` |
| 359 | `xrFk.unju` | func | `(i32) -> (i32)` |
| 360 | `xrFk.Vlyn` | func | `(i32) -> (i32)` |
| 361 | `xrFk.frxu` | func | `(i32) -> (i32)` |
| 362 | `xrFk.R2Wj` | func | `(i32) -> (i32)` |
| 363 | `xrFk.Rn4l` | func | `(i32) -> (i32)` |
| 364 | `xrFk.XcpJ` | func | `(i32 i32) -> ()` |
| 365 | `xrFk.Op7d` | func | `(i32 i32) -> ()` |
| 366 | `xrFk.yeOA` | func | `(i32 i32) -> ()` |
| 367 | `xrFk.XSEt` | func | `(i32 i32) -> ()` |
| 368 | `xrFk.VTVl` | func | `(i32 i32) -> ()` |
| 369 | `xrFk.fc1S` | func | `(i32 i32) -> ()` |
| 370 | `xrFk.iczj` | func | `(i32 i32) -> ()` |
| 371 | `xrFk.EJPW` | func | `(i32 i32 i32) -> ()` |
| 372 | `xrFk.XIDU` | func | `(i32 i32) -> ()` |
| 373 | `xrFk.z3kk` | func | `(i32 i32) -> (i32)` |
| 374 | `xrFk.HNMQ` | func | `(i32) -> (i32)` |
| 375 | `xrFk.ocS5` | func | `(i32) -> (i32)` |
| 376 | `xrFk.tKxU` | func | `(i32 i32) -> ()` |
| 377 | `xrFk.QrMR` | func | `(i32) -> (i32)` |
| 378 | `xrFk.AY8T` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `xrFk.VW9f` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `xrFk.ezpD` | func | `(i32 i32) -> ()` |
| 381 | `xrFk.T6Tu` | func | `(i32) -> (i32)` |
| 382 | `xrFk.WtxZ` | func | `(i32) -> (i32)` |
| 383 | `xrFk.iHT3` | func | `(i32) -> (i32)` |
| 384 | `xrFk.YoLs` | func | `(i32) -> (i32)` |
| 385 | `xrFk.w7yH` | func | `(i32) -> (i32)` |
| 386 | `xrFk.LVtD` | func | `(i32) -> (i32)` |
| 387 | `xrFk.yr4Q` | func | `(i32 i32) -> ()` |
| 388 | `xrFk.z1H6` | func | `(i32 i32) -> (i32)` |
| 389 | `xrFk.uCAq` | func | `(i32 i32) -> (i32)` |
| 390 | `xrFk.zOzJ` | func | `(i32 i32) -> (i32)` |
| 391 | `xrFk.JPe9` | func | `(i32 i32) -> (i32)` |
| 392 | `xrFk.fgne` | func | `(i32 i32) -> (i32)` |
| 393 | `xrFk.vjyZ` | func | `(i32 i32) -> (i32)` |
| 394 | `xrFk.kz8o` | func | `(f64) -> (i32)` |
| 395 | `xrFk.eydW` | func | `(i32 i32) -> (i32)` |
| 396 | `xrFk.YCON` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `tghB` | func | 2118 | `(i32 i32 f64 f64 f64) -> ()` |
| `HZng` | func | 3572 | `(i32) -> ()` |
| `equ7` | func | 1823 | `(i32 i32) -> ()` |
| `qFZe` | func | 903 | `(i32 i32 i32) -> (i32)` |
| `z7pO` | func | 1521 | `(i32) -> ()` |
| `P26z` | func | 3450 | `(i32 i32 i32) -> (i32)` |
| `mV1e` | func | 2920 | `() -> (i32)` |
| `Iip3` | func | 2919 | `(i32 i32) -> ()` |
| `Ymub` | func | 2690 | `(i32 i32 i32 i32) -> (i32)` |
| `Slx8` | func | 1709 | `(i32 i32) -> (i32)` |
| `PnMo` | func | 1810 | `(i32 i32) -> (i32)` |
| `bP82` | func | 2548 | `(i32 f64) -> (i32)` |
| `hcMN` | func | 2796 | `(i32) -> (i32)` |
| `Dyc8` | func | 2815 | `(i32 i32) -> ()` |
| `Epeg` | func | 2741 | `(i32) -> (i32)` |
| `Byli` | func | 2792 | `(i32) -> (i32)` |
| `Th6D` | func | 1439 | `(i32 i32) -> (i32)` |
| `dMYJ` | func | 1407 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Uaym` | func | 1523 | `(i32 i32) -> (i32)` |
| `y9Q6` | func | 2824 | `(i32) -> (i32)` |
| `uKz7` | func | 2637 | `(i32 i32) -> (i32)` |
| `xlMI` | func | 3522 | `() -> ()` |
| `mt0H` | func | 997 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `rf5n` | func | 3155 | `(i32) -> (i32)` |
| `LFNX` | func | 1295 | `(i32 i32) -> (i32)` |
| `sUKR` | func | 2833 | `(i32) -> (i32)` |
| `gbZB` | func | 3399 | `(i32) -> (i32 i32)` |
| `bSU3` | func | 2299 | `(i32 f64 f64 f64) -> (i32)` |
| `LEKb` | func | 1476 | `(i32) -> (i32)` |
| `xWSF` | func | 3388 | `(i32 i32) -> (i32 i32)` |
| `C8QS` | func | 3191 | `(i32) -> (i32)` |
| `AmJs` | func | 2213 | `(i32) -> (i32)` |
| `Hc9x` | func | 1979 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uIgz` | func | 2462 | `(i32 i32) -> (i32)` |
| `ebWr` | func | 2835 | `(i32) -> (i32)` |
| `wrFk` | func | 3598 | `() -> (i32)` |
| `y9Et` | func | 1774 | `(i32 i32 i32 i32) -> (i32)` |
| `zUnk` | func | 1754 | `(i32 i32 i32) -> (i32)` |
| `rQ8J` | func | 1651 | `() -> (i32)` |
| `WMjQ` | func | 1827 | `(i32 f64 f64 f64) -> (i32)` |
| `tzaB` | func | 3353 | `(i32 i32 i32 i32) -> (i32)` |
| `yerf` | func | 3567 | `() -> (f64)` |
| `k7Or` | func | 1696 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dzKO` | global | 2 | `` |
| `V6wW` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `GyLD` | func | 3571 | `(i32) -> (i32)` |
| `NCxe` | func | 2791 | `(i32) -> (i32)` |
| `AG4x` | func | 2282 | `(i32 f64) -> (i32)` |
| `memory` | memory | 0 | `` |
| `hijx` | func | 1938 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `QLv0` | func | 3441 | `(i32 i32 i32 i32) -> ()` |
| `T2LG` | func | 3609 | `(i32) -> ()` |
| `NZf2` | func | 549 | `(i32 f64 i32) -> (i32)` |
| `Gwxx` | func | 1484 | `(i32) -> (i32)` |
| `VrYm` | func | 2816 | `(i32) -> (i32)` |
| `YHKl` | func | 2547 | `(i32 i32) -> ()` |
| `JUMr` | func | 1497 | `(i32 i32) -> (i32)` |
| `ZaqG` | func | 3118 | `(i32) -> (i32)` |
| `yRpr` | func | 1458 | `(i32 i32 i32) -> (i32)` |
| `FPoo` | func | 2195 | `(i32) -> (i32)` |
| `z5Eo` | func | 843 | `(i32) -> (i32)` |
| `vtbi` | func | 2992 | `(i32 i32) -> ()` |
| `mN99` | func | 2125 | `(i32 i32) -> ()` |
| `oGVF` | func | 1036 | `(i32 i32) -> (i32)` |
| `hGvO` | func | 3144 | `(i32) -> (i32)` |
| `X5Kv` | func | 3417 | `() -> (i32 i32)` |
| `vbOV` | func | 2789 | `(i32) -> (i32)` |
| `fujg` | func | 3452 | `(i32 i32 i32) -> ()` |
| `jMEY` | func | 1459 | `(i32 i32 i32) -> ()` |
| `kvF3` | func | 2898 | `(i32) -> ()` |
| `b52u` | func | 1414 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `ZyN1` | func | 1743 | `(i32 f64) -> (f64)` |
| `dAAM` | func | 1055 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `XmB5` | func | 2067 | `() -> (i32)` |
| `yr50` | func | 2809 | `(i32 i32) -> ()` |
| `twrh` | func | 3404 | `(i32) -> (i32 i32)` |
| `wI9m` | func | 2774 | `(i32 i32) -> ()` |
| `EHjQ` | func | 887 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vq8W` | func | 2826 | `(i32 i32) -> (i32)` |
| `on8b` | func | 2343 | `(i32 i32) -> (i32)` |
| `z6OF` | func | 3387 | `(i32 i32) -> (i32 i32)` |
| `DErl` | func | 2862 | `(i32 i32) -> ()` |
| `gL74` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `hiIg` | func | 2149 | `(i32) -> ()` |
| `CdXo` | func | 3594 | `(f64) -> (f64)` |
| `p8eU` | func | 696 | `(i32 i32 i32) -> (i32)` |
| `gBye` | func | 1741 | `(i32 i32) -> (i32)` |
| `aon8` | func | 2057 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `oHGJ` | func | 1655 | `(i32) -> (i32)` |
| `YutO` | global | 1 | `` |
| `Zr81` | func | 3403 | `(i32) -> (i32 i32)` |
| `HcqL` | func | 1591 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dtE8` | func | 852 | `(i32 i32) -> (i32)` |
| `qIjM` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `BDA6` | func | 1614 | `(i32 i32) -> (i32)` |
| `Isp3` | func | 2074 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `dgyF` | func | 760 | `(i32 i32) -> (i32)` |
| `wx80` | func | 2636 | `(i32 i32) -> (i32)` |
| `g4Y6` | func | 1702 | `(i32 i32 i32 i32) -> (i32)` |
| `kgb0` | func | 1740 | `(i32 i32) -> (i32)` |
| `pnmF` | func | 3479 | `() -> (i32)` |
| `O9kl` | func | 3389 | `(i32 i32) -> (i32 i32)` |
| `FHuq` | func | 2810 | `(i32) -> ()` |
| `lsTx` | func | 2834 | `(i32) -> (i32)` |
| `evcU` | func | 2390 | `(i32) -> (i32)` |
| `bOWy` | func | 2613 | `(i32 i32 i32 i32) -> ()` |
| `LkGH` | func | 2794 | `(i32) -> (i32)` |
| `QJxD` | func | 2001 | `(i32 i32) -> (i32)` |
| `vYHP` | func | 2797 | `(i32) -> (i32)` |
| `JZQS` | func | 3418 | `() -> (i32 i32)` |
| `UERx` | func | 2790 | `(i32) -> (i32)` |
| `ew5L` | func | 2720 | `(i32) -> (i32)` |
| `lriT` | func | 1035 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Gzud` | func | 1723 | `(i32 i32) -> (i32)` |
| `O2PN` | func | 3127 | `(i32) -> (i32)` |
| `d1bI` | func | 2814 | `(i32) -> (i32)` |
| `LHbf` | func | 2675 | `(i32 i32) -> (i32)` |
| `gRSW` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YYrK` | func | 3007 | `(i32 i32) -> ()` |
| `Cz1s` | func | 2661 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `aPmm` | func | 3510 | `(i32 i32 i32) -> ()` |
| `t5cw` | func | 3390 | `(i32 i32) -> (i32 i32)` |
| `wjD1` | func | 882 | `(i32 i32 i32 i32) -> (i32)` |
| `sd6w` | func | 1675 | `(i32 i32 i32 i32) -> ()` |
| `PZl4` | func | 2092 | `(i32 i32 i32 i32) -> (i32)` |
| `Bl2D` | func | 3386 | `(i32 i32) -> (i32 i32)` |
| `bhrc` | func | 3520 | `(i32) -> ()` |
| `gwfl` | func | 1643 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Gq1B` | func | 819 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NpmF` | func | 2883 | `() -> (i32)` |
| `tHqL` | func | 1069 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hLWI` | func | 3401 | `(i32) -> (i32 i32)` |
| `mOiZ` | func | 2775 | `(i32) -> (i32)` |
| `WN0p` | func | 1896 | `(i32) -> ()` |
| `Jjjj` | func | 2254 | `(i32 i32) -> ()` |
| `V9d9` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `FrDT` | func | 1358 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sQYC` | func | 2142 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `UEAt` | func | 3392 | `(i32 i32) -> (i32 i32)` |
| `ynCb` | func | 3416 | `() -> (i32 i32)` |
| `K3ph` | func | 2788 | `(i32) -> (f64)` |
| `cde3` | func | 1987 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gAk6` | func | 2813 | `(i32) -> (i32)` |
| `rdjX` | func | 1296 | `(i32 i32) -> ()` |
| `TZmn` | func | 3391 | `(i32 i32) -> (i32 i32)` |
| `nZSy` | func | 2423 | `(i32 i32) -> (i32)` |
| `Sxy9` | func | 2578 | `(i32 i32) -> ()` |
| `JSL5` | func | 3378 | `(i32 i32 i32) -> (i32 i32)` |
| `URnt` | func | 1408 | `(i32 i32 i32 i32) -> (i32)` |
| `rDid` | func | 725 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RB5l` | func | 3346 | `(i32 i32) -> (i32)` |
| `CxWR` | func | 2136 | `(i32 i32) -> (i32)` |
| `QSj2` | func | 2638 | `(i32 i32) -> (i32)` |
| `G5FX` | func | 3402 | `(i32) -> (i32 i32)` |
| `KIvK` | func | 3166 | `(i32) -> ()` |
| `ExI4` | func | 2882 | `(i32) -> ()` |
| `JuXW` | func | 2793 | `(i32) -> (i32)` |
| `LE3e` | func | 2825 | `(i32 i32) -> (i32)` |
| `ZIBQ` | func | 2214 | `(i32 i32 i32 i32) -> ()` |
| `Hh3o` | func | 2319 | `(i32 i32) -> ()` |
| `snmc` | func | 1537 | `(i32 i32 i32) -> (i32)` |
| `UBoN` | func | 1584 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `YPNy` | func | 1866 | `(i32 i32 i32 i32) -> (i32)` |
| `bXXp` | func | 2635 | `(i32 i32) -> (i32)` |
| `H91l` | func | 804 | `(i32 i32) -> (i32)` |
| `NZJk` | func | 1585 | `(i32 f64 f64) -> (i32)` |
| `SuOs` | func | 2412 | `(i32 f64) -> (i32)` |
| `rcmg` | func | 3359 | `(i32 i32) -> ()` |
| `pDuS` | func | 3599 | `() -> (i32)` |
| `vnW4` | func | 3400 | `(i32) -> (i32 i32)` |
| `KBa0` | func | 3325 | `() -> ()` |
| `A15N` | func | 2795 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 867 · max 867
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2309688, `i32` = i32.const 2310308

## Functions

- 3,215 bodies · 4,486,903 code bytes · avg 1.4 KB
- instruction scan: 3,215 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 115 |
| <= 128 bytes | 292 |
| <= 256 bytes | 421 |
| <= 512 bytes | 741 |
| <= 1024 bytes | 646 |
| <= 2048 bytes | 450 |
| <= 4096 bytes | 196 |
| <= 8192 bytes | 104 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,511 | 88,799 | local.get×26175, i32.const×9876, i32.load×5643, local.set×4875, local.tee×4575 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 152 | 108,586 | 52,402 | local.get×14796, i32.const×6193, i32.add×3117, local.set×2979, i32.load×2902 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 93,079 | 41,635 | local.get×12616, i32.const×5242, local.set×2310, i32.load×2014, i32.add×1970 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32 i32) -> ()` | 66 | 33,932 | 15,086 | local.get×4340, i32.const×2064, i32.load×944, i32.add×684, local.tee×671 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 41,623 | 19,707 | local.get×5136, i32.const×2290, local.tee×1175, i32.add×1056, local.set×993 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 24,520 | 11,581 | local.get×3372, i32.const×1412, local.set×676, i32.load×513, br_if×510 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,379 | 8,428 | local.get×3135, i32.const×974, i64.store×913, i32.store×655, i64.const×546 |
| 21 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 22 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 30,384 | 14,278 | local.get×4096, i32.const×2061, i32.add×825, local.set×803, end×633 |
| 58 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,349 | 10,834 | local.get×3280, i32.const×1106, local.set×626, i32.load×542, br_if×488 |
| 77 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,599 | 13,059 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×672 |
| 216 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 239 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 784 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1069 | `(i32 i32) -> (i32)` | 45 | 22,188 | 8,548 | local.get×2691, i32.const×989, i64.store×623, i32.load×411, local.set×395 |
| 1739 | `(i32 i32) -> (i32)` | 180 | 53,833 | 19,510 | local.get×6499, i32.const×2535, i64.store×1917, i64.const×1072, i64.load×1060 |
| 2172 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2860 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 3159 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3179 | `(i32 i32) -> ()` | 146 | 34,395 | 15,285 | local.get×4287, i32.const×1996, local.set×814, local.tee×744, i32.add×689 |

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
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
ue:keydownkeyupmousedownmouseuptouchstarttouchendotherMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyA
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
targetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(transparentaliceblueantiquewhitea
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
R8UnormR8SnormR8UintR8SintR16UintR16SintR16UnormR16SnormR16FloatRg8UnormRg8SnormRg8UintRg8SintR32UintR32SintR32FloatRg16UintRg16SintRg16UnormRg16SnormRg16FloatRgba8UnormRgba8UnormSrgbRgba8SnormRgba8Ui
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 601,108 |
| `i32.const` | 252,666 |
| `local.tee` | 109,821 |
| `local.set` | 105,796 |
| `i32.load` | 102,482 |
| `i32.add` | 96,452 |
| `end` | 87,784 |
| `br_if` | 70,454 |
| `i32.store` | 51,621 |
| `block` | 41,061 |
| `i64.store` | 36,954 |
| `i64.const` | 34,969 |
| `if` | 33,780 |
| `call` | 33,717 |
| `i64.load` | 27,382 |
| `i32.sub` | 26,788 |
| `br` | 25,755 |
| `i32.eqz` | 21,228 |
| `select` | 18,736 |
| `i32.and` | 18,262 |
| `i32.shl` | 17,746 |
| `i32.load8_u` | 17,589 |
| `i32.ne` | 17,420 |
| `i32.eq` | 15,369 |
| `i32.store8` | 14,738 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,215/3,215 (degraded: 0)
