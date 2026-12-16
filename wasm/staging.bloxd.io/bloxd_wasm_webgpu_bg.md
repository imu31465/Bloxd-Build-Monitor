# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `kqlyxh.90a31328` · analyzed 2026-12-17T01:00:21+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.f6744477dd5c50095d9d.wasm
> 6,109,860 bytes (5.8 MB) · sha256 `08b1569c9705be99…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,079,163 → 6,109,860 bytes (+30,697)
- defined functions 3,342 → 3,360
- code bytes 4,671,537 → 4,699,126
- data bytes 1,355,437 → 1,358,385
- name-section module id `886abebf6ce6080b.13148` → `c5463948ee993680.13160`
- export identifiers rotated by the obfuscator: 1/179 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA`
- removed embedded strings: `flag testalpha * baseColor.abaseColor.adiffuseBase.remissive`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,360 / 397 |
| Exports / imports | 179 / 398 |
| Code bytes (function bodies) | 4,699,126 (4.5 MB) |
| Total local variables | 35,811 |
| Instructions (scanable bodies) | 2,198,328 |
| Data segments / bytes | 4,076 / 1,358,385 |
| Element segments / entries | 1 / 896 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `c5463948ee993680.13160` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,653 | 191 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,425 | 3360 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,433 | 179 |
| 9 | element | 1,799 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,705,293 | 3360 |
| 11 | data | 1,391,371 | 4076 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Mpkp.rxbq` | memory | `[128..14648]` |
| 0 | `Mpkp.HSzJ` | func | `(i32) -> (i32)` |
| 1 | `Mpkp.R6zs` | func | `(i32) -> (f64)` |
| 2 | `Mpkp.xXZq` | func | `(i32) -> (i32)` |
| 3 | `Mpkp.JGnG` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `Mpkp.bOhl` | func | `(i32) -> (i32)` |
| 5 | `Mpkp.lEhk` | func | `(i32) -> ()` |
| 6 | `Mpkp.XHbX` | func | `(i32 i32) -> ()` |
| 7 | `Mpkp.iHCl` | func | `(i32 i32) -> ()` |
| 8 | `Mpkp.ijOR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `Mpkp.r56M` | func | `(i32 i32) -> (i32)` |
| 10 | `Mpkp.kri0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `Mpkp.u8zV` | func | `(i32 i32) -> (i32)` |
| 12 | `Mpkp.LI9z` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `Mpkp.RdBr` | func | `(i32) -> (i32)` |
| 14 | `Mpkp.juK1` | func | `(i32 i32) -> (i32)` |
| 15 | `Mpkp.q7vE` | func | `(i32 i32) -> (i32)` |
| 16 | `Mpkp.YUck` | func | `(i32 i32) -> ()` |
| 17 | `Mpkp.UPzV` | func | `(i32) -> (i32)` |
| 18 | `Mpkp.hEO7` | func | `(i32) -> (i32)` |
| 19 | `Mpkp.q6HP` | func | `(i32) -> (i32)` |
| 20 | `Mpkp.WLaO` | func | `(i32 i32) -> (i32)` |
| 21 | `Mpkp.Z7i5` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `Mpkp.LvNo` | func | `(i32 i32 i32) -> ()` |
| 23 | `Mpkp.nqLI` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `Mpkp.wdEN` | func | `(i32) -> (i32)` |
| 25 | `Mpkp.pvWo` | func | `(i32) -> (i32)` |
| 26 | `Mpkp.eUHv` | func | `(i32) -> (i32)` |
| 27 | `Mpkp.WFKw` | func | `(i32) -> (i32)` |
| 28 | `Mpkp.l11w` | func | `(i32) -> (i32)` |
| 29 | `Mpkp.OTn0` | func | `(i32) -> (i32)` |
| 30 | `Mpkp.GVmd` | func | `() -> (i32)` |
| 31 | `Mpkp.qLjw` | func | `(i32 i32 i32) -> ()` |
| 32 | `Mpkp.FMOH` | func | `(i32 i32) -> (i32)` |
| 33 | `Mpkp.zefs` | func | `(i32) -> (i32)` |
| 34 | `Mpkp.MTks` | func | `(i32) -> (i32)` |
| 35 | `Mpkp.qzRO` | func | `(i32) -> ()` |
| 36 | `Mpkp.HhjQ` | func | `(i32) -> (i32)` |
| 37 | `Mpkp.rFK3` | func | `(i32) -> (i32)` |
| 38 | `Mpkp.F05x` | func | `(i32) -> ()` |
| 39 | `Mpkp.EAxj` | func | `(i32 i32) -> (i32)` |
| 40 | `Mpkp.RZBs` | func | `(i32 i32) -> ()` |
| 41 | `Mpkp.NdkV` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `Mpkp.NfeI` | func | `(i32) -> ()` |
| 43 | `Mpkp.pBVd` | func | `(i32) -> ()` |
| 44 | `Mpkp.ZtfA` | func | `() -> (i32)` |
| 45 | `Mpkp.vE87` | func | `(i32 i32) -> (i32)` |
| 46 | `Mpkp.HBBg` | func | `(i32 i32) -> (i32)` |
| 47 | `Mpkp.iLVg` | func | `(i32) -> (i32)` |
| 48 | `Mpkp.So7u` | func | `(i32) -> (i32)` |
| 49 | `Mpkp.s15D` | func | `(i32) -> (i32)` |
| 50 | `Mpkp.oKl0` | func | `(i32 i32) -> ()` |
| 51 | `Mpkp.ofaM` | func | `(i32) -> (i32)` |
| 52 | `Mpkp.ua7C` | func | `(i32) -> ()` |
| 53 | `Mpkp.ZE6a` | func | `(i32 i32) -> (i32)` |
| 54 | `Mpkp.pKdr` | func | `(i32) -> (i32)` |
| 55 | `Mpkp.r5nj` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `Mpkp.K8sp` | func | `(i32) -> (i32)` |
| 57 | `Mpkp.FLV6` | func | `(i32 i32) -> ()` |
| 58 | `Mpkp.AbbB` | func | `(i32 i32) -> (i32)` |
| 59 | `Mpkp.fWxP` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `Mpkp.XtBd` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `Mpkp.IsDG` | func | `(i32) -> ()` |
| 62 | `Mpkp.XePl` | func | `(i32 i32 i32) -> ()` |
| 63 | `Mpkp.feyV` | func | `(i32 i32) -> ()` |
| 64 | `Mpkp.TMtG` | func | `(i32) -> (i32)` |
| 65 | `Mpkp.srRr` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `Mpkp.omJK` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `Mpkp.DHnK` | func | `(i32) -> ()` |
| 68 | `Mpkp.V3rh` | func | `(i32 i32 i32) -> ()` |
| 69 | `Mpkp.AhWm` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `Mpkp.GtrI` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `Mpkp.g4dx` | func | `(i32 i32 f64) -> ()` |
| 72 | `Mpkp.dUOb` | func | `(i32) -> (i32)` |
| 73 | `Mpkp.KviY` | func | `(i32 i32) -> ()` |
| 74 | `Mpkp.IEH4` | func | `(i32 i32 i32) -> ()` |
| 75 | `Mpkp.UBT0` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `Mpkp.qJEz` | func | `(i32 i32) -> ()` |
| 77 | `Mpkp.Z9cX` | func | `(i32 i32 i32) -> ()` |
| 78 | `Mpkp.UQmD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `Mpkp.UFxe` | func | `(i32) -> ()` |
| 80 | `Mpkp.Mjxw` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `Mpkp.Wmrd` | func | `(i32 i32 i32) -> ()` |
| 82 | `Mpkp.Q7Ac` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `Mpkp.quCJ` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `Mpkp.g6Sg` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `Mpkp.pNGK` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `Mpkp.dwIu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `Mpkp.x43z` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `Mpkp.qGwX` | func | `(i32 i32 i32) -> ()` |
| 89 | `Mpkp.uoKv` | func | `(i32) -> ()` |
| 90 | `Mpkp.Pcf5` | func | `(i32) -> (i32)` |
| 91 | `Mpkp.Lcio` | func | `(i32 i32) -> (i32)` |
| 92 | `Mpkp.Kg3k` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `Mpkp.lyno` | func | `(i32 i32 i32) -> ()` |
| 94 | `Mpkp.oxir` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `Mpkp.cjku` | func | `() -> (f64)` |
| 96 | `Mpkp.hqXV` | func | `() -> (f64)` |
| 97 | `Mpkp.XOTm` | func | `(i32 i32) -> ()` |
| 98 | `Mpkp.F9Bd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `Mpkp.Be35` | func | `(i32) -> (i32)` |
| 100 | `Mpkp.jRjw` | func | `(i32) -> (i32)` |
| 101 | `Mpkp.z0Qz` | func | `(i32) -> (i32)` |
| 102 | `Mpkp.elcO` | func | `() -> (i32)` |
| 103 | `Mpkp.uOOd` | func | `() -> (i32)` |
| 104 | `Mpkp.usbx` | func | `() -> (i32)` |
| 105 | `Mpkp.vsyt` | func | `() -> (i32)` |
| 106 | `Mpkp.LlT1` | func | `(i32 i32) -> (i32)` |
| 107 | `Mpkp.Wi3C` | func | `(i32) -> ()` |
| 108 | `Mpkp.Gl3r` | func | `(i32 i32) -> (i32)` |
| 109 | `Mpkp.cuOo` | func | `(i32) -> (i32)` |
| 110 | `Mpkp.SUGO` | func | `() -> (f64)` |
| 111 | `Mpkp.vsqF` | func | `(i32 i32) -> (i32)` |
| 112 | `Mpkp.XRMo` | func | `(i32) -> (i32)` |
| 113 | `Mpkp.lcAj` | func | `(i32 i32) -> ()` |
| 114 | `Mpkp.lW10` | func | `(i32 i32) -> ()` |
| 115 | `Mpkp.WK1m` | func | `(i32 i32) -> ()` |
| 116 | `Mpkp.mryW` | func | `(i32 f32) -> ()` |
| 117 | `Mpkp.DnHz` | func | `(i32 f32) -> ()` |
| 118 | `Mpkp.mHPq` | func | `(i32 i32) -> ()` |
| 119 | `Mpkp.pBFi` | func | `(i32 i32) -> ()` |
| 120 | `Mpkp.R5i9` | func | `(i32 i32) -> ()` |
| 121 | `Mpkp.MTMZ` | func | `(i32 i32) -> ()` |
| 122 | `Mpkp.lFIB` | func | `(i32 i32 i32) -> ()` |
| 123 | `Mpkp.JUG8` | func | `(i32 i32) -> (i32)` |
| 124 | `Mpkp.Ilf5` | func | `(i32 i32) -> (i32)` |
| 125 | `Mpkp.XOe3` | func | `(i32 i32) -> ()` |
| 126 | `Mpkp.KDB1` | func | `(i32 i32) -> ()` |
| 127 | `Mpkp.MPCe` | func | `(i32 i32) -> ()` |
| 128 | `Mpkp.AMYM` | func | `(i32 i32) -> ()` |
| 129 | `Mpkp.mcvT` | func | `(i32 f64) -> ()` |
| 130 | `Mpkp.meRG` | func | `(i32 f64) -> ()` |
| 131 | `Mpkp.FvtO` | func | `(i32 i32) -> ()` |
| 132 | `Mpkp.aT5C` | func | `(i32 i32 i32) -> ()` |
| 133 | `Mpkp.r9xk` | func | `(i32 i32) -> ()` |
| 134 | `Mpkp.Tb3r` | func | `(i32 i32) -> (i32)` |
| 135 | `Mpkp.hE9h` | func | `(i32 i32 i32) -> ()` |
| 136 | `Mpkp.wsCl` | func | `(i32 i32 i32) -> ()` |
| 137 | `Mpkp.TNUU` | func | `(i32 i32) -> (i32)` |
| 138 | `Mpkp.u5sK` | func | `(i32 i32) -> (i32)` |
| 139 | `Mpkp.IjDq` | func | `(i32 i32 i32) -> ()` |
| 140 | `Mpkp.XSP8` | func | `(i32 i32 i32) -> ()` |
| 141 | `Mpkp.h7bB` | func | `(i32 i32) -> (i32)` |
| 142 | `Mpkp.gA0U` | func | `(i32) -> (i32)` |
| 143 | `Mpkp.EKYS` | func | `(i32) -> (i32)` |
| 144 | `Mpkp.ZcfJ` | func | `(i32 i32) -> ()` |
| 145 | `Mpkp.SRWd` | func | `(i32 i32) -> ()` |
| 146 | `Mpkp.ZZ4I` | func | `(i32 i32) -> ()` |
| 147 | `Mpkp.BXM8` | func | `(i32 i32) -> ()` |
| 148 | `Mpkp.xG5c` | func | `(i32 i32) -> ()` |
| 149 | `Mpkp.sSh2` | func | `(i32 i32) -> ()` |
| 150 | `Mpkp.QMfP` | func | `(i32 i32) -> ()` |
| 151 | `Mpkp.ZV4W` | func | `(i32 f64) -> ()` |
| 152 | `Mpkp.d7fr` | func | `(i32 i32) -> ()` |
| 153 | `Mpkp.Uri7` | func | `(i32 i32) -> ()` |
| 154 | `Mpkp.UT75` | func | `(i32 i32) -> ()` |
| 155 | `Mpkp.Tj0o` | func | `(i32 i32) -> ()` |
| 156 | `Mpkp.jQ32` | func | `(i32 i32) -> ()` |
| 157 | `Mpkp.KO9U` | func | `(i32 i32) -> ()` |
| 158 | `Mpkp.FdT0` | func | `(i32 i32) -> ()` |
| 159 | `Mpkp.rHf1` | func | `(i32 i32) -> ()` |
| 160 | `Mpkp.rHgy` | func | `(i32 i32) -> ()` |
| 161 | `Mpkp.Yve6` | func | `(i32 i32 i32) -> ()` |
| 162 | `Mpkp.f6oO` | func | `(i32 i32 i32) -> ()` |
| 163 | `Mpkp.mdVp` | func | `(i32 i32) -> (i32)` |
| 164 | `Mpkp.pnS6` | func | `(i32 i32) -> ()` |
| 165 | `Mpkp.Yu7S` | func | `(i32 i32) -> ()` |
| 166 | `Mpkp.IhbJ` | func | `(i32 f64) -> ()` |
| 167 | `Mpkp.co3F` | func | `(i32 i32) -> ()` |
| 168 | `Mpkp.HHCy` | func | `(i32 i32) -> ()` |
| 169 | `Mpkp.Kz2N` | func | `(i32 i32) -> ()` |
| 170 | `Mpkp.svet` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `Mpkp.aWlg` | func | `(i32 i32) -> ()` |
| 172 | `Mpkp.rSz7` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `Mpkp.HuJJ` | func | `(i32 f64) -> ()` |
| 174 | `Mpkp.tBmH` | func | `(i32 f64) -> ()` |
| 175 | `Mpkp.dZs8` | func | `(i32 f64) -> ()` |
| 176 | `Mpkp.f8nw` | func | `(i32 f64) -> ()` |
| 177 | `Mpkp.GZSd` | func | `(i32 i32) -> ()` |
| 178 | `Mpkp.hu23` | func | `(i32 i32) -> ()` |
| 179 | `Mpkp.MxBR` | func | `(i32 i32) -> ()` |
| 180 | `Mpkp.UtwZ` | func | `(i32 i32) -> ()` |
| 181 | `Mpkp.uIgC` | func | `(i32 i32) -> ()` |
| 182 | `Mpkp.oKWL` | func | `(i32 i32 i32) -> ()` |
| 183 | `Mpkp.Uxba` | func | `(i32 i32) -> ()` |
| 184 | `Mpkp.ugSo` | func | `(i32 f32) -> ()` |
| 185 | `Mpkp.ieJk` | func | `(i32 i32) -> ()` |
| 186 | `Mpkp.m8Bs` | func | `(i32 i32) -> ()` |
| 187 | `Mpkp.h6Dv` | func | `(i32 i32) -> ()` |
| 188 | `Mpkp.zbPg` | func | `(i32 i32) -> ()` |
| 189 | `Mpkp.XHwM` | func | `(i32 i32) -> ()` |
| 190 | `Mpkp.L9MX` | func | `(i32 i32) -> ()` |
| 191 | `Mpkp.r2jf` | func | `(i32 i32) -> ()` |
| 192 | `Mpkp.CSlm` | func | `(i32 i32) -> ()` |
| 193 | `Mpkp.ERYd` | func | `(i32 i32) -> ()` |
| 194 | `Mpkp.Yt9G` | func | `(i32 i32) -> ()` |
| 195 | `Mpkp.ZSw1` | func | `(i32 i32) -> ()` |
| 196 | `Mpkp.SYcF` | func | `(i32 i32) -> ()` |
| 197 | `Mpkp.Fen8` | func | `(i32 i32) -> (i32)` |
| 198 | `Mpkp.QSeF` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `Mpkp.wQNg` | func | `(i32 i32) -> ()` |
| 200 | `Mpkp.JCpw` | func | `(i32 i32 i32) -> ()` |
| 201 | `Mpkp.wlBh` | func | `(i32 i32) -> (i32)` |
| 202 | `Mpkp.vY97` | func | `(i32) -> (i32)` |
| 203 | `Mpkp.VQ0w` | func | `(i32 i32) -> ()` |
| 204 | `Mpkp.atXO` | func | `(i32 i32) -> ()` |
| 205 | `Mpkp.WSf2` | func | `(i32 i32) -> ()` |
| 206 | `Mpkp.s11N` | func | `(i32 i32) -> ()` |
| 207 | `Mpkp.DfjB` | func | `(i32 i32) -> ()` |
| 208 | `Mpkp.xW1D` | func | `(i32 i32) -> ()` |
| 209 | `Mpkp.Q4sz` | func | `(i32 i32) -> ()` |
| 210 | `Mpkp.x4vF` | func | `(i32 i32) -> ()` |
| 211 | `Mpkp.GdU5` | func | `(i32) -> (i32)` |
| 212 | `Mpkp.TYF5` | func | `(i32 i32 i32) -> ()` |
| 213 | `Mpkp.CS60` | func | `(i32 i32) -> ()` |
| 214 | `Mpkp.WXrD` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `Mpkp.JXvA` | func | `(i32 i32) -> ()` |
| 216 | `Mpkp.ZLbp` | func | `(i32) -> ()` |
| 217 | `Mpkp.YcL9` | func | `(i32 i32) -> ()` |
| 218 | `Mpkp.D3QA` | func | `(i32) -> (i32)` |
| 219 | `Mpkp.bBsY` | func | `(i32 i32 i32) -> ()` |
| 220 | `Mpkp.yiXO` | func | `(i32 i32) -> ()` |
| 221 | `Mpkp.lhK8` | func | `(i32 i32) -> ()` |
| 222 | `Mpkp.mEud` | func | `(i32 i32) -> ()` |
| 223 | `Mpkp.sjwE` | func | `(i32 i32) -> ()` |
| 224 | `Mpkp.X5fr` | func | `(i32 i32) -> (i32)` |
| 225 | `Mpkp.xIkl` | func | `(i32 i32) -> ()` |
| 226 | `Mpkp.GGxd` | func | `(i32 i32) -> ()` |
| 227 | `Mpkp.xwzd` | func | `(i32 i32) -> ()` |
| 228 | `Mpkp.ZegI` | func | `(i32 i32) -> ()` |
| 229 | `Mpkp.cTgz` | func | `(i32 i32) -> ()` |
| 230 | `Mpkp.wD2D` | func | `(i32 i32) -> ()` |
| 231 | `Mpkp.MJV0` | func | `(i32 i32) -> ()` |
| 232 | `Mpkp.hqo9` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `Mpkp.jGHo` | func | `(i32) -> (i32)` |
| 234 | `Mpkp.jhJj` | func | `(i32) -> ()` |
| 235 | `Mpkp.xEH6` | func | `(i32 f64) -> ()` |
| 236 | `Mpkp.aC04` | func | `(i32 i32) -> ()` |
| 237 | `Mpkp.Y24O` | func | `(i32 i32) -> ()` |
| 238 | `Mpkp.D8am` | func | `(i32 i32 i32) -> ()` |
| 239 | `Mpkp.VIJg` | func | `(i32 i32) -> (i32)` |
| 240 | `Mpkp.IKwK` | func | `(i32 i32) -> ()` |
| 241 | `Mpkp.gYwb` | func | `(i32 i32) -> ()` |
| 242 | `Mpkp.hGEW` | func | `(i32 i32) -> ()` |
| 243 | `Mpkp.rFha` | func | `(i32 i32 i32) -> ()` |
| 244 | `Mpkp.FuoF` | func | `(i32 i32) -> ()` |
| 245 | `Mpkp.jwhe` | func | `(i32 i32) -> ()` |
| 246 | `Mpkp.RBkd` | func | `(i32 i32) -> ()` |
| 247 | `Mpkp.NeLJ` | func | `(i32 i32 i32) -> ()` |
| 248 | `Mpkp.rtit` | func | `(i32 i32) -> ()` |
| 249 | `Mpkp.yj34` | func | `(i32 i32) -> ()` |
| 250 | `Mpkp.jVNG` | func | `(i32 i32 i32) -> ()` |
| 251 | `Mpkp.CwNl` | func | `(i32 i32) -> (i32)` |
| 252 | `Mpkp.fN7j` | func | `(i32 i32) -> ()` |
| 253 | `Mpkp.WwQl` | func | `(i32 i32 i32) -> ()` |
| 254 | `Mpkp.kA5m` | func | `(i32 i32) -> ()` |
| 255 | `Mpkp.KueH` | func | `(i32 f64) -> ()` |
| 256 | `Mpkp.k7VK` | func | `(i32 i32) -> ()` |
| 257 | `Mpkp.exWp` | func | `(i32 f64) -> ()` |
| 258 | `Mpkp.kLhy` | func | `(i32 i32 i32) -> ()` |
| 259 | `Mpkp.x3m9` | func | `(i32 i32) -> ()` |
| 260 | `Mpkp.XPIs` | func | `(i32 i32 i32) -> ()` |
| 261 | `Mpkp.ElPt` | func | `(i32 i32) -> ()` |
| 262 | `Mpkp.odic` | func | `(i32 i32) -> ()` |
| 263 | `Mpkp.WGVw` | func | `(i32 i32) -> ()` |
| 264 | `Mpkp.KeDI` | func | `(i32 i32 i32) -> ()` |
| 265 | `Mpkp.EG66` | func | `(i32 i32) -> ()` |
| 266 | `Mpkp.bXHc` | func | `(i32 i32) -> ()` |
| 267 | `Mpkp.PmtU` | func | `(i32 i32) -> ()` |
| 268 | `Mpkp.bayH` | func | `(i32 i32) -> ()` |
| 269 | `Mpkp.EL0D` | func | `(i32 f32) -> ()` |
| 270 | `Mpkp.pqxV` | func | `(i32 f32) -> ()` |
| 271 | `Mpkp.Exyi` | func | `(i32 i32) -> ()` |
| 272 | `Mpkp.VQa7` | func | `(i32 i32) -> ()` |
| 273 | `Mpkp.aPs0` | func | `(i32 i32) -> ()` |
| 274 | `Mpkp.gykB` | func | `(i32 i32) -> ()` |
| 275 | `Mpkp.tStm` | func | `(i32 i32) -> ()` |
| 276 | `Mpkp.td5O` | func | `(i32 i32) -> ()` |
| 277 | `Mpkp.n4l3` | func | `(i32 i32) -> ()` |
| 278 | `Mpkp.ylcr` | func | `(i32 i32) -> ()` |
| 279 | `Mpkp.vcRt` | func | `(i32 i32) -> ()` |
| 280 | `Mpkp.A8Qe` | func | `(i32 i32) -> ()` |
| 281 | `Mpkp.Mb8N` | func | `(i32 i32) -> ()` |
| 282 | `Mpkp.BUoW` | func | `(i32 i32) -> ()` |
| 283 | `Mpkp.z2Ou` | func | `(i32 i32) -> ()` |
| 284 | `Mpkp.qCiR` | func | `(i32 i32) -> ()` |
| 285 | `Mpkp.xz2P` | func | `(i32 i32) -> ()` |
| 286 | `Mpkp.qRBH` | func | `(i32 i32) -> ()` |
| 287 | `Mpkp.yDcQ` | func | `(i32 i32) -> ()` |
| 288 | `Mpkp.yuSU` | func | `(i32 i32) -> ()` |
| 289 | `Mpkp.cbeW` | func | `(i32 i32 i32) -> ()` |
| 290 | `Mpkp.y5td` | func | `(i32 i32 i32) -> ()` |
| 291 | `Mpkp.yX3i` | func | `(i32 i32) -> ()` |
| 292 | `Mpkp.LkNf` | func | `(i32 i32) -> ()` |
| 293 | `Mpkp.IEoq` | func | `(i32 i32) -> ()` |
| 294 | `Mpkp.qkhT` | func | `(i32 i32) -> ()` |
| 295 | `Mpkp.Dxjx` | func | `(i32 i32) -> ()` |
| 296 | `Mpkp.m9RG` | func | `(i32 i32) -> ()` |
| 297 | `Mpkp.zNx1` | func | `(i32 i32) -> ()` |
| 298 | `Mpkp.nS8h` | func | `(i32 i32) -> ()` |
| 299 | `Mpkp.QzY0` | func | `(i32 i32) -> ()` |
| 300 | `Mpkp.BmMp` | func | `(i32 i32) -> ()` |
| 301 | `Mpkp.LFEu` | func | `(i32 i32) -> ()` |
| 302 | `Mpkp.JQfw` | func | `(i32 i32) -> (i32)` |
| 303 | `Mpkp.idz7` | func | `(i32 i32) -> ()` |
| 304 | `Mpkp.L3f5` | func | `(i32 i32 i32) -> ()` |
| 305 | `Mpkp.Pw0f` | func | `(i32 i32) -> ()` |
| 306 | `Mpkp.tLlr` | func | `(i32 i32) -> ()` |
| 307 | `Mpkp.K2P6` | func | `(i32 i32) -> ()` |
| 308 | `Mpkp.YGFP` | func | `(i32 i32 i32) -> ()` |
| 309 | `Mpkp.Bcsf` | func | `(i32 i32) -> (i32)` |
| 310 | `Mpkp.Y2db` | func | `(i32 i32 i32) -> ()` |
| 311 | `Mpkp.o5Wx` | func | `(i32 i32 i32) -> ()` |
| 312 | `Mpkp.BlZL` | func | `(i32 i32) -> ()` |
| 313 | `Mpkp.n2rH` | func | `(i32 i32) -> ()` |
| 314 | `Mpkp.bJq9` | func | `(i32 i32) -> ()` |
| 315 | `Mpkp.coK5` | func | `(i32 i32) -> ()` |
| 316 | `Mpkp.Oifv` | func | `(i32 i32) -> (i32)` |
| 317 | `Mpkp.AJOb` | func | `(i32) -> (i32)` |
| 318 | `Mpkp.e7Qg` | func | `(i32) -> (i32)` |
| 319 | `Mpkp.rgM4` | func | `(i32) -> (i32)` |
| 320 | `Mpkp.KZrv` | func | `(i32) -> (i32)` |
| 321 | `Mpkp.k5qa` | func | `(i32) -> (i32)` |
| 322 | `Mpkp.S0ch` | func | `(i32) -> (i32)` |
| 323 | `Mpkp.mOyX` | func | `(i32) -> (i32)` |
| 324 | `Mpkp.fvZC` | func | `(i32) -> (i32)` |
| 325 | `Mpkp.r1c0` | func | `(i32) -> (i32)` |
| 326 | `Mpkp.JRsY` | func | `(i32) -> (i32)` |
| 327 | `Mpkp.TEcX` | func | `(i32) -> (i32)` |
| 328 | `Mpkp.XSai` | func | `(i32) -> (i32)` |
| 329 | `Mpkp.AqeA` | func | `(i32) -> (i32)` |
| 330 | `Mpkp.upCX` | func | `(i32) -> (i32)` |
| 331 | `Mpkp.fQVa` | func | `(i32) -> (f64)` |
| 332 | `Mpkp.P0hv` | func | `(i32) -> (f64)` |
| 333 | `Mpkp.pynE` | func | `(i32) -> (i32)` |
| 334 | `Mpkp.fBlW` | func | `(i32) -> (f64)` |
| 335 | `Mpkp.Kh3x` | func | `(i32) -> (i32)` |
| 336 | `Mpkp.tyMc` | func | `(i32) -> (i32)` |
| 337 | `Mpkp.YuQN` | func | `(i32) -> (i32)` |
| 338 | `Mpkp.rFss` | func | `(i32) -> (i32)` |
| 339 | `Mpkp.HQ3q` | func | `(i32) -> (i32)` |
| 340 | `Mpkp.QyaO` | func | `(i32) -> (i32)` |
| 341 | `Mpkp.wmoZ` | func | `(i32) -> (i32)` |
| 342 | `Mpkp.IRQK` | func | `(i32) -> (i32)` |
| 343 | `Mpkp.YRYU` | func | `(i32) -> (i32)` |
| 344 | `Mpkp.vZEU` | func | `(i32) -> (i32)` |
| 345 | `Mpkp.jhll` | func | `(i32) -> (i32)` |
| 346 | `Mpkp.vaTE` | func | `(i32) -> (i32)` |
| 347 | `Mpkp.LQAY` | func | `(i32) -> (i32)` |
| 348 | `Mpkp.Gs2l` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `Mpkp.HBCZ` | func | `() -> (i32)` |
| 350 | `Mpkp.FDKD` | func | `(i32 i32) -> ()` |
| 351 | `Mpkp.wLvA` | func | `(i32 i32 i32) -> ()` |
| 352 | `Mpkp.nsY8` | func | `(i32 i32 i32) -> ()` |
| 353 | `Mpkp.s0Tz` | func | `(i32 i32) -> (i32)` |
| 354 | `Mpkp.KWhz` | func | `(i32) -> (i32)` |
| 355 | `Mpkp.mXRz` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `Mpkp.wepu` | func | `(i32) -> ()` |
| 357 | `Mpkp.YtgP` | func | `(i32) -> (i32)` |
| 358 | `Mpkp.uTkx` | func | `(i32 i32) -> ()` |
| 359 | `Mpkp.oLFp` | func | `(i32) -> (i32)` |
| 360 | `Mpkp.Xrdj` | func | `(i32) -> (i32)` |
| 361 | `Mpkp.NG4h` | func | `(i32) -> (i32)` |
| 362 | `Mpkp.dWLg` | func | `(i32) -> (i32)` |
| 363 | `Mpkp.ih6N` | func | `(i32) -> (i32)` |
| 364 | `Mpkp.Bg44` | func | `(i32 i32) -> ()` |
| 365 | `Mpkp.RhRz` | func | `(i32 i32) -> ()` |
| 366 | `Mpkp.OfSW` | func | `(i32 i32) -> ()` |
| 367 | `Mpkp.t3eO` | func | `(i32 i32) -> ()` |
| 368 | `Mpkp.fRNl` | func | `(i32 i32) -> ()` |
| 369 | `Mpkp.FXAX` | func | `(i32 i32) -> ()` |
| 370 | `Mpkp.ikVt` | func | `(i32 i32) -> ()` |
| 371 | `Mpkp.DPjX` | func | `(i32 i32 i32) -> ()` |
| 372 | `Mpkp.NMww` | func | `(i32 i32) -> ()` |
| 373 | `Mpkp.FBSV` | func | `(i32 i32) -> (i32)` |
| 374 | `Mpkp.kigj` | func | `(i32) -> (i32)` |
| 375 | `Mpkp.Dxnn` | func | `(i32) -> (i32)` |
| 376 | `Mpkp.Crdv` | func | `(i32 i32) -> ()` |
| 377 | `Mpkp.PBqf` | func | `(i32) -> (i32)` |
| 378 | `Mpkp.sXKl` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `Mpkp.qNgq` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `Mpkp.GVbB` | func | `(i32 i32) -> ()` |
| 381 | `Mpkp.JpHH` | func | `(i32) -> (i32)` |
| 382 | `Mpkp.xKYs` | func | `(i32) -> (i32)` |
| 383 | `Mpkp.IA2b` | func | `(i32) -> (i32)` |
| 384 | `Mpkp.bMWN` | func | `(i32) -> (i32)` |
| 385 | `Mpkp.U8wW` | func | `(i32) -> (i32)` |
| 386 | `Mpkp.QHFh` | func | `(i32) -> (i32)` |
| 387 | `Mpkp.jKjQ` | func | `(i32 i32) -> ()` |
| 388 | `Mpkp.mzyB` | func | `(i32 i32) -> (i32)` |
| 389 | `Mpkp.Xlcl` | func | `(i32 i32) -> (i32)` |
| 390 | `Mpkp.v2wz` | func | `(i32 i32) -> (i32)` |
| 391 | `Mpkp.mMc9` | func | `(i32 i32) -> (i32)` |
| 392 | `Mpkp.CdXW` | func | `(i32 i32) -> (i32)` |
| 393 | `Mpkp.ghiN` | func | `(i32 i32) -> (i32)` |
| 394 | `Mpkp.wlem` | func | `(f64) -> (i32)` |
| 395 | `Mpkp.fyhH` | func | `(i32 i32) -> (i32)` |
| 396 | `Mpkp.MtJa` | func | `(i32 i32) -> (i32)` |

