# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `c6caxy.bad429cd` · analyzed 2026-12-08T00:22:03+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.f23d619d1d49bb98e81a.wasm
> 6,198,671 bytes (5.9 MB) · sha256 `4539871ee86ed113…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,870,844 → 6,198,671 bytes (+327,827)
- defined functions 3,084 → 3,123
- code bytes 4,283,329 → 4,350,822
- data bytes 1,534,586 → 1,787,206
- name-section module id `523330a5bcda7b29.11391` → `071ed3ec5757780e.11458`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtarge`; `line-batch-front-underwaterline-batch-instancecolour-underwa`; `mesh-000000403c2-underwatermesh-00000040801-underwatermesh-0`; `mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-0`; `mesh-04408040052-array-free-underwatermesh-04448040052-array`; `mesh-10000c08040053-underwatermesh-10000c48040053-underwater`
- removed embedded strings: `        lightLevels = vec4(((packed_x - (16.0 * floor((packe`; `        lightLevels_1 = vec4(((packed_x - (16.0 * floor((pac`; `    MeshIo_mesh_0044d000053_l7_x input_x = MeshIo_mesh_0044d`; `    MeshIo_mesh_0044d040073_l7_x input_x = MeshIo_mesh_0044d`; `    MeshIo_mesh_400044d000053_l7_x input_x = MeshIo_mesh_400`; `    MeshIo_mesh_general_atlas input_x = MeshIo_mesh_general_`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,123 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,350,822 (4.1 MB) |
| Total local variables | 33,458 |
| Instructions (scanable bodies) | 2,036,468 |
| Data segments / bytes | 5,380 / 1,787,206 |
| Element segments / entries | 1 / 773 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `071ed3ec5757780e.11458` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,631 | 190 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,187 | 3123 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,553 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,356,566 | 3123 |
| 11 | data | 1,830,611 | 5380 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `iJ9M.SdIs` | memory | `[128..14648]` |
| 0 | `iJ9M.e2Lo` | func | `(i32) -> (f64)` |
| 1 | `iJ9M.x1U9` | func | `() -> (i32)` |
| 2 | `iJ9M.jWDE` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `iJ9M.GWdR` | func | `(i32) -> ()` |
| 4 | `iJ9M.Abqj` | func | `(i32 i32) -> (i32)` |
| 5 | `iJ9M.MJxs` | func | `(i32) -> (i32)` |
| 6 | `iJ9M.QKT3` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `iJ9M.Prcj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `iJ9M.hEXU` | func | `(i32) -> (i32)` |
| 9 | `iJ9M.KZ50` | func | `(i32 i32) -> ()` |
| 10 | `iJ9M.K2Qb` | func | `(i32 i32) -> ()` |
| 11 | `iJ9M.OWd5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `iJ9M.DHfc` | func | `(i32 i32) -> (i32)` |
| 13 | `iJ9M.cCs0` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `iJ9M.fGXl` | func | `(i32) -> (i32)` |
| 15 | `iJ9M.BWY1` | func | `(i32 i32) -> (i32)` |
| 16 | `iJ9M.qBX8` | func | `(i32 i32) -> (i32)` |
| 17 | `iJ9M.kY6I` | func | `(i32 i32) -> ()` |
| 18 | `iJ9M.iNsg` | func | `(i32) -> (i32)` |
| 19 | `iJ9M.aD0z` | func | `(i32) -> (i32)` |
| 20 | `iJ9M.hhFs` | func | `(i32) -> (i32)` |
| 21 | `iJ9M.LfeK` | func | `(i32) -> ()` |
| 22 | `iJ9M.MWmm` | func | `(i32 i32) -> ()` |
| 23 | `iJ9M.Yizn` | func | `(i32 i32) -> ()` |
| 24 | `iJ9M.hubg` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `iJ9M.OwRX` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `iJ9M.ZUdl` | func | `(i32 i32) -> (i32)` |
| 27 | `iJ9M.DCSn` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `iJ9M.ousd` | func | `(i32) -> (i32)` |
| 29 | `iJ9M.hhAo` | func | `() -> (f64)` |
| 30 | `iJ9M.vNz7` | func | `(i32 i32) -> ()` |
| 31 | `iJ9M.uEck` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `iJ9M.h7Br` | func | `(i32) -> (i32)` |
| 33 | `iJ9M.lJF7` | func | `(i32) -> (i32)` |
| 34 | `iJ9M.O6Gi` | func | `(i32) -> (i32)` |
| 35 | `iJ9M.sZbU` | func | `(i32 i32) -> (i32)` |
| 36 | `iJ9M.ETfe` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `iJ9M.oDSq` | func | `(i32) -> (i32)` |
| 38 | `iJ9M.e4s8` | func | `(i32 i32) -> ()` |
| 39 | `iJ9M.V01V` | func | `(i32 i32) -> (i32)` |
| 40 | `iJ9M.UtK0` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `iJ9M.xLJe` | func | `(i32) -> (i32)` |
| 42 | `iJ9M.Aqoj` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `iJ9M.V1NU` | func | `(i32) -> (i32)` |
| 44 | `iJ9M.TOl4` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `iJ9M.nroE` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `iJ9M.tN64` | func | `(i32) -> ()` |
| 47 | `iJ9M.PewG` | func | `(i32 i32 i32) -> ()` |
| 48 | `iJ9M.x9j1` | func | `(i32 i32 i32) -> ()` |
| 49 | `iJ9M.idR4` | func | `(i32 i32 i32) -> ()` |
| 50 | `iJ9M.zW8P` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `iJ9M.kPP2` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `iJ9M.k2tA` | func | `(i32 i32) -> ()` |
| 53 | `iJ9M.KI3N` | func | `(i32 i32) -> ()` |
| 54 | `iJ9M.czEQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `iJ9M.CkC4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `iJ9M.ZiIP` | func | `(i32 f32 f32) -> ()` |
| 57 | `iJ9M.MBnz` | func | `(i32 f32 f32) -> ()` |
| 58 | `iJ9M.Hhxw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `iJ9M.iAyP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `iJ9M.GHsx` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `iJ9M.iqtq` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `iJ9M.qVKx` | func | `(i32 i32 i32) -> ()` |
| 63 | `iJ9M.H1ow` | func | `(i32 i32 i32) -> ()` |
| 64 | `iJ9M.xdsK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `iJ9M.SUMn` | func | `(i32 i32 i32) -> ()` |
| 66 | `iJ9M.CQ8d` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `iJ9M.Bgl2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `iJ9M.LDs9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `iJ9M.kVqO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `iJ9M.pynM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `iJ9M.Oy0m` | func | `(i32) -> (i32)` |
| 72 | `iJ9M.upV8` | func | `(i32) -> ()` |
| 73 | `iJ9M.R8fG` | func | `(i32) -> ()` |
| 74 | `iJ9M.wJJk` | func | `(i32) -> ()` |
| 75 | `iJ9M.NnKX` | func | `(i32) -> (i32)` |
| 76 | `iJ9M.oM22` | func | `(i32 i32) -> (i32)` |
| 77 | `iJ9M.Wr1O` | func | `(i32 i32 i32) -> (i32)` |
| 78 | `iJ9M.pmMJ` | func | `(i32 i32 i32) -> ()` |
| 79 | `iJ9M.XiUY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 80 | `iJ9M.kOd1` | func | `() -> (f64)` |
| 81 | `iJ9M.Tf14` | func | `() -> (f64)` |
| 82 | `iJ9M.xcnc` | func | `(i32 i32) -> ()` |
| 83 | `iJ9M.HrdN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 84 | `iJ9M.eneh` | func | `(i32 i32 i32) -> (i32)` |
| 85 | `iJ9M.G0il` | func | `(i32 i32 i32) -> ()` |
| 86 | `iJ9M.YHDZ` | func | `(i32 i32 i32) -> ()` |
| 87 | `iJ9M.SMZN` | func | `(i32 i32) -> ()` |
| 88 | `iJ9M.BLxW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `iJ9M.rlzS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `iJ9M.ilyF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `iJ9M.Edqk` | func | `(i32 i32) -> ()` |
| 92 | `iJ9M.yo8S` | func | `(i32 i32) -> ()` |
| 93 | `iJ9M.VhhI` | func | `(i32) -> (i32)` |
| 94 | `iJ9M.iq53` | func | `(i32 i32 i32) -> ()` |
| 95 | `iJ9M.caZ7` | func | `(i32 i32 i32) -> ()` |
| 96 | `iJ9M.GTNi` | func | `(i32) -> (i32)` |
| 97 | `iJ9M.imHk` | func | `(i32) -> (i32)` |
| 98 | `iJ9M.d6iU` | func | `(i32 i32) -> ()` |
| 99 | `iJ9M.hZMt` | func | `(i32 i32) -> ()` |
| 100 | `iJ9M.uBDu` | func | `(i32 i32) -> ()` |
| 101 | `iJ9M.W4fp` | func | `(i32 i32) -> ()` |
| 102 | `iJ9M.xxrQ` | func | `(i32 i32 i32) -> ()` |
| 103 | `iJ9M.qEg6` | func | `(i32 i32 i32) -> ()` |
| 104 | `iJ9M.WI7x` | func | `(i32 i32 f32) -> ()` |
| 105 | `iJ9M.QBJ6` | func | `(i32 i32 f32) -> ()` |
| 106 | `iJ9M.hiBI` | func | `(i32 i32 i32) -> ()` |
| 107 | `iJ9M.dNw6` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `iJ9M.RXgk` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `iJ9M.sXlP` | func | `(i32 i32) -> ()` |
| 110 | `iJ9M.rGQX` | func | `(i32 i32) -> ()` |
| 111 | `iJ9M.JYK7` | func | `(i32 i32) -> ()` |
| 112 | `iJ9M.nzO3` | func | `(i32 i32) -> ()` |
| 113 | `iJ9M.MwWC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 114 | `iJ9M.bSLl` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `iJ9M.hSo5` | func | `(i32 i32 i32) -> ()` |
| 116 | `iJ9M.cRzK` | func | `(i32 i32 i32) -> ()` |
| 117 | `iJ9M.UiBL` | func | `(i32 i32 i32 i32) -> ()` |
| 118 | `iJ9M.fwto` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 119 | `iJ9M.EeNr` | func | `(i32 i32) -> ()` |
| 120 | `iJ9M.d4Vf` | func | `(i32 i32) -> ()` |
| 121 | `iJ9M.VxZj` | func | `(i32 i32) -> (i32)` |
| 122 | `iJ9M.cyVA` | func | `(i32 i32) -> (i32)` |
| 123 | `iJ9M.CaCh` | func | `(i32 i32) -> ()` |
| 124 | `iJ9M.yJjf` | func | `(i32 i32) -> ()` |
| 125 | `iJ9M.ctAm` | func | `(i32) -> (i32)` |
| 126 | `iJ9M.gET4` | func | `(i32 i32) -> ()` |
| 127 | `iJ9M.kite` | func | `(i32 i32) -> ()` |
| 128 | `iJ9M.Tii8` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `iJ9M.X1H3` | func | `(i32 i32 i32) -> ()` |
| 130 | `iJ9M.wO6y` | func | `(i32 i32 i32) -> ()` |
| 131 | `iJ9M.DCp7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 132 | `iJ9M.aNHj` | func | `(i32 i32) -> ()` |
| 133 | `iJ9M.FGJ0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 134 | `iJ9M.rcrI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `iJ9M.DSWX` | func | `(i32 i32 i32) -> ()` |
| 136 | `iJ9M.v5z0` | func | `(i32 i32 i32) -> ()` |
| 137 | `iJ9M.JE90` | func | `(i32) -> ()` |
| 138 | `iJ9M.mw14` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `iJ9M.dfjO` | func | `(i32 i32 i32) -> ()` |
| 140 | `iJ9M.GLeM` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `iJ9M.KY07` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `iJ9M.O5UQ` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `iJ9M.g367` | func | `(i32 i32) -> ()` |
| 144 | `iJ9M.ZosW` | func | `(i32) -> (i32)` |
| 145 | `iJ9M.h6G0` | func | `(i32 i32) -> ()` |
| 146 | `iJ9M.xN9f` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `iJ9M.Ftmi` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `iJ9M.dKMh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `iJ9M.hVbX` | func | `(i32 i32) -> ()` |
| 150 | `iJ9M.koEw` | func | `(i32 i32) -> ()` |
| 151 | `iJ9M.GWqO` | func | `(i32 i32) -> ()` |
| 152 | `iJ9M.cpUp` | func | `(i32 i32) -> ()` |
| 153 | `iJ9M.vUh8` | func | `(i32) -> (i32)` |
| 154 | `iJ9M.xY8O` | func | `(i32) -> (i32)` |
| 155 | `iJ9M.EjMA` | func | `(i32) -> (i32)` |
| 156 | `iJ9M.dwQJ` | func | `(i32) -> (i32)` |
| 157 | `iJ9M.BixA` | func | `(i32) -> (i32)` |
| 158 | `iJ9M.C0gZ` | func | `(i32) -> (i32)` |
| 159 | `iJ9M.s3eq` | func | `() -> (i32)` |
| 160 | `iJ9M.ppca` | func | `() -> (i32)` |
| 161 | `iJ9M.veQq` | func | `() -> (i32)` |
| 162 | `iJ9M.G976` | func | `() -> (i32)` |
| 163 | `iJ9M.lsCN` | func | `(i32 i32) -> (i32)` |
| 164 | `iJ9M.SQtC` | func | `(i32) -> ()` |
| 165 | `iJ9M.B8dz` | func | `(i32 i32) -> (i32)` |
| 166 | `iJ9M.yNV7` | func | `(i32) -> (i32)` |
| 167 | `iJ9M.QXBr` | func | `(i32) -> (i32)` |
| 168 | `iJ9M.UDMX` | func | `(i32 i32) -> ()` |
| 169 | `iJ9M.pcIq` | func | `(i32) -> (i32)` |
| 170 | `iJ9M.NhmT` | func | `(i32 i32) -> ()` |
| 171 | `iJ9M.ZYE0` | func | `(i32) -> (i32)` |
| 172 | `iJ9M.ifjM` | func | `(i32) -> (i32)` |
| 173 | `iJ9M.liMp` | func | `(i32) -> ()` |
| 174 | `iJ9M.lflb` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `iJ9M.FHIq` | func | `(i32) -> (i32)` |
| 176 | `iJ9M.rXZJ` | func | `(i32) -> (i32)` |
| 177 | `iJ9M.LfQG` | func | `(i32 i32) -> (i32)` |
| 178 | `iJ9M.rSq7` | func | `(i32) -> ()` |
| 179 | `iJ9M.H1Dc` | func | `() -> (i32)` |
| 180 | `iJ9M.nufz` | func | `(i32 i32) -> (i32)` |
| 181 | `iJ9M.irzH` | func | `(i32 i32) -> ()` |
| 182 | `iJ9M.ziBu` | func | `(i32 i32) -> ()` |
| 183 | `iJ9M.VfHR` | func | `(i32) -> (i32)` |
| 184 | `iJ9M.Pk0h` | func | `(i32 i32) -> (i32)` |
| 185 | `iJ9M.WqlI` | func | `(i32) -> ()` |
| 186 | `iJ9M.fe5j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `iJ9M.tuUR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `iJ9M.qJiz` | func | `(i32 i32) -> ()` |
| 189 | `iJ9M.rmS5` | func | `(i32 i32) -> ()` |
| 190 | `iJ9M.KEKT` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `iJ9M.XSm6` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `iJ9M.CEF7` | func | `(i32 f32) -> ()` |
| 193 | `iJ9M.ah1u` | func | `(i32 f32) -> ()` |
| 194 | `iJ9M.imRv` | func | `(i32 i32) -> ()` |
| 195 | `iJ9M.O5BP` | func | `(i32 i32) -> ()` |
| 196 | `iJ9M.fqAn` | func | `(i32) -> (i32)` |
| 197 | `iJ9M.wQQa` | func | `(i32) -> (i32)` |
| 198 | `iJ9M.gVpc` | func | `(i32) -> (i32)` |
| 199 | `iJ9M.NJlS` | func | `(i32) -> (i32)` |
| 200 | `iJ9M.Th6Z` | func | `(i32 i32 i32) -> ()` |
| 201 | `iJ9M.qESb` | func | `(i32 i32 i32) -> ()` |
| 202 | `iJ9M.T0az` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `iJ9M.g6tC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `iJ9M.nmkp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `iJ9M.KLSs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `iJ9M.yZGg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `iJ9M.Tih1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `iJ9M.BwGO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `iJ9M.lKAJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `iJ9M.DZOH` | func | `(i32) -> (i32)` |
| 211 | `iJ9M.jMuQ` | func | `(i32) -> (i32)` |
| 212 | `iJ9M.zxag` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `iJ9M.Axf1` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `iJ9M.wXEY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `iJ9M.cTCU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `iJ9M.y9BI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `iJ9M.Nmqy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `iJ9M.Z5Ve` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `iJ9M.RQkD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `iJ9M.k90S` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `iJ9M.LRY3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `iJ9M.AIqg` | func | `(i32 i32 i32) -> ()` |
| 223 | `iJ9M.rwE7` | func | `(i32 i32 i32) -> ()` |
| 224 | `iJ9M.Dozj` | func | `(i32 i32) -> ()` |
| 225 | `iJ9M.LJ5L` | func | `(i32 i32) -> ()` |
| 226 | `iJ9M.Mas5` | func | `(i32 i32) -> ()` |
| 227 | `iJ9M.MogG` | func | `(i32 i32) -> ()` |
| 228 | `iJ9M.LevS` | func | `(i32 i32) -> ()` |
| 229 | `iJ9M.yOtT` | func | `(i32 i32) -> ()` |
| 230 | `iJ9M.Ei4t` | func | `(i32 f32 f32) -> ()` |
| 231 | `iJ9M.SjcZ` | func | `(i32 f32 f32) -> ()` |
| 232 | `iJ9M.dOGz` | func | `(i32 i32) -> ()` |
| 233 | `iJ9M.AXfD` | func | `(i32 i32) -> ()` |
| 234 | `iJ9M.DBiU` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `iJ9M.xBsv` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `iJ9M.afse` | func | `(i32 i32 i32) -> ()` |
| 237 | `iJ9M.ZTHp` | func | `(i32) -> (i32)` |
| 238 | `iJ9M.tMQW` | func | `(i32) -> (i32)` |
| 239 | `iJ9M.JaIr` | func | `(i32 i32) -> ()` |
| 240 | `iJ9M.lAwz` | func | `(i32 i32) -> ()` |
| 241 | `iJ9M.htAb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `iJ9M.V6mY` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `iJ9M.UIAF` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `iJ9M.SpvN` | func | `(i32 i32 i32) -> ()` |
| 245 | `iJ9M.vcPs` | func | `(i32 i32 i32) -> ()` |
| 246 | `iJ9M.Fvsm` | func | `(i32 i32 i32) -> ()` |
| 247 | `iJ9M.CmIq` | func | `(i32 i32 i32) -> ()` |
| 248 | `iJ9M.L0I7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `iJ9M.MdJU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `iJ9M.Fe6b` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `iJ9M.HjNB` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `iJ9M.iqmw` | func | `(i32) -> (i32)` |
| 253 | `iJ9M.UjUL` | func | `(i32) -> (i32)` |
| 254 | `iJ9M.QIQ1` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `iJ9M.treL` | func | `(i32 i32) -> ()` |
| 256 | `iJ9M.diV4` | func | `(i32 i32) -> ()` |
| 257 | `iJ9M.lolP` | func | `(i32 i32) -> (i32)` |
| 258 | `iJ9M.brJP` | func | `(i32 i32) -> (i32)` |
| 259 | `iJ9M.w0Kr` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `iJ9M.WzHb` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `iJ9M.F3nb` | func | `(i32 i32) -> ()` |
| 262 | `iJ9M.L3UN` | func | `(i32 i32) -> ()` |
| 263 | `iJ9M.zlLa` | func | `(i32) -> (i32)` |
| 264 | `iJ9M.yTNd` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `iJ9M.sx5H` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `iJ9M.dtwI` | func | `(i32) -> ()` |
| 267 | `iJ9M.LatA` | func | `(i32 i32) -> ()` |
| 268 | `iJ9M.Sa1E` | func | `(i32 i32) -> ()` |
| 269 | `iJ9M.y6jP` | func | `(i32 i32) -> ()` |
| 270 | `iJ9M.Isvg` | func | `(i32 i32) -> ()` |
| 271 | `iJ9M.bVyb` | func | `(i32 i32) -> ()` |
| 272 | `iJ9M.A9HS` | func | `(i32 i32) -> ()` |
| 273 | `iJ9M.ppxA` | func | `(i32 i32) -> ()` |
| 274 | `iJ9M.Kl4L` | func | `(i32 i32) -> ()` |
| 275 | `iJ9M.vmM1` | func | `(i32) -> (i32)` |
| 276 | `iJ9M.k2YA` | func | `(i32) -> (i32)` |
| 277 | `iJ9M.Vn3P` | func | `(i32) -> (i32)` |
| 278 | `iJ9M.hbCc` | func | `(i32) -> (i32)` |
| 279 | `iJ9M.ZRHY` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `iJ9M.zFRT` | func | `(i32) -> ()` |
| 281 | `iJ9M.E1iv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `iJ9M.vgc2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `iJ9M.Fvry` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `iJ9M.H9Xt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `iJ9M.GY0U` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `iJ9M.XE8p` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `iJ9M.KaH9` | func | `(i32) -> (i32)` |
| 288 | `iJ9M.yoUl` | func | `(i32) -> (i32)` |
| 289 | `iJ9M.fmD0` | func | `(i32 i32) -> ()` |
| 290 | `iJ9M.Eq3x` | func | `(i32) -> ()` |
| 291 | `iJ9M.pid1` | func | `(i32 i32) -> ()` |
| 292 | `iJ9M.WEOb` | func | `(i32) -> (i32)` |
| 293 | `iJ9M.YvKp` | func | `(i32 i32) -> (i32)` |
| 294 | `iJ9M.q8FE` | func | `(i32 i32) -> (i32)` |
| 295 | `iJ9M.zfZG` | func | `(i32 i32) -> (i32)` |
| 296 | `iJ9M.lulw` | func | `(f64) -> (i32)` |
| 297 | `iJ9M.Leag` | func | `(i32 i32) -> (i32)` |
| 298 | `iJ9M.vQ7s` | func | `(i32 i32) -> (i32)` |
| 299 | `iJ9M.M2Ot` | func | `(i32 i32) -> (i32)` |
| 300 | `iJ9M.Rqyy` | func | `(i32 i32) -> (i32)` |
| 301 | `iJ9M.JM2e` | func | `(i32 i32) -> (i32)` |
| 302 | `iJ9M.TIJy` | func | `(i32 i32) -> (i32)` |
| 303 | `iJ9M.jNpb` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `dyyR` | func | 1417 | `(i32 i32 i32) -> (i32)` |
| `nUoB` | func | 1357 | `(i32) -> (i32)` |
| `cFAz` | func | 3178 | `(i32 i32) -> (i32)` |
| `P66C` | func | 1582 | `(i32 i32 i32 i32) -> (i32)` |
| `XdHc` | func | 935 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `RRrh` | func | 2647 | `(i32) -> (f64)` |
| `lNov` | func | 1808 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `oDMf` | func | 2633 | `(i32 i32) -> ()` |
| `wzTw` | func | 2971 | `(i32) -> (i32)` |
| `R61P` | func | 779 | `(i32 i32 i32 i32) -> (i32)` |
| `C0UM` | func | 1365 | `(i32) -> (i32)` |
| `QaA2` | func | 1613 | `(i32 i32) -> (i32)` |
| `yNPZ` | func | 3233 | `(i32) -> (i32 i32)` |
| `k14I` | func | 2498 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `R9i9` | func | 1470 | `(i32 f64 f64) -> (i32)` |
| `ll4j` | func | 3245 | `() -> (i32 i32)` |
| `WyRH` | func | 1578 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JRwe` | func | 1235 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ulrh` | func | 3218 | `(i32 i32) -> (i32 i32)` |
| `xoqr` | func | 3334 | `(i32 i32 i32) -> ()` |
| `SRiL` | func | 1534 | `() -> (i32)` |
| `KOo4` | func | 2680 | `(i32 i32) -> (i32)` |
| `EWK2` | func | 2690 | `(i32) -> (i32)` |
| `ZPRi` | func | 1938 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `GFzg` | func | 720 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kM26` | func | 2634 | `(i32) -> (i32)` |
| `Tvse` | func | 1676 | `(i32 i32) -> (i32)` |
| `Voz0` | func | 2121 | `(i32 i32) -> ()` |
| `qbO0` | func | 1855 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UpcC` | func | 2846 | `(i32 i32) -> ()` |
| `jKGF` | func | 3221 | `(i32 i32) -> (i32 i32)` |
| `nm32` | func | 2292 | `(i32 f64) -> (i32)` |
| `gJyk` | func | 3157 | `() -> ()` |
| `MdsA` | func | 2723 | `(i32 i32) -> ()` |
| `kAFL` | func | 1924 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ZT8l` | func | 3247 | `() -> (i32 i32)` |
| `VRRG` | func | 2420 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `WlyQ` | func | 3342 | `() -> ()` |
| `Ng7O` | func | 3270 | `(i32 i32 i32 i32) -> ()` |
| `eezN` | func | 1933 | `() -> (i32)` |
| `iV5O` | func | 2083 | `(i32 i32 i32 i32) -> ()` |
| `W946` | func | 2451 | `(i32 i32) -> ()` |
| `Tjs9` | func | 2146 | `(i32 f64) -> (i32)` |
| `ynRb` | func | 744 | `(i32) -> (i32)` |
| `bDI1` | func | 2654 | `(i32) -> (i32)` |
| `WtV2` | func | 3387 | `() -> (f64)` |
| `RxlA` | func | 3341 | `(i32) -> ()` |
| `E27u` | func | 2507 | `(i32 i32) -> (i32)` |
| `J01Z` | global | 2 | `` |
| `aAOy` | func | 1496 | `(i32 i32) -> (i32)` |
| `Hj30` | func | 2542 | `(i32 i32) -> (i32)` |
| `mgiM` | func | 2670 | `(i32) -> (i32)` |
| `irkN` | func | 2651 | `(i32) -> (i32)` |
| `PP75` | func | 804 | `(i32 i32 i32) -> (i32)` |
| `eh16` | func | 3416 | `() -> (i32)` |
| `ilhY` | func | 3234 | `(i32) -> (i32 i32)` |
| `CaKA` | func | 2679 | `(i32) -> (i32)` |
| `JUx1` | func | 753 | `(i32 i32) -> (i32)` |
| `W1rz` | global | 1 | `` |
| `ScPk` | func | 1469 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hAY5` | func | 1284 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `QWmS` | func | 2668 | `(i32) -> (i32)` |
| `Ihdv` | func | 2778 | `() -> (i32)` |
| `MnAA` | func | 1529 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `gGFA` | func | 1339 | `(i32 i32 i32) -> ()` |
| `l31T` | func | 455 | `(i32 f64 i32) -> (i32)` |
| `qpn9` | func | 2006 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Ljx7` | func | 3234 | `(i32) -> (i32 i32)` |
| `yzh1` | func | 896 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `huPS` | func | 2478 | `(i32 i32 i32 i32) -> ()` |
| `kaK8` | func | 3415 | `() -> (i32)` |
| `NiZx` | func | 1614 | `(i32 i32) -> (i32)` |
| `mVi7` | func | 966 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `l1Zt` | func | 2305 | `(i32 i32) -> (i32)` |
| `eSKs` | func | 2653 | `(i32) -> (i32)` |
| `g11t` | func | 2655 | `(i32) -> (i32)` |
| `Jp70` | func | 2963 | `(i32) -> (i32)` |
| `LUyr` | func | 2669 | `(i32 i32) -> ()` |
| `Om0U` | func | 3391 | `(i32) -> (i32)` |
| `odZz` | func | 2667 | `(i32) -> (i32)` |
| `oaFW` | func | 2210 | `(i32 i32) -> (i32)` |
| `IMFk` | func | 1765 | `(i32) -> ()` |
| `kBqR` | func | 742 | `(f64) -> (f64)` |
| `JsbU` | func | 1868 | `(i32 i32) -> (i32)` |
| `eHVe` | func | 3246 | `() -> (i32 i32)` |
| `LbEC` | func | 2650 | `(i32) -> (i32)` |
| `WQz2` | func | 2603 | `(i32) -> (i32)` |
| `PCUL` | func | 1955 | `(i32 i32 i32 i32) -> (i32)` |
| `gOCf` | func | 1290 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `gWGg` | func | 603 | `(i32 i32 i32) -> (i32)` |
| `ti6B` | func | 3219 | `(i32 i32) -> (i32 i32)` |
| `KK1K` | func | 3223 | `(i32 i32) -> (i32 i32)` |
| `DJNJ` | func | 1378 | `(i32 i32) -> (i32)` |
| `vxyI` | func | 2489 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `Sspl` | func | 2681 | `(i32 i32) -> (i32)` |
| `SvSJ` | func | 3232 | `(i32) -> (i32 i32)` |
| `zKPf` | func | 2663 | `(i32 i32) -> ()` |
| `h2sU` | func | 2737 | `(i32) -> ()` |
| `kWcc` | func | 3392 | `(i32) -> ()` |
| `EPCN` | func | 2361 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `x6kW` | func | 3279 | `(i32 i32) -> ()` |
| `NWtL` | func | 2553 | `(i32 i32 i32 i32) -> (i32)` |
| `AhT8` | func | 1171 | `(i32 i32) -> (i32)` |
| `VD1e` | func | 3006 | `(i32) -> ()` |
| `UELc` | func | 1601 | `(i32 i32) -> (i32)` |
| `gRfj` | func | 2689 | `(i32) -> (i32)` |
| `NsqN` | func | 936 | `(i32 i32) -> (i32)` |
| `TUbm` | func | 1285 | `(i32 i32 i32 i32) -> (i32)` |
| `pUAW` | func | 3231 | `(i32) -> (i32 i32)` |
| `Gwiq` | func | 1399 | `(i32) -> ()` |
| `Cxsv` | func | 708 | `(i32 i32) -> (i32)` |
| `BwvV` | func | 2664 | `(i32) -> ()` |
| `c3lF` | func | 3220 | `(i32 i32) -> (i32 i32)` |
| `Zwv9` | func | 2755 | `(i32) -> ()` |
| `gKL8` | func | 1588 | `(i32 i32) -> (i32)` |
| `APw7` | func | 2777 | `(i32 i32) -> ()` |
| `w6v6` | func | 2505 | `(i32 i32) -> (i32)` |
| `hwak` | func | 2336 | `(i32 i32) -> (i32)` |
| `ahDs` | func | 2857 | `(i32 i32) -> ()` |
| `mcfi` | func | 1316 | `(i32 i32) -> (i32)` |
| `ttGh` | func | 3028 | `(i32) -> (i32)` |
| `vIM4` | func | 1625 | `(i32 i32 i32) -> (i32)` |
| `jbjQ` | func | 3306 | `() -> (i32)` |
| `FtYK` | func | 2421 | `(i32 f64) -> (i32)` |
| `kpNF` | func | 3211 | `(i32 i32 i32) -> (i32 i32)` |
| `PoCd` | func | 2738 | `() -> (i32)` |
| `OMSH` | func | 666 | `(i32 i32) -> (i32)` |
| `ql7W` | func | 2582 | `(i32) -> (i32)` |
| `rpGa` | func | 2064 | `(i32) -> (i32)` |
| `S6Wq` | func | 2082 | `(i32) -> (i32)` |
| `fAOr` | func | 1403 | `(i32 i32) -> (i32)` |
| `MFJe` | func | 3350 | `(i32) -> ()` |
| `Kk2u` | func | 2688 | `(i32) -> (i32)` |
| `Y7WT` | func | 2652 | `(i32) -> (i32)` |
| `wPlq` | func | 1616 | `(i32 f64) -> (f64)` |
| `qLUo` | func | 1646 | `(i32 i32 i32 i32) -> (i32)` |
| `IAxJ` | func | 3212 | `(i32 i32 i32) -> (i32 i32)` |
| `QLjq` | func | 2649 | `(i32) -> (i32)` |
| `wx5H` | func | 1689 | `(i32 i32) -> ()` |
| `kfdx` | func | 2504 | `(i32 i32) -> (i32)` |
| `qJpE` | func | 3184 | `(i32 i32 i32 i32) -> (i32)` |
| `e6OL` | func | 1562 | `(i32 i32 i32 i32) -> ()` |
| `vUK4` | func | 2648 | `(i32) -> (i32)` |
| `uDak` | func | 2995 | `(i32) -> (i32)` |
| `wmIc` | func | 3191 | `(i32 i32) -> ()` |
| `tNY4` | func | 956 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `jmyg` | func | 630 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `r2co` | func | 1734 | `(i32 i32 i32 i32) -> (i32)` |
| `VAgT` | func | 2656 | `(i32) -> (i32)` |
| `vtcG` | func | 2015 | `(i32) -> ()` |
| `ELbp` | func | 1979 | `(i32 i32 f64 f64 f64) -> ()` |
| `mdwU` | func | 1477 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `uXcz` | func | 1338 | `(i32 i32 i32) -> (i32)` |
| `iQuE` | func | 3222 | `(i32 i32) -> (i32 i32)` |
| `GqLF` | func | 2506 | `(i32 i32) -> (i32)` |
| `Ftkp` | func | 2183 | `(i32 i32) -> ()` |
| `RSLn` | func | 3235 | `(i32) -> (i32 i32)` |
| `MDH4` | func | 2163 | `(i32 f64 f64 f64) -> (i32)` |
| `vnoP` | func | 2983 | `(i32) -> (i32)` |
| `YoG5` | func | 1987 | `(i32 i32) -> ()` |
| `OUz2` | func | 2267 | `(i32) -> (i32)` |
| `xnpU` | func | 1998 | `(i32 i32) -> (i32)` |
| `qiKW` | func | 1693 | `(i32 f64 f64 f64) -> (i32)` |
| `fZqT` | func | 1172 | `(i32 i32) -> ()` |
| `dWjE` | func | 3278 | `(i32 i32 i32) -> ()` |
| `aPPC` | func | 1850 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XMzG` | func | 1539 | `(i32) -> (i32)` |
| `vScG` | func | 3217 | `(i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 774 · max 774
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3020272, `i32` = i32.const 3020932

## Functions

- 3,123 bodies · 4,350,822 code bytes · avg 1.4 KB
- instruction scan: 3,123 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 162 |
| <= 64 bytes | 116 |
| <= 128 bytes | 266 |
| <= 256 bytes | 406 |
| <= 512 bytes | 736 |
| <= 1024 bytes | 630 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 102 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,982 | 89,881 | local.get×26491, i32.const×9933, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,224 | 52,843 | local.get×14831, i32.const×6263, i32.add×3109, local.set×2982, i32.load×2953 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 61,319 | 27,806 | local.get×8117, i32.const×3493, local.set×1503, i32.add×1352, i32.load×1306 |
| 3 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,974 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,702 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 19,902 | 9,481 | local.get×2360, i32.load×1227, local.tee×998, i32.const×926, end×669 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 66 | 19,962 | 9,067 | local.get×2546, i32.const×1189, i32.load×537, i32.add×420, local.tee×417 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,785 | 9,208 | local.get×2882, i32.const×1010, local.set×606, i32.load×452, i32.add×409 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,003 | 8,945 | local.get×2512, i32.const×1123, local.set×437, local.tee×384, i32.load×384 |
| 19 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 20 | `(i32) -> ()` | 78 | 20,187 | 9,395 | local.get×2605, i32.const×1112, i32.add×573, local.tee×514, local.set×493 |
| 22 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 153 | 29,933 | 13,882 | local.get×3981, i32.const×1520, local.set×774, i32.load×743, br_if×697 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,865 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 214 | `(i32 i32) -> ()` | 10 | 34,011 | 16,418 | local.get×5815, i32.load×1598, i32.const×1231, end×1038, i32.add×930 |
| 238 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 762 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1694 | `(i32 i32) -> (i32)` | 180 | 55,659 | 20,117 | local.get×6700, i32.const×2595, i64.store×1989, i64.load×1104, i64.const×1100 |
| 2136 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2788 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 3073 | `(i32 i32 i32 i32) -> ()` | 135 | 27,247 | 12,381 | local.get×3655, i32.const×1375, local.tee×635, br_if×594, local.set×578 |
| 3091 | `(i32 i32) -> ()` | 146 | 34,551 | 15,350 | local.get×4314, i32.const×2003, local.set×815, local.tee×745, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatD2D2ArrayCubeD3Some..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 581,007 |
| `i32.const` | 243,256 |
| `local.tee` | 105,602 |
| `local.set` | 102,379 |
| `i32.load` | 101,192 |
| `i32.add` | 93,263 |
| `end` | 85,804 |
| `br_if` | 70,018 |
| `i32.store` | 50,166 |
| `block` | 40,358 |
| `i64.store` | 35,187 |
| `i64.const` | 34,611 |
| `if` | 32,913 |
| `call` | 32,204 |
| `i64.load` | 26,070 |
| `i32.sub` | 25,907 |
| `br` | 25,238 |
| `i32.eqz` | 21,481 |
| `i32.and` | 17,951 |
| `select` | 17,598 |
| `i32.shl` | 17,440 |
| `i32.ne` | 17,202 |
| `i32.load8_u` | 17,164 |
| `i32.eq` | 15,406 |
| `i32.store8` | 13,860 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,123/3,123 (degraded: 0)
