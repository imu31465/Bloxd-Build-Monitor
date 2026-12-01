# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `pvr3rl.a3e107be` · analyzed 2026-12-02T00:22:27+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.5146fdcb03741de9b945.wasm
> 5,165,270 bytes (4.9 MB) · sha256 `e51efee239cd3c12…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,082,112 → 5,165,270 bytes (+83,158)
- defined functions 3,002 → 3,034
- imported functions 286 → 287
- code bytes 4,217,291 → 4,296,824
- data bytes 817,208 → 820,690
- name-section module id `d06045615c9e1f94.11002` → `fc20baff2cea35ec.11045`
- import signatures: +1 × `(i32 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCER`; `bloxdFragmentBlockPositionposition: vec3f, normal: vec3fblox`; `markbytesplanedetailstartTimeABarmtextBytespeakTextBytesboar`
- removed embedded strings: `                                                            `; `MAX_VERTEX_ATTRIBSMAX_TEXTURE_SIZEMAX_TEXTURE_IMAGE_UNITSMAX`; `VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREF`; `attempted to take ownership of Rust value while it was borro`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,034 / 287 |
| Exports / imports | 169 / 288 |
| Code bytes (function bodies) | 4,296,824 (4.1 MB) |
| Total local variables | 33,082 |
| Instructions (scanable bodies) | 2,016,584 |
| Data segments / bytes | 3,846 / 820,690 |
| Element segments / entries | 1 / 752 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `fc20baff2cea35ec.11045` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,560 | 183 |
| 2 | import | 3,462 | 288 |
| 3 | function | 3,091 | 3034 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,511 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,302,414 | 3034 |
| 11 | data | 851,775 | 3846 |
| 0 | custom:name | 30 | — |

## Types

183 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

288 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `nJ4R.WFRf` | memory | `[128..14648]` |
| 0 | `nJ4R.BIEd` | func | `(i32) -> (f64)` |
| 1 | `nJ4R.jndv` | func | `() -> (i32)` |
| 2 | `nJ4R.Tek5` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `nJ4R.rboa` | func | `(i32) -> ()` |
| 4 | `nJ4R.huCF` | func | `(i32 i32) -> (i32)` |
| 5 | `nJ4R.Ne5V` | func | `(i32) -> (i32)` |
| 6 | `nJ4R.Cy1X` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `nJ4R.StnM` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `nJ4R.le2a` | func | `(i32) -> (i32)` |
| 9 | `nJ4R.ujhg` | func | `(i32 i32) -> ()` |
| 10 | `nJ4R.yQSH` | func | `(i32 i32) -> ()` |
| 11 | `nJ4R.TpAn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `nJ4R.jtrq` | func | `(i32 i32) -> (i32)` |
| 13 | `nJ4R.UWYO` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `nJ4R.lWCn` | func | `(i32) -> (i32)` |
| 15 | `nJ4R.Sd85` | func | `(i32 i32) -> (i32)` |
| 16 | `nJ4R.UYF4` | func | `(i32 i32) -> (i32)` |
| 17 | `nJ4R.C4zh` | func | `(i32 i32) -> ()` |
| 18 | `nJ4R.VC6n` | func | `(i32) -> (i32)` |
| 19 | `nJ4R.dQYf` | func | `(i32) -> (i32)` |
| 20 | `nJ4R.v7oz` | func | `(i32) -> (i32)` |
| 21 | `nJ4R.jlRl` | func | `(i32) -> ()` |
| 22 | `nJ4R.THji` | func | `(i32 i32) -> ()` |
| 23 | `nJ4R.Vtbv` | func | `(i32 i32) -> ()` |
| 24 | `nJ4R.ZDKY` | func | `(i32 i32) -> (i32)` |
| 25 | `nJ4R.Hiet` | func | `(i32 i32) -> ()` |
| 26 | `nJ4R.bqjq` | func | `(i32 i32) -> (i32)` |
| 27 | `nJ4R.Jz31` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `nJ4R.fg1b` | func | `(i32) -> (i32)` |
| 29 | `nJ4R.kASv` | func | `() -> (f64)` |
| 30 | `nJ4R.lfU6` | func | `(i32 i32) -> ()` |
| 31 | `nJ4R.UzXu` | func | `(i32) -> (i32)` |
| 32 | `nJ4R.hk4o` | func | `(i32) -> (i32)` |
| 33 | `nJ4R.KGLz` | func | `(i32) -> ()` |
| 34 | `nJ4R.ANRV` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `nJ4R.Wetv` | func | `(i32) -> (i32)` |
| 36 | `nJ4R.jkAJ` | func | `(i32) -> (i32)` |
| 37 | `nJ4R.VRLm` | func | `(i32) -> (i32)` |
| 38 | `nJ4R.jWUU` | func | `(i32 i32) -> (i32)` |
| 39 | `nJ4R.gqqe` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `nJ4R.THZU` | func | `(i32) -> (i32)` |
| 41 | `nJ4R.jzwO` | func | `(i32 i32) -> ()` |
| 42 | `nJ4R.CoXn` | func | `(i32 i32) -> (i32)` |
| 43 | `nJ4R.K0VV` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `nJ4R.m4Zr` | func | `(i32) -> (i32)` |
| 45 | `nJ4R.vPDs` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `nJ4R.zUFI` | func | `(i32) -> (i32)` |
| 47 | `nJ4R.tITz` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `nJ4R.NE2k` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 49 | `nJ4R.gGa0` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 50 | `nJ4R.AZ3L` | func | `(i32) -> (i32)` |
| 51 | `nJ4R.XJjv` | func | `(i32 i32 i32 i32) -> (i32)` |
| 52 | `nJ4R.RvA5` | func | `(i32 i32 i32) -> ()` |
| 53 | `nJ4R.nqKg` | func | `(i32 i32 i32) -> ()` |
| 54 | `nJ4R.rwqx` | func | `(i32 i32 i32) -> ()` |
| 55 | `nJ4R.Mjbm` | func | `(i32 i32) -> ()` |
| 56 | `nJ4R.WHjk` | func | `(i32 i32) -> ()` |
| 57 | `nJ4R.J1BG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `nJ4R.VyYx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `nJ4R.GuXE` | func | `(i32 f32 f32) -> ()` |
| 60 | `nJ4R.pNr4` | func | `(i32 f32 f32) -> ()` |
| 61 | `nJ4R.JKRP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `nJ4R.pUYX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `nJ4R.sadX` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `nJ4R.mOYo` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `nJ4R.AKSL` | func | `(i32 i32 i32) -> ()` |
| 66 | `nJ4R.FIel` | func | `(i32 i32 i32) -> ()` |
| 67 | `nJ4R.LsDp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `nJ4R.M4fw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `nJ4R.CvOF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `nJ4R.nlCU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `nJ4R.ocFF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `nJ4R.TaNL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `nJ4R.N2zb` | func | `(i32) -> (i32)` |
| 74 | `nJ4R.EmQ2` | func | `(i32) -> ()` |
| 75 | `nJ4R.T07I` | func | `(i32) -> (i32)` |
| 76 | `nJ4R.Wnpu` | func | `(i32 i32) -> (i32)` |
| 77 | `nJ4R.TupX` | func | `(i32 i32 i32) -> (i32)` |
| 78 | `nJ4R.MSqy` | func | `(i32 i32 i32) -> ()` |
| 79 | `nJ4R.FfUs` | func | `(i32 i32 i32 i32) -> (i32)` |
| 80 | `nJ4R.ci7x` | func | `() -> (f64)` |
| 81 | `nJ4R.P8sn` | func | `() -> (f64)` |
| 82 | `nJ4R.CJIo` | func | `(i32 i32) -> ()` |
| 83 | `nJ4R.O8Gu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 84 | `nJ4R.SMWQ` | func | `(i32 i32 i32) -> ()` |
| 85 | `nJ4R.MQHH` | func | `(i32 i32 i32) -> ()` |
| 86 | `nJ4R.McFo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `nJ4R.GDH8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `nJ4R.fMO2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `nJ4R.nhSl` | func | `(i32 i32) -> ()` |
| 90 | `nJ4R.tTKa` | func | `(i32 i32) -> ()` |
| 91 | `nJ4R.kfrV` | func | `(i32) -> (i32)` |
| 92 | `nJ4R.v8nm` | func | `(i32 i32) -> ()` |
| 93 | `nJ4R.Gzps` | func | `(i32 i32) -> ()` |
| 94 | `nJ4R.qd2O` | func | `(i32 i32 i32) -> ()` |
| 95 | `nJ4R.WSVB` | func | `(i32 i32 i32) -> ()` |
| 96 | `nJ4R.Yb73` | func | `(i32) -> (i32)` |
| 97 | `nJ4R.XskI` | func | `(i32) -> (i32)` |
| 98 | `nJ4R.kjTp` | func | `(i32 i32) -> (i32)` |
| 99 | `nJ4R.GTVR` | func | `(i32 i32) -> (i32)` |
| 100 | `nJ4R.GSCx` | func | `(i32 i32) -> ()` |
| 101 | `nJ4R.b4Rx` | func | `(i32 i32) -> ()` |
| 102 | `nJ4R.xk4x` | func | `(i32 i32 i32) -> ()` |
| 103 | `nJ4R.gjBl` | func | `(i32 i32 i32) -> ()` |
| 104 | `nJ4R.tHZK` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `nJ4R.u2Kw` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `nJ4R.sTr7` | func | `(i32 i32 f32) -> ()` |
| 107 | `nJ4R.j2QX` | func | `(i32 i32 f32) -> ()` |
| 108 | `nJ4R.uefw` | func | `(i32 i32 i32) -> ()` |
| 109 | `nJ4R.UgjX` | func | `(i32 i32 i32) -> ()` |
| 110 | `nJ4R.moML` | func | `(i32 i32 i32) -> ()` |
| 111 | `nJ4R.cC54` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `nJ4R.Fjy7` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `nJ4R.NzDx` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `nJ4R.UouQ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `nJ4R.cOUn` | func | `(i32 i32) -> ()` |
| 116 | `nJ4R.yklO` | func | `(i32 i32) -> ()` |
| 117 | `nJ4R.wTFE` | func | `(i32 i32) -> ()` |
| 118 | `nJ4R.y2Du` | func | `(i32 i32) -> ()` |
| 119 | `nJ4R.MqYX` | func | `(i32) -> (i32)` |
| 120 | `nJ4R.eEHD` | func | `(i32) -> (i32)` |
| 121 | `nJ4R.tbmB` | func | `(i32) -> (i32)` |
| 122 | `nJ4R.SC34` | func | `(i32) -> (i32)` |
| 123 | `nJ4R.DTdJ` | func | `(i32 i32) -> ()` |
| 124 | `nJ4R.adBp` | func | `(i32 i32) -> ()` |
| 125 | `nJ4R.HP1w` | func | `(i32 i32) -> ()` |
| 126 | `nJ4R.rZkR` | func | `(i32 i32) -> ()` |
| 127 | `nJ4R.Rvus` | func | `(i32 i32) -> ()` |
| 128 | `nJ4R.j1hQ` | func | `(i32 i32) -> ()` |
| 129 | `nJ4R.WvtN` | func | `(i32 i32) -> (i32)` |
| 130 | `nJ4R.vJD6` | func | `(i32 i32) -> (i32)` |
| 131 | `nJ4R.G1Qr` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `nJ4R.ejio` | func | `(i32 i32 i32 i32) -> ()` |
| 133 | `nJ4R.dCfh` | func | `(i32 i32) -> ()` |
| 134 | `nJ4R.Q6e0` | func | `(i32 i32) -> ()` |
| 135 | `nJ4R.aL0l` | func | `(i32) -> (i32)` |
| 136 | `nJ4R.DJH4` | func | `(i32) -> (i32)` |
| 137 | `nJ4R.RST7` | func | `(i32) -> (i32)` |
| 138 | `nJ4R.BwWY` | func | `(i32 i32) -> ()` |
| 139 | `nJ4R.tQnj` | func | `(i32 i32) -> ()` |
| 140 | `nJ4R.ZIbP` | func | `(i32 i32 i32) -> ()` |
| 141 | `nJ4R.DYwV` | func | `(i32 i32 i32) -> ()` |
| 142 | `nJ4R.zM6R` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `nJ4R.WD9L` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 144 | `nJ4R.sMzp` | func | `(i32 i32 i32) -> ()` |
| 145 | `nJ4R.HoET` | func | `(i32 i32 i32) -> ()` |
| 146 | `nJ4R.TFrR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `nJ4R.L1W2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 148 | `nJ4R.kP9V` | func | `(i32 i32 i32) -> ()` |
| 149 | `nJ4R.NCfy` | func | `(i32 i32 i32) -> ()` |
| 150 | `nJ4R.c6RP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `nJ4R.Q5Rn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `nJ4R.rRkI` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `nJ4R.T1I3` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `nJ4R.hk2o` | func | `(i32 i32 i32) -> (i32)` |
| 155 | `nJ4R.fzZz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `nJ4R.VqAI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 157 | `nJ4R.MFPS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `nJ4R.PQ6L` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `nJ4R.jLlL` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `nJ4R.noXO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 161 | `nJ4R.cTUJ` | func | `(i32) -> (i32)` |
| 162 | `nJ4R.Uwra` | func | `(i32) -> (i32)` |
| 163 | `nJ4R.OcAV` | func | `(i32) -> (i32)` |
| 164 | `nJ4R.qOGf` | func | `() -> (i32)` |
| 165 | `nJ4R.Ddc1` | func | `() -> (i32)` |
| 166 | `nJ4R.sarB` | func | `() -> (i32)` |
| 167 | `nJ4R.dA33` | func | `() -> (i32)` |
| 168 | `nJ4R.L8Nc` | func | `(i32 i32) -> (i32)` |
| 169 | `nJ4R.shp2` | func | `(i32) -> ()` |
| 170 | `nJ4R.y11T` | func | `(i32) -> (i32)` |
| 171 | `nJ4R.vanE` | func | `(i32) -> (i32)` |
| 172 | `nJ4R.MxOT` | func | `(i32 i32) -> ()` |
| 173 | `nJ4R.FA4T` | func | `(i32) -> (i32)` |
| 174 | `nJ4R.AP8l` | func | `(i32 i32) -> ()` |
| 175 | `nJ4R.X2Ze` | func | `(i32) -> (i32)` |
| 176 | `nJ4R.b90Q` | func | `(i32) -> (i32)` |
| 177 | `nJ4R.GuIy` | func | `(i32) -> ()` |
| 178 | `nJ4R.mH60` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `nJ4R.mtff` | func | `(i32) -> (i32)` |
| 180 | `nJ4R.LewQ` | func | `(i32) -> (i32)` |
| 181 | `nJ4R.SxyR` | func | `(i32 i32) -> (i32)` |
| 182 | `nJ4R.Fgbp` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `nJ4R.ckjC` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `nJ4R.NeJt` | func | `(i32) -> (i32)` |
| 185 | `nJ4R.MRFK` | func | `(i32) -> (i32)` |
| 186 | `nJ4R.kUYj` | func | `(i32) -> (i32)` |
| 187 | `nJ4R.o3K2` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `nJ4R.toHa` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `nJ4R.r59P` | func | `(i32 i32) -> ()` |
| 190 | `nJ4R.QgB1` | func | `(i32 i32 i32) -> ()` |
| 191 | `nJ4R.BRZn` | func | `(i32 i32) -> ()` |
| 192 | `nJ4R.fOAU` | func | `(i32 i32 i32) -> ()` |
| 193 | `nJ4R.qgYL` | func | `(i32 i32) -> ()` |
| 194 | `nJ4R.n7S2` | func | `(i32 i32) -> ()` |
| 195 | `nJ4R.yiy5` | func | `(i32) -> (i32)` |
| 196 | `nJ4R.O6Rn` | func | `(i32 i32) -> (i32)` |
| 197 | `nJ4R.dZlG` | func | `(i32) -> ()` |
| 198 | `nJ4R.rh7t` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `nJ4R.Fsxw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `nJ4R.LR4Q` | func | `(i32 i32) -> ()` |
| 201 | `nJ4R.SH0b` | func | `(i32 i32) -> ()` |
| 202 | `nJ4R.vOJW` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `nJ4R.V7eV` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `nJ4R.NiPM` | func | `(i32 f32) -> ()` |
| 205 | `nJ4R.LyR5` | func | `(i32 f32) -> ()` |
| 206 | `nJ4R.sBNd` | func | `(i32 i32) -> ()` |
| 207 | `nJ4R.eMIB` | func | `(i32 i32) -> ()` |
| 208 | `nJ4R.AhIm` | func | `(i32) -> (i32)` |
| 209 | `nJ4R.NmGq` | func | `(i32) -> (i32)` |
| 210 | `nJ4R.gsNR` | func | `(i32) -> (i32)` |
| 211 | `nJ4R.Oe2z` | func | `(i32) -> (i32)` |
| 212 | `nJ4R.VgBR` | func | `(i32 i32 i32) -> ()` |
| 213 | `nJ4R.zlci` | func | `(i32 i32 i32) -> ()` |
| 214 | `nJ4R.Xaez` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `nJ4R.haoK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `nJ4R.gzZ6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `nJ4R.oqSV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `nJ4R.vLEk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `nJ4R.J1FG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `nJ4R.yypP` | func | `(i32 i32) -> ()` |
| 221 | `nJ4R.RJsA` | func | `(i32 i32) -> ()` |
| 222 | `nJ4R.AnNn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `nJ4R.ruFV` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `nJ4R.oAEI` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `nJ4R.FLtT` | func | `(i32 i32) -> ()` |
| 226 | `nJ4R.nTcc` | func | `(i32 i32) -> ()` |
| 227 | `nJ4R.YJgv` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `nJ4R.TrzG` | func | `(i32) -> (i32)` |
| 229 | `nJ4R.LqHi` | func | `(i32) -> (i32)` |
| 230 | `nJ4R.t2gr` | func | `(i32 i32) -> ()` |
| 231 | `nJ4R.EwAs` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `nJ4R.yJDh` | func | `(i32 i32) -> ()` |
| 233 | `nJ4R.HrdN` | func | `(i32 i32) -> ()` |
| 234 | `nJ4R.goyY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `nJ4R.GVpa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `nJ4R.sVBE` | func | `(i32 i32 i32) -> ()` |
| 237 | `nJ4R.Om12` | func | `(i32 i32 i32) -> ()` |
| 238 | `nJ4R.Fksa` | func | `(i32 i32) -> ()` |
| 239 | `nJ4R.adc5` | func | `(i32 i32) -> ()` |
| 240 | `nJ4R.CHrp` | func | `(i32 i32) -> ()` |
| 241 | `nJ4R.ENyO` | func | `(i32 i32) -> ()` |
| 242 | `nJ4R.qUsZ` | func | `(i32 i32) -> ()` |
| 243 | `nJ4R.rVP5` | func | `(i32 i32) -> ()` |
| 244 | `nJ4R.OwVd` | func | `(i32 f32 f32) -> ()` |
| 245 | `nJ4R.ZaSu` | func | `(i32 f32 f32) -> ()` |
| 246 | `nJ4R.uSUS` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `nJ4R.aLf7` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `nJ4R.cjoQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `nJ4R.HyKf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `nJ4R.cw97` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `nJ4R.JpQB` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `nJ4R.iR08` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `nJ4R.eDe0` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `nJ4R.vncb` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `nJ4R.t1oH` | func | `(i32) -> ()` |
| 256 | `nJ4R.TppO` | func | `(i32 i32) -> ()` |
| 257 | `nJ4R.oG65` | func | `(i32 i32) -> ()` |
| 258 | `nJ4R.smJc` | func | `(i32 i32) -> ()` |
| 259 | `nJ4R.SXfl` | func | `(i32 i32) -> ()` |
| 260 | `nJ4R.IKDn` | func | `(i32 i32) -> ()` |
| 261 | `nJ4R.BFJ5` | func | `(i32 i32) -> ()` |
| 262 | `nJ4R.sEVh` | func | `(i32 i32) -> ()` |
| 263 | `nJ4R.FoAp` | func | `(i32 i32) -> ()` |
| 264 | `nJ4R.q8gX` | func | `(i32) -> (i32)` |
| 265 | `nJ4R.gDFW` | func | `(i32) -> (i32)` |
| 266 | `nJ4R.kY9k` | func | `(i32) -> (i32)` |
| 267 | `nJ4R.ksuz` | func | `(i32) -> (i32)` |
| 268 | `nJ4R.t6Rm` | func | `(i32) -> ()` |
| 269 | `nJ4R.A0AD` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `nJ4R.YZz8` | func | `(i32) -> ()` |
| 271 | `nJ4R.yJry` | func | `(i32) -> (i32)` |
| 272 | `nJ4R.D2YN` | func | `(i32) -> (i32)` |
| 273 | `nJ4R.im7p` | func | `(i32 i32) -> ()` |
| 274 | `nJ4R.ZL6p` | func | `(i32) -> ()` |
| 275 | `nJ4R.Xthm` | func | `(i32 i32) -> ()` |
| 276 | `nJ4R.Xy73` | func | `(i32) -> (i32)` |
| 277 | `nJ4R.jjKr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `nJ4R.h3rb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `nJ4R.LYrR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `nJ4R.uIwi` | func | `(i32 i32 i32 i32) -> ()` |
| 281 | `nJ4R.PkzO` | func | `(i32 i32) -> (i32)` |
| 282 | `nJ4R.Wnxw` | func | `(i32 i32) -> (i32)` |
| 283 | `nJ4R.NQBv` | func | `(i32 i32) -> (i32)` |
| 284 | `nJ4R.j78N` | func | `(f64) -> (i32)` |
| 285 | `nJ4R.lJ7N` | func | `(i32 i32) -> (i32)` |
| 286 | `nJ4R.cxTK` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `OHlu` | func | 2678 | `(i32) -> ()` |
| `vf0P` | func | 2516 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `V55U` | func | 3237 | `() -> ()` |
| `xNwk` | func | 2532 | `(i32) -> (i32)` |
| `F4QU` | func | 1268 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `gtZF` | func | 2513 | `(i32) -> (i32)` |
| `DVtY` | func | 2581 | `(i32) -> (i32)` |
| `hl5f` | func | 2358 | `(i32 f64) -> (i32)` |
| `ZGWN` | func | 1356 | `(i32 i32) -> (i32)` |
| `pVwT` | func | 1766 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `yVru` | func | 3236 | `(i32) -> ()` |
| `Zd2P` | func | 1269 | `(i32 i32 i32 i32) -> (i32)` |
| `nS03` | func | 1911 | `(i32 i32 i32 i32) -> (i32)` |
| `tLTg` | func | 3288 | `(i32) -> ()` |
| `sUx6` | func | 3115 | `(i32 i32 i32) -> (i32 i32)` |
| `PnIu` | func | 1578 | `(i32 i32) -> (i32)` |
| `nX5i` | func | 2129 | `(i32 i32) -> ()` |
| `NaeT` | func | 2441 | `(i32 i32) -> (i32)` |
| `SqhT` | func | 1579 | `(i32 i32) -> (i32)` |
| `AXyg` | func | 2579 | `(i32) -> (i32)` |
| `xTF1` | func | 2592 | `(i32) -> ()` |
| `tR3F` | func | 1614 | `(i32 i32 i32 i32) -> (i32)` |
| `EFXp` | global | 2 | `` |
| `ROJN` | func | 647 | `(i32 i32) -> (i32)` |
| `DjEu` | func | 2901 | `(i32) -> (i32)` |
| `JKbF` | func | 1383 | `(i32 i32) -> (i32)` |
| `V53h` | func | 2029 | `(i32 i32 i32 i32) -> ()` |
| `eV64` | func | 2582 | `(i32) -> (i32)` |
| `VIzH` | func | 1552 | `(i32 i32) -> (i32)` |
| `dpkp` | func | 1806 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Cbsn` | func | 2606 | `(i32 i32) -> (i32)` |
| `XZ5C` | func | 1452 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `v0rG` | func | 3125 | `(i32 i32) -> (i32 i32)` |
| `bTWZ` | func | 2944 | `(i32) -> (i32)` |
| `lgAI` | func | 1495 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `pKsR` | func | 3144 | `() -> (i32 i32)` |
| `VLpg` | func | 2607 | `(i32 i32) -> (i32)` |
| `OKkz` | func | 584 | `(i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `aXvx` | func | 2880 | `(i32) -> (i32)` |
| `f5X9` | func | 3146 | `() -> (i32 i32)` |
| `wfZw` | func | 1825 | `(i32 i32) -> (i32)` |
| `gKoR` | func | 922 | `(i32 i32) -> (i32)` |
| `TOWg` | func | 3124 | `(i32 i32) -> (i32 i32)` |
| `yNbU` | func | 2577 | `(i32) -> (i32)` |
| `xJ9u` | func | 1565 | `(i32 i32) -> (i32)` |
| `L01K` | func | 1593 | `(i32 i32 i32) -> (i32)` |
| `naEe` | func | 2474 | `(i32 i32) -> (i32)` |
| `amlY` | func | 2585 | `(i32) -> (i32)` |
| `ZLAJ` | global | 1 | `` |
| `nXyv` | func | 2299 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aJm1` | func | 3133 | `(i32) -> (i32 i32)` |
| `W88m` | func | 2777 | `(i32 i32) -> ()` |
| `EpPl` | func | 1155 | `(i32 i32) -> (i32)` |
| `v430` | func | 3122 | `(i32 i32) -> (i32 i32)` |
| `GG1m` | func | 1315 | `(i32 i32 i32) -> (i32)` |
| `CfbI` | func | 788 | `(i32 i32 i32) -> (i32)` |
| `Qd0E` | func | 3283 | `() -> (f64)` |
| `vCwA` | func | 3085 | `(i32 i32) -> (i32)` |
| `ht3s` | func | 2580 | `(i32) -> (i32)` |
| `TmX4` | func | 1543 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LrOX` | func | 2443 | `(i32 i32) -> (i32)` |
| `HfIF` | func | 3091 | `(i32 i32 i32 i32) -> (i32)` |
| `QrXX` | func | 2614 | `(i32) -> (i32)` |
| `Ok2s` | func | 1319 | `(i32 i32 i32) -> ()` |
| `QPEg` | func | 884 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `QmWr` | func | 1894 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `vLYZ` | func | 2595 | `(i32) -> (i32)` |
| `LLtr` | func | 3132 | `(i32) -> (i32 i32)` |
| `GWhZ` | func | 3310 | `() -> (i32)` |
| `VT53` | func | 2010 | `(i32) -> (i32)` |
| `O3mX` | func | 438 | `(i32 f64 i32) -> (i32)` |
| `M0zv` | func | 1473 | `(i32 i32) -> (i32)` |
| `F931` | func | 1447 | `(i32 f64 f64) -> (i32)` |
| `XIps` | func | 2418 | `(i32 i32 i32 i32) -> ()` |
| `KxHZ` | func | 3131 | `(i32) -> (i32 i32)` |
| `pEgU` | func | 2576 | `(i32) -> (f64)` |
| `D5V5` | func | 2066 | `(i32 i32) -> ()` |
| `Cs1y` | func | 2616 | `(i32) -> (i32)` |
| `AeAV` | func | 635 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rwTL` | func | 2563 | `(i32) -> (i32)` |
| `ilWQ` | func | 3243 | `(i32) -> ()` |
| `sbcU` | func | 771 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `X0oo` | func | 1942 | `(i32 i32) -> ()` |
| `YVHD` | func | 2596 | `(i32 i32) -> ()` |
| `FH8F` | func | 1889 | `() -> (i32)` |
| `IIYO` | func | 1156 | `(i32 i32) -> ()` |
| `k17C` | func | 1296 | `(i32 i32) -> (i32)` |
| `QWUZ` | func | 2661 | `() -> (i32)` |
| `ck8x` | func | 2765 | `(i32 i32) -> ()` |
| `JCIr` | func | 1645 | `(i32 i32) -> (i32)` |
| `CvmC` | func | 2597 | `(i32) -> (i32)` |
| `dpXU` | func | 2922 | `(i32) -> ()` |
| `vlMw` | func | 1399 | `(i32 i32 i32) -> (i32)` |
| `Jvsw` | func | 763 | `(i32 i32 i32 i32) -> (i32)` |
| `YhzE` | func | 3287 | `(i32) -> (i32)` |
| `vlvW` | func | 3120 | `(i32 i32) -> (i32 i32)` |
| `R7kn` | func | 2660 | `(i32) -> ()` |
| `Qpqw` | func | 2888 | `(i32) -> (i32)` |
| `r143` | func | 1341 | `(i32) -> (i32)` |
| `Dprg` | func | 2911 | `(i32) -> (i32)` |
| `NV2d` | func | 1953 | `(i32 i32) -> (i32)` |
| `Bfc5` | func | 3311 | `() -> (i32)` |
| `gXbG` | func | 1812 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MRwo` | func | 3230 | `(i32 i32 i32) -> ()` |
| `qkEV` | func | 2389 | `(i32 i32) -> ()` |
| `aXoF` | func | 2243 | `(i32 i32) -> (i32)` |
| `u8Yy` | func | 733 | `(i32 i32) -> (i32)` |
| `bTvl` | func | 2562 | `(i32 i32) -> ()` |
| `Fki2` | func | 2155 | `(i32 i32) -> (i32)` |
| `uY1j` | func | 2697 | `() -> (i32)` |
| `sbqz` | func | 1504 | `(i32) -> (i32)` |
| `d3PK` | func | 921 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dtjg` | func | 2442 | `(i32 i32) -> (i32)` |
| `PbVE` | func | 943 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `cKKd` | func | 2584 | `(i32) -> (i32)` |
| `kkv8` | func | 2591 | `(i32 i32) -> ()` |
| `MtTA` | func | 1959 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `l7Pp` | func | 1661 | `(i32 f64 f64 f64) -> (i32)` |
| `vftx` | func | 1728 | `(i32) -> ()` |
| `Jsoj` | func | 1934 | `(i32 i32 f64 f64 f64) -> ()` |
| `ex9E` | func | 3066 | `() -> ()` |
| `Vd2p` | func | 2274 | `(i32 i32) -> (i32)` |
| `nxbx` | func | 3130 | `(i32) -> (i32 i32)` |
| `mszR` | func | 1582 | `(i32 f64) -> (f64)` |
| `g5BE` | func | 767 | `(i32) -> (i32)` |
| `UKja` | func | 3175 | `(i32 i32) -> ()` |
| `T4dM` | func | 3123 | `(i32 i32) -> (i32 i32)` |
| `iGjS` | func | 1698 | `(i32 i32 i32 i32) -> (i32)` |
| `T3jw` | func | 3166 | `(i32 i32 i32 i32) -> ()` |
| `m5JT` | func | 1274 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `t3aH` | func | 1221 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `p8tR` | func | 2486 | `(i32 i32 i32 i32) -> (i32)` |
| `tlCF` | func | 3114 | `(i32 i32 i32) -> (i32 i32)` |
| `WFtk` | func | 1500 | `() -> (i32)` |
| `o7rR` | func | 2028 | `(i32) -> (i32)` |
| `hFIk` | func | 2594 | `(i32) -> (i32)` |
| `sYq1` | func | 2605 | `(i32) -> (i32)` |
| `ibvI` | func | 3174 | `(i32 i32 i32) -> ()` |
| `i184` | func | 3203 | `() -> (i32)` |
| `KlnU` | func | 3134 | `(i32) -> (i32 i32)` |
| `hs9R` | func | 724 | `(f64) -> (f64)` |
| `nxaL` | func | 2207 | `(i32) -> (i32)` |
| `Sboq` | func | 3121 | `(i32 i32) -> (i32 i32)` |
| `YMBy` | func | 2095 | `(i32 f64) -> (i32)` |
| `zo5c` | func | 1546 | `(i32 i32 i32 i32) -> (i32)` |
| `A2oB` | func | 1370 | `(i32) -> ()` |
| `eGtP` | func | 1657 | `(i32 i32) -> ()` |
| `lqxe` | func | 2232 | `(i32 f64) -> (i32)` |
| `Lvtz` | func | 3145 | `() -> (i32 i32)` |
| `Uo0m` | func | 2696 | `(i32 i32) -> ()` |
| `zens` | func | 2444 | `(i32 i32) -> (i32)` |
| `dWh2` | func | 1446 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hX5k` | func | 1523 | `(i32 i32 i32 i32) -> ()` |
| `Fa5H` | func | 3119 | `(i32 i32) -> (i32 i32)` |
| `ju1x` | func | 2578 | `(i32) -> (i32)` |
| `OE1R` | func | 2357 | `(i32 i32) -> ()` |
| `j1Sf` | func | 693 | `(i32 i32) -> (i32)` |
| `L08V` | func | 2615 | `(i32) -> (i32)` |
| `vrKX` | func | 2112 | `(i32 f64 f64 f64) -> (i32)` |
| `ZCDd` | func | 955 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kGLg` | func | 3097 | `(i32 i32) -> ()` |
| `hxZV` | func | 2647 | `(i32 i32) -> ()` |
| `Eh0W` | func | 704 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DAzn` | func | 1334 | `(i32) -> (i32)` |
| `ajxy` | func | 2583 | `(i32) -> (i32)` |
| `Su3e` | func | 3129 | `(i32) -> (i32 i32)` |
| `o41d` | func | 1880 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SaVX` | func | 1967 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 753 · max 753
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2034896, `i32` = i32.const 2035556

## Functions

- 3,034 bodies · 4,296,824 code bytes · avg 1.4 KB
- instruction scan: 3,034 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 101 |
| <= 128 bytes | 257 |
| <= 256 bytes | 388 |
| <= 512 bytes | 716 |
| <= 1024 bytes | 606 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 193 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,090 | 89,519 | local.get×26371, i32.const×9958, i32.load×5653, local.set×4918, local.tee×4607 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 149 | 111,798 | 54,257 | local.get×15202, i32.const×6393, i32.add×3129, local.set×3000, i32.load×2989 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,168 | 25,572 | local.get×7508, i32.const×3326, local.set×1402, i32.add×1309, i32.load×1272 |
| 3 | `(i32 i32) -> ()` | 105 | 36,498 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,738 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32) -> (i32)` | 72 | 24,500 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32) -> ()` | 15 | 19,619 | 9,342 | local.get×2324, i32.load×1216, local.tee×980, i32.const×914, end×667 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> ()` | 66 | 18,830 | 8,563 | local.get×2426, i32.const×1127, i32.load×514, i32.add×395, local.tee×393 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,923 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 25 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,803 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 216 | `(i32 i32) -> ()` | 10 | 32,283 | 15,580 | local.get×5508, i32.load×1508, i32.const×1186, end×982, i32.add×885 |
| 238 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 768 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1666 | `(i32 i32) -> (i32)` | 179 | 53,758 | 19,435 | local.get×6476, i32.const×2531, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2092 | `(i32 i32) -> ()` | 111 | 39,745 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2715 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 2985 | `(i32 i32 i32 i32) -> ()` | 137 | 31,663 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3005 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 575,408 |
| `i32.const` | 240,458 |
| `local.tee` | 106,376 |
| `local.set` | 101,247 |
| `i32.load` | 99,535 |
| `i32.add` | 92,497 |
| `end` | 84,521 |
| `br_if` | 68,649 |
| `i32.store` | 49,031 |
| `block` | 39,523 |
| `i64.const` | 34,483 |
| `i64.store` | 34,295 |
| `if` | 32,503 |
| `call` | 31,209 |
| `i32.sub` | 26,166 |
| `i64.load` | 25,581 |
| `br` | 24,825 |
| `i32.eqz` | 20,902 |
| `select` | 18,252 |
| `i32.and` | 17,784 |
| `i32.shl` | 17,540 |
| `i32.ne` | 16,897 |
| `i32.load8_u` | 16,380 |
| `i32.eq` | 14,895 |
| `i32.store8` | 13,415 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,034/3,034 (degraded: 0)
