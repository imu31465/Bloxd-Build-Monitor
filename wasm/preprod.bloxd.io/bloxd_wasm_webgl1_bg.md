# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `u1vbvt.471173eb` · analyzed 2026-12-01T00:53:10+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.e6dad50c059ddc079e9a.wasm
> 5,082,112 bytes (4.8 MB) · sha256 `8c67b3cbf53c57cc…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 4,934,167 → 5,082,112 bytes (+147,945)
- defined functions 2,930 → 3,002
- imported functions 284 → 286
- code bytes 4,076,337 → 4,217,291
- data bytes 811,034 → 817,208
- name-section module id `505b0c86d9736415.10828` → `d06045615c9e1f94.11002`
- export signatures: +1 × `(i32 f64 i32) -> (i32)`; +1 × `(i32 f64) -> (i32)`
- import signatures: +2 × `(i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `  !!""##$$%%&&''(())**++,,--.#/#############################`; `heldAtBackstopWindowsclosure invoked recursively or after be`; `vDiffuseColorvDiffuseInfosdiffuseMatrixalphaCutOffvEmissiveC`
- removed embedded strings: ` !"#$%&'()*+,......000000222222444444666666888888::::::<<<<<`; `atlas arrays giventerrain cullterrain blend modeterrain text`; `heldAtBackstopWindowsclosure invoked recursively or after be`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,002 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,217,291 (4.0 MB) |
| Total local variables | 32,656 |
| Instructions (scanable bodies) | 1,980,983 |
| Data segments / bytes | 3,841 / 817,208 |
| Element segments / entries | 1 / 747 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `d06045615c9e1f94.11002` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,570 | 184 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,060 | 3002 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,501 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,222,822 | 3002 |
| 11 | data | 848,252 | 3841 |
| 0 | custom:name | 30 | — |

## Types

184 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `emIj.Dv1j` | memory | `[128..14648]` |
| 0 | `emIj.vFxi` | func | `(i32) -> (f64)` |
| 1 | `emIj.oTbW` | func | `() -> (i32)` |
| 2 | `emIj.Wdvf` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `emIj.Pe7i` | func | `(i32) -> ()` |
| 4 | `emIj.OEg2` | func | `(i32 i32) -> (i32)` |
| 5 | `emIj.l3Ex` | func | `(i32) -> (i32)` |
| 6 | `emIj.aBdo` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `emIj.qZSf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `emIj.XL5H` | func | `(i32) -> (i32)` |
| 9 | `emIj.az8D` | func | `(i32 i32) -> ()` |
| 10 | `emIj.l3RM` | func | `(i32 i32) -> ()` |
| 11 | `emIj.YoC0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `emIj.VT1V` | func | `(i32 i32) -> (i32)` |
| 13 | `emIj.D8kD` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `emIj.kl4N` | func | `(i32) -> (i32)` |
| 15 | `emIj.SwrW` | func | `(i32 i32) -> (i32)` |
| 16 | `emIj.Gyzg` | func | `(i32 i32) -> (i32)` |
| 17 | `emIj.GlTO` | func | `(i32 i32) -> ()` |
| 18 | `emIj.iSyd` | func | `(i32) -> (i32)` |
| 19 | `emIj.WriG` | func | `(i32) -> (i32)` |
| 20 | `emIj.nRN9` | func | `(i32) -> (i32)` |
| 21 | `emIj.VWAy` | func | `(i32) -> ()` |
| 22 | `emIj.kMwG` | func | `(i32 i32) -> ()` |
| 23 | `emIj.za0R` | func | `(i32 i32) -> ()` |
| 24 | `emIj.E8U5` | func | `(i32 i32) -> (i32)` |
| 25 | `emIj.xgYY` | func | `(i32 i32) -> ()` |
| 26 | `emIj.bygN` | func | `(i32 i32) -> (i32)` |
| 27 | `emIj.h3wz` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `emIj.TMss` | func | `(i32) -> (i32)` |
| 29 | `emIj.XN4Z` | func | `() -> (f64)` |
| 30 | `emIj.o3Nu` | func | `(i32 i32) -> ()` |
| 31 | `emIj.vTF8` | func | `(i32) -> (i32)` |
| 32 | `emIj.lgx5` | func | `(i32) -> (i32)` |
| 33 | `emIj.MCAb` | func | `(i32) -> ()` |
| 34 | `emIj.tUm1` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `emIj.jRkt` | func | `(i32) -> (i32)` |
| 36 | `emIj.Bqto` | func | `(i32) -> (i32)` |
| 37 | `emIj.YYcQ` | func | `(i32) -> (i32)` |
| 38 | `emIj.gfB2` | func | `(i32 i32) -> (i32)` |
| 39 | `emIj.y0T6` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `emIj.E5VA` | func | `(i32) -> (i32)` |
| 41 | `emIj.uSSK` | func | `(i32 i32) -> ()` |
| 42 | `emIj.yrvN` | func | `(i32 i32) -> (i32)` |
| 43 | `emIj.sct4` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `emIj.weuK` | func | `(i32) -> (i32)` |
| 45 | `emIj.FvKX` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `emIj.XcbO` | func | `(i32) -> (i32)` |
| 47 | `emIj.Cayl` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `emIj.eKZr` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 49 | `emIj.Z2Ms` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 50 | `emIj.qnyu` | func | `(i32 i32 i32) -> ()` |
| 51 | `emIj.xs7Q` | func | `(i32 i32 i32) -> ()` |
| 52 | `emIj.bDcn` | func | `(i32 i32 i32) -> ()` |
| 53 | `emIj.nZ1n` | func | `(i32 i32) -> ()` |
| 54 | `emIj.kS4w` | func | `(i32 i32) -> ()` |
| 55 | `emIj.roh3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `emIj.W9LF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `emIj.eTrE` | func | `(i32 f32 f32) -> ()` |
| 58 | `emIj.hv6Y` | func | `(i32 f32 f32) -> ()` |
| 59 | `emIj.VT1w` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `emIj.Rn50` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `emIj.TuPF` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `emIj.vwY8` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `emIj.YG5P` | func | `(i32 i32 i32) -> ()` |
| 64 | `emIj.B2e6` | func | `(i32 i32 i32) -> ()` |
| 65 | `emIj.ygo5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `emIj.S7AK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `emIj.TG4E` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `emIj.P9ev` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `emIj.cKTL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `emIj.Cs0r` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `emIj.ZIRM` | func | `(i32) -> (i32)` |
| 72 | `emIj.elWZ` | func | `(i32) -> ()` |
| 73 | `emIj.yI6X` | func | `(i32) -> (i32)` |
| 74 | `emIj.TdqT` | func | `(i32 i32) -> (i32)` |
| 75 | `emIj.e3HV` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `emIj.Jqi7` | func | `(i32 i32 i32) -> ()` |
| 77 | `emIj.L2WF` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `emIj.YO4f` | func | `() -> (f64)` |
| 79 | `emIj.Ce2Q` | func | `() -> (f64)` |
| 80 | `emIj.N18J` | func | `(i32 i32) -> ()` |
| 81 | `emIj.UjMQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `emIj.NJiA` | func | `(i32 i32 i32) -> ()` |
| 83 | `emIj.mlrl` | func | `(i32 i32 i32) -> ()` |
| 84 | `emIj.soWW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `emIj.AbZf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `emIj.IynW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `emIj.BZBM` | func | `(i32 i32) -> ()` |
| 88 | `emIj.TkqF` | func | `(i32 i32) -> ()` |
| 89 | `emIj.cK9y` | func | `(i32) -> (i32)` |
| 90 | `emIj.Oqvx` | func | `(i32 i32) -> ()` |
| 91 | `emIj.fda8` | func | `(i32 i32) -> ()` |
| 92 | `emIj.Z8xO` | func | `(i32 i32 i32) -> ()` |
| 93 | `emIj.JMNu` | func | `(i32 i32 i32) -> ()` |
| 94 | `emIj.QW8X` | func | `(i32) -> (i32)` |
| 95 | `emIj.FGzB` | func | `(i32) -> (i32)` |
| 96 | `emIj.nvRt` | func | `(i32 i32) -> (i32)` |
| 97 | `emIj.JJDx` | func | `(i32 i32) -> (i32)` |
| 98 | `emIj.ha7t` | func | `(i32 i32) -> ()` |
| 99 | `emIj.lHdX` | func | `(i32 i32) -> ()` |
| 100 | `emIj.gGjc` | func | `(i32 i32 i32) -> ()` |
| 101 | `emIj.dPeU` | func | `(i32 i32 i32) -> ()` |
| 102 | `emIj.HRGk` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `emIj.QkYm` | func | `(i32 i32 i32 i32) -> ()` |
| 104 | `emIj.rvTS` | func | `(i32 i32 f32) -> ()` |
| 105 | `emIj.bTZ0` | func | `(i32 i32 f32) -> ()` |
| 106 | `emIj.lAoU` | func | `(i32 i32 i32) -> ()` |
| 107 | `emIj.oGx7` | func | `(i32 i32 i32) -> ()` |
| 108 | `emIj.NSlc` | func | `(i32 i32 i32) -> ()` |
| 109 | `emIj.Zbyl` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `emIj.pmew` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `emIj.taMY` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `emIj.NLjD` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 113 | `emIj.V0EX` | func | `(i32 i32) -> ()` |
| 114 | `emIj.opXz` | func | `(i32 i32) -> ()` |
| 115 | `emIj.a8zi` | func | `(i32 i32) -> ()` |
| 116 | `emIj.vChE` | func | `(i32 i32) -> ()` |
| 117 | `emIj.V7Qz` | func | `(i32) -> (i32)` |
| 118 | `emIj.eRwp` | func | `(i32) -> (i32)` |
| 119 | `emIj.BD3m` | func | `(i32) -> (i32)` |
| 120 | `emIj.Rdfr` | func | `(i32) -> (i32)` |
| 121 | `emIj.Buma` | func | `(i32 i32) -> ()` |
| 122 | `emIj.Hyqr` | func | `(i32 i32) -> ()` |
| 123 | `emIj.WirX` | func | `(i32 i32) -> ()` |
| 124 | `emIj.jaxg` | func | `(i32 i32) -> ()` |
| 125 | `emIj.P5EA` | func | `(i32 i32) -> ()` |
| 126 | `emIj.zLOB` | func | `(i32 i32) -> ()` |
| 127 | `emIj.sjvk` | func | `(i32 i32) -> (i32)` |
| 128 | `emIj.QCWb` | func | `(i32 i32) -> (i32)` |
| 129 | `emIj.bCQX` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `emIj.v0sI` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `emIj.wC4S` | func | `(i32 i32) -> ()` |
| 132 | `emIj.ap6g` | func | `(i32 i32) -> ()` |
| 133 | `emIj.oKyx` | func | `(i32) -> (i32)` |
| 134 | `emIj.ajBB` | func | `(i32) -> (i32)` |
| 135 | `emIj.ExUQ` | func | `(i32) -> (i32)` |
| 136 | `emIj.UEdc` | func | `(i32 i32) -> ()` |
| 137 | `emIj.JfQo` | func | `(i32 i32) -> ()` |
| 138 | `emIj.FEDZ` | func | `(i32 i32 i32) -> ()` |
| 139 | `emIj.ePoH` | func | `(i32 i32 i32) -> ()` |
| 140 | `emIj.uoXu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `emIj.Ffjp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `emIj.Jm11` | func | `(i32 i32 i32) -> ()` |
| 143 | `emIj.kejw` | func | `(i32 i32 i32) -> ()` |
| 144 | `emIj.x7lK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `emIj.VXTw` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `emIj.F99I` | func | `(i32 i32 i32) -> ()` |
| 147 | `emIj.EzwE` | func | `(i32 i32 i32) -> ()` |
| 148 | `emIj.JkLR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `emIj.lKTg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `emIj.aYpR` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `emIj.LDkZ` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `emIj.PAUE` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `emIj.Oanf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 154 | `emIj.NlSi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `emIj.sHHh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `emIj.XEPg` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `emIj.U3ZB` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `emIj.rm1b` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `emIj.nZzN` | func | `(i32) -> (i32)` |
| 160 | `emIj.AIA4` | func | `(i32) -> (i32)` |
| 161 | `emIj.fAmo` | func | `(i32) -> (i32)` |
| 162 | `emIj.RuX8` | func | `(i32) -> (i32)` |
| 163 | `emIj.UFpU` | func | `() -> (i32)` |
| 164 | `emIj.hTgE` | func | `() -> (i32)` |
| 165 | `emIj.nfO4` | func | `() -> (i32)` |
| 166 | `emIj.CzO8` | func | `() -> (i32)` |
| 167 | `emIj.ta7X` | func | `(i32 i32) -> (i32)` |
| 168 | `emIj.spz3` | func | `(i32) -> ()` |
| 169 | `emIj.wQ8b` | func | `(i32) -> (i32)` |
| 170 | `emIj.PMR8` | func | `(i32) -> (i32)` |
| 171 | `emIj.hZQT` | func | `(i32 i32) -> ()` |
| 172 | `emIj.hyhQ` | func | `(i32) -> (i32)` |
| 173 | `emIj.thFZ` | func | `(i32 i32) -> ()` |
| 174 | `emIj.uqp8` | func | `(i32) -> (i32)` |
| 175 | `emIj.V36N` | func | `(i32) -> (i32)` |
| 176 | `emIj.jjqw` | func | `(i32) -> ()` |
| 177 | `emIj.fApj` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `emIj.WclM` | func | `(i32) -> (i32)` |
| 179 | `emIj.ajGs` | func | `(i32) -> (i32)` |
| 180 | `emIj.UZ7P` | func | `(i32 i32) -> (i32)` |
| 181 | `emIj.jyox` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `emIj.bB8J` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `emIj.vSaI` | func | `(i32) -> (i32)` |
| 184 | `emIj.OICS` | func | `(i32) -> (i32)` |
| 185 | `emIj.XrPC` | func | `(i32) -> (i32)` |
| 186 | `emIj.E96w` | func | `(i32 i32 i32 i32) -> ()` |
| 187 | `emIj.VALU` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `emIj.w5RF` | func | `(i32 i32) -> ()` |
| 189 | `emIj.LAFF` | func | `(i32 i32 i32) -> ()` |
| 190 | `emIj.VSJB` | func | `(i32 i32) -> ()` |
| 191 | `emIj.sRYn` | func | `(i32 i32 i32) -> ()` |
| 192 | `emIj.QCqp` | func | `(i32 i32) -> ()` |
| 193 | `emIj.n3ld` | func | `(i32 i32) -> ()` |
| 194 | `emIj.QuLO` | func | `(i32) -> (i32)` |
| 195 | `emIj.aU68` | func | `(i32 i32) -> (i32)` |
| 196 | `emIj.R5uK` | func | `(i32) -> ()` |
| 197 | `emIj.CR7N` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `emIj.lrhm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `emIj.jub3` | func | `(i32 i32) -> ()` |
| 200 | `emIj.GFY6` | func | `(i32 i32) -> ()` |
| 201 | `emIj.xr6I` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `emIj.fGNs` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `emIj.Vx4h` | func | `(i32 f32) -> ()` |
| 204 | `emIj.xBGD` | func | `(i32 f32) -> ()` |
| 205 | `emIj.DMi8` | func | `(i32 i32) -> ()` |
| 206 | `emIj.qk9U` | func | `(i32 i32) -> ()` |
| 207 | `emIj.mh4L` | func | `(i32) -> (i32)` |
| 208 | `emIj.eeQ4` | func | `(i32) -> (i32)` |
| 209 | `emIj.Mten` | func | `(i32) -> (i32)` |
| 210 | `emIj.rwmI` | func | `(i32) -> (i32)` |
| 211 | `emIj.QVlu` | func | `(i32 i32 i32) -> ()` |
| 212 | `emIj.M47p` | func | `(i32 i32 i32) -> ()` |
| 213 | `emIj.ZzeO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `emIj.UlDx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `emIj.UvYr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `emIj.J2Fj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `emIj.b0Zz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `emIj.xEQL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `emIj.Z4JV` | func | `(i32 i32) -> ()` |
| 220 | `emIj.kwla` | func | `(i32 i32) -> ()` |
| 221 | `emIj.sK3g` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `emIj.LXG0` | func | `(i32 i32 i32 f32) -> ()` |
| 223 | `emIj.MRFG` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `emIj.PLpF` | func | `(i32 i32) -> ()` |
| 225 | `emIj.aw4u` | func | `(i32 i32) -> ()` |
| 226 | `emIj.JpoB` | func | `(i32 i32 i32) -> (i32)` |
| 227 | `emIj.tWjw` | func | `(i32) -> (i32)` |
| 228 | `emIj.UPa9` | func | `(i32) -> (i32)` |
| 229 | `emIj.CMrO` | func | `(i32 i32) -> ()` |
| 230 | `emIj.Z74d` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `emIj.EO0Z` | func | `(i32 i32) -> ()` |
| 232 | `emIj.OR7F` | func | `(i32 i32) -> ()` |
| 233 | `emIj.vo2I` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 234 | `emIj.BFER` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `emIj.aHMT` | func | `(i32 i32 i32) -> ()` |
| 236 | `emIj.ljUM` | func | `(i32 i32 i32) -> ()` |
| 237 | `emIj.tOm5` | func | `(i32 i32) -> ()` |
| 238 | `emIj.W2R0` | func | `(i32 i32) -> ()` |
| 239 | `emIj.jYO1` | func | `(i32 i32) -> ()` |
| 240 | `emIj.biwk` | func | `(i32 i32) -> ()` |
| 241 | `emIj.JOJh` | func | `(i32 i32) -> ()` |
| 242 | `emIj.KY21` | func | `(i32 i32) -> ()` |
| 243 | `emIj.mtG2` | func | `(i32 f32 f32) -> ()` |
| 244 | `emIj.X5yH` | func | `(i32 f32 f32) -> ()` |
| 245 | `emIj.m21w` | func | `(i32 i32 i32 i32) -> ()` |
| 246 | `emIj.f06k` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `emIj.KBC5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 248 | `emIj.BosH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `emIj.DHhy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `emIj.ugir` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `emIj.Nf8b` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `emIj.jEq3` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `emIj.rvFR` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `emIj.PgmF` | func | `(i32) -> ()` |
| 255 | `emIj.BxL7` | func | `(i32 i32) -> ()` |
| 256 | `emIj.t3hp` | func | `(i32 i32) -> ()` |
| 257 | `emIj.oS1k` | func | `(i32 i32) -> ()` |
| 258 | `emIj.qbsu` | func | `(i32 i32) -> ()` |
| 259 | `emIj.V8Gk` | func | `(i32 i32) -> ()` |
| 260 | `emIj.SbPv` | func | `(i32 i32) -> ()` |
| 261 | `emIj.moeF` | func | `(i32 i32) -> ()` |
| 262 | `emIj.rbgj` | func | `(i32 i32) -> ()` |
| 263 | `emIj.b3EV` | func | `(i32) -> (i32)` |
| 264 | `emIj.bt3A` | func | `(i32) -> (i32)` |
| 265 | `emIj.TeDt` | func | `(i32) -> (i32)` |
| 266 | `emIj.ld1A` | func | `(i32) -> (i32)` |
| 267 | `emIj.BysL` | func | `(i32) -> ()` |
| 268 | `emIj.vWYD` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `emIj.CCye` | func | `(i32) -> ()` |
| 270 | `emIj.IzH1` | func | `(i32) -> (i32)` |
| 271 | `emIj.PIud` | func | `(i32) -> (i32)` |
| 272 | `emIj.fj5X` | func | `(i32 i32) -> ()` |
| 273 | `emIj.F9tr` | func | `(i32) -> ()` |
| 274 | `emIj.dQAS` | func | `(i32 i32) -> ()` |
| 275 | `emIj.MYwy` | func | `(i32) -> (i32)` |
| 276 | `emIj.pdpC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 277 | `emIj.LpMa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `emIj.cazY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `emIj.e8kf` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `emIj.WVje` | func | `(i32 i32) -> (i32)` |
| 281 | `emIj.e9Lt` | func | `(i32 i32) -> (i32)` |
| 282 | `emIj.QEYB` | func | `(i32 i32) -> (i32)` |
| 283 | `emIj.ebYg` | func | `(f64) -> (i32)` |
| 284 | `emIj.If5l` | func | `(i32 i32) -> (i32)` |
| 285 | `emIj.fKYS` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `jw8u` | func | 2507 | `(i32) -> (i32)` |
| `IAdl` | func | 2460 | `(i32 i32 i32 i32) -> (i32)` |
| `ZWo4` | func | 2219 | `(i32 i32) -> (i32)` |
| `Spa5` | func | 434 | `(i32 f64 i32) -> (i32)` |
| `Q5YY` | func | 2588 | `(i32) -> (i32)` |
| `k8hb` | func | 1931 | `(i32 i32) -> (i32)` |
| `EI8r` | func | 3099 | `(i32) -> (i32 i32)` |
| `FLQH` | func | 2276 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uuzR` | func | 1564 | `(i32 i32) -> (i32)` |
| `XYQJ` | func | 2415 | `(i32 i32) -> (i32)` |
| `l8VZ` | func | 912 | `(i32 i32) -> (i32)` |
| `RPW7` | func | 2737 | `(i32 i32) -> ()` |
| `oxV0` | func | 2551 | `(i32) -> (i32)` |
| `vb7e` | func | 2418 | `(i32 i32) -> (i32)` |
| `QVi7` | func | 1483 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `ENw1` | func | 2882 | `(i32) -> (i32)` |
| `LjL6` | func | 2579 | `(i32) -> (i32)` |
| `Rwwz` | func | 875 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qb6r` | func | 2252 | `(i32 i32) -> (i32)` |
| `vlQK` | func | 2580 | `(i32 i32) -> (i32)` |
| `yxon` | func | 3098 | `(i32) -> (i32 i32)` |
| `T04p` | func | 1368 | `(i32 i32) -> (i32)` |
| `kF71` | func | 1303 | `(i32 i32 i32) -> (i32)` |
| `tiKR` | func | 1598 | `(i32 i32 i32 i32) -> (i32)` |
| `jTdY` | func | 1862 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YEKd` | func | 1921 | `(i32 i32) -> ()` |
| `jKxV` | func | 2633 | `(i32) -> ()` |
| `b8Ga` | func | 944 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JVPL` | func | 3088 | `(i32 i32) -> (i32 i32)` |
| `Y2BD` | func | 696 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rAH7` | func | 2557 | `(i32) -> (i32)` |
| `xuAB` | func | 1328 | `(i32) -> (i32)` |
| `kXD1` | func | 3172 | `() -> (i32)` |
| `lZAY` | func | 1796 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tIa2` | func | 1892 | `(i32 i32 i32 i32) -> (i32)` |
| `DhAk` | func | 3084 | `(i32 i32 i32) -> (i32 i32)` |
| `qyJI` | func | 579 | `(i32 i32 i32) -> (i32)` |
| `nIu3` | func | 2670 | `() -> (i32)` |
| `we2A` | func | 2872 | `(i32) -> (i32)` |
| `D9Vs` | func | 3102 | `(i32) -> (i32 i32)` |
| `pkKW` | func | 762 | `(i32) -> (i32)` |
| `eHzk` | func | 1871 | `() -> (i32)` |
| `D7Yn` | func | 1530 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WGUl` | func | 2134 | `(i32 i32) -> (i32)` |
| `mBio` | func | 700 | `(i32 i32) -> (i32)` |
| `pFfa` | func | 1308 | `(i32 i32 i32) -> ()` |
| `RwXW` | func | 1647 | `(i32 f64 f64 f64) -> (i32)` |
| `dYve` | func | 2621 | `(i32 i32) -> ()` |
| `jGU2` | func | 1253 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `PY7v` | func | 2365 | `(i32 i32) -> ()` |
| `oQNm` | func | 2006 | `(i32 i32 i32 i32) -> ()` |
| `qzwL` | func | 1643 | `(i32 i32) -> ()` |
| `EDMq` | func | 1938 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `bH4D` | func | 758 | `(i32 i32 i32 i32) -> (i32)` |
| `u499` | func | 2571 | `(i32) -> (i32)` |
| `H5YY` | global | 2 | `` |
| `v0V4` | func | 2556 | `(i32) -> (i32)` |
| `kyjT` | func | 3089 | `(i32 i32) -> (i32 i32)` |
| `UcOk` | func | 3143 | `(i32 i32 i32) -> ()` |
| `Bn6q` | func | 932 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `S8lU` | func | 2416 | `(i32 i32) -> (i32)` |
| `TqM5` | func | 1260 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `FUIk` | func | 3066 | `(i32 i32) -> ()` |
| `Ftq9` | func | 1552 | `(i32 i32) -> (i32)` |
| `YuAl` | func | 1563 | `(i32 i32) -> (i32)` |
| `f7kE` | func | 2448 | `(i32 i32) -> (i32)` |
| `Uhw0` | func | 1712 | `(i32) -> ()` |
| `XWR6` | func | 1632 | `(i32 i32) -> (i32)` |
| `PLN1` | func | 2090 | `(i32 f64 f64 f64) -> (i32)` |
| `TaL9` | func | 2536 | `(i32 i32) -> ()` |
| `eQoW` | func | 1439 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `u4K6` | func | 2417 | `(i32 i32) -> (i32)` |
| `bwno` | func | 3093 | `(i32 i32) -> (i32 i32)` |
| `tIxL` | func | 3115 | `() -> (i32 i32)` |
| `KKh5` | func | 3091 | `(i32 i32) -> (i32 i32)` |
| `UAdL` | func | 2108 | `(i32 i32) -> ()` |
| `LZNa` | func | 1946 | `(i32) -> ()` |
| `O94V` | func | 1459 | `(i32 i32) -> (i32)` |
| `T6bc` | func | 3100 | `(i32) -> (i32 i32)` |
| `EWbg` | func | 3199 | `(i32 i32 i32) -> ()` |
| `zFYH` | func | 1790 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zg7o` | func | 2859 | `(i32) -> (i32)` |
| `I6T8` | func | 3255 | `(i32) -> ()` |
| `nDjU` | func | 2043 | `(i32 i32) -> ()` |
| `AJRJ` | func | 1144 | `(i32 i32) -> ()` |
| `HDSf` | func | 2558 | `(i32) -> (i32)` |
| `KQu0` | func | 911 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QqIS` | func | 2394 | `(i32 i32 i32 i32) -> ()` |
| `XY1h` | func | 2581 | `(i32 i32) -> (i32)` |
| `jhSf` | func | 719 | `(f64) -> (f64)` |
| `sOeV` | func | 2851 | `(i32) -> (i32)` |
| `hvdI` | func | 1750 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `sSuu` | func | 1143 | `(i32 i32) -> (i32)` |
| `sdZc` | func | 1433 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `TfNq` | func | 3206 | `() -> ()` |
| `Q7oi` | func | 2559 | `(i32) -> (i32)` |
| `yknD` | func | 631 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zFlZ` | func | 2634 | `() -> (i32)` |
| `dIcD` | func | 2568 | `(i32) -> (i32)` |
| `wprE` | func | 1540 | `(i32 i32) -> (i32)` |
| `yVf3` | global | 1 | `` |
| `okC6` | func | 1578 | `(i32 i32 i32) -> (i32)` |
| `SGbA` | func | 3092 | `(i32 i32) -> (i32 i32)` |
| `Ygmf` | func | 1341 | `(i32 i32) -> (i32)` |
| `UNJl` | func | 1914 | `(i32 i32 f64 f64 f64) -> ()` |
| `fssp` | func | 3035 | `() -> ()` |
| `MgEp` | func | 782 | `(i32 i32 i32) -> (i32)` |
| `uk7c` | func | 2914 | `(i32) -> (i32)` |
| `v2Lt` | func | 1434 | `(i32 f64 f64) -> (i32)` |
| `eHek` | func | 1384 | `(i32 i32 i32) -> (i32)` |
| `mOeV` | func | 3083 | `(i32 i32 i32) -> (i32 i32)` |
| `UOLx` | func | 2005 | `(i32) -> (i32)` |
| `jdPm` | func | 2552 | `(i32) -> (i32)` |
| `toRc` | func | 1567 | `(i32 f64) -> (f64)` |
| `GbQa` | func | 1682 | `(i32 i32 i32 i32) -> (i32)` |
| `OUCE` | func | 3254 | `(i32) -> (i32)` |
| `ukny` | func | 685 | `(i32 i32) -> (i32)` |
| `iZES` | func | 1321 | `(i32) -> (i32)` |
| `JseD` | func | 3101 | `(i32) -> (i32 i32)` |
| `QdYL` | func | 3205 | `(i32) -> ()` |
| `r100` | func | 2669 | `(i32 i32) -> ()` |
| `B9Fy` | func | 3060 | `(i32 i32 i32 i32) -> (i32)` |
| `IGpN` | func | 2334 | `(i32 i32) -> ()` |
| `tmYa` | func | 3144 | `(i32 i32) -> ()` |
| `irbt` | func | 1534 | `(i32 i32 i32 i32) -> (i32)` |
| `dex0` | func | 2487 | `(i32) -> (i32)` |
| `rCON` | func | 2749 | `(i32 i32) -> ()` |
| `IIsT` | func | 1206 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `conn` | func | 1772 | `(i32) -> (i32)` |
| `t0F1` | func | 1365 | `(i32) -> ()` |
| `UCCL` | func | 1488 | `() -> (i32)` |
| `J6h2` | func | 2555 | `(i32) -> (i32)` |
| `Cp6b` | func | 2892 | `(i32) -> ()` |
| `aJmF` | func | 2209 | `(i32 f64) -> (i32)` |
| `sh4I` | func | 2565 | `(i32 i32) -> ()` |
| `yh0S` | func | 3054 | `(i32 i32) -> (i32)` |
| `BJdI` | func | 2553 | `(i32) -> (i32)` |
| `RM51` | func | 1492 | `(i32) -> (i32)` |
| `D2sk` | func | 3277 | `() -> (i32)` |
| `ISCf` | func | 2550 | `(i32) -> (f64)` |
| `CLYQ` | func | 1284 | `(i32 i32) -> (i32)` |
| `foz3` | func | 2590 | `(i32) -> (i32)` |
| `JRf1` | func | 2566 | `(i32) -> ()` |
| `mQ4U` | func | 1809 | `(i32 i32) -> (i32)` |
| `gIVE` | func | 2651 | `(i32) -> ()` |
| `OLB2` | func | 3250 | `() -> (f64)` |
| `OBfj` | func | 2589 | `(i32) -> (i32)` |
| `kdfU` | func | 2073 | `(i32 f64) -> (i32)` |
| `lMME` | func | 728 | `(i32 i32) -> (i32)` |
| `o2Qp` | func | 3103 | `(i32) -> (i32 i32)` |
| `Jbqk` | func | 3090 | `(i32 i32) -> (i32 i32)` |
| `l3G9` | func | 2335 | `(i32 f64) -> (i32)` |
| `xTpe` | func | 1511 | `(i32 i32 i32 i32) -> ()` |
| `zrrX` | func | 765 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `S5xD` | func | 3135 | `(i32 i32 i32 i32) -> ()` |
| `HBEf` | func | 1876 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `ANw3` | func | 3278 | `() -> (i32)` |
| `clMr` | func | 3113 | `() -> (i32 i32)` |
| `Dmo1` | func | 2569 | `(i32) -> (i32)` |
| `s3oy` | func | 3114 | `() -> (i32 i32)` |
| `sjpI` | func | 1989 | `(i32) -> (i32)` |
| `CZi7` | func | 1254 | `(i32 i32 i32 i32) -> (i32)` |
| `Vwos` | func | 2570 | `(i32 i32) -> ()` |
| `ZMZc` | func | 2490 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `RWSl` | func | 3212 | `(i32) -> ()` |
| `X1g5` | func | 2554 | `(i32) -> (i32)` |
| `HtKU` | func | 2537 | `(i32) -> (i32)` |
| `u1sJ` | func | 3094 | `(i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 748 · max 748
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2031320, `i32` = i32.const 2031948

## Functions

- 3,002 bodies · 4,217,291 code bytes · avg 1.4 KB
- instruction scan: 3,002 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 158 |
| <= 64 bytes | 102 |
| <= 128 bytes | 254 |
| <= 256 bytes | 385 |
| <= 512 bytes | 706 |
| <= 1024 bytes | 601 |
| <= 2048 bytes | 438 |
| <= 4096 bytes | 191 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 194,730 | 88,452 | local.get×26050, i32.const×9849, i32.load×5607, local.set×4855, local.tee×4552 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 107,750 | 52,265 | local.get×14610, i32.const×6227, i32.add×3053, local.set×2956, i32.load×2864 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,699 | 21,474 | local.get×6240, i32.const×2842, local.set×1235, i32.add×1137, i32.load×1019 |
| 3 | `(i32 i32) -> ()` | 105 | 36,568 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,739 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1045 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,834 | 19,823 | local.get×5158, i32.const×2316, local.tee×1177, i32.add×1064, local.set×999 |
| 6 | `(i32 i32) -> ()` | 92 | 25,549 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> (i32)` | 77 | 18,923 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 25 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,817 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 56 | 17,781 | 8,189 | local.get×2292, i32.const×1035, i32.load×479, i32.add×456, local.tee×418 |
| 39 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 110 | 27,569 | 13,050 | local.get×3796, i32.const×1688, i32.load×857, local.set×787, i32.add×673 |
| 215 | `(i32 i32) -> ()` | 10 | 31,958 | 15,423 | local.get×5451, i32.load×1490, i32.const×1178, end×971, i32.add×877 |
| 233 | `(i32) -> ()` | 19 | 22,512 | 10,554 | local.get×2642, i32.load×1431, i32.const×1155, local.tee×969, end×828 |
| 760 | `(i32 i32 i32 i32) -> ()` | 73 | 31,251 | 14,677 | local.get×4321, i32.const×1833, i32.load×1038, i32.add×858, local.set×828 |
| 1645 | `(i32 i32) -> (i32)` | 180 | 53,454 | 19,331 | local.get×6422, i32.const×2532, i64.store×1860, i64.const×1049, i64.load×1026 |
| 2070 | `(i32 i32) -> ()` | 111 | 39,746 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2685 | `(i32 i32) -> ()` | 401 | 142,573 | 64,254 | local.get×18439, i32.const×8018, local.set×3832, i32.load×3146, end×2806 |
| 2953 | `(i32 i32 i32 i32) -> ()` | 137 | 31,374 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2973 | `(i32 i32) -> ()` | 146 | 34,377 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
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
VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILLUM
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 564,861 |
| `i32.const` | 236,661 |
| `local.tee` | 104,434 |
| `local.set` | 99,806 |
| `i32.load` | 98,120 |
| `i32.add` | 91,109 |
| `end` | 83,102 |
| `br_if` | 67,509 |
| `i32.store` | 48,353 |
| `block` | 38,864 |
| `i64.const` | 33,787 |
| `i64.store` | 33,109 |
| `if` | 31,899 |
| `call` | 30,561 |
| `i32.sub` | 25,757 |
| `i64.load` | 24,658 |
| `br` | 24,478 |
| `i32.eqz` | 20,406 |
| `select` | 17,911 |
| `i32.and` | 17,612 |
| `i32.shl` | 17,322 |
| `i32.ne` | 16,679 |
| `i32.load8_u` | 15,976 |
| `i32.eq` | 14,703 |
| `i32.store8` | 13,084 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,002/3,002 (degraded: 0)
