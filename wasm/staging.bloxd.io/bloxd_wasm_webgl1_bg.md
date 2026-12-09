# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `pj3onf.6e808522` · analyzed 2026-12-09T10:25:53+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.683fcef9f7f0de80c727.wasm
> 5,192,101 bytes (5.0 MB) · sha256 `2ef9514858627e53…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,191,237 → 5,192,101 bytes (+864)
- defined functions 3,049 → 3,050
- code bytes 4,277,958 → 4,278,097
- data bytes 862,600 → 863,322
- name-section module id `243d14391516884d.11095` → `683fc727a5ca499c.11096`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,050 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,278,097 (4.1 MB) |
| Total local variables | 32,796 |
| Instructions (scanable bodies) | 2,003,911 |
| Data segments / bytes | 4,199 / 863,322 |
| Element segments / entries | 1 / 754 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `683fc727a5ca499c.11096` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,599 | 187 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,111 | 3050 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,515 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,283,707 | 3050 |
| 11 | data | 897,262 | 4199 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `fidy.BLY5` | memory | `[128..14648]` |
| 0 | `fidy.fYJl` | func | `(i32) -> (f64)` |
| 1 | `fidy.sfna` | func | `(i32) -> (i32)` |
| 2 | `fidy.i8fI` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `fidy.laSd` | func | `(i32) -> (i32)` |
| 4 | `fidy.dRJy` | func | `(i32) -> ()` |
| 5 | `fidy.CDyl` | func | `(i32 i32) -> ()` |
| 6 | `fidy.g2HH` | func | `(i32 i32) -> ()` |
| 7 | `fidy.QqRy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `fidy.GK6R` | func | `(i32 i32) -> (i32)` |
| 9 | `fidy.IOhv` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `fidy.i0Ma` | func | `(i32 i32) -> (i32)` |
| 11 | `fidy.dSN4` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `fidy.zlgR` | func | `(i32) -> (i32)` |
| 13 | `fidy.mf7D` | func | `(i32 i32) -> (i32)` |
| 14 | `fidy.hZTz` | func | `(i32 i32) -> (i32)` |
| 15 | `fidy.Iefn` | func | `(i32 i32) -> ()` |
| 16 | `fidy.mmJu` | func | `(i32) -> (i32)` |
| 17 | `fidy.UzW5` | func | `(i32) -> (i32)` |
| 18 | `fidy.MHFL` | func | `(i32) -> (i32)` |
| 19 | `fidy.SNfL` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `fidy.tKO1` | func | `(i32) -> ()` |
| 21 | `fidy.NssD` | func | `(i32 i32) -> ()` |
| 22 | `fidy.pN9l` | func | `(i32 i32) -> ()` |
| 23 | `fidy.OJZB` | func | `(i32 i32) -> (i32)` |
| 24 | `fidy.OPxF` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `fidy.ijax` | func | `(i32) -> (i32)` |
| 26 | `fidy.VQo3` | func | `() -> (f64)` |
| 27 | `fidy.g3Ca` | func | `(i32 i32) -> ()` |
| 28 | `fidy.kWsr` | func | `(i32) -> (i32)` |
| 29 | `fidy.pdHo` | func | `(i32) -> (i32)` |
| 30 | `fidy.FQTc` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `fidy.TTK1` | func | `(i32) -> (i32)` |
| 32 | `fidy.vu81` | func | `(i32) -> (i32)` |
| 33 | `fidy.TGau` | func | `(i32) -> (i32)` |
| 34 | `fidy.AggC` | func | `(i32 i32) -> (i32)` |
| 35 | `fidy.d2FX` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `fidy.dPLk` | func | `(i32) -> (i32)` |
| 37 | `fidy.qK6K` | func | `(i32 i32) -> ()` |
| 38 | `fidy.U6D7` | func | `(i32 i32) -> (i32)` |
| 39 | `fidy.EvjK` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `fidy.BFYq` | func | `(i32) -> (i32)` |
| 41 | `fidy.WjnE` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `fidy.xxDT` | func | `(i32) -> (i32)` |
| 43 | `fidy.lpFe` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `fidy.vLYB` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `fidy.xPbA` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `fidy.GjDf` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `fidy.M8in` | func | `() -> (i32)` |
| 48 | `fidy.pH3E` | func | `(i32) -> ()` |
| 49 | `fidy.Toji` | func | `(i32 i32 i32) -> ()` |
| 50 | `fidy.Ej28` | func | `(i32 i32 i32) -> ()` |
| 51 | `fidy.gkms` | func | `(i32 i32 i32) -> ()` |
| 52 | `fidy.t16c` | func | `(i32 i32) -> ()` |
| 53 | `fidy.TXm9` | func | `(i32 i32) -> ()` |
| 54 | `fidy.pwOy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `fidy.y1P9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `fidy.vVhr` | func | `(i32 f32 f32) -> ()` |
| 57 | `fidy.XJIp` | func | `(i32 f32 f32) -> ()` |
| 58 | `fidy.KBVn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `fidy.ndaB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `fidy.WBk7` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `fidy.GYxO` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `fidy.Ww4b` | func | `(i32 i32 i32) -> ()` |
| 63 | `fidy.FSvt` | func | `(i32 i32 i32) -> ()` |
| 64 | `fidy.m7TW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `fidy.jSvG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `fidy.bw8q` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `fidy.DzKI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 68 | `fidy.QTGd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `fidy.i3z6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `fidy.Hb8b` | func | `(i32) -> (i32)` |
| 71 | `fidy.N5jU` | func | `(i32) -> ()` |
| 72 | `fidy.tpMr` | func | `(i32) -> (i32)` |
| 73 | `fidy.GyZn` | func | `(i32 i32) -> (i32)` |
| 74 | `fidy.KwHr` | func | `(i32 i32 i32) -> (i32)` |
| 75 | `fidy.lEHu` | func | `(i32 i32 i32) -> ()` |
| 76 | `fidy.kbvj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 77 | `fidy.eA5z` | func | `() -> (f64)` |
| 78 | `fidy.NZrF` | func | `() -> (f64)` |
| 79 | `fidy.fh3J` | func | `(i32 i32) -> ()` |
| 80 | `fidy.ys9T` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 81 | `fidy.hgKc` | func | `(i32 i32 i32) -> ()` |
| 82 | `fidy.XZLf` | func | `(i32 i32 i32) -> ()` |
| 83 | `fidy.E75l` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `fidy.vjuB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `fidy.LD9F` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `fidy.nOSS` | func | `(i32 i32) -> ()` |
| 87 | `fidy.cWT7` | func | `(i32 i32) -> ()` |
| 88 | `fidy.m2Ai` | func | `(i32) -> (i32)` |
| 89 | `fidy.CZtJ` | func | `(i32 i32) -> ()` |
| 90 | `fidy.LIZc` | func | `(i32 i32) -> ()` |
| 91 | `fidy.gQgm` | func | `(i32 i32 i32) -> ()` |
| 92 | `fidy.zvIq` | func | `(i32 i32 i32) -> ()` |
| 93 | `fidy.iUWV` | func | `(i32) -> (i32)` |
| 94 | `fidy.ta3l` | func | `(i32) -> (i32)` |
| 95 | `fidy.RA0F` | func | `(i32 i32) -> (i32)` |
| 96 | `fidy.htpO` | func | `(i32 i32) -> (i32)` |
| 97 | `fidy.gLnJ` | func | `(i32 i32) -> ()` |
| 98 | `fidy.Ae9o` | func | `(i32 i32) -> ()` |
| 99 | `fidy.JbRa` | func | `(i32 i32 i32) -> ()` |
| 100 | `fidy.inGm` | func | `(i32 i32 i32) -> ()` |
| 101 | `fidy.kRLy` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `fidy.n9Nf` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `fidy.CO3b` | func | `(i32 i32 f32) -> ()` |
| 104 | `fidy.ryKa` | func | `(i32 i32 f32) -> ()` |
| 105 | `fidy.fejV` | func | `(i32 i32 i32) -> ()` |
| 106 | `fidy.w7JX` | func | `(i32 i32 i32) -> ()` |
| 107 | `fidy.i1WG` | func | `(i32 i32 i32) -> ()` |
| 108 | `fidy.G4q4` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `fidy.Ovws` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `fidy.Gaew` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `fidy.RLJ2` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `fidy.SYqg` | func | `(i32 i32) -> ()` |
| 113 | `fidy.BNFM` | func | `(i32 i32) -> ()` |
| 114 | `fidy.ru60` | func | `(i32 i32) -> ()` |
| 115 | `fidy.kezp` | func | `(i32 i32) -> ()` |
| 116 | `fidy.GSmD` | func | `(i32) -> (i32)` |
| 117 | `fidy.QcpL` | func | `(i32) -> (i32)` |
| 118 | `fidy.uak5` | func | `(i32) -> (i32)` |
| 119 | `fidy.dKiq` | func | `(i32) -> (i32)` |
| 120 | `fidy.etKY` | func | `(i32 i32) -> ()` |
| 121 | `fidy.VH6w` | func | `(i32 i32) -> ()` |
| 122 | `fidy.pgLZ` | func | `(i32 i32) -> ()` |
| 123 | `fidy.c2oe` | func | `(i32 i32) -> ()` |
| 124 | `fidy.izq6` | func | `(i32 i32) -> ()` |
| 125 | `fidy.Vqui` | func | `(i32 i32) -> ()` |
| 126 | `fidy.D3bd` | func | `(i32 i32) -> (i32)` |
| 127 | `fidy.lBzg` | func | `(i32 i32) -> (i32)` |
| 128 | `fidy.oKyM` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `fidy.nbJA` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `fidy.BV2w` | func | `(i32 i32) -> ()` |
| 131 | `fidy.FEsS` | func | `(i32 i32) -> ()` |
| 132 | `fidy.X8bW` | func | `(i32) -> (i32)` |
| 133 | `fidy.wMgo` | func | `(i32) -> (i32)` |
| 134 | `fidy.AZFP` | func | `(i32) -> (i32)` |
| 135 | `fidy.ZS7G` | func | `(i32 i32) -> ()` |
| 136 | `fidy.qZ4q` | func | `(i32 i32) -> ()` |
| 137 | `fidy.teYf` | func | `(i32 i32 i32) -> ()` |
| 138 | `fidy.o0fU` | func | `(i32 i32 i32) -> ()` |
| 139 | `fidy.U98q` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `fidy.eVlW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `fidy.tAIx` | func | `(i32 i32) -> ()` |
| 142 | `fidy.ndK7` | func | `(i32 i32 i32) -> ()` |
| 143 | `fidy.QsCY` | func | `(i32 i32 i32) -> ()` |
| 144 | `fidy.pG1m` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `fidy.ocha` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `fidy.iZXc` | func | `(i32 i32 i32) -> ()` |
| 147 | `fidy.UskE` | func | `(i32 i32 i32) -> ()` |
| 148 | `fidy.FEac` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `fidy.QtBo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `fidy.IGFa` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `fidy.yu1U` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `fidy.SdPK` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `fidy.kliW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 154 | `fidy.ZIb3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `fidy.TwWM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `fidy.w7Cx` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `fidy.xpZR` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `fidy.VKQ8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `fidy.ds0R` | func | `(i32) -> (i32)` |
| 160 | `fidy.VpkK` | func | `(i32) -> (i32)` |
| 161 | `fidy.Ro6p` | func | `(i32) -> (i32)` |
| 162 | `fidy.UB2I` | func | `(i32) -> (i32)` |
| 163 | `fidy.lM37` | func | `() -> (i32)` |
| 164 | `fidy.lGR6` | func | `() -> (i32)` |
| 165 | `fidy.vYEX` | func | `() -> (i32)` |
| 166 | `fidy.UOEF` | func | `() -> (i32)` |
| 167 | `fidy.MBqG` | func | `(i32 i32) -> (i32)` |
| 168 | `fidy.vgyz` | func | `(i32) -> ()` |
| 169 | `fidy.gI5s` | func | `(i32 i32) -> (i32)` |
| 170 | `fidy.Jtpk` | func | `(i32) -> (i32)` |
| 171 | `fidy.OZSy` | func | `(i32) -> (i32)` |
| 172 | `fidy.A8Hv` | func | `(i32 i32) -> ()` |
| 173 | `fidy.anH0` | func | `(i32) -> (i32)` |
| 174 | `fidy.Ijzu` | func | `(i32 i32) -> ()` |
| 175 | `fidy.UUhE` | func | `(i32) -> (i32)` |
| 176 | `fidy.DI6r` | func | `(i32) -> (i32)` |
| 177 | `fidy.aFFw` | func | `(i32) -> ()` |
| 178 | `fidy.cI0G` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `fidy.CVak` | func | `(i32) -> (i32)` |
| 180 | `fidy.WIUL` | func | `(i32) -> (i32)` |
| 181 | `fidy.WeGK` | func | `(i32 i32) -> (i32)` |
| 182 | `fidy.hr01` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `fidy.sg3O` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `fidy.hTw5` | func | `(i32) -> (i32)` |
| 185 | `fidy.mIBI` | func | `(i32) -> (i32)` |
| 186 | `fidy.heIO` | func | `(i32) -> (i32)` |
| 187 | `fidy.je9I` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `fidy.z5bM` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `fidy.keDS` | func | `(i32 i32) -> ()` |
| 190 | `fidy.WQgp` | func | `(i32 i32 i32) -> ()` |
| 191 | `fidy.G4hZ` | func | `(i32 i32) -> ()` |
| 192 | `fidy.boeG` | func | `(i32 i32 i32) -> ()` |
| 193 | `fidy.uH28` | func | `(i32 i32) -> ()` |
| 194 | `fidy.hs0I` | func | `(i32 i32) -> ()` |
| 195 | `fidy.MfMF` | func | `(i32) -> (i32)` |
| 196 | `fidy.QmyC` | func | `(i32 i32) -> (i32)` |
| 197 | `fidy.g09p` | func | `(i32) -> ()` |
| 198 | `fidy.vQpi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `fidy.gIMe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `fidy.Yq8C` | func | `(i32 i32) -> ()` |
| 201 | `fidy.PcDs` | func | `(i32 i32) -> ()` |
| 202 | `fidy.vLFC` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `fidy.PKSY` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `fidy.fa8q` | func | `(i32 f32) -> ()` |
| 205 | `fidy.YVhp` | func | `(i32 f32) -> ()` |
| 206 | `fidy.Asw6` | func | `(i32 i32) -> ()` |
| 207 | `fidy.ZP6M` | func | `(i32 i32) -> ()` |
| 208 | `fidy.VreN` | func | `(i32) -> (i32)` |
| 209 | `fidy.OyJr` | func | `(i32) -> (i32)` |
| 210 | `fidy.N8qS` | func | `(i32) -> (i32)` |
| 211 | `fidy.RUvl` | func | `(i32) -> (i32)` |
| 212 | `fidy.aTI1` | func | `(i32 i32 i32) -> ()` |
| 213 | `fidy.uSNM` | func | `(i32 i32 i32) -> ()` |
| 214 | `fidy.pLi9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `fidy.eVyB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `fidy.TQuU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `fidy.KioK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `fidy.Z2a8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `fidy.zTwO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `fidy.oWMj` | func | `(i32 i32) -> ()` |
| 221 | `fidy.U1jJ` | func | `(i32 i32) -> ()` |
| 222 | `fidy.Ezl6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `fidy.nPOS` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `fidy.afY6` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `fidy.b4TB` | func | `(i32 i32) -> ()` |
| 226 | `fidy.ruxH` | func | `(i32 i32) -> ()` |
| 227 | `fidy.FWnD` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `fidy.dR1y` | func | `(i32) -> (i32)` |
| 229 | `fidy.XYBV` | func | `(i32) -> (i32)` |
| 230 | `fidy.lyWs` | func | `(i32 i32) -> ()` |
| 231 | `fidy.k2Dz` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `fidy.DDiQ` | func | `(i32 i32) -> ()` |
| 233 | `fidy.wL9Y` | func | `(i32 i32) -> ()` |
| 234 | `fidy.Z8vE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `fidy.ieP3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `fidy.HiiZ` | func | `(i32 i32 i32) -> ()` |
| 237 | `fidy.UYQe` | func | `(i32 i32 i32) -> ()` |
| 238 | `fidy.IoVc` | func | `(i32 i32) -> ()` |
| 239 | `fidy.anqu` | func | `(i32 i32) -> ()` |
| 240 | `fidy.tWrl` | func | `(i32 i32) -> ()` |
| 241 | `fidy.bQDQ` | func | `(i32 i32) -> ()` |
| 242 | `fidy.HQKP` | func | `(i32 i32) -> ()` |
| 243 | `fidy.z3sc` | func | `(i32 i32) -> ()` |
| 244 | `fidy.JXqY` | func | `(i32 f32 f32) -> ()` |
| 245 | `fidy.bSZQ` | func | `(i32 f32 f32) -> ()` |
| 246 | `fidy.Ux54` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `fidy.pprG` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `fidy.M40P` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `fidy.ftsL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `fidy.qm1k` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `fidy.eXK6` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `fidy.TKAi` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `fidy.AcNu` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `fidy.Nr29` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `fidy.X1fc` | func | `(i32) -> ()` |
| 256 | `fidy.rZyJ` | func | `(i32 i32) -> ()` |
| 257 | `fidy.Kdgj` | func | `(i32 i32) -> ()` |
| 258 | `fidy.uoXa` | func | `(i32 i32) -> ()` |
| 259 | `fidy.RtuI` | func | `(i32 i32) -> ()` |
| 260 | `fidy.zY47` | func | `(i32 i32) -> ()` |
| 261 | `fidy.GA7B` | func | `(i32 i32) -> ()` |
| 262 | `fidy.n3nI` | func | `(i32 i32) -> ()` |
| 263 | `fidy.lWLu` | func | `(i32 i32) -> ()` |
| 264 | `fidy.ZOl3` | func | `(i32) -> (i32)` |
| 265 | `fidy.xzy3` | func | `(i32) -> (i32)` |
| 266 | `fidy.nspn` | func | `(i32) -> (i32)` |
| 267 | `fidy.zRco` | func | `(i32) -> (i32)` |
| 268 | `fidy.ayky` | func | `(i32) -> ()` |
| 269 | `fidy.RfWU` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `fidy.OLzP` | func | `(i32) -> ()` |
| 271 | `fidy.xgbW` | func | `(i32) -> (i32)` |
| 272 | `fidy.jmUa` | func | `(i32) -> (i32)` |
| 273 | `fidy.DTta` | func | `(i32 i32) -> ()` |
| 274 | `fidy.aCYT` | func | `(i32) -> ()` |
| 275 | `fidy.SjWw` | func | `(i32 i32) -> ()` |
| 276 | `fidy.j07G` | func | `(i32) -> (i32)` |
| 277 | `fidy.mniI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `fidy.HzEy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `fidy.i8zC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `fidy.Am1C` | func | `(i32 i32) -> (i32)` |
| 281 | `fidy.Nopx` | func | `(i32 i32) -> (i32)` |
| 282 | `fidy.zEVJ` | func | `(i32 i32) -> (i32)` |
| 283 | `fidy.gNEi` | func | `(f64) -> (i32)` |
| 284 | `fidy.Y988` | func | `(i32 i32) -> (i32)` |
| 285 | `fidy.XNpe` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `YCCD` | func | 3186 | `(i32 i32 i32) -> ()` |
| `AQGs` | func | 2392 | `(i32 i32) -> ()` |
| `Hcnb` | func | 2582 | `(i32) -> (i32)` |
| `xIQO` | func | 2277 | `(i32 i32) -> (i32)` |
| `NGgI` | func | 3136 | `(i32 i32) -> (i32 i32)` |
| `t7dA` | func | 1717 | `(i32) -> ()` |
| `mAjI` | func | 2594 | `(i32) -> ()` |
| `jyC7` | func | 1543 | `(i32 i32) -> (i32)` |
| `R0wZ` | func | 1572 | `(i32 f64) -> (f64)` |
| `IMc7` | func | 2618 | `(i32) -> (i32)` |
| `HmkF` | func | 1533 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HIeh` | func | 1952 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `vkXU` | func | 2577 | `(i32) -> (f64)` |
| `s22a` | func | 3156 | `() -> (i32 i32)` |
| `dcHP` | func | 2586 | `(i32) -> (i32)` |
| `JKU2` | func | 2770 | `(i32 i32) -> ()` |
| `yHmA` | func | 1633 | `(i32 i32) -> (i32)` |
| `RmsN` | func | 1385 | `(i32 i32 i32) -> (i32)` |
| `SDaA` | func | 1569 | `(i32 i32) -> (i32)` |
| `ga2Y` | func | 3131 | `(i32 i32) -> (i32 i32)` |
| `N9Nm` | func | 2580 | `(i32) -> (i32)` |
| `DWAG` | func | 1960 | `(i32) -> ()` |
| `WaZW` | func | 2362 | `(i32 f64) -> (i32)` |
| `rr3x` | func | 2475 | `(i32 i32) -> (i32)` |
| `ucHM` | func | 1495 | `(i32) -> (i32)` |
| `TJRX` | func | 1486 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `JxZt` | func | 2445 | `(i32 i32) -> (i32)` |
| `Y3LC` | func | 2583 | `(i32) -> (i32)` |
| `RO9A` | func | 2609 | `(i32 i32) -> (i32)` |
| `SGHZ` | func | 1139 | `(i32 i32) -> (i32)` |
| `rOFV` | func | 1583 | `(i32 i32 i32) -> (i32)` |
| `Hh6n` | func | 3134 | `(i32 i32) -> (i32 i32)` |
| `l6tV` | func | 2234 | `(i32 f64) -> (i32)` |
| `ZA5H` | func | 1815 | `(i32 i32) -> (i32)` |
| `pfmd` | func | 2578 | `(i32) -> (i32)` |
| `qyAQ` | func | 2487 | `(i32 i32 i32 i32) -> (i32)` |
| `Orln` | func | 781 | `(i32 i32 i32) -> (i32)` |
| `MReb` | func | 2950 | `(i32) -> (i32)` |
| `vdMk` | func | 3135 | `(i32 i32) -> (i32 i32)` |
| `hPbU` | func | 3242 | `(i32 i32 i32) -> ()` |
| `DR3J` | func | 2246 | `(i32 i32) -> (i32)` |
| `Hi6v` | func | 2444 | `(i32 i32) -> (i32)` |
| `owMr` | func | 2616 | `(i32) -> (i32)` |
| `FfM6` | func | 2023 | `(i32) -> (i32)` |
| `F56U` | func | 3297 | `() -> (f64)` |
| `XbR6` | func | 2581 | `(i32) -> (i32)` |
| `IGX3` | func | 2303 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nt4U` | func | 1203 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FFEt` | func | 1252 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `XrYU` | func | 1343 | `(i32 i32) -> (i32)` |
| `QmVk` | func | 1878 | `() -> (i32)` |
| `PkfA` | func | 1901 | `(i32 i32 i32 i32) -> (i32)` |
| `SXKE` | func | 2564 | `(i32) -> (i32)` |
| `Ja6P` | func | 2579 | `(i32) -> (i32)` |
| `vmfQ` | func | 1491 | `() -> (i32)` |
| `qTTJ` | func | 3096 | `(i32 i32) -> (i32)` |
| `yrko` | func | 1758 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `dsUL` | global | 2 | `` |
| `mmdP` | func | 2917 | `(i32) -> (i32)` |
| `JAqS` | func | 3141 | `(i32) -> (i32 i32)` |
| `BQRl` | func | 1258 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `mQa3` | func | 929 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Q0XO` | func | 2907 | `(i32) -> (i32)` |
| `UJGh` | func | 3126 | `(i32 i32 i32) -> (i32 i32)` |
| `yPR0` | func | 1366 | `(i32) -> ()` |
| `ZVNa` | func | 2928 | `(i32) -> ()` |
| `QW89` | func | 939 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pPT7` | func | 1568 | `(i32 i32) -> (i32)` |
| `tZeZ` | func | 2106 | `(i32 f64 f64 f64) -> (i32)` |
| `WAJR` | func | 2584 | `(i32) -> (i32)` |
| `Ah5O` | func | 1434 | `(i32 f64 f64) -> (i32)` |
| `VEFl` | func | 2648 | `(i32 i32) -> ()` |
| `K48U` | func | 1926 | `(i32 i32 f64 f64 f64) -> ()` |
| `a2kI` | func | 1796 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YJmL` | func | 2443 | `(i32 i32) -> (i32)` |
| `A5vk` | func | 1645 | `(i32 i32) -> ()` |
| `oyKv` | func | 3144 | `(i32) -> (i32 i32)` |
| `qdAR` | func | 434 | `(i32 f64 i32) -> (i32)` |
| `OGdn` | func | 3187 | `(i32 i32) -> ()` |
| `P9iS` | func | 642 | `(i32 i32) -> (i32)` |
| `MOen` | func | 3102 | `(i32 i32 i32 i32) -> (i32)` |
| `kRYh` | func | 1253 | `(i32 i32 i32 i32) -> (i32)` |
| `uSc5` | func | 3133 | `(i32 i32) -> (i32 i32)` |
| `khfa` | func | 2514 | `(i32) -> (i32)` |
| `Ncye` | func | 2701 | `() -> (i32)` |
| `lbLK` | func | 3075 | `() -> ()` |
| `TPSk` | func | 1556 | `(i32 i32) -> (i32)` |
| `YM9L` | func | 3157 | `() -> (i32 i32)` |
| `CdZ5` | func | 3127 | `(i32 i32 i32) -> (i32 i32)` |
| `mVFn` | func | 2207 | `(i32) -> (i32)` |
| `UalB` | func | 2361 | `(i32 i32) -> ()` |
| `uoLC` | func | 1305 | `(i32 i32 i32) -> ()` |
| `s8FB` | func | 1433 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Rj7R` | func | 3142 | `(i32) -> (i32 i32)` |
| `lI7g` | func | 3214 | `() -> (i32)` |
| `TNdc` | func | 3132 | `(i32 i32) -> (i32 i32)` |
| `U4OD` | func | 698 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CRHS` | func | 1649 | `(i32 f64 f64 f64) -> (i32)` |
| `g1RV` | func | 1440 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Awif` | func | 2700 | `(i32 i32) -> ()` |
| `pnJK` | func | 1459 | `(i32 i32) -> (i32)` |
| `JK6u` | func | 3145 | `(i32) -> (i32 i32)` |
| `y5gi` | func | 1868 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `MGzm` | func | 1369 | `(i32 i32) -> (i32)` |
| `h7b9` | func | 2533 | `(i32) -> (i32)` |
| `edrD` | func | 2681 | `(i32) -> ()` |
| `b0Yh` | func | 1140 | `(i32 i32) -> ()` |
| `mCzw` | func | 2607 | `(i32) -> (i32)` |
| `ExUL` | func | 874 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `fUg1` | func | 757 | `(i32 i32 i32 i32) -> (i32)` |
| `k533` | func | 3137 | `(i32 i32) -> (i32 i32)` |
| `mo7x` | func | 2563 | `(i32 i32) -> ()` |
| `EMNo` | func | 2531 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `CicY` | func | 2420 | `(i32 i32 i32 i32) -> ()` |
| `UBwp` | func | 3250 | `() -> ()` |
| `azkt` | func | 3325 | `() -> (i32)` |
| `VDKe` | func | 3302 | `(i32) -> (i32)` |
| `NeXO` | func | 2617 | `(i32) -> (i32)` |
| `gLfv` | func | 3258 | `(i32) -> ()` |
| `wM6I` | func | 2152 | `(i32 i32) -> (i32)` |
| `wwQK` | func | 2662 | `(i32) -> ()` |
| `QULD` | func | 3303 | `(i32) -> ()` |
| `Uuyz` | func | 2089 | `(i32 f64) -> (i32)` |
| `qSFR` | func | 2593 | `(i32 i32) -> ()` |
| `dy27` | func | 2782 | `(i32 i32) -> ()` |
| `XLUl` | func | 1284 | `(i32 i32) -> (i32)` |
| `u3MZ` | func | 2608 | `(i32 i32) -> (i32)` |
| `orDY` | func | 2126 | `(i32 i32) -> ()` |
| `siG9` | func | 1945 | `(i32 i32) -> (i32)` |
| `Wbba` | func | 3249 | `(i32) -> ()` |
| `xVoE` | func | 2887 | `(i32) -> (i32)` |
| `FsdX` | func | 2596 | `(i32) -> (i32)` |
| `gMAV` | func | 2663 | `() -> (i32)` |
| `pBE0` | func | 3155 | `() -> (i32 i32)` |
| `knC1` | func | 1934 | `(i32 i32) -> ()` |
| `DThe` | func | 580 | `(i32 i32 i32) -> (i32)` |
| `UOml` | func | 3178 | `(i32 i32 i32 i32) -> ()` |
| `M708` | func | 2024 | `(i32 i32 i32 i32) -> ()` |
| `XvDP` | func | 1537 | `(i32 i32 i32 i32) -> (i32)` |
| `EsPa` | func | 2585 | `(i32) -> (i32)` |
| `RmZk` | func | 719 | `(i32) -> (i32)` |
| `iANa` | func | 685 | `(i32 i32) -> (i32)` |
| `zg2J` | func | 1515 | `(i32 i32 i32 i32) -> ()` |
| `zHOs` | func | 2599 | `(i32) -> (i32)` |
| `angB` | func | 1320 | `(i32) -> (i32)` |
| `W2Yb` | func | 2894 | `(i32) -> (i32)` |
| `UwuM` | global | 1 | `` |
| `L0JD` | func | 2007 | `(i32) -> (i32)` |
| `sf6F` | func | 1688 | `(i32 i32 i32 i32) -> (i32)` |
| `C9Nn` | func | 3143 | `(i32) -> (i32 i32)` |
| `of1z` | func | 3108 | `(i32 i32) -> ()` |
| `YVbF` | func | 717 | `(f64) -> (f64)` |
| `jv2A` | func | 911 | `(i32 i32) -> (i32)` |
| `Uo1Q` | func | 1328 | `(i32) -> (i32)` |
| `NTQi` | func | 3144 | `(i32) -> (i32 i32)` |
| `rUpl` | func | 1604 | `(i32 i32 i32 i32) -> (i32)` |
| `VW5j` | func | 2597 | `(i32) -> (i32)` |
| `MrgJ` | func | 2598 | `(i32 i32) -> ()` |
| `xoCn` | func | 3326 | `() -> (i32)` |
| `YVMj` | func | 2062 | `(i32 i32) -> ()` |
| `weBg` | func | 910 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `aRJE` | func | 609 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ShiC` | func | 1304 | `(i32 i32 i32) -> (i32)` |
| `gtEW` | func | 2446 | `(i32 i32) -> (i32)` |
| `QO7s` | func | 1883 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `MWxA` | func | 2438 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vwvQ` | func | 1801 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `T7kq` | func | 729 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 755 · max 755
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2082816, `i32` = i32.const 2083460

## Functions

- 3,050 bodies · 4,278,097 code bytes · avg 1.4 KB
- instruction scan: 3,050 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 164 |
| <= 64 bytes | 104 |
| <= 128 bytes | 262 |
| <= 256 bytes | 390 |
| <= 512 bytes | 728 |
| <= 1024 bytes | 612 |
| <= 2048 bytes | 428 |
| <= 4096 bytes | 193 |
| <= 8192 bytes | 99 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,972 | 89,884 | local.get×26492, i32.const×9934, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,426 | 53,522 | local.get×14979, i32.const×6385, i32.add×3166, local.set×3017, i32.load×2965 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 133 | 60,096 | 27,232 | local.get×7949, i32.const×3455, local.set×1478, i32.add×1346, i32.load×1312 |
| 3 | `(i32 i32) -> ()` | 69 | 36,740 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,967 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,702 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 19,810 | 9,435 | local.get×2348, i32.load×1221, local.tee×990, i32.const×925, end×668 |
| 8 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,966 | 8,628 | local.get×2441, i32.const×1133, i32.load×509, local.tee×395, i32.add×393 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,892 | 8,918 | local.get×2505, i32.const×1116, local.set×435, local.tee×387, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,307 | 9,046 | local.get×2814, i32.const×1016, local.set×579, i32.load×453, i32.add×439 |
| 19 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 69 | 28,863 | 13,363 | local.get×3670, i32.const×1683, i32.load×731, local.set×720, i32.add×685 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,349 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,863 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 213 | `(i32 i32) -> ()` | 10 | 34,647 | 16,729 | local.get×5925, i32.load×1629, i32.const×1255, end×1058, i32.add×949 |
| 235 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 751 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1659 | `(i32 i32) -> (i32)` | 181 | 55,562 | 20,088 | local.get×6682, i32.const×2606, i64.store×1974, i64.const×1095, i64.load×1094 |
| 2096 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2723 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 2999 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3020 | `(i32 i32) -> ()` | 146 | 34,377 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020489f0053-underwatermesh-020581f0043-underwatermesh-020589f0043-underwatermesh-04408040052-underwatermesh-044480
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 571,571 |
| `i32.const` | 239,435 |
| `local.tee` | 104,026 |
| `local.set` | 100,857 |
| `i32.load` | 99,322 |
| `i32.add` | 91,824 |
| `end` | 84,440 |
| `br_if` | 69,024 |
| `i32.store` | 49,061 |
| `block` | 39,784 |
| `i64.store` | 34,360 |
| `i64.const` | 34,113 |
| `if` | 32,309 |
| `call` | 31,342 |
| `i32.sub` | 25,572 |
| `i64.load` | 25,321 |
| `br` | 24,925 |
| `i32.eqz` | 20,982 |
| `i32.and` | 17,765 |
| `select` | 17,410 |
| `i32.shl` | 17,302 |
| `i32.ne` | 16,968 |
| `i32.load8_u` | 16,791 |
| `i32.eq` | 15,199 |
| `i32.store8` | 13,543 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,050/3,050 (degraded: 0)
