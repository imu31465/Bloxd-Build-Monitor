# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `8wx45.6e265ffb` · analyzed 2026-12-10T00:50:08+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.1b1b35a6be82fbd1107a.wasm
> 6,362,095 bytes (6.1 MB) · sha256 `909d93795a5f6b14…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,213,972 → 6,362,095 bytes (+148,123)
- defined functions 3,134 → 3,171
- code bytes 4,365,769 → 4,388,768
- data bytes 1,787,348 → 1,908,573
- name-section module id `69da214e600528a7.11474` → `73b1b92db6e1fbc2.11540`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusSte`; `mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-0`; `the flipped image's scratch cannot be readthe texture cannot`
- removed embedded strings: `R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusSte`; `mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-0`; `the texture cannot be drawn intoflipWebGL2 cannot premultipl`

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
| name-section module id | `73b1b92db6e1fbc2.11540` |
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
| 0 | `YDc5.TdNb` | memory | `[128..14648]` |
| 0 | `YDc5.tfyJ` | func | `(i32) -> (f64)` |
| 1 | `YDc5.NNnL` | func | `(i32) -> (i32)` |
| 2 | `YDc5.Jlbw` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `YDc5.boqP` | func | `(i32) -> (i32)` |
| 4 | `YDc5.iVDl` | func | `(i32) -> ()` |
| 5 | `YDc5.IoWQ` | func | `(i32 i32) -> ()` |
| 6 | `YDc5.thie` | func | `(i32 i32) -> ()` |
| 7 | `YDc5.EDs9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `YDc5.BiOV` | func | `(i32 i32) -> (i32)` |
| 9 | `YDc5.FwU2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `YDc5.hGba` | func | `(i32 i32) -> (i32)` |
| 11 | `YDc5.bO7k` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `YDc5.sxCN` | func | `(i32) -> (i32)` |
| 13 | `YDc5.axTA` | func | `(i32 i32) -> (i32)` |
| 14 | `YDc5.BbYe` | func | `(i32 i32) -> (i32)` |
| 15 | `YDc5.vLFz` | func | `(i32 i32) -> ()` |
| 16 | `YDc5.v3mo` | func | `(i32) -> (i32)` |
| 17 | `YDc5.e0hN` | func | `(i32) -> (i32)` |
| 18 | `YDc5.oFrS` | func | `(i32) -> (i32)` |
| 19 | `YDc5.u2Zq` | func | `(i32) -> ()` |
| 20 | `YDc5.J4bB` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `YDc5.EdQO` | func | `(i32) -> ()` |
| 22 | `YDc5.YQ5F` | func | `(i32 i32) -> ()` |
| 23 | `YDc5.TPxO` | func | `(i32 i32) -> ()` |
| 24 | `YDc5.cl2S` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `YDc5.kSCr` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `YDc5.fjlj` | func | `(i32 i32) -> (i32)` |
| 27 | `YDc5.sbQ8` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `YDc5.LyvQ` | func | `(i32) -> (i32)` |
| 29 | `YDc5.NnoU` | func | `(i32 i32) -> ()` |
| 30 | `YDc5.h5eX` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `YDc5.btk4` | func | `(i32) -> (i32)` |
| 32 | `YDc5.NHLl` | func | `(i32) -> (i32)` |
| 33 | `YDc5.oap2` | func | `(i32) -> (i32)` |
| 34 | `YDc5.TQKJ` | func | `(i32 i32) -> (i32)` |
| 35 | `YDc5.N30n` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `YDc5.sFIt` | func | `(i32) -> (i32)` |
| 37 | `YDc5.pLpi` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `YDc5.FkWk` | func | `(i32) -> (i32)` |
| 39 | `YDc5.BG6c` | func | `(i32 i32) -> ()` |
| 40 | `YDc5.orqt` | func | `(i32 i32) -> (i32)` |
| 41 | `YDc5.FAYy` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `YDc5.fZ9n` | func | `(i32) -> (i32)` |
| 43 | `YDc5.h2Lh` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `YDc5.Zvjn` | func | `() -> (f64)` |
| 45 | `YDc5.VD0z` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `YDc5.XOM1` | func | `() -> (i32)` |
| 47 | `YDc5.y9XX` | func | `(i32) -> ()` |
| 48 | `YDc5.Pk7m` | func | `(i32 i32 i32) -> ()` |
| 49 | `YDc5.wNUQ` | func | `(i32 i32 i32 i32) -> ()` |
| 50 | `YDc5.X6E3` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `YDc5.xYg0` | func | `(i32 i32) -> ()` |
| 52 | `YDc5.NWgo` | func | `(i32 i32) -> ()` |
| 53 | `YDc5.JeZn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `YDc5.Jyf0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `YDc5.zRHh` | func | `(i32 f32 f32) -> ()` |
| 56 | `YDc5.mHXu` | func | `(i32 f32 f32) -> ()` |
| 57 | `YDc5.n17O` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `YDc5.wwX8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `YDc5.TSgx` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `YDc5.TRI2` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `YDc5.nT0n` | func | `(i32 i32 i32) -> ()` |
| 62 | `YDc5.Bx2a` | func | `(i32 i32 i32) -> ()` |
| 63 | `YDc5.Yp5z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `YDc5.R1xS` | func | `(i32 i32 i32) -> ()` |
| 65 | `YDc5.yLty` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `YDc5.jcgk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `YDc5.oBOV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `YDc5.FKt4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `YDc5.iLbE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `YDc5.AjKL` | func | `(i32) -> (i32)` |
| 71 | `YDc5.QuY3` | func | `(i32) -> ()` |
| 72 | `YDc5.Ogtt` | func | `(i32) -> ()` |
| 73 | `YDc5.XTx8` | func | `(i32) -> ()` |
| 74 | `YDc5.XGeU` | func | `(i32) -> (i32)` |
| 75 | `YDc5.XP7E` | func | `(i32 i32) -> (i32)` |
| 76 | `YDc5.dAAz` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `YDc5.xuf7` | func | `(i32 i32 i32) -> ()` |
| 78 | `YDc5.jDDl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `YDc5.kNYU` | func | `() -> (f64)` |
| 80 | `YDc5.ABxj` | func | `() -> (f64)` |
| 81 | `YDc5.ZdG4` | func | `(i32 i32) -> ()` |
| 82 | `YDc5.MADF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `YDc5.JlhQ` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `YDc5.EiAj` | func | `(i32 i32 i32) -> ()` |
| 85 | `YDc5.I4IT` | func | `(i32 i32 i32) -> ()` |
| 86 | `YDc5.PwI5` | func | `(i32 i32) -> ()` |
| 87 | `YDc5.bui3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `YDc5.cmfH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `YDc5.XZ9M` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `YDc5.y0dF` | func | `(i32 i32) -> ()` |
| 91 | `YDc5.KOBQ` | func | `(i32 i32) -> ()` |
| 92 | `YDc5.SzQc` | func | `(i32) -> (i32)` |
| 93 | `YDc5.hyML` | func | `(i32 i32 i32) -> ()` |
| 94 | `YDc5.EmsA` | func | `(i32 i32 i32) -> ()` |
| 95 | `YDc5.RUsl` | func | `(i32) -> (i32)` |
| 96 | `YDc5.MB5D` | func | `(i32) -> (i32)` |
| 97 | `YDc5.FMiS` | func | `(i32 i32) -> ()` |
| 98 | `YDc5.byX1` | func | `(i32 i32) -> ()` |
| 99 | `YDc5.A4K7` | func | `(i32 i32) -> ()` |
| 100 | `YDc5.fSJE` | func | `(i32 i32) -> ()` |
| 101 | `YDc5.SCTa` | func | `(i32 i32 i32) -> ()` |
| 102 | `YDc5.DRye` | func | `(i32 i32 i32) -> ()` |
| 103 | `YDc5.AWOO` | func | `(i32 i32 f32) -> ()` |
| 104 | `YDc5.yGOd` | func | `(i32 i32 f32) -> ()` |
| 105 | `YDc5.ZjSk` | func | `(i32 i32 i32) -> ()` |
| 106 | `YDc5.FM6C` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `YDc5.VCS5` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `YDc5.cuai` | func | `(i32 i32) -> ()` |
| 109 | `YDc5.TeIZ` | func | `(i32 i32) -> ()` |
| 110 | `YDc5.yJJm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `YDc5.RgwY` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `YDc5.HbLZ` | func | `(i32 i32 i32) -> ()` |
| 113 | `YDc5.Nt0o` | func | `(i32 i32 i32) -> ()` |
| 114 | `YDc5.CRJj` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `YDc5.Xr4E` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `YDc5.hYyA` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `YDc5.wCZv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `YDc5.pWV2` | func | `(i32 i32) -> ()` |
| 119 | `YDc5.SN2e` | func | `(i32 i32) -> ()` |
| 120 | `YDc5.ejQm` | func | `(i32 i32) -> (i32)` |
| 121 | `YDc5.Dv4g` | func | `(i32 i32) -> (i32)` |
| 122 | `YDc5.dJ9J` | func | `(i32) -> (i32)` |
| 123 | `YDc5.orAD` | func | `(i32) -> (i32)` |
| 124 | `YDc5.Obek` | func | `(i32 i32) -> ()` |
| 125 | `YDc5.MxFX` | func | `(i32 i32) -> ()` |
| 126 | `YDc5.R77H` | func | `(i32) -> (i32)` |
| 127 | `YDc5.QLua` | func | `(i32) -> (i32)` |
| 128 | `YDc5.Nxg6` | func | `(i32) -> (i32)` |
| 129 | `YDc5.zMIB` | func | `(i32 i32) -> ()` |
| 130 | `YDc5.J7GT` | func | `(i32 i32) -> ()` |
| 131 | `YDc5.CY7n` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `YDc5.z4OT` | func | `(i32 i32 i32) -> ()` |
| 133 | `YDc5.btpb` | func | `(i32 i32 i32) -> ()` |
| 134 | `YDc5.RQ3w` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `YDc5.sucw` | func | `(i32 i32) -> ()` |
| 136 | `YDc5.DJO2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `YDc5.bhK7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `YDc5.Azra` | func | `(i32) -> ()` |
| 139 | `YDc5.QLsN` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `YDc5.VRGc` | func | `(i32 i32 i32) -> ()` |
| 141 | `YDc5.s18B` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `YDc5.dPEV` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `YDc5.FvBU` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `YDc5.TOk0` | func | `(i32 i32) -> ()` |
| 145 | `YDc5.FtZ2` | func | `(i32) -> (i32)` |
| 146 | `YDc5.ldlg` | func | `(i32 i32) -> ()` |
| 147 | `YDc5.fLJP` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `YDc5.YSYZ` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `YDc5.XKGP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `YDc5.dkB3` | func | `(i32 i32) -> ()` |
| 151 | `YDc5.Dr4q` | func | `(i32 i32) -> ()` |
| 152 | `YDc5.aS1t` | func | `(i32 i32) -> ()` |
| 153 | `YDc5.pa2r` | func | `(i32 i32) -> ()` |
| 154 | `YDc5.uA6H` | func | `(i32) -> (i32)` |
| 155 | `YDc5.fdDq` | func | `(i32) -> (i32)` |
| 156 | `YDc5.P5ES` | func | `(i32) -> (i32)` |
| 157 | `YDc5.vKqA` | func | `(i32) -> (i32)` |
| 158 | `YDc5.CwKO` | func | `(i32) -> (i32)` |
| 159 | `YDc5.YRdK` | func | `(i32) -> (i32)` |
| 160 | `YDc5.GuY0` | func | `() -> (i32)` |
| 161 | `YDc5.YeC5` | func | `() -> (i32)` |
| 162 | `YDc5.tXSY` | func | `() -> (i32)` |
| 163 | `YDc5.FqHo` | func | `() -> (i32)` |
| 164 | `YDc5.b6r1` | func | `(i32 i32) -> (i32)` |
| 165 | `YDc5.bQVQ` | func | `(i32) -> ()` |
| 166 | `YDc5.RflQ` | func | `(i32 i32) -> (i32)` |
| 167 | `YDc5.ukE4` | func | `(i32) -> (i32)` |
| 168 | `YDc5.rANd` | func | `(i32) -> (i32)` |
| 169 | `YDc5.ep1X` | func | `(i32 i32) -> ()` |
| 170 | `YDc5.U1Ka` | func | `(i32) -> (i32)` |
| 171 | `YDc5.vLEu` | func | `(i32 i32) -> ()` |
| 172 | `YDc5.GSYV` | func | `(i32) -> (i32)` |
| 173 | `YDc5.BzyY` | func | `(i32) -> (i32)` |
| 174 | `YDc5.bE1o` | func | `(i32) -> ()` |
| 175 | `YDc5.zbzm` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `YDc5.s1cQ` | func | `(i32) -> (i32)` |
| 177 | `YDc5.TqSm` | func | `(i32) -> (i32)` |
| 178 | `YDc5.ufoP` | func | `(i32 i32) -> (i32)` |
| 179 | `YDc5.OSI6` | func | `(i32) -> ()` |
| 180 | `YDc5.CusC` | func | `(i32) -> (i32)` |
| 181 | `YDc5.ulH9` | func | `(i32 i32) -> (i32)` |
| 182 | `YDc5.Ga8U` | func | `() -> (i32)` |
| 183 | `YDc5.qmdD` | func | `(i32 i32) -> (i32)` |
| 184 | `YDc5.VBeP` | func | `(i32 i32) -> ()` |
| 185 | `YDc5.csrE` | func | `(i32 i32) -> ()` |
| 186 | `YDc5.WYCH` | func | `(i32 i32) -> ()` |
| 187 | `YDc5.bVe4` | func | `(i32 i32) -> ()` |
| 188 | `YDc5.ZNdY` | func | `(i32 i32 i32) -> ()` |
| 189 | `YDc5.gxws` | func | `(i32 i32 i32) -> ()` |
| 190 | `YDc5.B831` | func | `(i32 i32) -> ()` |
| 191 | `YDc5.TsuY` | func | `(i32 i32) -> ()` |
| 192 | `YDc5.EcKn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `YDc5.Twss` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `YDc5.dM0s` | func | `(i32 i32) -> ()` |
| 195 | `YDc5.OCCq` | func | `(i32 i32) -> ()` |
| 196 | `YDc5.D0pI` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `YDc5.X4S5` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `YDc5.ehlF` | func | `(i32 f32) -> ()` |
| 199 | `YDc5.N8F5` | func | `(i32 f32) -> ()` |
| 200 | `YDc5.Yg9A` | func | `(i32 i32) -> ()` |
| 201 | `YDc5.ZjUw` | func | `(i32 i32) -> ()` |
| 202 | `YDc5.u444` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `YDc5.aRZi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `YDc5.exye` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `YDc5.GFEv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `YDc5.U90f` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `YDc5.mTsD` | func | `(i32) -> (i32)` |
| 208 | `YDc5.GWTS` | func | `(i32) -> (i32)` |
| 209 | `YDc5.YjNi` | func | `(i32 i32 i32) -> ()` |
| 210 | `YDc5.ochw` | func | `(i32 i32 i32) -> ()` |
| 211 | `YDc5.H2LZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `YDc5.ypuo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `YDc5.JQio` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `YDc5.nm8c` | func | `(i32) -> (i32)` |
| 215 | `YDc5.MOL2` | func | `(i32) -> (i32)` |
| 216 | `YDc5.m7y4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `YDc5.y3yH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `YDc5.CHuO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `YDc5.vkd0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `YDc5.OLQJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `YDc5.DvYy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `YDc5.Wz8y` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `YDc5.AHqj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `YDc5.RmVg` | func | `(i32 i32 i32) -> ()` |
| 225 | `YDc5.KmNr` | func | `(i32 i32 i32) -> ()` |
| 226 | `YDc5.jjZ4` | func | `(i32 i32) -> ()` |
| 227 | `YDc5.BKhg` | func | `(i32 i32) -> ()` |
| 228 | `YDc5.K6WZ` | func | `(i32 i32) -> ()` |
| 229 | `YDc5.Y5cb` | func | `(i32 i32) -> ()` |
| 230 | `YDc5.ChUt` | func | `(i32 i32) -> ()` |
| 231 | `YDc5.Juol` | func | `(i32 i32) -> ()` |
| 232 | `YDc5.QAp9` | func | `(i32 f32 f32) -> ()` |
| 233 | `YDc5.L2y6` | func | `(i32 f32 f32) -> ()` |
| 234 | `YDc5.mkZq` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `YDc5.qvcI` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `YDc5.l0kS` | func | `(i32 i32 i32) -> ()` |
| 237 | `YDc5.VwQB` | func | `(i32 i32) -> ()` |
| 238 | `YDc5.VLGD` | func | `(i32 i32) -> ()` |
| 239 | `YDc5.r8Wr` | func | `(i32 i32 i32) -> ()` |
| 240 | `YDc5.uuPU` | func | `(i32 i32 i32) -> ()` |
| 241 | `YDc5.wgFk` | func | `(i32 i32 i32) -> ()` |
| 242 | `YDc5.mOFE` | func | `(i32 i32 i32) -> ()` |
| 243 | `YDc5.wjZ6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `YDc5.ZBrL` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `YDc5.TA4B` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `YDc5.ORhT` | func | `(i32 i32 i32) -> ()` |
| 247 | `YDc5.A2Uc` | func | `(i32 i32 i32) -> ()` |
| 248 | `YDc5.UBjy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `YDc5.KMcD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `YDc5.dGh2` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `YDc5.M6IC` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `YDc5.nO0t` | func | `(i32) -> (i32)` |
| 253 | `YDc5.woiB` | func | `(i32) -> (i32)` |
| 254 | `YDc5.Gx1e` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `YDc5.L9C6` | func | `(i32 i32) -> ()` |
| 256 | `YDc5.urpy` | func | `(i32 i32) -> ()` |
| 257 | `YDc5.VR8Q` | func | `(i32 i32) -> (i32)` |
| 258 | `YDc5.OF9d` | func | `(i32 i32) -> (i32)` |
| 259 | `YDc5.oYAd` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `YDc5.DHKy` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `YDc5.ZYm6` | func | `(i32 i32) -> ()` |
| 262 | `YDc5.xhuJ` | func | `(i32 i32) -> ()` |
| 263 | `YDc5.jiAU` | func | `(i32) -> (i32)` |
| 264 | `YDc5.EPw3` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `YDc5.nV4f` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `YDc5.ucCC` | func | `(i32) -> ()` |
| 267 | `YDc5.fcIg` | func | `(i32 i32) -> ()` |
| 268 | `YDc5.PWOU` | func | `(i32 i32) -> ()` |
| 269 | `YDc5.rGGP` | func | `(i32 i32) -> ()` |
| 270 | `YDc5.QRCf` | func | `(i32 i32) -> ()` |
| 271 | `YDc5.LhF1` | func | `(i32 i32) -> ()` |
| 272 | `YDc5.FK9u` | func | `(i32 i32) -> ()` |
| 273 | `YDc5.gXjz` | func | `(i32 i32) -> ()` |
| 274 | `YDc5.LWUP` | func | `(i32 i32) -> ()` |
| 275 | `YDc5.LNQu` | func | `(i32) -> (i32)` |
| 276 | `YDc5.nhXw` | func | `(i32) -> (i32)` |
| 277 | `YDc5.vFxU` | func | `(i32) -> (i32)` |
| 278 | `YDc5.X3qD` | func | `(i32) -> (i32)` |
| 279 | `YDc5.Xl8F` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `YDc5.coc9` | func | `(i32) -> ()` |
| 281 | `YDc5.GIV8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `YDc5.gIKA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `YDc5.jPlm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `YDc5.n9N1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `YDc5.mIuK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `YDc5.fLPT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `YDc5.lh8F` | func | `(i32) -> (i32)` |
| 288 | `YDc5.kKly` | func | `(i32) -> (i32)` |
| 289 | `YDc5.eCIh` | func | `(i32 i32) -> ()` |
| 290 | `YDc5.b9BI` | func | `(i32) -> ()` |
| 291 | `YDc5.JXuN` | func | `(i32 i32) -> ()` |
| 292 | `YDc5.p3jC` | func | `(i32) -> (i32)` |
| 293 | `YDc5.ucbd` | func | `(i32 i32) -> (i32)` |
| 294 | `YDc5.og5t` | func | `(i32 i32) -> (i32)` |
| 295 | `YDc5.dR9T` | func | `(i32 i32) -> (i32)` |
| 296 | `YDc5.ELx7` | func | `(f64) -> (i32)` |
| 297 | `YDc5.xG1z` | func | `(i32 i32) -> (i32)` |
| 298 | `YDc5.X0iv` | func | `(i32 i32) -> (i32)` |
| 299 | `YDc5.K368` | func | `(i32 i32) -> (i32)` |
| 300 | `YDc5.yb6n` | func | `(i32 i32) -> (i32)` |
| 301 | `YDc5.pMQT` | func | `(i32 i32) -> (i32)` |
| 302 | `YDc5.Yct3` | func | `(i32 i32) -> (i32)` |
| 303 | `YDc5.vcKe` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `OOpy` | func | 2694 | `(i32) -> (i32)` |
| `OGyX` | func | 3223 | `(i32 i32) -> (i32)` |
| `a5oq` | func | 2200 | `(i32 f64 f64 f64) -> (i32)` |
| `cKzx` | func | 1189 | `(i32 i32) -> (i32)` |
| `OhPP` | func | 2183 | `(i32 f64) -> (i32)` |
| `xzQG` | global | 2 | `` |
| `oiL1` | func | 1968 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `ZUyF` | func | 2723 | `(i32 i32) -> (i32)` |
| `Qop3` | func | 2697 | `(i32) -> (i32)` |
| `wOVq` | func | 2693 | `(i32) -> (i32)` |
| `EKpB` | func | 3292 | `() -> (i32 i32)` |
| `WTiL` | func | 2520 | `(i32 i32 i32 i32) -> ()` |
| `yg0F` | func | 3387 | `() -> ()` |
| `yMKR` | func | 2222 | `(i32 i32) -> ()` |
| `dVTN` | func | 3386 | `(i32) -> ()` |
| `Twtc` | func | 3040 | `(i32) -> (i32)` |
| `PyLI` | func | 2375 | `(i32 i32) -> (i32)` |
| `so8y` | func | 1398 | `(i32 i32) -> (i32)` |
| `bVna` | func | 3202 | `() -> ()` |
| `LKVM` | func | 2780 | `() -> (i32)` |
| `TA40` | func | 2118 | `(i32 i32 i32 i32) -> ()` |
| `kg3D` | func | 3267 | `(i32 i32) -> (i32 i32)` |
| `gjla` | func | 1952 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `jJnl` | func | 749 | `(i32) -> (i32)` |
| `KKEE` | func | 947 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `uY3n` | func | 1881 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tIyc` | func | 1335 | `(i32 i32) -> (i32)` |
| `hBH0` | func | 748 | `(f64) -> (f64)` |
| `s5CF` | func | 3290 | `() -> (i32 i32)` |
| `A2Ji` | func | 3439 | `(i32) -> ()` |
| `oxaX` | func | 760 | `(i32 i32) -> (i32)` |
| `Ctuj` | func | 1647 | `(i32 i32 i32) -> (i32)` |
| `dgaS` | func | 605 | `(i32 i32 i32) -> (i32)` |
| `yUJN` | func | 2695 | `(i32) -> (i32)` |
| `of28` | func | 2710 | `(i32) -> (i32)` |
| `RUD6` | func | 1712 | `(i32 i32) -> ()` |
| `P0iN` | func | 1700 | `(i32 i32) -> (i32)` |
| `hNTs` | func | 1609 | `(i32 i32) -> (i32)` |
| `J0BY` | func | 2019 | `(i32 i32) -> ()` |
| `c438` | func | 2030 | `(i32 i32) -> (i32)` |
| `VSzq` | func | 2706 | `(i32 i32) -> ()` |
| `q5k5` | func | 1308 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `pXTA` | func | 2461 | `(i32 f64) -> (i32)` |
| `pvHM` | func | 3261 | `(i32 i32) -> (i32 i32)` |
| `goQU` | func | 2595 | `(i32 i32 i32 i32) -> (i32)` |
| `qKGf` | func | 2545 | `(i32 i32) -> (i32)` |
| `qE4c` | func | 3395 | `(i32) -> ()` |
| `X2Xe` | func | 3278 | `(i32) -> (i32 i32)` |
| `YoMc` | func | 1554 | `() -> (i32)` |
| `cmDS` | func | 2307 | `(i32) -> (i32)` |
| `eldv` | func | 2765 | `(i32 i32) -> ()` |
| `hr7e` | func | 3229 | `(i32 i32 i32 i32) -> (i32)` |
| `OUff` | func | 2158 | `(i32 i32) -> ()` |
| `kEnK` | func | 2677 | `(i32) -> (i32)` |
| `jnF3` | func | 2890 | `(i32 i32) -> ()` |
| `H2eY` | func | 2539 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `psyT` | func | 2117 | `(i32) -> (i32)` |
| `eTea` | func | 1582 | `(i32 i32 i32 i32) -> ()` |
| `jgAz` | func | 2038 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `oYTx` | func | 1668 | `(i32 i32 i32 i32) -> (i32)` |
| `F2AF` | func | 1384 | `(i32) -> (i32)` |
| `JjZu` | func | 966 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Pw3O` | global | 1 | `` |
| `gNyb` | func | 978 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c2tO` | func | 2713 | `(i32) -> (i32)` |
| `yHzk` | func | 724 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CQvL` | func | 2692 | `(i32) -> (i32)` |
| `lTbV` | func | 2400 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DaV9` | func | 3051 | `(i32) -> ()` |
| `IL3G` | func | 1302 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `D82M` | func | 456 | `(i32 f64 i32) -> (i32)` |
| `oqHi` | func | 3262 | `(i32 i32) -> (i32 i32)` |
| `Z5d7` | func | 906 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `opsb` | func | 1489 | `(i32 f64 f64) -> (i32)` |
| `VPm4` | func | 1598 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `umYy` | func | 2722 | `(i32 i32) -> (i32)` |
| `jDFy` | func | 1488 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `O3No` | func | 1254 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Luop` | func | 3463 | `() -> (i32)` |
| `ds6Q` | func | 636 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ye4F` | func | 1419 | `(i32) -> ()` |
| `yIeV` | func | 3016 | `(i32) -> (i32)` |
| `as0t` | func | 3277 | `(i32) -> (i32 i32)` |
| `NFAS` | func | 3008 | `(i32) -> (i32)` |
| `eIaB` | func | 3438 | `(i32) -> (i32)` |
| `oyRY` | func | 2721 | `(i32) -> (i32)` |
| `bBxP` | func | 3351 | `() -> (i32)` |
| `cvHV` | func | 3279 | `(i32) -> (i32 i32)` |
| `VK6b` | func | 2492 | `(i32 i32) -> ()` |
| `BkCI` | func | 2624 | `(i32) -> (i32)` |
| `Zuku` | func | 2819 | `(i32 i32) -> ()` |
| `nKgE` | func | 3028 | `(i32) -> (i32)` |
| `usOn` | func | 1516 | `(i32 i32) -> (i32)` |
| `cRxB` | func | 1376 | `(i32) -> (i32)` |
| `KMLp` | func | 2691 | `(i32) -> (i32)` |
| `znCK` | func | 3256 | `(i32 i32 i32) -> (i32 i32)` |
| `DV1B` | func | 1558 | `(i32) -> (i32)` |
| `PgFz` | func | 1603 | `(i32 i32 i32 i32) -> (i32)` |
| `EHpE` | func | 3255 | `(i32 i32 i32) -> (i32 i32)` |
| `cK2k` | func | 1635 | `(i32 i32) -> (i32)` |
| `kCzL` | func | 2546 | `(i32 i32) -> (i32)` |
| `Dk4V` | func | 2548 | `(i32 i32) -> (i32)` |
| `PgFM` | func | 2731 | `(i32) -> (i32)` |
| `wjRl` | func | 1788 | `(i32) -> ()` |
| `C5yQ` | func | 2730 | `(i32) -> (i32)` |
| `mc2I` | func | 3433 | `() -> (f64)` |
| `uk6A` | func | 3265 | `(i32 i32) -> (i32 i32)` |
| `d3uL` | func | 948 | `(i32 i32) -> (i32)` |
| `mRcW` | func | 2583 | `(i32 i32) -> (i32)` |
| `eE0A` | func | 1550 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Wbg0` | func | 2901 | `(i32 i32) -> ()` |
| `rkBp` | func | 1422 | `(i32 i32) -> (i32)` |
| `VVBD` | func | 3323 | `(i32 i32 i32) -> ()` |
| `UIj2` | func | 3073 | `(i32) -> (i32)` |
| `CVAb` | func | 3276 | `(i32) -> (i32 i32)` |
| `Qc2Q` | func | 1623 | `(i32 i32) -> (i32)` |
| `j19b` | func | 2798 | `(i32) -> ()` |
| `xBmL` | func | 1436 | `(i32 i32 i32) -> (i32)` |
| `KUD8` | func | 2547 | `(i32 i32) -> (i32)` |
| `wXQc` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `Azyn` | func | 3236 | `(i32 i32) -> ()` |
| `G38W` | func | 1303 | `(i32 i32 i32 i32) -> (i32)` |
| `ZRza` | func | 2676 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `KfWG` | func | 2460 | `(i32 i32) -> ()` |
| `UlYd` | func | 1875 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `AhYL` | func | 3275 | `(i32) -> (i32 i32)` |
| `pMPf` | func | 2712 | `(i32 i32) -> ()` |
| `F94h` | func | 1190 | `(i32 i32) -> ()` |
| `PRC4` | func | 1716 | `(i32 f64 f64 f64) -> (i32)` |
| `HnHs` | func | 2732 | `(i32) -> (i32)` |
| `rRvU` | func | 3379 | `(i32 i32 i32) -> ()` |
| `HdZO` | func | 2696 | `(i32) -> (i32)` |
| `fBcI` | func | 814 | `(i32 i32 i32) -> (i32)` |
| `DZ6z` | func | 2698 | `(i32) -> (i32)` |
| `ojv0` | func | 3464 | `() -> (i32)` |
| `TWkR` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `pemO` | func | 1986 | `(i32 i32 i32 i32) -> (i32)` |
| `uuun` | func | 1832 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Elvk` | func | 1895 | `(i32 i32) -> (i32)` |
| `bWVq` | func | 1636 | `(i32 i32) -> (i32)` |
| `C1DX` | func | 1358 | `(i32 i32 i32) -> ()` |
| `b3kJ` | func | 3324 | `(i32 i32) -> ()` |
| `LUhw` | func | 1961 | `() -> (i32)` |
| `aIYP` | func | 2011 | `(i32 i32 f64 f64 f64) -> ()` |
| `oe3u` | func | 3315 | `(i32 i32 i32 i32) -> ()` |
| `igOI` | func | 3278 | `(i32) -> (i32 i32)` |
| `KxyB` | func | 1357 | `(i32 i32 i32) -> (i32)` |
| `cFMh` | func | 669 | `(i32 i32) -> (i32)` |
| `lZ2p` | func | 2646 | `(i32) -> (i32)` |
| `qJXc` | func | 1495 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `A0XA` | func | 2707 | `(i32) -> ()` |
| `xDr8` | func | 3266 | `(i32 i32) -> (i32 i32)` |
| `MHYC` | func | 2820 | `() -> (i32)` |
| `JzGq` | func | 3264 | `(i32 i32) -> (i32 i32)` |
| `KcUI` | func | 2098 | `(i32) -> (i32)` |
| `E08e` | func | 2779 | `(i32) -> ()` |
| `MgU6` | func | 2332 | `(i32 f64) -> (i32)` |
| `UwJb` | func | 1638 | `(i32 f64) -> (f64)` |
| `CxD1` | func | 3291 | `() -> (i32 i32)` |
| `MNcd` | func | 789 | `(i32 i32 i32 i32) -> (i32)` |
| `j2MA` | func | 2699 | `(i32) -> (i32)` |
| `zlTg` | func | 712 | `(i32 i32) -> (i32)` |
| `BqX2` | func | 2047 | `(i32) -> ()` |
| `ATzK` | func | 3263 | `(i32 i32) -> (i32 i32)` |
| `PjnW` | func | 2345 | `(i32 i32) -> (i32)` |
| `lrWo` | func | 2250 | `(i32 i32) -> (i32)` |
| `Mxlk` | func | 2711 | `(i32) -> (i32)` |
| `ofZH` | func | 2690 | `(i32) -> (f64)` |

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