## Exports

179 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `mxnU` | func | 2361 | `(i32 i32) -> ()` |
| `bh7t` | func | 1888 | `(i32 i32) -> (i32)` |
| `Dh9n` | func | 1949 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `I3vV` | func | 3536 | `(i32) -> (i32 i32)` |
| `T9hy` | func | 1871 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tSYp` | func | 2913 | `(i32) -> (f64)` |
| `GXZA` | func | 904 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `JSN8` | func | 1525 | `(i32) -> (i32)` |
| `XMtQ` | func | 1037 | `(i32 i32) -> (i32)` |
| `CXlV` | func | 2754 | `(i32 i32) -> (i32)` |
| `jA4R` | func | 1643 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xnGx` | func | 1579 | `(i32 i32) -> (i32)` |
| `gUzB` | func | 2920 | `(i32) -> (i32)` |
| `VCwS` | func | 2989 | `(i32 i32) -> ()` |
| `oYIz` | func | 3537 | `(i32) -> (i32 i32)` |
| `Lgym` | func | 2816 | `(i32) -> (f64)` |
| `dPaN` | func | 1905 | `(i32 f64 f64 f64) -> (i32)` |
| `czz0` | func | 2756 | `(i32 i32) -> (i32)` |
| `VNjO` | func | 1807 | `(i32 i32) -> (i32)` |
| `udJu` | func | 3522 | `(i32 i32) -> (i32 i32)` |
| `KUxO` | func | 556 | `(i32 f64 i32) -> (i32)` |
| `pFZg` | func | 3486 | `(i32 i32 i32 i32) -> (i32)` |
| `V50e` | func | 3707 | `() -> (f64)` |
| `LE3V` | func | 2241 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `FSC4` | func | 3288 | `(i32) -> (i32)` |
| `u2hx` | func | 829 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VSBR` | func | 2933 | `(i32) -> ()` |
| `U807` | func | 2188 | `(i32 i32 i32 i32) -> (i32)` |
| `DoO3` | func | 3743 | `() -> (i32)` |
| `Bhoo` | func | 3524 | `(i32 i32) -> (i32 i32)` |
| `levB` | func | 2964 | `() -> (i32)` |
| `wJBO` | func | 1766 | `(i32 i32 i32 i32) -> (i32)` |
| `sp6B` | func | 2246 | `(i32) -> ()` |
| `ydJM` | func | 2932 | `(i32 i32) -> ()` |
| `qt5w` | func | 2534 | `(i32 i32) -> (i32)` |
| `cTsk` | func | 3744 | `() -> (i32)` |
| `TJYZ` | func | 3521 | `(i32 i32) -> (i32 i32)` |
| `Y8WK` | func | 2299 | `(i32) -> (i32)` |
| `ZA3a` | func | 1810 | `(i32 f64) -> (f64)` |
| `KwEy` | func | 2915 | `(i32) -> (i32)` |
| `RdTB` | func | 2949 | `(i32 i32) -> (i32)` |
| `CHnC` | func | 1901 | `(i32 i32) -> ()` |
| `gMWS` | func | 3535 | `(i32) -> (i32 i32)` |
| `sSOr` | func | 3512 | `(i32 i32 i32) -> (i32 i32)` |
| `x9DI` | func | 3492 | `(i32 i32) -> ()` |
| `i2Du` | func | 1485 | `(i32 i32 i32) -> ()` |
| `xxto` | func | 2388 | `(i32 f64) -> (i32)` |
| `QZkj` | func | 1844 | `(i32 i32 i32 i32) -> (i32)` |
| `Cjp7` | func | 2162 | `() -> (i32)` |
| `kBT1` | func | 1082 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `RQWT` | func | 2937 | `(i32) -> (i32)` |
| `U58v` | func | 2936 | `(i32) -> (i32)` |
| `iTFY` | func | 1063 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `gYYP` | func | 3713 | `(i32) -> ()` |
| `cBWN` | func | 3534 | `(i32) -> (i32 i32)` |
| `LIwl` | func | 3141 | `(i32 i32) -> ()` |
| `fbuN` | func | 3551 | `() -> (i32 i32)` |
| `EFsI` | func | 2922 | `(i32) -> (i32)` |
| `KCTg` | func | 1708 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Ex6d` | func | 2498 | `(i32) -> (i32)` |
| `rgMT` | func | 3588 | `(i32 i32 i32) -> ()` |
| `VYDa` | func | 3538 | `(i32) -> (i32 i32)` |
| `gXgZ` | func | 3550 | `() -> (i32 i32)` |
| `ydHX` | func | 3512 | `(i32 i32 i32) -> (i32 i32)` |
| `FkDs` | func | 2405 | `(i32 f64 f64 f64) -> (i32)` |
| `xqAc` | func | 2934 | `(i32 i32 i32) -> (i32)` |
| `DHF6` | func | 2950 | `(i32 i32) -> (i32)` |
| `po98` | func | 2790 | `(i32 i32) -> (i32)` |
| `ezVB` | func | 3577 | `(i32 i32 i32 i32) -> ()` |
| `gyCY` | func | 2755 | `(i32 i32) -> (i32)` |
| `KqCd` | func | 3126 | `(i32 i32) -> ()` |
| `eojn` | func | 2841 | `(i32) -> (i32)` |
| `P64b` | func | 2732 | `(i32 i32 i32 i32) -> ()` |
| `jaAx` | func | 1665 | `(i32 i32) -> (i32)` |
| `QaOQ` | func | 2077 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MicR` | func | 3512 | `(i32 i32 i32) -> (i32 i32)` |
| `j7cJ` | func | 899 | `(i32 i32 i32 i32) -> (i32)` |
| `rS12` | func | 3656 | `(i32) -> ()` |
| `rcVC` | func | 2914 | `(i32) -> (i32)` |
| `tu2v` | func | 3512 | `(i32 i32 i32) -> (i32 i32)` |
| `gDzS` | func | 2916 | `(i32) -> (i32)` |
| `eEEI` | func | 3739 | `(f64) -> (f64)` |
| `LCBk` | func | 2234 | `(i32 i32) -> (i32)` |
| `TCIv` | func | 3047 | `(i32 i32) -> ()` |
| `gw7W` | func | 3478 | `(i32 i32) -> (i32)` |
| `mPuy` | func | 2918 | `(i32) -> (i32)` |
| `USvx` | func | 3552 | `() -> (i32 i32)` |
| `rCqz` | func | 1549 | `(i32 i32) -> (i32)` |
| `xdRd` | func | 2939 | `(i32) -> (i32)` |
| `oZTq` | func | 2150 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `w1ws` | func | 2663 | `(i32 i32) -> ()` |
| `MikE` | func | 3254 | `(i32) -> (i32)` |
| `eMoW` | func | 2426 | `(i32 i32) -> (i32)` |
| `F3nr` | func | 1451 | `(i32 i32 i32 i32) -> (i32)` |
| `xNAu` | func | 2757 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `ONmN` | func | 3754 | `(i32) -> ()` |
| `HPaw` | func | 3738 | `() -> (i32)` |
| `K6AP` | func | 3261 | `(i32) -> (i32)` |
| `oGjn` | func | 3299 | `(i32) -> ()` |
| `T8V2` | func | 3658 | `() -> ()` |
| `baBj` | func | 1334 | `(i32 i32) -> ()` |
| `tulR` | func | 2938 | `(i32 i32) -> ()` |
| `VfAv` | func | 2214 | `(i32 i32 f64 f64 f64) -> ()` |
| `Iv7U` | func | 1739 | `(i32 i32 i32 i32) -> ()` |
| `iACS` | func | 1114 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DQfb` | func | 3729 | `() -> (i32)` |
| `XOQQ` | func | 2220 | `(i32 i32) -> ()` |
| `L2jE` | func | 1790 | `(i32 i32) -> (i32)` |
| `UnkE` | func | 3326 | `(i32) -> (i32)` |
| `Ryyz` | func | 2898 | `(i32 i32) -> ()` |
| `jmkE` | func | 2807 | `(i32 i32 i32 i32) -> (i32)` |
| `DijT` | func | 3457 | `() -> ()` |
| `Myua` | func | 2960 | `(i32) -> (i32)` |
| `qwsk` | func | 3586 | `(i32 i32 i32) -> (i32)` |
| `zuSg` | func | 2921 | `(i32) -> (i32)` |
| `Npht` | func | 2597 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bqBx` | func | 3533 | `(i32) -> (i32 i32)` |
| `QGdi` | func | 772 | `(i32 i32) -> (i32)` |
| `hkvf` | func | 2067 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `U82E` | func | 1714 | `() -> (i32)` |
| `ihDG` | func | 817 | `(i32 i32) -> (i32)` |
| `Ihmm` | func | 1505 | `(i32 i32 i32) -> (i32)` |
| `b9kx` | func | 2318 | `(i32) -> (i32)` |
| `knO5` | func | 1806 | `(i32 i32) -> (i32)` |
| `IJGP` | func | 3669 | `(i32) -> ()` |
| `vlZQ` | func | 3025 | `(i32) -> ()` |
| `qZhp` | func | 2899 | `(i32) -> (i32)` |
| `qbp6` | func | 2169 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `EPuj` | func | 3144 | `(i32 i32 i32) -> (i32)` |
| `zvhf` | func | 2919 | `(i32) -> (i32)` |
| `LDBs` | func | 918 | `(i32 i32 i32) -> (i32)` |
| `V3VR` | func | 1983 | `(i32) -> ()` |
| `Fd2D` | func | 2425 | `(i32 i32) -> ()` |
| `A6yW` | func | 2664 | `(i32 f64) -> (i32)` |
| `Gwbc` | func | 1545 | `(i32) -> ()` |
| `uoll` | func | 2862 | `(i32) -> (i32)` |
| `aghV` | func | 3277 | `(i32) -> (i32)` |
| `F17Q` | func | 2948 | `(i32) -> (i32)` |
| `SZjv` | func | 3712 | `(i32) -> (i32)` |
| `cKq0` | func | 2959 | `(i32) -> (i32)` |
| `LN4c` | global | 1 | `` |
| `ny7M` | func | 2695 | `(i32 i32) -> ()` |
| `xivH` | func | 3511 | `(i32 i32 i32) -> (i32 i32)` |
| `pfCF` | func | 3526 | `(i32 i32) -> (i32 i32)` |
| `GJOY` | global | 2 | `` |
| `tsNN` | func | 3048 | `() -> (i32)` |
| `wtCJ` | func | 1333 | `(i32 i32) -> (i32)` |
| `CGpE` | func | 1668 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `sn9X` | func | 1450 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `z8Tt` | func | 2961 | `(i32 i32) -> ()` |
| `XDLq` | func | 2522 | `(i32 f64) -> (i32)` |
| `vBFQ` | func | 858 | `(i32) -> (i32)` |
| `xFt1` | func | 2092 | `(i32 i32) -> (i32)` |
| `Nv83` | func | 2319 | `(i32 i32 i32 i32) -> ()` |
| `yIMQ` | func | 1020 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Levj` | func | 870 | `(i32 i32) -> (i32)` |
| `vOK6` | func | 3525 | `(i32 i32) -> (i32 i32)` |
| `ceAk` | func | 715 | `(i32 i32 i32) -> (i32)` |
| `CtI5` | func | 1948 | `(i32 i32 i32 i32) -> (i32)` |
| `ycTB` | func | 2917 | `(i32) -> (i32)` |
| `sdOh` | func | 2958 | `(i32) -> (i32)` |
| `gcQp` | func | 1534 | `(i32) -> (i32)` |
| `YPHo` | func | 1644 | `(i32 f64 f64) -> (i32)` |
| `Dljr` | func | 3007 | `(i32) -> ()` |
| `dNYg` | func | 1650 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `MiAP` | func | 3523 | `(i32 i32) -> (i32 i32)` |
| `lvgt` | func | 1064 | `(i32 i32) -> (i32)` |
| `mZT0` | func | 2026 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `MpeF` | func | 2570 | `(i32 i32) -> (i32)` |
| `Bbkt` | func | 1719 | `(i32) -> (i32)` |
| `Kz67` | func | 1772 | `(i32 i32) -> (i32)` |
| `VFr6` | func | 3614 | `() -> (i32)` |
| `IXJY` | func | 2725 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `Axoj` | func | 1593 | `(i32 i32 i32) -> (i32)` |
| `FZzf` | func | 3646 | `(i32 i32 i32) -> ()` |
| `N5n6` | func | 1758 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YYlf` | func | 1820 | `(i32 i32 i32) -> (i32)` |
| `ngpH` | func | 3520 | `(i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 897 · max 897
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2574768, `i32` = i32.const 2575748

## Functions

- 3,360 bodies · 4,699,126 code bytes · avg 1.4 KB
- instruction scan: 3,360 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 186 |
| <= 64 bytes | 119 |
| <= 128 bytes | 292 |
| <= 256 bytes | 438 |
| <= 512 bytes | 776 |
| <= 1024 bytes | 689 |
| <= 2048 bytes | 475 |
| <= 4096 bytes | 201 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 39 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 198,926 | 90,038 | local.get×26518, i32.const×9924, i32.load×5675, local.set×4936, local.tee×4651 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 109,086 | 52,657 | local.get×14877, i32.const×6188, i32.add×3113, local.set×2982, i32.load×2907 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 104,310 | 46,440 | local.get×14005, i32.const×5664, local.set×2536, i32.load×2173, i32.add×2123 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1528, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 5 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,103 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 74 | 29,480 | 14,172 | local.get×3802, i32.const×1913, local.set×719, br_if×645, i32.load×597 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 22,124 | 10,483 | local.get×2539, i32.load×1231, i32.const×1117, local.tee×1043, end×785 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 13 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,887 | 9,344 | local.get×3467, i32.const×1111, i64.store×977, i32.store×748, i64.const×569 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,394 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 24 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 32 | `(i32 i32 i32 i32) -> (i32)` | 175 | 41,023 | 18,430 | local.get×5234, i32.const×2082, local.set×1016, i32.load×922, br_if×910 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 224 | `(i32 i32) -> ()` | 10 | 38,908 | 18,804 | local.get×6670, i32.load×1846, i32.const×1382, end×1197, i32.add×1065 |
| 248 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 819 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1047 | `(i32 i32) -> (i32)` | 70 | 25,200 | 10,003 | local.get×3051, i32.const×1265, i64.store×638, local.set×496, i32.load×445 |
| 1837 | `(i32 i32) -> (i32)` | 178 | 55,332 | 19,904 | local.get×6664, i32.const×2553, i64.store×2006, i64.const×1113, i64.load×1108 |
| 2288 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2994 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3297 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3320 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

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
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 628,827 |
| `i32.const` | 264,857 |
| `local.tee` | 114,686 |
| `local.set` | 110,702 |
| `i32.load` | 106,396 |
| `i32.add` | 100,636 |
| `end` | 91,861 |
| `br_if` | 74,369 |
| `i32.store` | 53,311 |
| `block` | 42,955 |
| `i64.store` | 38,597 |
| `i64.const` | 36,605 |
| `call` | 35,329 |
| `if` | 35,295 |
| `i64.load` | 28,547 |
| `i32.sub` | 28,058 |
| `br` | 26,830 |
| `i32.eqz` | 22,462 |
| `select` | 20,155 |
| `i32.load8_u` | 19,276 |
| `i32.and` | 19,262 |
| `i32.ne` | 18,551 |
| `i32.shl` | 18,469 |
| `i32.eq` | 16,244 |
| `i32.store8` | 15,376 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,360/3,360 (degraded: 0)
