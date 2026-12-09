# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `pj3onf.6e808522` · analyzed 2026-12-09T10:25:53+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.281373954c3b654337c4.wasm
> 6,214,802 bytes (5.9 MB) · sha256 `2978b33478747c61…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,213,972 → 6,214,802 bytes (+830)
- defined functions 3,134 → 3,135
- code bytes 4,365,769 → 4,365,876
- data bytes 1,787,348 → 1,788,068
- name-section module id `69da214e600528a7.11474` → `247a0a1b7c443e52.11475`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,135 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,365,876 (4.2 MB) |
| Total local variables | 33,482 |
| Instructions (scanable bodies) | 2,043,227 |
| Data segments / bytes | 5,402 / 1,788,068 |
| Element segments / entries | 1 / 775 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `247a0a1b7c443e52.11475` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,632 | 190 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,199 | 3135 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,557 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,371,639 | 3135 |
| 11 | data | 1,831,652 | 5402 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `jnSn.MEK1` | memory | `[128..14648]` |
| 0 | `jnSn.zcG1` | func | `(i32) -> (f64)` |
| 1 | `jnSn.ZWMr` | func | `(i32) -> (i32)` |
| 2 | `jnSn.JxEG` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `jnSn.evTF` | func | `(i32) -> (i32)` |
| 4 | `jnSn.jblz` | func | `(i32) -> ()` |
| 5 | `jnSn.uz6m` | func | `(i32 i32) -> ()` |
| 6 | `jnSn.FISW` | func | `(i32 i32) -> ()` |
| 7 | `jnSn.Ksdm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `jnSn.DvGt` | func | `(i32 i32) -> (i32)` |
| 9 | `jnSn.ednP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `jnSn.CDCW` | func | `(i32 i32) -> (i32)` |
| 11 | `jnSn.xBck` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `jnSn.BDyC` | func | `(i32) -> (i32)` |
| 13 | `jnSn.H7xA` | func | `(i32 i32) -> (i32)` |
| 14 | `jnSn.Tr8u` | func | `(i32 i32) -> (i32)` |
| 15 | `jnSn.RA4U` | func | `(i32 i32) -> ()` |
| 16 | `jnSn.ZVcE` | func | `(i32) -> (i32)` |
| 17 | `jnSn.A4dA` | func | `(i32) -> (i32)` |
| 18 | `jnSn.aAP9` | func | `(i32) -> (i32)` |
| 19 | `jnSn.Oo1h` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `jnSn.fQ2B` | func | `(i32) -> ()` |
| 21 | `jnSn.OZFs` | func | `(i32 i32) -> ()` |
| 22 | `jnSn.VFR2` | func | `(i32 i32) -> ()` |
| 23 | `jnSn.oWa3` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 24 | `jnSn.YRAh` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 25 | `jnSn.YtBu` | func | `(i32 i32) -> (i32)` |
| 26 | `jnSn.hLMC` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `jnSn.Ayth` | func | `(i32) -> (i32)` |
| 28 | `jnSn.a08l` | func | `(i32 i32) -> ()` |
| 29 | `jnSn.jBDP` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `jnSn.b1e9` | func | `(i32) -> (i32)` |
| 31 | `jnSn.jauT` | func | `(i32) -> (i32)` |
| 32 | `jnSn.cNZJ` | func | `(i32) -> (i32)` |
| 33 | `jnSn.qMO7` | func | `(i32 i32) -> (i32)` |
| 34 | `jnSn.EHBM` | func | `(i32 i32 i32 i32) -> ()` |
| 35 | `jnSn.WIK9` | func | `(i32) -> (i32)` |
| 36 | `jnSn.Tkev` | func | `(i32 i32) -> ()` |
| 37 | `jnSn.dlfg` | func | `(i32 i32) -> (i32)` |
| 38 | `jnSn.CrE2` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `jnSn.S6aJ` | func | `(i32) -> (i32)` |
| 40 | `jnSn.WBUx` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `jnSn.yoJB` | func | `(i32) -> (i32)` |
| 42 | `jnSn.kYC8` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `jnSn.OBiv` | func | `() -> (f64)` |
| 44 | `jnSn.KBMC` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `jnSn.lzeR` | func | `() -> (i32)` |
| 46 | `jnSn.TXdr` | func | `(i32) -> ()` |
| 47 | `jnSn.pTw6` | func | `(i32 i32 i32) -> ()` |
| 48 | `jnSn.XRYj` | func | `(i32 i32 i32) -> ()` |
| 49 | `jnSn.otT7` | func | `(i32 i32 i32) -> ()` |
| 50 | `jnSn.Wz96` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `jnSn.PF8l` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `jnSn.Xsxz` | func | `(i32 i32) -> ()` |
| 53 | `jnSn.unWO` | func | `(i32 i32) -> ()` |
| 54 | `jnSn.gBpk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `jnSn.kVSd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `jnSn.l3lN` | func | `(i32 f32 f32) -> ()` |
| 57 | `jnSn.Eo3K` | func | `(i32 f32 f32) -> ()` |
| 58 | `jnSn.ajRn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `jnSn.qC88` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `jnSn.VTTP` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `jnSn.FN2h` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `jnSn.AbPY` | func | `(i32 i32 i32) -> ()` |
| 63 | `jnSn.JiRO` | func | `(i32 i32 i32) -> ()` |
| 64 | `jnSn.RQW7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `jnSn.pill` | func | `(i32 i32 i32) -> ()` |
| 66 | `jnSn.FjuG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `jnSn.N3S2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `jnSn.qStY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `jnSn.RXxq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `jnSn.P2qx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `jnSn.uYh9` | func | `(i32) -> (i32)` |
| 72 | `jnSn.sMSY` | func | `(i32) -> ()` |
| 73 | `jnSn.Ew9f` | func | `(i32) -> ()` |
| 74 | `jnSn.FyHs` | func | `(i32) -> ()` |
| 75 | `jnSn.MbGH` | func | `(i32) -> (i32)` |
| 76 | `jnSn.NMbJ` | func | `(i32 i32) -> (i32)` |
| 77 | `jnSn.qCAz` | func | `(i32 i32 i32) -> (i32)` |
| 78 | `jnSn.pxly` | func | `(i32 i32 i32) -> ()` |
| 79 | `jnSn.d10n` | func | `(i32 i32 i32 i32) -> (i32)` |
| 80 | `jnSn.medL` | func | `() -> (f64)` |
| 81 | `jnSn.R6KN` | func | `() -> (f64)` |
| 82 | `jnSn.Wvy7` | func | `(i32 i32) -> ()` |
| 83 | `jnSn.cPq8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 84 | `jnSn.mJLe` | func | `(i32 i32 i32) -> (i32)` |
| 85 | `jnSn.OsXr` | func | `(i32 i32 i32) -> ()` |
| 86 | `jnSn.tn1m` | func | `(i32 i32 i32) -> ()` |
| 87 | `jnSn.f4qC` | func | `(i32 i32) -> ()` |
| 88 | `jnSn.rAod` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `jnSn.ZQIx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `jnSn.hKYD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `jnSn.EMGQ` | func | `(i32 i32) -> ()` |
| 92 | `jnSn.L8zt` | func | `(i32 i32) -> ()` |
| 93 | `jnSn.lYFJ` | func | `(i32) -> (i32)` |
| 94 | `jnSn.rfYM` | func | `(i32 i32 i32) -> ()` |
| 95 | `jnSn.EuDr` | func | `(i32 i32 i32) -> ()` |
| 96 | `jnSn.rA1h` | func | `(i32) -> (i32)` |
| 97 | `jnSn.rGK0` | func | `(i32) -> (i32)` |
| 98 | `jnSn.fYqO` | func | `(i32 i32) -> ()` |
| 99 | `jnSn.qdfx` | func | `(i32 i32) -> ()` |
| 100 | `jnSn.DVB4` | func | `(i32 i32) -> ()` |
| 101 | `jnSn.I0mk` | func | `(i32 i32) -> ()` |
| 102 | `jnSn.EmjD` | func | `(i32 i32 i32) -> ()` |
| 103 | `jnSn.vS9k` | func | `(i32 i32 i32) -> ()` |
| 104 | `jnSn.HMab` | func | `(i32 i32 f32) -> ()` |
| 105 | `jnSn.xTt9` | func | `(i32 i32 f32) -> ()` |
| 106 | `jnSn.yNCT` | func | `(i32 i32 i32) -> ()` |
| 107 | `jnSn.eLXr` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `jnSn.Il3E` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `jnSn.r2OB` | func | `(i32 i32) -> ()` |
| 110 | `jnSn.qNBq` | func | `(i32 i32) -> ()` |
| 111 | `jnSn.KhWX` | func | `(i32 i32) -> ()` |
| 112 | `jnSn.l3dE` | func | `(i32 i32) -> ()` |
| 113 | `jnSn.KKg5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 114 | `jnSn.uV7X` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `jnSn.HNzJ` | func | `(i32 i32 i32) -> ()` |
| 116 | `jnSn.lcJL` | func | `(i32 i32 i32) -> ()` |
| 117 | `jnSn.RDZN` | func | `(i32 i32 i32 i32) -> ()` |
| 118 | `jnSn.Aukd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 119 | `jnSn.EF15` | func | `(i32 i32) -> ()` |
| 120 | `jnSn.C8fk` | func | `(i32 i32) -> ()` |
| 121 | `jnSn.OcKO` | func | `(i32 i32) -> (i32)` |
| 122 | `jnSn.IlCt` | func | `(i32 i32) -> (i32)` |
| 123 | `jnSn.FHjd` | func | `(i32 i32) -> ()` |
| 124 | `jnSn.gI1H` | func | `(i32 i32) -> ()` |
| 125 | `jnSn.zeDU` | func | `(i32) -> (i32)` |
| 126 | `jnSn.rwUD` | func | `(i32 i32) -> ()` |
| 127 | `jnSn.RzUW` | func | `(i32 i32) -> ()` |
| 128 | `jnSn.a2m0` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `jnSn.C16s` | func | `(i32 i32 i32) -> ()` |
| 130 | `jnSn.OAuT` | func | `(i32 i32 i32) -> ()` |
| 131 | `jnSn.KPxA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 132 | `jnSn.r2do` | func | `(i32 i32) -> ()` |
| 133 | `jnSn.I5gi` | func | `(i32 i32 i32 i32) -> (i32)` |
| 134 | `jnSn.TsHe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `jnSn.C3TQ` | func | `(i32 i32 i32) -> ()` |
| 136 | `jnSn.C23Z` | func | `(i32 i32 i32) -> ()` |
| 137 | `jnSn.t7H2` | func | `(i32) -> ()` |
| 138 | `jnSn.rjy3` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `jnSn.yUCZ` | func | `(i32 i32 i32) -> ()` |
| 140 | `jnSn.nwV0` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `jnSn.UATQ` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `jnSn.gyIc` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `jnSn.k3FV` | func | `(i32 i32) -> ()` |
| 144 | `jnSn.GZSq` | func | `(i32) -> (i32)` |
| 145 | `jnSn.nfpc` | func | `(i32 i32) -> ()` |
| 146 | `jnSn.Egru` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `jnSn.AI7B` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `jnSn.oU14` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `jnSn.J9UT` | func | `(i32 i32) -> ()` |
| 150 | `jnSn.e0pR` | func | `(i32 i32) -> ()` |
| 151 | `jnSn.xyCH` | func | `(i32 i32) -> ()` |
| 152 | `jnSn.N6QW` | func | `(i32 i32) -> ()` |
| 153 | `jnSn.PNpA` | func | `(i32) -> (i32)` |
| 154 | `jnSn.c7zH` | func | `(i32) -> (i32)` |
| 155 | `jnSn.xxin` | func | `(i32) -> (i32)` |
| 156 | `jnSn.LVf9` | func | `(i32) -> (i32)` |
| 157 | `jnSn.uP0D` | func | `(i32) -> (i32)` |
| 158 | `jnSn.RtK5` | func | `(i32) -> (i32)` |
| 159 | `jnSn.gZvR` | func | `() -> (i32)` |
| 160 | `jnSn.jfuv` | func | `() -> (i32)` |
| 161 | `jnSn.CvnO` | func | `() -> (i32)` |
| 162 | `jnSn.znff` | func | `() -> (i32)` |
| 163 | `jnSn.gs1m` | func | `(i32 i32) -> (i32)` |
| 164 | `jnSn.X1gV` | func | `(i32) -> ()` |
| 165 | `jnSn.vKOW` | func | `(i32 i32) -> (i32)` |
| 166 | `jnSn.iw19` | func | `(i32) -> (i32)` |
| 167 | `jnSn.y3pq` | func | `(i32) -> (i32)` |
| 168 | `jnSn.DL9s` | func | `(i32 i32) -> ()` |
| 169 | `jnSn.LoVN` | func | `(i32) -> (i32)` |
| 170 | `jnSn.Tv8e` | func | `(i32 i32) -> ()` |
| 171 | `jnSn.xBXb` | func | `(i32) -> (i32)` |
| 172 | `jnSn.Iw78` | func | `(i32) -> (i32)` |
| 173 | `jnSn.aeAE` | func | `(i32) -> ()` |
| 174 | `jnSn.McCB` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `jnSn.XQ98` | func | `(i32) -> (i32)` |
| 176 | `jnSn.Epum` | func | `(i32) -> (i32)` |
| 177 | `jnSn.wFdo` | func | `(i32 i32) -> (i32)` |
| 178 | `jnSn.E2fl` | func | `(i32) -> ()` |
| 179 | `jnSn.EgK7` | func | `(i32) -> (i32)` |
| 180 | `jnSn.egOI` | func | `(i32 i32) -> (i32)` |
| 181 | `jnSn.zOUs` | func | `() -> (i32)` |
| 182 | `jnSn.qjIa` | func | `(i32 i32) -> (i32)` |
| 183 | `jnSn.H6qx` | func | `(i32 i32) -> ()` |
| 184 | `jnSn.kzyT` | func | `(i32 i32) -> ()` |
| 185 | `jnSn.pCxM` | func | `(i32) -> ()` |
| 186 | `jnSn.yA87` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `jnSn.bRaA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `jnSn.wdrk` | func | `(i32 i32) -> ()` |
| 189 | `jnSn.LL99` | func | `(i32 i32) -> ()` |
| 190 | `jnSn.ZIXL` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `jnSn.BRNb` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `jnSn.fUhG` | func | `(i32 f32) -> ()` |
| 193 | `jnSn.YJQV` | func | `(i32 f32) -> ()` |
| 194 | `jnSn.REog` | func | `(i32 i32) -> ()` |
| 195 | `jnSn.iF4b` | func | `(i32 i32) -> ()` |
| 196 | `jnSn.v6va` | func | `(i32) -> (i32)` |
| 197 | `jnSn.eTlL` | func | `(i32) -> (i32)` |
| 198 | `jnSn.Ck5n` | func | `(i32) -> (i32)` |
| 199 | `jnSn.vzrz` | func | `(i32) -> (i32)` |
| 200 | `jnSn.BPet` | func | `(i32 i32 i32) -> ()` |
| 201 | `jnSn.IQ95` | func | `(i32 i32 i32) -> ()` |
| 202 | `jnSn.Ltw6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `jnSn.e1bN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `jnSn.fWzs` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `jnSn.BifU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `jnSn.fVUf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `jnSn.wWXP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `jnSn.Dntz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `jnSn.eMXn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `jnSn.yBoK` | func | `(i32) -> (i32)` |
| 211 | `jnSn.bTET` | func | `(i32) -> (i32)` |
| 212 | `jnSn.lbHZ` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `jnSn.nqpx` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `jnSn.zJG0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `jnSn.ai1O` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `jnSn.kkA4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `jnSn.f7gg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `jnSn.lD8x` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `jnSn.sVyN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `jnSn.BxZH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `jnSn.sedX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `jnSn.ldUP` | func | `(i32 i32 i32) -> ()` |
| 223 | `jnSn.OFET` | func | `(i32 i32 i32) -> ()` |
| 224 | `jnSn.T2ns` | func | `(i32 i32) -> ()` |
| 225 | `jnSn.MY0s` | func | `(i32 i32) -> ()` |
| 226 | `jnSn.A5nV` | func | `(i32 i32) -> ()` |
| 227 | `jnSn.xN9H` | func | `(i32 i32) -> ()` |
| 228 | `jnSn.U1Sl` | func | `(i32 i32) -> ()` |
| 229 | `jnSn.RFsZ` | func | `(i32 i32) -> ()` |
| 230 | `jnSn.Twou` | func | `(i32 f32 f32) -> ()` |
| 231 | `jnSn.NBQH` | func | `(i32 f32 f32) -> ()` |
| 232 | `jnSn.eQ0N` | func | `(i32 i32) -> ()` |
| 233 | `jnSn.VJ2N` | func | `(i32 i32) -> ()` |
| 234 | `jnSn.igGC` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `jnSn.enVv` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `jnSn.abEv` | func | `(i32 i32 i32) -> ()` |
| 237 | `jnSn.zval` | func | `(i32) -> (i32)` |
| 238 | `jnSn.tCPl` | func | `(i32) -> (i32)` |
| 239 | `jnSn.HcgL` | func | `(i32 i32) -> ()` |
| 240 | `jnSn.eBwv` | func | `(i32 i32) -> ()` |
| 241 | `jnSn.R0xF` | func | `(i32 i32 i32) -> ()` |
| 242 | `jnSn.lMgn` | func | `(i32 i32 i32) -> ()` |
| 243 | `jnSn.LROa` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `jnSn.CeDq` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `jnSn.D7Mr` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `jnSn.IjHH` | func | `(i32 i32 i32) -> ()` |
| 247 | `jnSn.zu35` | func | `(i32 i32 i32) -> ()` |
| 248 | `jnSn.OyVr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `jnSn.HoqD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `jnSn.K4NI` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `jnSn.ot9g` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `jnSn.oTKX` | func | `(i32) -> (i32)` |
| 253 | `jnSn.oePA` | func | `(i32) -> (i32)` |
| 254 | `jnSn.elqL` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `jnSn.k7io` | func | `(i32 i32) -> ()` |
| 256 | `jnSn.xvBL` | func | `(i32 i32) -> ()` |
| 257 | `jnSn.bynK` | func | `(i32 i32) -> (i32)` |
| 258 | `jnSn.Jf4P` | func | `(i32 i32) -> (i32)` |
| 259 | `jnSn.BqoD` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `jnSn.b9eY` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `jnSn.zWB1` | func | `(i32 i32) -> ()` |
| 262 | `jnSn.bIhs` | func | `(i32 i32) -> ()` |
| 263 | `jnSn.TQrB` | func | `(i32) -> (i32)` |
| 264 | `jnSn.qX91` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `jnSn.rTaZ` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `jnSn.FqXc` | func | `(i32) -> ()` |
| 267 | `jnSn.tTOL` | func | `(i32 i32) -> ()` |
| 268 | `jnSn.EcgT` | func | `(i32 i32) -> ()` |
| 269 | `jnSn.J3PG` | func | `(i32 i32) -> ()` |
| 270 | `jnSn.cpYt` | func | `(i32 i32) -> ()` |
| 271 | `jnSn.Hqo0` | func | `(i32 i32) -> ()` |
| 272 | `jnSn.cmLB` | func | `(i32 i32) -> ()` |
| 273 | `jnSn.mLlW` | func | `(i32 i32) -> ()` |
| 274 | `jnSn.jc0s` | func | `(i32 i32) -> ()` |
| 275 | `jnSn.qujz` | func | `(i32) -> (i32)` |
| 276 | `jnSn.w9F7` | func | `(i32) -> (i32)` |
| 277 | `jnSn.ZHCZ` | func | `(i32) -> (i32)` |
| 278 | `jnSn.So1t` | func | `(i32) -> (i32)` |
| 279 | `jnSn.A4pX` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `jnSn.TV8y` | func | `(i32) -> ()` |
| 281 | `jnSn.jqXQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `jnSn.BZyB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `jnSn.fZ8R` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `jnSn.h4oH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `jnSn.lKKD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `jnSn.wKvt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `jnSn.j5BJ` | func | `(i32) -> (i32)` |
| 288 | `jnSn.FfiO` | func | `(i32) -> (i32)` |
| 289 | `jnSn.pzsd` | func | `(i32 i32) -> ()` |
| 290 | `jnSn.Pddj` | func | `(i32) -> ()` |
| 291 | `jnSn.xcGV` | func | `(i32 i32) -> ()` |
| 292 | `jnSn.ZLIN` | func | `(i32) -> (i32)` |
| 293 | `jnSn.lkEA` | func | `(i32 i32) -> (i32)` |
| 294 | `jnSn.GvXc` | func | `(i32 i32) -> (i32)` |
| 295 | `jnSn.wssT` | func | `(i32 i32) -> (i32)` |
| 296 | `jnSn.Ncap` | func | `(f64) -> (i32)` |
| 297 | `jnSn.BMmf` | func | `(i32 i32) -> (i32)` |
| 298 | `jnSn.yMLJ` | func | `(i32 i32) -> (i32)` |
| 299 | `jnSn.Rt3J` | func | `(i32 i32) -> (i32)` |
| 300 | `jnSn.Sciv` | func | `(i32 i32) -> (i32)` |
| 301 | `jnSn.Yun1` | func | `(i32 i32) -> (i32)` |
| 302 | `jnSn.mdNH` | func | `(i32 i32) -> (i32)` |
| 303 | `jnSn.KSNg` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Answ` | func | 966 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `R6Hk` | global | 1 | `` |
| `oqeK` | func | 1287 | `(i32 i32 i32 i32) -> (i32)` |
| `l1LD` | func | 2088 | `(i32) -> (i32)` |
| `eetJ` | func | 1858 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LeSb` | func | 665 | `(i32 i32) -> (i32)` |
| `xpKR` | func | 3428 | `() -> (i32)` |
| `xgr0` | func | 2674 | `(i32) -> (i32)` |
| `Nu3i` | func | 2685 | `(i32) -> (i32)` |
| `tktr` | func | 1871 | `(i32 i32) -> (i32)` |
| `VowO` | func | 1286 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `RQg0` | func | 1767 | `(i32) -> ()` |
| `T2CA` | func | 3035 | `(i32) -> (i32)` |
| `fqz4` | func | 2640 | `(i32 i32) -> ()` |
| `sT5u` | func | 1531 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `zOw9` | func | 1615 | `(i32 i32) -> (i32)` |
| `AWrU` | func | 1618 | `(i32 f64) -> (f64)` |
| `jogP` | func | 3403 | `(i32) -> ()` |
| `f2lA` | func | 3219 | `(i32 i32 i32) -> (i32 i32)` |
| `GcTL` | func | 2513 | `(i32 i32) -> (i32)` |
| `yFh3` | func | 3228 | `(i32 i32) -> (i32 i32)` |
| `nxtn` | func | 2152 | `(i32 f64) -> (i32)` |
| `NVst` | func | 3343 | `(i32 i32 i32) -> ()` |
| `XAx1` | func | 1341 | `(i32 i32 i32) -> ()` |
| `BNlr` | func | 719 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `f2h8` | func | 738 | `(f64) -> (f64)` |
| `Vwnl` | func | 1401 | `(i32) -> ()` |
| `Op7x` | func | 3350 | `(i32) -> ()` |
| `hym0` | func | 1942 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Jybv` | func | 750 | `(i32 i32) -> (i32)` |
| `rTMC` | func | 3013 | `(i32) -> ()` |
| `Z3mt` | func | 3192 | `(i32 i32 i32 i32) -> (i32)` |
| `Dshc` | func | 2663 | `(i32) -> (i32)` |
| `Tc86` | func | 1584 | `(i32 i32 i32 i32) -> (i32)` |
| `FnSh` | func | 2677 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `TOny` | func | 778 | `(i32 i32 i32 i32) -> (i32)` |
| `ohwY` | func | 2343 | `(i32 i32) -> (i32)` |
| `fcMW` | func | 1736 | `(i32 i32 i32 i32) -> (i32)` |
| `qCSU` | func | 2313 | `(i32 i32) -> (i32)` |
| `wRVW` | func | 2695 | `(i32) -> (i32)` |
| `E02U` | func | 3241 | `(i32) -> (i32 i32)` |
| `tw1O` | func | 1472 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `HH03` | func | 1691 | `(i32 i32) -> ()` |
| `Mz3R` | func | 2169 | `(i32 f64 f64 f64) -> (i32)` |
| `lWm2` | func | 1678 | `(i32 i32) -> (i32)` |
| `pmqD` | func | 2428 | `(i32 f64) -> (i32)` |
| `jy6O` | func | 1366 | `(i32) -> (i32)` |
| `Gjqo` | func | 2512 | `(i32 i32) -> (i32)` |
| `GIXk` | func | 1480 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `H29i` | func | 2694 | `(i32) -> (i32)` |
| `m4Mr` | func | 1853 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RUDT` | func | 1340 | `(i32 i32 i32) -> (i32)` |
| `kDhO` | func | 1563 | `(i32 i32 i32 i32) -> ()` |
| `yKGf` | func | 3229 | `(i32 i32) -> (i32 i32)` |
| `heuQ` | func | 2744 | `() -> (i32)` |
| `DxRZ` | func | 2782 | `(i32 i32) -> ()` |
| `Hcqs` | func | 1579 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PbRX` | func | 2002 | `(i32 i32) -> (i32)` |
| `QtGa` | func | 2190 | `(i32 i32) -> ()` |
| `kKTc` | func | 935 | `(i32 i32) -> (i32)` |
| `rqle` | func | 3315 | `() -> (i32)` |
| `F6lg` | func | 740 | `(i32) -> (i32)` |
| `QsOJ` | func | 3227 | `(i32 i32) -> (i32 i32)` |
| `FMz0` | func | 3230 | `(i32 i32) -> (i32 i32)` |
| `Oi3A` | func | 2427 | `(i32 i32) -> ()` |
| `UmP0` | func | 1936 | `() -> (i32)` |
| `LWK2` | func | 1927 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Cqyo` | func | 1536 | `() -> (i32)` |
| `fkyS` | func | 1695 | `(i32 f64 f64 f64) -> (i32)` |
| `lfLC` | func | 1473 | `(i32 f64 f64) -> (i32)` |
| `rlNE` | func | 2660 | `(i32) -> (i32)` |
| `RlcZ` | func | 3225 | `(i32 i32) -> (i32 i32)` |
| `TJoA` | func | 2505 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wn8N` | func | 1500 | `(i32 i32) -> (i32)` |
| `MNj3` | func | 1628 | `(i32 i32 i32) -> (i32)` |
| `mzGM` | func | 2368 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hxsi` | global | 2 | `` |
| `SRYT` | func | 2696 | `(i32) -> (i32)` |
| `Db1h` | func | 3186 | `(i32 i32) -> (i32)` |
| `E9dk` | func | 3287 | `(i32 i32 i32) -> ()` |
| `RXjA` | func | 2743 | `(i32) -> ()` |
| `l06F` | func | 2670 | `(i32 i32) -> ()` |
| `AbJd` | func | 2511 | `(i32 i32) -> (i32)` |
| `wbeq` | func | 1174 | `(i32 i32) -> ()` |
| `LfJI` | func | 2657 | `(i32) -> (i32)` |
| `R6WN` | func | 804 | `(i32 i32 i32) -> (i32)` |
| `AGl9` | func | 631 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `A7Fm` | func | 2656 | `(i32) -> (i32)` |
| `B9t4` | func | 3199 | `(i32 i32) -> ()` |
| `hANt` | func | 2465 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32) -> (i32)` |
| `fH1o` | func | 2069 | `(i32) -> (i32)` |
| `d9A1` | func | 2549 | `(i32 i32) -> (i32)` |
| `WPcq` | func | 1811 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `XcNs` | func | 3279 | `(i32 i32 i32 i32) -> ()` |
| `PxeI` | func | 1603 | `(i32 i32) -> (i32)` |
| `JM8P` | func | 1983 | `(i32 i32 f64 f64 f64) -> ()` |
| `uEZ9` | func | 3231 | `(i32 i32) -> (i32 i32)` |
| `qliW` | func | 2609 | `(i32) -> (i32)` |
| `YVOt` | func | 1959 | `(i32 i32 i32 i32) -> (i32)` |
| `jrvI` | func | 455 | `(i32 f64 i32) -> (i32)` |
| `Opex` | func | 1540 | `(i32) -> (i32)` |
| `hqJ3` | func | 2589 | `(i32) -> (i32)` |
| `H6sr` | func | 1649 | `(i32 i32 i32 i32) -> (i32)` |
| `P5As` | func | 3240 | `(i32) -> (i32 i32)` |
| `AQvn` | func | 3242 | `(i32) -> (i32 i32)` |
| `ixRz` | func | 3002 | `(i32) -> (i32)` |
| `tSNP` | func | 1590 | `(i32 i32) -> (i32)` |
| `ovSR` | func | 3242 | `(i32) -> (i32 i32)` |
| `xKaT` | func | 3239 | `(i32) -> (i32 i32)` |
| `QsAv` | func | 3402 | `(i32) -> (i32)` |
| `NgyS` | func | 2010 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `AHjI` | func | 2514 | `(i32 i32) -> (i32)` |
| `T59j` | func | 3288 | `(i32 i32) -> ()` |
| `Tglv` | func | 3397 | `() -> (f64)` |
| `exDu` | func | 2217 | `(i32 i32) -> (i32)` |
| `Am69` | func | 1318 | `(i32 i32) -> (i32)` |
| `LEJM` | func | 2671 | `(i32) -> ()` |
| `ZT5y` | func | 1405 | `(i32 i32) -> (i32)` |
| `eWp3` | func | 3359 | `(i32) -> ()` |
| `Vxga` | func | 2676 | `(i32 i32) -> ()` |
| `rqoC` | func | 1419 | `(i32 i32 i32) -> (i32)` |
| `aTD0` | func | 934 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tRkw` | func | 1616 | `(i32 i32) -> (i32)` |
| `Ul8G` | func | 2486 | `(i32 i32 i32 i32) -> ()` |
| `XO4n` | func | 2658 | `(i32) -> (i32)` |
| `XfbK` | func | 3165 | `() -> ()` |
| `CNbU` | func | 3255 | `() -> (i32 i32)` |
| `vxWi` | func | 2990 | `(i32) -> (i32)` |
| `XE09` | func | 708 | `(i32 i32) -> (i32)` |
| `dbof` | func | 3220 | `(i32 i32 i32) -> (i32 i32)` |
| `g56G` | func | 954 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Jeug` | func | 2089 | `(i32 i32 i32 i32) -> ()` |
| `sNCH` | func | 2853 | `(i32 i32) -> ()` |
| `JkQz` | func | 3226 | `(i32 i32) -> (i32 i32)` |
| `mllL` | func | 2729 | `(i32 i32) -> ()` |
| `S7xG` | func | 3256 | `() -> (i32 i32)` |
| `NJox` | func | 605 | `(i32 i32 i32) -> (i32)` |
| `zUUD` | func | 1237 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GauC` | func | 2686 | `(i32 i32) -> (i32)` |
| `IALZ` | func | 3351 | `() -> ()` |
| `CUqg` | func | 2659 | `(i32) -> (i32)` |
| `GBRO` | func | 1173 | `(i32 i32) -> (i32)` |
| `cDMV` | func | 2662 | `(i32) -> (i32)` |
| `LOys` | func | 2687 | `(i32 i32) -> (i32)` |
| `HQfw` | func | 1380 | `(i32 i32) -> (i32)` |
| `ew5k` | func | 2274 | `(i32) -> (i32)` |
| `uZyE` | func | 2654 | `(i32) -> (f64)` |
| `ou7r` | func | 2675 | `(i32) -> (i32)` |
| `QLJk` | func | 2560 | `(i32 i32 i32 i32) -> (i32)` |
| `ffGY` | func | 2978 | `(i32) -> (i32)` |
| `sUAV` | func | 3243 | `(i32) -> (i32 i32)` |
| `xorI` | func | 2300 | `(i32 f64) -> (i32)` |
| `yQ6t` | func | 3427 | `() -> (i32)` |
| `xhoK` | func | 2458 | `(i32 i32) -> ()` |
| `Hhxp` | func | 2970 | `(i32) -> (i32)` |
| `hIXQ` | func | 2655 | `(i32) -> (i32)` |
| `MXuo` | func | 895 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `hkRf` | func | 1991 | `(i32 i32) -> ()` |
| `j4jv` | func | 1292 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `RI4C` | func | 1358 | `(i32) -> (i32)` |
| `at0H` | func | 2864 | `(i32 i32) -> ()` |
| `g6EA` | func | 2127 | `(i32 i32) -> ()` |
| `KnLe` | func | 2661 | `(i32) -> (i32)` |
| `ZTc2` | func | 2783 | `() -> (i32)` |
| `rD4w` | func | 3254 | `() -> (i32 i32)` |
| `DlF8` | func | 2761 | `(i32) -> ()` |
| `sWu3` | func | 2020 | `(i32) -> ()` |
| `B9cR` | func | 2641 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 776 · max 776
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3021416, `i32` = i32.const 3022068

