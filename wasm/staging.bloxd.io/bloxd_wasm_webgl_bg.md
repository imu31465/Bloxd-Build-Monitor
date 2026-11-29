# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `rsoc6a.fa9d956b` · analyzed 2026-11-29T13:25:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.f824c32e8a2ed28318e6.wasm
> 5,662,882 bytes (5.4 MB) · sha256 `6686e6bb08a64ac5…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `c352443655ab3782.11124` → `5f59106221b511ed.11124` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/167 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 2,979 / 300 |
| Exports / imports | 167 / 301 |
| Code bytes (function bodies) | 4,121,034 (3.9 MB) |
| Total local variables | 31,782 |
| Instructions (scanable bodies) | 1,932,562 |
| Data segments / bytes | 4,290 / 1,490,580 |
| Element segments / entries | 1 / 758 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `5f59106221b511ed.11124` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,543 | 182 |
| 2 | import | 3,618 | 301 |
| 3 | function | 3,035 | 2979 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,337 | 167 |
| 9 | element | 1,523 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,126,505 | 2979 |
| 11 | data | 1,525,217 | 4290 |
| 0 | custom:name | 30 | — |

## Types

182 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

301 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `D3jo.Tw4y` | memory | `[128..14648]` |
| 0 | `D3jo.dx6I` | func | `(i32) -> (f64)` |
| 1 | `D3jo.SxAk` | func | `() -> (i32)` |
| 2 | `D3jo.qKym` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `D3jo.HOeU` | func | `(i32) -> ()` |
| 4 | `D3jo.fEuo` | func | `(i32 i32) -> (i32)` |
| 5 | `D3jo.IWSj` | func | `(i32) -> (i32)` |
| 6 | `D3jo.F91I` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `D3jo.P7S8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `D3jo.p7Bj` | func | `(i32) -> (i32)` |
| 9 | `D3jo.gbVd` | func | `(i32 i32) -> ()` |
| 10 | `D3jo.R47r` | func | `(i32 i32) -> ()` |
| 11 | `D3jo.psrS` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `D3jo.knhP` | func | `(i32 i32) -> (i32)` |
| 13 | `D3jo.EUds` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `D3jo.lkII` | func | `(i32) -> (i32)` |
| 15 | `D3jo.JEay` | func | `(i32 i32) -> (i32)` |
| 16 | `D3jo.UV4G` | func | `(i32 i32) -> (i32)` |
| 17 | `D3jo.FBgT` | func | `(i32 i32) -> ()` |
| 18 | `D3jo.MV7n` | func | `(i32) -> (i32)` |
| 19 | `D3jo.OOWh` | func | `(i32) -> (i32)` |
| 20 | `D3jo.jvEc` | func | `(i32) -> (i32)` |
| 21 | `D3jo.jiD8` | func | `(i32) -> ()` |
| 22 | `D3jo.sQih` | func | `(i32 i32) -> ()` |
| 23 | `D3jo.mb88` | func | `(i32 i32) -> ()` |
| 24 | `D3jo.eeKz` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `D3jo.tqEJ` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `D3jo.EZhi` | func | `(i32) -> (i32)` |
| 27 | `D3jo.hPYs` | func | `(i32 i32) -> ()` |
| 28 | `D3jo.dGZD` | func | `(i32 i32) -> (i32)` |
| 29 | `D3jo.g1gW` | func | `(i32 i32 i32 i32) -> ()` |
| 30 | `D3jo.kMEa` | func | `(i32 i32) -> (i32)` |
| 31 | `D3jo.zrXn` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `D3jo.yuom` | func | `(i32) -> (i32)` |
| 33 | `D3jo.i4ZF` | func | `() -> (f64)` |
| 34 | `D3jo.ICBn` | func | `(i32 i32) -> ()` |
| 35 | `D3jo.TWbJ` | func | `(i32) -> ()` |
| 36 | `D3jo.fL0H` | func | `(i32 i32 i32) -> (i32)` |
| 37 | `D3jo.ljpA` | func | `(i32) -> (i32)` |
| 38 | `D3jo.CGMZ` | func | `(i32) -> (i32)` |
| 39 | `D3jo.u5ST` | func | `(i32) -> (i32)` |
| 40 | `D3jo.P2cE` | func | `(i32 i32) -> (i32)` |
| 41 | `D3jo.r5e7` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `D3jo.IRHp` | func | `(i32) -> (i32)` |
| 43 | `D3jo.CxHH` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `D3jo.LjwR` | func | `(i32) -> (i32)` |
| 45 | `D3jo.XzaW` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `D3jo.k96R` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `D3jo.GNM9` | func | `(i32 i32 i32) -> ()` |
| 48 | `D3jo.O2sG` | func | `(i32 i32 i32) -> ()` |
| 49 | `D3jo.szPP` | func | `(i32 i32 i32) -> ()` |
| 50 | `D3jo.T2mQ` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `D3jo.Byt8` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `D3jo.kpoG` | func | `(i32 i32) -> ()` |
| 53 | `D3jo.zMl4` | func | `(i32 i32) -> ()` |
| 54 | `D3jo.ZuZk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `D3jo.BZm4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `D3jo.ANGa` | func | `(i32 f32 f32) -> ()` |
| 57 | `D3jo.a1GK` | func | `(i32 f32 f32) -> ()` |
| 58 | `D3jo.X5HJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `D3jo.lDyv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `D3jo.kulh` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `D3jo.NWqo` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `D3jo.Rcc8` | func | `(i32 i32 i32) -> ()` |
| 63 | `D3jo.mR8W` | func | `(i32 i32 i32) -> ()` |
| 64 | `D3jo.HPMi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `D3jo.lxlE` | func | `(i32 i32 i32) -> ()` |
| 66 | `D3jo.WIhQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `D3jo.SbTn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `D3jo.BAid` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `D3jo.Nkb9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `D3jo.D0I9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `D3jo.iL30` | func | `(i32) -> (i32)` |
| 72 | `D3jo.z29D` | func | `(i32) -> ()` |
| 73 | `D3jo.PkoD` | func | `(i32) -> (i32)` |
| 74 | `D3jo.LkSb` | func | `(i32 i32) -> (i32)` |
| 75 | `D3jo.T8Qd` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `D3jo.F0ns` | func | `(i32 i32 i32) -> ()` |
| 77 | `D3jo.D3Gy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `D3jo.qttH` | func | `() -> (f64)` |
| 79 | `D3jo.QFNM` | func | `() -> (f64)` |
| 80 | `D3jo.aUTA` | func | `(i32 i32) -> ()` |
| 81 | `D3jo.VXiv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `D3jo.EFTk` | func | `(i32 i32 i32) -> (i32)` |
| 83 | `D3jo.ZW06` | func | `(i32 i32 i32) -> ()` |
| 84 | `D3jo.EJn0` | func | `(i32 i32 i32) -> ()` |
| 85 | `D3jo.t4XA` | func | `(i32 i32) -> ()` |
| 86 | `D3jo.Qni9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `D3jo.oetP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `D3jo.AdfB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `D3jo.eAfA` | func | `(i32 i32) -> ()` |
| 90 | `D3jo.b7Tg` | func | `(i32 i32) -> ()` |
| 91 | `D3jo.z4iV` | func | `(i32) -> (i32)` |
| 92 | `D3jo.LgTN` | func | `(i32 i32 i32) -> ()` |
| 93 | `D3jo.KsBh` | func | `(i32 i32 i32) -> ()` |
| 94 | `D3jo.K6gC` | func | `(i32) -> (i32)` |
| 95 | `D3jo.aAmD` | func | `(i32) -> (i32)` |
| 96 | `D3jo.mdpX` | func | `(i32 i32) -> ()` |
| 97 | `D3jo.E0D7` | func | `(i32 i32) -> ()` |
| 98 | `D3jo.NIc9` | func | `(i32 i32) -> ()` |
| 99 | `D3jo.dLw9` | func | `(i32 i32) -> ()` |
| 100 | `D3jo.pCWe` | func | `(i32 i32 i32) -> ()` |
| 101 | `D3jo.BGRA` | func | `(i32 i32 i32) -> ()` |
| 102 | `D3jo.Xdr2` | func | `(i32 i32 f32) -> ()` |
| 103 | `D3jo.HRH1` | func | `(i32 i32 f32) -> ()` |
| 104 | `D3jo.mcrR` | func | `(i32 i32 i32) -> ()` |
| 105 | `D3jo.WfJD` | func | `(i32 i32 f32 f32) -> ()` |
| 106 | `D3jo.zBkK` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `D3jo.g6EN` | func | `(i32 i32) -> ()` |
| 108 | `D3jo.q5ya` | func | `(i32 i32) -> ()` |
| 109 | `D3jo.hXda` | func | `(i32 i32) -> ()` |
| 110 | `D3jo.yyBw` | func | `(i32 i32) -> ()` |
| 111 | `D3jo.paCd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `D3jo.sI9X` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 113 | `D3jo.e53g` | func | `(i32 i32 i32) -> ()` |
| 114 | `D3jo.Dg5h` | func | `(i32 i32 i32) -> ()` |
| 115 | `D3jo.UIPR` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `D3jo.Lfin` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `D3jo.dxka` | func | `(i32 i32) -> ()` |
| 118 | `D3jo.BZQz` | func | `(i32 i32) -> ()` |
| 119 | `D3jo.Q6p6` | func | `(i32 i32) -> (i32)` |
| 120 | `D3jo.zGmu` | func | `(i32 i32) -> (i32)` |
| 121 | `D3jo.b9oF` | func | `(i32 i32) -> ()` |
| 122 | `D3jo.NFpl` | func | `(i32 i32) -> ()` |
| 123 | `D3jo.VmEQ` | func | `(i32) -> (i32)` |
| 124 | `D3jo.LBsE` | func | `(i32 i32) -> ()` |
| 125 | `D3jo.Mvlm` | func | `(i32 i32) -> ()` |
| 126 | `D3jo.tjC4` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `D3jo.nkhV` | func | `(i32 i32 i32) -> ()` |
| 128 | `D3jo.VrVz` | func | `(i32 i32 i32) -> ()` |
| 129 | `D3jo.Ew5h` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 130 | `D3jo.nRas` | func | `(i32 i32) -> ()` |
| 131 | `D3jo.usUj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 132 | `D3jo.VMV2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 133 | `D3jo.NPgm` | func | `(i32 i32 i32) -> ()` |
| 134 | `D3jo.rXSY` | func | `(i32 i32 i32) -> ()` |
| 135 | `D3jo.afKt` | func | `(i32) -> ()` |
| 136 | `D3jo.cqLG` | func | `(i32 i32 i32) -> (i32)` |
| 137 | `D3jo.aNV9` | func | `(i32 i32 i32) -> ()` |
| 138 | `D3jo.gemU` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `D3jo.m43U` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `D3jo.NtuD` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `D3jo.PfzZ` | func | `(i32 i32) -> ()` |
| 142 | `D3jo.TIHZ` | func | `(i32) -> (i32)` |
| 143 | `D3jo.GC6h` | func | `(i32 i32) -> ()` |
| 144 | `D3jo.oHe6` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 145 | `D3jo.XaWc` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 146 | `D3jo.cf7f` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `D3jo.PK3x` | func | `(i32 i32) -> ()` |
| 148 | `D3jo.rnPH` | func | `(i32 i32) -> ()` |
| 149 | `D3jo.JrJH` | func | `(i32 i32) -> ()` |
| 150 | `D3jo.hepc` | func | `(i32 i32) -> ()` |
| 151 | `D3jo.SohF` | func | `(i32) -> (i32)` |
| 152 | `D3jo.O9bs` | func | `(i32) -> (i32)` |
| 153 | `D3jo.jKAe` | func | `(i32) -> (i32)` |
| 154 | `D3jo.bKTo` | func | `(i32) -> (i32)` |
| 155 | `D3jo.xG04` | func | `(i32) -> (i32)` |
| 156 | `D3jo.fAeh` | func | `(i32) -> (i32)` |
| 157 | `D3jo.lRHW` | func | `() -> (i32)` |
| 158 | `D3jo.I51v` | func | `() -> (i32)` |
| 159 | `D3jo.tR3F` | func | `() -> (i32)` |
| 160 | `D3jo.SkSv` | func | `() -> (i32)` |
| 161 | `D3jo.o3TI` | func | `(i32 i32) -> (i32)` |
| 162 | `D3jo.Z1OA` | func | `(i32) -> ()` |
| 163 | `D3jo.mFYQ` | func | `(i32 i32) -> (i32)` |
| 164 | `D3jo.qtqZ` | func | `(i32) -> (i32)` |
| 165 | `D3jo.ouNA` | func | `(i32) -> (i32)` |
| 166 | `D3jo.VFNX` | func | `(i32) -> (i32)` |
| 167 | `D3jo.WCJO` | func | `(i32) -> ()` |
| 168 | `D3jo.DP3m` | func | `(i32 i32 i32) -> (i32)` |
| 169 | `D3jo.cjrX` | func | `(i32) -> (i32)` |
| 170 | `D3jo.G69Q` | func | `(i32) -> (i32)` |
| 171 | `D3jo.YCk7` | func | `(i32 i32) -> (i32)` |
| 172 | `D3jo.l3qk` | func | `(i32) -> ()` |
| 173 | `D3jo.wQiu` | func | `() -> (i32)` |
| 174 | `D3jo.MtE8` | func | `(i32 i32) -> (i32)` |
| 175 | `D3jo.DMTY` | func | `(i32 i32) -> ()` |
| 176 | `D3jo.n77Q` | func | `(i32 i32) -> ()` |
| 177 | `D3jo.gRJW` | func | `(i32) -> (i32)` |
| 178 | `D3jo.PfB0` | func | `(i32 i32) -> (i32)` |
| 179 | `D3jo.tlvZ` | func | `(i32) -> ()` |
| 180 | `D3jo.LAPf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 181 | `D3jo.ePnM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 182 | `D3jo.PUz3` | func | `(i32 i32) -> ()` |
| 183 | `D3jo.JkmS` | func | `(i32 i32) -> ()` |
| 184 | `D3jo.hAxy` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 185 | `D3jo.stFo` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 186 | `D3jo.UqWi` | func | `(i32 f32) -> ()` |
| 187 | `D3jo.QR02` | func | `(i32 f32) -> ()` |
| 188 | `D3jo.PLre` | func | `(i32 i32) -> ()` |
| 189 | `D3jo.qJoN` | func | `(i32 i32) -> ()` |
| 190 | `D3jo.e2pJ` | func | `(i32) -> (i32)` |
| 191 | `D3jo.qI60` | func | `(i32) -> (i32)` |
| 192 | `D3jo.ud3Q` | func | `(i32) -> (i32)` |
| 193 | `D3jo.Edqu` | func | `(i32) -> (i32)` |
| 194 | `D3jo.SIUk` | func | `(i32 i32 i32) -> ()` |
| 195 | `D3jo.FnOd` | func | `(i32 i32 i32) -> ()` |
| 196 | `D3jo.CO2K` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `D3jo.Gl3h` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `D3jo.GNHM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 199 | `D3jo.M45R` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `D3jo.EA0u` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 201 | `D3jo.Drhd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 202 | `D3jo.ZVvs` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 203 | `D3jo.S0qB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 204 | `D3jo.rhJy` | func | `(i32) -> (i32)` |
| 205 | `D3jo.TrNi` | func | `(i32) -> (i32)` |
| 206 | `D3jo.HXgk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `D3jo.t4rE` | func | `(i32 i32 i32 i32) -> ()` |
| 208 | `D3jo.rOdg` | func | `(i32 i32 i32 i32) -> ()` |
| 209 | `D3jo.P9w4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `D3jo.RjyN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `D3jo.CzWz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `D3jo.lxjL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `D3jo.XCKx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `D3jo.cpWa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `D3jo.pMlu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `D3jo.kr7Y` | func | `(i32 i32 i32) -> ()` |
| 217 | `D3jo.IYRv` | func | `(i32 i32 i32) -> ()` |
| 218 | `D3jo.NCas` | func | `(i32 i32) -> ()` |
| 219 | `D3jo.bBZF` | func | `(i32 i32) -> ()` |
| 220 | `D3jo.koy5` | func | `(i32 i32) -> ()` |
| 221 | `D3jo.ngLn` | func | `(i32 i32) -> ()` |
| 222 | `D3jo.xxkw` | func | `(i32 i32) -> ()` |
| 223 | `D3jo.wGW7` | func | `(i32 i32) -> ()` |
| 224 | `D3jo.qzNL` | func | `(i32 f32 f32) -> ()` |
| 225 | `D3jo.tlnv` | func | `(i32 f32 f32) -> ()` |
| 226 | `D3jo.BM68` | func | `(i32 i32) -> ()` |
| 227 | `D3jo.X5yP` | func | `(i32 i32) -> ()` |
| 228 | `D3jo.nAx5` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `D3jo.hYaa` | func | `(i32 i32 i32 f32) -> ()` |
| 230 | `D3jo.eAVK` | func | `(i32 i32 i32) -> ()` |
| 231 | `D3jo.qbqD` | func | `(i32) -> (i32)` |
| 232 | `D3jo.VNV2` | func | `(i32) -> (i32)` |
| 233 | `D3jo.sDL2` | func | `(i32 i32) -> ()` |
| 234 | `D3jo.Z0Nv` | func | `(i32 i32) -> ()` |
| 235 | `D3jo.l3cV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 236 | `D3jo.b3Tc` | func | `(i32 i32 i32 i32) -> ()` |
| 237 | `D3jo.kRO9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 238 | `D3jo.yRpn` | func | `(i32 i32 i32) -> ()` |
| 239 | `D3jo.uHjx` | func | `(i32 i32 i32) -> ()` |
| 240 | `D3jo.ntgf` | func | `(i32 i32 i32) -> ()` |
| 241 | `D3jo.eze1` | func | `(i32 i32 i32) -> ()` |
| 242 | `D3jo.VGrU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 243 | `D3jo.fLlg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 244 | `D3jo.usyr` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 245 | `D3jo.lRB9` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 246 | `D3jo.zbWq` | func | `(i32) -> (i32)` |
| 247 | `D3jo.Cdb0` | func | `(i32) -> (i32)` |
| 248 | `D3jo.kiFi` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `D3jo.Tc25` | func | `(i32 i32) -> ()` |
| 250 | `D3jo.YXD2` | func | `(i32 i32) -> ()` |
| 251 | `D3jo.mUpG` | func | `(i32 i32) -> (i32)` |
| 252 | `D3jo.HBuc` | func | `(i32 i32) -> (i32)` |
| 253 | `D3jo.ny1X` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `D3jo.Z0pM` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `D3jo.Zm0M` | func | `(i32 i32) -> ()` |
| 256 | `D3jo.OqvQ` | func | `(i32 i32) -> ()` |
| 257 | `D3jo.O5rO` | func | `(i32) -> (i32)` |
| 258 | `D3jo.nEXD` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `D3jo.bB5j` | func | `(i32 i32 i32 f32) -> ()` |
| 260 | `D3jo.sg1e` | func | `(i32) -> ()` |
| 261 | `D3jo.UvdK` | func | `(i32 i32) -> ()` |
| 262 | `D3jo.uSOm` | func | `(i32 i32) -> ()` |
| 263 | `D3jo.DLHb` | func | `(i32 i32) -> ()` |
| 264 | `D3jo.XPOr` | func | `(i32 i32) -> ()` |
| 265 | `D3jo.v3Xh` | func | `(i32 i32) -> ()` |
| 266 | `D3jo.ciLb` | func | `(i32 i32) -> ()` |
| 267 | `D3jo.ezur` | func | `(i32 i32) -> ()` |
| 268 | `D3jo.DS2j` | func | `(i32 i32) -> ()` |
| 269 | `D3jo.NJQM` | func | `(i32) -> (i32)` |
| 270 | `D3jo.TPb2` | func | `(i32) -> (i32)` |
| 271 | `D3jo.Lcbk` | func | `(i32) -> (i32)` |
| 272 | `D3jo.FUC3` | func | `(i32) -> (i32)` |
| 273 | `D3jo.nsXd` | func | `(i32 i32 i32 i32) -> ()` |
| 274 | `D3jo.iawX` | func | `(i32) -> ()` |
| 275 | `D3jo.VU8K` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 276 | `D3jo.ej7f` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 277 | `D3jo.oyrJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `D3jo.BDJs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `D3jo.kNYt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `D3jo.AWX3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `D3jo.Sxtx` | func | `(i32) -> (i32)` |
| 282 | `D3jo.Lt4V` | func | `(i32) -> (i32)` |
| 283 | `D3jo.yiJV` | func | `(i32) -> (i32)` |
| 284 | `D3jo.OCkm` | func | `(i32) -> (i32)` |
| 285 | `D3jo.bnVN` | func | `(i32 i32) -> ()` |
| 286 | `D3jo.eU5I` | func | `(i32) -> ()` |
| 287 | `D3jo.JY5e` | func | `(i32 i32) -> ()` |
| 288 | `D3jo.emd2` | func | `(i32) -> (i32)` |
| 289 | `D3jo.gy7G` | func | `(i32 i32) -> (i32)` |
| 290 | `D3jo.KioO` | func | `(i32 i32) -> (i32)` |
| 291 | `D3jo.ZKni` | func | `(i32 i32) -> (i32)` |
| 292 | `D3jo.PURm` | func | `(f64) -> (i32)` |
| 293 | `D3jo.FNP7` | func | `(i32 i32) -> (i32)` |
| 294 | `D3jo.K34n` | func | `(i32 i32) -> (i32)` |
| 295 | `D3jo.Gs0J` | func | `(i32 i32) -> (i32)` |
| 296 | `D3jo.cWUu` | func | `(i32 i32) -> (i32)` |
| 297 | `D3jo.ItcN` | func | `(i32 i32) -> (i32)` |
| 298 | `D3jo.Rby1` | func | `(i32 i32) -> (i32)` |
| 299 | `D3jo.IVZJ` | func | `(i32 i32) -> (i32)` |

