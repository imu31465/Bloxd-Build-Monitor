# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `qj933q.ae719458` · analyzed 2026-12-01T05:29:14+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.484cb8c1acbcab294d14.wasm
> 5,845,950 bytes (5.6 MB) · sha256 `cf4060d31bcf3cb2…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `8037af48b51d7614.11359` → `6a906ace78343383.11359` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,070 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,277,678 (4.1 MB) |
| Total local variables | 33,138 |
| Instructions (scanable bodies) | 2,007,716 |
| Data segments / bytes | 4,384 / 1,515,840 |
| Element segments / entries | 1 / 768 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `6a906ace78343383.11359` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,598 | 187 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,131 | 3070 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,543 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,283,326 | 3070 |
| 11 | data | 1,551,229 | 4384 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `WCKt.vCqw` | memory | `[128..14648]` |
| 0 | `WCKt.uq8L` | func | `(i32) -> (f64)` |
| 1 | `WCKt.g3b3` | func | `() -> (i32)` |
| 2 | `WCKt.B5iH` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `WCKt.Dwxh` | func | `(i32) -> ()` |
| 4 | `WCKt.WZ9A` | func | `(i32 i32) -> (i32)` |
| 5 | `WCKt.hXPN` | func | `(i32) -> (i32)` |
| 6 | `WCKt.AfDZ` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `WCKt.RieX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `WCKt.rBum` | func | `(i32) -> (i32)` |
| 9 | `WCKt.LK4H` | func | `(i32 i32) -> ()` |
| 10 | `WCKt.tt9W` | func | `(i32 i32) -> ()` |
| 11 | `WCKt.gci2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `WCKt.bvr5` | func | `(i32 i32) -> (i32)` |
| 13 | `WCKt.buxl` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `WCKt.Smd9` | func | `(i32) -> (i32)` |
| 15 | `WCKt.TVd2` | func | `(i32 i32) -> (i32)` |
| 16 | `WCKt.ml5K` | func | `(i32 i32) -> (i32)` |
| 17 | `WCKt.eUe6` | func | `(i32 i32) -> ()` |
| 18 | `WCKt.F7t1` | func | `(i32) -> (i32)` |
| 19 | `WCKt.dzNK` | func | `(i32) -> (i32)` |
| 20 | `WCKt.vpIs` | func | `(i32) -> (i32)` |
| 21 | `WCKt.CD2T` | func | `(i32) -> ()` |
| 22 | `WCKt.sWbN` | func | `(i32 i32) -> ()` |
| 23 | `WCKt.CmgX` | func | `(i32 i32) -> ()` |
| 24 | `WCKt.QcI2` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `WCKt.xNdi` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `WCKt.DAMh` | func | `(i32 i32) -> (i32)` |
| 27 | `WCKt.FwxH` | func | `(i32 i32) -> ()` |
| 28 | `WCKt.wNlp` | func | `(i32 i32) -> (i32)` |
| 29 | `WCKt.JrSj` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `WCKt.FQY6` | func | `(i32) -> (i32)` |
| 31 | `WCKt.jKAw` | func | `() -> (f64)` |
| 32 | `WCKt.dJxz` | func | `(i32 i32) -> ()` |
| 33 | `WCKt.nSuY` | func | `(i32) -> ()` |
| 34 | `WCKt.dsN2` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `WCKt.dl1f` | func | `(i32) -> (i32)` |
| 36 | `WCKt.yP8L` | func | `(i32) -> (i32)` |
| 37 | `WCKt.XqYD` | func | `(i32) -> (i32)` |
| 38 | `WCKt.Y6DN` | func | `(i32 i32) -> (i32)` |
| 39 | `WCKt.wtqp` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `WCKt.xFP9` | func | `(i32) -> (i32)` |
| 41 | `WCKt.pEHS` | func | `(i32 i32) -> ()` |
| 42 | `WCKt.HniG` | func | `(i32 i32) -> (i32)` |
| 43 | `WCKt.kJMw` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `WCKt.YqYQ` | func | `(i32) -> (i32)` |
| 45 | `WCKt.CSWQ` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `WCKt.mD5A` | func | `(i32) -> (i32)` |
| 47 | `WCKt.E9RE` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `WCKt.QU1T` | func | `(i32 i32 i32) -> ()` |
| 49 | `WCKt.rs6s` | func | `(i32 i32 i32) -> ()` |
| 50 | `WCKt.aaMW` | func | `(i32 i32 i32) -> ()` |
| 51 | `WCKt.noVV` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `WCKt.oQ5O` | func | `(i32 i32 i32 i32) -> ()` |
| 53 | `WCKt.utwu` | func | `(i32 i32) -> ()` |
| 54 | `WCKt.sgfx` | func | `(i32 i32) -> ()` |
| 55 | `WCKt.NKtW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `WCKt.JPO0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `WCKt.flQC` | func | `(i32 f32 f32) -> ()` |
| 58 | `WCKt.Bbfj` | func | `(i32 f32 f32) -> ()` |
| 59 | `WCKt.swro` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `WCKt.VmQG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `WCKt.nT6m` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `WCKt.NM4w` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `WCKt.a6ol` | func | `(i32 i32 i32) -> ()` |
| 64 | `WCKt.SFZZ` | func | `(i32 i32 i32) -> ()` |
| 65 | `WCKt.R8wi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `WCKt.ZPXx` | func | `(i32 i32 i32) -> ()` |
| 67 | `WCKt.kcOX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `WCKt.RjWS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `WCKt.xg95` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `WCKt.XqRr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `WCKt.sYJi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `WCKt.gJJH` | func | `(i32) -> (i32)` |
| 73 | `WCKt.dn2l` | func | `(i32) -> ()` |
| 74 | `WCKt.KIDb` | func | `(i32) -> ()` |
| 75 | `WCKt.JMSa` | func | `(i32) -> ()` |
| 76 | `WCKt.VmuN` | func | `(i32) -> (i32)` |
| 77 | `WCKt.qt96` | func | `(i32 i32) -> (i32)` |
| 78 | `WCKt.dOlA` | func | `(i32 i32 i32) -> (i32)` |
| 79 | `WCKt.icFe` | func | `(i32 i32 i32) -> ()` |
| 80 | `WCKt.kBlf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 81 | `WCKt.YEtI` | func | `() -> (f64)` |
| 82 | `WCKt.t0yf` | func | `() -> (f64)` |
| 83 | `WCKt.ysMk` | func | `(i32 i32) -> ()` |
| 84 | `WCKt.ppxb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 85 | `WCKt.x3GX` | func | `(i32 i32 i32) -> (i32)` |
| 86 | `WCKt.zBiK` | func | `(i32 i32 i32) -> ()` |
| 87 | `WCKt.GszN` | func | `(i32 i32 i32) -> ()` |
| 88 | `WCKt.owmO` | func | `(i32 i32) -> ()` |
| 89 | `WCKt.us8Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `WCKt.YDPv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `WCKt.cbie` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `WCKt.QsL2` | func | `(i32 i32) -> ()` |
| 93 | `WCKt.PrTH` | func | `(i32 i32) -> ()` |
| 94 | `WCKt.e5nl` | func | `(i32) -> (i32)` |
| 95 | `WCKt.Fqoz` | func | `(i32 i32 i32) -> ()` |
| 96 | `WCKt.lmDD` | func | `(i32 i32 i32) -> ()` |
| 97 | `WCKt.craP` | func | `(i32) -> (i32)` |
| 98 | `WCKt.NSkN` | func | `(i32) -> (i32)` |
| 99 | `WCKt.WzND` | func | `(i32 i32) -> ()` |
| 100 | `WCKt.ItcX` | func | `(i32 i32) -> ()` |
| 101 | `WCKt.iq6e` | func | `(i32 i32) -> ()` |
| 102 | `WCKt.Jlyl` | func | `(i32 i32) -> ()` |
| 103 | `WCKt.RsXc` | func | `(i32 i32 i32) -> ()` |
| 104 | `WCKt.xrhs` | func | `(i32 i32 i32) -> ()` |
| 105 | `WCKt.VpdU` | func | `(i32 i32 f32) -> ()` |
| 106 | `WCKt.ChtG` | func | `(i32 i32 f32) -> ()` |
| 107 | `WCKt.stPC` | func | `(i32 i32 i32) -> ()` |
| 108 | `WCKt.LLfe` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `WCKt.ILN5` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `WCKt.YgcG` | func | `(i32 i32) -> ()` |
| 111 | `WCKt.j6X3` | func | `(i32 i32) -> ()` |
| 112 | `WCKt.zp9T` | func | `(i32 i32) -> ()` |
| 113 | `WCKt.Roj1` | func | `(i32 i32) -> ()` |
| 114 | `WCKt.be1M` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `WCKt.ndIx` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `WCKt.iVOQ` | func | `(i32 i32 i32) -> ()` |
| 117 | `WCKt.d0FM` | func | `(i32 i32 i32) -> ()` |
| 118 | `WCKt.iKdc` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `WCKt.uzgd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 120 | `WCKt.hbjF` | func | `(i32 i32) -> ()` |
| 121 | `WCKt.TWYt` | func | `(i32 i32) -> ()` |
| 122 | `WCKt.b4dC` | func | `(i32 i32) -> (i32)` |
| 123 | `WCKt.Iig8` | func | `(i32 i32) -> (i32)` |
| 124 | `WCKt.V5Ej` | func | `(i32 i32) -> ()` |
| 125 | `WCKt.IHdt` | func | `(i32 i32) -> ()` |
| 126 | `WCKt.RBsz` | func | `(i32) -> (i32)` |
| 127 | `WCKt.v88s` | func | `(i32 i32) -> ()` |
| 128 | `WCKt.szLl` | func | `(i32 i32) -> ()` |
| 129 | `WCKt.G8vd` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `WCKt.ELY2` | func | `(i32 i32 i32) -> ()` |
| 131 | `WCKt.L7uB` | func | `(i32 i32 i32) -> ()` |
| 132 | `WCKt.RYHh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 133 | `WCKt.Rp6u` | func | `(i32 i32 i32 i32) -> (i32)` |
| 134 | `WCKt.lvP9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `WCKt.XvKU` | func | `(i32 i32 i32) -> ()` |
| 136 | `WCKt.Q1A1` | func | `(i32 i32 i32) -> ()` |
| 137 | `WCKt.CdX5` | func | `(i32) -> ()` |
| 138 | `WCKt.RvOc` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `WCKt.nKNu` | func | `(i32 i32 i32) -> ()` |
| 140 | `WCKt.xY39` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `WCKt.pofR` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `WCKt.FCAx` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `WCKt.sZaZ` | func | `(i32 i32) -> ()` |
| 144 | `WCKt.WEwb` | func | `(i32) -> (i32)` |
| 145 | `WCKt.Wrfc` | func | `(i32 i32) -> ()` |
| 146 | `WCKt.da9q` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `WCKt.IAZB` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `WCKt.ZYh8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `WCKt.pa5r` | func | `(i32 i32) -> ()` |
| 150 | `WCKt.RRx7` | func | `(i32 i32) -> ()` |
| 151 | `WCKt.ZA7K` | func | `(i32 i32) -> ()` |
| 152 | `WCKt.ghki` | func | `(i32 i32) -> ()` |
| 153 | `WCKt.PwAj` | func | `(i32) -> (i32)` |
| 154 | `WCKt.T7lA` | func | `(i32) -> (i32)` |
| 155 | `WCKt.rNrf` | func | `(i32) -> (i32)` |
| 156 | `WCKt.RSON` | func | `(i32) -> (i32)` |
| 157 | `WCKt.RbhG` | func | `(i32) -> (i32)` |
| 158 | `WCKt.MXo4` | func | `(i32) -> (i32)` |
| 159 | `WCKt.rGWq` | func | `() -> (i32)` |
| 160 | `WCKt.H4dJ` | func | `() -> (i32)` |
| 161 | `WCKt.NKvR` | func | `() -> (i32)` |
| 162 | `WCKt.YAyZ` | func | `() -> (i32)` |
| 163 | `WCKt.S8vi` | func | `(i32 i32) -> (i32)` |
| 164 | `WCKt.WFVl` | func | `(i32) -> ()` |
| 165 | `WCKt.BlWA` | func | `(i32) -> (i32)` |
| 166 | `WCKt.JD0l` | func | `(i32) -> (i32)` |
| 167 | `WCKt.Bvuy` | func | `(i32 i32) -> ()` |
| 168 | `WCKt.fOeX` | func | `(i32) -> (i32)` |
| 169 | `WCKt.cmR5` | func | `(i32 i32) -> ()` |
| 170 | `WCKt.UXNj` | func | `(i32) -> (i32)` |
| 171 | `WCKt.alea` | func | `(i32) -> (i32)` |
| 172 | `WCKt.klUK` | func | `(i32) -> ()` |
| 173 | `WCKt.l1FX` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `WCKt.qIsB` | func | `(i32) -> (i32)` |
| 175 | `WCKt.ZjWm` | func | `(i32) -> (i32)` |
| 176 | `WCKt.KpS3` | func | `(i32 i32) -> (i32)` |
| 177 | `WCKt.yBaz` | func | `(i32) -> ()` |
| 178 | `WCKt.YTzy` | func | `() -> (i32)` |
| 179 | `WCKt.TRy1` | func | `(i32 i32) -> (i32)` |
| 180 | `WCKt.cUFC` | func | `(i32 i32) -> ()` |
| 181 | `WCKt.Rv7L` | func | `(i32 i32) -> ()` |
| 182 | `WCKt.aTmS` | func | `(i32) -> (i32)` |
| 183 | `WCKt.gFrW` | func | `(i32 i32) -> (i32)` |
| 184 | `WCKt.bhnj` | func | `(i32) -> ()` |
| 185 | `WCKt.Sg3v` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 186 | `WCKt.tTN6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `WCKt.RAru` | func | `(i32 i32) -> ()` |
| 188 | `WCKt.mgKD` | func | `(i32 i32) -> ()` |
| 189 | `WCKt.P8iO` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 190 | `WCKt.k0ji` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `WCKt.BHzj` | func | `(i32 f32) -> ()` |
| 192 | `WCKt.tF5A` | func | `(i32 f32) -> ()` |
| 193 | `WCKt.zxQ0` | func | `(i32 i32) -> ()` |
| 194 | `WCKt.BVrk` | func | `(i32 i32) -> ()` |
| 195 | `WCKt.Dt0F` | func | `(i32) -> (i32)` |
| 196 | `WCKt.MPjk` | func | `(i32) -> (i32)` |
| 197 | `WCKt.irAO` | func | `(i32) -> (i32)` |
| 198 | `WCKt.fuRz` | func | `(i32) -> (i32)` |
| 199 | `WCKt.BaA8` | func | `(i32 i32 i32) -> ()` |
| 200 | `WCKt.E8cD` | func | `(i32 i32 i32) -> ()` |
| 201 | `WCKt.z3n1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 202 | `WCKt.bKym` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `WCKt.pbVy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 204 | `WCKt.zc1j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `WCKt.Ow7m` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `WCKt.OqUd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `WCKt.X4O7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `WCKt.sAxe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `WCKt.E0eg` | func | `(i32) -> (i32)` |
| 210 | `WCKt.OM4T` | func | `(i32) -> (i32)` |
| 211 | `WCKt.nzmO` | func | `(i32 i32 i32 i32) -> ()` |
| 212 | `WCKt.u3xn` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `WCKt.oxhz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `WCKt.bov8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 215 | `WCKt.CRPC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `WCKt.MPt3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `WCKt.oII5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `WCKt.tB7s` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `WCKt.rMYy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `WCKt.FbuA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `WCKt.N79j` | func | `(i32 i32 i32) -> ()` |
| 222 | `WCKt.rP6S` | func | `(i32 i32 i32) -> ()` |
| 223 | `WCKt.rkhH` | func | `(i32 i32) -> ()` |
| 224 | `WCKt.gYWv` | func | `(i32 i32) -> ()` |
| 225 | `WCKt.gJKD` | func | `(i32 i32) -> ()` |
| 226 | `WCKt.gxXJ` | func | `(i32 i32) -> ()` |
| 227 | `WCKt.WLMF` | func | `(i32 i32) -> ()` |
| 228 | `WCKt.IDL6` | func | `(i32 i32) -> ()` |
| 229 | `WCKt.XOsv` | func | `(i32 f32 f32) -> ()` |
| 230 | `WCKt.DgU4` | func | `(i32 f32 f32) -> ()` |
| 231 | `WCKt.mG6a` | func | `(i32 i32) -> ()` |
| 232 | `WCKt.g6M3` | func | `(i32 i32) -> ()` |
| 233 | `WCKt.ktCQ` | func | `(i32 i32 i32 f32) -> ()` |
| 234 | `WCKt.Oleh` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `WCKt.bD05` | func | `(i32 i32 i32) -> ()` |
| 236 | `WCKt.Twb4` | func | `(i32) -> (i32)` |
| 237 | `WCKt.M8sC` | func | `(i32) -> (i32)` |
| 238 | `WCKt.gmFt` | func | `(i32 i32) -> ()` |
| 239 | `WCKt.AvlF` | func | `(i32 i32) -> ()` |
| 240 | `WCKt.CBS2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 241 | `WCKt.TjrV` | func | `(i32 i32 i32 i32) -> ()` |
| 242 | `WCKt.hyn3` | func | `(i32 i32 i32 i32) -> (i32)` |
| 243 | `WCKt.Zl5o` | func | `(i32 i32 i32) -> ()` |
| 244 | `WCKt.s1B4` | func | `(i32 i32 i32) -> ()` |
| 245 | `WCKt.tAsd` | func | `(i32 i32 i32) -> ()` |
| 246 | `WCKt.M5AV` | func | `(i32 i32 i32) -> ()` |
| 247 | `WCKt.LSnr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 248 | `WCKt.bI56` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `WCKt.FrBq` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 250 | `WCKt.B8uT` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `WCKt.aCS1` | func | `(i32) -> (i32)` |
| 252 | `WCKt.UEAM` | func | `(i32) -> (i32)` |
| 253 | `WCKt.rTxJ` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `WCKt.zgiL` | func | `(i32 i32) -> ()` |
| 255 | `WCKt.lUBQ` | func | `(i32 i32) -> ()` |
| 256 | `WCKt.wvWd` | func | `(i32 i32) -> (i32)` |
| 257 | `WCKt.LfT6` | func | `(i32 i32) -> (i32)` |
| 258 | `WCKt.JPdW` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `WCKt.Rm3j` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `WCKt.UGjV` | func | `(i32 i32) -> ()` |
| 261 | `WCKt.BSSh` | func | `(i32 i32) -> ()` |
| 262 | `WCKt.Mfcr` | func | `(i32) -> (i32)` |
| 263 | `WCKt.QrPj` | func | `(i32 i32 i32 i32) -> ()` |
| 264 | `WCKt.e5FX` | func | `(i32 i32 i32 f32) -> ()` |
| 265 | `WCKt.BVjr` | func | `(i32) -> ()` |
| 266 | `WCKt.WZ0z` | func | `(i32 i32) -> ()` |
| 267 | `WCKt.Y3lr` | func | `(i32 i32) -> ()` |
| 268 | `WCKt.C8kj` | func | `(i32 i32) -> ()` |
| 269 | `WCKt.rZlj` | func | `(i32 i32) -> ()` |
| 270 | `WCKt.Hb95` | func | `(i32 i32) -> ()` |
| 271 | `WCKt.VVSh` | func | `(i32 i32) -> ()` |
| 272 | `WCKt.FjIa` | func | `(i32 i32) -> ()` |
| 273 | `WCKt.fssl` | func | `(i32 i32) -> ()` |
| 274 | `WCKt.PzDu` | func | `(i32) -> (i32)` |
| 275 | `WCKt.NyKq` | func | `(i32) -> (i32)` |
| 276 | `WCKt.AOIs` | func | `(i32) -> (i32)` |
| 277 | `WCKt.gZOv` | func | `(i32) -> (i32)` |
| 278 | `WCKt.PBeq` | func | `(i32 i32 i32 i32) -> ()` |
| 279 | `WCKt.rAW7` | func | `(i32) -> ()` |
| 280 | `WCKt.gR2f` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `WCKt.xHQX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `WCKt.dcgk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `WCKt.XBQj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `WCKt.cpjA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `WCKt.hcvD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `WCKt.WtgD` | func | `(i32) -> (i32)` |
| 287 | `WCKt.r8bn` | func | `(i32) -> (i32)` |
| 288 | `WCKt.l4ji` | func | `(i32 i32) -> ()` |
| 289 | `WCKt.Xsj4` | func | `(i32) -> ()` |
| 290 | `WCKt.fnCt` | func | `(i32 i32) -> ()` |
| 291 | `WCKt.MUIe` | func | `(i32) -> (i32)` |
| 292 | `WCKt.hPNL` | func | `(i32 i32 i32 i32) -> ()` |
| 293 | `WCKt.rycF` | func | `(i32 i32) -> (i32)` |
| 294 | `WCKt.ewux` | func | `(i32 i32) -> (i32)` |
| 295 | `WCKt.UjRu` | func | `(i32 i32) -> (i32)` |
| 296 | `WCKt.sbx1` | func | `(f64) -> (i32)` |
| 297 | `WCKt.dfAO` | func | `(i32 i32) -> (i32)` |
| 298 | `WCKt.CZpN` | func | `(i32 i32) -> (i32)` |
| 299 | `WCKt.QmQy` | func | `(i32 i32) -> (i32)` |
| 300 | `WCKt.f2bI` | func | `(i32 i32) -> (i32)` |
| 301 | `WCKt.i8RA` | func | `(i32 i32) -> (i32)` |
| 302 | `WCKt.hzi0` | func | `(i32 i32) -> (i32)` |
| 303 | `WCKt.EMJh` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `znAM` | func | 3108 | `() -> ()` |
| `hyt4` | func | 1715 | `(i32 i32 i32 i32) -> (i32)` |
| `a8tL` | func | 2268 | `(i32 i32) -> (i32)` |
| `Y4dw` | func | 2093 | `(i32 i32) -> ()` |
| `qN9z` | func | 2598 | `(i32) -> (i32)` |
| `SZYL` | func | 1331 | `(i32 i32 i32) -> (i32)` |
| `KXp0` | func | 2632 | `(i32 i32) -> ()` |
| `wY5R` | func | 1412 | `(i32 i32 i32) -> (i32)` |
| `tLfQ` | func | 2383 | `(i32 i32) -> ()` |
| `gIp1` | func | 1287 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `J0NJ` | func | 1976 | `(i32 i32) -> (i32)` |
| `spjN` | func | 2616 | `(i32) -> (i32)` |
| `l6Ka` | func | 3283 | `(i32 i32 i32) -> ()` |
| `zOB5` | func | 3296 | `(i32) -> ()` |
| `Ioca` | func | 1838 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `AVpK` | func | 2631 | `(i32) -> (i32)` |
| `KceA` | func | 2700 | `() -> (i32)` |
| `BhfF` | func | 1168 | `(i32 i32) -> (i32)` |
| `fsgf` | func | 3169 | `(i32 i32) -> (i32 i32)` |
| `K5Km` | func | 1959 | `(i32 i32 f64 f64 f64) -> ()` |
| `WavZ` | func | 1311 | `(i32 i32) -> (i32)` |
| `DB1m` | func | 2617 | `(i32) -> (i32)` |
| `ypy4` | func | 2960 | `(i32) -> ()` |
| `W9px` | func | 3338 | `(i32) -> ()` |
| `yOA5` | func | 1676 | `(i32 i32) -> ()` |
| `birj` | func | 3333 | `() -> (f64)` |
| `p2ja` | func | 3165 | `(i32 i32) -> (i32 i32)` |
| `YOBz` | func | 2468 | `(i32 i32) -> (i32)` |
| `d8HY` | func | 1548 | `(i32 i32 i32 i32) -> ()` |
| `qr1O` | func | 2642 | `(i32 i32) -> (i32)` |
| `UbwG` | func | 2651 | `(i32) -> (i32)` |
| `npVY` | func | 2597 | `(i32 i32) -> ()` |
| `n5WK` | func | 1522 | `() -> (i32)` |
| `YOXR` | func | 1465 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rHU1` | func | 3171 | `(i32 i32) -> (i32 i32)` |
| `lBxL` | func | 3160 | `(i32 i32 i32) -> (i32 i32)` |
| `SunE` | func | 3170 | `(i32 i32) -> (i32 i32)` |
| `PTu4` | func | 2183 | `(i32 i32) -> (i32)` |
| `Q2Rw` | func | 1491 | `(i32 i32) -> (i32)` |
| `ecPx` | func | 789 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `o5zD` | func | 3168 | `(i32 i32) -> (i32 i32)` |
| `wlFX` | func | 2156 | `(i32 i32) -> ()` |
| `gChm` | global | 1 | `` |
| `MG6a` | func | 2138 | `(i32 f64 f64 f64) -> (i32)` |
| `U1V4` | func | 2737 | `() -> (i32)` |
| `ZsIG` | func | 1664 | `(i32 i32) -> (i32)` |
| `SC5w` | func | 936 | `(i32 i32) -> (i32)` |
| `vBcb` | func | 2643 | `(i32 i32) -> (i32)` |
| `tvO4` | func | 2257 | `(i32 f64) -> (i32)` |
| `s8a9` | func | 2121 | `(i32 f64) -> (i32)` |
| `dqsP` | func | 897 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xMP4` | func | 3167 | `(i32 i32) -> (i32 i32)` |
| `YkZM` | func | 652 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EUXo` | func | 1526 | `(i32) -> (i32)` |
| `QHVy` | func | 1917 | `() -> (i32)` |
| `jnhB` | func | 2054 | `(i32) -> (i32)` |
| `phmQ` | func | 1680 | `(i32 f64 f64 f64) -> (i32)` |
| `mAdw` | func | 2630 | `(i32) -> (i32)` |
| `XUJg` | func | 805 | `(i32 i32 i32) -> (i32)` |
| `DRzp` | func | 3195 | `() -> (i32 i32)` |
| `gZHG` | func | 2618 | `(i32) -> (i32)` |
| `NTA9` | func | 2652 | `(i32) -> (i32)` |
| `Jvbe` | func | 717 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ylM3` | func | 2816 | `(i32 i32) -> ()` |
| `E0WG` | func | 970 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZFmF` | func | 2546 | `(i32) -> (i32)` |
| `ijse` | func | 2736 | `(i32 i32) -> ()` |
| `rpEv` | func | 2620 | `(i32) -> (i32)` |
| `fcUM` | func | 2614 | `(i32) -> (i32)` |
| `nh1Z` | func | 3159 | `(i32 i32 i32) -> (i32 i32)` |
| `AVdG` | func | 1358 | `(i32) -> (i32)` |
| `M0UU` | func | 3180 | `(i32) -> (i32 i32)` |
| `y7Dq` | func | 752 | `(i32 i32) -> (i32)` |
| `h5X3` | func | 3183 | `(i32) -> (i32 i32)` |
| `J5nH` | func | 2442 | `(i32 i32 i32 i32) -> ()` |
| `XoAh` | func | 1570 | `(i32 i32 i32 i32) -> (i32)` |
| `X2DU` | func | 3197 | `() -> (i32 i32)` |
| `LLGI` | func | 1398 | `(i32 i32) -> (i32)` |
| `HKK7` | func | 454 | `(i32 f64 i32) -> (i32)` |
| `oZs4` | func | 1832 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KDtP` | func | 2918 | `(i32) -> (i32)` |
| `CMTf` | func | 3289 | `(i32) -> ()` |
| `hnQh` | func | 3166 | `(i32 i32) -> (i32 i32)` |
| `SKQ1` | func | 722 | `(i32 i32) -> (i32)` |
| `FjlL` | func | 785 | `(i32) -> (i32)` |
| `DLx2` | func | 1576 | `(i32 i32) -> (i32)` |
| `nVeG` | func | 3184 | `(i32) -> (i32 i32)` |
| `FQM8` | func | 2950 | `(i32) -> (i32)` |
| `SljF` | func | 1338 | `(i32 i32 i32) -> ()` |
| `dLwJ` | func | 2325 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XvvG` | func | 1966 | `(i32 i32) -> ()` |
| `tbGz` | func | 1602 | `(i32 f64) -> (f64)` |
| `kkii` | func | 1588 | `(i32 i32) -> (i32)` |
| `lszZ` | func | 1907 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `NEy7` | func | 3182 | `(i32) -> (i32 i32)` |
| `U8vt` | func | 2615 | `(i32) -> (i32)` |
| `sL8C` | func | 1938 | `(i32 i32 i32 i32) -> (i32)` |
| `osNk` | func | 2805 | `(i32 i32) -> ()` |
| `Z2iE` | func | 2516 | `(i32 i32 i32 i32) -> (i32)` |
| `lO1N` | func | 1634 | `(i32 i32 i32 i32) -> (i32)` |
| `DlVf` | func | 2487 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `rEaB` | func | 2567 | `(i32) -> (i32)` |
| `Roxn` | func | 782 | `(i32 i32 i32 i32) -> (i32)` |
| `Arad` | func | 2612 | `(i32) -> (i32)` |
| `HyPr` | func | 2466 | `(i32 i32) -> (i32)` |
| `tEdo` | func | 2465 | `(i32 i32) -> (i32)` |
| `JGbX` | func | 3337 | `(i32) -> (i32)` |
| `dbYo` | func | 706 | `(i32 i32) -> (i32)` |
| `uYPR` | func | 2055 | `(i32 i32 i32 i32) -> ()` |
| `FQJ9` | func | 2505 | `(i32 i32) -> (i32)` |
| `yoQT` | func | 2633 | `(i32) -> (i32)` |
| `tTBh` | func | 2650 | `(i32) -> (i32)` |
| `fucm` | func | 1466 | `(i32 f64 f64) -> (i32)` |
| `QUAG` | func | 1394 | `(i32) -> ()` |
| `LM4f` | func | 3363 | `() -> (i32)` |
| `c15d` | func | 1566 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ov9H` | func | 1614 | `(i32 i32 i32) -> (i32)` |
| `OiKf` | func | 2384 | `(i32 f64) -> (i32)` |
| `brEx` | func | 1599 | `(i32 i32) -> (i32)` |
| `bqKl` | func | 3256 | `() -> (i32)` |
| `GJD0` | func | 2699 | `(i32) -> ()` |
| `YytG` | func | 2619 | `(i32) -> (i32)` |
| `kh46` | func | 935 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `LFy3` | func | 1280 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `W8PQ` | func | 3196 | `() -> (i32 i32)` |
| `qSsU` | func | 2627 | `(i32 i32) -> ()` |
| `TSVQ` | func | 2414 | `(i32 i32) -> ()` |
| `L4Bg` | global | 2 | `` |
| `QpHn` | func | 1811 | `(i32) -> (i32)` |
| `SVuK` | func | 1281 | `(i32 i32 i32 i32) -> (i32)` |
| `GPlt` | func | 1992 | `(i32) -> ()` |
| `VSi5` | func | 3179 | `(i32) -> (i32 i32)` |
| `YeAE` | func | 1234 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZEkU` | func | 743 | `(f64) -> (f64)` |
| `hbzD` | func | 2982 | `(i32) -> (i32)` |
| `nk8E` | func | 1787 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `MnNi` | func | 602 | `(i32 i32 i32) -> (i32)` |
| `Zs3z` | func | 2641 | `(i32) -> (i32)` |
| `rPBt` | func | 2938 | `(i32) -> (i32)` |
| `q7Eo` | func | 1851 | `(i32 i32) -> (i32)` |
| `Zmjx` | func | 1169 | `(i32 i32) -> ()` |
| `e2hr` | func | 1748 | `(i32) -> ()` |
| `Tjgx` | func | 3227 | `(i32 i32 i32) -> ()` |
| `Nj5e` | func | 958 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `zBtt` | func | 1517 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `igQw` | func | 1922 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `OE50` | func | 2686 | `(i32 i32) -> ()` |
| `hlZP` | func | 2926 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `rHk2` | func | 2037 | `(i32) -> (i32)` |
| `nsws` | func | 2301 | `(i32 i32) -> (i32)` |
| `MGGb` | func | 2613 | `(i32) -> (i32)` |
| `qHXd` | func | 1372 | `(i32 i32) -> (i32)` |
| `IuUV` | func | 3140 | `(i32 i32) -> ()` |
| `jG3E` | func | 3290 | `() -> ()` |
| `ork2` | func | 3362 | `() -> (i32)` |
| `udU5` | func | 1471 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `f07I` | func | 3228 | `(i32 i32) -> ()` |
| `BRqB` | func | 2467 | `(i32 i32) -> (i32)` |
| `Qyrq` | func | 3127 | `(i32 i32) -> (i32)` |
| `wlqe` | func | 1984 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `egro` | func | 2628 | `(i32) -> ()` |
| `wmDR` | func | 3181 | `(i32) -> (i32 i32)` |
| `dfIJ` | func | 2611 | `(i32) -> (f64)` |
| `SBga` | func | 1600 | `(i32 i32) -> (i32)` |
| `OUFD` | func | 3219 | `(i32 i32 i32 i32) -> ()` |
| `J6op` | func | 1351 | `(i32) -> (i32)` |
| `ogfq` | func | 2716 | `(i32) -> ()` |
| `jd6T` | func | 3133 | `(i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 769 · max 769
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2734936, `i32` = i32.const 2735580

## Functions

- 3,070 bodies · 4,277,678 code bytes · avg 1.4 KB
- instruction scan: 3,070 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 159 |
| <= 64 bytes | 115 |
| <= 128 bytes | 259 |
| <= 256 bytes | 401 |
| <= 512 bytes | 717 |
| <= 1024 bytes | 610 |
| <= 2048 bytes | 448 |
| <= 4096 bytes | 191 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 194,748 | 88,452 | local.get×26050, i32.const×9849, i32.load×5607, local.set×4855, local.tee×4552 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 150 | 107,309 | 52,026 | local.get×14559, i32.const×6190, i32.add×3041, local.set×2946, i32.load×2858 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,466 | 21,356 | local.get×6228, i32.const×2821, local.set×1224, i32.add×1130, i32.load×1006 |
| 3 | `(i32 i32) -> ()` | 105 | 36,577 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,745 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1045 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,834 | 19,823 | local.get×5158, i32.const×2316, local.tee×1177, i32.add×1064, local.set×999 |
| 6 | `(i32 i32) -> ()` | 92 | 25,549 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> (i32)` | 77 | 18,924 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 26 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32) -> (i32)` | 151 | 24,592 | 11,335 | local.get×3331, i32.const×1188, local.set×634, i32.load×599, br_if×552 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 110 | 27,569 | 13,050 | local.get×3796, i32.const×1688, i32.load×857, local.set×787, i32.add×673 |
| 218 | `(i32 i32) -> ()` | 10 | 31,958 | 15,423 | local.get×5451, i32.load×1490, i32.const×1178, end×971, i32.add×877 |
| 235 | `(i32) -> ()` | 19 | 22,512 | 10,554 | local.get×2642, i32.load×1431, i32.const×1155, local.tee×969, end×828 |
| 765 | `(i32 i32 i32 i32) -> ()` | 73 | 31,251 | 14,677 | local.get×4321, i32.const×1833, i32.load×1038, i32.add×858, local.set×828 |
| 1672 | `(i32 i32) -> (i32)` | 180 | 53,454 | 19,331 | local.get×6422, i32.const×2532, i64.store×1860, i64.const×1049, i64.load×1026 |
| 2100 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2739 | `(i32 i32) -> ()` | 401 | 142,573 | 64,254 | local.get×18439, i32.const×8018, local.set×3832, i32.load×3146, end×2806 |
| 3019 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 3038 | `(i32 i32) -> ()` | 146 | 34,377 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
UV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZROUGHNESSREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLY
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 572,545 |
| `i32.const` | 239,738 |
| `local.tee` | 105,698 |
| `local.set` | 100,955 |
| `i32.load` | 99,767 |
| `i32.add` | 92,331 |
| `end` | 84,226 |
| `br_if` | 68,287 |
| `i32.store` | 49,260 |
| `block` | 39,305 |
| `i64.const` | 34,375 |
| `i64.store` | 33,902 |
| `if` | 32,412 |
| `call` | 31,328 |
| `i32.sub` | 26,077 |
| `i64.load` | 25,365 |
| `br` | 24,652 |
| `i32.eqz` | 20,766 |
| `select` | 18,010 |
| `i32.and` | 17,759 |
| `i32.shl` | 17,473 |
| `i32.ne` | 16,857 |
| `i32.load8_u` | 16,248 |
| `i32.eq` | 14,843 |
| `i32.store8` | 13,264 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,070/3,070 (degraded: 0)
