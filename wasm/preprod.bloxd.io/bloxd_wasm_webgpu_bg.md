# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `u5xdw.1043d2f9` · analyzed 2026-12-11T01:35:04+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.bc0000e7429a845292a2.wasm
> 5,923,681 bytes (5.6 MB) · sha256 `a9b512bc8af0c995…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,800,113 → 5,923,681 bytes (+123,568)
- defined functions 3,299 → 3,301
- code bytes 4,591,392 → 4,583,982
- data bytes 1,157,459 → 1,288,371
- name-section module id `aeb41f22246fd8d1.13019` → `4143876413a522dc.13051`
- export signatures: +1 × `(i32 i32) -> ()`; +2 × `(i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/175 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,301 / 397 |
| Exports / imports | 175 / 398 |
| Code bytes (function bodies) | 4,583,982 (4.4 MB) |
| Total local variables | 35,125 |
| Instructions (scanable bodies) | 2,144,742 |
| Data segments / bytes | 3,978 / 1,288,371 |
| Element segments / entries | 1 / 893 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `4143876413a522dc.13051` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,643 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,364 | 3301 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,401 | 175 |
| 9 | element | 1,793 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,590,032 | 3301 |
| 11 | data | 1,320,562 | 3978 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `GU89.D1Mv` | memory | `[128..14648]` |
| 0 | `GU89.KTwd` | func | `(i32) -> (i32)` |
| 1 | `GU89.Jol3` | func | `(i32) -> (f64)` |
| 2 | `GU89.BJjs` | func | `(i32) -> (i32)` |
| 3 | `GU89.ReiL` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `GU89.O0RO` | func | `(i32) -> (i32)` |
| 5 | `GU89.RbdA` | func | `(i32) -> ()` |
| 6 | `GU89.cOQg` | func | `(i32 i32) -> ()` |
| 7 | `GU89.TNtV` | func | `(i32 i32) -> ()` |
| 8 | `GU89.GV93` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `GU89.pOJ9` | func | `(i32 i32) -> (i32)` |
| 10 | `GU89.Wwgn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `GU89.Hccq` | func | `(i32 i32) -> (i32)` |
| 12 | `GU89.NFUL` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `GU89.SUIr` | func | `(i32) -> (i32)` |
| 14 | `GU89.RyD5` | func | `(i32 i32) -> (i32)` |
| 15 | `GU89.tMRU` | func | `(i32 i32) -> (i32)` |
| 16 | `GU89.FOYG` | func | `(i32 i32) -> ()` |
| 17 | `GU89.VIiA` | func | `(i32) -> (i32)` |
| 18 | `GU89.ZL9u` | func | `(i32) -> (i32)` |
| 19 | `GU89.xbPS` | func | `(i32) -> (i32)` |
| 20 | `GU89.fH3g` | func | `(i32 i32) -> (i32)` |
| 21 | `GU89.K8R1` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `GU89.ESBV` | func | `(i32 i32 i32) -> ()` |
| 23 | `GU89.iOIz` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `GU89.z87F` | func | `(i32) -> (i32)` |
| 25 | `GU89.hqxy` | func | `(i32) -> (i32)` |
| 26 | `GU89.NoIA` | func | `(i32) -> (i32)` |
| 27 | `GU89.JupV` | func | `(i32) -> (i32)` |
| 28 | `GU89.hutn` | func | `(i32) -> (i32)` |
| 29 | `GU89.pqEl` | func | `(i32) -> (i32)` |
| 30 | `GU89.eHF1` | func | `() -> (i32)` |
| 31 | `GU89.sqsD` | func | `(i32 i32 i32) -> ()` |
| 32 | `GU89.JRyf` | func | `(i32 i32) -> (i32)` |
| 33 | `GU89.uZe9` | func | `(i32) -> (i32)` |
| 34 | `GU89.uMIw` | func | `(i32) -> (i32)` |
| 35 | `GU89.dJnu` | func | `(i32) -> ()` |
| 36 | `GU89.Bx82` | func | `(i32) -> (i32)` |
| 37 | `GU89.ClPZ` | func | `(i32) -> (i32)` |
| 38 | `GU89.dNJi` | func | `(i32) -> ()` |
| 39 | `GU89.bkiw` | func | `(i32 i32) -> (i32)` |
| 40 | `GU89.Jk3R` | func | `(i32 i32) -> ()` |
| 41 | `GU89.WAW4` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `GU89.Eycy` | func | `(i32) -> ()` |
| 43 | `GU89.CQvf` | func | `(i32) -> ()` |
| 44 | `GU89.MG0d` | func | `() -> (i32)` |
| 45 | `GU89.SACI` | func | `(i32 i32) -> (i32)` |
| 46 | `GU89.U2lZ` | func | `(i32 i32) -> (i32)` |
| 47 | `GU89.w4m1` | func | `(i32) -> (i32)` |
| 48 | `GU89.JTU3` | func | `(i32) -> (i32)` |
| 49 | `GU89.yaNg` | func | `(i32) -> (i32)` |
| 50 | `GU89.iPnd` | func | `(i32 i32) -> ()` |
| 51 | `GU89.RG78` | func | `(i32) -> (i32)` |
| 52 | `GU89.rqcp` | func | `(i32) -> ()` |
| 53 | `GU89.TeVB` | func | `(i32 i32) -> (i32)` |
| 54 | `GU89.oHvc` | func | `(i32) -> (i32)` |
| 55 | `GU89.jKww` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `GU89.esj1` | func | `(i32) -> (i32)` |
| 57 | `GU89.qq5n` | func | `(i32 i32) -> ()` |
| 58 | `GU89.d2pQ` | func | `(i32 i32) -> (i32)` |
| 59 | `GU89.XlWK` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `GU89.Ov2Z` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `GU89.nQPa` | func | `(i32) -> ()` |
| 62 | `GU89.HgYK` | func | `(i32 i32 i32) -> ()` |
| 63 | `GU89.cjOj` | func | `(i32 i32) -> ()` |
| 64 | `GU89.T3Vr` | func | `(i32) -> (i32)` |
| 65 | `GU89.lOzI` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `GU89.mJh9` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `GU89.Lnpf` | func | `(i32) -> ()` |
| 68 | `GU89.YGCa` | func | `(i32 i32 i32) -> ()` |
| 69 | `GU89.q3BW` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `GU89.HcCh` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `GU89.BXt8` | func | `(i32 i32 f64) -> ()` |
| 72 | `GU89.npI2` | func | `(i32) -> (i32)` |
| 73 | `GU89.unMU` | func | `(i32 i32) -> ()` |
| 74 | `GU89.QIef` | func | `(i32 i32 i32) -> ()` |
| 75 | `GU89.EVxq` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `GU89.AMbb` | func | `(i32 i32) -> ()` |
| 77 | `GU89.ZMLQ` | func | `(i32 i32 i32) -> ()` |
| 78 | `GU89.pHUC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `GU89.dI1p` | func | `(i32) -> ()` |
| 80 | `GU89.e9VV` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `GU89.KNOV` | func | `(i32 i32 i32) -> ()` |
| 82 | `GU89.FF8t` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `GU89.ckK0` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `GU89.anbC` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `GU89.sb0p` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `GU89.Zegz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `GU89.xqUY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `GU89.aOb0` | func | `(i32 i32 i32) -> ()` |
| 89 | `GU89.b19P` | func | `(i32) -> ()` |
| 90 | `GU89.PLo6` | func | `(i32) -> (i32)` |
| 91 | `GU89.I4af` | func | `(i32 i32) -> (i32)` |
| 92 | `GU89.TlFB` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `GU89.lCv5` | func | `(i32 i32 i32) -> ()` |
| 94 | `GU89.yY7l` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `GU89.CwY6` | func | `() -> (f64)` |
| 96 | `GU89.TlPT` | func | `() -> (f64)` |
| 97 | `GU89.mtLe` | func | `(i32 i32) -> ()` |
| 98 | `GU89.fqvd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `GU89.dUkS` | func | `(i32) -> (i32)` |
| 100 | `GU89.YkDH` | func | `(i32) -> (i32)` |
| 101 | `GU89.hQ50` | func | `(i32) -> (i32)` |
| 102 | `GU89.ba9B` | func | `() -> (i32)` |
| 103 | `GU89.y73e` | func | `() -> (i32)` |
| 104 | `GU89.LWTp` | func | `() -> (i32)` |
| 105 | `GU89.KrK3` | func | `() -> (i32)` |
| 106 | `GU89.UIdJ` | func | `(i32 i32) -> (i32)` |
| 107 | `GU89.bs9g` | func | `(i32) -> ()` |
| 108 | `GU89.yqoN` | func | `(i32 i32) -> (i32)` |
| 109 | `GU89.eARL` | func | `(i32) -> (i32)` |
| 110 | `GU89.yzmi` | func | `() -> (f64)` |
| 111 | `GU89.eChl` | func | `(i32 i32) -> (i32)` |
| 112 | `GU89.a1om` | func | `(i32) -> (i32)` |
| 113 | `GU89.dQjH` | func | `(i32 i32) -> ()` |
| 114 | `GU89.gypJ` | func | `(i32 i32) -> ()` |
| 115 | `GU89.SNDu` | func | `(i32 i32) -> ()` |
| 116 | `GU89.mdQa` | func | `(i32 f32) -> ()` |
| 117 | `GU89.eK5W` | func | `(i32 f32) -> ()` |
| 118 | `GU89.E4Ml` | func | `(i32 i32) -> ()` |
| 119 | `GU89.UOX9` | func | `(i32 i32) -> ()` |
| 120 | `GU89.BdS9` | func | `(i32 i32) -> ()` |
| 121 | `GU89.joq9` | func | `(i32 i32) -> ()` |
| 122 | `GU89.Kg00` | func | `(i32 i32 i32) -> ()` |
| 123 | `GU89.vrlp` | func | `(i32 i32) -> (i32)` |
| 124 | `GU89.veWh` | func | `(i32 i32) -> (i32)` |
| 125 | `GU89.ZOWo` | func | `(i32 i32) -> ()` |
| 126 | `GU89.Wcji` | func | `(i32 i32) -> ()` |
| 127 | `GU89.Aajc` | func | `(i32 i32) -> ()` |
| 128 | `GU89.EvqR` | func | `(i32 i32) -> ()` |
| 129 | `GU89.AniD` | func | `(i32 f64) -> ()` |
| 130 | `GU89.orRe` | func | `(i32 f64) -> ()` |
| 131 | `GU89.NOOn` | func | `(i32 i32) -> ()` |
| 132 | `GU89.Jlhg` | func | `(i32 i32 i32) -> ()` |
| 133 | `GU89.cVFi` | func | `(i32 i32) -> ()` |
| 134 | `GU89.mF6L` | func | `(i32 i32) -> (i32)` |
| 135 | `GU89.dh7P` | func | `(i32 i32 i32) -> ()` |
| 136 | `GU89.JIsH` | func | `(i32 i32 i32) -> ()` |
| 137 | `GU89.Zj4o` | func | `(i32 i32) -> (i32)` |
| 138 | `GU89.HSx9` | func | `(i32 i32) -> (i32)` |
| 139 | `GU89.g1fI` | func | `(i32 i32 i32) -> ()` |
| 140 | `GU89.rx5m` | func | `(i32 i32 i32) -> ()` |
| 141 | `GU89.hFGJ` | func | `(i32 i32) -> (i32)` |
| 142 | `GU89.g7sy` | func | `(i32) -> (i32)` |
| 143 | `GU89.Dk4t` | func | `(i32) -> (i32)` |
| 144 | `GU89.UIDy` | func | `(i32 i32) -> ()` |
| 145 | `GU89.w05r` | func | `(i32 i32) -> ()` |
| 146 | `GU89.hRzB` | func | `(i32 i32) -> ()` |
| 147 | `GU89.ZNU2` | func | `(i32 i32) -> ()` |
| 148 | `GU89.KOl1` | func | `(i32 i32) -> ()` |
| 149 | `GU89.LKMJ` | func | `(i32 i32) -> ()` |
| 150 | `GU89.ncyw` | func | `(i32 i32) -> ()` |
| 151 | `GU89.IUsl` | func | `(i32 f64) -> ()` |
| 152 | `GU89.FQxp` | func | `(i32 i32) -> ()` |
| 153 | `GU89.lJmB` | func | `(i32 i32) -> ()` |
| 154 | `GU89.RYwU` | func | `(i32 i32) -> ()` |
| 155 | `GU89.BAdp` | func | `(i32 i32) -> ()` |
| 156 | `GU89.zSPZ` | func | `(i32 i32) -> ()` |
| 157 | `GU89.W5Z6` | func | `(i32 i32) -> ()` |
| 158 | `GU89.TzIc` | func | `(i32 i32) -> ()` |
| 159 | `GU89.vm4T` | func | `(i32 i32) -> ()` |
| 160 | `GU89.nA72` | func | `(i32 i32) -> ()` |
| 161 | `GU89.rquT` | func | `(i32 i32 i32) -> ()` |
| 162 | `GU89.pepR` | func | `(i32 i32 i32) -> ()` |
| 163 | `GU89.e2uL` | func | `(i32 i32) -> (i32)` |
| 164 | `GU89.KOXC` | func | `(i32 i32) -> ()` |
| 165 | `GU89.gzxd` | func | `(i32 i32) -> ()` |
| 166 | `GU89.I9LX` | func | `(i32 f64) -> ()` |
| 167 | `GU89.ANo3` | func | `(i32 i32) -> ()` |
| 168 | `GU89.BU7l` | func | `(i32 i32) -> ()` |
| 169 | `GU89.bYFg` | func | `(i32 i32) -> ()` |
| 170 | `GU89.sdhw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `GU89.MorC` | func | `(i32 i32) -> ()` |
| 172 | `GU89.wjQ3` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `GU89.CJuf` | func | `(i32 f64) -> ()` |
| 174 | `GU89.suJ8` | func | `(i32 f64) -> ()` |
| 175 | `GU89.qKiX` | func | `(i32 f64) -> ()` |
| 176 | `GU89.lDqA` | func | `(i32 f64) -> ()` |
| 177 | `GU89.XKDh` | func | `(i32 i32) -> ()` |
| 178 | `GU89.LSqf` | func | `(i32 i32) -> ()` |
| 179 | `GU89.a35f` | func | `(i32 i32) -> ()` |
| 180 | `GU89.QsWq` | func | `(i32 i32) -> ()` |
| 181 | `GU89.Ym6g` | func | `(i32 i32) -> ()` |
| 182 | `GU89.RXgW` | func | `(i32 i32 i32) -> ()` |
| 183 | `GU89.Nz0T` | func | `(i32 i32) -> ()` |
| 184 | `GU89.w1fc` | func | `(i32 f32) -> ()` |
| 185 | `GU89.TfkX` | func | `(i32 i32) -> ()` |
| 186 | `GU89.bjmr` | func | `(i32 i32) -> ()` |
| 187 | `GU89.LmuW` | func | `(i32 i32) -> ()` |
| 188 | `GU89.Rx5m` | func | `(i32 i32) -> ()` |
| 189 | `GU89.xMax` | func | `(i32 i32) -> ()` |
| 190 | `GU89.wEx6` | func | `(i32 i32) -> ()` |
| 191 | `GU89.yoBc` | func | `(i32 i32) -> ()` |
| 192 | `GU89.OOAm` | func | `(i32 i32) -> ()` |
| 193 | `GU89.fSR4` | func | `(i32 i32) -> ()` |
| 194 | `GU89.E8lK` | func | `(i32 i32) -> ()` |
| 195 | `GU89.Km5p` | func | `(i32 i32) -> ()` |
| 196 | `GU89.pU5c` | func | `(i32 i32) -> ()` |
| 197 | `GU89.PaGL` | func | `(i32 i32) -> (i32)` |
| 198 | `GU89.blcU` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `GU89.iBv6` | func | `(i32 i32) -> ()` |
| 200 | `GU89.AiYl` | func | `(i32 i32 i32) -> ()` |
| 201 | `GU89.ipnN` | func | `(i32 i32) -> (i32)` |
| 202 | `GU89.UDwB` | func | `(i32) -> (i32)` |
| 203 | `GU89.nA0v` | func | `(i32 i32) -> ()` |
| 204 | `GU89.zyfL` | func | `(i32 i32) -> ()` |
| 205 | `GU89.X7lJ` | func | `(i32 i32) -> ()` |
| 206 | `GU89.hW8W` | func | `(i32 i32) -> ()` |
| 207 | `GU89.dM5f` | func | `(i32 i32) -> ()` |
| 208 | `GU89.HNA8` | func | `(i32 i32) -> ()` |
| 209 | `GU89.fuUk` | func | `(i32 i32) -> ()` |
| 210 | `GU89.qKLd` | func | `(i32 i32) -> ()` |
| 211 | `GU89.CRSu` | func | `(i32) -> (i32)` |
| 212 | `GU89.ZYDs` | func | `(i32 i32 i32) -> ()` |
| 213 | `GU89.Hh4a` | func | `(i32 i32) -> ()` |
| 214 | `GU89.xXwc` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `GU89.nJJl` | func | `(i32 i32) -> ()` |
| 216 | `GU89.g3mY` | func | `(i32) -> ()` |
| 217 | `GU89.J4jp` | func | `(i32 i32) -> ()` |
| 218 | `GU89.FFAZ` | func | `(i32) -> (i32)` |
| 219 | `GU89.L3ey` | func | `(i32 i32 i32) -> ()` |
| 220 | `GU89.jk3x` | func | `(i32 i32) -> ()` |
| 221 | `GU89.JBlD` | func | `(i32 i32) -> ()` |
| 222 | `GU89.F92Y` | func | `(i32 i32) -> ()` |
| 223 | `GU89.M8Hm` | func | `(i32 i32) -> ()` |
| 224 | `GU89.MglJ` | func | `(i32 i32) -> (i32)` |
| 225 | `GU89.lLD8` | func | `(i32 i32) -> ()` |
| 226 | `GU89.fIIX` | func | `(i32 i32) -> ()` |
| 227 | `GU89.asyF` | func | `(i32 i32) -> ()` |
| 228 | `GU89.SMhv` | func | `(i32 i32) -> ()` |
| 229 | `GU89.YEQN` | func | `(i32 i32) -> ()` |
| 230 | `GU89.dKb7` | func | `(i32 i32) -> ()` |
| 231 | `GU89.Y4A8` | func | `(i32 i32) -> ()` |
| 232 | `GU89.yuIA` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `GU89.lu8W` | func | `(i32) -> (i32)` |
| 234 | `GU89.Lg88` | func | `(i32) -> ()` |
| 235 | `GU89.CdIi` | func | `(i32 f64) -> ()` |
| 236 | `GU89.v2du` | func | `(i32 i32) -> ()` |
| 237 | `GU89.CZfz` | func | `(i32 i32) -> ()` |
| 238 | `GU89.QxgC` | func | `(i32 i32 i32) -> ()` |
| 239 | `GU89.QT4d` | func | `(i32 i32) -> (i32)` |
| 240 | `GU89.gPUc` | func | `(i32 i32) -> ()` |
| 241 | `GU89.fBvH` | func | `(i32 i32) -> ()` |
| 242 | `GU89.IKjL` | func | `(i32 i32) -> ()` |
| 243 | `GU89.oiEv` | func | `(i32 i32 i32) -> ()` |
| 244 | `GU89.W0I3` | func | `(i32 i32) -> ()` |
| 245 | `GU89.zZ1A` | func | `(i32 i32) -> ()` |
| 246 | `GU89.mvh7` | func | `(i32 i32) -> ()` |
| 247 | `GU89.Ri9J` | func | `(i32 i32 i32) -> ()` |
| 248 | `GU89.kM17` | func | `(i32 i32) -> ()` |
| 249 | `GU89.PQtX` | func | `(i32 i32) -> ()` |
| 250 | `GU89.ACgY` | func | `(i32 i32 i32) -> ()` |
| 251 | `GU89.U9IZ` | func | `(i32 i32) -> (i32)` |
| 252 | `GU89.rJ9z` | func | `(i32 i32) -> ()` |
| 253 | `GU89.Cskh` | func | `(i32 i32 i32) -> ()` |
| 254 | `GU89.siQi` | func | `(i32 i32) -> ()` |
| 255 | `GU89.WsEJ` | func | `(i32 f64) -> ()` |
| 256 | `GU89.vpwl` | func | `(i32 i32) -> ()` |
| 257 | `GU89.Rm0z` | func | `(i32 f64) -> ()` |
| 258 | `GU89.TFGI` | func | `(i32 i32 i32) -> ()` |
| 259 | `GU89.HgwY` | func | `(i32 i32) -> ()` |
| 260 | `GU89.grBG` | func | `(i32 i32 i32) -> ()` |
| 261 | `GU89.mjqZ` | func | `(i32 i32) -> ()` |
| 262 | `GU89.GhcA` | func | `(i32 i32) -> ()` |
| 263 | `GU89.mtje` | func | `(i32 i32) -> ()` |
| 264 | `GU89.hMuZ` | func | `(i32 i32 i32) -> ()` |
| 265 | `GU89.DWmg` | func | `(i32 i32) -> ()` |
| 266 | `GU89.p4y6` | func | `(i32 i32) -> ()` |
| 267 | `GU89.NCxR` | func | `(i32 i32) -> ()` |
| 268 | `GU89.jLUn` | func | `(i32 i32) -> ()` |
| 269 | `GU89.G5VG` | func | `(i32 f32) -> ()` |
| 270 | `GU89.iamV` | func | `(i32 f32) -> ()` |
| 271 | `GU89.ipH5` | func | `(i32 i32) -> ()` |
| 272 | `GU89.QhfW` | func | `(i32 i32) -> ()` |
| 273 | `GU89.lvAj` | func | `(i32 i32) -> ()` |
| 274 | `GU89.P6LH` | func | `(i32 i32) -> ()` |
| 275 | `GU89.Op0f` | func | `(i32 i32) -> ()` |
| 276 | `GU89.YfZn` | func | `(i32 i32) -> ()` |
| 277 | `GU89.XniQ` | func | `(i32 i32) -> ()` |
| 278 | `GU89.QEYg` | func | `(i32 i32) -> ()` |
| 279 | `GU89.KBVc` | func | `(i32 i32) -> ()` |
| 280 | `GU89.Icv2` | func | `(i32 i32) -> ()` |
| 281 | `GU89.Dqxx` | func | `(i32 i32) -> ()` |
| 282 | `GU89.tvlB` | func | `(i32 i32) -> ()` |
| 283 | `GU89.z5QR` | func | `(i32 i32) -> ()` |
| 284 | `GU89.EUQU` | func | `(i32 i32) -> ()` |
| 285 | `GU89.jPFZ` | func | `(i32 i32) -> ()` |
| 286 | `GU89.SmQN` | func | `(i32 i32) -> ()` |
| 287 | `GU89.oGUH` | func | `(i32 i32) -> ()` |
| 288 | `GU89.StVm` | func | `(i32 i32) -> ()` |
| 289 | `GU89.sg5O` | func | `(i32 i32 i32) -> ()` |
| 290 | `GU89.KMlD` | func | `(i32 i32 i32) -> ()` |
| 291 | `GU89.xTcU` | func | `(i32 i32) -> ()` |
| 292 | `GU89.KcXW` | func | `(i32 i32) -> ()` |
| 293 | `GU89.rWPz` | func | `(i32 i32) -> ()` |
| 294 | `GU89.KgIM` | func | `(i32 i32) -> ()` |
| 295 | `GU89.Dl5q` | func | `(i32 i32) -> ()` |
| 296 | `GU89.pMgH` | func | `(i32 i32) -> ()` |
| 297 | `GU89.ULpV` | func | `(i32 i32) -> ()` |
| 298 | `GU89.zOF8` | func | `(i32 i32) -> ()` |
| 299 | `GU89.UHjy` | func | `(i32 i32) -> ()` |
| 300 | `GU89.InSz` | func | `(i32 i32) -> ()` |
| 301 | `GU89.qqSe` | func | `(i32 i32) -> ()` |
| 302 | `GU89.vI4k` | func | `(i32 i32) -> (i32)` |
| 303 | `GU89.vcRq` | func | `(i32 i32) -> ()` |
| 304 | `GU89.yZbe` | func | `(i32 i32 i32) -> ()` |
| 305 | `GU89.Kz9J` | func | `(i32 i32) -> ()` |
| 306 | `GU89.Wu5T` | func | `(i32 i32) -> ()` |
| 307 | `GU89.YViC` | func | `(i32 i32) -> ()` |
| 308 | `GU89.dU2b` | func | `(i32 i32 i32) -> ()` |
| 309 | `GU89.hst7` | func | `(i32 i32) -> (i32)` |
| 310 | `GU89.O9nE` | func | `(i32 i32 i32) -> ()` |
| 311 | `GU89.ztL3` | func | `(i32 i32 i32) -> ()` |
| 312 | `GU89.P1AR` | func | `(i32 i32) -> ()` |
| 313 | `GU89.Dk3K` | func | `(i32 i32) -> ()` |
| 314 | `GU89.QZyn` | func | `(i32 i32) -> ()` |
| 315 | `GU89.y4Kt` | func | `(i32 i32) -> ()` |
| 316 | `GU89.aO9X` | func | `(i32 i32) -> (i32)` |
| 317 | `GU89.Fn3U` | func | `(i32) -> (i32)` |
| 318 | `GU89.l16n` | func | `(i32) -> (i32)` |
| 319 | `GU89.Eytf` | func | `(i32) -> (i32)` |
| 320 | `GU89.PIhA` | func | `(i32) -> (i32)` |
| 321 | `GU89.qm3W` | func | `(i32) -> (i32)` |
| 322 | `GU89.plbr` | func | `(i32) -> (i32)` |
| 323 | `GU89.hlTJ` | func | `(i32) -> (i32)` |
| 324 | `GU89.iqQm` | func | `(i32) -> (i32)` |
| 325 | `GU89.MoNH` | func | `(i32) -> (i32)` |
| 326 | `GU89.h0e5` | func | `(i32) -> (i32)` |
| 327 | `GU89.ID7g` | func | `(i32) -> (i32)` |
| 328 | `GU89.w6TT` | func | `(i32) -> (i32)` |
| 329 | `GU89.FPGi` | func | `(i32) -> (i32)` |
| 330 | `GU89.Me5R` | func | `(i32) -> (i32)` |
| 331 | `GU89.vCJf` | func | `(i32) -> (f64)` |
| 332 | `GU89.G5L7` | func | `(i32) -> (f64)` |
| 333 | `GU89.KAWo` | func | `(i32) -> (i32)` |
| 334 | `GU89.mo3P` | func | `(i32) -> (f64)` |
| 335 | `GU89.BJMa` | func | `(i32) -> (i32)` |
| 336 | `GU89.mXdl` | func | `(i32) -> (i32)` |
| 337 | `GU89.IS1w` | func | `(i32) -> (i32)` |
| 338 | `GU89.shOp` | func | `(i32) -> (i32)` |
| 339 | `GU89.hKmf` | func | `(i32) -> (i32)` |
| 340 | `GU89.eVTh` | func | `(i32) -> (i32)` |
| 341 | `GU89.k53f` | func | `(i32) -> (i32)` |
| 342 | `GU89.g7NB` | func | `(i32) -> (i32)` |
| 343 | `GU89.U5nv` | func | `(i32) -> (i32)` |
| 344 | `GU89.ttiH` | func | `(i32) -> (i32)` |
| 345 | `GU89.u8Bm` | func | `(i32) -> (i32)` |
| 346 | `GU89.DBEw` | func | `(i32) -> (i32)` |
| 347 | `GU89.mR6r` | func | `(i32) -> (i32)` |
| 348 | `GU89.EtAK` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `GU89.MoXz` | func | `() -> (i32)` |
| 350 | `GU89.o9lm` | func | `(i32 i32) -> ()` |
| 351 | `GU89.ICXf` | func | `(i32 i32 i32) -> ()` |
| 352 | `GU89.B9xs` | func | `(i32 i32 i32) -> ()` |
| 353 | `GU89.y1Ck` | func | `(i32 i32) -> (i32)` |
| 354 | `GU89.hgKA` | func | `(i32) -> (i32)` |
| 355 | `GU89.T2B2` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `GU89.I1oa` | func | `(i32) -> ()` |
| 357 | `GU89.uwRi` | func | `(i32) -> (i32)` |
| 358 | `GU89.j8qi` | func | `(i32 i32) -> ()` |
| 359 | `GU89.dZwG` | func | `(i32) -> (i32)` |
| 360 | `GU89.r11a` | func | `(i32) -> (i32)` |
| 361 | `GU89.AAwG` | func | `(i32) -> (i32)` |
| 362 | `GU89.FqBQ` | func | `(i32) -> (i32)` |
| 363 | `GU89.pSqL` | func | `(i32) -> (i32)` |
| 364 | `GU89.OO8G` | func | `(i32 i32) -> ()` |
| 365 | `GU89.mTjf` | func | `(i32 i32) -> ()` |
| 366 | `GU89.xWol` | func | `(i32 i32) -> ()` |
| 367 | `GU89.x8EF` | func | `(i32 i32) -> ()` |
| 368 | `GU89.UAGU` | func | `(i32 i32) -> ()` |
| 369 | `GU89.zBmM` | func | `(i32 i32) -> ()` |
| 370 | `GU89.MkkV` | func | `(i32 i32) -> ()` |
| 371 | `GU89.Rbu7` | func | `(i32 i32 i32) -> ()` |
| 372 | `GU89.WvQJ` | func | `(i32 i32) -> ()` |
| 373 | `GU89.mykl` | func | `(i32 i32) -> (i32)` |
| 374 | `GU89.kDkC` | func | `(i32) -> (i32)` |
| 375 | `GU89.obOz` | func | `(i32) -> (i32)` |
| 376 | `GU89.hL3v` | func | `(i32 i32) -> ()` |
| 377 | `GU89.hPPt` | func | `(i32) -> (i32)` |
| 378 | `GU89.rVVn` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `GU89.eZua` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `GU89.Zymh` | func | `(i32 i32) -> ()` |
| 381 | `GU89.nMK9` | func | `(i32) -> (i32)` |
| 382 | `GU89.A0cw` | func | `(i32) -> (i32)` |
| 383 | `GU89.xtPf` | func | `(i32) -> (i32)` |
| 384 | `GU89.sDoB` | func | `(i32) -> (i32)` |
| 385 | `GU89.EPXv` | func | `(i32) -> (i32)` |
| 386 | `GU89.qibM` | func | `(i32) -> (i32)` |
| 387 | `GU89.bX7M` | func | `(i32 i32) -> ()` |
| 388 | `GU89.MTlt` | func | `(i32 i32) -> (i32)` |
| 389 | `GU89.wmQX` | func | `(i32 i32) -> (i32)` |
| 390 | `GU89.MFVZ` | func | `(i32 i32) -> (i32)` |
| 391 | `GU89.ia5Q` | func | `(i32 i32) -> (i32)` |
| 392 | `GU89.nuyV` | func | `(i32 i32) -> (i32)` |
| 393 | `GU89.V59E` | func | `(i32 i32) -> (i32)` |
| 394 | `GU89.un2M` | func | `(f64) -> (i32)` |
| 395 | `GU89.kQIE` | func | `(i32 i32) -> (i32)` |
| 396 | `GU89.p6wL` | func | `(i32 i32) -> (i32)` |

## Exports

175 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `w8HM` | func | 863 | `(i32 i32) -> (i32)` |
| `WHQP` | func | 1619 | `(i32 f64 f64) -> (i32)` |
| `IABH` | func | 3658 | `(i32) -> ()` |
| `fTXP` | func | 852 | `(i32) -> (i32)` |
| `TLfS` | func | 1624 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Hfy0` | func | 2865 | `(i32) -> (i32)` |
| `Gslu` | func | 3196 | `(i32) -> (i32)` |
| `XKN9` | func | 3605 | `() -> ()` |
| `AWeO` | func | 1549 | `(i32) -> ()` |
| `Sqm3` | func | 2546 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `w6JN` | func | 1428 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `TY4C` | func | 2472 | `(i32 f64) -> (i32)` |
| `f3K9` | func | 2883 | `(i32) -> (i32)` |
| `jgPn` | func | 3469 | `(i32 i32) -> (i32 i32)` |
| `baqK` | func | 3593 | `(i32 i32 i32) -> ()` |
| `Hh4d` | func | 2186 | `(i32 i32) -> (i32)` |
| `uS6S` | func | 3244 | `(i32) -> ()` |
| `P3b5` | func | 2121 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `fZys` | func | 3479 | `(i32) -> (i32 i32)` |
| `VrEQ` | func | 2881 | `(i32) -> (i32)` |
| `FRNn` | func | 3405 | `() -> ()` |
| `RqwG` | func | 2484 | `(i32 i32) -> (i32)` |
| `NPrn` | global | 2 | `` |
| `WeTp` | func | 1462 | `(i32 i32) -> (i32)` |
| `vSWQ` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |
| `QDTK` | func | 3472 | `(i32 i32) -> (i32 i32)` |
| `UIzl` | func | 2969 | `(i32) -> ()` |
| `PizG` | func | 1046 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `rXxv` | func | 1779 | `(i32 f64) -> (f64)` |
| `aP3V` | func | 825 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SiwJ` | func | 553 | `(i32 f64 i32) -> (i32)` |
| `tiWt` | func | 1866 | `(i32 i32) -> ()` |
| `vFJm` | func | 3067 | `(i32 i32) -> ()` |
| `ahvt` | func | 1525 | `(i32 i32) -> (i32)` |
| `FwIa` | func | 2449 | `(i32) -> (i32)` |
| `fitZ` | func | 3695 | `(i32) -> ()` |
| `ADkj` | func | 3498 | `() -> (i32 i32)` |
| `mBlN` | func | 1047 | `(i32 i32) -> (i32)` |
| `U1Ty` | func | 2952 | `() -> (i32)` |
| `fhAl` | func | 2736 | `(i32 i32) -> (i32)` |
| `vzJ4` | func | 892 | `(i32 i32 i32 i32) -> (i32)` |
| `m7KX` | func | 2904 | `(i32 i32) -> ()` |
| `XuPf` | func | 702 | `(i32 i32 i32) -> (i32)` |
| `nHa1` | func | 1646 | `(i32 i32) -> (i32)` |
| `IXLu` | func | 2877 | `(i32) -> ()` |
| `v9WE` | func | 2173 | `(i32 i32) -> ()` |
| `mPqh` | func | 2686 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `mn7m` | func | 2026 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZkYt` | func | 1464 | `(i32 i32 i32) -> ()` |
| `zf2W` | func | 2639 | `(i32 i32) -> ()` |
| `a7FX` | func | 2338 | `(i32 f64) -> (i32)` |
| `USlS` | func | 2198 | `(i32) -> ()` |
| `TYqe` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |
| `DvOz` | func | 2193 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `mSqP` | func | 1511 | `(i32) -> (i32)` |
| `JVTH` | func | 3496 | `() -> (i32 i32)` |
| `s00L` | func | 2375 | `(i32 i32) -> ()` |
| `VrGD` | func | 2989 | `(i32 i32) -> ()` |
| `SB5z` | func | 1685 | `() -> (i32)` |
| `fsUO` | func | 3470 | `(i32 i32) -> (i32 i32)` |
| `gJoF` | func | 3471 | `(i32 i32) -> (i32 i32)` |
| `IUnw` | func | 1618 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QdYY` | func | 2863 | `(i32) -> (i32)` |
| `sAu7` | global | 1 | `` |
| `gL1x` | func | 1924 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Oo2o` | func | 1738 | `(i32 i32 i32 i32) -> (i32)` |
| `sE5X` | func | 3532 | `(i32 i32 i32) -> (i32)` |
| `yq64` | func | 1744 | `(i32 i32) -> (i32)` |
| `e7P4` | func | 1313 | `(i32 i32) -> ()` |
| `vg1A` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `BF4u` | func | 3480 | `(i32) -> (i32 i32)` |
| `n6WD` | func | 1870 | `(i32 f64 f64 f64) -> (i32)` |
| `s8ot` | func | 1435 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `ISih` | func | 3269 | `(i32) -> (i32)` |
| `yt4i` | func | 1911 | `(i32 i32 i32 i32) -> (i32)` |
| `LwUh` | func | 2104 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `It8q` | func | 1789 | `(i32 i32 i32) -> (i32)` |
| `vhNj` | func | 3652 | `() -> (f64)` |
| `sUWI` | func | 1760 | `(i32 i32) -> (i32)` |
| `s1Jx` | func | 913 | `(i32 i32 i32) -> (i32)` |
| `ltfN` | func | 2753 | `(i32 i32 i32 i32) -> (i32)` |
| `F0LF` | func | 2355 | `(i32 f64 f64 f64) -> (i32)` |
| `jpN4` | func | 3484 | `(i32) -> (i32 i32)` |
| `TBAx` | func | 2113 | `() -> (i32)` |
| `WuqY` | func | 2250 | `(i32) -> (i32)` |
| `I408` | func | 2878 | `(i32 i32 i32) -> (i32)` |
| `NRsr` | func | 1690 | `(i32) -> (i32)` |
| `wv5B` | func | 3204 | `(i32) -> (i32)` |
| `Wlac` | func | 2035 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ivXY` | func | 3481 | `(i32) -> (i32 i32)` |
| `cSZR` | func | 2861 | `(i32) -> (i32)` |
| `WSQJ` | func | 1986 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ogaX` | func | 2864 | `(i32) -> (i32)` |
| `MvmF` | func | 1502 | `(i32) -> (i32)` |
| `ni5I` | func | 3468 | `(i32 i32) -> (i32 i32)` |
| `TWrE` | func | 3467 | `(i32 i32) -> (i32 i32)` |
| `ralD` | func | 2901 | `(i32) -> (i32)` |
| `cIKU` | func | 2051 | `(i32 i32) -> (i32)` |
| `sxOA` | func | 1008 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ckTN` | func | 2951 | `(i32) -> ()` |
| `YXKV` | func | 3433 | `(i32 i32 i32 i32) -> (i32)` |
| `g9EG` | func | 1944 | `(i32) -> ()` |
| `T76z` | func | 2609 | `(i32 f64) -> (i32)` |
| `XUjC` | func | 1679 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `memory` | memory | 0 | `` |
| `HYky` | func | 765 | `(i32 i32) -> (i32)` |
| `IQ0a` | func | 2141 | `(i32 i32 i32 i32) -> (i32)` |
| `YQS4` | func | 3233 | `(i32) -> (i32)` |
| `Q1xC` | func | 3222 | `(i32) -> (i32)` |
| `c8MF` | func | 2902 | `(i32) -> (i32)` |
| `K64r` | func | 2269 | `(i32 i32 i32 i32) -> ()` |
| `GBeR` | func | 1484 | `(i32 i32 i32) -> (i32)` |
| `pN0a` | func | 3483 | `(i32) -> (i32 i32)` |
| `IilF` | func | 3680 | `(f64) -> (f64)` |
| `QUL0` | func | 1853 | `(i32 i32) -> (i32)` |
| `ZH5w` | func | 1312 | `(i32 i32) -> (i32)` |
| `h79D` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |
| `qCrA` | func | 2856 | `(i32) -> (f64)` |
| `ozo5` | func | 3439 | `(i32 i32) -> ()` |
| `Yy7i` | func | 898 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `pMMR` | func | 2893 | `(i32 i32) -> (i32)` |
| `MqDg` | func | 1082 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BPaQ` | func | 3085 | `(i32 i32 i32) -> (i32)` |
| `YPyZ` | func | 2785 | `(i32) -> (i32)` |
| `edzJ` | func | 2701 | `(i32 i32) -> (i32)` |
| `jzFK` | func | 2842 | `(i32) -> (i32)` |
| `BHUT` | func | 810 | `(i32 i32) -> (i32)` |
| `YvLA` | func | 2990 | `() -> (i32)` |
| `ieHJ` | func | 3684 | `() -> (i32)` |
| `rCLo` | func | 1429 | `(i32 i32 i32 i32) -> (i32)` |
| `xfYI` | func | 3426 | `(i32 i32) -> (i32)` |
| `HQYQ` | func | 1812 | `(i32 i32 i32 i32) -> (i32)` |
| `YxIF` | func | 2608 | `(i32 i32) -> ()` |
| `l7UD` | func | 2894 | `(i32 i32) -> (i32)` |
| `wZVM` | func | 2892 | `(i32) -> (i32)` |
| `R2vJ` | func | 2698 | `(i32 i32) -> (i32)` |
| `ZoD1` | func | 1777 | `(i32 i32) -> (i32)` |
| `Tn6R` | func | 2268 | `(i32) -> (i32)` |
| `ORPt` | func | 2930 | `(i32 i32) -> ()` |
| `YoJ8` | func | 3497 | `() -> (i32 i32)` |
| `pFjm` | func | 1567 | `(i32 i32 i32) -> (i32)` |
| `MAr2` | func | 3603 | `(i32) -> ()` |
| `lRPU` | func | 2857 | `(i32) -> (i32)` |
| `tZo1` | func | 2862 | `(i32) -> (i32)` |
| `Icbf` | func | 2807 | `(i32) -> (i32)` |
| `h6Wo` | func | 1552 | `(i32 i32) -> (i32)` |
| `I0vK` | func | 3561 | `() -> (i32)` |
| `ilaI` | func | 2310 | `(i32 i32) -> ()` |
| `FxEt` | func | 2699 | `(i32 i32) -> (i32)` |
| `rDG1` | func | 2399 | `(i32 i32) -> (i32)` |
| `EC8N` | func | 2674 | `(i32 i32 i32 i32) -> ()` |
| `Gmtc` | func | 3082 | `(i32 i32) -> ()` |
| `rwwF` | func | 2700 | `(i32 i32) -> (i32)` |
| `cUyE` | func | 3523 | `(i32 i32 i32 i32) -> ()` |
| `pPUk` | func | 1776 | `(i32 i32) -> (i32)` |
| `tYUF` | func | 2841 | `(i32 i32) -> ()` |
| `c4h1` | func | 2882 | `(i32 i32) -> ()` |
| `BKRm` | func | 2521 | `(i32 i32) -> (i32)` |
| `ckU6` | func | 2166 | `(i32 i32 f64 f64 f64) -> ()` |
| `jX5H` | func | 3534 | `(i32 i32 i32) -> ()` |
| `W7V6` | func | 1710 | `(i32 i32 i32 i32) -> ()` |
| `z23Q` | func | 1839 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fwfO` | func | 2860 | `(i32) -> (i32)` |
| `HKjq` | func | 2858 | `(i32) -> (i32)` |
| `xIKR` | func | 2880 | `(i32) -> (i32)` |
| `TWmX` | func | 3466 | `(i32 i32) -> (i32 i32)` |
| `cr9X` | func | 1731 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `E07V` | func | 3482 | `(i32) -> (i32 i32)` |
| `oK4e` | func | 3657 | `(i32) -> (i32)` |
| `bm4L` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |
| `uYDk` | func | 3685 | `() -> (i32)` |
| `mg1k` | func | 2876 | `(i32 i32) -> ()` |
| `nKHb` | func | 2903 | `(i32) -> (i32)` |
| `MaZC` | func | 1066 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `eeAI` | func | 2859 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 894 · max 894
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2503224, `i32` = i32.const 2504148

## Functions

- 3,301 bodies · 4,583,982 code bytes · avg 1.4 KB
- instruction scan: 3,301 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 181 |
| <= 64 bytes | 117 |
| <= 128 bytes | 296 |
| <= 256 bytes | 435 |
| <= 512 bytes | 758 |
| <= 1024 bytes | 674 |
| <= 2048 bytes | 463 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 106 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 198,013 | 89,635 | local.get×26373, i32.const×9887, i32.load×5663, local.set×4875, local.tee×4625 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 108,509 | 52,390 | local.get×14802, i32.const×6177, i32.add×3116, local.set×2967, i32.load×2908 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 100,397 | 44,623 | local.get×13503, i32.const×5481, local.set×2425, i32.load×2104, i32.add×2046 |
| 3 | `(i32 i32 i32) -> ()` | 68 | 35,508 | 15,855 | local.get×4526, i32.const×2181, i32.load×975, i32.add×734, local.tee×707 |
| 4 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,885 | 19,789 | local.get×5151, i32.const×2295, local.tee×1171, i32.add×1057, local.set×1016 |
| 6 | `(i32 i32) -> ()` | 104 | 32,809 | 15,152 | local.get×4210, i32.const×1455, local.set×902, local.tee×821, i32.load×760 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 28,485 | 13,413 | local.get×3876, i32.const×1663, local.set×799, br_if×581, i32.load×566 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 21,569 | 10,227 | local.get×2475, i32.load×1198, i32.const×1089, local.tee×1018, end×767 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,101 | 9,060 | local.get×3343, i32.const×1063, i64.store×948, i32.store×707, i64.const×577 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 21 | `(i32 i32) -> ()` | 96 | 32,051 | 14,958 | local.get×4520, i32.const×1920, i32.add×766, local.set×694, i32.load×677 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 38 | `(i32 i32 i32 i32) -> (i32)` | 176 | 36,626 | 16,335 | local.get×4730, i32.const×1800, local.set×915, i32.load×789, br_if×742 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,008 | 14,584 | local.get×4175, i32.const×2090, i32.add×840, local.set×823, end×645 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 220 | `(i32 i32) -> ()` | 10 | 35,255 | 17,025 | local.get×6033, i32.load×1661, i32.const×1271, end×1078, i32.add×965 |
| 246 | `(i32) -> ()` | 17 | 24,041 | 11,271 | local.get×2815, i32.load×1534, i32.const×1232, local.tee×1038, end×881 |
| 798 | `(i32 i32 i32 i32) -> ()` | 73 | 31,283 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1025 | `(i32 i32) -> (i32)` | 66 | 24,549 | 9,801 | local.get×2970, i32.const×1192, i64.store×651, local.set×491, i32.load×434 |
| 1789 | `(i32 i32) -> (i32)` | 178 | 54,593 | 19,736 | local.get×6603, i32.const×2529, i64.store×1976, i64.load×1096, i64.const×1095 |
| 2233 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2939 | `(i32 i32) -> ()` | 404 | 144,012 | 64,715 | local.get×18558, i32.const×8092, local.set×3855, i32.load×3151, end×2811 |
| 3243 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3265 | `(i32 i32) -> ()` | 146 | 34,294 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
| `local.get` | 613,828 |
| `i32.const` | 258,163 |
| `local.tee` | 112,015 |
| `local.set` | 107,782 |
| `i32.load` | 104,310 |
| `i32.add` | 98,097 |
| `end` | 89,623 |
| `br_if` | 72,153 |
| `i32.store` | 52,460 |
| `block` | 41,975 |
| `i64.store` | 37,850 |
| `i64.const` | 35,815 |
| `call` | 34,572 |
| `if` | 34,456 |
| `i64.load` | 27,992 |
| `i32.sub` | 27,359 |
| `br` | 26,201 |
| `i32.eqz` | 21,780 |
| `select` | 19,412 |
| `i32.and` | 18,759 |
| `i32.load8_u` | 18,515 |
| `i32.shl` | 18,078 |
| `i32.ne` | 17,854 |
| `i32.eq` | 15,772 |
| `i32.store8` | 15,160 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,301/3,301 (degraded: 0)