## Functions

- 3,135 bodies · 4,365,876 code bytes · avg 1.4 KB
- instruction scan: 3,135 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 117 |
| <= 128 bytes | 267 |
| <= 256 bytes | 406 |
| <= 512 bytes | 740 |
| <= 1024 bytes | 632 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 193 |
| <= 8192 bytes | 102 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,990 | 89,884 | local.get×26492, i32.const×9934, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,165 | 52,823 | local.get×14834, i32.const×6252, i32.add×3111, local.set×2983, i32.load×2956 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 61,319 | 27,806 | local.get×8117, i32.const×3493, local.set×1503, i32.add×1352, i32.load×1306 |
| 3 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,974 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,702 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 19,952 | 9,503 | local.get×2366, i32.load×1231, local.tee×1000, i32.const×928, end×671 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 66 | 19,962 | 9,067 | local.get×2546, i32.const×1189, i32.load×537, i32.add×420, local.tee×417 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,943 | 9,287 | local.get×2897, i32.const×1022, local.set×609, i32.load×455, i32.add×409 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,892 | 8,918 | local.get×2505, i32.const×1116, local.set×435, local.tee×387, i32.load×382 |
| 19 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32) -> ()` | 78 | 20,187 | 9,395 | local.get×2605, i32.const×1112, i32.add×573, local.tee×514, local.set×493 |
| 23 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 153 | 35,572 | 16,500 | local.get×4676, i32.const×1829, local.set×907, i32.load×871, br_if×849 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 32 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 54 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 215 | `(i32 i32) -> ()` | 10 | 34,647 | 16,729 | local.get×5925, i32.load×1629, i32.const×1255, end×1058, i32.add×949 |
| 239 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 763 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1698 | `(i32 i32) -> (i32)` | 181 | 55,562 | 20,088 | local.get×6682, i32.const×2606, i64.store×1974, i64.const×1095, i64.load×1094 |
| 2143 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2795 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 3082 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3102 | `(i32 i32) -> ()` | 146 | 34,377 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
| `local.get` | 582,938 |
| `i32.const` | 244,075 |
| `local.tee` | 105,782 |
| `local.set` | 102,737 |
| `i32.load` | 101,538 |
| `i32.add` | 93,501 |
| `end` | 86,160 |
| `br_if` | 70,312 |
| `i32.store` | 50,277 |
| `block` | 40,539 |
| `i64.store` | 35,374 |
| `i64.const` | 34,737 |
| `if` | 33,048 |
| `call` | 32,389 |
| `i64.load` | 26,217 |
| `i32.sub` | 25,980 |
| `br` | 25,318 |
| `i32.eqz` | 21,558 |
| `i32.and` | 18,022 |
| `select` | 17,626 |
| `i32.shl` | 17,466 |
| `i32.load8_u` | 17,333 |
| `i32.ne` | 17,313 |
| `i32.eq` | 15,496 |
| `i32.store8` | 13,934 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,135/3,135 (degraded: 0)
