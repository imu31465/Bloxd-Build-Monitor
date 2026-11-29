# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `rsoc6a.fa9d956b` · analyzed 2026-11-29T13:25:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.99ffeadbf257a6fbdac2.wasm
> 5,238,928 bytes (5.0 MB) · sha256 `53e79e4e52a416b4…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `ceb84a9849eed27f.12491` → `ff813e331777b6ac.12491` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/170 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,025 / 394 |
| Exports / imports | 170 / 395 |
| Code bytes (function bodies) | 4,142,840 (4.0 MB) |
| Total local variables | 31,921 |
| Instructions (scanable bodies) | 1,938,528 |
| Data segments / bytes | 3,552 / 1,049,293 |
| Element segments / entries | 1 / 844 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `ff813e331777b6ac.12491` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,542 | 180 |
| 2 | import | 4,746 | 395 |
| 3 | function | 3,079 | 3025 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,361 | 170 |
| 9 | element | 1,695 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,148,372 | 3025 |
| 11 | data | 1,078,029 | 3552 |
| 0 | custom:name | 30 | — |

## Types

180 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

395 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Pvc3.tWRZ` | memory | `[128..14648]` |
| 0 | `Pvc3.njYv` | func | `(i32) -> (i32)` |
| 1 | `Pvc3.XlMk` | func | `(i32) -> (f64)` |
| 2 | `Pvc3.Sdez` | func | `() -> (i32)` |
| 3 | `Pvc3.j2LN` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `Pvc3.Wb41` | func | `(i32) -> ()` |
| 5 | `Pvc3.g3l2` | func | `(i32 i32) -> (i32)` |
| 6 | `Pvc3.XzX3` | func | `(i32) -> (i32)` |
| 7 | `Pvc3.YNDR` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `Pvc3.aBkW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `Pvc3.EynY` | func | `(i32) -> (i32)` |
| 10 | `Pvc3.HB7r` | func | `(i32 i32) -> ()` |
| 11 | `Pvc3.HOuw` | func | `(i32 i32) -> ()` |
| 12 | `Pvc3.qM1g` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `Pvc3.ATF7` | func | `(i32 i32) -> (i32)` |
| 14 | `Pvc3.Yt5m` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `Pvc3.djcX` | func | `(i32) -> (i32)` |
| 16 | `Pvc3.PrNh` | func | `(i32 i32) -> (i32)` |
| 17 | `Pvc3.xOH6` | func | `(i32 i32) -> (i32)` |
| 18 | `Pvc3.OirZ` | func | `(i32 i32) -> ()` |
| 19 | `Pvc3.UNPA` | func | `(i32) -> (i32)` |
| 20 | `Pvc3.mCuZ` | func | `(i32) -> (i32)` |
| 21 | `Pvc3.l8gd` | func | `(i32 i32 i32) -> ()` |
| 22 | `Pvc3.F7Mv` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `Pvc3.FWGa` | func | `(i32) -> (i32)` |
| 24 | `Pvc3.ik0r` | func | `(i32) -> (i32)` |
| 25 | `Pvc3.hLht` | func | `(i32 i32) -> ()` |
| 26 | `Pvc3.gvfZ` | func | `(i32 i32) -> (i32)` |
| 27 | `Pvc3.Sp7i` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `Pvc3.gt8t` | func | `(i32) -> (i32)` |
| 29 | `Pvc3.tuJj` | func | `(i32) -> (i32)` |
| 30 | `Pvc3.xFUk` | func | `(i32) -> (i32)` |
| 31 | `Pvc3.c7Vj` | func | `(i32) -> (i32)` |
| 32 | `Pvc3.EWPE` | func | `(i32) -> (i32)` |
| 33 | `Pvc3.eS2V` | func | `(i32 i32 i32) -> ()` |
| 34 | `Pvc3.W9Rx` | func | `(i32 i32) -> (i32)` |
| 35 | `Pvc3.mIYX` | func | `(i32) -> (i32)` |
| 36 | `Pvc3.vk3c` | func | `(i32) -> ()` |
| 37 | `Pvc3.idvc` | func | `(i32) -> (i32)` |
| 38 | `Pvc3.zIVl` | func | `(i32) -> (i32)` |
| 39 | `Pvc3.Nfd4` | func | `(i32) -> ()` |
| 40 | `Pvc3.d7Jw` | func | `(i32 i32) -> (i32)` |
| 41 | `Pvc3.S5xV` | func | `(i32) -> ()` |
| 42 | `Pvc3.uNEj` | func | `(i32 i32) -> ()` |
| 43 | `Pvc3.tVKj` | func | `(i32 i32 i32) -> (i32)` |
| 44 | `Pvc3.Ao6u` | func | `(i32) -> ()` |
| 45 | `Pvc3.tAnc` | func | `(i32) -> ()` |
| 46 | `Pvc3.j3kJ` | func | `() -> (i32)` |
| 47 | `Pvc3.oqK4` | func | `(i32 i32) -> (i32)` |
| 48 | `Pvc3.xnYx` | func | `(i32 i32) -> (i32)` |
| 49 | `Pvc3.rlBI` | func | `(i32) -> (i32)` |
| 50 | `Pvc3.Di7t` | func | `(i32) -> (i32)` |
| 51 | `Pvc3.Iouz` | func | `(i32) -> (i32)` |
| 52 | `Pvc3.aDDv` | func | `(i32 i32) -> ()` |
| 53 | `Pvc3.mtCk` | func | `(i32) -> (i32)` |
| 54 | `Pvc3.Onnl` | func | `(i32) -> ()` |
| 55 | `Pvc3.e9ef` | func | `(i32 i32) -> (i32)` |
| 56 | `Pvc3.OcYx` | func | `(i32 i32 i32) -> (i32)` |
| 57 | `Pvc3.GOKO` | func | `(i32) -> (i32)` |
| 58 | `Pvc3.OAVu` | func | `(i32 i32 i32) -> ()` |
| 59 | `Pvc3.biuD` | func | `(i32 i32) -> ()` |
| 60 | `Pvc3.mhIT` | func | `(i32) -> (i32)` |
| 61 | `Pvc3.uZoN` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 62 | `Pvc3.EsAc` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 63 | `Pvc3.Aqmk` | func | `(i32) -> ()` |
| 64 | `Pvc3.Gs8z` | func | `(i32 i32 i32) -> ()` |
| 65 | `Pvc3.wuiD` | func | `(i32 i32) -> ()` |
| 66 | `Pvc3.GTnm` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 67 | `Pvc3.BWQP` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 68 | `Pvc3.ClgF` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 69 | `Pvc3.pfM3` | func | `(i32 i32 f64) -> ()` |
| 70 | `Pvc3.UFda` | func | `(i32) -> (i32)` |
| 71 | `Pvc3.x5zM` | func | `(i32 i32) -> ()` |
| 72 | `Pvc3.acWw` | func | `(i32 i32 i32) -> ()` |
| 73 | `Pvc3.EGqR` | func | `(i32 i32 i32 i32) -> ()` |
| 74 | `Pvc3.sbpW` | func | `(i32) -> ()` |
| 75 | `Pvc3.U3vc` | func | `(i32 i32 i32) -> ()` |
| 76 | `Pvc3.KcvE` | func | `(i32 i32) -> ()` |
| 77 | `Pvc3.jjO6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 78 | `Pvc3.ZqNx` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 79 | `Pvc3.H95p` | func | `(i32 i32 i32) -> ()` |
| 80 | `Pvc3.uo8e` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 81 | `Pvc3.suYi` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 82 | `Pvc3.iBTh` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 83 | `Pvc3.Rll4` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `Pvc3.MjSV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `Pvc3.oRSB` | func | `(i32 i32 i32) -> ()` |
| 86 | `Pvc3.aMV0` | func | `(i32 i32) -> (i32)` |
| 87 | `Pvc3.nNKh` | func | `(i32) -> (i32)` |
| 88 | `Pvc3.dNUC` | func | `(i32) -> (i32)` |
| 89 | `Pvc3.r6Yy` | func | `(i32) -> (i32)` |
| 90 | `Pvc3.sMqn` | func | `(i32 i32) -> (i32)` |
| 91 | `Pvc3.ybyp` | func | `(i32) -> ()` |
| 92 | `Pvc3.mSL1` | func | `(i32) -> (i32)` |
| 93 | `Pvc3.ts8o` | func | `(i32 i32) -> (i32)` |
| 94 | `Pvc3.nOqE` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `Pvc3.qVBL` | func | `(i32 i32 i32) -> ()` |
| 96 | `Pvc3.ZIzC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `Pvc3.SKMM` | func | `() -> (f64)` |
| 98 | `Pvc3.y1hk` | func | `() -> (f64)` |
| 99 | `Pvc3.bJIm` | func | `(i32 i32) -> ()` |
| 100 | `Pvc3.Lwby` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `Pvc3.qc4U` | func | `(i32) -> (i32)` |
| 102 | `Pvc3.EgmA` | func | `(i32) -> (i32)` |
| 103 | `Pvc3.Vu2P` | func | `(i32) -> (i32)` |
| 104 | `Pvc3.Huee` | func | `() -> (i32)` |
| 105 | `Pvc3.NJWU` | func | `() -> (i32)` |
| 106 | `Pvc3.iVqL` | func | `() -> (i32)` |
| 107 | `Pvc3.aIVK` | func | `() -> (i32)` |
| 108 | `Pvc3.hEQe` | func | `(i32 i32) -> (i32)` |
| 109 | `Pvc3.iYjP` | func | `(i32) -> ()` |
| 110 | `Pvc3.KFy3` | func | `(i32 i32) -> (i32)` |
| 111 | `Pvc3.K5ks` | func | `(i32) -> (i32)` |
| 112 | `Pvc3.Ik6i` | func | `() -> (f64)` |
| 113 | `Pvc3.ysIW` | func | `(i32) -> (i32)` |
| 114 | `Pvc3.HUNP` | func | `(i32 i32) -> ()` |
| 115 | `Pvc3.AYEb` | func | `(i32 i32) -> ()` |
| 116 | `Pvc3.JJqO` | func | `(i32 i32) -> ()` |
| 117 | `Pvc3.mZmp` | func | `(i32 f32) -> ()` |
| 118 | `Pvc3.oMRz` | func | `(i32 f32) -> ()` |
| 119 | `Pvc3.Hskk` | func | `(i32 i32) -> ()` |
| 120 | `Pvc3.hIWK` | func | `(i32 i32) -> ()` |
| 121 | `Pvc3.VRyw` | func | `(i32 i32) -> ()` |
| 122 | `Pvc3.sLHt` | func | `(i32 i32) -> ()` |
| 123 | `Pvc3.yRmW` | func | `(i32 i32 i32) -> ()` |
| 124 | `Pvc3.mY5a` | func | `(i32 i32) -> (i32)` |
| 125 | `Pvc3.v0jW` | func | `(i32 i32) -> ()` |
| 126 | `Pvc3.iWBW` | func | `(i32 i32) -> ()` |
| 127 | `Pvc3.k8hi` | func | `(i32 i32) -> ()` |
| 128 | `Pvc3.e5VI` | func | `(i32 i32) -> ()` |
| 129 | `Pvc3.Rv6Z` | func | `(i32 f64) -> ()` |
| 130 | `Pvc3.B8SL` | func | `(i32 f64) -> ()` |
| 131 | `Pvc3.f6Dn` | func | `(i32 i32) -> ()` |
| 132 | `Pvc3.onyL` | func | `(i32 i32 i32) -> ()` |
| 133 | `Pvc3.IoJn` | func | `(i32 i32) -> ()` |
| 134 | `Pvc3.LqZp` | func | `(i32 i32) -> (i32)` |
| 135 | `Pvc3.zoxn` | func | `(i32 i32 i32) -> ()` |
| 136 | `Pvc3.czAF` | func | `(i32 i32 i32) -> ()` |
| 137 | `Pvc3.iTn8` | func | `(i32 i32) -> (i32)` |
| 138 | `Pvc3.YERd` | func | `(i32 i32) -> (i32)` |
| 139 | `Pvc3.ikyR` | func | `(i32 i32 i32) -> ()` |
| 140 | `Pvc3.EYAB` | func | `(i32 i32 i32) -> ()` |
| 141 | `Pvc3.rzKR` | func | `(i32 i32) -> (i32)` |
| 142 | `Pvc3.uwwJ` | func | `(i32 i32) -> ()` |
| 143 | `Pvc3.YP48` | func | `(i32 i32) -> ()` |
| 144 | `Pvc3.vhZT` | func | `(i32 i32) -> ()` |
| 145 | `Pvc3.mjqN` | func | `(i32 i32) -> ()` |
| 146 | `Pvc3.KxZi` | func | `(i32 i32) -> ()` |
| 147 | `Pvc3.FFfg` | func | `(i32 i32) -> ()` |
| 148 | `Pvc3.Wjtu` | func | `(i32 i32) -> ()` |
| 149 | `Pvc3.FSVh` | func | `(i32 f64) -> ()` |
| 150 | `Pvc3.LTLR` | func | `(i32 i32) -> ()` |
| 151 | `Pvc3.Eybc` | func | `(i32 i32) -> ()` |
| 152 | `Pvc3.paNZ` | func | `(i32 i32) -> ()` |
| 153 | `Pvc3.ONRC` | func | `(i32 i32) -> ()` |
| 154 | `Pvc3.Ix2n` | func | `(i32 i32) -> ()` |
| 155 | `Pvc3.vrJm` | func | `(i32 i32) -> ()` |
| 156 | `Pvc3.aTty` | func | `(i32 i32) -> ()` |
| 157 | `Pvc3.hNwA` | func | `(i32 i32) -> ()` |
| 158 | `Pvc3.i8Oa` | func | `(i32 i32) -> ()` |
| 159 | `Pvc3.udR1` | func | `(i32 i32 i32) -> ()` |
| 160 | `Pvc3.nbhp` | func | `(i32 i32 i32) -> ()` |
| 161 | `Pvc3.epHy` | func | `(i32 i32) -> (i32)` |
| 162 | `Pvc3.yqI2` | func | `(i32 i32) -> (i32)` |
| 163 | `Pvc3.dnvp` | func | `(i32 i32) -> ()` |
| 164 | `Pvc3.bIO5` | func | `(i32 i32) -> ()` |
| 165 | `Pvc3.YETf` | func | `(i32 f64) -> ()` |
| 166 | `Pvc3.Sd4Z` | func | `(i32 i32) -> ()` |
| 167 | `Pvc3.JZH1` | func | `(i32 i32) -> ()` |
| 168 | `Pvc3.kwDL` | func | `(i32 i32) -> ()` |
| 169 | `Pvc3.FHcM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 170 | `Pvc3.vPV3` | func | `(i32 f64) -> ()` |
| 171 | `Pvc3.rPh4` | func | `(i32 f64) -> ()` |
| 172 | `Pvc3.Z69y` | func | `(i32 f64) -> ()` |
| 173 | `Pvc3.k9Gf` | func | `(i32 f64) -> ()` |
| 174 | `Pvc3.fav0` | func | `(i32 i32) -> ()` |
| 175 | `Pvc3.VzmA` | func | `(i32 i32) -> ()` |
| 176 | `Pvc3.RSyI` | func | `(i32 i32) -> ()` |
| 177 | `Pvc3.FH7C` | func | `(i32 i32) -> ()` |
| 178 | `Pvc3.hv0e` | func | `(i32 i32) -> ()` |
| 179 | `Pvc3.ba5h` | func | `(i32 i32 i32) -> ()` |
| 180 | `Pvc3.cNCU` | func | `(i32 i32) -> ()` |
| 181 | `Pvc3.ycau` | func | `(i32 f32) -> ()` |
| 182 | `Pvc3.RwHc` | func | `(i32 i32) -> ()` |
| 183 | `Pvc3.d9OW` | func | `(i32 i32) -> ()` |
| 184 | `Pvc3.vEII` | func | `(i32 i32) -> ()` |
| 185 | `Pvc3.h1nq` | func | `(i32 i32) -> ()` |
| 186 | `Pvc3.yoFC` | func | `(i32 i32) -> ()` |
| 187 | `Pvc3.K0gv` | func | `(i32 i32) -> ()` |
| 188 | `Pvc3.ONi7` | func | `(i32 i32) -> ()` |
| 189 | `Pvc3.WSmk` | func | `(i32 i32) -> ()` |
| 190 | `Pvc3.u5P9` | func | `(i32 i32) -> ()` |
| 191 | `Pvc3.GeEw` | func | `(i32 i32) -> ()` |
| 192 | `Pvc3.fy8w` | func | `(i32 i32) -> ()` |
| 193 | `Pvc3.lgkF` | func | `(i32 i32) -> ()` |
| 194 | `Pvc3.CTLr` | func | `(i32 i32) -> (i32)` |
| 195 | `Pvc3.j96q` | func | `(i32 i32 i32 i32) -> ()` |
| 196 | `Pvc3.kaMx` | func | `(i32 i32) -> ()` |
| 197 | `Pvc3.PTJa` | func | `(i32 i32 i32) -> ()` |
| 198 | `Pvc3.KJMn` | func | `(i32 i32) -> (i32)` |
| 199 | `Pvc3.DrhZ` | func | `(i32) -> (i32)` |
| 200 | `Pvc3.IoZH` | func | `(i32 i32) -> ()` |
| 201 | `Pvc3.FP5v` | func | `(i32 i32) -> ()` |
| 202 | `Pvc3.yOOU` | func | `(i32 i32) -> ()` |
| 203 | `Pvc3.G48k` | func | `(i32 i32) -> ()` |
| 204 | `Pvc3.OfV7` | func | `(i32 i32) -> ()` |
| 205 | `Pvc3.j3cT` | func | `(i32 i32) -> ()` |
| 206 | `Pvc3.u5vP` | func | `(i32 i32) -> ()` |
| 207 | `Pvc3.UpXK` | func | `(i32 i32) -> ()` |
| 208 | `Pvc3.rhrg` | func | `(i32) -> (i32)` |
| 209 | `Pvc3.m8fP` | func | `(i32 i32 i32) -> ()` |
| 210 | `Pvc3.BSQj` | func | `(i32 i32) -> ()` |
| 211 | `Pvc3.uKc7` | func | `(i32 i32 i32 i32) -> ()` |
| 212 | `Pvc3.iTRh` | func | `(i32 i32) -> ()` |
| 213 | `Pvc3.fNKp` | func | `(i32) -> ()` |
| 214 | `Pvc3.pUSY` | func | `(i32 i32) -> ()` |
| 215 | `Pvc3.pJC7` | func | `(i32) -> (i32)` |
| 216 | `Pvc3.UblO` | func | `(i32 i32 i32) -> ()` |
| 217 | `Pvc3.fVhx` | func | `(i32 i32) -> ()` |
| 218 | `Pvc3.DlNa` | func | `(i32 i32) -> ()` |
| 219 | `Pvc3.Ua49` | func | `(i32 i32) -> ()` |
| 220 | `Pvc3.L6mO` | func | `(i32 i32) -> ()` |
| 221 | `Pvc3.Wi5n` | func | `(i32 i32) -> (i32)` |
| 222 | `Pvc3.xiez` | func | `(i32 i32) -> ()` |
| 223 | `Pvc3.Pjye` | func | `(i32 i32) -> ()` |
| 224 | `Pvc3.V2G0` | func | `(i32 i32) -> ()` |
| 225 | `Pvc3.B5DB` | func | `(i32 i32) -> ()` |
| 226 | `Pvc3.Wcr4` | func | `(i32 i32) -> ()` |
| 227 | `Pvc3.TfGp` | func | `(i32 i32) -> ()` |
| 228 | `Pvc3.Btr9` | func | `(i32 i32) -> ()` |
| 229 | `Pvc3.gN2j` | func | `(i32 i32 f64 f64) -> (i32)` |
| 230 | `Pvc3.z1sS` | func | `(i32) -> (i32)` |
| 231 | `Pvc3.teYJ` | func | `(i32) -> ()` |
| 232 | `Pvc3.BbYD` | func | `(i32 f64) -> ()` |
| 233 | `Pvc3.Mdax` | func | `(i32 i32) -> ()` |
| 234 | `Pvc3.gzuP` | func | `(i32 i32) -> ()` |
| 235 | `Pvc3.Dy5A` | func | `(i32 i32 i32) -> ()` |
| 236 | `Pvc3.dXzV` | func | `(i32 i32) -> (i32)` |
| 237 | `Pvc3.FSvX` | func | `(i32 i32) -> ()` |
| 238 | `Pvc3.uRlg` | func | `(i32 i32) -> ()` |
| 239 | `Pvc3.zXnp` | func | `(i32 i32) -> ()` |
| 240 | `Pvc3.YBsS` | func | `(i32 i32 i32) -> ()` |
| 241 | `Pvc3.JLIu` | func | `(i32 i32) -> ()` |
| 242 | `Pvc3.btPV` | func | `(i32 i32) -> ()` |
| 243 | `Pvc3.yNWP` | func | `(i32 i32) -> ()` |
| 244 | `Pvc3.DGU0` | func | `(i32 i32 i32) -> ()` |
| 245 | `Pvc3.ahSb` | func | `(i32 i32) -> ()` |
| 246 | `Pvc3.aegz` | func | `(i32 i32) -> ()` |
| 247 | `Pvc3.NceY` | func | `(i32 i32 i32) -> ()` |
| 248 | `Pvc3.n7b4` | func | `(i32 i32) -> (i32)` |
| 249 | `Pvc3.LqBm` | func | `(i32 i32) -> ()` |
| 250 | `Pvc3.dd15` | func | `(i32 i32 i32) -> ()` |
| 251 | `Pvc3.rF4K` | func | `(i32 i32) -> ()` |
| 252 | `Pvc3.WTzS` | func | `(i32 f64) -> ()` |
| 253 | `Pvc3.lCll` | func | `(i32 i32) -> ()` |
| 254 | `Pvc3.LCy9` | func | `(i32 f64) -> ()` |
| 255 | `Pvc3.M9uk` | func | `(i32 i32 i32) -> ()` |
| 256 | `Pvc3.OiIe` | func | `(i32 i32) -> ()` |
| 257 | `Pvc3.Spn4` | func | `(i32 i32 i32) -> ()` |
| 258 | `Pvc3.fPge` | func | `(i32 i32) -> ()` |
| 259 | `Pvc3.SXQz` | func | `(i32 i32) -> ()` |
| 260 | `Pvc3.Gqk2` | func | `(i32 i32) -> ()` |
| 261 | `Pvc3.C64N` | func | `(i32 i32 i32) -> ()` |
| 262 | `Pvc3.ZHcx` | func | `(i32 i32) -> ()` |
| 263 | `Pvc3.QkDE` | func | `(i32 i32) -> ()` |
| 264 | `Pvc3.ZRGm` | func | `(i32 i32) -> ()` |
| 265 | `Pvc3.K0Qh` | func | `(i32 i32) -> ()` |
| 266 | `Pvc3.eJ0e` | func | `(i32 f32) -> ()` |
| 267 | `Pvc3.xGEN` | func | `(i32 f32) -> ()` |
| 268 | `Pvc3.u3si` | func | `(i32 i32) -> ()` |
| 269 | `Pvc3.CRQp` | func | `(i32 i32) -> ()` |
| 270 | `Pvc3.DmgM` | func | `(i32 i32) -> ()` |
| 271 | `Pvc3.Kzwm` | func | `(i32 i32) -> ()` |
| 272 | `Pvc3.vXRn` | func | `(i32 i32) -> ()` |
| 273 | `Pvc3.dRU4` | func | `(i32 i32) -> ()` |
| 274 | `Pvc3.Nqz6` | func | `(i32 i32) -> ()` |
| 275 | `Pvc3.q9gW` | func | `(i32 i32) -> ()` |
| 276 | `Pvc3.wQEj` | func | `(i32 i32) -> ()` |
| 277 | `Pvc3.IIrx` | func | `(i32 i32) -> ()` |
| 278 | `Pvc3.Sozr` | func | `(i32 i32) -> ()` |
| 279 | `Pvc3.UYmS` | func | `(i32 i32) -> ()` |
| 280 | `Pvc3.PpEZ` | func | `(i32 i32) -> ()` |
| 281 | `Pvc3.LcNS` | func | `(i32 i32) -> ()` |
| 282 | `Pvc3.O7jJ` | func | `(i32 i32) -> ()` |
| 283 | `Pvc3.TJW0` | func | `(i32 i32) -> ()` |
| 284 | `Pvc3.PbYg` | func | `(i32 i32) -> ()` |
| 285 | `Pvc3.KVZU` | func | `(i32 i32) -> ()` |
| 286 | `Pvc3.GecW` | func | `(i32 i32 i32) -> ()` |
| 287 | `Pvc3.av43` | func | `(i32 i32 i32) -> ()` |
| 288 | `Pvc3.VPbs` | func | `(i32 i32) -> ()` |
| 289 | `Pvc3.pBQ2` | func | `(i32 i32) -> ()` |
| 290 | `Pvc3.pDoE` | func | `(i32 i32) -> ()` |
| 291 | `Pvc3.KFXO` | func | `(i32 i32) -> ()` |
| 292 | `Pvc3.jRxE` | func | `(i32 i32) -> ()` |
| 293 | `Pvc3.IZG6` | func | `(i32 i32) -> ()` |
| 294 | `Pvc3.GwPj` | func | `(i32 i32) -> ()` |
| 295 | `Pvc3.NOEc` | func | `(i32 i32) -> ()` |
| 296 | `Pvc3.h7Nf` | func | `(i32 i32) -> ()` |
| 297 | `Pvc3.ChCi` | func | `(i32 i32) -> ()` |
| 298 | `Pvc3.NJ8n` | func | `(i32 i32) -> ()` |
| 299 | `Pvc3.INlv` | func | `(i32 i32) -> (i32)` |
| 300 | `Pvc3.t1GJ` | func | `(i32 i32) -> ()` |
| 301 | `Pvc3.d0zv` | func | `(i32 i32 i32) -> ()` |
| 302 | `Pvc3.nxgf` | func | `(i32 i32) -> ()` |
| 303 | `Pvc3.aNaC` | func | `(i32 i32) -> ()` |
| 304 | `Pvc3.XdWS` | func | `(i32 i32) -> ()` |
| 305 | `Pvc3.YPID` | func | `(i32 i32 i32) -> ()` |
| 306 | `Pvc3.Ygt6` | func | `(i32 i32) -> (i32)` |
| 307 | `Pvc3.ueQq` | func | `(i32 i32 i32) -> ()` |
| 308 | `Pvc3.eZDX` | func | `(i32 i32 i32) -> ()` |
| 309 | `Pvc3.GzsQ` | func | `(i32 i32) -> ()` |
| 310 | `Pvc3.iukW` | func | `(i32 i32) -> ()` |
| 311 | `Pvc3.b3k7` | func | `(i32 i32) -> ()` |
| 312 | `Pvc3.IhyO` | func | `(i32 i32) -> ()` |
| 313 | `Pvc3.EeiW` | func | `(i32 i32) -> (i32)` |
| 314 | `Pvc3.HGZb` | func | `(i32) -> (i32)` |
| 315 | `Pvc3.LyrS` | func | `(i32) -> (i32)` |
| 316 | `Pvc3.rUTM` | func | `(i32) -> (i32)` |
| 317 | `Pvc3.Bg4F` | func | `(i32) -> (i32)` |
| 318 | `Pvc3.QIcD` | func | `(i32) -> (i32)` |
| 319 | `Pvc3.KClu` | func | `(i32) -> (i32)` |
| 320 | `Pvc3.Qg7R` | func | `(i32) -> (i32)` |
| 321 | `Pvc3.qSXj` | func | `(i32) -> (i32)` |
| 322 | `Pvc3.HeZc` | func | `(i32) -> (i32)` |
| 323 | `Pvc3.TW62` | func | `(i32) -> (i32)` |
| 324 | `Pvc3.anU4` | func | `(i32) -> (i32)` |
| 325 | `Pvc3.d6Nz` | func | `(i32) -> (i32)` |
| 326 | `Pvc3.aGLU` | func | `(i32) -> (i32)` |
| 327 | `Pvc3.ZCrz` | func | `(i32) -> (i32)` |
| 328 | `Pvc3.utfE` | func | `(i32) -> (f64)` |
| 329 | `Pvc3.T4zM` | func | `(i32) -> (f64)` |
| 330 | `Pvc3.Uo0z` | func | `(i32) -> (i32)` |
| 331 | `Pvc3.mAAK` | func | `(i32) -> (f64)` |
| 332 | `Pvc3.xiWc` | func | `(i32) -> (i32)` |
| 333 | `Pvc3.tj9x` | func | `(i32) -> (i32)` |
| 334 | `Pvc3.FuPd` | func | `(i32) -> (i32)` |
| 335 | `Pvc3.WjjD` | func | `(i32) -> (i32)` |
| 336 | `Pvc3.QSXk` | func | `(i32) -> (i32)` |
| 337 | `Pvc3.Qy2p` | func | `(i32) -> (i32)` |
| 338 | `Pvc3.YIM3` | func | `(i32) -> (i32)` |
| 339 | `Pvc3.V4ZR` | func | `(i32) -> (i32)` |
| 340 | `Pvc3.L8Tq` | func | `(i32) -> (i32)` |
| 341 | `Pvc3.UVl0` | func | `(i32) -> (i32)` |
| 342 | `Pvc3.UkVo` | func | `(i32) -> (i32)` |
| 343 | `Pvc3.QJuT` | func | `(i32) -> (i32)` |
| 344 | `Pvc3.oP3Y` | func | `(i32) -> (i32)` |
| 345 | `Pvc3.Fq4m` | func | `(i32 i32 i32) -> (i32)` |
| 346 | `Pvc3.glCZ` | func | `() -> (i32)` |
| 347 | `Pvc3.AQhr` | func | `(i32 i32) -> ()` |
| 348 | `Pvc3.tyqs` | func | `(i32 i32 i32) -> ()` |
| 349 | `Pvc3.FWOX` | func | `(i32 i32 i32) -> ()` |
| 350 | `Pvc3.r3Rc` | func | `(i32 i32) -> (i32)` |
| 351 | `Pvc3.he3i` | func | `(i32) -> (i32)` |
| 352 | `Pvc3.xIh0` | func | `(i32 i32 i32) -> (i32)` |
| 353 | `Pvc3.JTVT` | func | `(i32) -> ()` |
| 354 | `Pvc3.pVi9` | func | `(i32) -> (i32)` |
| 355 | `Pvc3.RZ05` | func | `(i32 i32) -> ()` |
| 356 | `Pvc3.zJhR` | func | `(i32) -> (i32)` |
| 357 | `Pvc3.CUrR` | func | `(i32) -> (i32)` |
| 358 | `Pvc3.Ayx4` | func | `(i32) -> (i32)` |
| 359 | `Pvc3.p94l` | func | `(i32) -> (i32)` |
| 360 | `Pvc3.Kcbb` | func | `(i32) -> (i32)` |
| 361 | `Pvc3.HjmP` | func | `(i32 i32) -> ()` |
| 362 | `Pvc3.bqpX` | func | `(i32 i32) -> ()` |
| 363 | `Pvc3.ZcPa` | func | `(i32 i32) -> ()` |
| 364 | `Pvc3.Ng3A` | func | `(i32 i32) -> ()` |
| 365 | `Pvc3.PRgl` | func | `(i32 i32) -> ()` |
| 366 | `Pvc3.c9Hn` | func | `(i32 i32) -> ()` |
| 367 | `Pvc3.U0xz` | func | `(i32 i32) -> ()` |
| 368 | `Pvc3.FcpL` | func | `(i32 i32 i32) -> ()` |
| 369 | `Pvc3.mZ9G` | func | `(i32 i32) -> ()` |
| 370 | `Pvc3.sh6F` | func | `(i32 i32) -> (i32)` |
| 371 | `Pvc3.MVb3` | func | `(i32) -> (i32)` |
| 372 | `Pvc3.Ekxw` | func | `(i32) -> (i32)` |
| 373 | `Pvc3.bVP6` | func | `(i32 i32) -> ()` |
| 374 | `Pvc3.L1R9` | func | `(i32) -> (i32)` |
| 375 | `Pvc3.I6yo` | func | `(i32 f64 f64) -> (i32)` |
| 376 | `Pvc3.zZG5` | func | `(i32 i32 i32) -> (i32)` |
| 377 | `Pvc3.a7Pn` | func | `(i32 i32) -> ()` |
| 378 | `Pvc3.pOTV` | func | `(i32) -> (i32)` |
| 379 | `Pvc3.vQDz` | func | `(i32) -> (i32)` |
| 380 | `Pvc3.UvxB` | func | `(i32) -> (i32)` |
| 381 | `Pvc3.KEtr` | func | `(i32) -> (i32)` |
| 382 | `Pvc3.jlbi` | func | `(i32) -> (i32)` |
| 383 | `Pvc3.LaGK` | func | `(i32) -> (i32)` |
| 384 | `Pvc3.r97v` | func | `(i32 i32) -> ()` |
| 385 | `Pvc3.sQv1` | func | `(i32 i32) -> (i32)` |
| 386 | `Pvc3.CG4K` | func | `(i32 i32) -> (i32)` |
| 387 | `Pvc3.nWCK` | func | `(i32 i32) -> (i32)` |
| 388 | `Pvc3.rggV` | func | `(i32 i32) -> (i32)` |
| 389 | `Pvc3.ejKz` | func | `(i32 i32) -> (i32)` |
| 390 | `Pvc3.Lz7D` | func | `(i32 i32) -> (i32)` |
| 391 | `Pvc3.egaQ` | func | `(f64) -> (i32)` |
| 392 | `Pvc3.HNcB` | func | `(i32 i32) -> (i32)` |
| 393 | `Pvc3.mV0a` | func | `(i32 i32) -> (i32)` |

## Exports

170 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `LA6p` | func | 2632 | `(i32) -> (i32)` |
| `c9wh` | func | 2822 | `(i32 i32) -> ()` |
| `vdpT` | func | 2522 | `(i32 i32) -> (i32)` |
| `HUaL` | func | 2651 | `(i32) -> (i32)` |
| `OBht` | func | 988 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `sAcg` | func | 3160 | `(i32 i32) -> (i32)` |
| `e2YH` | func | 3401 | `(f64) -> (f64)` |
| `YmGb` | func | 2486 | `(i32 i32) -> (i32)` |
| `P84M` | func | 2487 | `(i32 i32) -> (i32)` |
| `Kb06` | func | 3198 | `(i32 i32) -> (i32 i32)` |
| `y9hn` | func | 2636 | `(i32) -> (i32)` |
| `lwoa` | func | 3140 | `() -> ()` |
| `BOkE` | func | 809 | `(i32 i32) -> (i32)` |
| `pmbx` | func | 3322 | `(i32 i32 i32) -> ()` |
| `HHEc` | func | 1288 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HMGU` | func | 2565 | `(i32) -> (i32)` |
| `hIwM` | func | 2652 | `(i32) -> (i32)` |
| `zf6b` | func | 2432 | `(i32 i32) -> ()` |
| `WYGr` | func | 3204 | `(i32 i32) -> (i32 i32)` |
| `vnjK` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `FAMp` | func | 3331 | `(i32) -> ()` |
| `mJzU` | func | 2670 | `(i32) -> (i32)` |
| `kEaZ` | func | 2720 | `() -> (i32)` |
| `zVpG` | func | 1384 | `(i32 i32 i32) -> ()` |
| `Gcyc` | func | 1614 | `(i32 i32 i32 i32) -> (i32)` |
| `cewA` | func | 3214 | `(i32) -> (i32 i32)` |
| `oZbV` | func | 2160 | `(i32 f64) -> (i32)` |
| `MSlx` | func | 2637 | `(i32) -> (i32)` |
| `cFdy` | global | 2 | `` |
| `HrC9` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `FnpS` | func | 1615 | `(i32) -> (i32)` |
| `kkIv` | func | 1532 | `(i32 i32) -> (i32)` |
| `Puw6` | func | 1833 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `bwP0` | func | 2660 | `(i32) -> (i32)` |
| `gcs7` | func | 1442 | `(i32 i32) -> (i32)` |
| `Gv4r` | func | 1655 | `(i32 f64) -> (f64)` |
| `no94` | func | 2633 | `(i32) -> (i32)` |
| `LKGO` | func | 2661 | `(i32 i32) -> (i32)` |
| `JWtL` | func | 1330 | `(i32 i32 i32 i32) -> (i32)` |
| `CpAm` | func | 3333 | `() -> ()` |
| `c73d` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `cjou` | func | 2177 | `(i32 f64 f64 f64) -> (i32)` |
| `vRoR` | func | 2647 | `(i32 i32) -> ()` |
| `yZvN` | func | 1506 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wGKY` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `yt5l` | func | 2485 | `(i32 i32) -> (i32)` |
| `wHia` | func | 3263 | `(i32 i32 i32) -> (i32)` |
| `iZIN` | func | 1652 | `(i32 i32) -> (i32)` |
| `up0R` | func | 779 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kXPi` | func | 1856 | `(i32) -> (i32)` |
| `FLvx` | func | 2025 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `KhSs` | func | 2331 | `(i32 i32) -> (i32)` |
| `dCZP` | func | 2735 | `(i32) -> ()` |
| `ibCC` | func | 1438 | `(i32) -> ()` |
| `mIlz` | func | 2583 | `(i32) -> (i32)` |
| `Xg3z` | func | 3167 | `(i32 i32 i32 i32) -> (i32)` |
| `sige` | func | 2635 | `(i32) -> ()` |
| `LPSI` | func | 2700 | `(i32 i32) -> ()` |
| `kNtN` | func | 2977 | `(i32) -> (i32)` |
| `UhJX` | func | 1955 | `() -> (i32)` |
| `ofWg` | func | 3213 | `(i32) -> (i32 i32)` |
| `UPzU` | func | 2628 | `(i32) -> (f64)` |
| `OU6Y` | func | 1685 | `(i32 i32 i32 i32) -> (i32)` |
| `AlE3` | func | 2631 | `(i32) -> (i32)` |
| `aSSq` | func | 1336 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `bHMf` | func | 951 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `FWIu` | func | 2988 | `(i32) -> ()` |
| `HXOA` | func | 3230 | `() -> (i32 i32)` |
| `ZFdY` | func | 2097 | `(i32) -> (i32)` |
| `KYXk` | func | 1874 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dMle` | func | 2755 | `() -> (i32)` |
| `MNLg` | func | 768 | `(i32 i32) -> (i32)` |
| `d2Z8` | func | 2079 | `(i32) -> (i32)` |
| `sXMo` | func | 1880 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KKPd` | func | 1653 | `(i32 i32) -> (i32)` |
| `zc1P` | func | 1405 | `(i32) -> (i32)` |
| `cocN` | func | 1589 | `(i32 i32 i32 i32) -> ()` |
| `nwmG` | func | 3229 | `() -> (i32 i32)` |
| `G5RA` | func | 989 | `(i32 i32) -> (i32)` |
| `y9ep` | func | 2669 | `(i32) -> (i32)` |
| `XORP` | func | 3012 | `(i32) -> (i32)` |
| `f1UL` | func | 2133 | `(i32 i32) -> ()` |
| `gBCl` | func | 2662 | `(i32 i32) -> (i32)` |
| `cG2D` | func | 3212 | `(i32) -> (i32 i32)` |
| `tNlL` | func | 2634 | `(i32) -> (i32)` |
| `NFGt` | global | 1 | `` |
| `J0ep` | func | 3173 | `(i32 i32) -> ()` |
| `XNnq` | func | 2533 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32) -> (i32)` |
| `nhai` | func | 1945 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `snYn` | func | 3265 | `(i32 i32 i32) -> ()` |
| `QkFV` | func | 845 | `(i32) -> (i32)` |
| `M5zq` | func | 2614 | `(i32 i32) -> ()` |
| `EPh2` | func | 3406 | `() -> (i32)` |
| `Hnmw` | func | 2719 | `(i32) -> ()` |
| `R8uX` | func | 2836 | `(i32 i32) -> ()` |
| `EPbx` | func | 3228 | `() -> (i32 i32)` |
| `TjLD` | func | 2671 | `(i32) -> (i32)` |
| `A9Sr` | func | 1978 | `(i32 i32 i32 i32) -> (i32)` |
| `HIFs` | func | 2001 | `(i32 i32 f64 f64 f64) -> ()` |
| `lyHb` | func | 2966 | `(i32) -> (i32)` |
| `pDlp` | func | 1455 | `(i32 i32 i32) -> (i32)` |
| `Lj29` | func | 3405 | `() -> (i32)` |
| `zuN5` | func | 1636 | `(i32 i32) -> (i32)` |
| `vCpq` | func | 2099 | `(i32 i32 i32 i32) -> ()` |
| `HDAK` | func | 3416 | `(i32) -> ()` |
| `QEzA` | func | 1893 | `(i32 i32) -> (i32)` |
| `XYZy` | func | 2292 | `(i32 i32) -> (i32)` |
| `N2H9` | func | 1507 | `(i32 f64 f64) -> (i32)` |
| `UEGL` | func | 1230 | `(i32 i32) -> ()` |
| `vmpP` | func | 1379 | `(i32 i32 i32) -> (i32)` |
| `bbdV` | func | 1229 | `(i32 i32) -> (i32)` |
| `vyIP` | func | 1608 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Nmso` | func | 1566 | `() -> (i32)` |
| `UXt7` | func | 2538 | `(i32 i32 i32 i32) -> (i32)` |
| `KfVG` | func | 1413 | `(i32 i32) -> (i32)` |
| `nd8l` | func | 2033 | `(i32) -> ()` |
| `K4Eb` | func | 2942 | `(i32) -> (i32)` |
| `gm2H` | func | 1329 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `qV0m` | func | 3203 | `(i32 i32) -> (i32 i32)` |
| `PKHy` | func | 2654 | `(i32) -> (i32)` |
| `ma5q` | func | 2629 | `(i32) -> (i32)` |
| `VrEL` | func | 1731 | `(i32 f64 f64 f64) -> (i32)` |
| `D0G9` | func | 2404 | `(i32 i32) -> ()` |
| `u7Em` | func | 842 | `(i32 i32 i32 i32) -> (i32)` |
| `sR6h` | func | 2488 | `(i32 i32) -> (i32)` |
| `ilyP` | func | 2405 | `(i32 f64) -> (i32)` |
| `D4YV` | func | 1508 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `WXIc` | func | 1716 | `(i32 i32) -> (i32)` |
| `weae` | func | 848 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `VUrS` | func | 2950 | `(i32) -> (i32)` |
| `vcvd` | func | 2194 | `(i32 i32) -> ()` |
| `uEA4` | func | 3382 | `(i32) -> ()` |
| `mBIs` | func | 3201 | `(i32 i32) -> (i32 i32)` |
| `TvRD` | func | 3200 | `(i32 i32) -> (i32 i32)` |
| `Ec3s` | func | 713 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hg1N` | func | 3215 | `(i32) -> (i32 i32)` |
| `odoK` | func | 3377 | `() -> (f64)` |
| `Axli` | func | 1559 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `NFMT` | func | 2653 | `(i32 i32) -> ()` |
| `Hmiz` | func | 2353 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hZkS` | func | 1022 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Daqx` | func | 2465 | `(i32 i32 i32 i32) -> ()` |
| `mKOH` | func | 862 | `(i32 i32 i32) -> (i32)` |
| `J0Rs` | func | 3254 | `(i32 i32 i32 i32) -> ()` |
| `fO0J` | func | 3190 | `(i32 i32 i32) -> (i32 i32)` |
| `F0JB` | func | 1623 | `(i32 i32) -> (i32)` |
| `EdJ3` | func | 1795 | `(i32) -> ()` |
| `N1Bc` | func | 1727 | `(i32 i32) -> ()` |
| `kwu5` | func | 3216 | `(i32) -> (i32 i32)` |
| `rxvr` | func | 2638 | `(i32) -> (i32)` |
| `oJ2b` | func | 3211 | `(i32) -> (i32 i32)` |
| `LIMH` | func | 2007 | `(i32 i32) -> ()` |
| `OKj4` | func | 2754 | `(i32 i32) -> ()` |
| `cEVd` | func | 671 | `(i32 i32 i32) -> (i32)` |
| `Txmd` | func | 2615 | `(i32) -> (i32)` |
| `GAZ8` | func | 3292 | `() -> (i32)` |
| `gOfW` | func | 785 | `(i32 i32) -> (i32)` |
| `KIBV` | func | 1360 | `(i32 i32) -> (i32)` |
| `qhyR` | func | 1769 | `(i32 i32 i32 i32) -> (i32)` |
| `ZkTd` | func | 1962 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Lff2` | func | 3202 | `(i32 i32) -> (i32 i32)` |
| `BcF1` | func | 1010 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `youS` | func | 3199 | `(i32 i32) -> (i32 i32)` |
| `lgMh` | func | 3381 | `(i32) -> (i32)` |
| `DF3Z` | func | 2630 | `(i32) -> (i32)` |
| `jRTI` | func | 2218 | `(i32 i32) -> (i32)` |
| `E3SG` | func | 1665 | `(i32 i32 i32) -> (i32)` |
| `sEUs` | func | 1569 | `(i32) -> (i32)` |
| `D3cH` | func | 2018 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 845 · max 845
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2257920, `i32` = i32.const 2258484

