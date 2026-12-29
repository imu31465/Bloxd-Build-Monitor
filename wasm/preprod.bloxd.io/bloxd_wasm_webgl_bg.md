# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `gzjsf9.ce86c1f8` · analyzed 2026-12-30T00:03:11+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.cb39244338e82bbe49dc.wasm
> 6,945,762 bytes (6.6 MB) · sha256 `e02289e51d56dc99…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,935,119 → 6,945,762 bytes (+10,643)
- defined functions 3,402 → 3,409
- code bytes 4,746,803 → 4,757,148
- data bytes 2,110,737 → 2,110,762
- name-section module id `a884077d8bb74245.12193` → `91c3eb1e2c619def.12196`
- export signatures: +1 × `(i32) -> (i32 i32)`; +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/189 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `heldAtBackstop0x | render-gpu (gl): AMD on Apple's OpenGL dr`
- removed embedded strings: `heldAtBackstop0x | render-gpu (gl): AMD on Apple's OpenGL dr`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,409 / 310 |
| Exports / imports | 189 / 311 |
| Code bytes (function bodies) | 4,757,148 (4.5 MB) |
| Total local variables | 36,216 |
| Instructions (scanable bodies) | 2,224,997 |
| Data segments / bytes | 7,364 / 2,110,762 |
| Element segments / entries | 1 / 840 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `91c3eb1e2c619def.12196` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,709 | 199 |
| 2 | import | 3,738 | 311 |
| 3 | function | 3,481 | 3409 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,513 | 189 |
| 9 | element | 1,687 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,763,419 | 3409 |
| 11 | data | 2,170,110 | 7364 |
| 0 | custom:name | 30 | — |

## Types

199 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

