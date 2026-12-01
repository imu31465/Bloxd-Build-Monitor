# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `1zrnn8.1a81ae0c` · analyzed 2026-12-02T00:56:55+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.d7644fea5de9fdc9cccf.wasm
> 5,936,049 bytes (5.7 MB) · sha256 `52c5ed60f69b07db…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,845,950 → 5,936,049 bytes (+90,099)
- defined functions 3,070 → 3,104
- imported functions 304 → 305
- code bytes 4,277,678 → 4,357,048
- data bytes 1,515,840 → 1,526,411
- name-section module id `6b784fb4f2f9c5ab.11359` → `e1b065705649f3b4.11404`
- import signatures: +1 × `(i32 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusSte`; `bloxdFragmentBlockPositionposition: vec3f, normal: vec3fblox`
- removed embedded strings: `                                                            `; `UV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_REFLECTION_L`; `opacityzIndexoverlayColourcanAttackcanSeeinteractablelockHea`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,104 / 305 |
| Exports / imports | 169 / 306 |
| Code bytes (function bodies) | 4,357,048 (4.2 MB) |
| Total local variables | 33,565 |
| Instructions (scanable bodies) | 2,043,447 |
| Data segments / bytes | 4,390 / 1,526,411 |
| Element segments / entries | 1 / 773 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `e1b065705649f3b4.11404` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,588 | 186 |
| 2 | import | 3,678 | 306 |
| 3 | function | 3,164 | 3104 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,553 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,362,760 | 3104 |
| 11 | data | 1,561,849 | 4390 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

306 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `UKk2.xOAs` | memory | `[128..14648]` |
| 0 | `UKk2.E27w` | func | `(i32) -> (f64)` |
| 1 | `UKk2.ZTf8` | func | `() -> (i32)` |
| 2 | `UKk2.kpDM` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `UKk2.hJqc` | func | `(i32) -> ()` |
| 4 | `UKk2.g111` | func | `(i32 i32) -> (i32)` |
| 5 | `UKk2.RH0m` | func | `(i32) -> (i32)` |
| 6 | `UKk2.vGfW` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `UKk2.u2NW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `UKk2.lxYT` | func | `(i32) -> (i32)` |
| 9 | `UKk2.QaMC` | func | `(i32 i32) -> ()` |
| 10 | `UKk2.RQXh` | func | `(i32 i32) -> ()` |
| 11 | `UKk2.pc6b` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `UKk2.zldL` | func | `(i32 i32) -> (i32)` |
| 13 | `UKk2.hENF` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `UKk2.cOiD` | func | `(i32) -> (i32)` |
| 15 | `UKk2.IQ9i` | func | `(i32 i32) -> (i32)` |
| 16 | `UKk2.Weyn` | func | `(i32 i32) -> (i32)` |
| 17 | `UKk2.GfAU` | func | `(i32 i32) -> ()` |
| 18 | `UKk2.dijZ` | func | `(i32) -> (i32)` |
| 19 | `UKk2.HMIn` | func | `(i32) -> (i32)` |
| 20 | `UKk2.H6J0` | func | `(i32) -> (i32)` |
| 21 | `UKk2.SGFN` | func | `(i32) -> ()` |
| 22 | `UKk2.M4g8` | func | `(i32 i32) -> ()` |
| 23 | `UKk2.FH96` | func | `(i32 i32) -> ()` |
| 24 | `UKk2.nSYM` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `UKk2.MoiN` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `UKk2.s88R` | func | `(i32 i32) -> (i32)` |
| 27 | `UKk2.ppTw` | func | `(i32 i32) -> ()` |
| 28 | `UKk2.fmNz` | func | `(i32 i32) -> (i32)` |
| 29 | `UKk2.XABD` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `UKk2.dRAF` | func | `(i32) -> (i32)` |
| 31 | `UKk2.iOcS` | func | `() -> (f64)` |
| 32 | `UKk2.puUC` | func | `(i32 i32) -> ()` |
| 33 | `UKk2.FbWA` | func | `(i32) -> ()` |
| 34 | `UKk2.PQvD` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `UKk2.MK0I` | func | `(i32) -> (i32)` |
| 36 | `UKk2.SWXD` | func | `(i32) -> (i32)` |
| 37 | `UKk2.MWlG` | func | `(i32) -> (i32)` |
| 38 | `UKk2.lRUs` | func | `(i32 i32) -> (i32)` |
| 39 | `UKk2.oFqK` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `UKk2.BMQj` | func | `(i32) -> (i32)` |
| 41 | `UKk2.hgor` | func | `(i32 i32) -> ()` |
| 42 | `UKk2.ltla` | func | `(i32 i32) -> (i32)` |
| 43 | `UKk2.Jll8` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `UKk2.BOWE` | func | `(i32) -> (i32)` |
| 45 | `UKk2.VDph` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `UKk2.mHfg` | func | `(i32) -> (i32)` |
| 47 | `UKk2.OgdW` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `UKk2.CJwz` | func | `(i32) -> (i32)` |
| 49 | `UKk2.ZTOj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 50 | `UKk2.w2Fe` | func | `(i32 i32 i32) -> ()` |
| 51 | `UKk2.g7vD` | func | `(i32 i32 i32) -> ()` |
| 52 | `UKk2.FWqc` | func | `(i32 i32 i32) -> ()` |
| 53 | `UKk2.tOyX` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `UKk2.Dvvf` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `UKk2.IpWF` | func | `(i32 i32) -> ()` |
| 56 | `UKk2.jY2O` | func | `(i32 i32) -> ()` |
| 57 | `UKk2.dY3S` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `UKk2.yNey` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `UKk2.HpKV` | func | `(i32 f32 f32) -> ()` |
| 60 | `UKk2.UyD5` | func | `(i32 f32 f32) -> ()` |
| 61 | `UKk2.oHJC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `UKk2.Dq4O` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `UKk2.q4j5` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `UKk2.tVuM` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `UKk2.AM23` | func | `(i32 i32 i32) -> ()` |
| 66 | `UKk2.mzmT` | func | `(i32 i32 i32) -> ()` |
| 67 | `UKk2.dQz9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `UKk2.zc7d` | func | `(i32 i32 i32) -> ()` |
| 69 | `UKk2.I5Ht` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `UKk2.was0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `UKk2.xN69` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `UKk2.CmC1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `UKk2.EIDa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `UKk2.FWzI` | func | `(i32) -> (i32)` |
| 75 | `UKk2.WdzE` | func | `(i32) -> ()` |
| 76 | `UKk2.IyT9` | func | `(i32) -> ()` |
| 77 | `UKk2.hdm3` | func | `(i32) -> ()` |
| 78 | `UKk2.LepV` | func | `(i32) -> (i32)` |
| 79 | `UKk2.d3G3` | func | `(i32 i32) -> (i32)` |
| 80 | `UKk2.M86z` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `UKk2.c4vg` | func | `(i32 i32 i32) -> ()` |
| 82 | `UKk2.SKt5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `UKk2.vsYV` | func | `() -> (f64)` |
| 84 | `UKk2.dCTU` | func | `() -> (f64)` |
| 85 | `UKk2.JhTY` | func | `(i32 i32) -> ()` |
| 86 | `UKk2.wh6B` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `UKk2.rGkK` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `UKk2.BLRO` | func | `(i32 i32 i32) -> ()` |
| 89 | `UKk2.c4b9` | func | `(i32 i32 i32) -> ()` |
| 90 | `UKk2.Wlxb` | func | `(i32 i32) -> ()` |
| 91 | `UKk2.CEg3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `UKk2.JxIr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `UKk2.HRcq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `UKk2.TjCR` | func | `(i32 i32) -> ()` |
| 95 | `UKk2.YI4O` | func | `(i32 i32) -> ()` |
| 96 | `UKk2.HLuf` | func | `(i32) -> (i32)` |
| 97 | `UKk2.uiUr` | func | `(i32 i32 i32) -> ()` |
| 98 | `UKk2.YCPU` | func | `(i32 i32 i32) -> ()` |
| 99 | `UKk2.CSTZ` | func | `(i32) -> (i32)` |
| 100 | `UKk2.eWvk` | func | `(i32) -> (i32)` |
| 101 | `UKk2.iQhS` | func | `(i32 i32) -> ()` |
| 102 | `UKk2.g4qA` | func | `(i32 i32) -> ()` |
| 103 | `UKk2.goOX` | func | `(i32 i32) -> ()` |
| 104 | `UKk2.wkUC` | func | `(i32 i32) -> ()` |
| 105 | `UKk2.VxBA` | func | `(i32 i32 i32) -> ()` |
| 106 | `UKk2.xaB4` | func | `(i32 i32 i32) -> ()` |
| 107 | `UKk2.UCBb` | func | `(i32 i32 f32) -> ()` |
| 108 | `UKk2.lAOo` | func | `(i32 i32 f32) -> ()` |
| 109 | `UKk2.vxzN` | func | `(i32 i32 i32) -> ()` |
| 110 | `UKk2.ooD2` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `UKk2.sGJC` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `UKk2.N2EJ` | func | `(i32 i32) -> ()` |
| 113 | `UKk2.Q9PL` | func | `(i32 i32) -> ()` |
| 114 | `UKk2.pUvP` | func | `(i32 i32) -> ()` |
| 115 | `UKk2.EgYU` | func | `(i32 i32) -> ()` |
| 116 | `UKk2.PswN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `UKk2.PgTQ` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `UKk2.M7iV` | func | `(i32 i32 i32) -> ()` |
| 119 | `UKk2.PTlk` | func | `(i32 i32 i32) -> ()` |
| 120 | `UKk2.IM9T` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `UKk2.aVI8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `UKk2.QCqn` | func | `(i32 i32) -> ()` |
| 123 | `UKk2.XiCq` | func | `(i32 i32) -> ()` |
| 124 | `UKk2.Kklt` | func | `(i32 i32) -> (i32)` |
| 125 | `UKk2.S2Ht` | func | `(i32 i32) -> (i32)` |
| 126 | `UKk2.MMni` | func | `(i32 i32) -> ()` |
| 127 | `UKk2.bDmn` | func | `(i32 i32) -> ()` |
| 128 | `UKk2.vjpC` | func | `(i32) -> (i32)` |
| 129 | `UKk2.mtL7` | func | `(i32 i32) -> ()` |
| 130 | `UKk2.HRLU` | func | `(i32 i32) -> ()` |
| 131 | `UKk2.FepM` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `UKk2.ifjc` | func | `(i32 i32 i32) -> ()` |
| 133 | `UKk2.NBEo` | func | `(i32 i32 i32) -> ()` |
| 134 | `UKk2.ELs0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `UKk2.KVPt` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `UKk2.kWzA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `UKk2.t7D1` | func | `(i32 i32 i32) -> ()` |
| 138 | `UKk2.QgSY` | func | `(i32 i32 i32) -> ()` |
| 139 | `UKk2.CT8c` | func | `(i32) -> ()` |
| 140 | `UKk2.mwN4` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `UKk2.FDEI` | func | `(i32 i32 i32) -> ()` |
| 142 | `UKk2.w37s` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `UKk2.ZfDy` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `UKk2.a4ic` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `UKk2.jfEa` | func | `(i32 i32) -> ()` |
| 146 | `UKk2.tiHQ` | func | `(i32) -> (i32)` |
| 147 | `UKk2.L4Sd` | func | `(i32 i32) -> ()` |
| 148 | `UKk2.AHpY` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `UKk2.GboB` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `UKk2.sLqH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `UKk2.Xeye` | func | `(i32 i32) -> ()` |
| 152 | `UKk2.MnJw` | func | `(i32 i32) -> ()` |
| 153 | `UKk2.xsAJ` | func | `(i32 i32) -> ()` |
| 154 | `UKk2.Odut` | func | `(i32 i32) -> ()` |
| 155 | `UKk2.zXdC` | func | `(i32) -> (i32)` |
| 156 | `UKk2.Qe6D` | func | `(i32) -> (i32)` |
| 157 | `UKk2.NKPf` | func | `(i32) -> (i32)` |
| 158 | `UKk2.YpCZ` | func | `(i32) -> (i32)` |
| 159 | `UKk2.tLpT` | func | `(i32) -> (i32)` |
| 160 | `UKk2.dH5j` | func | `() -> (i32)` |
| 161 | `UKk2.AVzy` | func | `() -> (i32)` |
| 162 | `UKk2.PgNC` | func | `() -> (i32)` |
| 163 | `UKk2.iMYF` | func | `() -> (i32)` |
| 164 | `UKk2.lbGa` | func | `(i32 i32) -> (i32)` |
| 165 | `UKk2.uOug` | func | `(i32) -> ()` |
| 166 | `UKk2.yb1x` | func | `(i32) -> (i32)` |
| 167 | `UKk2.H7vO` | func | `(i32) -> (i32)` |
| 168 | `UKk2.W7wH` | func | `(i32 i32) -> ()` |
| 169 | `UKk2.YumO` | func | `(i32) -> (i32)` |
| 170 | `UKk2.ZQPz` | func | `(i32 i32) -> ()` |
| 171 | `UKk2.pP8F` | func | `(i32) -> (i32)` |
| 172 | `UKk2.Tr0H` | func | `(i32) -> (i32)` |
| 173 | `UKk2.pzVd` | func | `(i32) -> ()` |
| 174 | `UKk2.tTPe` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `UKk2.xIFe` | func | `(i32) -> (i32)` |
| 176 | `UKk2.CORz` | func | `(i32) -> (i32)` |
| 177 | `UKk2.DwOZ` | func | `(i32 i32) -> (i32)` |
| 178 | `UKk2.m43G` | func | `(i32) -> ()` |
| 179 | `UKk2.JIIK` | func | `() -> (i32)` |
| 180 | `UKk2.bDgX` | func | `(i32 i32) -> (i32)` |
| 181 | `UKk2.epfF` | func | `(i32 i32) -> ()` |
| 182 | `UKk2.eJDI` | func | `(i32 i32) -> ()` |
| 183 | `UKk2.dmQV` | func | `(i32) -> (i32)` |
| 184 | `UKk2.tI0j` | func | `(i32 i32) -> (i32)` |
| 185 | `UKk2.st4e` | func | `(i32) -> ()` |
| 186 | `UKk2.CDUg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `UKk2.lPuP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `UKk2.Oz2v` | func | `(i32 i32) -> ()` |
| 189 | `UKk2.ULUk` | func | `(i32 i32) -> ()` |
| 190 | `UKk2.vULi` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `UKk2.HN1G` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `UKk2.Jcz6` | func | `(i32 f32) -> ()` |
| 193 | `UKk2.cApo` | func | `(i32 f32) -> ()` |
| 194 | `UKk2.d5DV` | func | `(i32 i32) -> ()` |
| 195 | `UKk2.PIXq` | func | `(i32 i32) -> ()` |
| 196 | `UKk2.SdZN` | func | `(i32) -> (i32)` |
| 197 | `UKk2.xnsP` | func | `(i32) -> (i32)` |
| 198 | `UKk2.kt4X` | func | `(i32) -> (i32)` |
| 199 | `UKk2.h4kk` | func | `(i32) -> (i32)` |
| 200 | `UKk2.tuch` | func | `(i32 i32 i32) -> ()` |
| 201 | `UKk2.XpFo` | func | `(i32 i32 i32) -> ()` |
| 202 | `UKk2.YL9m` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `UKk2.x0DC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `UKk2.DRjv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `UKk2.mvVI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `UKk2.QTN9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `UKk2.LpFv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `UKk2.IN7S` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `UKk2.L13i` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `UKk2.nj4E` | func | `(i32) -> (i32)` |
| 211 | `UKk2.lBHm` | func | `(i32) -> (i32)` |
| 212 | `UKk2.V9yZ` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `UKk2.tCpr` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `UKk2.x7CC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `UKk2.fZWj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `UKk2.NQXp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `UKk2.nWju` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `UKk2.xTGa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `UKk2.sOT2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `UKk2.Bnj7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `UKk2.p14U` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `UKk2.l1cn` | func | `(i32 i32 i32) -> ()` |
| 223 | `UKk2.KkZj` | func | `(i32 i32 i32) -> ()` |
| 224 | `UKk2.xCXp` | func | `(i32 i32) -> ()` |
| 225 | `UKk2.J6Rz` | func | `(i32 i32) -> ()` |
| 226 | `UKk2.S4VT` | func | `(i32 i32) -> ()` |
| 227 | `UKk2.RIxh` | func | `(i32 i32) -> ()` |
| 228 | `UKk2.HzEf` | func | `(i32 i32) -> ()` |
| 229 | `UKk2.SlEj` | func | `(i32 i32) -> ()` |
| 230 | `UKk2.dfhm` | func | `(i32 f32 f32) -> ()` |
| 231 | `UKk2.B2Jq` | func | `(i32 f32 f32) -> ()` |
| 232 | `UKk2.wkia` | func | `(i32 i32) -> ()` |
| 233 | `UKk2.zHr9` | func | `(i32 i32) -> ()` |
| 234 | `UKk2.IMyu` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `UKk2.tkBF` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `UKk2.v80u` | func | `(i32 i32 i32) -> ()` |
| 237 | `UKk2.ZEfr` | func | `(i32) -> (i32)` |
| 238 | `UKk2.VaPA` | func | `(i32) -> (i32)` |
| 239 | `UKk2.Damf` | func | `(i32 i32) -> ()` |
| 240 | `UKk2.LmYV` | func | `(i32 i32) -> ()` |
| 241 | `UKk2.noHD` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `UKk2.depw` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `UKk2.QikO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `UKk2.P27q` | func | `(i32 i32 i32) -> ()` |
| 245 | `UKk2.kRKX` | func | `(i32 i32 i32) -> ()` |
| 246 | `UKk2.F8Uc` | func | `(i32 i32 i32) -> ()` |
| 247 | `UKk2.ZWaQ` | func | `(i32 i32 i32) -> ()` |
| 248 | `UKk2.MVKp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `UKk2.HkJm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `UKk2.Gago` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `UKk2.cX94` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `UKk2.ppzk` | func | `(i32) -> (i32)` |
| 253 | `UKk2.DN34` | func | `(i32) -> (i32)` |
| 254 | `UKk2.Sbj5` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `UKk2.zgpm` | func | `(i32 i32) -> ()` |
| 256 | `UKk2.OER8` | func | `(i32 i32) -> ()` |
| 257 | `UKk2.IoPC` | func | `(i32 i32) -> (i32)` |
| 258 | `UKk2.qIjg` | func | `(i32 i32) -> (i32)` |
| 259 | `UKk2.YAKl` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `UKk2.LUOp` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `UKk2.QPLs` | func | `(i32 i32) -> ()` |
| 262 | `UKk2.QSDR` | func | `(i32 i32) -> ()` |
| 263 | `UKk2.jbio` | func | `(i32) -> (i32)` |
| 264 | `UKk2.Fjmw` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `UKk2.KSRo` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `UKk2.JPYS` | func | `(i32) -> ()` |
| 267 | `UKk2.lapc` | func | `(i32 i32) -> ()` |
| 268 | `UKk2.crpE` | func | `(i32 i32) -> ()` |
| 269 | `UKk2.j5yE` | func | `(i32 i32) -> ()` |
| 270 | `UKk2.uhif` | func | `(i32 i32) -> ()` |
| 271 | `UKk2.tap3` | func | `(i32 i32) -> ()` |
| 272 | `UKk2.pnZY` | func | `(i32 i32) -> ()` |
| 273 | `UKk2.zyvg` | func | `(i32 i32) -> ()` |
| 274 | `UKk2.FkS1` | func | `(i32 i32) -> ()` |
| 275 | `UKk2.SxMP` | func | `(i32) -> (i32)` |
| 276 | `UKk2.wQtf` | func | `(i32) -> (i32)` |
| 277 | `UKk2.aeM9` | func | `(i32) -> (i32)` |
| 278 | `UKk2.oZ6Z` | func | `(i32) -> (i32)` |
| 279 | `UKk2.uQvC` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `UKk2.cMy4` | func | `(i32) -> ()` |
| 281 | `UKk2.F5ST` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `UKk2.PfWJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `UKk2.KfHV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `UKk2.qXbD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `UKk2.qdsr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `UKk2.JwQO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `UKk2.IErl` | func | `(i32) -> (i32)` |
| 288 | `UKk2.yrWr` | func | `(i32) -> (i32)` |
| 289 | `UKk2.zBcF` | func | `(i32 i32) -> ()` |
| 290 | `UKk2.HeWr` | func | `(i32) -> ()` |
| 291 | `UKk2.MAO9` | func | `(i32 i32) -> ()` |
| 292 | `UKk2.Y2nL` | func | `(i32) -> (i32)` |
| 293 | `UKk2.SxjG` | func | `(i32 i32 i32 i32) -> ()` |
| 294 | `UKk2.Z7GS` | func | `(i32 i32) -> (i32)` |
| 295 | `UKk2.rNSH` | func | `(i32 i32) -> (i32)` |
| 296 | `UKk2.WzAF` | func | `(i32 i32) -> (i32)` |
| 297 | `UKk2.fYOt` | func | `(f64) -> (i32)` |
| 298 | `UKk2.knxi` | func | `(i32 i32) -> (i32)` |
| 299 | `UKk2.RrOa` | func | `(i32 i32) -> (i32)` |
| 300 | `UKk2.IHqt` | func | `(i32 i32) -> (i32)` |
| 301 | `UKk2.P1qF` | func | `(i32 i32) -> (i32)` |
| 302 | `UKk2.czCp` | func | `(i32 i32) -> (i32)` |
| 303 | `UKk2.Vq1Z` | func | `(i32 i32) -> (i32)` |
| 304 | `UKk2.hROr` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `b9HO` | func | 2678 | `(i32) -> (i32)` |
| `GNWV` | func | 2280 | `(i32 f64) -> (i32)` |
| `in7n` | func | 1538 | `(i32) -> (i32)` |
| `ry1X` | func | 2642 | `(i32) -> (i32)` |
| `Npt9` | func | 1296 | `(i32 i32 i32 i32) -> (i32)` |
| `UCTR` | func | 2573 | `(i32) -> (i32)` |
| `JCI6` | func | 3213 | `(i32) -> (i32 i32)` |
| `MRmD` | func | 2058 | `(i32) -> (i32)` |
| `EY2z` | func | 3217 | `(i32) -> (i32 i32)` |
| `n9TB` | global | 1 | `` |
| `Tsts` | func | 3199 | `(i32 i32) -> (i32 i32)` |
| `vFQg` | func | 2639 | `(i32) -> (i32)` |
| `jLjG` | func | 3212 | `(i32) -> (i32 i32)` |
| `Ye08` | func | 1301 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `bq9Z` | func | 2004 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `PRpZ` | func | 3398 | `() -> (i32)` |
| `O44j` | func | 980 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ub4I` | func | 2624 | `(i32 i32) -> ()` |
| `R7YQ` | func | 1939 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `XwqI` | func | 2492 | `(i32 i32) -> (i32)` |
| `n2hL` | func | 670 | `(i32 i32) -> (i32)` |
| `Pvuf` | func | 3204 | `(i32 i32) -> (i32 i32)` |
| `qEgF` | func | 2324 | `(i32 i32) -> (i32)` |
| `hFW6` | func | 2495 | `(i32 i32) -> (i32)` |
| `nc6W` | func | 724 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oaeY` | func | 3193 | `(i32 i32 i32) -> (i32 i32)` |
| `iUix` | func | 3373 | `(i32) -> ()` |
| `kzpg` | func | 2349 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `x8rF` | func | 1854 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aiKC` | func | 3228 | `() -> (i32 i32)` |
| `kQIJ` | func | 3216 | `(i32) -> (i32 i32)` |
| `ElEb` | func | 3323 | `() -> ()` |
| `JaZo` | func | 1560 | `(i32 i32 i32 i32) -> ()` |
| `WKs0` | func | 2670 | `(i32 i32) -> (i32)` |
| `uszb` | func | 2659 | `(i32 i32) -> ()` |
| `jBUY` | func | 2644 | `(i32) -> (i32)` |
| `TwoQ` | func | 2968 | `(i32) -> (i32)` |
| `Fuvc` | func | 1248 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pbQH` | func | 1677 | `(i32 i32) -> (i32)` |
| `n57W` | func | 3316 | `(i32 i32 i32) -> ()` |
| `SJoy` | func | 1614 | `(i32 i32) -> (i32)` |
| `sujC` | func | 1479 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `INBl` | func | 2660 | `(i32) -> (i32)` |
| `VOjM` | func | 2679 | `(i32) -> (i32)` |
| `mT6Y` | func | 944 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Fj8w` | func | 3166 | `(i32 i32 i32 i32) -> (i32)` |
| `pMZ4` | func | 812 | `(i32 i32 i32) -> (i32)` |
| `LZd0` | func | 1803 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `QS5u` | func | 3214 | `(i32) -> (i32 i32)` |
| `eLUv` | func | 3160 | `(i32 i32) -> (i32)` |
| `LJhW` | func | 2645 | `(i32) -> (i32)` |
| `FiZw` | func | 1387 | `(i32 i32) -> (i32)` |
| `HbNI` | func | 2948 | `(i32) -> (i32)` |
| `SzAR` | func | 1529 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `RXAx` | func | 2494 | `(i32 i32) -> (i32)` |
| `BmDi` | func | 2677 | `(i32) -> (i32)` |
| `lNPY` | func | 2116 | `(i32 i32) -> ()` |
| `Kp0H` | func | 2713 | `(i32 i32) -> ()` |
| `Sujw` | func | 2012 | `(i32) -> ()` |
| `kZKu` | func | 2980 | `(i32) -> (i32)` |
| `qzRR` | func | 2408 | `(i32 i32) -> ()` |
| `iw0h` | func | 1365 | `(i32) -> (i32)` |
| `UTdj` | func | 967 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `w8GT` | func | 2256 | `(i32) -> (i32)` |
| `hHPW` | func | 2764 | `(i32 i32) -> ()` |
| `aGja` | func | 3329 | `(i32) -> ()` |
| `IPXH` | func | 713 | `(i32 i32) -> (i32)` |
| `vcZo` | func | 748 | `(f64) -> (f64)` |
| `ehFO` | func | 1506 | `(i32 i32) -> (i32)` |
| `qYy2` | func | 905 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Sc37` | func | 3368 | `() -> (f64)` |
| `YVyW` | func | 3289 | `() -> (i32)` |
| `QqHK` | func | 1764 | `(i32) -> ()` |
| `MgAX` | func | 2077 | `(i32) -> (i32)` |
| `CwIG` | func | 3229 | `() -> (i32 i32)` |
| `VDId` | func | 2638 | `(i32) -> (f64)` |
| `SyOH` | func | 2956 | `(i32) -> (i32)` |
| `Qn1E` | func | 2646 | `(i32) -> (i32)` |
| `xJN0` | func | 2204 | `(i32 i32) -> (i32)` |
| `Nfus` | func | 2641 | `(i32) -> (i32)` |
| `LhPJ` | func | 1690 | `(i32 i32) -> ()` |
| `hlWW` | func | 1934 | `() -> (i32)` |
| `nGSx` | func | 2532 | `(i32 i32) -> (i32)` |
| `be62` | func | 790 | `(i32) -> (i32)` |
| `vLkj` | func | 3215 | `(i32) -> (i32 i32)` |
| `UTZs` | func | 2593 | `(i32) -> (i32)` |
| `s3IP` | func | 1534 | `() -> (i32)` |
| `WRZj` | func | 1731 | `(i32 i32 i32 i32) -> (i32)` |
| `F9y8` | func | 1295 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `vVhM` | func | 2658 | `(i32) -> (i32)` |
| `c8Fx` | func | 1480 | `(i32 f64 f64) -> (i32)` |
| `lTH2` | func | 1978 | `(i32 i32 f64 f64 f64) -> ()` |
| `Rbkv` | func | 3203 | `(i32 i32) -> (i32 i32)` |
| `GP2L` | func | 1485 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rIYJ` | func | 2668 | `(i32) -> (i32)` |
| `fdKn` | func | 2493 | `(i32 i32) -> (i32)` |
| `kw8e` | func | 3261 | `(i32 i32) -> ()` |
| `bC3e` | func | 1848 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ksnD` | func | 3252 | `(i32 i32 i32 i32) -> ()` |
| `KisF` | func | 2727 | `(i32) -> ()` |
| `KsIH` | func | 1181 | `(i32 i32) -> ()` |
| `noBY` | func | 1588 | `(i32 i32) -> (i32)` |
| `Zs7x` | func | 1694 | `(i32 f64 f64 f64) -> (i32)` |
| `n32L` | func | 2728 | `() -> (i32)` |
| `TFDT` | func | 795 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `gqYj` | func | 2655 | `(i32) -> ()` |
| `YXgB` | func | 2991 | `(i32) -> ()` |
| `Y1CX` | func | 3141 | `() -> ()` |
| `Zmx3` | func | 3260 | `(i32 i32 i32) -> ()` |
| `j6Ks` | func | 1628 | `(i32 i32 i32) -> (i32)` |
| `UwNe` | func | 1924 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `R4Hb` | func | 2177 | `(i32 i32) -> ()` |
| `UgOI` | func | 2834 | `(i32 i32) -> ()` |
| `Zaa7` | func | 1613 | `(i32 i32) -> (i32)` |
| `hSQr` | func | 2647 | `(i32) -> (i32)` |
| `gqfs` | func | 2292 | `(i32 i32) -> (i32)` |
| `NEJC` | func | 2468 | `(i32 i32 i32 i32) -> ()` |
| `BY2w` | func | 787 | `(i32 i32 i32 i32) -> (i32)` |
| `Wu2f` | func | 2514 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `SOVl` | func | 2643 | `(i32) -> (i32)` |
| `GpmF` | func | 2845 | `(i32 i32) -> ()` |
| `bWVo` | func | 1180 | `(i32 i32) -> (i32)` |
| `lMxJ` | func | 1582 | `(i32 i32 i32 i32) -> (i32)` |
| `dJuQ` | func | 2409 | `(i32 f64) -> (i32)` |
| `PzeT` | func | 607 | `(i32 i32 i32) -> (i32)` |
| `ngGR` | func | 1427 | `(i32 i32 i32) -> (i32)` |
| `WyQv` | func | 757 | `(i32 i32) -> (i32)` |
| `bFJW` | func | 2143 | `(i32 f64) -> (i32)` |
| `aQ52` | func | 2744 | `(i32) -> ()` |
| `s8MN` | func | 1372 | `(i32) -> (i32)` |
| `kfs5` | func | 2657 | `(i32) -> (i32)` |
| `efyL` | func | 2654 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `uLeU` | func | 1997 | `(i32 i32) -> (i32)` |
| `JwaS` | func | 2625 | `(i32) -> (i32)` |
| `Dfnt` | func | 2160 | `(i32 f64 f64 f64) -> (i32)` |
| `cDZC` | func | 3201 | `(i32 i32) -> (i32 i32)` |
| `STJQ` | func | 3200 | `(i32 i32) -> (i32 i32)` |
| `kZGh` | func | 2078 | `(i32 i32 i32 i32) -> ()` |
| `JeKJ` | func | 1413 | `(i32 i32) -> (i32)` |
| `HvI5` | func | 2640 | `(i32) -> (i32)` |
| `Zdxi` | func | 3397 | `() -> (i32)` |
| `fwIc` | func | 3013 | `(i32) -> (i32)` |
| `jirX` | func | 1579 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fZJM` | func | 1601 | `(i32 i32) -> (i32)` |
| `AUMy` | func | 656 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DQ1T` | func | 3173 | `(i32 i32) -> ()` |
| `pspM` | func | 2440 | `(i32 i32) -> ()` |
| `ETRW` | func | 3230 | `() -> (i32 i32)` |
| `TrDr` | func | 1350 | `(i32 i32 i32) -> ()` |
| `X6Yu` | func | 2669 | `(i32 i32) -> (i32)` |
| `tSng` | func | 1867 | `(i32 i32) -> (i32)` |
| `TBmc` | func | 1401 | `(i32) -> ()` |
| `UFlb` | func | 1986 | `(i32 i32) -> ()` |
| `L4MU` | global | 2 | `` |
| `av5f` | func | 3198 | `(i32 i32) -> (i32 i32)` |
| `tB4Q` | func | 3202 | `(i32 i32) -> (i32 i32)` |
| `uqR4` | func | 1956 | `(i32 i32 i32 i32) -> (i32)` |
| `IYGU` | func | 3192 | `(i32 i32 i32) -> (i32 i32)` |
| `sidN` | func | 1324 | `(i32 i32) -> (i32)` |
| `Jh97` | func | 2543 | `(i32 i32 i32 i32) -> (i32)` |
| `MT1z` | func | 458 | `(i32 f64 i32) -> (i32)` |
| `cYqj` | func | 1344 | `(i32 i32 i32) -> (i32)` |
| `vAMl` | func | 3372 | `(i32) -> (i32)` |
| `ALoL` | func | 945 | `(i32 i32) -> (i32)` |
| `tXUf` | func | 1616 | `(i32 f64) -> (f64)` |
| `PYPH` | func | 2765 | `() -> (i32)` |
| `e7MI` | func | 1649 | `(i32 i32 i32 i32) -> (i32)` |
| `DClQ` | func | 3322 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 774 · max 774
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2745608, `i32` = i32.const 2746276

## Functions

- 3,104 bodies · 4,357,048 code bytes · avg 1.4 KB
- instruction scan: 3,104 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 114 |
| <= 128 bytes | 263 |
| <= 256 bytes | 404 |
| <= 512 bytes | 729 |
| <= 1024 bytes | 615 |
| <= 2048 bytes | 450 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 105 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,108 | 89,519 | local.get×26371, i32.const×9958, i32.load×5653, local.set×4918, local.tee×4607 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 111,338 | 54,016 | local.get×15144, i32.const×6356, i32.add×3142, local.set×2995, i32.load×2984 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,083 | 25,535 | local.get×7517, i32.const×3314, local.set×1403, i32.add×1309, i32.load×1259 |
| 3 | `(i32 i32) -> ()` | 105 | 36,507 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,744 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32) -> ()` | 15 | 19,092 | 9,086 | local.get×2270, i32.load×1181, local.tee×955, i32.const×877, end×650 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 66 | 19,456 | 8,831 | local.get×2502, i32.const×1166, i32.load×538, i32.add×416, local.tee×408 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 26 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32) -> (i32)` | 153 | 24,837 | 11,403 | local.get×3356, i32.const×1181, local.set×628, i32.load×600, br_if×556 |
| 32 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,804 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 219 | `(i32 i32) -> ()` | 10 | 32,283 | 15,580 | local.get×5508, i32.load×1508, i32.const×1186, end×982, i32.add×885 |
| 239 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 774 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1692 | `(i32 i32) -> (i32)` | 179 | 53,758 | 19,435 | local.get×6476, i32.const×2531, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2124 | `(i32 i32) -> ()` | 111 | 39,748 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2771 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 3053 | `(i32 i32 i32 i32) -> ()` | 137 | 31,668 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3072 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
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
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 583,096 |
| `i32.const` | 243,565 |
| `local.tee` | 107,639 |
| `local.set` | 102,400 |
| `i32.load` | 101,169 |
| `i32.add` | 93,764 |
| `end` | 85,659 |
| `br_if` | 69,437 |
| `i32.store` | 49,936 |
| `block` | 39,980 |
| `i64.const` | 35,090 |
| `i64.store` | 35,087 |
| `if` | 33,011 |
| `call` | 31,975 |
| `i32.sub` | 26,463 |
| `i64.load` | 26,270 |
| `br` | 25,007 |
| `i32.eqz` | 21,265 |
| `select` | 18,345 |
| `i32.and` | 17,936 |
| `i32.shl` | 17,681 |
| `i32.ne` | 17,077 |
| `i32.load8_u` | 16,653 |
| `i32.eq` | 15,036 |
| `i32.store8` | 13,607 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,104/3,104 (degraded: 0)
