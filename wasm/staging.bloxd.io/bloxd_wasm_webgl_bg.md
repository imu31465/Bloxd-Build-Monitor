# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `usu52f.2792ba6c` · analyzed 2026-12-10T21:20:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.c549e6cc01250ac8b8d2.wasm
> 6,362,095 bytes (6.1 MB) · sha256 `56bdf0f76c4e67a0…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `201998f481c63337.11540` → `3a6a96667e723bbf.11540` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,171 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,388,768 (4.2 MB) |
| Total local variables | 33,914 |
| Instructions (scanable bodies) | 2,055,515 |
| Data segments / bytes | 5,871 / 1,908,573 |
| Element segments / entries | 1 / 793 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3a6a96667e723bbf.11540` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,626 | 189 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,234 | 3171 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,593 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,394,604 | 3171 |
| 11 | data | 1,955,915 | 5871 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `kLqA.nvUx` | memory | `[128..14648]` |
| 0 | `kLqA.uMLd` | func | `(i32) -> (f64)` |
| 1 | `kLqA.PrDY` | func | `(i32) -> (i32)` |
| 2 | `kLqA.O5oM` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `kLqA.F0DB` | func | `(i32) -> (i32)` |
| 4 | `kLqA.Kx4H` | func | `(i32) -> ()` |
| 5 | `kLqA.AuCq` | func | `(i32 i32) -> ()` |
| 6 | `kLqA.losQ` | func | `(i32 i32) -> ()` |
| 7 | `kLqA.yxy3` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `kLqA.efpX` | func | `(i32 i32) -> (i32)` |
| 9 | `kLqA.iE0J` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `kLqA.xXbb` | func | `(i32 i32) -> (i32)` |
| 11 | `kLqA.Lyyg` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `kLqA.rYam` | func | `(i32) -> (i32)` |
| 13 | `kLqA.Qfp1` | func | `(i32 i32) -> (i32)` |
| 14 | `kLqA.WGeB` | func | `(i32 i32) -> (i32)` |
| 15 | `kLqA.xpF7` | func | `(i32 i32) -> ()` |
| 16 | `kLqA.nRTG` | func | `(i32) -> (i32)` |
| 17 | `kLqA.qNzL` | func | `(i32) -> (i32)` |
| 18 | `kLqA.tmdm` | func | `(i32) -> (i32)` |
| 19 | `kLqA.QQRx` | func | `(i32) -> ()` |
| 20 | `kLqA.pVKT` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `kLqA.H3MW` | func | `(i32) -> ()` |
| 22 | `kLqA.b7tj` | func | `(i32 i32) -> ()` |
| 23 | `kLqA.KK3C` | func | `(i32 i32) -> ()` |
| 24 | `kLqA.mFZB` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `kLqA.qeGI` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `kLqA.fWXF` | func | `(i32 i32) -> (i32)` |
| 27 | `kLqA.irWw` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `kLqA.ATpP` | func | `(i32) -> (i32)` |
| 29 | `kLqA.LWS6` | func | `(i32 i32) -> ()` |
| 30 | `kLqA.l83w` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `kLqA.Alk0` | func | `(i32) -> (i32)` |
| 32 | `kLqA.GVX9` | func | `(i32) -> (i32)` |
| 33 | `kLqA.xqNc` | func | `(i32) -> (i32)` |
| 34 | `kLqA.ORju` | func | `(i32 i32) -> (i32)` |
| 35 | `kLqA.ynof` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `kLqA.SCC9` | func | `(i32) -> (i32)` |
| 37 | `kLqA.hdlB` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `kLqA.xfrZ` | func | `(i32) -> (i32)` |
| 39 | `kLqA.iLyy` | func | `(i32 i32) -> ()` |
| 40 | `kLqA.cOsy` | func | `(i32 i32) -> (i32)` |
| 41 | `kLqA.ctBx` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `kLqA.QTFx` | func | `(i32) -> (i32)` |
| 43 | `kLqA.jhEi` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `kLqA.mQs5` | func | `() -> (f64)` |
| 45 | `kLqA.vBCW` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `kLqA.F9qb` | func | `() -> (i32)` |
| 47 | `kLqA.LJ3g` | func | `(i32) -> ()` |
| 48 | `kLqA.nhgc` | func | `(i32 i32 i32) -> ()` |
| 49 | `kLqA.pInc` | func | `(i32 i32 i32 i32) -> ()` |
| 50 | `kLqA.GOMJ` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `kLqA.K4rF` | func | `(i32 i32) -> ()` |
| 52 | `kLqA.TAgc` | func | `(i32 i32) -> ()` |
| 53 | `kLqA.Xxsg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `kLqA.Ndrm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `kLqA.dhRY` | func | `(i32 f32 f32) -> ()` |
| 56 | `kLqA.GeUr` | func | `(i32 f32 f32) -> ()` |
| 57 | `kLqA.qh0i` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `kLqA.xeHC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `kLqA.oSVr` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `kLqA.eBD4` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `kLqA.k4y9` | func | `(i32 i32 i32) -> ()` |
| 62 | `kLqA.Bnvl` | func | `(i32 i32 i32) -> ()` |
| 63 | `kLqA.YMJG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `kLqA.A3sp` | func | `(i32 i32 i32) -> ()` |
| 65 | `kLqA.fUlq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `kLqA.OiZt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `kLqA.S0Nx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `kLqA.dRP6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `kLqA.dPS2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `kLqA.F5ji` | func | `(i32) -> (i32)` |
| 71 | `kLqA.AzCq` | func | `(i32) -> ()` |
| 72 | `kLqA.r1s8` | func | `(i32) -> ()` |
| 73 | `kLqA.vYtH` | func | `(i32) -> ()` |
| 74 | `kLqA.EnrF` | func | `(i32) -> (i32)` |
| 75 | `kLqA.dCHt` | func | `(i32 i32) -> (i32)` |
| 76 | `kLqA.XCY5` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `kLqA.j259` | func | `(i32 i32 i32) -> ()` |
| 78 | `kLqA.kzjc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `kLqA.QVI5` | func | `() -> (f64)` |
| 80 | `kLqA.yV73` | func | `() -> (f64)` |
| 81 | `kLqA.I7VX` | func | `(i32 i32) -> ()` |
| 82 | `kLqA.IpaT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `kLqA.L7pe` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `kLqA.qjre` | func | `(i32 i32 i32) -> ()` |
| 85 | `kLqA.ffbm` | func | `(i32 i32 i32) -> ()` |
| 86 | `kLqA.EgZ7` | func | `(i32 i32) -> ()` |
| 87 | `kLqA.FG1d` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `kLqA.c24s` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `kLqA.T2uc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `kLqA.JFk4` | func | `(i32 i32) -> ()` |
| 91 | `kLqA.hbSF` | func | `(i32 i32) -> ()` |
| 92 | `kLqA.QLuO` | func | `(i32) -> (i32)` |
| 93 | `kLqA.D00y` | func | `(i32 i32 i32) -> ()` |
| 94 | `kLqA.Rk7d` | func | `(i32 i32 i32) -> ()` |
| 95 | `kLqA.FXsP` | func | `(i32) -> (i32)` |
| 96 | `kLqA.m7HD` | func | `(i32) -> (i32)` |
| 97 | `kLqA.bEMS` | func | `(i32 i32) -> ()` |
| 98 | `kLqA.gfjR` | func | `(i32 i32) -> ()` |
| 99 | `kLqA.IWy1` | func | `(i32 i32) -> ()` |
| 100 | `kLqA.BQh1` | func | `(i32 i32) -> ()` |
| 101 | `kLqA.PUac` | func | `(i32 i32 i32) -> ()` |
| 102 | `kLqA.BJBL` | func | `(i32 i32 i32) -> ()` |
| 103 | `kLqA.Q9TJ` | func | `(i32 i32 f32) -> ()` |
| 104 | `kLqA.vuEx` | func | `(i32 i32 f32) -> ()` |
| 105 | `kLqA.hX0j` | func | `(i32 i32 i32) -> ()` |
| 106 | `kLqA.MvKw` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `kLqA.JLmJ` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `kLqA.lZe6` | func | `(i32 i32) -> ()` |
| 109 | `kLqA.iRkW` | func | `(i32 i32) -> ()` |
| 110 | `kLqA.deDu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `kLqA.xt2C` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `kLqA.SDay` | func | `(i32 i32 i32) -> ()` |
| 113 | `kLqA.zGTH` | func | `(i32 i32 i32) -> ()` |
| 114 | `kLqA.O6dG` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `kLqA.RW6V` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `kLqA.O4my` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `kLqA.Qpo7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `kLqA.vvGB` | func | `(i32 i32) -> ()` |
| 119 | `kLqA.o4fO` | func | `(i32 i32) -> ()` |
| 120 | `kLqA.vPWz` | func | `(i32 i32) -> (i32)` |
| 121 | `kLqA.kzz3` | func | `(i32 i32) -> (i32)` |
| 122 | `kLqA.qdgb` | func | `(i32) -> (i32)` |
| 123 | `kLqA.Xf3E` | func | `(i32) -> (i32)` |
| 124 | `kLqA.NZ9e` | func | `(i32 i32) -> ()` |
| 125 | `kLqA.OlHj` | func | `(i32 i32) -> ()` |
| 126 | `kLqA.zHsg` | func | `(i32) -> (i32)` |
| 127 | `kLqA.TeAW` | func | `(i32) -> (i32)` |
| 128 | `kLqA.Nevr` | func | `(i32) -> (i32)` |
| 129 | `kLqA.AtZh` | func | `(i32 i32) -> ()` |
| 130 | `kLqA.RnAS` | func | `(i32 i32) -> ()` |
| 131 | `kLqA.tIXo` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `kLqA.Vxmt` | func | `(i32 i32 i32) -> ()` |
| 133 | `kLqA.by5y` | func | `(i32 i32 i32) -> ()` |
| 134 | `kLqA.uJ4z` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `kLqA.tW0n` | func | `(i32 i32) -> ()` |
| 136 | `kLqA.g52A` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `kLqA.EExC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `kLqA.KhBU` | func | `(i32) -> ()` |
| 139 | `kLqA.vqmW` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `kLqA.FBYQ` | func | `(i32 i32 i32) -> ()` |
| 141 | `kLqA.iFNI` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `kLqA.lBHc` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `kLqA.M145` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `kLqA.Ve18` | func | `(i32 i32) -> ()` |
| 145 | `kLqA.NSQo` | func | `(i32) -> (i32)` |
| 146 | `kLqA.jNkw` | func | `(i32 i32) -> ()` |
| 147 | `kLqA.qGuq` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `kLqA.slmM` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `kLqA.OYQP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `kLqA.suyV` | func | `(i32 i32) -> ()` |
| 151 | `kLqA.tWf2` | func | `(i32 i32) -> ()` |
| 152 | `kLqA.bdGy` | func | `(i32 i32) -> ()` |
| 153 | `kLqA.vZv5` | func | `(i32 i32) -> ()` |
| 154 | `kLqA.k8bY` | func | `(i32) -> (i32)` |
| 155 | `kLqA.stzx` | func | `(i32) -> (i32)` |
| 156 | `kLqA.dbrs` | func | `(i32) -> (i32)` |
| 157 | `kLqA.U03X` | func | `(i32) -> (i32)` |
| 158 | `kLqA.wmlS` | func | `(i32) -> (i32)` |
| 159 | `kLqA.wzop` | func | `(i32) -> (i32)` |
| 160 | `kLqA.iLNR` | func | `() -> (i32)` |
| 161 | `kLqA.gLfl` | func | `() -> (i32)` |
| 162 | `kLqA.ArCO` | func | `() -> (i32)` |
| 163 | `kLqA.yVpK` | func | `() -> (i32)` |
| 164 | `kLqA.nQ2W` | func | `(i32 i32) -> (i32)` |
| 165 | `kLqA.l3MV` | func | `(i32) -> ()` |
| 166 | `kLqA.L5Ck` | func | `(i32 i32) -> (i32)` |
| 167 | `kLqA.NOFJ` | func | `(i32) -> (i32)` |
| 168 | `kLqA.F7cF` | func | `(i32) -> (i32)` |
| 169 | `kLqA.FrDt` | func | `(i32 i32) -> ()` |
| 170 | `kLqA.S5FA` | func | `(i32) -> (i32)` |
| 171 | `kLqA.JK4T` | func | `(i32 i32) -> ()` |
| 172 | `kLqA.Ip7t` | func | `(i32) -> (i32)` |
| 173 | `kLqA.LV5H` | func | `(i32) -> (i32)` |
| 174 | `kLqA.CMav` | func | `(i32) -> ()` |
| 175 | `kLqA.wJQm` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `kLqA.S3XW` | func | `(i32) -> (i32)` |
| 177 | `kLqA.LAYB` | func | `(i32) -> (i32)` |
| 178 | `kLqA.kpLG` | func | `(i32 i32) -> (i32)` |
| 179 | `kLqA.Ws7M` | func | `(i32) -> ()` |
| 180 | `kLqA.FLyH` | func | `(i32) -> (i32)` |
| 181 | `kLqA.Vkjt` | func | `(i32 i32) -> (i32)` |
| 182 | `kLqA.f0LA` | func | `() -> (i32)` |
| 183 | `kLqA.AMrC` | func | `(i32 i32) -> (i32)` |
| 184 | `kLqA.rU4h` | func | `(i32 i32) -> ()` |
| 185 | `kLqA.rSOD` | func | `(i32 i32) -> ()` |
| 186 | `kLqA.hJv1` | func | `(i32 i32) -> ()` |
| 187 | `kLqA.PzaD` | func | `(i32 i32) -> ()` |
| 188 | `kLqA.Hukf` | func | `(i32 i32 i32) -> ()` |
| 189 | `kLqA.HRL0` | func | `(i32 i32 i32) -> ()` |
| 190 | `kLqA.Sjxm` | func | `(i32 i32) -> ()` |
| 191 | `kLqA.RXrK` | func | `(i32 i32) -> ()` |
| 192 | `kLqA.AnYI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `kLqA.NKGX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `kLqA.PzqH` | func | `(i32 i32) -> ()` |
| 195 | `kLqA.x1gX` | func | `(i32 i32) -> ()` |
| 196 | `kLqA.eJrN` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `kLqA.W7jZ` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `kLqA.GdQQ` | func | `(i32 f32) -> ()` |
| 199 | `kLqA.g8j8` | func | `(i32 f32) -> ()` |
| 200 | `kLqA.sRZW` | func | `(i32 i32) -> ()` |
| 201 | `kLqA.F3jv` | func | `(i32 i32) -> ()` |
| 202 | `kLqA.qhVA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `kLqA.XnAs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `kLqA.HG4q` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `kLqA.b6LO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `kLqA.gNvr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `kLqA.heDl` | func | `(i32) -> (i32)` |
| 208 | `kLqA.kYXI` | func | `(i32) -> (i32)` |
| 209 | `kLqA.JvSc` | func | `(i32 i32 i32) -> ()` |
| 210 | `kLqA.L4XK` | func | `(i32 i32 i32) -> ()` |
| 211 | `kLqA.LGaY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `kLqA.F4N0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `kLqA.NCqg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `kLqA.yevq` | func | `(i32) -> (i32)` |
| 215 | `kLqA.V0Qv` | func | `(i32) -> (i32)` |
| 216 | `kLqA.lYq4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `kLqA.McbY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `kLqA.ehMY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `kLqA.B0vs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `kLqA.Yni0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `kLqA.Znt1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `kLqA.HcbC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `kLqA.aINb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `kLqA.Cbvz` | func | `(i32 i32 i32) -> ()` |
| 225 | `kLqA.tqIJ` | func | `(i32 i32 i32) -> ()` |
| 226 | `kLqA.fR1R` | func | `(i32 i32) -> ()` |
| 227 | `kLqA.kQUd` | func | `(i32 i32) -> ()` |
| 228 | `kLqA.jLE5` | func | `(i32 i32) -> ()` |
| 229 | `kLqA.PSnM` | func | `(i32 i32) -> ()` |
| 230 | `kLqA.VMdM` | func | `(i32 i32) -> ()` |
| 231 | `kLqA.gdws` | func | `(i32 i32) -> ()` |
| 232 | `kLqA.pnaH` | func | `(i32 f32 f32) -> ()` |
| 233 | `kLqA.jXR6` | func | `(i32 f32 f32) -> ()` |
| 234 | `kLqA.Y83Z` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `kLqA.qm5O` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `kLqA.Hb0f` | func | `(i32 i32 i32) -> ()` |
| 237 | `kLqA.ROvD` | func | `(i32 i32) -> ()` |
| 238 | `kLqA.vk2Y` | func | `(i32 i32) -> ()` |
| 239 | `kLqA.rxWv` | func | `(i32 i32 i32) -> ()` |
| 240 | `kLqA.hodj` | func | `(i32 i32 i32) -> ()` |
| 241 | `kLqA.c5G6` | func | `(i32 i32 i32) -> ()` |
| 242 | `kLqA.sxtO` | func | `(i32 i32 i32) -> ()` |
| 243 | `kLqA.VWXL` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `kLqA.qfDq` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `kLqA.kVGV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `kLqA.x4Cn` | func | `(i32 i32 i32) -> ()` |
| 247 | `kLqA.Fonj` | func | `(i32 i32 i32) -> ()` |
| 248 | `kLqA.kTPb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `kLqA.UQxW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `kLqA.ROnm` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `kLqA.x1ZE` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `kLqA.jQaS` | func | `(i32) -> (i32)` |
| 253 | `kLqA.DC6k` | func | `(i32) -> (i32)` |
| 254 | `kLqA.m0g0` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `kLqA.Cv71` | func | `(i32 i32) -> ()` |
| 256 | `kLqA.hIRN` | func | `(i32 i32) -> ()` |
| 257 | `kLqA.pclw` | func | `(i32 i32) -> (i32)` |
| 258 | `kLqA.Zvp1` | func | `(i32 i32) -> (i32)` |
| 259 | `kLqA.DRTy` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `kLqA.XlyM` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `kLqA.P8nI` | func | `(i32 i32) -> ()` |
| 262 | `kLqA.ZKoT` | func | `(i32 i32) -> ()` |
| 263 | `kLqA.QeR0` | func | `(i32) -> (i32)` |
| 264 | `kLqA.iyCT` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `kLqA.JDlt` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `kLqA.QaJ5` | func | `(i32) -> ()` |
| 267 | `kLqA.p1V2` | func | `(i32 i32) -> ()` |
| 268 | `kLqA.lE1L` | func | `(i32 i32) -> ()` |
| 269 | `kLqA.plUn` | func | `(i32 i32) -> ()` |
| 270 | `kLqA.phg2` | func | `(i32 i32) -> ()` |
| 271 | `kLqA.pY0S` | func | `(i32 i32) -> ()` |
| 272 | `kLqA.X2qR` | func | `(i32 i32) -> ()` |
| 273 | `kLqA.SBvA` | func | `(i32 i32) -> ()` |
| 274 | `kLqA.L3rR` | func | `(i32 i32) -> ()` |
| 275 | `kLqA.pjSk` | func | `(i32) -> (i32)` |
| 276 | `kLqA.EDSf` | func | `(i32) -> (i32)` |
| 277 | `kLqA.e6Z6` | func | `(i32) -> (i32)` |
| 278 | `kLqA.opoW` | func | `(i32) -> (i32)` |
| 279 | `kLqA.qJYY` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `kLqA.G1zp` | func | `(i32) -> ()` |
| 281 | `kLqA.vqw9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `kLqA.uQWB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `kLqA.RlCd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `kLqA.Cglm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `kLqA.mPbf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `kLqA.bp2u` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `kLqA.iAxQ` | func | `(i32) -> (i32)` |
| 288 | `kLqA.qKLw` | func | `(i32) -> (i32)` |
| 289 | `kLqA.t1rI` | func | `(i32 i32) -> ()` |
| 290 | `kLqA.UUbi` | func | `(i32) -> ()` |
| 291 | `kLqA.is1p` | func | `(i32 i32) -> ()` |
| 292 | `kLqA.RDlg` | func | `(i32) -> (i32)` |
| 293 | `kLqA.By5R` | func | `(i32 i32) -> (i32)` |
| 294 | `kLqA.jyG4` | func | `(i32 i32) -> (i32)` |
| 295 | `kLqA.O7vm` | func | `(i32 i32) -> (i32)` |
| 296 | `kLqA.lglo` | func | `(f64) -> (i32)` |
| 297 | `kLqA.pytm` | func | `(i32 i32) -> (i32)` |
| 298 | `kLqA.Xxoe` | func | `(i32 i32) -> (i32)` |
| 299 | `kLqA.LD2W` | func | `(i32 i32) -> (i32)` |
| 300 | `kLqA.iFF8` | func | `(i32 i32) -> (i32)` |
| 301 | `kLqA.Tf0y` | func | `(i32 i32) -> (i32)` |
| 302 | `kLqA.OfZs` | func | `(i32 i32) -> (i32)` |
| 303 | `kLqA.bMuH` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `qH3k` | func | 2595 | `(i32 i32 i32 i32) -> (i32)` |
| `NVTV` | func | 760 | `(i32 i32) -> (i32)` |
| `pHn6` | func | 2692 | `(i32) -> (i32)` |
| `lxoU` | func | 1788 | `(i32) -> ()` |
| `zEuy` | func | 1398 | `(i32 i32) -> (i32)` |
| `yaZp` | func | 814 | `(i32 i32 i32) -> (i32)` |
| `Dm2U` | func | 3277 | `(i32) -> (i32 i32)` |
| `B1ki` | func | 1968 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `JX5Q` | func | 3223 | `(i32 i32) -> (i32)` |
| `lhKU` | func | 3324 | `(i32 i32) -> ()` |
| `lhm1` | func | 3073 | `(i32) -> (i32)` |
| `MD25` | global | 1 | `` |
| `w2lU` | func | 2332 | `(i32 f64) -> (i32)` |
| `zSnS` | func | 2547 | `(i32 i32) -> (i32)` |
| `WpAO` | func | 2677 | `(i32) -> (i32)` |
| `f1pW` | func | 1961 | `() -> (i32)` |
| `Ebmy` | func | 1712 | `(i32 i32) -> ()` |
| `XTUC` | func | 1832 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `dP13` | func | 3278 | `(i32) -> (i32 i32)` |
| `C8qr` | func | 2038 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Jnrz` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `xzJn` | func | 3323 | `(i32 i32 i32) -> ()` |
| `bmbO` | func | 1558 | `(i32) -> (i32)` |
| `fNcX` | func | 3290 | `() -> (i32 i32)` |
| `Ewd4` | func | 3266 | `(i32 i32) -> (i32 i32)` |
| `Iesj` | func | 1376 | `(i32) -> (i32)` |
| `B07Q` | func | 3016 | `(i32) -> (i32)` |
| `Dmxv` | func | 1357 | `(i32 i32 i32) -> (i32)` |
| `q07P` | func | 3256 | `(i32 i32 i32) -> (i32 i32)` |
| `JH68` | func | 3255 | `(i32 i32 i32) -> (i32 i32)` |
| `UwqB` | func | 2713 | `(i32) -> (i32)` |
| `TIWc` | func | 2699 | `(i32) -> (i32)` |
| `LWfA` | func | 3051 | `(i32) -> ()` |
| `Xyp6` | func | 1189 | `(i32 i32) -> (i32)` |
| `mASg` | func | 2707 | `(i32) -> ()` |
| `XNRd` | func | 3028 | `(i32) -> (i32)` |
| `K3yU` | func | 456 | `(i32 f64 i32) -> (i32)` |
| `WKRv` | func | 2819 | `(i32 i32) -> ()` |
| `G1dr` | func | 1335 | `(i32 i32) -> (i32)` |
| `RjYF` | func | 2697 | `(i32) -> (i32)` |
| `Y05f` | func | 2520 | `(i32 i32 i32 i32) -> ()` |
| `EgbP` | func | 1554 | `() -> (i32)` |
| `CQo4` | func | 3438 | `(i32) -> (i32)` |
| `W9Dg` | func | 2118 | `(i32 i32 i32 i32) -> ()` |
| `BPch` | func | 2545 | `(i32 i32) -> (i32)` |
| `hUKq` | func | 1419 | `(i32) -> ()` |
| `NFSu` | func | 2696 | `(i32) -> (i32)` |
| `G7WR` | func | 2694 | `(i32) -> (i32)` |
| `iy7j` | func | 1495 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `HVkw` | func | 2646 | `(i32) -> (i32)` |
| `ZNmT` | func | 2691 | `(i32) -> (i32)` |
| `U2ZY` | func | 1516 | `(i32 i32) -> (i32)` |
| `KVw4` | func | 1603 | `(i32 i32 i32 i32) -> (i32)` |
| `vIWX` | func | 3008 | `(i32) -> (i32)` |
| `n050` | func | 2624 | `(i32) -> (i32)` |
| `LR6q` | func | 1881 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aB3N` | func | 3279 | `(i32) -> (i32 i32)` |
| `vmY2` | func | 1384 | `(i32) -> (i32)` |
| `cr3s` | func | 3265 | `(i32 i32) -> (i32 i32)` |
| `Oobx` | func | 3267 | `(i32 i32) -> (i32 i32)` |
| `A6nE` | func | 1436 | `(i32 i32 i32) -> (i32)` |
| `uNW6` | func | 1875 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FQsT` | func | 948 | `(i32 i32) -> (i32)` |
| `MBNA` | func | 1308 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `kglI` | func | 906 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Pxep` | func | 2779 | `(i32) -> ()` |
| `Tn8n` | func | 1647 | `(i32 i32 i32) -> (i32)` |
| `sM8M` | func | 2710 | `(i32) -> (i32)` |
| `HuvL` | func | 3264 | `(i32 i32) -> (i32 i32)` |
| `y6XK` | func | 1303 | `(i32 i32 i32 i32) -> (i32)` |
| `EGXS` | func | 2698 | `(i32) -> (i32)` |
| `KOz2` | func | 3236 | `(i32 i32) -> ()` |
| `ENA6` | func | 1635 | `(i32 i32) -> (i32)` |
| `gXqA` | func | 2250 | `(i32 i32) -> (i32)` |
| `VA4v` | func | 2798 | `(i32) -> ()` |
| `xwLW` | func | 2158 | `(i32 i32) -> ()` |
| `niHW` | func | 2690 | `(i32) -> (f64)` |
| `Znsj` | func | 2098 | `(i32) -> (i32)` |
| `CK5I` | func | 2820 | `() -> (i32)` |
| `FgQw` | func | 789 | `(i32 i32 i32 i32) -> (i32)` |
| `ZbE2` | func | 3379 | `(i32 i32 i32) -> ()` |
| `PXVz` | func | 712 | `(i32 i32) -> (i32)` |
| `xDWo` | func | 1598 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JEvk` | func | 1582 | `(i32 i32 i32 i32) -> ()` |
| `Ssj5` | func | 2780 | `() -> (i32)` |
| `KKzH` | func | 2901 | `(i32 i32) -> ()` |
| `FTR8` | func | 1895 | `(i32 i32) -> (i32)` |
| `Jlhy` | func | 1609 | `(i32 i32) -> (i32)` |
| `QdHA` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `yXAe` | func | 966 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `ZUeD` | func | 2730 | `(i32) -> (i32)` |
| `qXAq` | func | 3439 | `(i32) -> ()` |
| `fT7m` | func | 1638 | `(i32 f64) -> (f64)` |
| `Ljyn` | func | 3315 | `(i32 i32 i32 i32) -> ()` |
| `lxYY` | func | 2183 | `(i32 f64) -> (i32)` |
| `SrvB` | func | 3395 | `(i32) -> ()` |
| `ENXA` | func | 2712 | `(i32 i32) -> ()` |
| `YDWg` | func | 3229 | `(i32 i32 i32 i32) -> (i32)` |
| `vCaO` | func | 1668 | `(i32 i32 i32 i32) -> (i32)` |
| `fUiJ` | func | 1422 | `(i32 i32) -> (i32)` |
| `rtST` | func | 2492 | `(i32 i32) -> ()` |
| `x4hG` | func | 2546 | `(i32 i32) -> (i32)` |
| `fsyL` | func | 2539 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `JN0P` | func | 3464 | `() -> (i32)` |
| `CpYR` | func | 2307 | `(i32) -> (i32)` |
| `ENil` | func | 2400 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LeIG` | func | 947 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `TL1c` | func | 3292 | `() -> (i32 i32)` |
| `xG9X` | func | 1550 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `UWPz` | func | 2765 | `(i32 i32) -> ()` |
| `XmMa` | func | 748 | `(f64) -> (f64)` |
| `tPgQ` | func | 3276 | `(i32) -> (i32 i32)` |
| `Fqmg` | func | 1700 | `(i32 i32) -> (i32)` |
| `YhJ7` | func | 2117 | `(i32) -> (i32)` |
| `Ep6L` | func | 1716 | `(i32 f64 f64 f64) -> (i32)` |
| `E58p` | func | 1488 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KWQL` | func | 1952 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `k1NR` | func | 1254 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aNYW` | func | 2676 | `(i32 i32) -> ()` |
| `DULC` | func | 1302 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `FqhV` | func | 1489 | `(i32 f64 f64) -> (i32)` |
| `z2jW` | func | 2695 | `(i32) -> (i32)` |
| `La2u` | func | 2375 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `PqmG` | func | 3262 | `(i32 i32) -> (i32 i32)` |
| `Ui8r` | global | 2 | `` |
| `bXF4` | func | 3387 | `() -> ()` |
| `WwmS` | func | 2548 | `(i32 i32) -> (i32)` |
| `qb1T` | func | 2345 | `(i32 i32) -> (i32)` |
| `mYAI` | func | 605 | `(i32 i32 i32) -> (i32)` |
| `v8lB` | func | 3278 | `(i32) -> (i32 i32)` |
| `kk9P` | func | 3433 | `() -> (f64)` |
| `IWU6` | func | 3291 | `() -> (i32 i32)` |
| `qPWK` | func | 2711 | `(i32) -> (i32)` |
| `HNoY` | func | 669 | `(i32 i32) -> (i32)` |
| `fuYa` | func | 2723 | `(i32 i32) -> (i32)` |
| `JtUo` | func | 2732 | `(i32) -> (i32)` |
| `T6YW` | func | 3040 | `(i32) -> (i32)` |
| `sGPI` | func | 636 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dXpI` | func | 3386 | `(i32) -> ()` |
| `hphM` | func | 3261 | `(i32 i32) -> (i32 i32)` |
| `DeBO` | func | 2706 | `(i32 i32) -> ()` |
| `OtyT` | func | 1358 | `(i32 i32 i32) -> ()` |
| `KeY4` | func | 2721 | `(i32) -> (i32)` |
| `JWqy` | func | 2890 | `(i32 i32) -> ()` |
| `vX0V` | func | 1986 | `(i32 i32 i32 i32) -> (i32)` |
| `W7FY` | func | 749 | `(i32) -> (i32)` |
| `MLSm` | func | 1636 | `(i32 i32) -> (i32)` |
| `XIqF` | func | 724 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XLv2` | func | 3351 | `() -> (i32)` |
| `xihA` | func | 2011 | `(i32 i32 f64 f64 f64) -> ()` |
| `MYpc` | func | 2461 | `(i32 f64) -> (i32)` |
| `raHt` | func | 2722 | `(i32 i32) -> (i32)` |
| `iL1C` | func | 1623 | `(i32 i32) -> (i32)` |
| `vvwn` | func | 2583 | `(i32 i32) -> (i32)` |
| `GLes` | func | 3275 | `(i32) -> (i32 i32)` |
| `xj9I` | func | 2693 | `(i32) -> (i32)` |
| `obPW` | func | 3263 | `(i32 i32) -> (i32 i32)` |
| `gO68` | func | 2200 | `(i32 f64 f64 f64) -> (i32)` |
| `QyU3` | func | 2731 | `(i32) -> (i32)` |
| `vADL` | func | 2019 | `(i32 i32) -> ()` |
| `jQQg` | func | 2047 | `(i32) -> ()` |
| `r6VS` | func | 1190 | `(i32 i32) -> ()` |
| `Cwqx` | func | 978 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `J1uR` | func | 3463 | `() -> (i32)` |
| `tuCu` | func | 2030 | `(i32 i32) -> (i32)` |
| `VCOQ` | func | 2222 | `(i32 i32) -> ()` |
| `VuYy` | func | 2460 | `(i32 i32) -> ()` |
| `X2lo` | func | 3202 | `() -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 794 · max 794
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3146408, `i32` = i32.const 3147060

