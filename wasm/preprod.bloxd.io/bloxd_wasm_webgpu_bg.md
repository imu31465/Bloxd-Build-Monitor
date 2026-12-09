# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `8wx45.6e265ffb` · analyzed 2026-12-10T00:50:08+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.fefa6a313c1774a3da4e.wasm
> 5,800,113 bytes (5.5 MB) · sha256 `8f821cb4edafb50b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,779,932 → 5,800,113 bytes (+20,181)
- defined functions 3,270 → 3,299
- code bytes 4,572,654 → 4,591,392
- data bytes 1,156,185 → 1,157,459
- name-section module id `30e84ab94294289b.12948` → `aeb41f22246fd8d1.13019`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)`
- export identifiers rotated by the obfuscator: 2/172 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `bloxdRenderDebugAndroidMacintoshWindowsChrome/iPhoneiPodiPad`; `if (CANVAS_ALPHA_ONE) { colour.a = select(1.0, clamp(bloxdSp`; `mask pre-passfamilies/terrain.wgslreturn terrainFragment(ver`
- removed embedded strings: `mask pre-passfamilies/terrain.wgslreturn terrainFragment(ver`; `terrain-atlas1-packed-cells-underwaterterrain-atlas1-lit-pac`; `terrain-atlasn-packed-cells-underwaterterrain-atlasn-lit-pac`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,299 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,591,392 (4.4 MB) |
| Total local variables | 35,286 |
| Instructions (scanable bodies) | 2,148,244 |
| Data segments / bytes | 3,974 / 1,157,459 |
| Element segments / entries | 1 / 890 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `aeb41f22246fd8d1.13019` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,643 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,362 | 3299 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,787 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,597,441 | 3299 |
| 11 | data | 1,189,617 | 3974 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `wq4X.SGMP` | memory | `[128..14648]` |
| 0 | `wq4X.Cv3h` | func | `(i32) -> (i32)` |
| 1 | `wq4X.PDBp` | func | `(i32) -> (f64)` |
| 2 | `wq4X.QBTd` | func | `(i32) -> (i32)` |
| 3 | `wq4X.sePX` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `wq4X.m6wf` | func | `(i32) -> (i32)` |
| 5 | `wq4X.OGC7` | func | `(i32) -> ()` |
| 6 | `wq4X.P6ne` | func | `(i32 i32) -> ()` |
| 7 | `wq4X.W0jc` | func | `(i32 i32) -> ()` |
| 8 | `wq4X.xm1V` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `wq4X.Xu63` | func | `(i32 i32) -> (i32)` |
| 10 | `wq4X.kbjk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `wq4X.NX1c` | func | `(i32 i32) -> (i32)` |
| 12 | `wq4X.Kbxd` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `wq4X.ByCs` | func | `(i32) -> (i32)` |
| 14 | `wq4X.sGfh` | func | `(i32 i32) -> (i32)` |
| 15 | `wq4X.aFm4` | func | `(i32 i32) -> (i32)` |
| 16 | `wq4X.syMt` | func | `(i32 i32) -> ()` |
| 17 | `wq4X.tr6B` | func | `(i32) -> (i32)` |
| 18 | `wq4X.X6BE` | func | `(i32) -> (i32)` |
| 19 | `wq4X.Egmw` | func | `(i32) -> (i32)` |
| 20 | `wq4X.hUs9` | func | `(i32 i32) -> (i32)` |
| 21 | `wq4X.OIV2` | func | `(i32 i32 i32) -> ()` |
| 22 | `wq4X.jkNU` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `wq4X.v9vz` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `wq4X.fJGP` | func | `(i32) -> (i32)` |
| 25 | `wq4X.Y59A` | func | `(i32) -> (i32)` |
| 26 | `wq4X.oyJX` | func | `(i32) -> (i32)` |
| 27 | `wq4X.UQxS` | func | `(i32) -> (i32)` |
| 28 | `wq4X.sNUW` | func | `(i32) -> (i32)` |
| 29 | `wq4X.SQvm` | func | `(i32) -> (i32)` |
| 30 | `wq4X.IZ6l` | func | `() -> (i32)` |
| 31 | `wq4X.Aa9A` | func | `(i32 i32 i32) -> ()` |
| 32 | `wq4X.yOgY` | func | `(i32 i32) -> (i32)` |
| 33 | `wq4X.KWAN` | func | `(i32) -> (i32)` |
| 34 | `wq4X.JLsC` | func | `(i32) -> (i32)` |
| 35 | `wq4X.dD6J` | func | `(i32) -> ()` |
| 36 | `wq4X.hSlj` | func | `(i32) -> (i32)` |
| 37 | `wq4X.nhQb` | func | `(i32) -> (i32)` |
| 38 | `wq4X.iGzg` | func | `(i32) -> ()` |
| 39 | `wq4X.dJRd` | func | `(i32 i32) -> (i32)` |
| 40 | `wq4X.RlyP` | func | `(i32 i32) -> ()` |
| 41 | `wq4X.qHa9` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `wq4X.E2Re` | func | `(i32) -> ()` |
| 43 | `wq4X.xyhv` | func | `(i32) -> ()` |
| 44 | `wq4X.fOTt` | func | `() -> (i32)` |
| 45 | `wq4X.DBr9` | func | `(i32 i32) -> (i32)` |
| 46 | `wq4X.UpyF` | func | `(i32 i32) -> (i32)` |
| 47 | `wq4X.K308` | func | `(i32) -> (i32)` |
| 48 | `wq4X.XBWv` | func | `(i32) -> (i32)` |
| 49 | `wq4X.xlWp` | func | `(i32) -> (i32)` |
| 50 | `wq4X.OSAf` | func | `(i32 i32) -> ()` |
| 51 | `wq4X.Ft4h` | func | `(i32) -> (i32)` |
| 52 | `wq4X.rCB7` | func | `(i32) -> ()` |
| 53 | `wq4X.oV4g` | func | `(i32 i32) -> (i32)` |
| 54 | `wq4X.YB01` | func | `(i32) -> (i32)` |
| 55 | `wq4X.RDhh` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `wq4X.qw8r` | func | `(i32) -> (i32)` |
| 57 | `wq4X.kkEk` | func | `(i32 i32) -> ()` |
| 58 | `wq4X.LC5W` | func | `(i32 i32) -> (i32)` |
| 59 | `wq4X.s8Fj` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `wq4X.IIBd` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `wq4X.YVHU` | func | `(i32) -> ()` |
| 62 | `wq4X.ZCLG` | func | `(i32 i32 i32) -> ()` |
| 63 | `wq4X.CsvP` | func | `(i32 i32) -> ()` |
| 64 | `wq4X.IzTR` | func | `(i32) -> (i32)` |
| 65 | `wq4X.Ytte` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `wq4X.AMG7` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `wq4X.kp6O` | func | `(i32) -> ()` |
| 68 | `wq4X.vSCM` | func | `(i32 i32 i32) -> ()` |
| 69 | `wq4X.DHHF` | func | `(i32 i32) -> ()` |
| 70 | `wq4X.dOGN` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 71 | `wq4X.FDy4` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 72 | `wq4X.lcOq` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `wq4X.kp7V` | func | `(i32 i32 f64) -> ()` |
| 74 | `wq4X.ircF` | func | `(i32) -> (i32)` |
| 75 | `wq4X.xWPL` | func | `(i32 i32) -> ()` |
| 76 | `wq4X.pOkm` | func | `(i32 i32 i32) -> ()` |
| 77 | `wq4X.IoQk` | func | `(i32 i32 i32 i32) -> ()` |
| 78 | `wq4X.R4FB` | func | `(i32 i32) -> ()` |
| 79 | `wq4X.b2zm` | func | `(i32 i32 i32) -> ()` |
| 80 | `wq4X.eAeG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 81 | `wq4X.ncRy` | func | `(i32) -> ()` |
| 82 | `wq4X.HFKE` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 83 | `wq4X.zkMr` | func | `(i32 i32 i32) -> ()` |
| 84 | `wq4X.T2fg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `wq4X.rtQA` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `wq4X.SK4G` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 87 | `wq4X.pLLM` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 88 | `wq4X.gxVw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `wq4X.YFiW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 90 | `wq4X.kKa8` | func | `(i32 i32 i32) -> ()` |
| 91 | `wq4X.ZrzI` | func | `(i32) -> ()` |
| 92 | `wq4X.kpJX` | func | `(i32) -> (i32)` |
| 93 | `wq4X.HyhT` | func | `(i32 i32) -> (i32)` |
| 94 | `wq4X.XeRN` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `wq4X.EgIo` | func | `(i32 i32 i32) -> ()` |
| 96 | `wq4X.VuFq` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `wq4X.fVWB` | func | `() -> (f64)` |
| 98 | `wq4X.Bjdl` | func | `() -> (f64)` |
| 99 | `wq4X.ZT1f` | func | `(i32 i32) -> ()` |
| 100 | `wq4X.GW4S` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `wq4X.rsqd` | func | `(i32) -> (i32)` |
| 102 | `wq4X.iQ82` | func | `(i32) -> (i32)` |
| 103 | `wq4X.ESW8` | func | `(i32) -> (i32)` |
| 104 | `wq4X.TxNY` | func | `() -> (i32)` |
| 105 | `wq4X.g20S` | func | `() -> (i32)` |
| 106 | `wq4X.vqVv` | func | `() -> (i32)` |
| 107 | `wq4X.Yx0h` | func | `() -> (i32)` |
| 108 | `wq4X.xL2s` | func | `(i32 i32) -> (i32)` |
| 109 | `wq4X.L6Tj` | func | `(i32) -> ()` |
| 110 | `wq4X.DhVl` | func | `(i32 i32) -> (i32)` |
| 111 | `wq4X.Zmya` | func | `(i32) -> (i32)` |
| 112 | `wq4X.sirU` | func | `() -> (f64)` |
| 113 | `wq4X.ZrrP` | func | `(i32 i32) -> (i32)` |
| 114 | `wq4X.Sgkf` | func | `(i32) -> (i32)` |
| 115 | `wq4X.WcpC` | func | `(i32 i32) -> ()` |
| 116 | `wq4X.AqWX` | func | `(i32 i32) -> ()` |
| 117 | `wq4X.bR5v` | func | `(i32 i32) -> ()` |
| 118 | `wq4X.jsdj` | func | `(i32 f32) -> ()` |
| 119 | `wq4X.tlBu` | func | `(i32 f32) -> ()` |
| 120 | `wq4X.zMus` | func | `(i32 i32) -> ()` |
| 121 | `wq4X.aCAI` | func | `(i32 i32) -> ()` |
| 122 | `wq4X.TjM8` | func | `(i32 i32) -> ()` |
| 123 | `wq4X.xiIM` | func | `(i32 i32) -> ()` |
| 124 | `wq4X.PX3z` | func | `(i32 i32 i32) -> ()` |
| 125 | `wq4X.QO2e` | func | `(i32 i32) -> (i32)` |
| 126 | `wq4X.SJ1W` | func | `(i32 i32) -> (i32)` |
| 127 | `wq4X.B73D` | func | `(i32 i32) -> ()` |
| 128 | `wq4X.hrrf` | func | `(i32 i32) -> ()` |
| 129 | `wq4X.K5Dj` | func | `(i32 i32) -> ()` |
| 130 | `wq4X.u43I` | func | `(i32 i32) -> ()` |
| 131 | `wq4X.OPhC` | func | `(i32 f64) -> ()` |
| 132 | `wq4X.YSb6` | func | `(i32 f64) -> ()` |
| 133 | `wq4X.Y1t8` | func | `(i32 i32) -> ()` |
| 134 | `wq4X.Fidg` | func | `(i32 i32 i32) -> ()` |
| 135 | `wq4X.IRVr` | func | `(i32 i32) -> ()` |
| 136 | `wq4X.SfE4` | func | `(i32 i32) -> (i32)` |
| 137 | `wq4X.CpoV` | func | `(i32 i32 i32) -> ()` |
| 138 | `wq4X.AlgZ` | func | `(i32 i32 i32) -> ()` |
| 139 | `wq4X.LpEx` | func | `(i32 i32) -> (i32)` |
| 140 | `wq4X.cYes` | func | `(i32 i32) -> (i32)` |
| 141 | `wq4X.DKdI` | func | `(i32 i32 i32) -> ()` |
| 142 | `wq4X.jl9o` | func | `(i32 i32 i32) -> ()` |
| 143 | `wq4X.aooW` | func | `(i32 i32) -> (i32)` |
| 144 | `wq4X.QyyA` | func | `(i32) -> (i32)` |
| 145 | `wq4X.A87g` | func | `(i32) -> (i32)` |
| 146 | `wq4X.iNKY` | func | `(i32 i32) -> ()` |
| 147 | `wq4X.sMhf` | func | `(i32 i32) -> ()` |
| 148 | `wq4X.vaJZ` | func | `(i32 i32) -> ()` |
| 149 | `wq4X.OzJG` | func | `(i32 i32) -> ()` |
| 150 | `wq4X.ue2r` | func | `(i32 i32) -> ()` |
| 151 | `wq4X.JoLN` | func | `(i32 i32) -> ()` |
| 152 | `wq4X.ZdAJ` | func | `(i32 i32) -> ()` |
| 153 | `wq4X.sNoy` | func | `(i32 f64) -> ()` |
| 154 | `wq4X.GoM7` | func | `(i32 i32) -> ()` |
| 155 | `wq4X.f6Vu` | func | `(i32 i32) -> ()` |
| 156 | `wq4X.nNqs` | func | `(i32 i32) -> ()` |
| 157 | `wq4X.SqYj` | func | `(i32 i32) -> ()` |
| 158 | `wq4X.gnYk` | func | `(i32 i32) -> ()` |
| 159 | `wq4X.i5aK` | func | `(i32 i32) -> ()` |
| 160 | `wq4X.zsXm` | func | `(i32 i32) -> ()` |
| 161 | `wq4X.Bxii` | func | `(i32 i32) -> ()` |
| 162 | `wq4X.b7OR` | func | `(i32 i32) -> ()` |
| 163 | `wq4X.dSJQ` | func | `(i32 i32 i32) -> ()` |
| 164 | `wq4X.H0Zd` | func | `(i32 i32 i32) -> ()` |
| 165 | `wq4X.O0ck` | func | `(i32 i32) -> (i32)` |
| 166 | `wq4X.UISU` | func | `(i32 i32) -> ()` |
| 167 | `wq4X.O5R0` | func | `(i32 i32) -> ()` |
| 168 | `wq4X.JSZF` | func | `(i32 f64) -> ()` |
| 169 | `wq4X.Tbf4` | func | `(i32 i32) -> ()` |
| 170 | `wq4X.cfWb` | func | `(i32 i32) -> ()` |
| 171 | `wq4X.kTVz` | func | `(i32 i32) -> ()` |
| 172 | `wq4X.ovkU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `wq4X.Jme0` | func | `(i32 f64) -> ()` |
| 174 | `wq4X.mZdZ` | func | `(i32 f64) -> ()` |
| 175 | `wq4X.dI4y` | func | `(i32 f64) -> ()` |
| 176 | `wq4X.NuFr` | func | `(i32 f64) -> ()` |
| 177 | `wq4X.IT3Z` | func | `(i32 i32) -> ()` |
| 178 | `wq4X.MpQg` | func | `(i32 i32) -> ()` |
| 179 | `wq4X.sQ5b` | func | `(i32 i32) -> ()` |
| 180 | `wq4X.V2vl` | func | `(i32 i32) -> ()` |
| 181 | `wq4X.JRP0` | func | `(i32 i32) -> ()` |
| 182 | `wq4X.SGqj` | func | `(i32 i32 i32) -> ()` |
| 183 | `wq4X.jlvJ` | func | `(i32 i32) -> ()` |
| 184 | `wq4X.HJQ7` | func | `(i32 f32) -> ()` |
| 185 | `wq4X.j2kj` | func | `(i32 i32) -> ()` |
| 186 | `wq4X.LeIl` | func | `(i32 i32) -> ()` |
| 187 | `wq4X.tANu` | func | `(i32 i32) -> ()` |
| 188 | `wq4X.fu1O` | func | `(i32 i32) -> ()` |
| 189 | `wq4X.rQsL` | func | `(i32 i32) -> ()` |
| 190 | `wq4X.daag` | func | `(i32 i32) -> ()` |
| 191 | `wq4X.Z260` | func | `(i32 i32) -> ()` |
| 192 | `wq4X.anKU` | func | `(i32 i32) -> ()` |
| 193 | `wq4X.KrVq` | func | `(i32 i32) -> ()` |
| 194 | `wq4X.bZ6r` | func | `(i32 i32) -> ()` |
| 195 | `wq4X.nQ47` | func | `(i32 i32) -> ()` |
| 196 | `wq4X.XhMo` | func | `(i32 i32) -> ()` |
| 197 | `wq4X.cDfh` | func | `(i32 i32) -> (i32)` |
| 198 | `wq4X.LWTQ` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `wq4X.NzOg` | func | `(i32 i32) -> ()` |
| 200 | `wq4X.Jk2m` | func | `(i32 i32 i32) -> ()` |
| 201 | `wq4X.BbJU` | func | `(i32 i32) -> (i32)` |
| 202 | `wq4X.oQtA` | func | `(i32) -> (i32)` |
| 203 | `wq4X.GCoc` | func | `(i32 i32) -> ()` |
| 204 | `wq4X.UGdF` | func | `(i32 i32) -> ()` |
| 205 | `wq4X.Qrq7` | func | `(i32 i32) -> ()` |
| 206 | `wq4X.kmpS` | func | `(i32 i32) -> ()` |
| 207 | `wq4X.Hfjb` | func | `(i32 i32) -> ()` |
| 208 | `wq4X.jE67` | func | `(i32 i32) -> ()` |
| 209 | `wq4X.CFsA` | func | `(i32 i32) -> ()` |
| 210 | `wq4X.KOnp` | func | `(i32 i32) -> ()` |
| 211 | `wq4X.moS5` | func | `(i32) -> (i32)` |
| 212 | `wq4X.TITG` | func | `(i32 i32 i32) -> ()` |
| 213 | `wq4X.Z4x5` | func | `(i32 i32) -> ()` |
| 214 | `wq4X.TZow` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `wq4X.I3HI` | func | `(i32 i32) -> ()` |
| 216 | `wq4X.epkp` | func | `(i32) -> ()` |
| 217 | `wq4X.nmz2` | func | `(i32 i32) -> ()` |
| 218 | `wq4X.QAvu` | func | `(i32) -> (i32)` |
| 219 | `wq4X.ntte` | func | `(i32 i32 i32) -> ()` |
| 220 | `wq4X.hQ1d` | func | `(i32 i32) -> ()` |
| 221 | `wq4X.kZxS` | func | `(i32 i32) -> ()` |
| 222 | `wq4X.RIF9` | func | `(i32 i32) -> ()` |
| 223 | `wq4X.FQsL` | func | `(i32 i32) -> ()` |
| 224 | `wq4X.HIsk` | func | `(i32 i32) -> (i32)` |
| 225 | `wq4X.kLDo` | func | `(i32 i32) -> ()` |
| 226 | `wq4X.oP8n` | func | `(i32 i32) -> ()` |
| 227 | `wq4X.nQ8J` | func | `(i32 i32) -> ()` |
| 228 | `wq4X.UCEu` | func | `(i32 i32) -> ()` |
| 229 | `wq4X.gcLh` | func | `(i32 i32) -> ()` |
| 230 | `wq4X.SulC` | func | `(i32 i32) -> ()` |
| 231 | `wq4X.OJEY` | func | `(i32 i32) -> ()` |
| 232 | `wq4X.riYa` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `wq4X.AP8a` | func | `(i32) -> (i32)` |
| 234 | `wq4X.bZoa` | func | `(i32) -> ()` |
| 235 | `wq4X.MvrI` | func | `(i32 f64) -> ()` |
| 236 | `wq4X.Icrt` | func | `(i32 i32) -> ()` |
| 237 | `wq4X.liOA` | func | `(i32 i32) -> ()` |
| 238 | `wq4X.HHYd` | func | `(i32 i32 i32) -> ()` |
| 239 | `wq4X.MhQJ` | func | `(i32 i32) -> (i32)` |
| 240 | `wq4X.sP94` | func | `(i32 i32) -> ()` |
| 241 | `wq4X.auZb` | func | `(i32 i32) -> ()` |
| 242 | `wq4X.uu6u` | func | `(i32 i32) -> ()` |
| 243 | `wq4X.vNDh` | func | `(i32 i32 i32) -> ()` |
| 244 | `wq4X.SJzQ` | func | `(i32 i32) -> ()` |
| 245 | `wq4X.HiQH` | func | `(i32 i32) -> ()` |
| 246 | `wq4X.qJDe` | func | `(i32 i32) -> ()` |
| 247 | `wq4X.uLJn` | func | `(i32 i32 i32) -> ()` |
| 248 | `wq4X.zCQt` | func | `(i32 i32) -> ()` |
| 249 | `wq4X.EbWk` | func | `(i32 i32) -> ()` |
| 250 | `wq4X.qk2d` | func | `(i32 i32 i32) -> ()` |
| 251 | `wq4X.Giaf` | func | `(i32 i32) -> (i32)` |
| 252 | `wq4X.UOHi` | func | `(i32 i32) -> ()` |
| 253 | `wq4X.ZrBX` | func | `(i32 i32 i32) -> ()` |
| 254 | `wq4X.vXoQ` | func | `(i32 i32) -> ()` |
| 255 | `wq4X.dxWy` | func | `(i32 f64) -> ()` |
| 256 | `wq4X.pEwX` | func | `(i32 i32) -> ()` |
| 257 | `wq4X.g4zR` | func | `(i32 f64) -> ()` |
| 258 | `wq4X.ud6H` | func | `(i32 i32 i32) -> ()` |
| 259 | `wq4X.ZPNR` | func | `(i32 i32) -> ()` |
| 260 | `wq4X.P2IE` | func | `(i32 i32 i32) -> ()` |
| 261 | `wq4X.N0iY` | func | `(i32 i32) -> ()` |
| 262 | `wq4X.VvMP` | func | `(i32 i32) -> ()` |
| 263 | `wq4X.jli7` | func | `(i32 i32) -> ()` |
| 264 | `wq4X.zRWh` | func | `(i32 i32 i32) -> ()` |
| 265 | `wq4X.rIxS` | func | `(i32 i32) -> ()` |
| 266 | `wq4X.a9Z8` | func | `(i32 i32) -> ()` |
| 267 | `wq4X.iMqU` | func | `(i32 i32) -> ()` |
| 268 | `wq4X.XsEd` | func | `(i32 i32) -> ()` |
| 269 | `wq4X.ZGvK` | func | `(i32 f32) -> ()` |
| 270 | `wq4X.xBHX` | func | `(i32 f32) -> ()` |
| 271 | `wq4X.lYLz` | func | `(i32 i32) -> ()` |
| 272 | `wq4X.FPhp` | func | `(i32 i32) -> ()` |
| 273 | `wq4X.TsKa` | func | `(i32 i32) -> ()` |
| 274 | `wq4X.cgAH` | func | `(i32 i32) -> ()` |
| 275 | `wq4X.Seav` | func | `(i32 i32) -> ()` |
| 276 | `wq4X.vR9K` | func | `(i32 i32) -> ()` |
| 277 | `wq4X.p48U` | func | `(i32 i32) -> ()` |
| 278 | `wq4X.BkyR` | func | `(i32 i32) -> ()` |
| 279 | `wq4X.m8Fz` | func | `(i32 i32) -> ()` |
| 280 | `wq4X.fG45` | func | `(i32 i32) -> ()` |
| 281 | `wq4X.bIaB` | func | `(i32 i32) -> ()` |
| 282 | `wq4X.cxsS` | func | `(i32 i32) -> ()` |
| 283 | `wq4X.ES7e` | func | `(i32 i32) -> ()` |
| 284 | `wq4X.IvST` | func | `(i32 i32) -> ()` |
| 285 | `wq4X.IPgv` | func | `(i32 i32) -> ()` |
| 286 | `wq4X.sd6P` | func | `(i32 i32) -> ()` |
| 287 | `wq4X.qsil` | func | `(i32 i32) -> ()` |
| 288 | `wq4X.kFWN` | func | `(i32 i32) -> ()` |
| 289 | `wq4X.H6S9` | func | `(i32 i32 i32) -> ()` |
| 290 | `wq4X.ur84` | func | `(i32 i32 i32) -> ()` |
| 291 | `wq4X.h7sy` | func | `(i32 i32) -> ()` |
| 292 | `wq4X.BE7G` | func | `(i32 i32) -> ()` |
| 293 | `wq4X.IYCH` | func | `(i32 i32) -> ()` |
| 294 | `wq4X.egRG` | func | `(i32 i32) -> ()` |
| 295 | `wq4X.i7KS` | func | `(i32 i32) -> ()` |
| 296 | `wq4X.RWor` | func | `(i32 i32) -> ()` |
| 297 | `wq4X.VVuN` | func | `(i32 i32) -> ()` |
| 298 | `wq4X.uPF1` | func | `(i32 i32) -> ()` |
| 299 | `wq4X.b4Nw` | func | `(i32 i32) -> ()` |
| 300 | `wq4X.PHBW` | func | `(i32 i32) -> ()` |
| 301 | `wq4X.FUR4` | func | `(i32 i32) -> ()` |
| 302 | `wq4X.gu4V` | func | `(i32 i32) -> (i32)` |
| 303 | `wq4X.t1zI` | func | `(i32 i32) -> ()` |
| 304 | `wq4X.SvJD` | func | `(i32 i32 i32) -> ()` |
| 305 | `wq4X.ErzM` | func | `(i32 i32) -> ()` |
| 306 | `wq4X.v22w` | func | `(i32 i32) -> ()` |
| 307 | `wq4X.dayd` | func | `(i32 i32) -> ()` |
| 308 | `wq4X.uvjQ` | func | `(i32 i32 i32) -> ()` |
| 309 | `wq4X.qbp4` | func | `(i32 i32) -> (i32)` |
| 310 | `wq4X.WgPL` | func | `(i32 i32 i32) -> ()` |
| 311 | `wq4X.V7WS` | func | `(i32 i32 i32) -> ()` |
| 312 | `wq4X.uPhb` | func | `(i32 i32) -> ()` |
| 313 | `wq4X.HKJL` | func | `(i32 i32) -> ()` |
| 314 | `wq4X.Js2V` | func | `(i32 i32) -> ()` |
| 315 | `wq4X.Ipcl` | func | `(i32 i32) -> ()` |
| 316 | `wq4X.vLm9` | func | `(i32 i32) -> (i32)` |
| 317 | `wq4X.BtGY` | func | `(i32) -> (i32)` |
| 318 | `wq4X.aLzB` | func | `(i32) -> (i32)` |
| 319 | `wq4X.N6zB` | func | `(i32) -> (i32)` |
| 320 | `wq4X.E4DC` | func | `(i32) -> (i32)` |
| 321 | `wq4X.crEc` | func | `(i32) -> (i32)` |
| 322 | `wq4X.AVAf` | func | `(i32) -> (i32)` |
| 323 | `wq4X.cdo8` | func | `(i32) -> (i32)` |
| 324 | `wq4X.ZOUZ` | func | `(i32) -> (i32)` |
| 325 | `wq4X.ecjr` | func | `(i32) -> (i32)` |
| 326 | `wq4X.hgw6` | func | `(i32) -> (i32)` |
| 327 | `wq4X.LQHu` | func | `(i32) -> (i32)` |
| 328 | `wq4X.mxCi` | func | `(i32) -> (i32)` |
| 329 | `wq4X.R75G` | func | `(i32) -> (i32)` |
| 330 | `wq4X.TXM8` | func | `(i32) -> (i32)` |
| 331 | `wq4X.ZqW3` | func | `(i32) -> (f64)` |
| 332 | `wq4X.OGMw` | func | `(i32) -> (f64)` |
| 333 | `wq4X.h5EX` | func | `(i32) -> (i32)` |
| 334 | `wq4X.fYrp` | func | `(i32) -> (f64)` |
| 335 | `wq4X.Ibq8` | func | `(i32) -> (i32)` |
| 336 | `wq4X.ZToe` | func | `(i32) -> (i32)` |
| 337 | `wq4X.e1zR` | func | `(i32) -> (i32)` |
| 338 | `wq4X.pvcV` | func | `(i32) -> (i32)` |
| 339 | `wq4X.N8rz` | func | `(i32) -> (i32)` |
| 340 | `wq4X.Qi2B` | func | `(i32) -> (i32)` |
| 341 | `wq4X.yd2A` | func | `(i32) -> (i32)` |
| 342 | `wq4X.u1Ep` | func | `(i32) -> (i32)` |
| 343 | `wq4X.M5PW` | func | `(i32) -> (i32)` |
| 344 | `wq4X.EL0R` | func | `(i32) -> (i32)` |
| 345 | `wq4X.CXrW` | func | `(i32) -> (i32)` |
| 346 | `wq4X.BcOo` | func | `(i32) -> (i32)` |
| 347 | `wq4X.BOfK` | func | `(i32) -> (i32)` |
| 348 | `wq4X.E6Gp` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `wq4X.yEMo` | func | `() -> (i32)` |
| 350 | `wq4X.zohU` | func | `(i32 i32) -> ()` |
| 351 | `wq4X.srp4` | func | `(i32 i32 i32) -> ()` |
| 352 | `wq4X.Pu3h` | func | `(i32 i32 i32) -> ()` |
| 353 | `wq4X.egYe` | func | `(i32 i32) -> (i32)` |
| 354 | `wq4X.o5jF` | func | `(i32) -> (i32)` |
| 355 | `wq4X.tzI0` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `wq4X.aZwx` | func | `(i32) -> ()` |
| 357 | `wq4X.cvMm` | func | `(i32) -> (i32)` |
| 358 | `wq4X.faiS` | func | `(i32 i32) -> ()` |
| 359 | `wq4X.WLTz` | func | `(i32) -> (i32)` |
| 360 | `wq4X.I8mU` | func | `(i32) -> (i32)` |
| 361 | `wq4X.libm` | func | `(i32) -> (i32)` |
| 362 | `wq4X.p3qK` | func | `(i32) -> (i32)` |
| 363 | `wq4X.xwQJ` | func | `(i32) -> (i32)` |
| 364 | `wq4X.lYqM` | func | `(i32 i32) -> ()` |
| 365 | `wq4X.zhoL` | func | `(i32 i32) -> ()` |
| 366 | `wq4X.EKDt` | func | `(i32 i32) -> ()` |
| 367 | `wq4X.lR94` | func | `(i32 i32) -> ()` |
| 368 | `wq4X.m1W6` | func | `(i32 i32) -> ()` |
| 369 | `wq4X.cagS` | func | `(i32 i32) -> ()` |
| 370 | `wq4X.xa2H` | func | `(i32 i32) -> ()` |
| 371 | `wq4X.SGTP` | func | `(i32 i32 i32) -> ()` |
| 372 | `wq4X.vWy4` | func | `(i32 i32) -> ()` |
| 373 | `wq4X.hFI9` | func | `(i32 i32) -> (i32)` |
| 374 | `wq4X.Eozh` | func | `(i32) -> (i32)` |
| 375 | `wq4X.Ybas` | func | `(i32) -> (i32)` |
| 376 | `wq4X.MVWn` | func | `(i32 i32) -> ()` |
| 377 | `wq4X.KLhk` | func | `(i32) -> (i32)` |
| 378 | `wq4X.YWxm` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `wq4X.w7FH` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `wq4X.OtWZ` | func | `(i32 i32) -> ()` |
| 381 | `wq4X.cI11` | func | `(i32) -> (i32)` |
| 382 | `wq4X.ZOXa` | func | `(i32) -> (i32)` |
| 383 | `wq4X.Ub1a` | func | `(i32) -> (i32)` |
| 384 | `wq4X.ookB` | func | `(i32) -> (i32)` |
| 385 | `wq4X.swLa` | func | `(i32) -> (i32)` |
| 386 | `wq4X.UKjS` | func | `(i32) -> (i32)` |
| 387 | `wq4X.fFJD` | func | `(i32 i32) -> ()` |
| 388 | `wq4X.jWBW` | func | `(i32 i32) -> (i32)` |
| 389 | `wq4X.OB7V` | func | `(i32 i32) -> (i32)` |
| 390 | `wq4X.wg9g` | func | `(i32 i32) -> (i32)` |
| 391 | `wq4X.AJ7I` | func | `(i32 i32) -> (i32)` |
| 392 | `wq4X.xtJz` | func | `(i32 i32) -> (i32)` |
| 393 | `wq4X.uCsB` | func | `(i32 i32) -> (i32)` |
| 394 | `wq4X.ezyn` | func | `(f64) -> (i32)` |
| 395 | `wq4X.oVfY` | func | `(i32 i32) -> (i32)` |
| 396 | `wq4X.rChu` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `R2sT` | func | 2450 | `(i32) -> (i32)` |
| `Mqr8` | func | 2702 | `(i32 i32) -> (i32)` |
| `a6ju` | func | 705 | `(i32 i32 i32) -> (i32)` |
| `aKiO` | func | 3268 | `(i32) -> (i32)` |
| `Py8O` | func | 3532 | `(i32 i32 i32) -> ()` |
| `GbRE` | func | 1779 | `(i32 f64) -> (f64)` |
| `Oq7y` | func | 867 | `(i32 i32) -> (i32)` |
| `wgEz` | func | 1485 | `(i32 i32 i32) -> ()` |
| `I6OG` | func | 813 | `(i32 i32) -> (i32)` |
| `b94l` | func | 2740 | `(i32 i32) -> (i32)` |
| `Kl3l` | func | 1909 | `(i32 i32 i32 i32) -> (i32)` |
| `WEBi` | func | 1744 | `(i32 i32) -> (i32)` |
| `cGfT` | func | 1314 | `(i32 i32) -> (i32)` |
| `jvmV` | func | 2185 | `(i32 i32) -> (i32)` |
| `cqsT` | func | 3404 | `() -> ()` |
| `WAsa` | func | 2932 | `(i32 i32) -> ()` |
| `ML4j` | func | 3521 | `(i32 i32 i32 i32) -> ()` |
| `bCdV` | func | 3479 | `(i32) -> (i32 i32)` |
| `foXa` | func | 3195 | `(i32) -> (i32)` |
| `Mpxb` | func | 735 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `URor` | func | 3496 | `() -> (i32 i32)` |
| `nz19` | global | 1 | `` |
| `aKMr` | func | 2192 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `pQJ7` | func | 2701 | `(i32 i32) -> (i32)` |
| `FQ2W` | func | 3221 | `(i32) -> (i32)` |
| `Mjte` | func | 1378 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dKRB` | func | 2868 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `f9A9` | func | 2788 | `(i32) -> (i32)` |
| `LhRi` | func | 2953 | `(i32) -> ()` |
| `LX7d` | func | 3425 | `(i32 i32) -> (i32)` |
| `GJJr` | func | 1525 | `(i32 i32) -> (i32)` |
| `jLw6` | func | 2679 | `(i32 i32 i32 i32) -> ()` |
| `HNKP` | func | 2023 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DMYr` | func | 2337 | `(i32 f64) -> (i32)` |
| `FBO4` | func | 3495 | `() -> (i32 i32)` |
| `mHJp` | func | 1864 | `(i32 i32) -> ()` |
| `qN7e` | func | 2101 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ac94` | func | 3480 | `(i32) -> (i32 i32)` |
| `n6Ow` | func | 1731 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ccX8` | func | 2613 | `(i32 f64) -> (i32)` |
| `uryi` | func | 3497 | `() -> (i32 i32)` |
| `VAgo` | func | 2885 | `(i32 i32) -> ()` |
| `xmKm` | func | 1553 | `(i32 i32) -> (i32)` |
| `Oai7` | func | 1851 | `(i32 i32) -> (i32)` |
| `dEzZ` | func | 2879 | `(i32 i32) -> ()` |
| `goDx` | func | 2886 | `(i32) -> (i32)` |
| `oy8F` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `v1Vc` | func | 2473 | `(i32 f64) -> (i32)` |
| `otqz` | func | 2198 | `(i32) -> ()` |
| `JZjJ` | func | 1049 | `(i32 i32) -> (i32)` |
| `oiZZ` | func | 3069 | `(i32 i32) -> ()` |
| `hIp8` | func | 3591 | `(i32 i32 i32) -> ()` |
| `P7h2` | func | 2867 | `(i32) -> (i32)` |
| `iOaD` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `wFKw` | func | 3438 | `(i32 i32) -> ()` |
| `iX6p` | func | 2904 | `(i32) -> (i32)` |
| `Yimk` | func | 828 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NLXa` | func | 2895 | `(i32 i32) -> (i32)` |
| `XuB2` | func | 2268 | `(i32) -> (i32)` |
| `oyZ0` | func | 1567 | `(i32 i32 i32) -> (i32)` |
| `O2Pb` | func | 3243 | `(i32) -> ()` |
| `mFjP` | func | 2905 | `(i32) -> (i32)` |
| `NJ5P` | func | 1776 | `(i32 i32) -> (i32)` |
| `tUXK` | func | 1684 | `() -> (i32)` |
| `Y42m` | func | 896 | `(i32 i32 i32 i32) -> (i32)` |
| `qsl2` | func | 768 | `(i32 i32) -> (i32)` |
| `mR7y` | func | 2993 | `() -> (i32)` |
| `bipt` | func | 3656 | `(i32) -> ()` |
| `Wujv` | func | 1431 | `(i32 i32 i32 i32) -> (i32)` |
| `v5Sv` | func | 1010 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `RSnI` | func | 1738 | `(i32 i32 i32 i32) -> (i32)` |
| `SjAh` | func | 1811 | `(i32 i32 i32 i32) -> (i32)` |
| `uQmt` | func | 2884 | `(i32) -> (i32)` |
| `waIb` | func | 1789 | `(i32 i32 i32) -> (i32)` |
| `nKoE` | func | 1777 | `(i32 i32) -> (i32)` |
| `ydLX` | func | 2864 | `(i32) -> (i32)` |
| `Rrbt` | func | 1868 | `(i32 f64 f64 f64) -> (i32)` |
| `awUe` | func | 1502 | `(i32) -> (i32)` |
| `N8sb` | func | 2862 | `(i32) -> (i32)` |
| `ZpnF` | func | 2524 | `(i32 i32) -> (i32)` |
| `u5ux` | func | 2865 | `(i32) -> (i32)` |
| `toGX` | func | 3693 | `(i32) -> ()` |
| `A2o0` | func | 2846 | `(i32) -> (i32)` |
| `Jn0s` | func | 2375 | `(i32 i32) -> ()` |
| `IA7M` | func | 2046 | `(i32 i32) -> (i32)` |
| `EMal` | func | 2704 | `(i32 i32) -> (i32)` |
| `kZGd` | func | 2354 | `(i32 f64 f64 f64) -> (i32)` |
| `zWVQ` | func | 2860 | `(i32) -> (i32)` |
| `e7Vv` | func | 2400 | `(i32 i32) -> (i32)` |
| `JapX` | func | 2866 | `(i32) -> (i32)` |
| `XDAq` | func | 1430 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `aGj8` | func | 3467 | `(i32 i32) -> (i32 i32)` |
| `alUA` | func | 2883 | `(i32) -> (i32)` |
| `K8gT` | func | 2894 | `(i32) -> (i32)` |
| `hvh6` | func | 1315 | `(i32 i32) -> ()` |
| `Tv2x` | func | 3466 | `(i32 i32) -> (i32 i32)` |
| `euBu` | func | 2032 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `P0xf` | func | 3601 | `(i32) -> ()` |
| `QbOU` | func | 1646 | `(i32 i32) -> (i32)` |
| `YpMu` | func | 2310 | `(i32 i32) -> ()` |
| `EOLH` | func | 1618 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `PtqP` | func | 3204 | `(i32) -> (i32)` |
| `dd6f` | func | 2643 | `(i32 i32) -> ()` |
| `CK3J` | func | 856 | `(i32) -> (i32)` |
| `w1AW` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `BNwX` | func | 2861 | `(i32) -> (i32)` |
| `IcbW` | func | 3603 | `() -> ()` |
| `ZNlv` | func | 2111 | `() -> (i32)` |
| `OEae` | func | 1710 | `(i32 i32 i32 i32) -> ()` |
| `NsSC` | global | 2 | `` |
| `i3oc` | func | 2903 | `(i32) -> (i32)` |
| `kNRz` | func | 2880 | `(i32) -> ()` |
| `bPlp` | func | 2896 | `(i32 i32) -> (i32)` |
| `oZD7` | func | 3457 | `(i32 i32 i32) -> (i32 i32)` |
| `exa6` | func | 3469 | `(i32 i32) -> (i32 i32)` |
| `lOKA` | func | 3650 | `() -> (f64)` |
| `lGQI` | func | 2166 | `(i32 i32 f64 f64 f64) -> ()` |
| `GevQ` | func | 3470 | `(i32 i32) -> (i32 i32)` |
| `HxNy` | func | 2811 | `(i32) -> (i32)` |
| `GuNn` | func | 1463 | `(i32 i32) -> (i32)` |
| `qLC3` | func | 3559 | `() -> (i32)` |
| `SLye` | func | 1619 | `(i32 f64 f64) -> (i32)` |
| `ltP8` | func | 2863 | `(i32) -> (i32)` |
| `HrGX` | func | 2845 | `(i32 i32) -> ()` |
| `Y2JE` | func | 1760 | `(i32 i32) -> (i32)` |
| `Zs7e` | func | 3678 | `(f64) -> (f64)` |
| `mctF` | func | 2954 | `() -> (i32)` |
| `RJIt` | func | 1437 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `hS39` | func | 2971 | `(i32) -> ()` |
| `PtdI` | func | 3682 | `() -> (i32)` |
| `siG6` | func | 1689 | `(i32) -> (i32)` |
| `jsfU` | func | 2703 | `(i32 i32) -> (i32)` |
| `EEFl` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `RIfK` | func | 1484 | `(i32 i32 i32) -> (i32)` |
| `AiEm` | func | 3483 | `(i32) -> (i32 i32)` |
| `bztw` | func | 1940 | `(i32) -> ()` |
| `bf3L` | func | 3482 | `(i32) -> (i32 i32)` |
| `iyev` | func | 3432 | `(i32 i32 i32 i32) -> (i32)` |
| `yRXt` | func | 3481 | `(i32) -> (i32 i32)` |
| `Zmtf` | func | 2757 | `(i32 i32 i32 i32) -> (i32)` |
| `f3Wb` | func | 3530 | `(i32 i32 i32) -> (i32)` |
| `Yj7O` | func | 1069 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `LgXa` | func | 555 | `(i32 f64 i32) -> (i32)` |
| `eZRS` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `PYst` | func | 2173 | `(i32 i32) -> ()` |
| `KE8Q` | func | 1624 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oEeL` | func | 2269 | `(i32 i32 i32 i32) -> ()` |
| `fQLh` | func | 2485 | `(i32 i32) -> (i32)` |
| `AGXx` | func | 3478 | `(i32) -> (i32 i32)` |
| `wOFp` | func | 1983 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `jrvH` | func | 3471 | `(i32 i32) -> (i32 i32)` |
| `p6rJ` | func | 2250 | `(i32) -> (i32)` |
| `HQQW` | func | 3655 | `(i32) -> (i32)` |
| `R7ku` | func | 2859 | `(i32) -> (f64)` |
| `TLP4` | func | 2673 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `R6KN` | func | 3232 | `(i32) -> (i32)` |
| `TZkK` | func | 2992 | `(i32 i32) -> ()` |
| `TEwe` | func | 3084 | `(i32 i32) -> ()` |
| `RU7d` | func | 1678 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `cDPO` | func | 3465 | `(i32 i32) -> (i32 i32)` |
| `bb88` | func | 2140 | `(i32 i32 i32 i32) -> (i32)` |
| `DlFU` | func | 1511 | `(i32) -> (i32)` |
| `MYBD` | func | 2119 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `lZi0` | func | 1084 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `p4Dt` | func | 2612 | `(i32 i32) -> ()` |
| `ojNL` | func | 3468 | `(i32 i32) -> (i32 i32)` |
| `jOBb` | func | 2550 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aRsw` | func | 3683 | `() -> (i32)` |
| `qvcv` | func | 1550 | `(i32) -> ()` |
| `t2ld` | func | 918 | `(i32 i32 i32) -> (i32)` |
| `AbCO` | func | 1048 | `(i32 i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 891 · max 891
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2372264, `i32` = i32.const 2373188

## Functions

- 3,299 bodies · 4,591,392 code bytes · avg 1.4 KB
- instruction scan: 3,299 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 180 |
| <= 64 bytes | 117 |
| <= 128 bytes | 293 |
| <= 256 bytes | 434 |
| <= 512 bytes | 762 |
| <= 1024 bytes | 673 |
| <= 2048 bytes | 459 |
| <= 4096 bytes | 200 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,836 | 89,814 | local.get×26475, i32.const×9917, i32.load×5726, local.set×4936, local.tee×4623 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 108,483 | 52,384 | local.get×14798, i32.const×6177, i32.add×3116, local.set×2971, i32.load×2906 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 100,396 | 44,623 | local.get×13503, i32.const×5481, local.set×2425, i32.load×2104, i32.add×2046 |
| 3 | `(i32 i32 i32) -> ()` | 67 | 35,400 | 15,797 | local.get×4508, i32.const×2173, i32.load×974, i32.add×731, local.tee×705 |
| 4 | `(i32 i32) -> ()` | 69 | 36,715 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,968 | 19,823 | local.get×5161, i32.const×2297, local.tee×1170, i32.add×1058, local.set×1022 |
| 6 | `(i32 i32) -> ()` | 101 | 32,766 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 28,485 | 13,413 | local.get×3876, i32.const×1663, local.set×799, br_if×581, i32.load×566 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 10 | `(i32) -> ()` | 17 | 21,569 | 10,227 | local.get×2475, i32.load×1198, i32.const×1089, local.tee×1018, end×767 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,062 | 9,045 | local.get×3338, i32.const×1060, i64.store×945, i32.store×708, i64.const×575 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32) -> ()` | 96 | 31,854 | 14,868 | local.get×4485, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 47 | `(i32 i32 i32 i32) -> (i32)` | 171 | 34,586 | 15,480 | local.get×4475, i32.const×1732, local.set×867, i32.load×752, br_if×705 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,008 | 14,584 | local.get×4175, i32.const×2090, i32.add×840, local.set×823, end×645 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 223 | `(i32 i32) -> ()` | 10 | 35,103 | 16,951 | local.get×6006, i32.load×1653, i32.const×1267, end×1073, i32.add×961 |
| 247 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 799 | `(i32 i32 i32 i32) -> ()` | 73 | 31,254 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1027 | `(i32 i32) -> (i32)` | 66 | 24,316 | 9,703 | local.get×2941, i32.const×1195, i64.store×631, local.set×484, i32.load×426 |
| 1788 | `(i32 i32) -> (i32)` | 179 | 54,712 | 19,802 | local.get×6626, i32.const×2548, i64.store×1975, i64.load×1101, i64.const×1089 |
| 2237 | `(i32 i32) -> ()` | 111 | 40,001 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2938 | `(i32 i32) -> ()` | 404 | 143,799 | 64,602 | local.get×18534, i32.const×8072, local.set×3851, i32.load×3149, end×2806 |
| 3241 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3263 | `(i32 i32) -> ()` | 146 | 34,292 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDista
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 615,112 |
| `i32.const` | 258,366 |
| `local.tee` | 112,206 |
| `local.set` | 108,112 |
| `i32.load` | 104,455 |
| `i32.add` | 98,265 |
| `end` | 89,733 |
| `br_if` | 72,301 |
| `i32.store` | 52,517 |
| `block` | 42,044 |
| `i64.store` | 37,908 |
| `i64.const` | 35,700 |
| `call` | 34,543 |
| `if` | 34,459 |
| `i64.load` | 28,140 |
| `i32.sub` | 27,386 |
| `br` | 26,230 |
| `i32.eqz` | 21,812 |
| `select` | 19,404 |
| `i32.and` | 18,735 |
| `i32.load8_u` | 18,497 |
| `i32.shl` | 18,102 |
| `i32.ne` | 17,880 |
| `i32.eq` | 15,821 |
| `i32.store8` | 15,186 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,299/3,299 (degraded: 0)
