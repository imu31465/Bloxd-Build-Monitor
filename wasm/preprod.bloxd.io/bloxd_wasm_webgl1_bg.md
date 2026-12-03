# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `gn1nl.b9ab5dee` · analyzed 2026-12-04T01:06:34+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.d38ae609f604f697fbf6.wasm
> 5,073,756 bytes (4.8 MB) · sha256 `1cc4d61233b0407a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,071,050 → 5,073,756 bytes (+2,706)
- defined functions 2,996 → 3,001
- imported functions 287 → 286
- code bytes 4,197,696 → 4,199,996
- data bytes 825,326 → 825,704
- name-section module id `a17f303f6e649099.11010` → `555787d1dd5a5404.11016`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `ANGLE_instanced_arraysOES_vertex_array_objectOES_element_ind`; `attempted to take ownership of Rust value while it was borro`
- removed embedded strings: `heldAtBackstopWindowsclosure invoked recursively or after be`; `markbytesplanedetailstartTimeABarmtextBytespeakTextBytesboar`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,001 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,199,996 (4.0 MB) |
| Total local variables | 32,260 |
| Instructions (scanable bodies) | 1,968,269 |
| Data segments / bytes | 3,896 / 825,704 |
| Element segments / entries | 1 / 750 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `555787d1dd5a5404.11016` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,578 | 185 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,060 | 3001 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,507 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,205,514 | 3001 |
| 11 | data | 857,190 | 3896 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `VZbn.dHZK` | memory | `[128..14648]` |
| 0 | `VZbn.eKN8` | func | `(i32) -> (f64)` |
| 1 | `VZbn.H7aF` | func | `() -> (i32)` |
| 2 | `VZbn.nFiz` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `VZbn.qEsr` | func | `(i32) -> ()` |
| 4 | `VZbn.fFZh` | func | `(i32 i32) -> (i32)` |
| 5 | `VZbn.Bmor` | func | `(i32) -> (i32)` |
| 6 | `VZbn.lNny` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `VZbn.BTXb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `VZbn.oc5t` | func | `(i32) -> (i32)` |
| 9 | `VZbn.KwZE` | func | `(i32 i32) -> ()` |
| 10 | `VZbn.VaCc` | func | `(i32 i32) -> ()` |
| 11 | `VZbn.Qa8R` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `VZbn.jUPy` | func | `(i32 i32) -> (i32)` |
| 13 | `VZbn.nw2k` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `VZbn.gHal` | func | `(i32) -> (i32)` |
| 15 | `VZbn.c7e6` | func | `(i32 i32) -> (i32)` |
| 16 | `VZbn.pSu7` | func | `(i32 i32) -> (i32)` |
| 17 | `VZbn.GMxq` | func | `(i32 i32) -> ()` |
| 18 | `VZbn.HXmp` | func | `(i32) -> (i32)` |
| 19 | `VZbn.B5LZ` | func | `(i32) -> (i32)` |
| 20 | `VZbn.UaA7` | func | `(i32) -> (i32)` |
| 21 | `VZbn.AFmM` | func | `(i32) -> ()` |
| 22 | `VZbn.N1VQ` | func | `(i32 i32) -> ()` |
| 23 | `VZbn.sc0K` | func | `(i32 i32) -> ()` |
| 24 | `VZbn.yHvj` | func | `(i32 i32) -> (i32)` |
| 25 | `VZbn.Z4fU` | func | `(i32 i32) -> ()` |
| 26 | `VZbn.sSNh` | func | `(i32 i32) -> (i32)` |
| 27 | `VZbn.prWQ` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `VZbn.zkzi` | func | `(i32) -> (i32)` |
| 29 | `VZbn.nqm8` | func | `() -> (f64)` |
| 30 | `VZbn.gyzx` | func | `(i32 i32) -> ()` |
| 31 | `VZbn.h0M7` | func | `(i32) -> (i32)` |
| 32 | `VZbn.JeNi` | func | `(i32) -> (i32)` |
| 33 | `VZbn.ztNZ` | func | `(i32) -> ()` |
| 34 | `VZbn.ZeGM` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `VZbn.Zawz` | func | `(i32) -> (i32)` |
| 36 | `VZbn.PFIY` | func | `(i32) -> (i32)` |
| 37 | `VZbn.buLN` | func | `(i32) -> (i32)` |
| 38 | `VZbn.aqsV` | func | `(i32 i32) -> (i32)` |
| 39 | `VZbn.bsSq` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `VZbn.rAj6` | func | `(i32) -> (i32)` |
| 41 | `VZbn.YWnH` | func | `(i32 i32) -> ()` |
| 42 | `VZbn.WwfI` | func | `(i32 i32) -> (i32)` |
| 43 | `VZbn.ylkf` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `VZbn.ShqA` | func | `(i32) -> (i32)` |
| 45 | `VZbn.x2Te` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `VZbn.UZDB` | func | `(i32) -> (i32)` |
| 47 | `VZbn.VLTx` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `VZbn.Mg6b` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `VZbn.haGu` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 50 | `VZbn.FQJ9` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 51 | `VZbn.JeKj` | func | `(i32 i32 i32) -> ()` |
| 52 | `VZbn.vsFq` | func | `(i32 i32 i32) -> ()` |
| 53 | `VZbn.VYG3` | func | `(i32 i32 i32) -> ()` |
| 54 | `VZbn.SXem` | func | `(i32 i32) -> ()` |
| 55 | `VZbn.fumU` | func | `(i32 i32) -> ()` |
| 56 | `VZbn.FJlU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `VZbn.eJ3R` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `VZbn.tUnq` | func | `(i32 f32 f32) -> ()` |
| 59 | `VZbn.Uq1H` | func | `(i32 f32 f32) -> ()` |
| 60 | `VZbn.Guqz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `VZbn.zyYp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `VZbn.Ra9O` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `VZbn.KtEp` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `VZbn.qhl6` | func | `(i32 i32 i32) -> ()` |
| 65 | `VZbn.qc8n` | func | `(i32 i32 i32) -> ()` |
| 66 | `VZbn.V5wM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `VZbn.TAy3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `VZbn.jrgy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `VZbn.wfdL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `VZbn.MXEB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `VZbn.zVc0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `VZbn.C3Tk` | func | `(i32) -> (i32)` |
| 73 | `VZbn.zRhB` | func | `(i32) -> ()` |
| 74 | `VZbn.Vo4c` | func | `(i32) -> (i32)` |
| 75 | `VZbn.SmNQ` | func | `(i32 i32) -> (i32)` |
| 76 | `VZbn.n6Ia` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `VZbn.LHPE` | func | `(i32 i32 i32) -> ()` |
| 78 | `VZbn.crya` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `VZbn.RVLu` | func | `() -> (f64)` |
| 80 | `VZbn.mGrz` | func | `() -> (f64)` |
| 81 | `VZbn.mw3x` | func | `(i32 i32) -> ()` |
| 82 | `VZbn.vdh8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `VZbn.tOwD` | func | `(i32 i32 i32) -> ()` |
| 84 | `VZbn.FnVn` | func | `(i32 i32 i32) -> ()` |
| 85 | `VZbn.nu8n` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `VZbn.k3nl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `VZbn.jSsO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `VZbn.sUN5` | func | `(i32 i32) -> ()` |
| 89 | `VZbn.GoAA` | func | `(i32 i32) -> ()` |
| 90 | `VZbn.sCL9` | func | `(i32) -> (i32)` |
| 91 | `VZbn.KFE2` | func | `(i32 i32) -> ()` |
| 92 | `VZbn.H7Y6` | func | `(i32 i32) -> ()` |
| 93 | `VZbn.dHCr` | func | `(i32 i32 i32) -> ()` |
| 94 | `VZbn.d0nX` | func | `(i32 i32 i32) -> ()` |
| 95 | `VZbn.R2Ps` | func | `(i32) -> (i32)` |
| 96 | `VZbn.koD6` | func | `(i32) -> (i32)` |
| 97 | `VZbn.D5ZW` | func | `(i32 i32) -> (i32)` |
| 98 | `VZbn.wWdO` | func | `(i32 i32) -> (i32)` |
| 99 | `VZbn.AP3J` | func | `(i32 i32) -> ()` |
| 100 | `VZbn.v96Z` | func | `(i32 i32) -> ()` |
| 101 | `VZbn.O6uE` | func | `(i32 i32 i32) -> ()` |
| 102 | `VZbn.qN6D` | func | `(i32 i32 i32) -> ()` |
| 103 | `VZbn.chQ6` | func | `(i32 i32 i32 i32) -> ()` |
| 104 | `VZbn.S9nu` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `VZbn.B8vN` | func | `(i32 i32 f32) -> ()` |
| 106 | `VZbn.w7qz` | func | `(i32 i32 f32) -> ()` |
| 107 | `VZbn.cBPs` | func | `(i32 i32 i32) -> ()` |
| 108 | `VZbn.NARx` | func | `(i32 i32 i32) -> ()` |
| 109 | `VZbn.yvx0` | func | `(i32 i32 i32) -> ()` |
| 110 | `VZbn.tjW7` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `VZbn.HxhD` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `VZbn.Pjio` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 113 | `VZbn.GlTl` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `VZbn.VtYI` | func | `(i32 i32) -> ()` |
| 115 | `VZbn.lGK8` | func | `(i32 i32) -> ()` |
| 116 | `VZbn.lwbt` | func | `(i32 i32) -> ()` |
| 117 | `VZbn.LsHo` | func | `(i32 i32) -> ()` |
| 118 | `VZbn.XUdi` | func | `(i32) -> (i32)` |
| 119 | `VZbn.fRS1` | func | `(i32) -> (i32)` |
| 120 | `VZbn.ZBBf` | func | `(i32) -> (i32)` |
| 121 | `VZbn.oFTu` | func | `(i32) -> (i32)` |
| 122 | `VZbn.ceMd` | func | `(i32 i32) -> ()` |
| 123 | `VZbn.QvO0` | func | `(i32 i32) -> ()` |
| 124 | `VZbn.gH0g` | func | `(i32 i32) -> ()` |
| 125 | `VZbn.YSHb` | func | `(i32 i32) -> ()` |
| 126 | `VZbn.snPo` | func | `(i32 i32) -> ()` |
| 127 | `VZbn.zyMR` | func | `(i32 i32) -> ()` |
| 128 | `VZbn.nM3m` | func | `(i32 i32) -> (i32)` |
| 129 | `VZbn.Ow1F` | func | `(i32 i32) -> (i32)` |
| 130 | `VZbn.tDzM` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `VZbn.yCnE` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `VZbn.bGVJ` | func | `(i32 i32) -> ()` |
| 133 | `VZbn.P1dh` | func | `(i32 i32) -> ()` |
| 134 | `VZbn.pjyp` | func | `(i32) -> (i32)` |
| 135 | `VZbn.fsiQ` | func | `(i32) -> (i32)` |
| 136 | `VZbn.BZ48` | func | `(i32) -> (i32)` |
| 137 | `VZbn.y3TF` | func | `(i32 i32) -> ()` |
| 138 | `VZbn.mTdp` | func | `(i32 i32) -> ()` |
| 139 | `VZbn.bnSr` | func | `(i32 i32 i32) -> ()` |
| 140 | `VZbn.z2IH` | func | `(i32 i32 i32) -> ()` |
| 141 | `VZbn.JsU9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `VZbn.cQcW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `VZbn.ti5D` | func | `(i32 i32 i32) -> ()` |
| 144 | `VZbn.FdPN` | func | `(i32 i32 i32) -> ()` |
| 145 | `VZbn.IVqY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `VZbn.RAdZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `VZbn.epb6` | func | `(i32 i32 i32) -> ()` |
| 148 | `VZbn.VLhT` | func | `(i32 i32 i32) -> ()` |
| 149 | `VZbn.kzOe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `VZbn.rTgS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `VZbn.TCmy` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `VZbn.jN6Z` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `VZbn.rHqV` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `VZbn.RE4q` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `VZbn.d8Je` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `VZbn.cBrn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `VZbn.Ubo7` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `VZbn.nQ6S` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `VZbn.YNfj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `VZbn.QCIp` | func | `(i32) -> (i32)` |
| 161 | `VZbn.EYKL` | func | `(i32) -> (i32)` |
| 162 | `VZbn.z9QI` | func | `(i32) -> (i32)` |
| 163 | `VZbn.UWrA` | func | `(i32) -> (i32)` |
| 164 | `VZbn.qBYq` | func | `() -> (i32)` |
| 165 | `VZbn.LFcn` | func | `() -> (i32)` |
| 166 | `VZbn.iR2y` | func | `() -> (i32)` |
| 167 | `VZbn.eWHi` | func | `() -> (i32)` |
| 168 | `VZbn.qAY1` | func | `(i32 i32) -> (i32)` |
| 169 | `VZbn.ryBA` | func | `(i32) -> ()` |
| 170 | `VZbn.hMwP` | func | `(i32) -> (i32)` |
| 171 | `VZbn.SVq8` | func | `(i32) -> (i32)` |
| 172 | `VZbn.dC3J` | func | `(i32 i32) -> ()` |
| 173 | `VZbn.TvHI` | func | `(i32) -> (i32)` |
| 174 | `VZbn.bzgZ` | func | `(i32 i32) -> ()` |
| 175 | `VZbn.s9Gm` | func | `(i32) -> (i32)` |
| 176 | `VZbn.LLWQ` | func | `(i32) -> (i32)` |
| 177 | `VZbn.YIIv` | func | `(i32) -> ()` |
| 178 | `VZbn.OdJP` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `VZbn.D1zb` | func | `(i32) -> (i32)` |
| 180 | `VZbn.XB0f` | func | `(i32) -> (i32)` |
| 181 | `VZbn.lVCr` | func | `(i32 i32) -> (i32)` |
| 182 | `VZbn.oumV` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `VZbn.aNF2` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `VZbn.dBIB` | func | `(i32) -> (i32)` |
| 185 | `VZbn.bM3x` | func | `(i32) -> (i32)` |
| 186 | `VZbn.McqV` | func | `(i32) -> (i32)` |
| 187 | `VZbn.A1kM` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `VZbn.fx8F` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `VZbn.KxsG` | func | `(i32 i32) -> ()` |
| 190 | `VZbn.fQui` | func | `(i32 i32 i32) -> ()` |
| 191 | `VZbn.GsW6` | func | `(i32 i32) -> ()` |
| 192 | `VZbn.XAxT` | func | `(i32 i32 i32) -> ()` |
| 193 | `VZbn.xD3P` | func | `(i32 i32) -> ()` |
| 194 | `VZbn.roWI` | func | `(i32 i32) -> ()` |
| 195 | `VZbn.IcqA` | func | `(i32) -> (i32)` |
| 196 | `VZbn.mwq3` | func | `(i32 i32) -> (i32)` |
| 197 | `VZbn.IMxy` | func | `(i32) -> ()` |
| 198 | `VZbn.ivoE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `VZbn.ehU6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `VZbn.DdFs` | func | `(i32 i32) -> ()` |
| 201 | `VZbn.Ty21` | func | `(i32 i32) -> ()` |
| 202 | `VZbn.Mdc6` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `VZbn.OYo8` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `VZbn.VjkB` | func | `(i32 f32) -> ()` |
| 205 | `VZbn.IHlf` | func | `(i32 f32) -> ()` |
| 206 | `VZbn.WBew` | func | `(i32 i32) -> ()` |
| 207 | `VZbn.r3z1` | func | `(i32 i32) -> ()` |
| 208 | `VZbn.oWdI` | func | `(i32) -> (i32)` |
| 209 | `VZbn.JvKa` | func | `(i32) -> (i32)` |
| 210 | `VZbn.hvkz` | func | `(i32) -> (i32)` |
| 211 | `VZbn.xG6y` | func | `(i32) -> (i32)` |
| 212 | `VZbn.duoi` | func | `(i32 i32 i32) -> ()` |
| 213 | `VZbn.WHfr` | func | `(i32 i32 i32) -> ()` |
| 214 | `VZbn.wf53` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `VZbn.yYN8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `VZbn.mYNC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `VZbn.RTWc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `VZbn.ZNmQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `VZbn.Cesv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `VZbn.Ahst` | func | `(i32 i32) -> ()` |
| 221 | `VZbn.eg7T` | func | `(i32 i32) -> ()` |
| 222 | `VZbn.cys2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `VZbn.mdq6` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `VZbn.j9C7` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `VZbn.iGut` | func | `(i32 i32) -> ()` |
| 226 | `VZbn.VEBP` | func | `(i32 i32) -> ()` |
| 227 | `VZbn.FaNd` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `VZbn.K0X3` | func | `(i32) -> (i32)` |
| 229 | `VZbn.Q39P` | func | `(i32) -> (i32)` |
| 230 | `VZbn.LJrK` | func | `(i32 i32) -> ()` |
| 231 | `VZbn.HeJA` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `VZbn.fBq0` | func | `(i32 i32) -> ()` |
| 233 | `VZbn.aW1r` | func | `(i32 i32) -> ()` |
| 234 | `VZbn.Xiuo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `VZbn.JDgI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `VZbn.R35f` | func | `(i32 i32 i32) -> ()` |
| 237 | `VZbn.prNi` | func | `(i32 i32 i32) -> ()` |
| 238 | `VZbn.dtnw` | func | `(i32 i32) -> ()` |
| 239 | `VZbn.jnxo` | func | `(i32 i32) -> ()` |
| 240 | `VZbn.tVoL` | func | `(i32 i32) -> ()` |
| 241 | `VZbn.E0AQ` | func | `(i32 i32) -> ()` |
| 242 | `VZbn.PBW2` | func | `(i32 i32) -> ()` |
| 243 | `VZbn.ADd6` | func | `(i32 i32) -> ()` |
| 244 | `VZbn.B5Ds` | func | `(i32 f32 f32) -> ()` |
| 245 | `VZbn.uu93` | func | `(i32 f32 f32) -> ()` |
| 246 | `VZbn.Dmzx` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `VZbn.XjnU` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `VZbn.ZKoO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `VZbn.W8ZR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `VZbn.dcSX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `VZbn.PmwX` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `VZbn.cvUO` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `VZbn.WlZ6` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `VZbn.fMjX` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `VZbn.qkTG` | func | `(i32) -> ()` |
| 256 | `VZbn.QrgY` | func | `(i32 i32) -> ()` |
| 257 | `VZbn.X4jx` | func | `(i32 i32) -> ()` |
| 258 | `VZbn.aR1K` | func | `(i32 i32) -> ()` |
| 259 | `VZbn.jyYo` | func | `(i32 i32) -> ()` |
| 260 | `VZbn.LpUV` | func | `(i32 i32) -> ()` |
| 261 | `VZbn.yT4I` | func | `(i32 i32) -> ()` |
| 262 | `VZbn.aZoD` | func | `(i32 i32) -> ()` |
| 263 | `VZbn.fET6` | func | `(i32 i32) -> ()` |
| 264 | `VZbn.qmhh` | func | `(i32) -> (i32)` |
| 265 | `VZbn.syXK` | func | `(i32) -> (i32)` |
| 266 | `VZbn.EsKE` | func | `(i32) -> (i32)` |
| 267 | `VZbn.X3BS` | func | `(i32) -> (i32)` |
| 268 | `VZbn.VwoG` | func | `(i32) -> ()` |
| 269 | `VZbn.EXrD` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `VZbn.QSpj` | func | `(i32) -> ()` |
| 271 | `VZbn.HwWl` | func | `(i32) -> (i32)` |
| 272 | `VZbn.oroN` | func | `(i32) -> (i32)` |
| 273 | `VZbn.AZFM` | func | `(i32 i32) -> ()` |
| 274 | `VZbn.YBid` | func | `(i32) -> ()` |
| 275 | `VZbn.EyeZ` | func | `(i32 i32) -> ()` |
| 276 | `VZbn.prX8` | func | `(i32) -> (i32)` |
| 277 | `VZbn.hz99` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `VZbn.iACa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `VZbn.jxOA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `VZbn.EB8I` | func | `(i32 i32) -> (i32)` |
| 281 | `VZbn.j6gS` | func | `(i32 i32) -> (i32)` |
| 282 | `VZbn.Ah67` | func | `(i32 i32) -> (i32)` |
| 283 | `VZbn.nXu4` | func | `(f64) -> (i32)` |
| 284 | `VZbn.gH62` | func | `(i32 i32) -> (i32)` |
| 285 | `VZbn.asTx` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `h3px` | func | 3196 | `(i32 i32 i32) -> ()` |
| `gwn6` | func | 2354 | `(i32 i32) -> ()` |
| `tJfy` | func | 1627 | `(i32 f64 f64 f64) -> (i32)` |
| `i6lB` | func | 1664 | `(i32 i32 i32 i32) -> (i32)` |
| `tLpi` | func | 3097 | `(i32) -> (i32 i32)` |
| `EK4A` | func | 1327 | `(i32 i32) -> (i32)` |
| `SWjf` | func | 1471 | `() -> (i32)` |
| `QhQZ` | func | 3082 | `(i32 i32 i32) -> (i32 i32)` |
| `Gsoy` | func | 2572 | `(i32 i32) -> (i32)` |
| `KYsQ` | func | 2624 | `(i32) -> ()` |
| `K7Os` | func | 868 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `n0oU` | func | 1855 | `() -> (i32)` |
| `lJec` | func | 1778 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SYDT` | func | 1292 | `(i32 i32 i32) -> ()` |
| `WgGw` | func | 1773 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `X1u7` | func | 1560 | `(i32 i32 i32) -> (i32)` |
| `Shm7` | func | 1546 | `(i32 i32) -> (i32)` |
| `cHFp` | func | 3090 | `(i32 i32) -> (i32 i32)` |
| `NVgg` | func | 714 | `(i32) -> (i32)` |
| `JGJc` | func | 1908 | `(i32 i32) -> ()` |
| `GZOG` | func | 3083 | `(i32 i32 i32) -> (i32 i32)` |
| `mVpd` | func | 2854 | `(i32) -> (i32)` |
| `BzZw` | func | 604 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uqZP` | func | 3064 | `(i32 i32) -> ()` |
| `PGSo` | func | 3142 | `(i32 i32) -> ()` |
| `X6UV` | func | 2095 | `(i32 i32) -> ()` |
| `XZcy` | func | 2888 | `(i32) -> ()` |
| `IVpi` | func | 2847 | `(i32) -> (i32)` |
| `kz2E` | func | 1694 | `(i32) -> ()` |
| `oBAf` | func | 2660 | `(i32 i32) -> ()` |
| `E0DA` | func | 1291 | `(i32 i32 i32) -> (i32)` |
| `Ovrb` | func | 3089 | `(i32 i32) -> (i32 i32)` |
| `Qr55` | func | 3058 | `(i32 i32 i32 i32) -> (i32)` |
| `MWaG` | func | 2867 | `(i32) -> (i32)` |
| `nuuZ` | func | 3277 | `() -> (i32)` |
| `j5Bj` | func | 1466 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `fEF5` | func | 1860 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `JqmR` | func | 2571 | `(i32) -> (i32)` |
| `HLbh` | func | 2559 | `(i32) -> (i32)` |
| `a8JD` | func | 1521 | `(i32 i32) -> (i32)` |
| `NFN6` | func | 1611 | `(i32 i32) -> (i32)` |
| `cuPT` | func | 3100 | `(i32) -> (i32 i32)` |
| `z74s` | func | 2557 | `(i32) -> ()` |
| `k1aV` | func | 3169 | `() -> (i32)` |
| `KJ8d` | func | 1314 | `(i32) -> (i32)` |
| `RwVc` | func | 1511 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tK3q` | func | 681 | `(i32 i32) -> (i32)` |
| `x7lk` | func | 2560 | `(i32) -> (i32)` |
| `O35Z` | func | 2323 | `(i32 i32) -> ()` |
| `SKr5` | func | 1440 | `(i32 i32) -> (i32)` |
| `EucM` | func | 2556 | `(i32 i32) -> ()` |
| `h4hb` | func | 2561 | `(i32 i32) -> ()` |
| `L94l` | func | 1791 | `(i32 i32) -> (i32)` |
| `qrsB` | func | 3099 | `(i32) -> (i32 i32)` |
| `QBbz` | func | 1242 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `V4Np` | func | 904 | `(i32 i32) -> (i32)` |
| `ykHb` | func | 1272 | `(i32 i32) -> (i32)` |
| `l93S` | func | 1581 | `(i32 i32 i32 i32) -> (i32)` |
| `ZZnv` | func | 2544 | `(i32) -> (i32)` |
| `RNMk` | func | 2582 | `(i32) -> (i32)` |
| `s7PD` | func | 712 | `(f64) -> (f64)` |
| `sFOc` | func | 903 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `IpHy` | func | 2406 | `(i32 i32) -> (i32)` |
| `uqlH` | func | 1368 | `(i32 i32 i32) -> (i32)` |
| `o8Gz` | func | 3100 | `(i32) -> (i32 i32)` |
| `eYHA` | func | 1623 | `(i32 i32) -> ()` |
| `SQ00` | func | 1492 | `(i32 i32 i32 i32) -> ()` |
| `MSWN` | func | 2407 | `(i32 i32) -> (i32)` |
| `fFVl` | func | 2526 | `(i32 i32) -> ()` |
| `PsHD` | func | 2405 | `(i32 i32) -> (i32)` |
| `vt0e` | func | 1900 | `(i32 i32 f64 f64 f64) -> ()` |
| `qmGz` | func | 1248 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `vgTD` | func | 3101 | `(i32) -> (i32 i32)` |
| `OcNP` | func | 2497 | `(i32) -> (i32)` |
| `wWgv` | func | 2241 | `(i32 i32) -> (i32)` |
| `OsGT` | global | 1 | `` |
| `lZEU` | func | 2543 | `(i32) -> (i32)` |
| `SLQS` | func | 2728 | `(i32 i32) -> ()` |
| `x4Ht` | func | 2540 | `(i32) -> (f64)` |
| `cfUa` | func | 2199 | `(i32 f64) -> (i32)` |
| `HtpH` | func | 1128 | `(i32 i32) -> (i32)` |
| `A1gY` | func | 1977 | `(i32) -> (i32)` |
| `wtAy` | func | 2033 | `(i32 i32) -> ()` |
| `YlJG` | func | 1515 | `(i32 i32 i32 i32) -> (i32)` |
| `scmP` | func | 1994 | `(i32) -> (i32)` |
| `dpSI` | func | 1995 | `(i32 i32 i32 i32) -> ()` |
| `J6ns` | func | 2527 | `(i32) -> (i32)` |
| `Deqq` | func | 1925 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `F5Y5` | func | 1352 | `(i32 i32) -> (i32)` |
| `flYd` | func | 1545 | `(i32 i32) -> (i32)` |
| `Ghcp` | func | 3133 | `(i32 i32 i32 i32) -> ()` |
| `Ubz5` | func | 2382 | `(i32 i32 i32 i32) -> ()` |
| `xl4D` | func | 3253 | `(i32) -> (i32)` |
| `tNaK` | func | 923 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `UOHQ` | func | 573 | `(i32 i32 i32) -> (i32)` |
| `hetS` | func | 3203 | `(i32) -> ()` |
| `wHDK` | func | 2546 | `(i32) -> (i32)` |
| `fMms` | func | 637 | `(i32 i32) -> (i32)` |
| `vTRG` | func | 2481 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `JNbQ` | func | 2266 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JwBv` | func | 1932 | `(i32) -> ()` |
| `BxjX` | func | 692 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jEXi` | func | 431 | `(i32 f64 i32) -> (i32)` |
| `Yhhv` | func | 3087 | `(i32 i32) -> (i32 i32)` |
| `BWnF` | func | 2438 | `(i32 i32) -> (i32)` |
| `uWeF` | func | 2611 | `(i32 i32) -> ()` |
| `acaT` | func | 1350 | `(i32) -> ()` |
| `q0Ih` | global | 2 | `` |
| `Yrtw` | func | 2408 | `(i32 i32) -> (i32)` |
| `vPRx` | func | 1420 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `BvP3` | func | 2910 | `(i32) -> (i32)` |
| `EEKX` | func | 1243 | `(i32 i32 i32 i32) -> (i32)` |
| `nd0P` | func | 2121 | `(i32 i32) -> (i32)` |
| `TIbG` | func | 2740 | `(i32 i32) -> ()` |
| `Copj` | func | 2324 | `(i32 f64) -> (i32)` |
| `XUWH` | func | 3112 | `() -> (i32 i32)` |
| `xDUz` | func | 3141 | `(i32 i32 i32) -> ()` |
| `JCdQ` | func | 751 | `(i32 i32 i32 i32) -> (i32)` |
| `qn4m` | func | 2545 | `(i32) -> (i32)` |
| `maSB` | func | 1533 | `(i32 i32) -> (i32)` |
| `OFWw` | func | 3113 | `() -> (i32 i32)` |
| `jhCV` | func | 1414 | `(i32 f64 f64) -> (i32)` |
| `gHWK` | func | 2625 | `() -> (i32)` |
| `M7NF` | func | 3111 | `() -> (i32 i32)` |
| `OW3r` | func | 1413 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dHa4` | func | 1549 | `(i32 f64) -> (f64)` |
| `XDZO` | func | 2060 | `(i32 f64) -> (i32)` |
| `ZaFx` | func | 3092 | `(i32 i32) -> (i32 i32)` |
| `AjDy` | func | 3249 | `() -> (f64)` |
| `Z7sl` | func | 2877 | `(i32) -> (i32)` |
| `XOfL` | func | 3276 | `() -> (i32)` |
| `CVPF` | func | 2541 | `(i32) -> (i32)` |
| `jSrw` | func | 1877 | `(i32 i32 i32 i32) -> (i32)` |
| `AxBO` | func | 3088 | `(i32 i32) -> (i32 i32)` |
| `kjPR` | func | 2562 | `(i32) -> (i32)` |
| `XxdD` | func | 2174 | `(i32) -> (i32)` |
| `Rq8y` | func | 2547 | `(i32) -> (i32)` |
| `nV4b` | func | 2573 | `(i32 i32) -> (i32)` |
| `ZBhX` | func | 2548 | `(i32) -> (i32)` |
| `tR4E` | func | 3098 | `(i32) -> (i32 i32)` |
| `osmq` | func | 2581 | `(i32) -> (i32)` |
| `YQU4` | func | 2642 | `(i32) -> ()` |
| `cHTa` | func | 3032 | `() -> ()` |
| `sUa6` | func | 3091 | `(i32 i32) -> (i32 i32)` |
| `WVWY` | func | 3093 | `(i32 i32) -> (i32 i32)` |
| `I4qr` | func | 2210 | `(i32 i32) -> (i32)` |
| `rG6y` | func | 1193 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fHI6` | func | 2661 | `() -> (i32)` |
| `QFJu` | func | 2400 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Tk5K` | func | 1919 | `(i32 i32) -> (i32)` |
| `BklF` | func | 2549 | `(i32) -> (i32)` |
| `r2aO` | func | 1734 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `aQei` | func | 3210 | `(i32) -> ()` |
| `JVZu` | func | 1129 | `(i32 i32) -> ()` |
| `HnGh` | func | 932 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WQ83` | func | 1845 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `i1FO` | func | 2580 | `(i32) -> (i32)` |
| `ut1U` | func | 2542 | `(i32) -> (i32)` |
| `d1fk` | func | 2478 | `(i32) -> (i32)` |
| `MTFm` | func | 724 | `(i32 i32) -> (i32)` |
| `Hf7S` | func | 1474 | `(i32) -> (i32)` |
| `NtwL` | func | 2077 | `(i32 f64 f64 f64) -> (i32)` |
| `X0C9` | func | 3204 | `() -> ()` |
| `T78o` | func | 3052 | `(i32 i32) -> (i32)` |
| `jVN2` | func | 3254 | `(i32) -> ()` |
| `Fg5P` | func | 1307 | `(i32) -> (i32)` |
| `p2y6` | func | 774 | `(i32 i32 i32) -> (i32)` |
| `qODn` | func | 2451 | `(i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 751 · max 751
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2041352, `i32` = i32.const 2041988

## Functions

- 3,001 bodies · 4,199,996 code bytes · avg 1.4 KB
- instruction scan: 3,001 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 102 |
| <= 128 bytes | 260 |
| <= 256 bytes | 385 |
| <= 512 bytes | 715 |
| <= 1024 bytes | 597 |
| <= 2048 bytes | 426 |
| <= 4096 bytes | 189 |
| <= 8192 bytes | 97 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 33 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,568 | 88,861 | local.get×26185, i32.const×9896, i32.load×5647, local.set×4874, local.tee×4580 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 110,592 | 53,600 | local.get×14997, i32.const×6406, i32.add×3145, local.set×3043, i32.load×2963 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 57,079 | 25,967 | local.get×7604, i32.const×3375, local.set×1420, i32.add×1326, i32.load×1296 |
| 3 | `(i32 i32) -> ()` | 105 | 36,497 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,740 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32) -> ()` | 15 | 18,989 | 9,046 | local.get×2251, i32.load×1169, local.tee×948, i32.const×885, end×644 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,783 | 8,539 | local.get×2421, i32.const×1119, i32.load×508, i32.add×391, local.tee×390 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 20 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,863 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 38 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 207 | `(i32 i32) -> ()` | 10 | 32,795 | 15,826 | local.get×5599, i32.load×1534, i32.const×1199, end×998, i32.add×898 |
| 230 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 744 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1633 | `(i32 i32) -> (i32)` | 180 | 54,699 | 19,834 | local.get×6575, i32.const×2602, i64.store×1912, i64.const×1067, i64.load×1060 |
| 2058 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2682 | `(i32 i32) -> ()` | 401 | 143,258 | 64,493 | local.get×18498, i32.const×8066, local.set×3848, i32.load×3148, end×2806 |
| 2952 | `(i32 i32 i32 i32) -> ()` | 135 | 27,279 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 2971 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 561,177 |
| `i32.const` | 235,628 |
| `local.tee` | 102,215 |
| `local.set` | 99,171 |
| `i32.load` | 97,727 |
| `i32.add` | 90,343 |
| `end` | 82,979 |
| `br_if` | 67,700 |
| `i32.store` | 48,521 |
| `block` | 39,031 |
| `i64.store` | 33,517 |
| `i64.const` | 33,380 |
| `if` | 31,800 |
| `call` | 30,747 |
| `i32.sub` | 25,241 |
| `i64.load` | 24,864 |
| `br` | 24,589 |
| `i32.eqz` | 20,548 |
| `i32.and` | 17,458 |
| `i32.shl` | 16,973 |
| `select` | 16,846 |
| `i32.ne` | 16,682 |
| `i32.load8_u` | 16,310 |
| `i32.eq` | 14,886 |
| `i32.store8` | 13,279 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,001/3,001 (degraded: 0)