## Functions

- 3,171 bodies · 4,388,768 code bytes · avg 1.4 KB
- instruction scan: 3,171 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 116 |
| <= 128 bytes | 266 |
| <= 256 bytes | 411 |
| <= 512 bytes | 752 |
| <= 1024 bytes | 640 |
| <= 2048 bytes | 449 |
| <= 4096 bytes | 199 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,990 | 89,884 | local.get×26492, i32.const×9934, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,165 | 52,823 | local.get×14834, i32.const×6252, i32.add×3111, local.set×2983, i32.load×2956 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 61,369 | 27,826 | local.get×8125, i32.const×3497, local.set×1503, i32.add×1354, i32.load×1308 |
| 3 | `(i32 i32) -> ()` | 69 | 36,715 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,766 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 20,260 | 9,650 | local.get×2405, i32.load×1249, local.tee×1015, i32.const×940, end×682 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,353 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 66 | 19,724 | 8,963 | local.get×2520, i32.const×1173, i32.load×526, i32.add×415, local.tee×414 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,943 | 9,287 | local.get×2897, i32.const×1022, local.set×609, i32.load×455, i32.add×409 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,887 | 8,916 | local.get×2499, i32.const×1120, local.set×435, local.tee×385, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 31,854 | 14,868 | local.get×4485, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 22 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 153 | 35,371 | 16,390 | local.get×4648, i32.const×1817, local.set×893, i32.load×865, br_if×846 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 54 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 217 | `(i32 i32) -> ()` | 10 | 35,103 | 16,951 | local.get×6006, i32.load×1653, i32.const×1267, end×1073, i32.add×961 |
| 241 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 777 | `(i32 i32 i32 i32) -> ()` | 73 | 31,254 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1726 | `(i32 i32) -> (i32)` | 179 | 55,604 | 20,166 | local.get×6716, i32.const×2616, i64.store×1979, i64.load×1101, i64.const×1093 |
| 2176 | `(i32 i32) -> ()` | 111 | 40,001 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2833 | `(i32 i32) -> ()` | 404 | 143,799 | 64,602 | local.get×18534, i32.const×8072, local.set×3851, i32.load×3149, end×2806 |
| 3118 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3138 | `(i32 i32) -> ()` | 146 | 34,292 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020289f0052-underwatermesh-020381f0042-underwatermesh-020389f0042-underwatermesh-020489f0053-underwatermesh-020581
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatSomeD2D2ArrayCubeD3..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 586,428 |
| `i32.const` | 245,603 |
| `local.tee` | 106,445 |
| `local.set` | 103,350 |
| `i32.load` | 101,773 |
| `i32.add` | 94,110 |
| `end` | 86,616 |
| `br_if` | 70,680 |
| `i32.store` | 50,452 |
| `block` | 40,719 |
| `i64.store` | 35,729 |
| `i64.const` | 34,926 |
| `if` | 33,208 |
| `call` | 32,578 |
| `i64.load` | 26,664 |
| `i32.sub` | 26,131 |
| `br` | 25,435 |
| `i32.eqz` | 21,687 |
| `i32.and` | 18,165 |
| `select` | 17,840 |
| `i32.load8_u` | 17,610 |
| `i32.shl` | 17,540 |
| `i32.ne` | 17,436 |
| `i32.eq` | 15,587 |
| `i32.store8` | 14,002 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,171/3,171 (degraded: 0)