311 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `N0sN.OQ7U` | memory | `[128..14648]` |
| 0 | `N0sN.nOuD` | func | `(i32) -> (f64)` |
| 1 | `N0sN.jPqR` | func | `(i32 i32) -> (i32)` |
| 2 | `N0sN.znq8` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `N0sN.pm8C` | func | `(i32) -> ()` |
| 4 | `N0sN.xRTT` | func | `(i32) -> (i32)` |
| 5 | `N0sN.SH5y` | func | `(i32 i32 i32) -> ()` |
| 6 | `N0sN.Q9Eg` | func | `(i32) -> (i32)` |
| 7 | `N0sN.tA0Z` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `N0sN.Vjea` | func | `(i32) -> (i32)` |
| 9 | `N0sN.VQK7` | func | `(i32 i32) -> ()` |
| 10 | `N0sN.rPBd` | func | `(i32 i32) -> ()` |
| 11 | `N0sN.tzsk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `N0sN.qkhz` | func | `(i32 i32) -> (i32)` |
| 13 | `N0sN.VNag` | func | `(i32 i32 i32 i32) -> (i32)` |
| 14 | `N0sN.mose` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `N0sN.Kgre` | func | `(i32) -> (i32)` |
| 16 | `N0sN.aEMU` | func | `(i32 i32) -> (i32)` |
| 17 | `N0sN.fg1N` | func | `(i32 i32) -> (i32)` |
| 18 | `N0sN.UMl1` | func | `(i32 i32) -> ()` |
| 19 | `N0sN.wDEL` | func | `(i32) -> (i32)` |
| 20 | `N0sN.eTCs` | func | `(i32) -> (i32)` |
| 21 | `N0sN.LMEL` | func | `(i32) -> (i32)` |
| 22 | `N0sN.j9QS` | func | `(i32) -> (i32)` |
| 23 | `N0sN.GIwc` | func | `(i32) -> ()` |
| 24 | `N0sN.HghX` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `N0sN.vtlr` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 26 | `N0sN.Smvx` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 27 | `N0sN.iRiE` | func | `(i32) -> ()` |
| 28 | `N0sN.WmKi` | func | `(i32 i32) -> ()` |
| 29 | `N0sN.y85r` | func | `(i32 i32) -> ()` |
| 30 | `N0sN.pLLR` | func | `(i32 i32) -> (i32)` |
| 31 | `N0sN.gBCd` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `N0sN.VUgD` | func | `(i32) -> (i32)` |
| 33 | `N0sN.vZnX` | func | `(i32 i32) -> ()` |
| 34 | `N0sN.POqw` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `N0sN.Sh5p` | func | `(i32) -> (i32)` |
| 36 | `N0sN.DDwa` | func | `(i32) -> (i32)` |
| 37 | `N0sN.cVp9` | func | `(i32) -> (i32)` |
| 38 | `N0sN.gmLb` | func | `() -> (f64)` |
| 39 | `N0sN.vSKD` | func | `(i32 i32) -> (i32)` |
| 40 | `N0sN.kuIM` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `N0sN.elW0` | func | `(i32) -> (i32)` |
| 42 | `N0sN.DOG0` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `N0sN.TUjS` | func | `(i32) -> (i32)` |
| 44 | `N0sN.VQLf` | func | `(i32 i32) -> ()` |
| 45 | `N0sN.m7MI` | func | `(i32 i32) -> (i32)` |
| 46 | `N0sN.YACX` | func | `(i32 i32 i32 i32) -> ()` |
| 47 | `N0sN.c0ez` | func | `(i32) -> (i32)` |
| 48 | `N0sN.wVds` | func | `(i32 i32 i32 i32) -> ()` |
| 49 | `N0sN.vT3f` | func | `(i32) -> ()` |
| 50 | `N0sN.aDa9` | func | `(i32 i32 i32) -> (i32)` |
| 51 | `N0sN.NESR` | func | `() -> (i32)` |
| 52 | `N0sN.BHOa` | func | `(i32) -> (i32)` |
| 53 | `N0sN.xUVl` | func | `(i32 i32 i32) -> ()` |
| 54 | `N0sN.ACW2` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `N0sN.Mowa` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `N0sN.geZS` | func | `(i32 i32) -> ()` |
| 57 | `N0sN.mrlt` | func | `(i32 i32) -> ()` |
| 58 | `N0sN.WLbS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `N0sN.FUD4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `N0sN.Gl0M` | func | `(i32 f32 f32) -> ()` |
| 61 | `N0sN.nrkA` | func | `(i32 f32 f32) -> ()` |
| 62 | `N0sN.vQNR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `N0sN.q5X4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 64 | `N0sN.GAtw` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `N0sN.t9p4` | func | `(i32 i32 i32 i32) -> ()` |
| 66 | `N0sN.P9P3` | func | `(i32 i32 i32) -> ()` |
| 67 | `N0sN.admU` | func | `(i32 i32 i32) -> ()` |
| 68 | `N0sN.yuXt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `N0sN.RwOc` | func | `(i32 i32 i32) -> ()` |
| 70 | `N0sN.Gs0f` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `N0sN.s7zT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `N0sN.ebHf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `N0sN.pUVu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `N0sN.n92E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 75 | `N0sN.Mgh3` | func | `(i32) -> (i32)` |
| 76 | `N0sN.ausG` | func | `(i32) -> ()` |
| 77 | `N0sN.vpdd` | func | `(i32) -> ()` |
| 78 | `N0sN.I7wd` | func | `(i32) -> ()` |
| 79 | `N0sN.y6Gi` | func | `(i32 i32) -> (i32)` |
| 80 | `N0sN.maR6` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `N0sN.pqQu` | func | `(i32 i32 i32) -> ()` |
| 82 | `N0sN.rrU1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `N0sN.a98d` | func | `() -> (f64)` |
| 84 | `N0sN.QjRS` | func | `() -> (f64)` |
| 85 | `N0sN.jJOg` | func | `(i32 i32) -> ()` |
| 86 | `N0sN.LE3O` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `N0sN.Tvbe` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `N0sN.HxLl` | func | `(i32 i32 i32) -> ()` |
| 89 | `N0sN.z4cW` | func | `(i32 i32 i32) -> ()` |
| 90 | `N0sN.x4sJ` | func | `(i32 i32) -> ()` |
| 91 | `N0sN.g7lS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `N0sN.BElz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `N0sN.Fjcq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `N0sN.EIa8` | func | `(i32 i32) -> ()` |
| 95 | `N0sN.V8uD` | func | `(i32 i32) -> ()` |
| 96 | `N0sN.mDBj` | func | `(i32) -> (i32)` |
| 97 | `N0sN.psb3` | func | `(i32 i32 i32) -> ()` |
| 98 | `N0sN.M0hj` | func | `(i32 i32 i32) -> ()` |
| 99 | `N0sN.YuQr` | func | `(i32) -> (i32)` |
| 100 | `N0sN.jLDC` | func | `(i32) -> (i32)` |
| 101 | `N0sN.gtiH` | func | `(i32 i32) -> ()` |
| 102 | `N0sN.uPSA` | func | `(i32 i32) -> ()` |
| 103 | `N0sN.oghQ` | func | `(i32 i32) -> ()` |
| 104 | `N0sN.w1KM` | func | `(i32 i32) -> ()` |
| 105 | `N0sN.oGul` | func | `(i32 i32 i32) -> ()` |
| 106 | `N0sN.xaBM` | func | `(i32 i32 i32) -> ()` |
| 107 | `N0sN.EM9w` | func | `(i32 i32 f32) -> ()` |
| 108 | `N0sN.BCfR` | func | `(i32 i32 f32) -> ()` |
| 109 | `N0sN.hSpI` | func | `(i32 i32 i32) -> ()` |
| 110 | `N0sN.TtaS` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `N0sN.s5BQ` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `N0sN.uaHV` | func | `(i32 i32) -> ()` |
| 113 | `N0sN.UNbH` | func | `(i32 i32) -> ()` |
| 114 | `N0sN.k9Gq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `N0sN.iOM0` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `N0sN.O2JG` | func | `(i32 i32 i32) -> ()` |
| 117 | `N0sN.jTDU` | func | `(i32 i32 i32) -> ()` |
| 118 | `N0sN.LuKH` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `N0sN.vlG1` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `N0sN.tPtH` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `N0sN.LUjc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `N0sN.ng2S` | func | `(i32 i32) -> ()` |
| 123 | `N0sN.BFYP` | func | `(i32 i32) -> ()` |
| 124 | `N0sN.KxhD` | func | `(i32 i32) -> (i32)` |
| 125 | `N0sN.EQOZ` | func | `(i32 i32) -> (i32)` |
| 126 | `N0sN.NK6r` | func | `(i32) -> (i32)` |
| 127 | `N0sN.bxgz` | func | `(i32) -> (i32)` |
| 128 | `N0sN.hfOd` | func | `(i32 i32) -> ()` |
| 129 | `N0sN.XktT` | func | `(i32 i32) -> ()` |
| 130 | `N0sN.Oo1b` | func | `(i32) -> (i32)` |
| 131 | `N0sN.hS3a` | func | `(i32) -> (i32)` |
| 132 | `N0sN.FP2L` | func | `(i32) -> (i32)` |
| 133 | `N0sN.zzmd` | func | `(i32 i32) -> ()` |
| 134 | `N0sN.Sie8` | func | `(i32 i32) -> ()` |
| 135 | `N0sN.Rzvu` | func | `(i32 i32 i32 i32) -> ()` |
| 136 | `N0sN.ijKD` | func | `(i32 i32 i32) -> ()` |
| 137 | `N0sN.zHa3` | func | `(i32 i32 i32) -> ()` |
| 138 | `N0sN.FKQs` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 139 | `N0sN.ro6P` | func | `(i32 i32) -> ()` |
| 140 | `N0sN.aes7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 141 | `N0sN.tWjw` | func | `(i32 i32 i32 i32) -> (i32)` |
| 142 | `N0sN.OJMx` | func | `(i32) -> ()` |
| 143 | `N0sN.DiNh` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `N0sN.laeH` | func | `(i32 i32 i32) -> ()` |
| 145 | `N0sN.Ers8` | func | `(i32 i32 i32) -> (i32)` |
| 146 | `N0sN.kiPf` | func | `(i32 i32 i32) -> (i32)` |
| 147 | `N0sN.L9T0` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `N0sN.uMIZ` | func | `(i32 i32) -> ()` |
| 149 | `N0sN.cuQ9` | func | `(i32) -> (i32)` |
| 150 | `N0sN.JtZ4` | func | `(i32 i32) -> ()` |
| 151 | `N0sN.l91v` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `N0sN.hxdc` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `N0sN.n9ql` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `N0sN.UbSk` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `N0sN.kDMb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `N0sN.sp0B` | func | `(i32 i32) -> ()` |
| 157 | `N0sN.pXB8` | func | `(i32 i32) -> ()` |
| 158 | `N0sN.B4yY` | func | `(i32 i32) -> ()` |
| 159 | `N0sN.t6G7` | func | `(i32 i32) -> ()` |
| 160 | `N0sN.IdkI` | func | `(i32) -> (i32)` |
| 161 | `N0sN.ZoBT` | func | `(i32) -> (i32)` |
| 162 | `N0sN.DMVX` | func | `(i32) -> (i32)` |
| 163 | `N0sN.aopJ` | func | `(i32) -> (i32)` |
| 164 | `N0sN.NqAX` | func | `(i32) -> (i32)` |
| 165 | `N0sN.XHra` | func | `(i32) -> (i32)` |
| 166 | `N0sN.zQvD` | func | `() -> (i32)` |
| 167 | `N0sN.bLD2` | func | `() -> (i32)` |
| 168 | `N0sN.Qa1c` | func | `() -> (i32)` |
| 169 | `N0sN.oLHw` | func | `() -> (i32)` |
| 170 | `N0sN.CfD2` | func | `(i32 i32) -> (i32)` |
| 171 | `N0sN.Qwnm` | func | `(i32) -> ()` |
| 172 | `N0sN.s0E1` | func | `(i32 i32) -> (i32)` |
| 173 | `N0sN.igAT` | func | `(i32) -> (i32)` |
| 174 | `N0sN.yKkh` | func | `(i32) -> (i32)` |
| 175 | `N0sN.rs6w` | func | `(i32 i32) -> ()` |
| 176 | `N0sN.esMk` | func | `(i32) -> (i32)` |
| 177 | `N0sN.duML` | func | `(i32 i32) -> ()` |
| 178 | `N0sN.gvWE` | func | `(i32) -> (i32)` |
| 179 | `N0sN.qthW` | func | `(i32) -> (i32)` |
| 180 | `N0sN.NePL` | func | `(i32) -> ()` |
| 181 | `N0sN.v2XO` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `N0sN.PUa2` | func | `(i32) -> (i32)` |
| 183 | `N0sN.Ea3Y` | func | `(i32) -> (i32)` |
| 184 | `N0sN.WmRf` | func | `(i32 i32) -> (i32)` |
| 185 | `N0sN.Rqs6` | func | `(i32) -> ()` |
| 186 | `N0sN.JjOH` | func | `(i32) -> (i32)` |
| 187 | `N0sN.cHm0` | func | `(i32 i32) -> (i32)` |
| 188 | `N0sN.RjHu` | func | `() -> (i32)` |
| 189 | `N0sN.XMhL` | func | `(i32 i32) -> (i32)` |
| 190 | `N0sN.rzqD` | func | `(i32 i32) -> ()` |
| 191 | `N0sN.CDt8` | func | `(i32 i32) -> ()` |
| 192 | `N0sN.UPp0` | func | `(i32 i32) -> ()` |
| 193 | `N0sN.D2qf` | func | `(i32 i32) -> ()` |
| 194 | `N0sN.eOfB` | func | `(i32 i32 i32) -> ()` |
| 195 | `N0sN.CIiv` | func | `(i32 i32 i32) -> ()` |
| 196 | `N0sN.MLSe` | func | `(i32 i32) -> ()` |
| 197 | `N0sN.enwW` | func | `(i32 i32) -> ()` |
| 198 | `N0sN.ZiHR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `N0sN.oOi9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `N0sN.KST9` | func | `(i32 i32) -> ()` |
| 201 | `N0sN.RrWc` | func | `(i32 i32) -> ()` |
| 202 | `N0sN.SKAf` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `N0sN.Ooam` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `N0sN.rvSk` | func | `(i32 f32) -> ()` |
| 205 | `N0sN.Yvlr` | func | `(i32 f32) -> ()` |
| 206 | `N0sN.q6ds` | func | `(i32 i32) -> ()` |
| 207 | `N0sN.zZNJ` | func | `(i32 i32) -> ()` |
| 208 | `N0sN.RaW8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `N0sN.Nsul` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `N0sN.kZks` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `N0sN.FVrY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `N0sN.odLD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `N0sN.ho6j` | func | `(i32) -> (i32)` |
| 214 | `N0sN.KFwc` | func | `(i32) -> (i32)` |
| 215 | `N0sN.CLF0` | func | `(i32 i32 i32) -> ()` |
| 216 | `N0sN.nEqh` | func | `(i32 i32 i32) -> ()` |
| 217 | `N0sN.POwv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `N0sN.MUFY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `N0sN.ffF8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `N0sN.k2RW` | func | `(i32) -> (i32)` |
| 221 | `N0sN.rwb8` | func | `(i32) -> (i32)` |
| 222 | `N0sN.SqP8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `N0sN.t84G` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `N0sN.uLUZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 225 | `N0sN.b2dt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 226 | `N0sN.E8w8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 227 | `N0sN.wjrL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 228 | `N0sN.U8ZA` | func | `(i32) -> (i32)` |
| 229 | `N0sN.a9j7` | func | `(i32) -> (i32)` |
| 230 | `N0sN.Mzb3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `N0sN.Dupw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `N0sN.Lgny` | func | `(i32 i32 i32) -> ()` |
| 233 | `N0sN.uAnQ` | func | `(i32 i32 i32) -> ()` |
| 234 | `N0sN.pf6n` | func | `(i32 i32) -> ()` |
| 235 | `N0sN.x12d` | func | `(i32 i32) -> ()` |
| 236 | `N0sN.w8sP` | func | `(i32 i32) -> ()` |
| 237 | `N0sN.rzSW` | func | `(i32 i32) -> ()` |
| 238 | `N0sN.l7t4` | func | `(i32 i32) -> ()` |
| 239 | `N0sN.Z24I` | func | `(i32 i32) -> ()` |
| 240 | `N0sN.NioX` | func | `(i32 f32 f32) -> ()` |
| 241 | `N0sN.xc3m` | func | `(i32 f32 f32) -> ()` |
| 242 | `N0sN.AiPn` | func | `(i32 i32 i32 f32) -> ()` |
| 243 | `N0sN.oD2Z` | func | `(i32 i32 i32 f32) -> ()` |
| 244 | `N0sN.GqXK` | func | `(i32 i32 i32) -> ()` |
| 245 | `N0sN.f5r6` | func | `(i32 i32) -> ()` |
| 246 | `N0sN.R8cK` | func | `(i32 i32) -> ()` |
| 247 | `N0sN.RgcS` | func | `(i32 i32 i32) -> ()` |
| 248 | `N0sN.sPLM` | func | `(i32 i32 i32) -> ()` |
| 249 | `N0sN.DPkn` | func | `(i32 i32 i32) -> ()` |
| 250 | `N0sN.k73w` | func | `(i32 i32 i32) -> ()` |
| 251 | `N0sN.YdgR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 252 | `N0sN.JoNy` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `N0sN.LMMM` | func | `(i32 i32 i32 i32) -> (i32)` |
| 254 | `N0sN.CUDj` | func | `(i32 i32 i32) -> ()` |
| 255 | `N0sN.PVFW` | func | `(i32 i32 i32) -> ()` |
| 256 | `N0sN.Lj9s` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 257 | `N0sN.ZcmE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 258 | `N0sN.Xks7` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 259 | `N0sN.mur2` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 260 | `N0sN.zJ1i` | func | `(i32) -> (i32)` |
| 261 | `N0sN.Xtmr` | func | `(i32) -> (i32)` |
| 262 | `N0sN.PnQq` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `N0sN.yoRv` | func | `(i32 i32) -> ()` |
| 264 | `N0sN.LYn7` | func | `(i32 i32) -> ()` |
| 265 | `N0sN.G1KR` | func | `(i32 i32) -> (i32)` |
| 266 | `N0sN.zn3V` | func | `(i32 i32) -> (i32)` |
| 267 | `N0sN.rI5L` | func | `(i32 i32 i32 i32) -> ()` |
| 268 | `N0sN.T4bb` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `N0sN.otQA` | func | `(i32 i32) -> ()` |
| 270 | `N0sN.uRAv` | func | `(i32 i32) -> ()` |
| 271 | `N0sN.PlAk` | func | `(i32) -> (i32)` |
| 272 | `N0sN.nPwD` | func | `(i32 i32 i32 i32) -> ()` |
| 273 | `N0sN.F3jI` | func | `(i32 i32 i32 f32) -> ()` |
| 274 | `N0sN.Ozd4` | func | `(i32) -> ()` |
| 275 | `N0sN.vao4` | func | `(i32 i32) -> ()` |
| 276 | `N0sN.cGcs` | func | `(i32 i32) -> ()` |
| 277 | `N0sN.M1md` | func | `(i32 i32) -> ()` |
| 278 | `N0sN.gNm5` | func | `(i32 i32) -> ()` |
| 279 | `N0sN.YoKC` | func | `(i32 i32) -> ()` |
| 280 | `N0sN.MJwh` | func | `(i32 i32) -> ()` |
| 281 | `N0sN.DijD` | func | `(i32 i32) -> ()` |
| 282 | `N0sN.QWMK` | func | `(i32 i32) -> ()` |
| 283 | `N0sN.i1j8` | func | `(i32) -> (i32)` |
| 284 | `N0sN.KjlN` | func | `(i32) -> (i32)` |
| 285 | `N0sN.EgjX` | func | `(i32) -> (i32)` |
| 286 | `N0sN.CxPl` | func | `(i32) -> (i32)` |
| 287 | `N0sN.FQJh` | func | `(i32 i32 i32 i32) -> ()` |
| 288 | `N0sN.M2D9` | func | `(i32) -> ()` |
| 289 | `N0sN.SAu6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 290 | `N0sN.cSED` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 291 | `N0sN.ImmL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 292 | `N0sN.ZLA4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 293 | `N0sN.raVO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 294 | `N0sN.Fd9L` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 295 | `N0sN.hjU9` | func | `(i32 i32) -> ()` |
| 296 | `N0sN.hOVF` | func | `(i32) -> ()` |
| 297 | `N0sN.kuik` | func | `(i32 i32) -> ()` |
| 298 | `N0sN.Y9tJ` | func | `(i32) -> (i32)` |
| 299 | `N0sN.fGlo` | func | `(i32 i32) -> (i32)` |
| 300 | `N0sN.OiiR` | func | `(i32 i32) -> (i32)` |
| 301 | `N0sN.FqwH` | func | `(i32 i32) -> (i32)` |
| 302 | `N0sN.hqgS` | func | `(f64) -> (i32)` |
| 303 | `N0sN.fZiL` | func | `(i32 i32) -> (i32)` |
| 304 | `N0sN.tkJb` | func | `(i32 i32) -> (i32)` |
| 305 | `N0sN.RahP` | func | `(i32 i32) -> (i32)` |
| 306 | `N0sN.E45Q` | func | `(i32 i32) -> (i32)` |
| 307 | `N0sN.FQAm` | func | `(i32 i32) -> (i32)` |
| 308 | `N0sN.H8ki` | func | `(i32 i32) -> (i32)` |
| 309 | `N0sN.ca3B` | func | `(i32 i32) -> (i32)` |

## Exports

189 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `dmR6` | func | 2624 | `(i32 i32 i32 i32 i32) -> ()` |
| `ueYr` | func | 1640 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `j2NC` | func | 3518 | `() -> (i32 i32)` |
| `V742` | func | 2706 | `(i32 i32) -> (i32)` |
| `wdmw` | func | 2875 | `(i32) -> (i32)` |
| `S0Ew` | func | 2102 | `(i32 f64) -> (f64)` |
| `Kozg` | func | 2089 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `dtfo` | func | 1717 | `(i32 i32) -> (i32)` |
| `ckNG` | func | 3460 | `(i32) -> (i32)` |
| `wdam` | func | 3633 | `(i32) -> ()` |
| `AYPM` | func | 2175 | `(i32 i32) -> (i32)` |
| `yFVQ` | func | 2760 | `(i32 i32 i32 i32) -> (i32)` |
| `Cbtm` | func | 3624 | `(i32) -> ()` |
| `glN8` | func | 1402 | `(i32 i32 i32) -> ()` |
| `oJdI` | func | 818 | `(i32 i32 i32 i32) -> (i32)` |
| `oi4J` | func | 3502 | `(i32) -> (i32 i32)` |
| `C2ht` | func | 2356 | `(i32 f64 f64 f64) -> (i32)` |
| `brd0` | func | 2010 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DjHs` | func | 841 | `(i32 i32 i32) -> (i32)` |
| `Gx0W` | func | 1698 | `(i32 i32) -> (i32)` |
| `RgH4` | func | 634 | `(i32 i32 i32) -> (i32)` |
| `ZptC` | func | 2914 | `(i32) -> (i32)` |
| `LeoA` | func | 2492 | `(i32 f64) -> (i32)` |
| `PwcM` | func | 2536 | `(i32 i32) -> (i32)` |
| `Af3k` | func | 2487 | `(i32 i32) -> ()` |
| `Xw4A` | func | 2707 | `(i32 i32) -> (i32)` |
| `EH30` | func | 3492 | `(i32 i32) -> (i32 i32)` |
| `Oyly` | func | 3615 | `(i32 i32 i32) -> ()` |
| `hLkB` | func | 3521 | `() -> (i32 i32)` |
| `QDab` | func | 3445 | `(i32 i32) -> (i32)` |
| `Jrzs` | func | 1035 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zvSE` | func | 3488 | `(i32 i32) -> (i32 i32)` |
| `a0wv` | func | 3480 | `(i32 i32 i32) -> (i32 i32)` |
| `Y4RQ` | func | 3288 | `(i32) -> (i32)` |
| `VgWI` | func | 3486 | `(i32 i32) -> (i32 i32)` |
| `i38u` | func | 2805 | `(i32 i32) -> ()` |
| `ehia` | func | 3467 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `vJLD` | func | 3584 | `() -> (i32)` |
| `NlJP` | func | 1250 | `(i32 i32) -> (i32)` |
| `tYWZ` | func | 2970 | `(i32) -> ()` |
| `b8CJ` | func | 1770 | `(i32 i32 i32 i32) -> (i32)` |
| `vYCf` | func | 1730 | `(i32 i32) -> (i32)` |
| `CZL9` | func | 1516 | `(i32 i32 i32) -> (i32)` |
| `WqJZ` | func | 2879 | `(i32) -> (i32)` |
| `B8EF` | func | 3013 | `() -> (i32)` |
| `g2xC` | func | 1010 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `cX3n` | func | 3519 | `() -> (i32 i32)` |
| `U38U` | func | 2892 | `(i32) -> (i32)` |
| `Dnlt` | func | 2876 | `(i32) -> (i32)` |
| `dfoJ` | func | 992 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `PoPU` | func | 2767 | `(i32) -> (f64)` |
| `oXz4` | func | 751 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `umNg` | func | 3309 | `(i32) -> (f64)` |
| `UQG4` | func | 3487 | `(i32 i32) -> (i32 i32)` |
| `RXCA` | func | 2874 | `(i32) -> (i32)` |
| `jfyc` | func | 2877 | `(i32) -> (i32)` |
| `XiZi` | func | 1741 | `(i32 i32 i32) -> (i32)` |
| `AZQi` | func | 1873 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Dvxr` | func | 3682 | `(i32) -> ()` |
| `EsQP` | func | 1643 | `() -> (i32)` |
| `qlEO` | func | 3505 | `(i32) -> (i32 i32)` |
| `j6j2` | func | 3458 | `(i32 i32) -> ()` |
| `gUHs` | func | 2816 | `(i32) -> (i32)` |
| `u0fL` | func | 2888 | `(i32 i32) -> ()` |
| `Iqcx` | func | 3681 | `(i32) -> (i32)` |
| `pYe5` | func | 2026 | `(i32 i32) -> (i32)` |
| `hxWl` | func | 3451 | `(i32 i32 i32 i32) -> (i32)` |
| `zjNI` | func | 3506 | `(i32) -> (i32 i32)` |
| `EWXz` | func | 2272 | `(i32 i32 i32 i32) -> ()` |
| `gah4` | func | 3501 | `(i32) -> (i32 i32)` |
| `KH4Y` | func | 1806 | `(i32 i32) -> (i32)` |
| `R40L` | func | 1426 | `(i32) -> (i32)` |
| `sTvg` | func | 2128 | `(i32 i32 i32 i32) -> (i32)` |
| `iXLY` | func | 2893 | `(i32) -> (i32)` |
| `mQjT` | func | 1732 | `(i32 f64) -> (f64)` |
| `Te50` | func | 1365 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `VOtO` | func | 2746 | `(i32 i32) -> (i32)` |
| `hBsg` | func | 2852 | `(i32 i32) -> ()` |
| `w1rF` | func | 3423 | `() -> ()` |
| `GICq` | func | 2708 | `(i32 i32) -> (i32)` |
| `cqQm` | func | 3504 | `(i32) -> (i32 i32)` |
| `mniQ` | func | 1828 | `(i32) -> ()` |
| `m3Si` | func | 1251 | `(i32 i32) -> ()` |
| `kvIC` | func | 2155 | `(i32 i32 f64 f64 f64) -> ()` |
| `dPck` | func | 3708 | `() -> (i32)` |
| `ERDF` | func | 2791 | `(i32) -> (i32)` |
| `dJNS` | func | 1366 | `(i32 i32 i32 i32) -> (i32)` |
| `rBch` | func | 1501 | `(i32 i32) -> (i32)` |
| `UpV2` | func | 1694 | `(i32 i32 i32 i32) -> ()` |
| `wyU1` | func | 2312 | `(i32 i32) -> ()` |
| `XlCF` | func | 3709 | `() -> (i32)` |
| `WipN` | func | 446 | `(i32 f64 i32) -> (i32)` |
| `Ft4T` | func | 3260 | `(i32) -> ()` |
| `r7J7` | func | 1590 | `(i32 i32) -> (i32)` |
| `nqJ6` | func | 652 | `(i32 i32) -> (i32)` |
| `I6eD` | func | 1471 | `(i32 i32) -> (i32)` |
| `Jol4` | func | 777 | `(i32) -> (i32)` |
| `UclR` | func | 2184 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `N6ns` | func | 2163 | `(i32 i32) -> ()` |
| `lX3h` | func | 3490 | `(i32 i32) -> (i32 i32)` |
| `zw6a` | func | 2865 | `() -> (i32)` |
| `uw5u` | func | 1689 | `(i32 i32 i32 i32) -> (i32)` |
| `fhQ9` | func | 3547 | `(i32 i32 i32 i32) -> ()` |
| `tD7b` | func | 3238 | `(i32) -> (i32)` |
| `VglQ` | func | 739 | `(i32 i32) -> (i32)` |
| `XwdQ` | global | 2 | `` |
| `Ojd4` | func | 2906 | `(i32 i32) -> (i32)` |
| `IfgE` | func | 1593 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `WtBe` | func | 3216 | `(i32) -> (i32)` |
| `eHdu` | func | 1684 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XeFp` | func | 2915 | `(i32) -> (i32)` |
| `wUx5` | func | 2871 | `(i32) -> (i32)` |
| `xWiq` | func | 1822 | `(i32 f64 f64 f64) -> (i32)` |
| `iB9w` | func | 3503 | `(i32) -> (i32 i32)` |
| `wrTm` | func | 2905 | `(i32 i32) -> (i32)` |
| `fdWA` | func | 2271 | `(i32) -> (i32)` |
| `fKgY` | func | 2872 | `(i32) -> (i32)` |
| `YLmr` | func | 2873 | `(i32) -> (i32)` |
| `o3Yl` | func | 3224 | `(i32) -> (i32)` |
| `MnwH` | func | 1729 | `(i32 i32) -> (i32)` |
| `XaoE` | func | 2917 | `(i32 i32) -> ()` |
| `E5z4` | func | 2889 | `(i32) -> ()` |
| `pvPz` | func | 2109 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `iHia` | func | 3012 | `(i32 i32) -> ()` |
| `YwfA` | func | 1818 | `(i32 i32) -> ()` |
| `kDFo` | func | 1565 | `(i32 f64 f64) -> (i32)` |
| `mcMK` | func | 2894 | `(i32 i32) -> ()` |
| `GQ3Y` | func | 2954 | `(i32 i32) -> ()` |
| `UQbI` | func | 3098 | `(i32 i32 i32) -> (i32)` |
| `Kb4n` | func | 2656 | `(i32 i32) -> ()` |
| `FDF4` | func | 1666 | `(i32 i32 i32 i32) -> ()` |
| `aOVp` | func | 2705 | `(i32 i32) -> (i32)` |
| `LRPJ` | func | 2853 | `(i32) -> (i32)` |
| `LH6h` | func | 3520 | `() -> (i32 i32)` |
| `jQXi` | func | 1425 | `(i32 i32 i32) -> (i32)` |
| `Zzx2` | func | 3695 | `() -> (i32)` |
| `H43q` | func | 2895 | `(i32) -> (i32)` |
| `NsCy` | func | 2870 | `(i32) -> (f64)` |
| `BZ32` | func | 3491 | `(i32 i32) -> (i32 i32)` |
| `hfCE` | func | 1466 | `(i32) -> ()` |
| `GXzz` | func | 3693 | `() -> (i32)` |
| `vOvQ` | func | 2338 | `(i32 f64) -> (i32)` |
| `Ab5q` | func | 1854 | `(i32 i32 i32 i32 i32) -> ()` |
| `IWyQ` | func | 2190 | `(i32) -> ()` |
| `QPOB` | func | 788 | `(i32 i32) -> (i32)` |
| `S93p` | func | 2379 | `(i32 i32) -> ()` |
| `p4mO` | func | 2878 | `(i32) -> (i32)` |
| `Phhb` | func | 962 | `(i32 i32) -> (i32)` |
| `MgLh` | func | 2890 | `(i32 i32 i32) -> (i32)` |
| `uazM` | func | 2806 | `(i32 i32) -> ()` |
| `LcKF` | func | 1954 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ZqzB` | func | 3676 | `() -> (f64)` |
| `YJ9Q` | func | 2586 | `(i32 f64) -> (i32)` |
| `S6xg` | func | 2380 | `(i32 i32) -> (i32)` |
| `ccT5` | func | 2502 | `(i32 i32) -> (i32)` |
| `uh7j` | func | 3503 | `(i32) -> (i32 i32)` |
| `MxNY` | func | 1795 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QDfj` | func | 3479 | `(i32 i32 i32) -> (i32 i32)` |
| `znVq` | func | 1564 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hkry` | func | 3625 | `() -> ()` |
| `nsXW` | func | 1872 | `(i32 i32 i32 i32) -> (i32)` |
| `IKIZ` | func | 3489 | `(i32 i32) -> (i32 i32)` |
| `VVre` | func | 2407 | `(i32 i32 f64) -> ()` |
| `XZqh` | func | 1480 | `(i32 i32 i32 i32) -> ()` |
| `bs2Z` | func | 2916 | `(i32) -> (i32)` |
| `p6V4` | global | 1 | `` |
| `BuVK` | func | 2101 | `() -> (i32)` |
| `QbVb` | func | 775 | `(f64) -> (f64)` |
| `vgZm` | func | 991 | `(i32 i32) -> (i32)` |
| `V51L` | func | 3557 | `(i32 i32 i32) -> ()` |
| `QM3h` | func | 1453 | `(i32) -> (i32)` |
| `xVxK` | func | 945 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TO0H` | func | 3500 | `(i32) -> (i32 i32)` |
| `yKr0` | func | 2701 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `sFEw` | func | 3635 | `(i32) -> ()` |
| `SNOU` | func | 2989 | `(i32) -> ()` |
| `hTWn` | func | 2904 | `(i32) -> (i32)` |
| `wU0J` | func | 3558 | `(i32 i32) -> ()` |
| `oqI0` | func | 2003 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SyjE` | func | 2628 | `(i32 i32) -> ()` |
| `n3e4` | func | 2463 | `(i32) -> (i32)` |
| `A6EO` | func | 1571 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `gNxr` | func | 2248 | `(i32) -> (i32)` |
| `Smna` | func | 1445 | `(i32) -> (i32)` |
| `p2XS` | func | 2561 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `z3f7` | func | 2792 | `(i32 i32 f64) -> ()` |
| `gu7C` | func | 2614 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `cpfT` | func | 3249 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 841 · max 841
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3383416, `i32` = i32.const 3384244

