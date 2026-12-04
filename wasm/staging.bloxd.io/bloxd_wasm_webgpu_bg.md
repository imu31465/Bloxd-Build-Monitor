# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `03psyh.04fd175c` · analyzed 2026-12-05T02:36:52+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.bb046646cf3e67196ebf.wasm
> 5,634,151 bytes (5.4 MB) · sha256 `ec095a0b640e9faf…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `5a977250f21173b0.12862` → `06aca936ac2aac3c.12862` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,215 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,486,903 (4.3 MB) |
| Total local variables | 34,448 |
| Instructions (scanable bodies) | 2,099,541 |
| Data segments / bytes | 3,666 / 1,098,804 |
| Element segments / entries | 1 / 866 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `06aca936ac2aac3c.12862` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,620 | 187 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,276 | 3215 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,739 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,492,792 | 3215 |
| 11 | data | 1,128,461 | 3666 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `F2PQ.CIRU` | memory | `[128..14648]` |
| 0 | `F2PQ.PBOq` | func | `(i32) -> (i32)` |
| 1 | `F2PQ.Y79v` | func | `(i32) -> (f64)` |
| 2 | `F2PQ.wgmx` | func | `() -> (i32)` |
| 3 | `F2PQ.KvCM` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `F2PQ.Qaog` | func | `(i32) -> ()` |
| 5 | `F2PQ.XrBh` | func | `(i32 i32) -> (i32)` |
| 6 | `F2PQ.GYS6` | func | `(i32) -> (i32)` |
| 7 | `F2PQ.sfEG` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `F2PQ.ggWy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `F2PQ.jtNZ` | func | `(i32) -> (i32)` |
| 10 | `F2PQ.Cys5` | func | `(i32 i32) -> ()` |
| 11 | `F2PQ.fvWl` | func | `(i32 i32) -> ()` |
| 12 | `F2PQ.H1PR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `F2PQ.xmAN` | func | `(i32 i32) -> (i32)` |
| 14 | `F2PQ.yaiX` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `F2PQ.sg79` | func | `(i32) -> (i32)` |
| 16 | `F2PQ.XHL7` | func | `(i32 i32) -> (i32)` |
| 17 | `F2PQ.faOt` | func | `(i32 i32) -> (i32)` |
| 18 | `F2PQ.qmmF` | func | `(i32 i32) -> ()` |
| 19 | `F2PQ.XBLQ` | func | `(i32) -> (i32)` |
| 20 | `F2PQ.RuVE` | func | `(i32) -> (i32)` |
| 21 | `F2PQ.m25R` | func | `(i32) -> (i32)` |
| 22 | `F2PQ.EscI` | func | `(i32 i32) -> (i32)` |
| 23 | `F2PQ.cNiD` | func | `(i32 i32 i32) -> ()` |
| 24 | `F2PQ.bF4R` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `F2PQ.Gp6q` | func | `(i32) -> (i32)` |
| 26 | `F2PQ.CFWN` | func | `(i32) -> (i32)` |
| 27 | `F2PQ.Rspa` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `F2PQ.FOjW` | func | `(i32 i32) -> (i32)` |
| 29 | `F2PQ.TOVg` | func | `(i32 i32) -> ()` |
| 30 | `F2PQ.cNaR` | func | `(i32) -> (i32)` |
| 31 | `F2PQ.NiDZ` | func | `(i32) -> (i32)` |
| 32 | `F2PQ.xYaF` | func | `(i32) -> (i32)` |
| 33 | `F2PQ.lxo0` | func | `(i32) -> (i32)` |
| 34 | `F2PQ.eDwt` | func | `(i32) -> (i32)` |
| 35 | `F2PQ.t0VC` | func | `(i32 i32 i32) -> ()` |
| 36 | `F2PQ.bz4p` | func | `(i32 i32) -> (i32)` |
| 37 | `F2PQ.YWXo` | func | `(i32) -> (i32)` |
| 38 | `F2PQ.EycD` | func | `(i32) -> (i32)` |
| 39 | `F2PQ.NGoW` | func | `(i32) -> ()` |
| 40 | `F2PQ.Nu0e` | func | `(i32) -> (i32)` |
| 41 | `F2PQ.rxZX` | func | `(i32) -> (i32)` |
| 42 | `F2PQ.eM5j` | func | `(i32) -> ()` |
| 43 | `F2PQ.N9lb` | func | `(i32 i32) -> (i32)` |
| 44 | `F2PQ.OPTh` | func | `(i32) -> ()` |
| 45 | `F2PQ.ja05` | func | `(i32 i32) -> ()` |
| 46 | `F2PQ.XcqW` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `F2PQ.y4n1` | func | `(i32) -> ()` |
| 48 | `F2PQ.lVMb` | func | `(i32) -> ()` |
| 49 | `F2PQ.qcKT` | func | `() -> (i32)` |
| 50 | `F2PQ.mWpB` | func | `(i32 i32) -> (i32)` |
| 51 | `F2PQ.ZU5w` | func | `(i32 i32) -> (i32)` |
| 52 | `F2PQ.vzJn` | func | `(i32) -> (i32)` |
| 53 | `F2PQ.tACe` | func | `(i32) -> (i32)` |
| 54 | `F2PQ.D3ZX` | func | `(i32) -> (i32)` |
| 55 | `F2PQ.Ee9h` | func | `(i32) -> (i32)` |
| 56 | `F2PQ.XL8G` | func | `(i32) -> ()` |
| 57 | `F2PQ.gTZv` | func | `(i32 i32) -> (i32)` |
| 58 | `F2PQ.HQ2F` | func | `(i32) -> (i32)` |
| 59 | `F2PQ.ElOS` | func | `(i32 i32) -> ()` |
| 60 | `F2PQ.bv4O` | func | `(i32 i32) -> (i32)` |
| 61 | `F2PQ.PZu8` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `F2PQ.d5oP` | func | `(i32 i32 i32) -> (i32)` |
| 63 | `F2PQ.YFLJ` | func | `(i32 i32 i32) -> ()` |
| 64 | `F2PQ.rjNw` | func | `(i32 i32) -> ()` |
| 65 | `F2PQ.lxOW` | func | `(i32) -> (i32)` |
| 66 | `F2PQ.hGyt` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 67 | `F2PQ.XcrV` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 68 | `F2PQ.x5qa` | func | `(i32) -> ()` |
| 69 | `F2PQ.PvNN` | func | `(i32 i32 i32) -> ()` |
| 70 | `F2PQ.I7zs` | func | `(i32 i32) -> ()` |
| 71 | `F2PQ.G88u` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 72 | `F2PQ.AF0n` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `F2PQ.ZHqX` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 74 | `F2PQ.apon` | func | `(i32 i32 f64) -> ()` |
| 75 | `F2PQ.d82S` | func | `(i32) -> (i32)` |
| 76 | `F2PQ.ThDD` | func | `(i32 i32) -> ()` |
| 77 | `F2PQ.ujO5` | func | `(i32 i32 i32) -> ()` |
| 78 | `F2PQ.WO1t` | func | `(i32 i32 i32 i32) -> ()` |
| 79 | `F2PQ.qbrN` | func | `(i32 i32) -> ()` |
| 80 | `F2PQ.uJBN` | func | `(i32 i32 i32) -> ()` |
| 81 | `F2PQ.G7nZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 82 | `F2PQ.X6Q8` | func | `(i32) -> ()` |
| 83 | `F2PQ.exRa` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 84 | `F2PQ.eqLr` | func | `(i32 i32 i32) -> ()` |
| 85 | `F2PQ.M7dD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `F2PQ.lYfi` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `F2PQ.KenC` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 88 | `F2PQ.BXXN` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 89 | `F2PQ.w8gN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `F2PQ.raKY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 91 | `F2PQ.J7gC` | func | `(i32 i32 i32) -> ()` |
| 92 | `F2PQ.RFI1` | func | `(i32) -> ()` |
| 93 | `F2PQ.DWoF` | func | `(i32) -> (i32)` |
| 94 | `F2PQ.DpMc` | func | `(i32 i32) -> (i32)` |
| 95 | `F2PQ.eTtA` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `F2PQ.Rs6m` | func | `(i32 i32 i32) -> ()` |
| 97 | `F2PQ.ZljN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `F2PQ.Us0w` | func | `() -> (f64)` |
| 99 | `F2PQ.J9cK` | func | `() -> (f64)` |
| 100 | `F2PQ.ARqv` | func | `(i32 i32) -> ()` |
| 101 | `F2PQ.cz1x` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `F2PQ.cM80` | func | `(i32) -> (i32)` |
| 103 | `F2PQ.BE8g` | func | `(i32) -> (i32)` |
| 104 | `F2PQ.Tb0A` | func | `(i32) -> (i32)` |
| 105 | `F2PQ.Y5Ob` | func | `() -> (i32)` |
| 106 | `F2PQ.AFUc` | func | `() -> (i32)` |
| 107 | `F2PQ.RxvP` | func | `() -> (i32)` |
| 108 | `F2PQ.JPqC` | func | `() -> (i32)` |
| 109 | `F2PQ.EVj2` | func | `(i32 i32) -> (i32)` |
| 110 | `F2PQ.I24x` | func | `(i32) -> ()` |
| 111 | `F2PQ.bPY7` | func | `(i32) -> (i32)` |
| 112 | `F2PQ.kN2f` | func | `(i32 i32) -> (i32)` |
| 113 | `F2PQ.XTTH` | func | `() -> (f64)` |
| 114 | `F2PQ.Z6I4` | func | `(i32) -> (i32)` |
| 115 | `F2PQ.OG0t` | func | `(i32 i32) -> ()` |
| 116 | `F2PQ.Ti1I` | func | `(i32 i32) -> ()` |
| 117 | `F2PQ.KJUB` | func | `(i32 i32) -> ()` |
| 118 | `F2PQ.h3nq` | func | `(i32 f32) -> ()` |
| 119 | `F2PQ.G92P` | func | `(i32 f32) -> ()` |
| 120 | `F2PQ.DOJm` | func | `(i32 i32) -> ()` |
| 121 | `F2PQ.em5i` | func | `(i32 i32) -> ()` |
| 122 | `F2PQ.VSdo` | func | `(i32 i32) -> ()` |
| 123 | `F2PQ.GEQf` | func | `(i32 i32) -> ()` |
| 124 | `F2PQ.HpVH` | func | `(i32 i32 i32) -> ()` |
| 125 | `F2PQ.TUq2` | func | `(i32 i32) -> (i32)` |
| 126 | `F2PQ.eCeH` | func | `(i32 i32) -> ()` |
| 127 | `F2PQ.Dupt` | func | `(i32 i32) -> ()` |
| 128 | `F2PQ.ObgQ` | func | `(i32 i32) -> ()` |
| 129 | `F2PQ.QvZP` | func | `(i32 i32) -> ()` |
| 130 | `F2PQ.fWbB` | func | `(i32 f64) -> ()` |
| 131 | `F2PQ.QZNb` | func | `(i32 f64) -> ()` |
| 132 | `F2PQ.aXER` | func | `(i32 i32) -> ()` |
| 133 | `F2PQ.DgLg` | func | `(i32 i32 i32) -> ()` |
| 134 | `F2PQ.qdv4` | func | `(i32 i32) -> ()` |
| 135 | `F2PQ.c1yu` | func | `(i32 i32) -> (i32)` |
| 136 | `F2PQ.JglS` | func | `(i32 i32 i32) -> ()` |
| 137 | `F2PQ.vavn` | func | `(i32 i32 i32) -> ()` |
| 138 | `F2PQ.KfZp` | func | `(i32 i32) -> (i32)` |
| 139 | `F2PQ.h2g6` | func | `(i32 i32) -> (i32)` |
| 140 | `F2PQ.JYFT` | func | `(i32 i32 i32) -> ()` |
| 141 | `F2PQ.L4qV` | func | `(i32 i32 i32) -> ()` |
| 142 | `F2PQ.ID0J` | func | `(i32 i32) -> (i32)` |
| 143 | `F2PQ.gkKm` | func | `(i32) -> (i32)` |
| 144 | `F2PQ.si9s` | func | `(i32) -> (i32)` |
| 145 | `F2PQ.puHg` | func | `(i32 i32) -> ()` |
| 146 | `F2PQ.EGeo` | func | `(i32 i32) -> ()` |
| 147 | `F2PQ.w1wf` | func | `(i32 i32) -> ()` |
| 148 | `F2PQ.sGKb` | func | `(i32 i32) -> ()` |
| 149 | `F2PQ.ciuh` | func | `(i32 i32) -> ()` |
| 150 | `F2PQ.Sr5W` | func | `(i32 i32) -> ()` |
| 151 | `F2PQ.tR8P` | func | `(i32 i32) -> ()` |
| 152 | `F2PQ.aatw` | func | `(i32 f64) -> ()` |
| 153 | `F2PQ.jqLl` | func | `(i32 i32) -> ()` |
| 154 | `F2PQ.Bp02` | func | `(i32 i32) -> ()` |
| 155 | `F2PQ.XIP0` | func | `(i32 i32) -> ()` |
| 156 | `F2PQ.Jmt0` | func | `(i32 i32) -> ()` |
| 157 | `F2PQ.Hofk` | func | `(i32 i32) -> ()` |
| 158 | `F2PQ.efgL` | func | `(i32 i32) -> ()` |
| 159 | `F2PQ.e998` | func | `(i32 i32) -> ()` |
| 160 | `F2PQ.sGbE` | func | `(i32 i32) -> ()` |
| 161 | `F2PQ.IhzJ` | func | `(i32 i32) -> ()` |
| 162 | `F2PQ.CheH` | func | `(i32 i32 i32) -> ()` |
| 163 | `F2PQ.yqHH` | func | `(i32 i32 i32) -> ()` |
| 164 | `F2PQ.YWiG` | func | `(i32 i32) -> (i32)` |
| 165 | `F2PQ.Oa5q` | func | `(i32 i32) -> (i32)` |
| 166 | `F2PQ.GbHJ` | func | `(i32 i32) -> ()` |
| 167 | `F2PQ.ud6l` | func | `(i32 i32) -> ()` |
| 168 | `F2PQ.sqqR` | func | `(i32 f64) -> ()` |
| 169 | `F2PQ.RnyS` | func | `(i32 i32) -> ()` |
| 170 | `F2PQ.Sc8T` | func | `(i32 i32) -> ()` |
| 171 | `F2PQ.lhxl` | func | `(i32 i32) -> ()` |
| 172 | `F2PQ.LKgk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `F2PQ.thkt` | func | `(i32 f64) -> ()` |
| 174 | `F2PQ.Jrrs` | func | `(i32 f64) -> ()` |
| 175 | `F2PQ.zc9H` | func | `(i32 f64) -> ()` |
| 176 | `F2PQ.NAH7` | func | `(i32 f64) -> ()` |
| 177 | `F2PQ.k9jB` | func | `(i32 i32) -> ()` |
| 178 | `F2PQ.swGJ` | func | `(i32 i32) -> ()` |
| 179 | `F2PQ.Zj3J` | func | `(i32 i32) -> ()` |
| 180 | `F2PQ.IFM3` | func | `(i32 i32) -> ()` |
| 181 | `F2PQ.I9op` | func | `(i32 i32) -> ()` |
| 182 | `F2PQ.Twgo` | func | `(i32 i32 i32) -> ()` |
| 183 | `F2PQ.m4TG` | func | `(i32 i32) -> ()` |
| 184 | `F2PQ.kqH4` | func | `(i32 f32) -> ()` |
| 185 | `F2PQ.OrLl` | func | `(i32 i32) -> ()` |
| 186 | `F2PQ.HOSe` | func | `(i32 i32) -> ()` |
| 187 | `F2PQ.rfqk` | func | `(i32 i32) -> ()` |
| 188 | `F2PQ.Lmz7` | func | `(i32 i32) -> ()` |
| 189 | `F2PQ.i01g` | func | `(i32 i32) -> ()` |
| 190 | `F2PQ.NgHp` | func | `(i32 i32) -> ()` |
| 191 | `F2PQ.S5Wb` | func | `(i32 i32) -> ()` |
| 192 | `F2PQ.dqy5` | func | `(i32 i32) -> ()` |
| 193 | `F2PQ.Lykm` | func | `(i32 i32) -> ()` |
| 194 | `F2PQ.eJM3` | func | `(i32 i32) -> ()` |
| 195 | `F2PQ.dKWR` | func | `(i32 i32) -> ()` |
| 196 | `F2PQ.HAhL` | func | `(i32 i32) -> ()` |
| 197 | `F2PQ.oiql` | func | `(i32 i32) -> (i32)` |
| 198 | `F2PQ.Mi65` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `F2PQ.lVhz` | func | `(i32 i32) -> ()` |
| 200 | `F2PQ.gbVq` | func | `(i32 i32 i32) -> ()` |
| 201 | `F2PQ.eGka` | func | `(i32 i32) -> (i32)` |
| 202 | `F2PQ.ppUM` | func | `(i32) -> (i32)` |
| 203 | `F2PQ.tJZv` | func | `(i32 i32) -> ()` |
| 204 | `F2PQ.xDLl` | func | `(i32 i32) -> ()` |
| 205 | `F2PQ.wNTj` | func | `(i32 i32) -> ()` |
| 206 | `F2PQ.opUU` | func | `(i32 i32) -> ()` |
| 207 | `F2PQ.meWE` | func | `(i32 i32) -> ()` |
| 208 | `F2PQ.j04r` | func | `(i32 i32) -> ()` |
| 209 | `F2PQ.D5wd` | func | `(i32 i32) -> ()` |
| 210 | `F2PQ.EAie` | func | `(i32 i32) -> ()` |
| 211 | `F2PQ.hHHL` | func | `(i32) -> (i32)` |
| 212 | `F2PQ.G8O7` | func | `(i32 i32 i32) -> ()` |
| 213 | `F2PQ.J1x7` | func | `(i32 i32) -> ()` |
| 214 | `F2PQ.Tc7Q` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `F2PQ.N88i` | func | `(i32 i32) -> ()` |
| 216 | `F2PQ.ygGy` | func | `(i32) -> ()` |
| 217 | `F2PQ.WzUE` | func | `(i32 i32) -> ()` |
| 218 | `F2PQ.mAAa` | func | `(i32) -> (i32)` |
| 219 | `F2PQ.Y948` | func | `(i32 i32 i32) -> ()` |
| 220 | `F2PQ.lUFk` | func | `(i32 i32) -> ()` |
| 221 | `F2PQ.xnFU` | func | `(i32 i32) -> ()` |
| 222 | `F2PQ.kLlW` | func | `(i32 i32) -> ()` |
| 223 | `F2PQ.NwGO` | func | `(i32 i32) -> ()` |
| 224 | `F2PQ.JT5B` | func | `(i32 i32) -> (i32)` |
| 225 | `F2PQ.eb8v` | func | `(i32 i32) -> ()` |
| 226 | `F2PQ.rTdo` | func | `(i32 i32) -> ()` |
| 227 | `F2PQ.PnYu` | func | `(i32 i32) -> ()` |
| 228 | `F2PQ.nwYu` | func | `(i32 i32) -> ()` |
| 229 | `F2PQ.TVzC` | func | `(i32 i32) -> ()` |
| 230 | `F2PQ.jy5l` | func | `(i32 i32) -> ()` |
| 231 | `F2PQ.Bwp3` | func | `(i32 i32) -> ()` |
| 232 | `F2PQ.xer1` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `F2PQ.x4lI` | func | `(i32) -> (i32)` |
| 234 | `F2PQ.dXgz` | func | `(i32) -> ()` |
| 235 | `F2PQ.kWSE` | func | `(i32 f64) -> ()` |
| 236 | `F2PQ.akZZ` | func | `(i32 i32) -> ()` |
| 237 | `F2PQ.ufLT` | func | `(i32 i32) -> ()` |
| 238 | `F2PQ.yoUJ` | func | `(i32 i32 i32) -> ()` |
| 239 | `F2PQ.Y3mH` | func | `(i32 i32) -> (i32)` |
| 240 | `F2PQ.thci` | func | `(i32 i32) -> ()` |
| 241 | `F2PQ.hIFX` | func | `(i32 i32) -> ()` |
| 242 | `F2PQ.b3ts` | func | `(i32 i32) -> ()` |
| 243 | `F2PQ.Udcb` | func | `(i32 i32 i32) -> ()` |
| 244 | `F2PQ.go0K` | func | `(i32 i32) -> ()` |
| 245 | `F2PQ.jdtf` | func | `(i32 i32) -> ()` |
| 246 | `F2PQ.AJAU` | func | `(i32 i32) -> ()` |
| 247 | `F2PQ.v9Zz` | func | `(i32 i32 i32) -> ()` |
| 248 | `F2PQ.f2gP` | func | `(i32 i32) -> ()` |
| 249 | `F2PQ.FMl0` | func | `(i32 i32) -> ()` |
| 250 | `F2PQ.wyIY` | func | `(i32 i32 i32) -> ()` |
| 251 | `F2PQ.uSSt` | func | `(i32 i32) -> (i32)` |
| 252 | `F2PQ.dH8Q` | func | `(i32 i32) -> ()` |
| 253 | `F2PQ.un8r` | func | `(i32 i32 i32) -> ()` |
| 254 | `F2PQ.z6lg` | func | `(i32 i32) -> ()` |
| 255 | `F2PQ.Vamd` | func | `(i32 f64) -> ()` |
| 256 | `F2PQ.Liad` | func | `(i32 i32) -> ()` |
| 257 | `F2PQ.UCuw` | func | `(i32 f64) -> ()` |
| 258 | `F2PQ.xVk0` | func | `(i32 i32 i32) -> ()` |
| 259 | `F2PQ.LmEx` | func | `(i32 i32) -> ()` |
| 260 | `F2PQ.xJly` | func | `(i32 i32 i32) -> ()` |
| 261 | `F2PQ.z6uK` | func | `(i32 i32) -> ()` |
| 262 | `F2PQ.zP1c` | func | `(i32 i32) -> ()` |
| 263 | `F2PQ.W6sf` | func | `(i32 i32) -> ()` |
| 264 | `F2PQ.J5gA` | func | `(i32 i32 i32) -> ()` |
| 265 | `F2PQ.bJpT` | func | `(i32 i32) -> ()` |
| 266 | `F2PQ.dvSe` | func | `(i32 i32) -> ()` |
| 267 | `F2PQ.zoWD` | func | `(i32 i32) -> ()` |
| 268 | `F2PQ.fhDR` | func | `(i32 i32) -> ()` |
| 269 | `F2PQ.vOXk` | func | `(i32 f32) -> ()` |
| 270 | `F2PQ.lXkS` | func | `(i32 f32) -> ()` |
| 271 | `F2PQ.kimJ` | func | `(i32 i32) -> ()` |
| 272 | `F2PQ.hxI1` | func | `(i32 i32) -> ()` |
| 273 | `F2PQ.q8fU` | func | `(i32 i32) -> ()` |
| 274 | `F2PQ.QxFF` | func | `(i32 i32) -> ()` |
| 275 | `F2PQ.rh21` | func | `(i32 i32) -> ()` |
| 276 | `F2PQ.a8v3` | func | `(i32 i32) -> ()` |
| 277 | `F2PQ.B2dH` | func | `(i32 i32) -> ()` |
| 278 | `F2PQ.JLN3` | func | `(i32 i32) -> ()` |
| 279 | `F2PQ.bRSQ` | func | `(i32 i32) -> ()` |
| 280 | `F2PQ.qGne` | func | `(i32 i32) -> ()` |
| 281 | `F2PQ.O0tS` | func | `(i32 i32) -> ()` |
| 282 | `F2PQ.Jy4s` | func | `(i32 i32) -> ()` |
| 283 | `F2PQ.w61a` | func | `(i32 i32) -> ()` |
| 284 | `F2PQ.SbEv` | func | `(i32 i32) -> ()` |
| 285 | `F2PQ.L6cO` | func | `(i32 i32) -> ()` |
| 286 | `F2PQ.hhq0` | func | `(i32 i32) -> ()` |
| 287 | `F2PQ.OtKz` | func | `(i32 i32) -> ()` |
| 288 | `F2PQ.opi1` | func | `(i32 i32) -> ()` |
| 289 | `F2PQ.ktOW` | func | `(i32 i32 i32) -> ()` |
| 290 | `F2PQ.LnyH` | func | `(i32 i32 i32) -> ()` |
| 291 | `F2PQ.hGmH` | func | `(i32 i32) -> ()` |
| 292 | `F2PQ.wdI1` | func | `(i32 i32) -> ()` |
| 293 | `F2PQ.Q7Ai` | func | `(i32 i32) -> ()` |
| 294 | `F2PQ.YofT` | func | `(i32 i32) -> ()` |
| 295 | `F2PQ.wRN3` | func | `(i32 i32) -> ()` |
| 296 | `F2PQ.iNF3` | func | `(i32 i32) -> ()` |
| 297 | `F2PQ.GruH` | func | `(i32 i32) -> ()` |
| 298 | `F2PQ.SAzu` | func | `(i32 i32) -> ()` |
| 299 | `F2PQ.I5tI` | func | `(i32 i32) -> ()` |
| 300 | `F2PQ.O7Rx` | func | `(i32 i32) -> ()` |
| 301 | `F2PQ.vAc2` | func | `(i32 i32) -> ()` |
| 302 | `F2PQ.Rskq` | func | `(i32 i32) -> (i32)` |
| 303 | `F2PQ.Xulv` | func | `(i32 i32) -> ()` |
| 304 | `F2PQ.Y4hc` | func | `(i32 i32 i32) -> ()` |
| 305 | `F2PQ.l6FV` | func | `(i32 i32) -> ()` |
| 306 | `F2PQ.ccrz` | func | `(i32 i32) -> ()` |
| 307 | `F2PQ.YOLw` | func | `(i32 i32) -> ()` |
| 308 | `F2PQ.sKIU` | func | `(i32 i32 i32) -> ()` |
| 309 | `F2PQ.pSIE` | func | `(i32 i32) -> (i32)` |
| 310 | `F2PQ.Sm4L` | func | `(i32 i32 i32) -> ()` |
| 311 | `F2PQ.BUlx` | func | `(i32 i32 i32) -> ()` |
| 312 | `F2PQ.QYdL` | func | `(i32 i32) -> ()` |
| 313 | `F2PQ.QtOe` | func | `(i32 i32) -> ()` |
| 314 | `F2PQ.szLJ` | func | `(i32 i32) -> ()` |
| 315 | `F2PQ.urd5` | func | `(i32 i32) -> ()` |
| 316 | `F2PQ.RKZ8` | func | `(i32 i32) -> (i32)` |
| 317 | `F2PQ.kb5q` | func | `(i32) -> (i32)` |
| 318 | `F2PQ.Pj40` | func | `(i32) -> (i32)` |
| 319 | `F2PQ.ob96` | func | `(i32) -> (i32)` |
| 320 | `F2PQ.DWcx` | func | `(i32) -> (i32)` |
| 321 | `F2PQ.gFhx` | func | `(i32) -> (i32)` |
| 322 | `F2PQ.qcxk` | func | `(i32) -> (i32)` |
| 323 | `F2PQ.pCTk` | func | `(i32) -> (i32)` |
| 324 | `F2PQ.lmpu` | func | `(i32) -> (i32)` |
| 325 | `F2PQ.tpxU` | func | `(i32) -> (i32)` |
| 326 | `F2PQ.pZDL` | func | `(i32) -> (i32)` |
| 327 | `F2PQ.IrVS` | func | `(i32) -> (i32)` |
| 328 | `F2PQ.a5ne` | func | `(i32) -> (i32)` |
| 329 | `F2PQ.nksO` | func | `(i32) -> (i32)` |
| 330 | `F2PQ.KsqR` | func | `(i32) -> (i32)` |
| 331 | `F2PQ.YnJb` | func | `(i32) -> (f64)` |
| 332 | `F2PQ.HEhi` | func | `(i32) -> (f64)` |
| 333 | `F2PQ.MCiT` | func | `(i32) -> (i32)` |
| 334 | `F2PQ.ru1K` | func | `(i32) -> (f64)` |
| 335 | `F2PQ.I92s` | func | `(i32) -> (i32)` |
| 336 | `F2PQ.IfzM` | func | `(i32) -> (i32)` |
| 337 | `F2PQ.tm1v` | func | `(i32) -> (i32)` |
| 338 | `F2PQ.LkvV` | func | `(i32) -> (i32)` |
| 339 | `F2PQ.apJL` | func | `(i32) -> (i32)` |
| 340 | `F2PQ.hXSn` | func | `(i32) -> (i32)` |
| 341 | `F2PQ.dspC` | func | `(i32) -> (i32)` |
| 342 | `F2PQ.rsZa` | func | `(i32) -> (i32)` |
| 343 | `F2PQ.EHnf` | func | `(i32) -> (i32)` |
| 344 | `F2PQ.Msl9` | func | `(i32) -> (i32)` |
| 345 | `F2PQ.H33C` | func | `(i32) -> (i32)` |
| 346 | `F2PQ.n5xr` | func | `(i32) -> (i32)` |
| 347 | `F2PQ.kOJf` | func | `(i32) -> (i32)` |
| 348 | `F2PQ.T5Os` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `F2PQ.TY2Q` | func | `() -> (i32)` |
| 350 | `F2PQ.ijiM` | func | `(i32 i32) -> ()` |
| 351 | `F2PQ.rw3E` | func | `(i32 i32 i32) -> ()` |
| 352 | `F2PQ.frIE` | func | `(i32 i32 i32) -> ()` |
| 353 | `F2PQ.HHKN` | func | `(i32 i32) -> (i32)` |
| 354 | `F2PQ.qnJg` | func | `(i32) -> (i32)` |
| 355 | `F2PQ.xJEd` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `F2PQ.s6eq` | func | `(i32) -> ()` |
| 357 | `F2PQ.Hu3l` | func | `(i32) -> (i32)` |
| 358 | `F2PQ.C2D4` | func | `(i32 i32) -> ()` |
| 359 | `F2PQ.C2Os` | func | `(i32) -> (i32)` |
| 360 | `F2PQ.SBFb` | func | `(i32) -> (i32)` |
| 361 | `F2PQ.Q6Nh` | func | `(i32) -> (i32)` |
| 362 | `F2PQ.YGNw` | func | `(i32) -> (i32)` |
| 363 | `F2PQ.aOSL` | func | `(i32) -> (i32)` |
| 364 | `F2PQ.FUIk` | func | `(i32 i32) -> ()` |
| 365 | `F2PQ.TFPg` | func | `(i32 i32) -> ()` |
| 366 | `F2PQ.Suvh` | func | `(i32 i32) -> ()` |
| 367 | `F2PQ.JnYs` | func | `(i32 i32) -> ()` |
| 368 | `F2PQ.B9kI` | func | `(i32 i32) -> ()` |
| 369 | `F2PQ.wt7E` | func | `(i32 i32) -> ()` |
| 370 | `F2PQ.P6ta` | func | `(i32 i32) -> ()` |
| 371 | `F2PQ.OIXc` | func | `(i32 i32 i32) -> ()` |
| 372 | `F2PQ.GVTr` | func | `(i32 i32) -> ()` |
| 373 | `F2PQ.Hosq` | func | `(i32 i32) -> (i32)` |
| 374 | `F2PQ.lS2f` | func | `(i32) -> (i32)` |
| 375 | `F2PQ.vKYD` | func | `(i32) -> (i32)` |
| 376 | `F2PQ.nmpl` | func | `(i32 i32) -> ()` |
| 377 | `F2PQ.jTjt` | func | `(i32) -> (i32)` |
| 378 | `F2PQ.ufKN` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `F2PQ.TWkh` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `F2PQ.iOwf` | func | `(i32 i32) -> ()` |
| 381 | `F2PQ.foLf` | func | `(i32) -> (i32)` |
| 382 | `F2PQ.JnJb` | func | `(i32) -> (i32)` |
| 383 | `F2PQ.CzCX` | func | `(i32) -> (i32)` |
| 384 | `F2PQ.WKxR` | func | `(i32) -> (i32)` |
| 385 | `F2PQ.DVcv` | func | `(i32) -> (i32)` |
| 386 | `F2PQ.NL5u` | func | `(i32) -> (i32)` |
| 387 | `F2PQ.dmVh` | func | `(i32 i32) -> ()` |
| 388 | `F2PQ.Xz3x` | func | `(i32 i32) -> (i32)` |
| 389 | `F2PQ.zcxh` | func | `(i32 i32) -> (i32)` |
| 390 | `F2PQ.mpAD` | func | `(i32 i32) -> (i32)` |
| 391 | `F2PQ.twxL` | func | `(i32 i32) -> (i32)` |
| 392 | `F2PQ.xJZR` | func | `(i32 i32) -> (i32)` |
| 393 | `F2PQ.ZkLX` | func | `(i32 i32) -> (i32)` |
| 394 | `F2PQ.GF0e` | func | `(f64) -> (i32)` |
| 395 | `F2PQ.hq1u` | func | `(i32 i32) -> (i32)` |
| 396 | `F2PQ.wHEH` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `NvIl` | func | 3404 | `(i32) -> (i32 i32)` |
| `AHeU` | func | 1523 | `(i32 i32) -> (i32)` |
| `qi8w` | func | 1585 | `(i32 f64 f64) -> (i32)` |
| `XDBJ` | func | 3390 | `(i32 i32) -> (i32 i32)` |
| `meGs` | func | 1584 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `BOTq` | func | 1069 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dXXk` | func | 2254 | `(i32 i32) -> ()` |
| `mT20` | func | 3007 | `(i32 i32) -> ()` |
| `YWxR` | func | 3418 | `() -> (i32 i32)` |
| `auFX` | func | 2390 | `(i32) -> (i32)` |
| `bnZ2` | func | 1408 | `(i32 i32 i32 i32) -> (i32)` |
| `PvmQ` | func | 3155 | `(i32) -> (i32)` |
| `yBXu` | func | 3450 | `(i32 i32 i32) -> (i32)` |
| `QKth` | func | 2774 | `(i32 i32) -> ()` |
| `Ip6S` | func | 1414 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `p4X9` | func | 2814 | `(i32) -> (i32)` |
| `RwEB` | func | 3416 | `() -> (i32 i32)` |
| `xmwc` | func | 760 | `(i32 i32) -> (i32)` |
| `LOng` | func | 549 | `(i32 f64 i32) -> (i32)` |
| `V6PK` | func | 2898 | `(i32) -> ()` |
| `RPL8` | func | 1896 | `(i32) -> ()` |
| `eryP` | func | 3359 | `(i32 i32) -> ()` |
| `wjWj` | func | 3389 | `(i32 i32) -> (i32 i32)` |
| `MNmM` | func | 2793 | `(i32) -> (i32)` |
| `znbA` | func | 1823 | `(i32 i32) -> ()` |
| `ATvm` | func | 1938 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `jLfJ` | func | 3479 | `() -> (i32)` |
| `roJy` | func | 1643 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `zxwN` | func | 887 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xieH` | func | 3386 | `(i32 i32) -> (i32 i32)` |
| `vTIe` | func | 2794 | `(i32) -> (i32)` |
| `QcPU` | func | 3567 | `() -> (f64)` |
| `O5xO` | func | 2816 | `(i32) -> (i32)` |
| `fKpg` | func | 1979 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RQqU` | func | 1696 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YaFy` | func | 2548 | `(i32 f64) -> (i32)` |
| `XU2K` | func | 3594 | `(f64) -> (f64)` |
| `mjdD` | func | 2825 | `(i32 i32) -> (i32)` |
| `wFgn` | func | 2789 | `(i32) -> (i32)` |
| `k2pp` | func | 1740 | `(i32 i32) -> (i32)` |
| `hJCV` | func | 2720 | `(i32) -> (i32)` |
| `YEG5` | func | 2213 | `(i32) -> (i32)` |
| `koG3` | func | 1497 | `(i32 i32) -> (i32)` |
| `QslU` | func | 2547 | `(i32 i32) -> ()` |
| `lG1K` | func | 2214 | `(i32 i32 i32 i32) -> ()` |
| `P0eO` | func | 2638 | `(i32 i32) -> (i32)` |
| `uBzC` | func | 2791 | `(i32) -> (i32)` |
| `wgaH` | func | 2319 | `(i32 i32) -> ()` |
| `iCVz` | func | 2796 | `(i32) -> (i32)` |
| `FH11` | func | 2142 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `ot5r` | func | 3452 | `(i32 i32 i32) -> ()` |
| `K8N4` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `lyMy` | func | 2637 | `(i32 i32) -> (i32)` |
| `LZrk` | func | 2125 | `(i32 i32) -> ()` |
| `IZwe` | func | 1476 | `(i32) -> (i32)` |
| `j4vS` | func | 3118 | `(i32) -> (i32)` |
| `NP0L` | func | 903 | `(i32 i32 i32) -> (i32)` |
| `vKH5` | func | 2690 | `(i32 i32 i32 i32) -> (i32)` |
| `CH3V` | func | 2412 | `(i32 f64) -> (i32)` |
| `memory` | memory | 0 | `` |
| `R4mg` | func | 2057 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `UyC2` | func | 2883 | `() -> (i32)` |
| `D0bp` | func | 2882 | `(i32) -> ()` |
| `leyh` | func | 2809 | `(i32 i32) -> ()` |
| `t4q5` | func | 3572 | `(i32) -> ()` |
| `cnAo` | func | 3520 | `(i32) -> ()` |
| `lYVe` | func | 3346 | `(i32 i32) -> (i32)` |
| `Y6XN` | func | 3191 | `(i32) -> (i32)` |
| `WwSA` | func | 2920 | `() -> (i32)` |
| `loMf` | func | 2824 | `(i32) -> (i32)` |
| `dxt5` | func | 1296 | `(i32 i32) -> ()` |
| `RTiy` | func | 2661 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `BkGN` | func | 804 | `(i32 i32) -> (i32)` |
| `QAxv` | func | 3417 | `() -> (i32 i32)` |
| `wEZ7` | func | 1358 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xSos` | func | 2136 | `(i32 i32) -> (i32)` |
| `e9rU` | func | 2810 | `(i32) -> ()` |
| `QGd8` | func | 2788 | `(i32) -> (f64)` |
| `BSNs` | func | 1754 | `(i32 i32 i32) -> (i32)` |
| `KkYK` | func | 1459 | `(i32 i32 i32) -> ()` |
| `PtaY` | func | 3399 | `(i32) -> (i32 i32)` |
| `oJN9` | func | 3522 | `() -> ()` |
| `zQfh` | func | 1827 | `(i32 f64 f64 f64) -> (i32)` |
| `df3W` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Jojp` | func | 1055 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `dSTz` | func | 1295 | `(i32 i32) -> (i32)` |
| `Ifa7` | func | 2074 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `pVHt` | func | 2299 | `(i32 f64 f64 f64) -> (i32)` |
| `y0nm` | func | 3402 | `(i32) -> (i32 i32)` |
| `Onpv` | func | 3325 | `() -> ()` |
| `qQW3` | func | 3388 | `(i32 i32) -> (i32 i32)` |
| `bcrf` | func | 3391 | `(i32 i32) -> (i32 i32)` |
| `ypyY` | func | 2423 | `(i32 i32) -> (i32)` |
| `UUeg` | func | 2835 | `(i32) -> (i32)` |
| `fT4Y` | func | 3510 | `(i32 i32 i32) -> ()` |
| `jyTT` | func | 1702 | `(i32 i32 i32 i32) -> (i32)` |
| `j9WK` | func | 3441 | `(i32 i32 i32 i32) -> ()` |
| `HQFU` | func | 882 | `(i32 i32 i32 i32) -> (i32)` |
| `UdaC` | func | 3400 | `(i32) -> (i32 i32)` |
| `rGCm` | func | 3609 | `(i32) -> ()` |
| `tgSu` | func | 2833 | `(i32) -> (i32)` |
| `CJ3l` | func | 3353 | `(i32 i32 i32 i32) -> (i32)` |
| `VPJt` | func | 2636 | `(i32 i32) -> (i32)` |
| `obCp` | func | 1741 | `(i32 i32) -> (i32)` |
| `TYS5` | func | 1709 | `(i32 i32) -> (i32)` |
| `KIDk` | func | 2282 | `(i32 f64) -> (i32)` |
| `t3oq` | func | 2462 | `(i32 i32) -> (i32)` |
| `iFwh` | func | 1743 | `(i32 f64) -> (f64)` |
| `ehfT` | func | 3144 | `(i32) -> (i32)` |
| `MPx5` | func | 819 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RT00` | func | 2092 | `(i32 i32 i32 i32) -> (i32)` |
| `YUE6` | func | 1614 | `(i32 i32) -> (i32)` |
| `uWyu` | global | 2 | `` |
| `L44p` | func | 2992 | `(i32 i32) -> ()` |
| `R6W8` | func | 2775 | `(i32) -> (i32)` |
| `R7Xf` | func | 1591 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `s4WY` | func | 1866 | `(i32 i32 i32 i32) -> (i32)` |
| `zfec` | func | 2919 | `(i32 i32) -> ()` |
| `Msjm` | func | 2862 | `(i32 i32) -> ()` |
| `cR0K` | func | 3599 | `() -> (i32)` |
| `GYX9` | func | 1439 | `(i32 i32) -> (i32)` |
| `JJjo` | func | 3571 | `(i32) -> (i32)` |
| `d7zO` | func | 3387 | `(i32 i32) -> (i32 i32)` |
| `hFcV` | func | 3598 | `() -> (i32)` |
| `I8nL` | func | 3378 | `(i32 i32 i32) -> (i32 i32)` |
| `ULDR` | func | 1458 | `(i32 i32 i32) -> (i32)` |
| `Lgsk` | func | 696 | `(i32 i32 i32) -> (i32)` |
| `Mt8v` | func | 2613 | `(i32 i32 i32 i32) -> ()` |
| `nT2U` | func | 1723 | `(i32 i32) -> (i32)` |
| `tRUO` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `Esz5` | func | 3392 | `(i32 i32) -> (i32 i32)` |
| `l01P` | func | 2790 | `(i32) -> (i32)` |
| `SpNH` | func | 3127 | `(i32) -> (i32)` |
| `B3Wh` | func | 1484 | `(i32) -> (i32)` |
| `utFm` | func | 1810 | `(i32 i32) -> (i32)` |
| `eaYK` | func | 2675 | `(i32 i32) -> (i32)` |
| `ehIv` | func | 1521 | `(i32) -> ()` |
| `bGKr` | func | 2797 | `(i32) -> (i32)` |
| `hjSY` | func | 3403 | `(i32) -> (i32 i32)` |
| `dqhe` | func | 2001 | `(i32 i32) -> (i32)` |
| `X5v2` | func | 2118 | `(i32 i32 f64 f64 f64) -> ()` |
| `Z7ux` | func | 1774 | `(i32 i32 i32 i32) -> (i32)` |
| `xqyf` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `OIQC` | func | 3166 | `(i32) -> ()` |
| `gNzk` | func | 997 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `WCJG` | func | 2195 | `(i32) -> (i32)` |
| `p9Mp` | func | 1407 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `EbEK` | func | 1675 | `(i32 i32 i32 i32) -> ()` |
| `OxC7` | func | 1987 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dbN0` | func | 2826 | `(i32 i32) -> (i32)` |
| `xWDG` | global | 1 | `` |
| `Ooc3` | func | 1537 | `(i32 i32 i32) -> (i32)` |
| `RR5o` | func | 852 | `(i32 i32) -> (i32)` |
| `JQoT` | func | 2813 | `(i32) -> (i32)` |
| `phj4` | func | 3401 | `(i32) -> (i32 i32)` |
| `FtFB` | func | 1035 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `CS4y` | func | 2792 | `(i32) -> (i32)` |
| `ks8o` | func | 2741 | `(i32) -> (i32)` |
| `DB1O` | func | 2834 | `(i32) -> (i32)` |
| `U7Jb` | func | 1036 | `(i32 i32) -> (i32)` |
| `d3Xd` | func | 2343 | `(i32 i32) -> (i32)` |
| `xUdl` | func | 2067 | `() -> (i32)` |
| `vrIR` | func | 2578 | `(i32 i32) -> ()` |
| `tpBF` | func | 2149 | `(i32) -> ()` |
| `phNa` | func | 2815 | `(i32 i32) -> ()` |
| `PIM7` | func | 1655 | `(i32) -> (i32)` |
| `jTw3` | func | 2635 | `(i32 i32) -> (i32)` |
| `wMsp` | func | 843 | `(i32) -> (i32)` |
| `tp7g` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `Impv` | func | 2795 | `(i32) -> (i32)` |
| `HfM6` | func | 725 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RrsM` | func | 1651 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 867 · max 867
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2309688, `i32` = i32.const 2310308

