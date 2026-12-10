# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `b4ruis.e87503e6` · analyzed 2026-12-11T03:19:48+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.5d20af4fa0f1363e2d16.wasm
> 6,353,440 bytes (6.1 MB) · sha256 `90386e8b168c15dc…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `efa74cffeace2506.11562` → `aa424443b0a3c4d5.11562` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,169 / 304 |
| Exports / imports | 172 / 305 |
| Code bytes (function bodies) | 4,379,899 (4.2 MB) |
| Total local variables | 33,702 |
| Instructions (scanable bodies) | 2,051,437 |
| Data segments / bytes | 5,872 / 1,908,763 |
| Element segments / entries | 1 / 793 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `aa424443b0a3c4d5.11562` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,626 | 189 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,232 | 3169 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,593 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,385,731 | 3169 |
| 11 | data | 1,956,111 | 5872 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `rsh8.zlhk` | memory | `[128..14648]` |
| 0 | `rsh8.QpTS` | func | `(i32) -> (f64)` |
| 1 | `rsh8.FFtH` | func | `(i32) -> (i32)` |
| 2 | `rsh8.zUCZ` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `rsh8.HyTS` | func | `(i32) -> (i32)` |
| 4 | `rsh8.yKq8` | func | `(i32) -> ()` |
| 5 | `rsh8.EbHO` | func | `(i32 i32) -> ()` |
| 6 | `rsh8.SoCs` | func | `(i32 i32) -> ()` |
| 7 | `rsh8.SVxa` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `rsh8.cI1I` | func | `(i32 i32) -> (i32)` |
| 9 | `rsh8.l1rA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `rsh8.Mz9u` | func | `(i32 i32) -> (i32)` |
| 11 | `rsh8.CBLR` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `rsh8.YXCO` | func | `(i32) -> (i32)` |
| 13 | `rsh8.TMyz` | func | `(i32 i32) -> (i32)` |
| 14 | `rsh8.Zk4E` | func | `(i32 i32) -> (i32)` |
| 15 | `rsh8.fJEK` | func | `(i32 i32) -> ()` |
| 16 | `rsh8.SFfu` | func | `(i32) -> (i32)` |
| 17 | `rsh8.X5Ms` | func | `(i32) -> (i32)` |
| 18 | `rsh8.relK` | func | `(i32) -> (i32)` |
| 19 | `rsh8.n1Uh` | func | `(i32) -> ()` |
| 20 | `rsh8.D7kH` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `rsh8.LdRF` | func | `(i32) -> ()` |
| 22 | `rsh8.hZOK` | func | `(i32 i32) -> ()` |
| 23 | `rsh8.dwlq` | func | `(i32 i32) -> ()` |
| 24 | `rsh8.vZTq` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `rsh8.b1zV` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `rsh8.l16l` | func | `(i32 i32) -> (i32)` |
| 27 | `rsh8.wyKM` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `rsh8.yowK` | func | `(i32) -> (i32)` |
| 29 | `rsh8.LXdF` | func | `(i32 i32) -> ()` |
| 30 | `rsh8.yq8j` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `rsh8.QCxL` | func | `(i32) -> (i32)` |
| 32 | `rsh8.d3qW` | func | `(i32) -> (i32)` |
| 33 | `rsh8.kun1` | func | `(i32) -> (i32)` |
| 34 | `rsh8.PEfQ` | func | `(i32 i32) -> (i32)` |
| 35 | `rsh8.HmQG` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `rsh8.KYGj` | func | `(i32) -> (i32)` |
| 37 | `rsh8.B5BD` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `rsh8.Ewbq` | func | `(i32) -> (i32)` |
| 39 | `rsh8.CkZ3` | func | `(i32 i32) -> ()` |
| 40 | `rsh8.dpPu` | func | `(i32 i32) -> (i32)` |
| 41 | `rsh8.rrzb` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `rsh8.XGIU` | func | `(i32) -> (i32)` |
| 43 | `rsh8.lRJU` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `rsh8.kDgM` | func | `() -> (f64)` |
| 45 | `rsh8.ZWNM` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `rsh8.uw3p` | func | `() -> (i32)` |
| 47 | `rsh8.dela` | func | `(i32) -> ()` |
| 48 | `rsh8.tbET` | func | `(i32 i32 i32) -> ()` |
| 49 | `rsh8.e7B2` | func | `(i32 i32 i32 i32) -> ()` |
| 50 | `rsh8.lEUC` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `rsh8.AG0C` | func | `(i32 i32) -> ()` |
| 52 | `rsh8.aRKP` | func | `(i32 i32) -> ()` |
| 53 | `rsh8.qNA0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `rsh8.llTG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `rsh8.Hr5Z` | func | `(i32 f32 f32) -> ()` |
| 56 | `rsh8.DHPj` | func | `(i32 f32 f32) -> ()` |
| 57 | `rsh8.jkFo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `rsh8.XpcG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `rsh8.Byg2` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `rsh8.si3g` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `rsh8.dEox` | func | `(i32 i32 i32) -> ()` |
| 62 | `rsh8.PaK9` | func | `(i32 i32 i32) -> ()` |
| 63 | `rsh8.Qc4c` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `rsh8.ieER` | func | `(i32 i32 i32) -> ()` |
| 65 | `rsh8.mNHU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `rsh8.gYFQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `rsh8.z7Xd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `rsh8.rn9e` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `rsh8.NW4f` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `rsh8.rFR0` | func | `(i32) -> (i32)` |
| 71 | `rsh8.h9Pp` | func | `(i32) -> ()` |
| 72 | `rsh8.ouF0` | func | `(i32) -> ()` |
| 73 | `rsh8.HNF8` | func | `(i32) -> ()` |
| 74 | `rsh8.VAhL` | func | `(i32) -> (i32)` |
| 75 | `rsh8.bNpC` | func | `(i32 i32) -> (i32)` |
| 76 | `rsh8.yrc5` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `rsh8.G70W` | func | `(i32 i32 i32) -> ()` |
| 78 | `rsh8.TtLn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `rsh8.EoNp` | func | `() -> (f64)` |
| 80 | `rsh8.r6b4` | func | `() -> (f64)` |
| 81 | `rsh8.ZOY4` | func | `(i32 i32) -> ()` |
| 82 | `rsh8.XJJJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `rsh8.WpXW` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `rsh8.DicU` | func | `(i32 i32 i32) -> ()` |
| 85 | `rsh8.czYz` | func | `(i32 i32 i32) -> ()` |
| 86 | `rsh8.t5xJ` | func | `(i32 i32) -> ()` |
| 87 | `rsh8.xLXM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `rsh8.adrn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `rsh8.ps78` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `rsh8.KFRl` | func | `(i32 i32) -> ()` |
| 91 | `rsh8.unDZ` | func | `(i32 i32) -> ()` |
| 92 | `rsh8.AVr4` | func | `(i32) -> (i32)` |
| 93 | `rsh8.Sjb2` | func | `(i32 i32 i32) -> ()` |
| 94 | `rsh8.bMG8` | func | `(i32 i32 i32) -> ()` |
| 95 | `rsh8.GoV5` | func | `(i32) -> (i32)` |
| 96 | `rsh8.IP1m` | func | `(i32) -> (i32)` |
| 97 | `rsh8.fZ9B` | func | `(i32 i32) -> ()` |
| 98 | `rsh8.AupA` | func | `(i32 i32) -> ()` |
| 99 | `rsh8.RR7m` | func | `(i32 i32) -> ()` |
| 100 | `rsh8.aQJM` | func | `(i32 i32) -> ()` |
| 101 | `rsh8.Uibc` | func | `(i32 i32 i32) -> ()` |
| 102 | `rsh8.E7Gf` | func | `(i32 i32 i32) -> ()` |
| 103 | `rsh8.Q3NE` | func | `(i32 i32 f32) -> ()` |
| 104 | `rsh8.PBaS` | func | `(i32 i32 f32) -> ()` |
| 105 | `rsh8.S9Zi` | func | `(i32 i32 i32) -> ()` |
| 106 | `rsh8.U9Qa` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `rsh8.Eoex` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `rsh8.G6tJ` | func | `(i32 i32) -> ()` |
| 109 | `rsh8.R4Qt` | func | `(i32 i32) -> ()` |
| 110 | `rsh8.uT2g` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `rsh8.g4PI` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `rsh8.iK3g` | func | `(i32 i32 i32) -> ()` |
| 113 | `rsh8.iEKC` | func | `(i32 i32 i32) -> ()` |
| 114 | `rsh8.omxD` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `rsh8.J84b` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `rsh8.OY9o` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `rsh8.j166` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `rsh8.bADW` | func | `(i32 i32) -> ()` |
| 119 | `rsh8.cRwV` | func | `(i32 i32) -> ()` |
| 120 | `rsh8.Qbzd` | func | `(i32 i32) -> (i32)` |
| 121 | `rsh8.liCZ` | func | `(i32 i32) -> (i32)` |
| 122 | `rsh8.vACG` | func | `(i32) -> (i32)` |
| 123 | `rsh8.zvlq` | func | `(i32) -> (i32)` |
| 124 | `rsh8.KGXZ` | func | `(i32 i32) -> ()` |
| 125 | `rsh8.S9Ap` | func | `(i32 i32) -> ()` |
| 126 | `rsh8.UiLH` | func | `(i32) -> (i32)` |
| 127 | `rsh8.tjOa` | func | `(i32) -> (i32)` |
| 128 | `rsh8.zCcI` | func | `(i32) -> (i32)` |
| 129 | `rsh8.AXGd` | func | `(i32 i32) -> ()` |
| 130 | `rsh8.wupg` | func | `(i32 i32) -> ()` |
| 131 | `rsh8.YVSF` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `rsh8.KWO1` | func | `(i32 i32 i32) -> ()` |
| 133 | `rsh8.YUkM` | func | `(i32 i32 i32) -> ()` |
| 134 | `rsh8.bPRB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `rsh8.h2Hv` | func | `(i32 i32) -> ()` |
| 136 | `rsh8.OJSL` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `rsh8.lFOg` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `rsh8.cLvG` | func | `(i32) -> ()` |
| 139 | `rsh8.HsJN` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `rsh8.zwH9` | func | `(i32 i32 i32) -> ()` |
| 141 | `rsh8.gLSz` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `rsh8.go5Z` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `rsh8.P3cx` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `rsh8.Fy6c` | func | `(i32 i32) -> ()` |
| 145 | `rsh8.GfTq` | func | `(i32) -> (i32)` |
| 146 | `rsh8.MmGm` | func | `(i32 i32) -> ()` |
| 147 | `rsh8.q3s4` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `rsh8.CWPa` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `rsh8.IJBA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `rsh8.bGtq` | func | `(i32 i32) -> ()` |
| 151 | `rsh8.xwzJ` | func | `(i32 i32) -> ()` |
| 152 | `rsh8.XxvY` | func | `(i32 i32) -> ()` |
| 153 | `rsh8.GEWC` | func | `(i32 i32) -> ()` |
| 154 | `rsh8.HH5f` | func | `(i32) -> (i32)` |
| 155 | `rsh8.aRw6` | func | `(i32) -> (i32)` |
| 156 | `rsh8.bc6C` | func | `(i32) -> (i32)` |
| 157 | `rsh8.sTRt` | func | `(i32) -> (i32)` |
| 158 | `rsh8.tpzy` | func | `(i32) -> (i32)` |
| 159 | `rsh8.Ttfy` | func | `(i32) -> (i32)` |
| 160 | `rsh8.uvrP` | func | `() -> (i32)` |
| 161 | `rsh8.XR6w` | func | `() -> (i32)` |
| 162 | `rsh8.Wh9e` | func | `() -> (i32)` |
| 163 | `rsh8.wp5D` | func | `() -> (i32)` |
| 164 | `rsh8.qNsY` | func | `(i32 i32) -> (i32)` |
| 165 | `rsh8.Qp97` | func | `(i32) -> ()` |
| 166 | `rsh8.dup5` | func | `(i32 i32) -> (i32)` |
| 167 | `rsh8.gZQ8` | func | `(i32) -> (i32)` |
| 168 | `rsh8.WXsp` | func | `(i32) -> (i32)` |
| 169 | `rsh8.wJqB` | func | `(i32 i32) -> ()` |
| 170 | `rsh8.ydGe` | func | `(i32) -> (i32)` |
| 171 | `rsh8.Ch4U` | func | `(i32 i32) -> ()` |
| 172 | `rsh8.w24D` | func | `(i32) -> (i32)` |
| 173 | `rsh8.O4QM` | func | `(i32) -> (i32)` |
| 174 | `rsh8.dZCM` | func | `(i32) -> ()` |
| 175 | `rsh8.Xj6s` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `rsh8.gOKB` | func | `(i32) -> (i32)` |
| 177 | `rsh8.Ogkc` | func | `(i32) -> (i32)` |
| 178 | `rsh8.kEd1` | func | `(i32 i32) -> (i32)` |
| 179 | `rsh8.RFsG` | func | `(i32) -> ()` |
| 180 | `rsh8.ak6N` | func | `(i32) -> (i32)` |
| 181 | `rsh8.Sh31` | func | `(i32 i32) -> (i32)` |
| 182 | `rsh8.xO9p` | func | `() -> (i32)` |
| 183 | `rsh8.WvIv` | func | `(i32 i32) -> (i32)` |
| 184 | `rsh8.kF5g` | func | `(i32 i32) -> ()` |
| 185 | `rsh8.KxnR` | func | `(i32 i32) -> ()` |
| 186 | `rsh8.cDuK` | func | `(i32 i32) -> ()` |
| 187 | `rsh8.Z940` | func | `(i32 i32) -> ()` |
| 188 | `rsh8.Y1M8` | func | `(i32 i32 i32) -> ()` |
| 189 | `rsh8.mVNq` | func | `(i32 i32 i32) -> ()` |
| 190 | `rsh8.mGZ9` | func | `(i32 i32) -> ()` |
| 191 | `rsh8.dDfg` | func | `(i32 i32) -> ()` |
| 192 | `rsh8.Ox4H` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `rsh8.Ipt5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `rsh8.QztS` | func | `(i32 i32) -> ()` |
| 195 | `rsh8.H1CJ` | func | `(i32 i32) -> ()` |
| 196 | `rsh8.d6TY` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `rsh8.HBHf` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `rsh8.nFXm` | func | `(i32 f32) -> ()` |
| 199 | `rsh8.Mqq7` | func | `(i32 f32) -> ()` |
| 200 | `rsh8.tIhe` | func | `(i32 i32) -> ()` |
| 201 | `rsh8.Zvtj` | func | `(i32 i32) -> ()` |
| 202 | `rsh8.QrIo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `rsh8.zADt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `rsh8.O6tg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `rsh8.usSx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `rsh8.RIQg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `rsh8.B40k` | func | `(i32) -> (i32)` |
| 208 | `rsh8.Gqql` | func | `(i32) -> (i32)` |
| 209 | `rsh8.QKDJ` | func | `(i32 i32 i32) -> ()` |
| 210 | `rsh8.Rx6D` | func | `(i32 i32 i32) -> ()` |
| 211 | `rsh8.n1vf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `rsh8.JMCe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `rsh8.Jx4p` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `rsh8.T0Eb` | func | `(i32) -> (i32)` |
| 215 | `rsh8.ozr1` | func | `(i32) -> (i32)` |
| 216 | `rsh8.rKfE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `rsh8.MRlE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `rsh8.PGvQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `rsh8.RBa0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `rsh8.ZcmC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `rsh8.PJAf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `rsh8.iVqT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `rsh8.CMBh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `rsh8.wUw1` | func | `(i32 i32 i32) -> ()` |
| 225 | `rsh8.qKD4` | func | `(i32 i32 i32) -> ()` |
| 226 | `rsh8.bLX5` | func | `(i32 i32) -> ()` |
| 227 | `rsh8.JLU6` | func | `(i32 i32) -> ()` |
| 228 | `rsh8.hrCY` | func | `(i32 i32) -> ()` |
| 229 | `rsh8.uNiw` | func | `(i32 i32) -> ()` |
| 230 | `rsh8.og3A` | func | `(i32 i32) -> ()` |
| 231 | `rsh8.mHDa` | func | `(i32 i32) -> ()` |
| 232 | `rsh8.ZafV` | func | `(i32 f32 f32) -> ()` |
| 233 | `rsh8.bWbe` | func | `(i32 f32 f32) -> ()` |
| 234 | `rsh8.rjha` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `rsh8.WJkj` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `rsh8.QLbq` | func | `(i32 i32 i32) -> ()` |
| 237 | `rsh8.WSYB` | func | `(i32 i32) -> ()` |
| 238 | `rsh8.J8CH` | func | `(i32 i32) -> ()` |
| 239 | `rsh8.N9KA` | func | `(i32 i32 i32) -> ()` |
| 240 | `rsh8.u76b` | func | `(i32 i32 i32) -> ()` |
| 241 | `rsh8.NZ8B` | func | `(i32 i32 i32) -> ()` |
| 242 | `rsh8.vpY9` | func | `(i32 i32 i32) -> ()` |
| 243 | `rsh8.XZ0y` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `rsh8.Gds5` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `rsh8.ju8G` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `rsh8.AMLT` | func | `(i32 i32 i32) -> ()` |
| 247 | `rsh8.bzrJ` | func | `(i32 i32 i32) -> ()` |
| 248 | `rsh8.jhwx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `rsh8.TWhV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `rsh8.bx4e` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `rsh8.wFrF` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `rsh8.TKAy` | func | `(i32) -> (i32)` |
| 253 | `rsh8.PzgA` | func | `(i32) -> (i32)` |
| 254 | `rsh8.yi7t` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `rsh8.nYI9` | func | `(i32 i32) -> ()` |
| 256 | `rsh8.K7Wk` | func | `(i32 i32) -> ()` |
| 257 | `rsh8.zckb` | func | `(i32 i32) -> (i32)` |
| 258 | `rsh8.wIvn` | func | `(i32 i32) -> (i32)` |
| 259 | `rsh8.xo3M` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `rsh8.Md6x` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `rsh8.Ht3j` | func | `(i32 i32) -> ()` |
| 262 | `rsh8.Ntpl` | func | `(i32 i32) -> ()` |
| 263 | `rsh8.BFGw` | func | `(i32) -> (i32)` |
| 264 | `rsh8.LTLi` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `rsh8.Jnta` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `rsh8.UtuF` | func | `(i32) -> ()` |
| 267 | `rsh8.IHoK` | func | `(i32 i32) -> ()` |
| 268 | `rsh8.JbHW` | func | `(i32 i32) -> ()` |
| 269 | `rsh8.CaFW` | func | `(i32 i32) -> ()` |
| 270 | `rsh8.EcEE` | func | `(i32 i32) -> ()` |
| 271 | `rsh8.loDL` | func | `(i32 i32) -> ()` |
| 272 | `rsh8.iCpX` | func | `(i32 i32) -> ()` |
| 273 | `rsh8.y0iA` | func | `(i32 i32) -> ()` |
| 274 | `rsh8.Lea4` | func | `(i32 i32) -> ()` |
| 275 | `rsh8.A6kM` | func | `(i32) -> (i32)` |
| 276 | `rsh8.Jt9h` | func | `(i32) -> (i32)` |
| 277 | `rsh8.f1c8` | func | `(i32) -> (i32)` |
| 278 | `rsh8.Vt25` | func | `(i32) -> (i32)` |
| 279 | `rsh8.rYol` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `rsh8.TYzT` | func | `(i32) -> ()` |
| 281 | `rsh8.Ehje` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `rsh8.BLtj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `rsh8.UUNn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `rsh8.Nz1P` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `rsh8.MYq0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `rsh8.mdcP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `rsh8.qkLH` | func | `(i32) -> (i32)` |
| 288 | `rsh8.uCHX` | func | `(i32) -> (i32)` |
| 289 | `rsh8.jFTz` | func | `(i32 i32) -> ()` |
| 290 | `rsh8.A3bx` | func | `(i32) -> ()` |
| 291 | `rsh8.tyqS` | func | `(i32 i32) -> ()` |
| 292 | `rsh8.PX8t` | func | `(i32) -> (i32)` |
| 293 | `rsh8.ljPF` | func | `(i32 i32) -> (i32)` |
| 294 | `rsh8.vga6` | func | `(i32 i32) -> (i32)` |
| 295 | `rsh8.FXa2` | func | `(i32 i32) -> (i32)` |
| 296 | `rsh8.gPxd` | func | `(f64) -> (i32)` |
| 297 | `rsh8.GWfG` | func | `(i32 i32) -> (i32)` |
| 298 | `rsh8.OGli` | func | `(i32 i32) -> (i32)` |
| 299 | `rsh8.NxEg` | func | `(i32 i32) -> (i32)` |
| 300 | `rsh8.OT0w` | func | `(i32 i32) -> (i32)` |
| 301 | `rsh8.I1ox` | func | `(i32 i32) -> (i32)` |
| 302 | `rsh8.Agv9` | func | `(i32 i32) -> (i32)` |
| 303 | `rsh8.TQT6` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `FBmq` | func | 2577 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `Jezh` | func | 3290 | `() -> (i32 i32)` |
| `hlub` | func | 3275 | `(i32) -> (i32 i32)` |
| `tPO1` | func | 2541 | `(i32 i32) -> (i32)` |
| `BhFo` | func | 665 | `(i32 i32) -> (i32)` |
| `MRUH` | func | 2887 | `(i32 i32) -> ()` |
| `vcSt` | func | 1876 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CAm0` | func | 2540 | `(i32 i32) -> (i32)` |
| `fvY7` | func | 3072 | `(i32) -> (i32)` |
| `Ocs2` | func | 2707 | `(i32) -> (i32)` |
| `yOWI` | func | 2461 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `yJau` | func | 2695 | `(i32) -> (i32)` |
| `t9H7` | func | 3253 | `(i32 i32 i32) -> (i32 i32)` |
| `F8pU` | func | 2535 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `uEZp` | func | 1645 | `(i32 i32 i32) -> (i32)` |
| `DGnA` | func | 2486 | `(i32 i32) -> ()` |
| `wDF7` | func | 1632 | `(i32 i32) -> (i32)` |
| `A3a7` | func | 3263 | `(i32 i32) -> (i32 i32)` |
| `IfK5` | func | 2690 | `(i32) -> (i32)` |
| `zSZC` | func | 3234 | `(i32 i32) -> ()` |
| `iNXI` | func | 3432 | `() -> (f64)` |
| `Y4Sn` | func | 3463 | `() -> (i32)` |
| `kZry` | func | 2543 | `(i32 i32) -> (i32)` |
| `af0y` | func | 1433 | `(i32 i32 i32) -> (i32)` |
| `UpWr` | func | 3385 | `(i32) -> ()` |
| `b4lx` | func | 2394 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qk9j` | func | 3462 | `() -> (i32)` |
| `YaZs` | func | 1620 | `(i32 i32) -> (i32)` |
| `erSI` | func | 1381 | `(i32) -> (i32)` |
| `RCTR` | func | 3050 | `(i32) -> ()` |
| `WfZa` | func | 1790 | `(i32) -> ()` |
| `NpUX` | func | 2727 | `(i32) -> (i32)` |
| `yu3V` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `HshG` | func | 1633 | `(i32 i32) -> (i32)` |
| `sTvp` | func | 963 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `lrn1` | func | 2694 | `(i32) -> (i32)` |
| `pEar` | func | 1373 | `(i32) -> (i32)` |
| `u3t4` | func | 1298 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `SAH6` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `quTf` | func | 1304 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `nOPB` | func | 3261 | `(i32 i32) -> (i32 i32)` |
| `zthl` | func | 3221 | `(i32 i32) -> (i32)` |
| `jtN5` | func | 1579 | `(i32 i32 i32 i32) -> ()` |
| `PWnN` | func | 3386 | `() -> ()` |
| `EtOB` | func | 1485 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `bbTK` | func | 3276 | `(i32) -> (i32 i32)` |
| `ZR5u` | func | 1415 | `(i32) -> ()` |
| `aDGa` | func | 2096 | `(i32) -> (i32)` |
| `Om9z` | func | 601 | `(i32 i32 i32) -> (i32)` |
| `WOUc` | func | 2454 | `(i32 i32) -> ()` |
| `kfId` | func | 2640 | `(i32) -> (i32)` |
| `r2rI` | func | 2115 | `(i32) -> (i32)` |
| `JBdA` | func | 1712 | `(i32 i32) -> ()` |
| `KKEM` | func | 2589 | `(i32 i32 i32 i32) -> (i32)` |
| `Xg0D` | func | 1334 | `(i32 i32 i32) -> ()` |
| `egps` | func | 2693 | `(i32) -> (i32)` |
| `Hj0S` | func | 1595 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c8v0` | func | 2718 | `(i32) -> (i32)` |
| `wKbf` | func | 1185 | `(i32 i32) -> (i32)` |
| `Cr4y` | func | 1635 | `(i32 f64) -> (f64)` |
| `dp83` | func | 3438 | `(i32) -> ()` |
| `UBsl` | func | 3008 | `(i32) -> (i32)` |
| `Chpe` | func | 2703 | `(i32) -> ()` |
| `NBmr` | func | 3350 | `() -> (i32)` |
| `KJwx` | func | 1985 | `(i32 i32 i32 i32) -> (i32)` |
| `c2WE` | func | 3277 | `(i32) -> (i32 i32)` |
| `vFTp` | func | 1552 | `() -> (i32)` |
| `dGan` | func | 2542 | `(i32 i32) -> (i32)` |
| `Kb97` | func | 3289 | `() -> (i32 i32)` |
| `xGU6` | func | 1492 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xyyM` | func | 3265 | `(i32 i32) -> (i32 i32)` |
| `o8nP` | func | 2247 | `(i32 i32) -> (i32)` |
| `m1Ni` | func | 3254 | `(i32 i32 i32) -> (i32 i32)` |
| `jqFU` | func | 1953 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `pACu` | func | 1882 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BdTO` | func | 1299 | `(i32 i32 i32 i32) -> (i32)` |
| `Z1M3` | func | 2017 | `(i32 i32) -> ()` |
| `Eg83` | func | 2220 | `(i32 i32) -> ()` |
| `YMLx` | func | 1667 | `(i32 i32 i32 i32) -> (i32)` |
| `uBQ5` | func | 809 | `(i32 i32 i32) -> (i32)` |
| `BJp4` | func | 2729 | `(i32) -> (i32)` |
| `fvAf` | func | 2704 | `(i32 i32 i32) -> (i32)` |
| `xUJ6` | func | 744 | `(i32) -> (i32)` |
| `cBvM` | func | 2029 | `(i32 i32) -> (i32)` |
| `T7Nk` | func | 3015 | `(i32) -> (i32)` |
| `TDK9` | func | 3323 | `(i32 i32) -> ()` |
| `yXDi` | func | 1418 | `(i32 i32) -> (i32)` |
| `S5c5` | func | 1688 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nlTR` | func | 3227 | `(i32 i32 i32 i32) -> (i32)` |
| `VHO5` | global | 2 | `` |
| `tgnr` | func | 3201 | `() -> ()` |
| `fw4I` | func | 2037 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `j7S7` | func | 2702 | `(i32 i32) -> ()` |
| `azHM` | func | 2182 | `(i32 f64) -> (i32)` |
| `YUF1` | func | 945 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `NDM2` | func | 1486 | `(i32 f64 f64) -> (i32)` |
| `cuAl` | func | 3288 | `() -> (i32 i32)` |
| `vFFD` | func | 2686 | `(i32) -> (f64)` |
| `QHSD` | func | 3273 | `(i32) -> (i32 i32)` |
| `EZ4q` | func | 1716 | `(i32 f64 f64 f64) -> (i32)` |
| `hwHh` | func | 1395 | `(i32 i32) -> (i32)` |
| `iCvT` | func | 2817 | `() -> (i32)` |
| `az2j` | global | 1 | `` |
| `y643` | func | 2455 | `(i32 f64) -> (i32)` |
| `q1E7` | func | 2370 | `(i32 i32) -> (i32)` |
| `dTtE` | func | 2688 | `(i32) -> (i32)` |
| `WZEl` | func | 2687 | `(i32) -> (i32)` |
| `VVuU` | func | 2728 | `(i32) -> (i32)` |
| `uhw5` | func | 2708 | `(i32 i32) -> ()` |
| `xjeP` | func | 720 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IT6Z` | func | 1513 | `(i32 i32) -> (i32)` |
| `aZFP` | func | 1968 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `WsKP` | func | 2689 | `(i32) -> (i32)` |
| `xSCD` | func | 2816 | `(i32 i32) -> ()` |
| `HPPb` | func | 1600 | `(i32 i32 i32 i32) -> (i32)` |
| `dDRZ` | func | 2719 | `(i32 i32) -> (i32)` |
| `b2Bu` | func | 1700 | `(i32 i32) -> (i32)` |
| `yXMX` | func | 3378 | `(i32 i32 i32) -> ()` |
| `awl5` | func | 3394 | `(i32) -> ()` |
| `jPd4` | func | 3276 | `(i32) -> (i32 i32)` |
| `VhAV` | func | 454 | `(i32 f64 i32) -> (i32)` |
| `gFN0` | func | 3264 | `(i32 i32) -> (i32 i32)` |
| `VhOU` | func | 1332 | `(i32 i32) -> (i32)` |
| `Hn9M` | func | 2670 | `(i32 i32) -> ()` |
| `uiSt` | func | 3262 | `(i32 i32) -> (i32 i32)` |
| `MN5n` | func | 1548 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `vz9d` | func | 2763 | `(i32 i32) -> ()` |
| `excB` | func | 3028 | `(i32) -> (i32)` |
| `Smxd` | func | 3039 | `(i32) -> (i32)` |
| `OlTd` | func | 783 | `(i32 i32 i32 i32) -> (i32)` |
| `gyBJ` | func | 3314 | `(i32 i32 i32 i32) -> ()` |
| `QBI0` | func | 2796 | `(i32) -> ()` |
| `SPFs` | func | 2045 | `(i32) -> ()` |
| `jO6j` | func | 1898 | `(i32 i32) -> (i32)` |
| `ZP0A` | func | 2116 | `(i32 i32 i32 i32) -> ()` |
| `H2o3` | func | 2341 | `(i32 i32) -> (i32)` |
| `DTrs` | func | 2692 | `(i32) -> (i32)` |
| `SZWy` | func | 3274 | `(i32) -> (i32 i32)` |
| `iDNx` | func | 2156 | `(i32 i32) -> ()` |
| `YTwU` | func | 2328 | `(i32 f64) -> (i32)` |
| `n9w6` | func | 2199 | `(i32 f64 f64 f64) -> (i32)` |
| `ztPp` | func | 2619 | `(i32) -> (i32)` |
| `PwmD` | func | 1961 | `() -> (i32)` |
| `PokA` | func | 1186 | `(i32 i32) -> ()` |
| `kYxh` | func | 1354 | `(i32 i32 i32) -> (i32)` |
| `uzTY` | func | 2778 | `() -> (i32)` |
| `If0r` | func | 3437 | `(i32) -> (i32)` |
| `VBU9` | func | 2777 | `(i32) -> ()` |
| `HM4i` | func | 743 | `(f64) -> (f64)` |
| `XAEf` | func | 2671 | `(i32) -> (i32)` |
| `RrwA` | func | 2900 | `(i32 i32 i32) -> (i32)` |
| `zCAz` | func | 2720 | `(i32 i32) -> (i32)` |
| `ijpp` | func | 2730 | `(i32 i32) -> ()` |
| `U1AN` | func | 1833 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `usk1` | func | 3259 | `(i32 i32) -> (i32 i32)` |
| `TQ7i` | func | 708 | `(i32 i32) -> (i32)` |
| `qFtn` | func | 2709 | `(i32) -> (i32)` |
| `g6eV` | func | 1556 | `(i32) -> (i32)` |
| `nSJe` | func | 976 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IzDC` | func | 2691 | `(i32) -> (i32)` |
| `S5DK` | func | 2009 | `(i32 i32 f64 f64 f64) -> ()` |
| `IgFO` | func | 1770 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YdRW` | func | 755 | `(i32 i32) -> (i32)` |
| `CzoP` | func | 3260 | `(i32 i32) -> (i32 i32)` |
| `AKd9` | func | 2898 | `(i32 i32) -> ()` |
| `p3o8` | func | 2706 | `(i32) -> (i32)` |
| `CH0m` | func | 3322 | `(i32 i32 i32) -> ()` |
| `lcrG` | func | 2303 | `(i32) -> (i32)` |
| `CPcI` | func | 2515 | `(i32 i32 i32 i32) -> ()` |
| `p9TT` | func | 946 | `(i32 i32) -> (i32)` |
| `ZYT5` | func | 1606 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 794 · max 794
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3146600, `i32` = i32.const 3147252