## Functions

- 3,409 bodies · 4,757,148 code bytes · avg 1.4 KB
- instruction scan: 3,409 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 130 |
| <= 128 bytes | 284 |
| <= 256 bytes | 441 |
| <= 512 bytes | 815 |
| <= 1024 bytes | 687 |
| <= 2048 bytes | 482 |
| <= 4096 bytes | 207 |
| <= 8192 bytes | 110 |
| <= 16384 bytes | 40 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,510 | 90,785 | local.get×26708, i32.const×9959, i32.load×5721, local.set×4980, local.tee×4703 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 113,604 | 54,707 | local.get×15478, i32.const×6471, i32.add×3185, i32.load×3066, local.set×3037 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 160 | 82,855 | 37,548 | local.get×10905, i32.const×4600, local.set×2111, i32.add×1840, local.tee×1764 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 i32) -> ()` | 92 | 28,063 | 13,563 | local.get×3989, i32.const×1527, local.set×841, i32.load×800, local.tee×747 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 6 | `(i32 i32 i32) -> (i32)` | 77 | 28,658 | 13,513 | local.get×3829, i32.const×1556, i32.load×1020, local.set×674, br_if×603 |
| 7 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 8 | `(i32) -> ()` | 10 | 21,395 | 10,100 | local.get×2518, i32.load×1308, local.tee×1063, i32.const×984, end×714 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 11 | `(i32 i32 i32) -> ()` | 46 | 19,780 | 8,841 | local.get×2457, i32.const×1076, i32.load×547, local.tee×407, i32.add×388 |
| 12 | `(i32 i32 i32 i32) -> ()` | 95 | 20,424 | 8,891 | local.get×2505, i32.const×1461, local.set×481, i64.store×398, end×378 |
| 13 | `(i32 i32 i32 i32) -> ()` | 104 | 25,842 | 12,436 | local.get×3711, i32.const×1567, local.set×972, i32.add×647, i32.load×643 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 21 | `(i32 i32) -> ()` | 77 | 20,751 | 9,637 | local.get×2659, i32.const×1159, i32.add×587, local.tee×525, local.set×513 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 161 | 42,531 | 19,275 | local.get×5423, i32.const×2133, local.set×1048, br_if×1045, i32.load×946 |
| 24 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 102 | 20,404 | 7,583 | local.get×2592, i32.const×963, i64.store×816, i64.const×637, i32.store×518 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,586 | 13,907 | local.get×4082, i32.const×1811, i32.load×912, local.set×808, i32.add×701 |
| 225 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 247 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 827 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1865 | `(i32 i32) -> (i32)` | 180 | 65,218 | 23,180 | local.get×7987, i32.const×2786, i64.store×2614, i64.load×1550, i64.const×1284 |
| 2334 | `(i32 i32) -> ()` | 112 | 42,000 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2818 | `(i32 i32) -> ()` | 403 | 150,629 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3352 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3353 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3375 | `(i32 i32) -> ()` | 157 | 35,406 | 15,714 | local.get×4421, i32.const×2031, local.set×864, local.tee×742, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrus
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
              !!!!!!!!!!!!!!""""""""""""""##############$$$$$$$$$$$$$$%%%%%%%%%%%%%%&&&&&&&&&&&&&&''''''''''''''(((((((((((((())))))))))))))**************++++++++++++++,,,,,,,,,,,,,,--------------....
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
mesh-3184000007f-low-strict-model-Placedmesh-1003080000007f-low-strict-model-Placedmesh-10030800040077-low-strict-model-Placedmesh-1003084000007f-low-strict-model-Placedmesh-10030840040077-low-strict-
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 634,056 |
| `i32.const` | 267,404 |
| `local.tee` | 114,513 |
| `local.set` | 111,218 |
| `i32.load` | 108,605 |
| `i32.add` | 102,342 |
| `end` | 93,189 |
| `br_if` | 76,779 |
| `i32.store` | 54,455 |
| `block` | 43,847 |
| `i64.store` | 39,120 |
| `i64.const` | 37,972 |
| `if` | 35,607 |
| `call` | 35,096 |
| `i64.load` | 28,962 |
| `i32.sub` | 27,925 |
| `br` | 27,286 |
| `i32.eqz` | 23,569 |
| `i32.and` | 20,273 |
| `select` | 19,675 |
| `i32.load8_u` | 19,558 |
| `i32.ne` | 19,107 |
| `i32.shl` | 18,807 |
| `i32.eq` | 16,889 |
| `i32.store8` | 15,152 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,409/3,409 (degraded: 0)