## Exports

167 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `O4p4` | func | 3072 | `(i32 i32) -> (i32 i32)` |
| `YDui` | func | 2539 | `(i32 i32) -> ()` |
| `Cz8T` | func | 3239 | `() -> (f64)` |
| `ScDt` | func | 1701 | `(i32) -> ()` |
| `vsog` | func | 1518 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QR9F` | func | 1480 | `(i32) -> (i32)` |
| `D2ur` | func | 1197 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `egfL` | func | 756 | `(i32) -> (i32)` |
| `KVf8` | func | 2860 | `(i32) -> (i32)` |
| `RLja` | func | 2462 | `(i32) -> (i32)` |
| `lZC6` | func | 1781 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bBOB` | func | 628 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lMLG` | func | 3086 | `(i32) -> (i32 i32)` |
| `JdMl` | func | 1302 | `(i32 i32 i32) -> ()` |
| `I7je` | func | 1523 | `(i32 i32 i32 i32) -> (i32)` |
| `sIUF` | func | 1669 | `(i32 i32 i32 i32) -> (i32)` |
| `IZcJ` | global | 1 | `` |
| `ef9S` | func | 3243 | `(i32) -> (i32)` |
| `Sui9` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `obw1` | func | 1472 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `CwGQ` | func | 1524 | `(i32) -> (i32)` |
| `uzkF` | func | 1354 | `(i32) -> ()` |
| `BEHe` | func | 752 | `(i32 i32 i32 i32) -> (i32)` |
| `TAMv` | func | 2389 | `(i32 i32) -> (i32)` |
| `RAzG` | func | 777 | `(i32 i32 i32) -> (i32)` |
| `kJog` | func | 1864 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `NteK` | func | 760 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Cdvw` | func | 2031 | `(i32 i32) -> ()` |
| `CKHN` | func | 3048 | `(i32 i32) -> ()` |
| `NCLP` | func | 2530 | `(i32) -> (i32)` |
| `HQyU` | func | 1500 | `(i32 i32 i32 i32) -> ()` |
| `id32` | func | 2523 | `(i32) -> (i32)` |
| `DTNG` | func | 720 | `(i32 i32) -> (i32)` |
| `AJH4` | func | 3088 | `(i32) -> (i32 i32)` |
| `JWHQ` | func | 1617 | `(i32 i32) -> (i32)` |
| `PuZw` | func | 3267 | `() -> (i32)` |
| `YyXX` | func | 1568 | `(i32 i32 i32) -> (i32)` |
| `kD6B` | func | 689 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JAB3` | func | 2509 | `(i32) -> (i32)` |
| `Db0s` | func | 3204 | `(i32) -> ()` |
| `keNe` | func | 582 | `(i32 i32 i32) -> (i32)` |
| `jHoS` | func | 2529 | `(i32) -> (i32)` |
| `Q4Sw` | func | 1995 | `(i32) -> (i32)` |
| `aGgb` | func | 2727 | `(i32 i32) -> ()` |
| `wbfe` | func | 2715 | `(i32 i32) -> ()` |
| `C4jg` | func | 1589 | `(i32 i32 i32 i32) -> (i32)` |
| `tUAn` | func | 3164 | `() -> (i32)` |
| `y3el` | func | 2543 | `(i32 i32) -> ()` |
| `ERMe` | func | 2423 | `(i32 i32) -> (i32)` |
| `KBQi` | func | 2552 | `(i32 i32) -> (i32)` |
| `KbCy` | func | 2521 | `(i32) -> (f64)` |
| `WQ4B` | func | 1628 | `(i32 i32) -> ()` |
| `bGAn` | func | 3076 | `(i32 i32) -> (i32 i32)` |
| `jCyH` | func | 1741 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `bkTj` | func | 3077 | `(i32 i32) -> (i32 i32)` |
| `Z6ty` | func | 694 | `(i32 i32) -> (i32)` |
| `c130` | func | 909 | `(i32 i32) -> (i32)` |
| `Z6QX` | func | 3198 | `() -> ()` |
| `ji3P` | func | 1273 | `(i32 i32) -> (i32)` |
| `rxJy` | func | 1446 | `(i32 i32) -> (i32)` |
| `dlyY` | func | 2551 | `(i32) -> (i32)` |
| `yEXz` | func | 1899 | `(i32 i32 f64 f64 f64) -> ()` |
| `L5G9` | func | 2647 | `() -> (i32)` |
| `qbiZ` | func | 2527 | `(i32) -> (i32)` |
| `FAji` | func | 1242 | `(i32 i32 i32 i32) -> (i32)` |
| `Bub8` | func | 3268 | `() -> (i32)` |
| `F186` | func | 1321 | `(i32) -> (i32)` |
| `sMWF` | func | 3191 | `(i32 i32 i32) -> ()` |
| `WgUr` | func | 1425 | `(i32 f64 f64) -> (i32)` |
| `NCsJ` | func | 2542 | `(i32) -> (i32)` |
| `Vd73` | func | 2597 | `(i32 i32) -> ()` |
| `YZ1m` | func | 1138 | `(i32 i32) -> ()` |
| `ou6K` | func | 2627 | `(i32) -> ()` |
| `ODXr` | func | 2611 | `() -> (i32)` |
| `HTTo` | func | 3135 | `(i32 i32 i32) -> ()` |
| `uMXQ` | func | 3066 | `(i32 i32 i32) -> (i32 i32)` |
| `fPoQ` | func | 1879 | `(i32 i32 i32 i32) -> (i32)` |
| `M9Jp` | func | 3104 | `() -> (i32 i32)` |
| `KRmb` | func | 1918 | `(i32 i32) -> (i32)` |
| `BFqd` | func | 1859 | `() -> (i32)` |
| `Mvk1` | func | 2553 | `(i32 i32) -> (i32)` |
| `sTW7` | func | 908 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QbIm` | func | 3103 | `() -> (i32 i32)` |
| `qaVY` | func | 3136 | `(i32 i32) -> ()` |
| `Ar9w` | func | 679 | `(i32 i32) -> (i32)` |
| `RBY0` | func | 2560 | `(i32) -> (i32)` |
| `KvqL` | func | 1977 | `(i32) -> (i32)` |
| `Hb5n` | func | 3090 | `(i32) -> (i32 i32)` |
| `KjE2` | func | 2251 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `P54W` | func | 2337 | `(i32 i32) -> ()` |
| `fdIN` | func | 3074 | `(i32 i32) -> (i32 i32)` |
| `DrzS` | func | 3197 | `(i32) -> ()` |
| `V76C` | func | 1424 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `y4M6` | func | 3244 | `(i32) -> ()` |
| `Bgox` | func | 2229 | `(i32 i32) -> (i32)` |
| `Hhvl` | func | 2508 | `(i32 i32) -> ()` |
| `SaaA` | func | 2827 | `(i32) -> (i32)` |
| `Gd1v` | func | 2561 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `Bhql` | func | 1997 | `(i32 i32 i32 i32) -> ()` |
| `GdXA` | func | 2479 | `(i32) -> (i32)` |
| `H243` | func | 1799 | `(i32 i32) -> (i32)` |
| `QAiO` | func | 1330 | `(i32 i32) -> (i32)` |
| `mk8L` | func | 2306 | `(i32 i32) -> ()` |
| `YoNN` | func | 2870 | `(i32) -> ()` |
| `mp7C` | func | 712 | `(f64) -> (f64)` |
| `md2l` | func | 3075 | `(i32 i32) -> (i32 i32)` |
| `glFQ` | func | 2307 | `(i32 f64) -> (i32)` |
| `F1C8` | func | 2388 | `(i32 i32) -> (i32)` |
| `dRJM` | func | 2075 | `(i32 f64 f64 f64) -> (i32)` |
| `PHBj` | func | 1241 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `kuTA` | func | 1357 | `(i32 i32) -> (i32)` |
| `Upyy` | func | 1137 | `(i32 i32) -> (i32)` |
| `ms16` | func | 1933 | `(i32) -> ()` |
| `FBpQ` | func | 3041 | `(i32 i32 i32 i32) -> (i32)` |
| `DMbj` | func | 2526 | `(i32) -> (i32)` |
| `c7gN` | func | 2434 | `(i32 i32 i32 i32) -> (i32)` |
| `kAjd` | func | 1542 | `(i32 i32) -> (i32)` |
| `kAGE` | func | 2610 | `(i32) -> ()` |
| `zrT1` | func | 1371 | `(i32 i32 i32) -> (i32)` |
| `e6iV` | func | 1764 | `(i32) -> (i32)` |
| `TgOf` | func | 2562 | `(i32) -> (i32)` |
| `zIAb` | func | 2522 | `(i32) -> (i32)` |
| `iWF5` | func | 2524 | `(i32) -> (i32)` |
| `FQTc` | func | 3078 | `(i32 i32) -> (i32 i32)` |
| `GDfB` | func | 2525 | `(i32) -> (i32)` |
| `fEzV` | func | 2528 | `(i32) -> ()` |
| `EPHH` | func | 1426 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Jrnr` | func | 1530 | `(i32 i32) -> (i32)` |
| `zpsz` | func | 2057 | `(i32 f64) -> (i32)` |
| `cJWF` | func | 2197 | `(i32 i32) -> (i32)` |
| `SpRG` | func | 3127 | `(i32 i32 i32 i32) -> ()` |
| `pNiP` | func | 2646 | `(i32 i32) -> ()` |
| `mseS` | func | 2390 | `(i32 i32) -> (i32)` |
| `hx6s` | func | 2544 | `(i32) -> (i32)` |
| `uaMH` | func | 1787 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kcmJ` | func | 1851 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `LYQ6` | func | 1907 | `(i32 i32) -> ()` |
| `I5Uw` | func | 1556 | `(i32 f64) -> (f64)` |
| `Q7vA` | func | 930 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `MJUr` | func | 2478 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `YrC0` | func | 1925 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `nnQg` | func | 1553 | `(i32 i32) -> (i32)` |
| `c8B8` | func | 2848 | `(i32) -> (i32)` |
| `dW42` | func | 1248 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `lXUb` | func | 2391 | `(i32 i32) -> (i32)` |
| `Zmya` | func | 3089 | `(i32) -> (i32 i32)` |
| `BbWw` | func | 3067 | `(i32 i32 i32) -> (i32 i32)` |
| `gHE2` | func | 1632 | `(i32 f64 f64 f64) -> (i32)` |
| `QH4H` | func | 3035 | `(i32 i32) -> (i32)` |
| `H4Wr` | func | 3087 | `(i32) -> (i32 i32)` |
| `YlW7` | func | 3016 | `() -> ()` |
| `IvNq` | func | 2541 | `(i32) -> (i32)` |
| `JYQG` | func | 3102 | `() -> (i32 i32)` |
| `AAMx` | func | 1477 | `() -> (i32)` |
| `z6GR` | func | 3091 | `(i32) -> (i32 i32)` |
| `Wqnb` | func | 2364 | `(i32 i32 i32 i32) -> ()` |
| `uK5W` | func | 2531 | `(i32) -> (i32)` |
| `Nqcg` | func | 2892 | `(i32) -> (i32)` |
| `miRH` | func | 1554 | `(i32 i32) -> (i32)` |
| `TwJ6` | func | 2116 | `(i32 i32) -> (i32)` |
| `BRzD` | func | 2834 | `(i32) -> (i32)` |
| `MNGS` | func | 1295 | `(i32 i32 i32) -> (i32)` |
| `Uf2F` | global | 2 | `` |
| `bDHM` | func | 3073 | `(i32 i32) -> (i32 i32)` |
| `zATY` | func | 2091 | `(i32 i32) -> ()` |
| `HZKu` | func | 942 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 759 · max 759
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2708632, `i32` = i32.const 2709228

