# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `kqlyxh.90a31328` · analyzed 2026-12-17T00:52:25+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.dc01a88d32f45d1cf7f6.wasm
> 6,560,526 bytes (6.3 MB) · sha256 `ed364299d45d7fd0…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,462,528 → 6,560,526 bytes (+97,998)
- defined functions 3,200 → 3,265
- code bytes 4,449,668 → 4,542,524
- data bytes 1,947,125 → 1,943,870
- name-section module id `3dddc27d7e960548.11662` → `07ea8d8bd3b151e7.11823`
- export signatures: +1 × `(i32) -> (i32)`; +1 × `(i32 i32 i32) -> (i32 i32 i32)`; +1 × `() -> (i32 i32)`
- export identifiers rotated by the obfuscator: 1/180 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `mesh-004a8020073-low-strict-model-Placedmesh-004a80b0053-low`; `mesh-10000c08040053-low-strict-model-Itemmesh-10000c48040053`; `mesh-3184000007f-low-strict-model-Placedmesh-1003080000007f-`; `mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d0`; `mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-ar`; `terrain-atlas1-anim-lit-packed-tex-low-strict-terrainterrain`
- removed embedded strings: `    MeshIo_mesh_general_entity input_x = MeshIo_mesh_general`; `    MeshIo_mesh_general_lifeform input_x = MeshIo_mesh_gener`; `    MeshIo_mesh_general_lifeform_fold input_x = MeshIo_mesh_`; `DEEJJJJJJHHHHEEEHHHHHHEDDDDDDDDDDDEEEEEEEEEEEEEEEEEEEEEEEEEE`; `FOGLIGHT0LIGHT1LIGHT2LIGHT3TWOSIDEDLIGHTINGNONUNIFORMSCALING`; `bloxdFragmentBlockPositionposition: vec3f, normal: vec3fblox`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,265 / 304 |
| Exports / imports | 180 / 305 |
| Code bytes (function bodies) | 4,542,524 (4.3 MB) |
| Total local variables | 34,558 |
| Instructions (scanable bodies) | 2,127,253 |
| Data segments / bytes | 6,982 / 1,943,870 |
| Element segments / entries | 1 / 808 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `07ea8d8bd3b151e7.11823` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,690 | 197 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,335 | 3265 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,441 | 180 |
| 9 | element | 1,623 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,548,532 | 3265 |
| 11 | data | 2,000,135 | 6982 |
| 0 | custom:name | 30 | — |

## Types

197 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `rI8f.mDd0` | memory | `[128..14648]` |
| 0 | `rI8f.ulHL` | func | `(i32) -> (f64)` |
| 1 | `rI8f.f8l6` | func | `(i32) -> (i32)` |
| 2 | `rI8f.eb9D` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `rI8f.ajcN` | func | `(i32) -> (i32)` |
| 4 | `rI8f.BmOn` | func | `(i32) -> ()` |
| 5 | `rI8f.DYqF` | func | `(i32 i32) -> ()` |
| 6 | `rI8f.HJzr` | func | `(i32 i32) -> ()` |
| 7 | `rI8f.lHgb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `rI8f.HWZm` | func | `(i32 i32) -> (i32)` |
| 9 | `rI8f.c7o1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `rI8f.MZlL` | func | `(i32 i32) -> (i32)` |
| 11 | `rI8f.dYAL` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `rI8f.a5Yo` | func | `(i32) -> (i32)` |
| 13 | `rI8f.if9p` | func | `(i32 i32) -> (i32)` |
| 14 | `rI8f.P9x1` | func | `(i32 i32) -> (i32)` |
| 15 | `rI8f.a0qk` | func | `(i32 i32) -> ()` |
| 16 | `rI8f.YlKM` | func | `(i32) -> (i32)` |
| 17 | `rI8f.iNr1` | func | `(i32) -> (i32)` |
| 18 | `rI8f.OFz3` | func | `(i32) -> (i32)` |
| 19 | `rI8f.cfOl` | func | `(i32) -> ()` |
| 20 | `rI8f.Pbs9` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `rI8f.acwj` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `rI8f.HA8a` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `rI8f.fEPV` | func | `(i32) -> ()` |
| 24 | `rI8f.bDYF` | func | `(i32 i32) -> ()` |
| 25 | `rI8f.geRq` | func | `(i32 i32) -> ()` |
| 26 | `rI8f.e7sO` | func | `(i32 i32) -> (i32)` |
| 27 | `rI8f.BffI` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `rI8f.SVs6` | func | `(i32) -> (i32)` |
| 29 | `rI8f.ju3y` | func | `(i32 i32) -> ()` |
| 30 | `rI8f.B9jU` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `rI8f.Dejc` | func | `(i32) -> (i32)` |
| 32 | `rI8f.A09r` | func | `(i32) -> (i32)` |
| 33 | `rI8f.T15j` | func | `(i32) -> (i32)` |
| 34 | `rI8f.XI0k` | func | `(i32 i32) -> (i32)` |
| 35 | `rI8f.cEwN` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `rI8f.FtUs` | func | `(i32) -> (i32)` |
| 37 | `rI8f.FD45` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `rI8f.HpAO` | func | `(i32) -> (i32)` |
| 39 | `rI8f.EyHk` | func | `(i32 i32) -> ()` |
| 40 | `rI8f.UBsC` | func | `(i32 i32) -> (i32)` |
| 41 | `rI8f.GC1E` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `rI8f.wRm3` | func | `(i32) -> (i32)` |
| 43 | `rI8f.cSw1` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `rI8f.WGYS` | func | `() -> (f64)` |
| 45 | `rI8f.Yg2m` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `rI8f.Rkat` | func | `() -> (i32)` |
| 47 | `rI8f.hcwX` | func | `(i32) -> ()` |
| 48 | `rI8f.vbGd` | func | `(i32) -> (i32)` |
| 49 | `rI8f.q7yt` | func | `(i32 i32 i32) -> ()` |
| 50 | `rI8f.No2I` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `rI8f.e9sA` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `rI8f.wSIU` | func | `(i32 i32) -> ()` |
| 53 | `rI8f.nlBP` | func | `(i32 i32) -> ()` |
| 54 | `rI8f.FmVS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `rI8f.Psfs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `rI8f.x88Z` | func | `(i32 f32 f32) -> ()` |
| 57 | `rI8f.rCOz` | func | `(i32 f32 f32) -> ()` |
| 58 | `rI8f.oney` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `rI8f.Gi65` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `rI8f.SIHV` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `rI8f.SiH1` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `rI8f.dKuR` | func | `(i32 i32 i32) -> ()` |
| 63 | `rI8f.p1TT` | func | `(i32 i32 i32) -> ()` |
| 64 | `rI8f.oXyn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `rI8f.okTR` | func | `(i32 i32 i32) -> ()` |
| 66 | `rI8f.A6Wn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `rI8f.b8X6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `rI8f.txM4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `rI8f.NbQC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `rI8f.Mgvd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `rI8f.QgOa` | func | `(i32) -> (i32)` |
| 72 | `rI8f.sSVg` | func | `(i32) -> ()` |
| 73 | `rI8f.r05D` | func | `(i32) -> ()` |
| 74 | `rI8f.CS8R` | func | `(i32) -> ()` |
| 75 | `rI8f.qD3D` | func | `(i32 i32) -> (i32)` |
| 76 | `rI8f.SER3` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `rI8f.YPgl` | func | `(i32 i32 i32) -> ()` |
| 78 | `rI8f.Ecsu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `rI8f.got9` | func | `() -> (f64)` |
| 80 | `rI8f.Dc2T` | func | `() -> (f64)` |
| 81 | `rI8f.FWh7` | func | `(i32 i32) -> ()` |
| 82 | `rI8f.NsLa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `rI8f.tEO2` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `rI8f.cFtx` | func | `(i32 i32 i32) -> ()` |
| 85 | `rI8f.HcNf` | func | `(i32 i32 i32) -> ()` |
| 86 | `rI8f.MQ5d` | func | `(i32 i32) -> ()` |
| 87 | `rI8f.P852` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `rI8f.tzEO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `rI8f.LpVz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `rI8f.ksv2` | func | `(i32 i32) -> ()` |
| 91 | `rI8f.Weii` | func | `(i32 i32) -> ()` |
| 92 | `rI8f.Uum5` | func | `(i32) -> (i32)` |
| 93 | `rI8f.LdKT` | func | `(i32 i32 i32) -> ()` |
| 94 | `rI8f.M0Tp` | func | `(i32 i32 i32) -> ()` |
| 95 | `rI8f.A1Fm` | func | `(i32) -> (i32)` |
| 96 | `rI8f.SNgI` | func | `(i32) -> (i32)` |
| 97 | `rI8f.nYeo` | func | `(i32 i32) -> ()` |
| 98 | `rI8f.vvOH` | func | `(i32 i32) -> ()` |
| 99 | `rI8f.bysg` | func | `(i32 i32) -> ()` |
| 100 | `rI8f.Ggcr` | func | `(i32 i32) -> ()` |
| 101 | `rI8f.CVv9` | func | `(i32 i32 i32) -> ()` |
| 102 | `rI8f.G2se` | func | `(i32 i32 i32) -> ()` |
| 103 | `rI8f.p0la` | func | `(i32 i32 f32) -> ()` |
| 104 | `rI8f.t41O` | func | `(i32 i32 f32) -> ()` |
| 105 | `rI8f.xPoH` | func | `(i32 i32 i32) -> ()` |
| 106 | `rI8f.Kyvx` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `rI8f.QgBv` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `rI8f.RxY9` | func | `(i32 i32) -> ()` |
| 109 | `rI8f.ha5h` | func | `(i32 i32) -> ()` |
| 110 | `rI8f.P1vJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `rI8f.BADt` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `rI8f.laGQ` | func | `(i32 i32 i32) -> ()` |
| 113 | `rI8f.MjDF` | func | `(i32 i32 i32) -> ()` |
| 114 | `rI8f.F4Co` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `rI8f.QDgV` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `rI8f.rVFs` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `rI8f.ooM5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `rI8f.M14r` | func | `(i32 i32) -> ()` |
| 119 | `rI8f.B9Xp` | func | `(i32 i32) -> ()` |
| 120 | `rI8f.BYw0` | func | `(i32 i32) -> (i32)` |
| 121 | `rI8f.GFmB` | func | `(i32 i32) -> (i32)` |
| 122 | `rI8f.jZ11` | func | `(i32) -> (i32)` |
| 123 | `rI8f.EPpj` | func | `(i32) -> (i32)` |
| 124 | `rI8f.P8Ij` | func | `(i32 i32) -> ()` |
| 125 | `rI8f.skzw` | func | `(i32 i32) -> ()` |
| 126 | `rI8f.r9Fe` | func | `(i32) -> (i32)` |
| 127 | `rI8f.LC4P` | func | `(i32) -> (i32)` |
| 128 | `rI8f.IoSR` | func | `(i32) -> (i32)` |
| 129 | `rI8f.a5hb` | func | `(i32 i32) -> ()` |
| 130 | `rI8f.VNfc` | func | `(i32 i32) -> ()` |
| 131 | `rI8f.zplN` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `rI8f.oURj` | func | `(i32 i32 i32) -> ()` |
| 133 | `rI8f.NZlV` | func | `(i32 i32 i32) -> ()` |
| 134 | `rI8f.gQ7L` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `rI8f.fsdi` | func | `(i32 i32) -> ()` |
| 136 | `rI8f.HnpJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `rI8f.xiDK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `rI8f.IJPD` | func | `(i32) -> ()` |
| 139 | `rI8f.gD15` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `rI8f.XNGp` | func | `(i32 i32 i32) -> ()` |
| 141 | `rI8f.bPC2` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `rI8f.OyLC` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `rI8f.BRbV` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `rI8f.ew6E` | func | `(i32 i32) -> ()` |
| 145 | `rI8f.HtmT` | func | `(i32) -> (i32)` |
| 146 | `rI8f.f2GS` | func | `(i32 i32) -> ()` |
| 147 | `rI8f.pP1O` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `rI8f.boro` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `rI8f.fXcf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `rI8f.vHag` | func | `(i32 i32) -> ()` |
| 151 | `rI8f.bOxi` | func | `(i32 i32) -> ()` |
| 152 | `rI8f.ejl5` | func | `(i32 i32) -> ()` |
| 153 | `rI8f.Trug` | func | `(i32 i32) -> ()` |
| 154 | `rI8f.BGL3` | func | `(i32) -> (i32)` |
| 155 | `rI8f.gApe` | func | `(i32) -> (i32)` |
| 156 | `rI8f.VDGw` | func | `(i32) -> (i32)` |
| 157 | `rI8f.bkBI` | func | `(i32) -> (i32)` |
| 158 | `rI8f.SEHX` | func | `(i32) -> (i32)` |
| 159 | `rI8f.MBBz` | func | `(i32) -> (i32)` |
| 160 | `rI8f.Uybs` | func | `() -> (i32)` |
| 161 | `rI8f.XzYz` | func | `() -> (i32)` |
| 162 | `rI8f.yfad` | func | `() -> (i32)` |
| 163 | `rI8f.pu0s` | func | `() -> (i32)` |
| 164 | `rI8f.RXNw` | func | `(i32 i32) -> (i32)` |
| 165 | `rI8f.MgrG` | func | `(i32) -> ()` |
| 166 | `rI8f.ZKoz` | func | `(i32 i32) -> (i32)` |
| 167 | `rI8f.akBh` | func | `(i32) -> (i32)` |
| 168 | `rI8f.yxVz` | func | `(i32) -> (i32)` |
| 169 | `rI8f.d8El` | func | `(i32 i32) -> ()` |
| 170 | `rI8f.S7oo` | func | `(i32) -> (i32)` |
| 171 | `rI8f.lLFF` | func | `(i32 i32) -> ()` |
| 172 | `rI8f.dKvL` | func | `(i32) -> (i32)` |
| 173 | `rI8f.Qt44` | func | `(i32) -> (i32)` |
| 174 | `rI8f.uNiE` | func | `(i32) -> ()` |
| 175 | `rI8f.bHVS` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `rI8f.JLxf` | func | `(i32) -> (i32)` |
| 177 | `rI8f.QcYg` | func | `(i32) -> (i32)` |
| 178 | `rI8f.Z2x6` | func | `(i32 i32) -> (i32)` |
| 179 | `rI8f.bguy` | func | `(i32) -> ()` |
| 180 | `rI8f.SRKk` | func | `(i32) -> (i32)` |
| 181 | `rI8f.qgPD` | func | `(i32 i32) -> (i32)` |
| 182 | `rI8f.TOkk` | func | `() -> (i32)` |
| 183 | `rI8f.xCsA` | func | `(i32 i32) -> (i32)` |
| 184 | `rI8f.Jd1s` | func | `(i32 i32) -> ()` |
| 185 | `rI8f.dzY6` | func | `(i32 i32) -> ()` |
| 186 | `rI8f.xtv3` | func | `(i32 i32) -> ()` |
| 187 | `rI8f.eijj` | func | `(i32 i32) -> ()` |
| 188 | `rI8f.JsgM` | func | `(i32 i32 i32) -> ()` |
| 189 | `rI8f.I5kX` | func | `(i32 i32 i32) -> ()` |
| 190 | `rI8f.qni8` | func | `(i32 i32) -> ()` |
| 191 | `rI8f.c6FP` | func | `(i32 i32) -> ()` |
| 192 | `rI8f.Icu6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `rI8f.Kh5P` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `rI8f.j99D` | func | `(i32 i32) -> ()` |
| 195 | `rI8f.xuDL` | func | `(i32 i32) -> ()` |
| 196 | `rI8f.Huhg` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `rI8f.qmMl` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `rI8f.mEAW` | func | `(i32 f32) -> ()` |
| 199 | `rI8f.a8gO` | func | `(i32 f32) -> ()` |
| 200 | `rI8f.A7kZ` | func | `(i32 i32) -> ()` |
| 201 | `rI8f.NYfV` | func | `(i32 i32) -> ()` |
| 202 | `rI8f.uJCz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `rI8f.gbV5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `rI8f.ZnFP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `rI8f.s4ab` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `rI8f.x1GQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `rI8f.zJcX` | func | `(i32) -> (i32)` |
| 208 | `rI8f.OCZ7` | func | `(i32) -> (i32)` |
| 209 | `rI8f.cAo5` | func | `(i32 i32 i32) -> ()` |
| 210 | `rI8f.a87g` | func | `(i32 i32 i32) -> ()` |
| 211 | `rI8f.HZY1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `rI8f.PqPu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `rI8f.Li73` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `rI8f.LyUi` | func | `(i32) -> (i32)` |
| 215 | `rI8f.nSW0` | func | `(i32) -> (i32)` |
| 216 | `rI8f.uSb5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `rI8f.pBHS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `rI8f.SaRT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `rI8f.NjZo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `rI8f.iNk0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `rI8f.aDzC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `rI8f.L9M1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `rI8f.YwJm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `rI8f.IpqS` | func | `(i32 i32 i32) -> ()` |
| 225 | `rI8f.qDd2` | func | `(i32 i32 i32) -> ()` |
| 226 | `rI8f.N7px` | func | `(i32 i32) -> ()` |
| 227 | `rI8f.JGis` | func | `(i32 i32) -> ()` |
| 228 | `rI8f.BvJR` | func | `(i32 i32) -> ()` |
| 229 | `rI8f.cik1` | func | `(i32 i32) -> ()` |
| 230 | `rI8f.L1WM` | func | `(i32 i32) -> ()` |
| 231 | `rI8f.gOE9` | func | `(i32 i32) -> ()` |
| 232 | `rI8f.ue7F` | func | `(i32 f32 f32) -> ()` |
| 233 | `rI8f.O33L` | func | `(i32 f32 f32) -> ()` |
| 234 | `rI8f.usRy` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `rI8f.YPWV` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `rI8f.mD74` | func | `(i32 i32 i32) -> ()` |
| 237 | `rI8f.dW16` | func | `(i32 i32) -> ()` |
| 238 | `rI8f.YulW` | func | `(i32 i32) -> ()` |
| 239 | `rI8f.qQfH` | func | `(i32 i32 i32) -> ()` |
| 240 | `rI8f.Cdv6` | func | `(i32 i32 i32) -> ()` |
| 241 | `rI8f.rVEI` | func | `(i32 i32 i32) -> ()` |
| 242 | `rI8f.m4Vz` | func | `(i32 i32 i32) -> ()` |
| 243 | `rI8f.mMnR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `rI8f.iOPh` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `rI8f.B2jH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `rI8f.Si6c` | func | `(i32 i32 i32) -> ()` |
| 247 | `rI8f.j4VO` | func | `(i32 i32 i32) -> ()` |
| 248 | `rI8f.uKy5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `rI8f.HDTc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `rI8f.tWze` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `rI8f.vhJo` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `rI8f.wTOF` | func | `(i32) -> (i32)` |
| 253 | `rI8f.RD2D` | func | `(i32) -> (i32)` |
| 254 | `rI8f.g6h0` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `rI8f.aWHL` | func | `(i32 i32) -> ()` |
| 256 | `rI8f.Aybo` | func | `(i32 i32) -> ()` |
| 257 | `rI8f.CGNm` | func | `(i32 i32) -> (i32)` |
| 258 | `rI8f.Se4W` | func | `(i32 i32) -> (i32)` |
| 259 | `rI8f.BhNp` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `rI8f.jY50` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `rI8f.coiR` | func | `(i32 i32) -> ()` |
| 262 | `rI8f.RfGo` | func | `(i32 i32) -> ()` |
| 263 | `rI8f.m3Jl` | func | `(i32) -> (i32)` |
| 264 | `rI8f.wudH` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `rI8f.WjX4` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `rI8f.uQLs` | func | `(i32) -> ()` |
| 267 | `rI8f.du10` | func | `(i32 i32) -> ()` |
| 268 | `rI8f.FEar` | func | `(i32 i32) -> ()` |
| 269 | `rI8f.KdAd` | func | `(i32 i32) -> ()` |
| 270 | `rI8f.a6CN` | func | `(i32 i32) -> ()` |
| 271 | `rI8f.Aex8` | func | `(i32 i32) -> ()` |
| 272 | `rI8f.mG79` | func | `(i32 i32) -> ()` |
| 273 | `rI8f.jhdj` | func | `(i32 i32) -> ()` |
| 274 | `rI8f.gyhu` | func | `(i32 i32) -> ()` |
| 275 | `rI8f.VwWz` | func | `(i32) -> (i32)` |
| 276 | `rI8f.AB1p` | func | `(i32) -> (i32)` |
| 277 | `rI8f.sHNw` | func | `(i32) -> (i32)` |
| 278 | `rI8f.F6YQ` | func | `(i32) -> (i32)` |
| 279 | `rI8f.cB9D` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `rI8f.juG0` | func | `(i32) -> ()` |
| 281 | `rI8f.KB4w` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `rI8f.IDgi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `rI8f.f2HK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `rI8f.JXXc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `rI8f.rRGI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `rI8f.aDjg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `rI8f.f3jp` | func | `(i32) -> (i32)` |
| 288 | `rI8f.L9f4` | func | `(i32) -> (i32)` |
| 289 | `rI8f.kPIB` | func | `(i32 i32) -> ()` |
| 290 | `rI8f.RkQB` | func | `(i32) -> ()` |
| 291 | `rI8f.fTlS` | func | `(i32 i32) -> ()` |
| 292 | `rI8f.zUoP` | func | `(i32) -> (i32)` |
| 293 | `rI8f.czL1` | func | `(i32 i32) -> (i32)` |
| 294 | `rI8f.NN7p` | func | `(i32 i32) -> (i32)` |
| 295 | `rI8f.AueD` | func | `(i32 i32) -> (i32)` |
| 296 | `rI8f.f0xW` | func | `(f64) -> (i32)` |
| 297 | `rI8f.Yqce` | func | `(i32 i32) -> (i32)` |
| 298 | `rI8f.xKsf` | func | `(i32 i32) -> (i32)` |
| 299 | `rI8f.Po0X` | func | `(i32 i32) -> (i32)` |
| 300 | `rI8f.ycVq` | func | `(i32 i32) -> (i32)` |
| 301 | `rI8f.x1h5` | func | `(i32 i32) -> (i32)` |
| 302 | `rI8f.CElf` | func | `(i32 i32) -> (i32)` |
| 303 | `rI8f.qYiJ` | func | `(i32 i32) -> (i32)` |

