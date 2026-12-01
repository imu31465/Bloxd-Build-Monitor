# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `2goem.1258214c` · analyzed 2026-12-01T10:41:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.2f03d08e5994bf557976.wasm
> 5,082,112 bytes (4.8 MB) · sha256 `8b6c8a0edd029b0d…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `069c4e2cdfb129b7.11002` → `9223cccdb0e3ecaa.11002` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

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
| name-section module id | `9223cccdb0e3ecaa.11002` |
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
| 0 | `x8pS.lGTv` | memory | `[128..14648]` |
| 0 | `x8pS.nIlT` | func | `(i32) -> (f64)` |
| 1 | `x8pS.im66` | func | `() -> (i32)` |
| 2 | `x8pS.q3SD` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `x8pS.fKO8` | func | `(i32) -> ()` |
| 4 | `x8pS.ESAY` | func | `(i32 i32) -> (i32)` |
| 5 | `x8pS.INj6` | func | `(i32) -> (i32)` |
| 6 | `x8pS.Ipc6` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `x8pS.HjG1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `x8pS.hZxj` | func | `(i32) -> (i32)` |
| 9 | `x8pS.bH19` | func | `(i32 i32) -> ()` |
| 10 | `x8pS.uQsq` | func | `(i32 i32) -> ()` |
| 11 | `x8pS.g5gj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `x8pS.gakQ` | func | `(i32 i32) -> (i32)` |
| 13 | `x8pS.x09H` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `x8pS.warn` | func | `(i32) -> (i32)` |
| 15 | `x8pS.qXGF` | func | `(i32 i32) -> (i32)` |
| 16 | `x8pS.JGho` | func | `(i32 i32) -> (i32)` |
| 17 | `x8pS.TVuV` | func | `(i32 i32) -> ()` |
| 18 | `x8pS.eqbR` | func | `(i32) -> (i32)` |
| 19 | `x8pS.uAIU` | func | `(i32) -> (i32)` |
| 20 | `x8pS.HB6U` | func | `(i32) -> (i32)` |
| 21 | `x8pS.dKqR` | func | `(i32) -> ()` |
| 22 | `x8pS.drXx` | func | `(i32 i32) -> ()` |
| 23 | `x8pS.CAwP` | func | `(i32 i32) -> ()` |
| 24 | `x8pS.FD7T` | func | `(i32 i32) -> (i32)` |
| 25 | `x8pS.nPlM` | func | `(i32 i32) -> ()` |
| 26 | `x8pS.BiMI` | func | `(i32 i32) -> (i32)` |
| 27 | `x8pS.QX2u` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `x8pS.wM5h` | func | `(i32) -> (i32)` |
| 29 | `x8pS.WYSR` | func | `() -> (f64)` |
| 30 | `x8pS.T5GW` | func | `(i32 i32) -> ()` |
| 31 | `x8pS.pJae` | func | `(i32) -> (i32)` |
| 32 | `x8pS.naAQ` | func | `(i32) -> (i32)` |
| 33 | `x8pS.TZwN` | func | `(i32) -> ()` |
| 34 | `x8pS.hk1R` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `x8pS.EbGj` | func | `(i32) -> (i32)` |
| 36 | `x8pS.RUC4` | func | `(i32) -> (i32)` |
| 37 | `x8pS.znot` | func | `(i32) -> (i32)` |
| 38 | `x8pS.VZrI` | func | `(i32 i32) -> (i32)` |
| 39 | `x8pS.kviH` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `x8pS.ziLb` | func | `(i32) -> (i32)` |
| 41 | `x8pS.rzpZ` | func | `(i32 i32) -> ()` |
| 42 | `x8pS.gZja` | func | `(i32 i32) -> (i32)` |
| 43 | `x8pS.M1zJ` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `x8pS.Xyed` | func | `(i32) -> (i32)` |
| 45 | `x8pS.avS0` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `x8pS.uoVr` | func | `(i32) -> (i32)` |
| 47 | `x8pS.LFVi` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `x8pS.dfra` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 49 | `x8pS.h0c1` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 50 | `x8pS.VOmw` | func | `(i32 i32 i32) -> ()` |
| 51 | `x8pS.WnP8` | func | `(i32 i32 i32) -> ()` |
| 52 | `x8pS.uI8R` | func | `(i32 i32 i32) -> ()` |
| 53 | `x8pS.s7Zt` | func | `(i32 i32) -> ()` |
| 54 | `x8pS.SQzJ` | func | `(i32 i32) -> ()` |
| 55 | `x8pS.iGps` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `x8pS.LYim` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `x8pS.DIQO` | func | `(i32 f32 f32) -> ()` |
| 58 | `x8pS.geGr` | func | `(i32 f32 f32) -> ()` |
| 59 | `x8pS.dQJr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `x8pS.wGYv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `x8pS.kHfo` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `x8pS.gRTh` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `x8pS.ZLgY` | func | `(i32 i32 i32) -> ()` |
| 64 | `x8pS.DnrH` | func | `(i32 i32 i32) -> ()` |
| 65 | `x8pS.V1y9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `x8pS.FTFt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `x8pS.iOSF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `x8pS.fYvy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `x8pS.jMHF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `x8pS.wLxP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `x8pS.qRws` | func | `(i32) -> (i32)` |
| 72 | `x8pS.CrOR` | func | `(i32) -> ()` |
| 73 | `x8pS.RXPa` | func | `(i32) -> (i32)` |
| 74 | `x8pS.eVV6` | func | `(i32 i32) -> (i32)` |
| 75 | `x8pS.qSHk` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `x8pS.g4Wb` | func | `(i32 i32 i32) -> ()` |
| 77 | `x8pS.aSPT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `x8pS.YZA4` | func | `() -> (f64)` |
| 79 | `x8pS.NAvT` | func | `() -> (f64)` |
| 80 | `x8pS.xhU8` | func | `(i32 i32) -> ()` |
| 81 | `x8pS.RTbr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `x8pS.iAca` | func | `(i32 i32 i32) -> ()` |
| 83 | `x8pS.wbtW` | func | `(i32 i32 i32) -> ()` |
| 84 | `x8pS.QMnq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `x8pS.Bp56` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `x8pS.PdVi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `x8pS.QJem` | func | `(i32 i32) -> ()` |
| 88 | `x8pS.WbFB` | func | `(i32 i32) -> ()` |
| 89 | `x8pS.XeXh` | func | `(i32) -> (i32)` |
| 90 | `x8pS.n5TP` | func | `(i32 i32) -> ()` |
| 91 | `x8pS.YKcg` | func | `(i32 i32) -> ()` |
| 92 | `x8pS.Y5yR` | func | `(i32 i32 i32) -> ()` |
| 93 | `x8pS.RsyV` | func | `(i32 i32 i32) -> ()` |
| 94 | `x8pS.Yzcq` | func | `(i32) -> (i32)` |
| 95 | `x8pS.tQtF` | func | `(i32) -> (i32)` |
| 96 | `x8pS.jDJ8` | func | `(i32 i32) -> (i32)` |
| 97 | `x8pS.IiQS` | func | `(i32 i32) -> (i32)` |
| 98 | `x8pS.awWI` | func | `(i32 i32) -> ()` |
| 99 | `x8pS.wWjb` | func | `(i32 i32) -> ()` |
| 100 | `x8pS.k0TZ` | func | `(i32 i32 i32) -> ()` |
| 101 | `x8pS.qcwQ` | func | `(i32 i32 i32) -> ()` |
| 102 | `x8pS.Vbv7` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `x8pS.k2lp` | func | `(i32 i32 i32 i32) -> ()` |
| 104 | `x8pS.KQtX` | func | `(i32 i32 f32) -> ()` |
| 105 | `x8pS.UoUu` | func | `(i32 i32 f32) -> ()` |
| 106 | `x8pS.XApn` | func | `(i32 i32 i32) -> ()` |
| 107 | `x8pS.EhZG` | func | `(i32 i32 i32) -> ()` |
| 108 | `x8pS.guOP` | func | `(i32 i32 i32) -> ()` |
| 109 | `x8pS.JJPi` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `x8pS.cWOe` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `x8pS.F0tX` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `x8pS.cQLh` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 113 | `x8pS.suMc` | func | `(i32 i32) -> ()` |
| 114 | `x8pS.wmlT` | func | `(i32 i32) -> ()` |
| 115 | `x8pS.Y2na` | func | `(i32 i32) -> ()` |
| 116 | `x8pS.tUjd` | func | `(i32 i32) -> ()` |
| 117 | `x8pS.df3p` | func | `(i32) -> (i32)` |
| 118 | `x8pS.IB7g` | func | `(i32) -> (i32)` |
| 119 | `x8pS.UHbX` | func | `(i32) -> (i32)` |
| 120 | `x8pS.s5IU` | func | `(i32) -> (i32)` |
| 121 | `x8pS.aWnv` | func | `(i32 i32) -> ()` |
| 122 | `x8pS.zv9I` | func | `(i32 i32) -> ()` |
| 123 | `x8pS.dQ8X` | func | `(i32 i32) -> ()` |
| 124 | `x8pS.SVOS` | func | `(i32 i32) -> ()` |
| 125 | `x8pS.gEwJ` | func | `(i32 i32) -> ()` |
| 126 | `x8pS.vcpa` | func | `(i32 i32) -> ()` |
| 127 | `x8pS.zOek` | func | `(i32 i32) -> (i32)` |
| 128 | `x8pS.y9y8` | func | `(i32 i32) -> (i32)` |
| 129 | `x8pS.CLLW` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `x8pS.VpeQ` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `x8pS.merb` | func | `(i32 i32) -> ()` |
| 132 | `x8pS.OLQ1` | func | `(i32 i32) -> ()` |
| 133 | `x8pS.aNyH` | func | `(i32) -> (i32)` |
| 134 | `x8pS.OpA2` | func | `(i32) -> (i32)` |
| 135 | `x8pS.mgf2` | func | `(i32) -> (i32)` |
| 136 | `x8pS.fNxl` | func | `(i32 i32) -> ()` |
| 137 | `x8pS.Rae2` | func | `(i32 i32) -> ()` |
| 138 | `x8pS.eWV0` | func | `(i32 i32 i32) -> ()` |
| 139 | `x8pS.nMVF` | func | `(i32 i32 i32) -> ()` |
| 140 | `x8pS.pKs5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `x8pS.TIZv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `x8pS.RdNp` | func | `(i32 i32 i32) -> ()` |
| 143 | `x8pS.AE3H` | func | `(i32 i32 i32) -> ()` |
| 144 | `x8pS.MFRc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `x8pS.h080` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `x8pS.y7Xo` | func | `(i32 i32 i32) -> ()` |
| 147 | `x8pS.dxEa` | func | `(i32 i32 i32) -> ()` |
| 148 | `x8pS.AK1U` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `x8pS.sP1n` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `x8pS.yyEt` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `x8pS.MTxh` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `x8pS.QOQO` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `x8pS.nTl5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 154 | `x8pS.uckU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `x8pS.apvu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `x8pS.LlO8` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `x8pS.brmw` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `x8pS.XdBq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `x8pS.a8tn` | func | `(i32) -> (i32)` |
| 160 | `x8pS.LD6S` | func | `(i32) -> (i32)` |
| 161 | `x8pS.hZQ5` | func | `(i32) -> (i32)` |
| 162 | `x8pS.obsZ` | func | `(i32) -> (i32)` |
| 163 | `x8pS.Qscq` | func | `() -> (i32)` |
| 164 | `x8pS.P1m5` | func | `() -> (i32)` |
| 165 | `x8pS.lSFb` | func | `() -> (i32)` |
| 166 | `x8pS.lLIA` | func | `() -> (i32)` |
| 167 | `x8pS.grSD` | func | `(i32 i32) -> (i32)` |
| 168 | `x8pS.WRMf` | func | `(i32) -> ()` |
| 169 | `x8pS.EiXm` | func | `(i32) -> (i32)` |
| 170 | `x8pS.ioOJ` | func | `(i32) -> (i32)` |
| 171 | `x8pS.jSjl` | func | `(i32 i32) -> ()` |
| 172 | `x8pS.cXmX` | func | `(i32) -> (i32)` |
| 173 | `x8pS.xGth` | func | `(i32 i32) -> ()` |
| 174 | `x8pS.brRW` | func | `(i32) -> (i32)` |
| 175 | `x8pS.Uzdj` | func | `(i32) -> (i32)` |
| 176 | `x8pS.AK51` | func | `(i32) -> ()` |
| 177 | `x8pS.kmXc` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `x8pS.dHSd` | func | `(i32) -> (i32)` |
| 179 | `x8pS.wKR0` | func | `(i32) -> (i32)` |
| 180 | `x8pS.ODLs` | func | `(i32 i32) -> (i32)` |
| 181 | `x8pS.ydhB` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `x8pS.zdbf` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `x8pS.EsU3` | func | `(i32) -> (i32)` |
| 184 | `x8pS.brmk` | func | `(i32) -> (i32)` |
| 185 | `x8pS.a05E` | func | `(i32) -> (i32)` |
| 186 | `x8pS.R3Fw` | func | `(i32 i32 i32 i32) -> ()` |
| 187 | `x8pS.Q3Cz` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `x8pS.f7co` | func | `(i32 i32) -> ()` |
| 189 | `x8pS.RNtW` | func | `(i32 i32 i32) -> ()` |
| 190 | `x8pS.TYYO` | func | `(i32 i32) -> ()` |
| 191 | `x8pS.wQRy` | func | `(i32 i32 i32) -> ()` |
| 192 | `x8pS.IpbA` | func | `(i32 i32) -> ()` |
| 193 | `x8pS.TVhR` | func | `(i32 i32) -> ()` |
| 194 | `x8pS.TP3D` | func | `(i32) -> (i32)` |
| 195 | `x8pS.Sw1J` | func | `(i32 i32) -> (i32)` |
| 196 | `x8pS.uEvs` | func | `(i32) -> ()` |
| 197 | `x8pS.R2EK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `x8pS.jUYp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `x8pS.m3wk` | func | `(i32 i32) -> ()` |
| 200 | `x8pS.WjMM` | func | `(i32 i32) -> ()` |
| 201 | `x8pS.qnab` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `x8pS.f70C` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `x8pS.dvt4` | func | `(i32 f32) -> ()` |
| 204 | `x8pS.ttAE` | func | `(i32 f32) -> ()` |
| 205 | `x8pS.QR22` | func | `(i32 i32) -> ()` |
| 206 | `x8pS.DeSv` | func | `(i32 i32) -> ()` |
| 207 | `x8pS.ePxw` | func | `(i32) -> (i32)` |
| 208 | `x8pS.gwxs` | func | `(i32) -> (i32)` |
| 209 | `x8pS.FOg8` | func | `(i32) -> (i32)` |
| 210 | `x8pS.VkKU` | func | `(i32) -> (i32)` |
| 211 | `x8pS.UDqY` | func | `(i32 i32 i32) -> ()` |
| 212 | `x8pS.zQJP` | func | `(i32 i32 i32) -> ()` |
| 213 | `x8pS.P6CC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `x8pS.FPkG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `x8pS.dvpW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `x8pS.EVkW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `x8pS.QDqx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `x8pS.qH7U` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `x8pS.EmTn` | func | `(i32 i32) -> ()` |
| 220 | `x8pS.rNKx` | func | `(i32 i32) -> ()` |
| 221 | `x8pS.nTdX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `x8pS.goge` | func | `(i32 i32 i32 f32) -> ()` |
| 223 | `x8pS.gurG` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `x8pS.toYg` | func | `(i32 i32) -> ()` |
| 225 | `x8pS.mxz1` | func | `(i32 i32) -> ()` |
| 226 | `x8pS.Gjyg` | func | `(i32 i32 i32) -> (i32)` |
| 227 | `x8pS.hHm8` | func | `(i32) -> (i32)` |
| 228 | `x8pS.BFQH` | func | `(i32) -> (i32)` |
| 229 | `x8pS.GleX` | func | `(i32 i32) -> ()` |
| 230 | `x8pS.SE24` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `x8pS.l2Eh` | func | `(i32 i32) -> ()` |
| 232 | `x8pS.HEyW` | func | `(i32 i32) -> ()` |
| 233 | `x8pS.zjL0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 234 | `x8pS.AzA9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `x8pS.PbQP` | func | `(i32 i32 i32) -> ()` |
| 236 | `x8pS.K2dI` | func | `(i32 i32 i32) -> ()` |
| 237 | `x8pS.ryIR` | func | `(i32 i32) -> ()` |
| 238 | `x8pS.IU3s` | func | `(i32 i32) -> ()` |
| 239 | `x8pS.Rw75` | func | `(i32 i32) -> ()` |
| 240 | `x8pS.CcVU` | func | `(i32 i32) -> ()` |
| 241 | `x8pS.hT13` | func | `(i32 i32) -> ()` |
| 242 | `x8pS.s2Et` | func | `(i32 i32) -> ()` |
| 243 | `x8pS.hSRC` | func | `(i32 f32 f32) -> ()` |
| 244 | `x8pS.DCP6` | func | `(i32 f32 f32) -> ()` |
| 245 | `x8pS.HhQ4` | func | `(i32 i32 i32 i32) -> ()` |
| 246 | `x8pS.nBNe` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `x8pS.e4JL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 248 | `x8pS.flWe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `x8pS.o1fW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `x8pS.g0nf` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `x8pS.IqQm` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `x8pS.ZNRZ` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `x8pS.z6sR` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `x8pS.qVbR` | func | `(i32) -> ()` |
| 255 | `x8pS.rABX` | func | `(i32 i32) -> ()` |
| 256 | `x8pS.np6b` | func | `(i32 i32) -> ()` |
| 257 | `x8pS.X9L6` | func | `(i32 i32) -> ()` |
| 258 | `x8pS.s5lk` | func | `(i32 i32) -> ()` |
| 259 | `x8pS.wCyi` | func | `(i32 i32) -> ()` |
| 260 | `x8pS.iBxj` | func | `(i32 i32) -> ()` |
| 261 | `x8pS.gDQc` | func | `(i32 i32) -> ()` |
| 262 | `x8pS.ejKt` | func | `(i32 i32) -> ()` |
| 263 | `x8pS.DFM6` | func | `(i32) -> (i32)` |
| 264 | `x8pS.wLL8` | func | `(i32) -> (i32)` |
| 265 | `x8pS.OKyH` | func | `(i32) -> (i32)` |
| 266 | `x8pS.oLHl` | func | `(i32) -> (i32)` |
| 267 | `x8pS.SlXD` | func | `(i32) -> ()` |
| 268 | `x8pS.FoYx` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `x8pS.J2ln` | func | `(i32) -> ()` |
| 270 | `x8pS.GvxZ` | func | `(i32) -> (i32)` |
| 271 | `x8pS.Ga1P` | func | `(i32) -> (i32)` |
| 272 | `x8pS.o87g` | func | `(i32 i32) -> ()` |
| 273 | `x8pS.yukW` | func | `(i32) -> ()` |
| 274 | `x8pS.Try5` | func | `(i32 i32) -> ()` |
| 275 | `x8pS.VofF` | func | `(i32) -> (i32)` |
| 276 | `x8pS.FSRv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 277 | `x8pS.SIgf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `x8pS.FoE4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `x8pS.ntxJ` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `x8pS.AcT5` | func | `(i32 i32) -> (i32)` |
| 281 | `x8pS.EV29` | func | `(i32 i32) -> (i32)` |
| 282 | `x8pS.kbhJ` | func | `(i32 i32) -> (i32)` |
| 283 | `x8pS.mAks` | func | `(f64) -> (i32)` |
| 284 | `x8pS.Cu7L` | func | `(i32 i32) -> (i32)` |
| 285 | `x8pS.lbDL` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `R6WP` | func | 2634 | `() -> (i32)` |
| `sDDH` | func | 2651 | `(i32) -> ()` |
| `SXzx` | func | 1871 | `() -> (i32)` |
| `j8yw` | func | 2460 | `(i32 i32 i32 i32) -> (i32)` |
| `zfS4` | func | 2448 | `(i32 i32) -> (i32)` |
| `Daoe` | func | 2490 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `R4YO` | func | 2043 | `(i32 i32) -> ()` |
| `E5wF` | func | 1144 | `(i32 i32) -> ()` |
| `N24t` | func | 3135 | `(i32 i32 i32 i32) -> ()` |
| `fDn4` | func | 2558 | `(i32) -> (i32)` |
| `PJcZ` | func | 696 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SoUt` | func | 3114 | `() -> (i32 i32)` |
| `ase6` | func | 2005 | `(i32) -> (i32)` |
| `LoQS` | func | 2557 | `(i32) -> (i32)` |
| `wvEK` | func | 3100 | `(i32) -> (i32 i32)` |
| `VtuW` | func | 1284 | `(i32 i32) -> (i32)` |
| `tBy4` | func | 3115 | `() -> (i32 i32)` |
| `XHgf` | func | 1433 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pNjr` | func | 2537 | `(i32) -> (i32)` |
| `jF9m` | func | 3144 | `(i32 i32) -> ()` |
| `m3EE` | func | 2487 | `(i32) -> (i32)` |
| `t56O` | func | 3083 | `(i32 i32 i32) -> (i32 i32)` |
| `Dgvk` | func | 2670 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `eaD4` | func | 1308 | `(i32 i32 i32) -> ()` |
| `wJX2` | func | 2550 | `(i32) -> (f64)` |
| `r8J8` | func | 1750 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `SzGt` | func | 2568 | `(i32) -> (i32)` |
| `MVwH` | func | 2209 | `(i32 f64) -> (i32)` |
| `djK0` | func | 3054 | `(i32 i32) -> (i32)` |
| `z3DL` | func | 1772 | `(i32) -> (i32)` |
| `z9oR` | func | 434 | `(i32 f64 i32) -> (i32)` |
| `glhM` | func | 1876 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `T9tD` | func | 3094 | `(i32 i32) -> (i32 i32)` |
| `c6FT` | func | 700 | `(i32 i32) -> (i32)` |
| `Aw90` | func | 2859 | `(i32) -> (i32)` |
| `Ehbv` | func | 2579 | `(i32) -> (i32)` |
| `rwEv` | func | 912 | `(i32 i32) -> (i32)` |
| `dYNB` | func | 3060 | `(i32 i32 i32 i32) -> (i32)` |
| `iqIE` | func | 1567 | `(i32 f64) -> (f64)` |
| `X0RI` | func | 2569 | `(i32) -> (i32)` |
| `g3E9` | func | 631 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `j9g0` | func | 2418 | `(i32 i32) -> (i32)` |
| `YeLS` | func | 1632 | `(i32 i32) -> (i32)` |
| `MR91` | func | 1260 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `vYlW` | func | 3090 | `(i32 i32) -> (i32 i32)` |
| `wuue` | func | 1598 | `(i32 i32 i32 i32) -> (i32)` |
| `hryf` | func | 2006 | `(i32 i32 i32 i32) -> ()` |
| `pa5h` | func | 1341 | `(i32 i32) -> (i32)` |
| `RNQk` | func | 1712 | `(i32) -> ()` |
| `x4Aa` | func | 2570 | `(i32 i32) -> ()` |
| `a6m7` | func | 2536 | `(i32 i32) -> ()` |
| `xlwp` | func | 1511 | `(i32 i32 i32 i32) -> ()` |
| `Hxgw` | func | 2252 | `(i32 i32) -> (i32)` |
| `mwBZ` | func | 1303 | `(i32 i32 i32) -> (i32)` |
| `tFSD` | func | 3255 | `(i32) -> ()` |
| `wPXb` | func | 1931 | `(i32 i32) -> (i32)` |
| `SFlk` | func | 2365 | `(i32 i32) -> ()` |
| `LGhg` | func | 2621 | `(i32 i32) -> ()` |
| `HsPB` | func | 2335 | `(i32 f64) -> (i32)` |
| `FFdB` | global | 2 | `` |
| `KB6T` | func | 1989 | `(i32) -> (i32)` |
| `Megs` | func | 1530 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cKL3` | func | 3113 | `() -> (i32 i32)` |
| `OBWg` | func | 2559 | `(i32) -> (i32)` |
| `lKzX` | func | 3254 | `(i32) -> (i32)` |
| `cTej` | func | 2416 | `(i32 i32) -> (i32)` |
| `HBH2` | func | 2553 | `(i32) -> (i32)` |
| `Hlz5` | func | 1488 | `() -> (i32)` |
| `w9kR` | func | 1253 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `DfnL` | func | 2108 | `(i32 i32) -> ()` |
| `d3L4` | func | 2507 | `(i32) -> (i32)` |
| `R81r` | func | 3172 | `() -> (i32)` |
| `Vp9Y` | func | 2580 | `(i32 i32) -> (i32)` |
| `TwWi` | func | 3092 | `(i32 i32) -> (i32 i32)` |
| `DyfX` | func | 2090 | `(i32 f64 f64 f64) -> (i32)` |
| `aTvD` | func | 1434 | `(i32 f64 f64) -> (i32)` |
| `JTwP` | func | 2566 | `(i32) -> ()` |
| `IhQr` | func | 2219 | `(i32 i32) -> (i32)` |
| `NhpV` | func | 2851 | `(i32) -> (i32)` |
| `XfNv` | func | 1384 | `(i32 i32 i32) -> (i32)` |
| `a8Yq` | func | 2415 | `(i32 i32) -> (i32)` |
| `IWiy` | func | 911 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `opaV` | func | 1206 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CfvL` | func | 1321 | `(i32) -> (i32)` |
| `Uif7` | func | 1534 | `(i32 i32 i32 i32) -> (i32)` |
| `uHTb` | func | 2872 | `(i32) -> (i32)` |
| `enud` | func | 1143 | `(i32 i32) -> (i32)` |
| `uhqu` | func | 2551 | `(i32) -> (i32)` |
| `tnx7` | func | 944 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `t2Jb` | func | 685 | `(i32 i32) -> (i32)` |
| `ugkv` | func | 1368 | `(i32 i32) -> (i32)` |
| `ltdu` | func | 3103 | `(i32) -> (i32 i32)` |
| `kVoV` | func | 1682 | `(i32 i32 i32 i32) -> (i32)` |
| `dLUq` | func | 2394 | `(i32 i32 i32 i32) -> ()` |
| `L5Jx` | func | 3206 | `() -> ()` |
| `osBU` | func | 3212 | `(i32) -> ()` |
| `iQsy` | func | 2571 | `(i32) -> (i32)` |
| `rSb0` | func | 2417 | `(i32 i32) -> (i32)` |
| `ZMLY` | func | 932 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `gd1l` | func | 765 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `tmDa` | func | 1643 | `(i32 i32) -> ()` |
| `w4pd` | func | 2276 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ilJ7` | func | 2669 | `(i32 i32) -> ()` |
| `ZYfL` | func | 1809 | `(i32 i32) -> (i32)` |
| `HyD5` | func | 719 | `(f64) -> (f64)` |
| `k6Su` | func | 1254 | `(i32 i32 i32 i32) -> (i32)` |
| `RpUd` | func | 2633 | `(i32) -> ()` |
| `WDZR` | func | 1862 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `THxd` | func | 782 | `(i32 i32 i32) -> (i32)` |
| `TS0j` | func | 3098 | `(i32) -> (i32 i32)` |
| `Z71L` | func | 3101 | `(i32) -> (i32 i32)` |
| `SbzD` | func | 1796 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mchG` | func | 1892 | `(i32 i32 i32 i32) -> (i32)` |
| `ZRce` | func | 2073 | `(i32 f64) -> (i32)` |
| `lVfM` | func | 1578 | `(i32 i32 i32) -> (i32)` |
| `kLGE` | func | 3088 | `(i32 i32) -> (i32 i32)` |
| `Xca8` | func | 2552 | `(i32) -> (i32)` |
| `fml2` | func | 3084 | `(i32 i32 i32) -> (i32 i32)` |
| `JXzl` | func | 1483 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Ctn1` | func | 3099 | `(i32) -> (i32 i32)` |
| `Qr67` | func | 2892 | `(i32) -> ()` |
| `h91T` | func | 2565 | `(i32 i32) -> ()` |
| `QiIj` | func | 2914 | `(i32) -> (i32)` |
| `Kh04` | func | 1946 | `(i32) -> ()` |
| `ZYZv` | func | 1439 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Oa5C` | func | 3066 | `(i32 i32) -> ()` |
| `tGns` | func | 2134 | `(i32 i32) -> (i32)` |
| `yhDx` | func | 2334 | `(i32 i32) -> ()` |
| `rbaa` | func | 3278 | `() -> (i32)` |
| `d5E8` | func | 2882 | `(i32) -> (i32)` |
| `Pmwo` | func | 875 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `WXWA` | func | 579 | `(i32 i32 i32) -> (i32)` |
| `vVWe` | func | 2588 | `(i32) -> (i32)` |
| `HxMA` | func | 762 | `(i32) -> (i32)` |
| `Ts4O` | func | 3093 | `(i32 i32) -> (i32 i32)` |
| `wBtD` | func | 1365 | `(i32) -> ()` |
| `Zbc5` | func | 1552 | `(i32 i32) -> (i32)` |
| `dqSi` | func | 1938 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Ll1s` | func | 1328 | `(i32) -> (i32)` |
| `SMDG` | func | 3143 | `(i32 i32 i32) -> ()` |
| `VCgw` | func | 1564 | `(i32 i32) -> (i32)` |
| `IgxQ` | func | 3035 | `() -> ()` |
| `FXo8` | func | 3205 | `(i32) -> ()` |
| `m6gj` | func | 2737 | `(i32 i32) -> ()` |
| `yeOJ` | func | 1540 | `(i32 i32) -> (i32)` |
| `LfBS` | func | 758 | `(i32 i32 i32 i32) -> (i32)` |
| `dmzS` | func | 1914 | `(i32 i32 f64 f64 f64) -> ()` |
| `d3qn` | func | 2589 | `(i32) -> (i32)` |
| `fg8W` | func | 3091 | `(i32 i32) -> (i32 i32)` |
| `k3Nx` | func | 3102 | `(i32) -> (i32 i32)` |
| `z7Gr` | global | 1 | `` |
| `abOM` | func | 2581 | `(i32 i32) -> (i32)` |
| `AkyP` | func | 3250 | `() -> (f64)` |
| `SoFy` | func | 1647 | `(i32 f64 f64 f64) -> (i32)` |
| `fuAt` | func | 1563 | `(i32 i32) -> (i32)` |
| `GVGB` | func | 2556 | `(i32) -> (i32)` |
| `JTuL` | func | 1492 | `(i32) -> (i32)` |
| `PuSY` | func | 3199 | `(i32 i32 i32) -> ()` |
| `DRQl` | func | 2590 | `(i32) -> (i32)` |
| `AH3Q` | func | 3277 | `() -> (i32)` |
| `pVKs` | func | 1790 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FDP6` | func | 1459 | `(i32 i32) -> (i32)` |
| `APs7` | func | 3089 | `(i32 i32) -> (i32 i32)` |
| `HONP` | func | 1921 | `(i32 i32) -> ()` |
| `eYhW` | func | 728 | `(i32 i32) -> (i32)` |
| `fOSG` | func | 2554 | `(i32) -> (i32)` |
| `bHgS` | func | 2555 | `(i32) -> (i32)` |
| `TBqe` | func | 2749 | `(i32 i32) -> ()` |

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