## Functions

- 3,025 bodies · 4,142,840 code bytes · avg 1.3 KB
- instruction scan: 3,025 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 170 |
| <= 64 bytes | 113 |
| <= 128 bytes | 277 |
| <= 256 bytes | 399 |
| <= 512 bytes | 687 |
| <= 1024 bytes | 606 |
| <= 2048 bytes | 429 |
| <= 4096 bytes | 184 |
| <= 8192 bytes | 97 |
| <= 16384 bytes | 27 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32) -> ()` | 150 | 117,778 | 56,609 | local.get×16100, i32.const×6734, i32.add×3268, local.set×3248, i32.load×3016 |
| 1 | `(i32 i32 i32 i32) -> ()` | 218 | 195,037 | 88,336 | local.get×25973, i32.const×9814, i32.load×5552, local.set×4795, local.tee×4566 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 132 | 56,258 | 25,605 | local.get×7564, i32.const×3391, local.set×1401, i32.add×1293, i32.load×1168 |
| 3 | `(i32 i32) -> ()` | 105 | 36,615 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 58 | 29,792 | 14,312 | local.get×4209, i32.const×1738, i32.load×1042, local.set×931, i32.add×820 |
| 5 | `(i32 i32 i32) -> ()` | 66 | 30,661 | 13,617 | local.get×3991, i32.const×1839, i32.load×847, i32.add×623, local.tee×591 |
| 6 | `(i32 i32) -> ()` | 90 | 26,046 | 12,563 | local.get×3702, i32.const×1379, local.set×779, i32.load×721, local.tee×698 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 170 | 23,746 | 11,210 | local.get×3269, i32.const×1369, local.set×657, br_if×494, i32.load×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,835 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 106 | 20,589 | 7,881 | local.get×2959, i32.const×902, i64.store×835, i32.store×633, i64.const×483 |
| 22 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 23 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 26 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 43 | `(i32 i32 i32 i32 i32) -> ()` | 82 | 27,582 | 12,950 | local.get×3686, i32.const×1878, i32.add×765, local.set×717, end×580 |
| 66 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,605 | 13,066 | local.get×3810, i32.const×1687, i32.load×857, local.set×788, i32.add×672 |
| 200 | `(i32 i32) -> ()` | 10 | 30,134 | 14,535 | local.get×5127, i32.load×1394, i32.const×1130, end×911, i32.add×829 |
| 220 | `(i32) -> ()` | 19 | 23,308 | 10,931 | local.get×2739, i32.load×1499, i32.const×1189, local.tee×1013, end×857 |
| 730 | `(i32 i32) -> ()` | 139 | 42,975 | 20,266 | local.get×5275, i32.const×2347, local.tee×1198, i32.add×1066, local.set×1006 |
| 731 | `(i32 i32 i32 i32) -> ()` | 54 | 21,809 | 10,215 | local.get×2971, i32.const×1257, i32.load×778, i32.add×634, br_if×536 |
| 1046 | `(i32 i32) -> (i32)` | 40 | 20,198 | 7,815 | local.get×2521, i32.const×859, i64.store×586, i32.load×393, local.set×358 |
| 1624 | `(i32 i32) -> (i32)` | 182 | 55,135 | 19,838 | local.get×6600, i32.const×2596, i64.store×1935, i64.const×1087, i64.load×1068 |
| 2030 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2682 | `(i32 i32) -> ()` | 398 | 142,193 | 64,164 | local.get×18413, i32.const×8006, local.set×3828, i32.load×3150, end×2805 |
| 2973 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2992 | `(i32 i32) -> ()` | 143 | 33,660 | 15,072 | local.get×4234, i32.const×1988, local.set×803, local.tee×732, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
R8UnormR8SnormR8UintR8SintR16UintR16SintR16UnormR16SnormR16FloatRg8UnormRg8SnormRg8UintRg8SintR32UintR32SintR32FloatRg16UintRg16SintRg16UnormRg16SnormRg16FloatRgba8UnormRgba8UnormSrgbRgba8SnormRgba8Ui
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 554,136 |
| `i32.const` | 232,929 |
| `local.tee` | 101,816 |
| `local.set` | 96,628 |
| `i32.load` | 95,577 |
| `i32.add` | 89,145 |
| `end` | 81,079 |
| `br_if` | 65,304 |
| `i32.store` | 47,910 |
| `block` | 38,038 |
| `i64.store` | 33,701 |
| `i64.const` | 32,914 |
| `if` | 31,075 |
| `call` | 30,902 |
| `i64.load` | 24,933 |
| `i32.sub` | 24,708 |
| `br` | 23,650 |
| `i32.eqz` | 19,516 |
| `select` | 17,179 |
| `i32.and` | 16,537 |
| `i32.shl` | 16,500 |
| `i32.ne` | 16,149 |
| `i32.load8_u` | 15,732 |
| `i32.eq` | 14,050 |
| `i32.store8` | 13,661 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,025/3,025 (degraded: 0)