## Exports

180 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `GvPT` | func | 2737 | `(i32) -> (i32)` |
| `JPPt` | func | 2777 | `(i32 i32) -> ()` |
| `bM1U` | func | 1667 | `(i32 i32) -> (i32)` |
| `PjTo` | func | 2152 | `(i32) -> (i32)` |
| `yeO2` | func | 2771 | `(i32 i32 i32) -> (i32)` |
| `iYu7` | func | 2659 | `(i32) -> (f64)` |
| `dOZr` | func | 1670 | `(i32 i32 i32 i32) -> ()` |
| `rnnB` | func | 2173 | `(i32 i32 i32 i32) -> ()` |
| `lTdC` | func | 2788 | `(i32 i32) -> (i32)` |
| `rsfD` | func | 2797 | `(i32) -> (i32)` |
| `A0mF` | func | 2006 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vWnp` | func | 1420 | `(i32 i32) -> (i32)` |
| `EIpj` | func | 3363 | `(i32) -> (i32 i32)` |
| `agsu` | func | 2602 | `(i32 i32) -> (i32)` |
| `JPtL` | func | 2869 | `(i32) -> ()` |
| `RgC4` | func | 3134 | `(i32) -> ()` |
| `ltKx` | func | 3353 | `(i32 i32) -> (i32 i32)` |
| `TT3Q` | func | 2092 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Tb1p` | func | 3486 | `(i32) -> ()` |
| `j0OH` | func | 3287 | `() -> ()` |
| `JTSu` | func | 2892 | `() -> (i32)` |
| `QLLR` | func | 2172 | `(i32) -> (i32)` |
| `AZoh` | func | 3112 | `(i32) -> (i32)` |
| `xql7` | func | 1208 | `(i32 i32) -> ()` |
| `DRFT` | func | 2515 | `(i32 i32) -> ()` |
| `reIr` | func | 1671 | `(i32 f64) -> (f64)` |
| `RvAV` | func | 1755 | `(i32 i32) -> ()` |
| `pvbf` | func | 2595 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Nl5L` | func | 675 | `(i32 i32) -> (i32)` |
| `eD1Y` | func | 3558 | `() -> (i32)` |
| `dDyZ` | func | 817 | `(i32 i32 i32) -> (i32)` |
| `Tafi` | global | 1 | `` |
| `gadu` | func | 3307 | `(i32 i32) -> (i32)` |
| `Palk` | func | 2753 | `(i32) -> (i32)` |
| `xg9z` | func | 3484 | `(i32) -> ()` |
| `h9B1` | func | 2601 | `(i32 i32) -> (i32)` |
| `jRGR` | func | 2358 | `(i32) -> (i32)` |
| `hPz2` | func | 1356 | `(i32 i32 i32) -> ()` |
| `D8Uv` | func | 3476 | `() -> ()` |
| `ubkX` | func | 2576 | `(i32 i32 i32 i32) -> ()` |
| `q6kj` | func | 3350 | `(i32 i32) -> (i32 i32)` |
| `hugN` | func | 916 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `LaZm` | func | 2652 | `(i32 i32 i32 i32) -> (i32)` |
| `ALnq` | func | 1511 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `vm6a` | func | 2241 | `(i32 f64) -> (i32)` |
| `b5dl` | func | 2280 | `(i32 i32) -> ()` |
| `vkcu` | func | 2760 | `(i32) -> (i32)` |
| `NVIR` | func | 2016 | `() -> (i32)` |
| `X2PQ` | func | 2703 | `(i32) -> (i32)` |
| `ghKc` | func | 976 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `X1gX` | func | 3413 | `(i32 i32 i32) -> ()` |
| `vJS6` | func | 3440 | `() -> (i32)` |
| `hulq` | func | 2215 | `(i32 i32) -> ()` |
| `IEnH` | func | 1446 | `(i32 i32) -> (i32)` |
| `jli7` | func | 729 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Y4pu` | func | 2798 | `(i32) -> (i32)` |
| `GCYU` | func | 2769 | `(i32 i32) -> ()` |
| `Jz3v` | func | 3405 | `(i32 i32 i32 i32) -> ()` |
| `P73W` | func | 2773 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `DQ0Q` | func | 2384 | `(i32 f64) -> (i32)` |
| `JFrm` | func | 3543 | `() -> (i32)` |
| `T2o2` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `fECz` | func | 3531 | `(i32) -> ()` |
| `edkn` | func | 3366 | `(i32) -> (i32 i32)` |
| `zuDM` | func | 934 | `(i32 i32) -> (i32)` |
| `jHko` | func | 1730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rweX` | func | 2891 | `(i32 i32) -> ()` |
| `GUYP` | func | 3313 | `(i32 i32 i32 i32) -> (i32)` |
| `bgCu` | func | 2040 | `(i32 i32 i32 i32) -> (i32)` |
| `I871` | func | 1880 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `vjQa` | func | 2836 | `(i32 i32) -> ()` |
| `D5gG` | func | 2754 | `(i32) -> (i32)` |
| `F9Jv` | func | 1759 | `(i32 f64 f64 f64) -> (i32)` |
| `wmD6` | func | 795 | `(i32 i32 i32 i32) -> (i32)` |
| `ZS5S` | func | 1680 | `(i32 i32 i32) -> (i32)` |
| `ARMb` | func | 1580 | `() -> (i32)` |
| `v6pu` | func | 3468 | `(i32 i32 i32) -> ()` |
| `QHb4` | func | 1654 | `(i32 i32) -> (i32)` |
| `X2N7` | func | 3328 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `qpuC` | func | 1318 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `YViW` | func | 1790 | `(i32) -> ()` |
| `ehNw` | func | 1637 | `(i32 i32) -> (i32)` |
| `ihJu` | func | 2065 | `(i32 i32 f64 f64 f64) -> ()` |
| `F63j` | func | 1396 | `(i32) -> (i32)` |
| `xi3k` | func | 1607 | `(i32 i32 i32 i32) -> ()` |
| `kYiF` | func | 2736 | `(i32 i32) -> ()` |
| `sNdl` | func | 2770 | `(i32) -> ()` |
| `ITHV` | func | 2799 | `(i32) -> (i32)` |
| `Chlf` | func | 2977 | `(i32 i32 i32) -> (i32)` |
| `eNe3` | func | 2756 | `(i32) -> (i32)` |
| `iGui` | func | 961 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `GD5G` | func | 1461 | `(i32 i32 i32) -> (i32)` |
| `xLRF` | func | 3365 | `(i32) -> (i32 i32)` |
| `nOJt` | func | 1624 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wISU` | func | 1415 | `(i32) -> ()` |
| `bkTv` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `j6U5` | func | 1207 | `(i32 i32) -> (i32)` |
| `cuz1` | func | 3320 | `(i32 i32) -> ()` |
| `WlM4` | func | 2426 | `(i32 i32) -> (i32)` |
| `smvW` | func | 2023 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `fCcD` | func | 1512 | `(i32 f64 f64) -> (i32)` |
| `sUNt` | func | 3354 | `(i32 i32) -> (i32 i32)` |
| `gqLg` | func | 3098 | `(i32) -> (i32)` |
| `yipR` | func | 3381 | `() -> (i32 i32)` |
| `FOnY` | func | 3378 | `() -> (i32 i32)` |
| `Yas6` | func | 754 | `(i32) -> (i32)` |
| `hfpV` | func | 2850 | `(i32) -> ()` |
| `yXNI` | func | 2547 | `(i32 i32) -> ()` |
| `GRUE` | func | 2789 | `(i32 i32) -> (i32)` |
| `IoDK` | func | 2759 | `(i32) -> (i32)` |
| `iqAb` | func | 2803 | `() -> (i32)` |
| `vRWz` | func | 1517 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `bKuj` | func | 764 | `(i32 i32) -> (i32)` |
| `Fj7E` | func | 2778 | `(i32) -> (i32)` |
| `h3U7` | func | 2774 | `(i32 i32) -> ()` |
| `j1NA` | func | 1631 | `(i32 i32 i32 i32) -> (i32)` |
| `uWIG` | func | 1576 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `F8Tv` | func | 2281 | `(i32 i32) -> (i32)` |
| `R1sI` | func | 2395 | `(i32 i32) -> (i32)` |
| `d4EC` | func | 616 | `(i32 i32 i32) -> (i32)` |
| `o2SA` | func | 3123 | `(i32) -> (i32)` |
| `pb8j` | func | 2761 | `(i32) -> (i32)` |
| `wmg4` | func | 1404 | `(i32) -> (i32)` |
| `b1XX` | func | 2100 | `(i32) -> ()` |
| `rFYX` | func | 463 | `(i32 f64 i32) -> (i32)` |
| `wFxP` | func | 1946 | `(i32 i32) -> (i32)` |
| `DjaP` | func | 2683 | `(i32) -> (i32)` |
| `xItv` | func | 3525 | `() -> (f64)` |
| `Gb5i` | func | 3380 | `() -> (i32 i32)` |
| `wmJB` | func | 3348 | `(i32 i32) -> (i32 i32)` |
| `jOPz` | func | 2603 | `(i32 i32) -> (i32)` |
| `bgky` | func | 2639 | `(i32 i32) -> (i32)` |
| `mhGJ` | func | 3530 | `(i32) -> (i32)` |
| `mPVI` | func | 2757 | `(i32) -> (i32)` |
| `zho4` | func | 3545 | `() -> (i32)` |
| `J2zj` | func | 2072 | `(i32 i32) -> ()` |
| `TvYA` | func | 1584 | `(i32) -> (i32)` |
| `TiUc` | func | 2752 | `(i32) -> (f64)` |
| `uzK3` | func | 2085 | `(i32 i32) -> (i32)` |
| `yI0h` | func | 3362 | `(i32) -> (i32 i32)` |
| `yvs8` | func | 2776 | `(i32) -> (i32)` |
| `PpcK` | func | 1668 | `(i32 i32) -> (i32)` |
| `GiXM` | func | 962 | `(i32 i32) -> (i32)` |
| `rfsc` | func | 2600 | `(i32 i32) -> (i32)` |
| `s0ev` | func | 2775 | `(i32) -> (i32)` |
| `ZE6r` | func | 1806 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xRr8` | func | 2755 | `(i32) -> (i32)` |
| `o43r` | func | 2516 | `(i32 f64) -> (i32)` |
| `G0HV` | func | 2257 | `(i32 f64 f64 f64) -> (i32)` |
| `j6SI` | func | 3414 | `(i32 i32) -> ()` |
| `bKzK` | func | 718 | `(i32 i32) -> (i32)` |
| `mtSp` | func | 3352 | `(i32 i32) -> (i32 i32)` |
| `iG1s` | func | 1707 | `(i32 i32 i32 i32) -> (i32)` |
| `XVc5` | func | 3159 | `(i32) -> (i32)` |
| `ahgh` | func | 3364 | `(i32) -> (i32 i32)` |
| `RpMH` | func | 3351 | `(i32 i32) -> (i32 i32)` |
| `Kzex` | func | 3379 | `() -> (i32 i32)` |
| `FP4N` | func | 1931 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `O9jy` | func | 3349 | `(i32 i32) -> (i32 i32)` |
| `dp9n` | func | 1376 | `(i32 i32 i32) -> (i32)` |
| `Ovyf` | func | 1005 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CWQY` | func | 1532 | `(i32 i32) -> (i32)` |
| `TQK8` | func | 1743 | `(i32 i32) -> (i32)` |
| `lPRM` | func | 2800 | `(i32 i32) -> ()` |
| `lu3N` | func | 3321 | `(i32) -> (i32)` |
| `pDUo` | func | 1535 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `y7aB` | func | 1319 | `(i32 i32 i32 i32) -> (i32)` |
| `uWDd` | func | 1805 | `(i32 i32 i32 i32) -> (i32)` |
| `tYh0` | func | 3559 | `() -> (i32)` |
| `xHD5` | func | 3365 | `(i32) -> (i32 i32)` |
| `nA9t` | global | 2 | `` |
| `zILU` | func | 753 | `(f64) -> (f64)` |
| `NgXb` | func | 2543 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `qTiA` | func | 2787 | `(i32) -> (i32)` |
| `LIKy` | func | 2452 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hjVo` | func | 3475 | `(i32) -> ()` |
| `xl0t` | func | 2758 | `(i32) -> (i32)` |
| `p14Q` | func | 1924 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DCTh` | func | 3091 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 809 · max 809
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3196400, `i32` = i32.const 3197172