## Functions

- 3,169 bodies · 4,379,899 code bytes · avg 1.3 KB
- instruction scan: 3,169 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 116 |
| <= 128 bytes | 267 |
| <= 256 bytes | 413 |
| <= 512 bytes | 748 |
| <= 1024 bytes | 640 |
| <= 2048 bytes | 453 |
| <= 4096 bytes | 196 |
| <= 8192 bytes | 99 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 198,118 | 89,707 | local.get×26389, i32.const×9907, i32.load×5669, local.set×4878, local.tee×4632 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,220 | 52,846 | local.get×14846, i32.const×6252, i32.add×3111, local.set×2987, i32.load×2958 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 61,369 | 27,826 | local.get×8125, i32.const×3497, local.set×1503, i32.add×1354, i32.load×1308 |
| 3 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 104 | 32,809 | 15,152 | local.get×4210, i32.const×1455, local.set×902, local.tee×821, i32.load×760 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,260 | 9,650 | local.get×2405, i32.load×1249, local.tee×1015, i32.const×940, end×682 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,353 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 66 | 19,724 | 8,963 | local.get×2520, i32.const×1173, i32.load×526, i32.add×415, local.tee×414 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,943 | 9,287 | local.get×2897, i32.const×1022, local.set×609, i32.load×455, i32.add×409 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,887 | 8,916 | local.get×2499, i32.const×1120, local.set×435, local.tee×385, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 20 | `(i32 i32) -> ()` | 96 | 32,051 | 14,958 | local.get×4520, i32.const×1920, i32.add×766, local.set×694, i32.load×677 |
| 22 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 157 | 37,789 | 17,370 | local.get×4936, i32.const×1904, local.set×946, i32.load×902, br_if×885 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 54 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 213 | `(i32 i32) -> ()` | 10 | 35,255 | 17,025 | local.get×6033, i32.load×1661, i32.const×1271, end×1078, i32.add×965 |
| 238 | `(i32) -> ()` | 17 | 24,041 | 11,271 | local.get×2815, i32.load×1534, i32.const×1232, local.tee×1038, end×881 |
| 775 | `(i32 i32 i32 i32) -> ()` | 73 | 31,283 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1725 | `(i32 i32) -> (i32)` | 178 | 55,485 | 20,100 | local.get×6693, i32.const×2597, i64.store×1980, i64.const×1099, i64.load×1096 |
| 2171 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2831 | `(i32 i32) -> ()` | 404 | 144,012 | 64,715 | local.get×18558, i32.const×8092, local.set×3855, i32.load×3151, end×2811 |
| 3117 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3137 | `(i32 i32) -> ()` | 146 | 34,294 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020289f0052-underwatermesh-020381f0042-underwatermesh-020389f0042-underwatermesh-020489f0053-underwatermesh-020581
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatSomeD2D2ArrayCubeD3..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 584,890 |
| `i32.const` | 245,370 |
| `local.tee` | 106,253 |
| `local.set` | 102,983 |
| `i32.load` | 101,571 |
| `i32.add` | 93,912 |
| `end` | 86,485 |
| `br_if` | 70,493 |
| `i32.store` | 50,344 |
| `block` | 40,640 |
| `i64.store` | 35,655 |
| `i64.const` | 35,027 |
| `if` | 33,192 |
| `call` | 32,571 |
| `i64.load` | 26,501 |
| `i32.sub` | 26,127 |
| `br` | 25,402 |
| `i32.eqz` | 21,629 |
| `i32.and` | 18,184 |
| `select` | 17,864 |
| `i32.load8_u` | 17,624 |
| `i32.shl` | 17,549 |
| `i32.ne` | 17,411 |
| `i32.eq` | 15,540 |
| `i32.store8` | 13,970 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,169/3,169 (degraded: 0)