## Functions

- 3,215 bodies · 4,486,903 code bytes · avg 1.4 KB
- instruction scan: 3,215 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 115 |
| <= 128 bytes | 292 |
| <= 256 bytes | 421 |
| <= 512 bytes | 741 |
| <= 1024 bytes | 646 |
| <= 2048 bytes | 450 |
| <= 4096 bytes | 196 |
| <= 8192 bytes | 104 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,511 | 88,799 | local.get×26175, i32.const×9876, i32.load×5643, local.set×4875, local.tee×4575 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 152 | 108,586 | 52,402 | local.get×14796, i32.const×6193, i32.add×3117, local.set×2979, i32.load×2902 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 93,079 | 41,635 | local.get×12616, i32.const×5242, local.set×2310, i32.load×2014, i32.add×1970 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32 i32) -> ()` | 66 | 33,932 | 15,086 | local.get×4340, i32.const×2064, i32.load×944, i32.add×684, local.tee×671 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 41,623 | 19,707 | local.get×5136, i32.const×2290, local.tee×1175, i32.add×1056, local.set×993 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 24,520 | 11,581 | local.get×3372, i32.const×1412, local.set×676, i32.load×513, br_if×510 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,379 | 8,428 | local.get×3135, i32.const×974, i64.store×913, i32.store×655, i64.const×546 |
| 21 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 22 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 30,384 | 14,278 | local.get×4096, i32.const×2061, i32.add×825, local.set×803, end×633 |
| 58 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,349 | 10,834 | local.get×3280, i32.const×1106, local.set×626, i32.load×542, br_if×488 |
| 77 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,599 | 13,059 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×672 |
| 216 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 239 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 784 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1069 | `(i32 i32) -> (i32)` | 45 | 22,188 | 8,548 | local.get×2691, i32.const×989, i64.store×623, i32.load×411, local.set×395 |
| 1739 | `(i32 i32) -> (i32)` | 180 | 53,833 | 19,510 | local.get×6499, i32.const×2535, i64.store×1917, i64.const×1072, i64.load×1060 |
| 2172 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2860 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 3159 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3179 | `(i32 i32) -> ()` | 146 | 34,395 | 15,285 | local.get×4287, i32.const×1996, local.set×814, local.tee×744, i32.add×689 |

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
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
ue:keydownkeyupmousedownmouseuptouchstarttouchendotherMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyA
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
targetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(transparentaliceblueantiquewhitea
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
R8UnormR8SnormR8UintR8SintR16UintR16SintR16UnormR16SnormR16FloatRg8UnormRg8SnormRg8UintRg8SintR32UintR32SintR32FloatRg16UintRg16SintRg16UnormRg16SnormRg16FloatRgba8UnormRgba8UnormSrgbRgba8SnormRgba8Ui
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 601,108 |
| `i32.const` | 252,666 |
| `local.tee` | 109,821 |
| `local.set` | 105,796 |
| `i32.load` | 102,482 |
| `i32.add` | 96,452 |
| `end` | 87,784 |
| `br_if` | 70,454 |
| `i32.store` | 51,621 |
| `block` | 41,061 |
| `i64.store` | 36,954 |
| `i64.const` | 34,969 |
| `if` | 33,780 |
| `call` | 33,717 |
| `i64.load` | 27,382 |
| `i32.sub` | 26,788 |
| `br` | 25,755 |
| `i32.eqz` | 21,228 |
| `select` | 18,736 |
| `i32.and` | 18,262 |
| `i32.shl` | 17,746 |
| `i32.load8_u` | 17,589 |
| `i32.ne` | 17,420 |
| `i32.eq` | 15,369 |
| `i32.store8` | 14,738 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,215/3,215 (degraded: 0)