## Functions

- 3,265 bodies · 4,542,524 code bytes · avg 1.4 KB
- instruction scan: 3,265 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 170 |
| <= 64 bytes | 120 |
| <= 128 bytes | 276 |
| <= 256 bytes | 427 |
| <= 512 bytes | 772 |
| <= 1024 bytes | 658 |
| <= 2048 bytes | 462 |
| <= 4096 bytes | 199 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 38 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 198,980 | 90,058 | local.get×26522, i32.const×9932, i32.load×5675, local.set×4936, local.tee×4652 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 118,137 | 56,704 | local.get×16043, i32.const×6842, i32.add×3277, local.set×3184, i32.load×3084 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 140 | 75,783 | 34,507 | local.get×9972, i32.const×4307, local.set×1896, i32.add×1727, i32.load×1616 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1528, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 20,953 | 9,896 | local.get×2469, i32.load×1279, local.tee×1040, i32.const×965, end×700 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,356 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 18 | `(i32 i32 i32 i32) -> (i32)` | 158 | 42,261 | 19,350 | local.get×5487, i32.const×2160, local.set×1040, br_if×1037, i32.load×958 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 25 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 86 | 18,745 | 7,022 | local.get×2390, i32.const×968, i64.store×700, i32.store×594, i64.const×559 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,538 | 13,883 | local.get×4076, i32.const×1807, i32.load×912, local.set×808, i32.add×698 |
| 218 | `(i32 i32) -> ()` | 10 | 38,908 | 18,804 | local.get×6670, i32.load×1846, i32.const×1382, end×1197, i32.add×1065 |
| 241 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 795 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1781 | `(i32 i32) -> (i32)` | 178 | 56,264 | 20,268 | local.get×6754, i32.const×2621, i64.store×2010, i64.const×1117, i64.load×1108 |
| 2230 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2916 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3210 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3230 | `(i32 i32) -> ()` | 157 | 34,761 | 15,470 | local.get×4371, i32.const×1994, local.set×838, local.tee×738, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
terrain-single-lit-packed-tex-low-strict-terrainterrain-single-lit-packed-rest-inst-low-strict-terrainterrain-single-lit-packed-inst-low-strict-terrainterrain-single-test-packed-tex-low-strict-terrain
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
terrain-atlasn-anim-lit-packed-tex-low-strict-terrainterrain-atlasn-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasn-anim-lit-packed-inst-low-strict-terrainterrain-atlasn-anim-test-packed-te
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020289f0052-underwatermesh-020381f0042-underwatermesh-020389f0042-underwatermesh-020489f0053-underwatermesh-020581
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 606,513 |
| `i32.const` | 255,358 |
| `local.tee` | 109,903 |
| `local.set` | 106,756 |
| `i32.load` | 104,571 |
| `i32.add` | 98,012 |
| `end` | 89,577 |
| `br_if` | 73,137 |
| `i32.store` | 52,249 |
| `block` | 42,035 |
| `i64.store` | 36,762 |
| `i64.const` | 36,042 |
| `if` | 34,360 |
| `call` | 33,708 |
| `i64.load` | 27,307 |
| `i32.sub` | 26,919 |
| `br` | 26,295 |
| `i32.eqz` | 22,462 |
| `i32.and` | 19,118 |
| `select` | 18,622 |
| `i32.load8_u` | 18,437 |
| `i32.ne` | 18,160 |
| `i32.shl` | 18,023 |
| `i32.eq` | 16,145 |
| `i32.store8` | 14,498 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,265/3,265 (degraded: 0)