## Functions

- 2,979 bodies · 4,121,034 code bytes · avg 1.4 KB
- instruction scan: 2,979 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 156 |
| <= 64 bytes | 113 |
| <= 128 bytes | 261 |
| <= 256 bytes | 387 |
| <= 512 bytes | 686 |
| <= 1024 bytes | 597 |
| <= 2048 bytes | 434 |
| <= 4096 bytes | 184 |
| <= 8192 bytes | 94 |
| <= 16384 bytes | 32 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 218 | 195,091 | 88,356 | local.get×25977, i32.const×9822, i32.load×5552, local.set×4795, local.tee×4567 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 149 | 107,711 | 52,244 | local.get×14617, i32.const×6206, i32.add×3028, local.set×2958, i32.load×2876 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,466 | 21,356 | local.get×6228, i32.const×2821, local.set×1224, i32.add×1130, i32.load×1006 |
| 3 | `(i32 i32) -> ()` | 105 | 36,615 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 58 | 29,792 | 14,312 | local.get×4209, i32.const×1738, i32.load×1042, local.set×931, i32.add×820 |
| 5 | `(i32 i32) -> ()` | 90 | 26,046 | 12,563 | local.get×3702, i32.const×1379, local.set×779, i32.load×721, local.tee×698 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 9 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 11 | `(i32 i32 i32) -> (i32)` | 76 | 23,045 | 10,821 | local.get×2888, i32.const×1247, i32.load×812, local.set×501, end×465 |
| 12 | `(i32 i32 i32) -> (i32)` | 77 | 18,924 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 16 | `(i32 i32) -> ()` | 96 | 31,835 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 18 | `(i32) -> ()` | 78 | 20,103 | 9,357 | local.get×2592, i32.const×1114, i32.add×570, local.tee×513, local.set×503 |
| 24 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 35 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 71 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,605 | 13,066 | local.get×3810, i32.const×1687, i32.load×857, local.set×788, i32.add×672 |
| 204 | `(i32 i32) -> ()` | 10 | 30,134 | 14,535 | local.get×5127, i32.load×1394, i32.const×1130, end×911, i32.add×829 |
| 223 | `(i32) -> ()` | 19 | 23,308 | 10,931 | local.get×2739, i32.load×1499, i32.const×1189, local.tee×1013, end×857 |
| 739 | `(i32 i32) -> ()` | 139 | 42,975 | 20,266 | local.get×5275, i32.const×2347, local.tee×1198, i32.add×1066, local.set×1006 |
| 740 | `(i32 i32 i32 i32) -> ()` | 54 | 21,809 | 10,215 | local.get×2971, i32.const×1257, i32.load×778, i32.add×634, br_if×536 |
| 1618 | `(i32 i32) -> (i32)` | 182 | 55,130 | 19,838 | local.get×6600, i32.const×2596, i64.store×1935, i64.const×1087, i64.load×1068 |
| 2027 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2651 | `(i32 i32) -> ()` | 398 | 142,193 | 64,164 | local.get×18413, i32.const×8006, local.set×3828, i32.load×3150, end×2805 |
| 2930 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2948 | `(i32 i32) -> ()` | 143 | 33,660 | 15,072 | local.get×4234, i32.const×1988, local.set×803, local.tee×732, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZROUG
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 551,420 |
| `i32.const` | 230,026 |
| `local.tee` | 102,511 |
| `i32.load` | 96,687 |
| `local.set` | 95,940 |
| `i32.add` | 88,975 |
| `end` | 80,930 |
| `br_if` | 65,770 |
| `i32.store` | 47,713 |
| `block` | 37,962 |
| `i64.const` | 33,323 |
| `i64.store` | 32,548 |
| `if` | 30,995 |
| `call` | 30,188 |
| `i32.sub` | 25,173 |
| `i64.load` | 24,235 |
| `br` | 23,555 |
| `i32.eqz` | 20,043 |
| `select` | 17,496 |
| `i32.shl` | 16,748 |
| `i32.and` | 16,570 |
| `i32.ne` | 16,182 |
| `i32.load8_u` | 15,293 |
| `i32.eq` | 14,142 |
| `i32.store8` | 12,809 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 2,979/2,979 (degraded: 0)
