# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `31brog.767ccb17` · analyzed 2026-12-02T03:48:32+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.b98950862689fe7425e5.wasm
> 5,936,049 bytes (5.7 MB) · sha256 `54708c9c614631c5…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `e1b065705649f3b4.11404` → `ce41fb89d2276cbc.11404` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,104 / 305 |
| Exports / imports | 169 / 306 |
| Code bytes (function bodies) | 4,357,048 (4.2 MB) |
| Total local variables | 33,565 |
| Instructions (scanable bodies) | 2,043,447 |
| Data segments / bytes | 4,390 / 1,526,411 |
| Element segments / entries | 1 / 773 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `ce41fb89d2276cbc.11404` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,588 | 186 |
| 2 | import | 3,678 | 306 |
| 3 | function | 3,164 | 3104 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,553 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,362,760 | 3104 |
| 11 | data | 1,561,849 | 4390 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

306 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ECK4.pE4J` | memory | `[128..14648]` |
| 0 | `ECK4.M3ag` | func | `(i32) -> (f64)` |
| 1 | `ECK4.xC7g` | func | `() -> (i32)` |
| 2 | `ECK4.aXX0` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `ECK4.ZvUo` | func | `(i32) -> ()` |
| 4 | `ECK4.OJmd` | func | `(i32 i32) -> (i32)` |
| 5 | `ECK4.GbuN` | func | `(i32) -> (i32)` |
| 6 | `ECK4.FNeF` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `ECK4.MOgr` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `ECK4.z91X` | func | `(i32) -> (i32)` |
| 9 | `ECK4.jFyQ` | func | `(i32 i32) -> ()` |
| 10 | `ECK4.gGew` | func | `(i32 i32) -> ()` |
| 11 | `ECK4.klSW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `ECK4.nH4R` | func | `(i32 i32) -> (i32)` |
| 13 | `ECK4.t052` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `ECK4.IIWO` | func | `(i32) -> (i32)` |
| 15 | `ECK4.jLYm` | func | `(i32 i32) -> (i32)` |
| 16 | `ECK4.n480` | func | `(i32 i32) -> (i32)` |
| 17 | `ECK4.sleB` | func | `(i32 i32) -> ()` |
| 18 | `ECK4.Jk6O` | func | `(i32) -> (i32)` |
| 19 | `ECK4.mpcJ` | func | `(i32) -> (i32)` |
| 20 | `ECK4.aNPb` | func | `(i32) -> (i32)` |
| 21 | `ECK4.tlH1` | func | `(i32) -> ()` |
| 22 | `ECK4.pvvv` | func | `(i32 i32) -> ()` |
| 23 | `ECK4.GZS9` | func | `(i32 i32) -> ()` |
| 24 | `ECK4.D50m` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `ECK4.az8w` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `ECK4.TR8q` | func | `(i32 i32) -> (i32)` |
| 27 | `ECK4.ZSpn` | func | `(i32 i32) -> ()` |
| 28 | `ECK4.KkS2` | func | `(i32 i32) -> (i32)` |
| 29 | `ECK4.mbBI` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `ECK4.pc4g` | func | `(i32) -> (i32)` |
| 31 | `ECK4.F7uI` | func | `() -> (f64)` |
| 32 | `ECK4.SEXR` | func | `(i32 i32) -> ()` |
| 33 | `ECK4.z2p3` | func | `(i32) -> ()` |
| 34 | `ECK4.cW1K` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `ECK4.zHn2` | func | `(i32) -> (i32)` |
| 36 | `ECK4.xjV5` | func | `(i32) -> (i32)` |
| 37 | `ECK4.kUTM` | func | `(i32) -> (i32)` |
| 38 | `ECK4.DImj` | func | `(i32 i32) -> (i32)` |
| 39 | `ECK4.h3Wa` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `ECK4.yB37` | func | `(i32) -> (i32)` |
| 41 | `ECK4.ftXv` | func | `(i32 i32) -> ()` |
| 42 | `ECK4.h4iA` | func | `(i32 i32) -> (i32)` |
| 43 | `ECK4.seqT` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `ECK4.vU8h` | func | `(i32) -> (i32)` |
| 45 | `ECK4.CgUe` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `ECK4.LJoh` | func | `(i32) -> (i32)` |
| 47 | `ECK4.Ukuj` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `ECK4.VcXq` | func | `(i32) -> (i32)` |
| 49 | `ECK4.CsUw` | func | `(i32 i32 i32 i32) -> (i32)` |
| 50 | `ECK4.bh8d` | func | `(i32 i32 i32) -> ()` |
| 51 | `ECK4.uJIb` | func | `(i32 i32 i32) -> ()` |
| 52 | `ECK4.Jw5a` | func | `(i32 i32 i32) -> ()` |
| 53 | `ECK4.TU4e` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `ECK4.pTQy` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `ECK4.vq4d` | func | `(i32 i32) -> ()` |
| 56 | `ECK4.kFSt` | func | `(i32 i32) -> ()` |
| 57 | `ECK4.l4KG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `ECK4.zVjp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `ECK4.ZAIl` | func | `(i32 f32 f32) -> ()` |
| 60 | `ECK4.wsaC` | func | `(i32 f32 f32) -> ()` |
| 61 | `ECK4.q89p` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `ECK4.nyhO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `ECK4.xUfS` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `ECK4.l2bX` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `ECK4.jP24` | func | `(i32 i32 i32) -> ()` |
| 66 | `ECK4.qm8d` | func | `(i32 i32 i32) -> ()` |
| 67 | `ECK4.TxWe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `ECK4.YvQe` | func | `(i32 i32 i32) -> ()` |
| 69 | `ECK4.JaJn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `ECK4.Cwbr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `ECK4.qSkY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `ECK4.ZU6f` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `ECK4.oymp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `ECK4.TLTR` | func | `(i32) -> (i32)` |
| 75 | `ECK4.knl0` | func | `(i32) -> ()` |
| 76 | `ECK4.WAu6` | func | `(i32) -> ()` |
| 77 | `ECK4.gJtB` | func | `(i32) -> ()` |
| 78 | `ECK4.GQqZ` | func | `(i32) -> (i32)` |
| 79 | `ECK4.rBcR` | func | `(i32 i32) -> (i32)` |
| 80 | `ECK4.SDia` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `ECK4.ZKrT` | func | `(i32 i32 i32) -> ()` |
| 82 | `ECK4.D9bZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `ECK4.YebV` | func | `() -> (f64)` |
| 84 | `ECK4.ciwQ` | func | `() -> (f64)` |
| 85 | `ECK4.JwXj` | func | `(i32 i32) -> ()` |
| 86 | `ECK4.XNaj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `ECK4.kauF` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `ECK4.wKTz` | func | `(i32 i32 i32) -> ()` |
| 89 | `ECK4.ix27` | func | `(i32 i32 i32) -> ()` |
| 90 | `ECK4.K7ZK` | func | `(i32 i32) -> ()` |
| 91 | `ECK4.QhNY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `ECK4.MixU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `ECK4.sLU9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `ECK4.MZQu` | func | `(i32 i32) -> ()` |
| 95 | `ECK4.r44G` | func | `(i32 i32) -> ()` |
| 96 | `ECK4.aQxt` | func | `(i32) -> (i32)` |
| 97 | `ECK4.fkNR` | func | `(i32 i32 i32) -> ()` |
| 98 | `ECK4.cUia` | func | `(i32 i32 i32) -> ()` |
| 99 | `ECK4.Onuy` | func | `(i32) -> (i32)` |
| 100 | `ECK4.uVIU` | func | `(i32) -> (i32)` |
| 101 | `ECK4.sZCS` | func | `(i32 i32) -> ()` |
| 102 | `ECK4.fMhU` | func | `(i32 i32) -> ()` |
| 103 | `ECK4.JUCg` | func | `(i32 i32) -> ()` |
| 104 | `ECK4.Xfed` | func | `(i32 i32) -> ()` |
| 105 | `ECK4.QDrO` | func | `(i32 i32 i32) -> ()` |
| 106 | `ECK4.eSvv` | func | `(i32 i32 i32) -> ()` |
| 107 | `ECK4.Dsan` | func | `(i32 i32 f32) -> ()` |
| 108 | `ECK4.CAuZ` | func | `(i32 i32 f32) -> ()` |
| 109 | `ECK4.A0qS` | func | `(i32 i32 i32) -> ()` |
| 110 | `ECK4.GOVH` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `ECK4.MuHy` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `ECK4.eGMc` | func | `(i32 i32) -> ()` |
| 113 | `ECK4.ji55` | func | `(i32 i32) -> ()` |
| 114 | `ECK4.kjlt` | func | `(i32 i32) -> ()` |
| 115 | `ECK4.GMdy` | func | `(i32 i32) -> ()` |
| 116 | `ECK4.UxhE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `ECK4.wEMv` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `ECK4.hLHa` | func | `(i32 i32 i32) -> ()` |
| 119 | `ECK4.yIia` | func | `(i32 i32 i32) -> ()` |
| 120 | `ECK4.mPtY` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `ECK4.f1hj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `ECK4.f685` | func | `(i32 i32) -> ()` |
| 123 | `ECK4.vD6v` | func | `(i32 i32) -> ()` |
| 124 | `ECK4.M1zL` | func | `(i32 i32) -> (i32)` |
| 125 | `ECK4.m4Hv` | func | `(i32 i32) -> (i32)` |
| 126 | `ECK4.aiv0` | func | `(i32 i32) -> ()` |
| 127 | `ECK4.Q1IG` | func | `(i32 i32) -> ()` |
| 128 | `ECK4.n6Du` | func | `(i32) -> (i32)` |
| 129 | `ECK4.pkZZ` | func | `(i32 i32) -> ()` |
| 130 | `ECK4.fak9` | func | `(i32 i32) -> ()` |
| 131 | `ECK4.vn9L` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `ECK4.PZLI` | func | `(i32 i32 i32) -> ()` |
| 133 | `ECK4.X3Nz` | func | `(i32 i32 i32) -> ()` |
| 134 | `ECK4.JLJm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `ECK4.nX4t` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `ECK4.wVlv` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `ECK4.Kqd8` | func | `(i32 i32 i32) -> ()` |
| 138 | `ECK4.PHPU` | func | `(i32 i32 i32) -> ()` |
| 139 | `ECK4.zBxc` | func | `(i32) -> ()` |
| 140 | `ECK4.MMxp` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `ECK4.nCI0` | func | `(i32 i32 i32) -> ()` |
| 142 | `ECK4.Pz9a` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `ECK4.tpWp` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `ECK4.gE9l` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `ECK4.sJ3m` | func | `(i32 i32) -> ()` |
| 146 | `ECK4.KbCi` | func | `(i32) -> (i32)` |
| 147 | `ECK4.xOMF` | func | `(i32 i32) -> ()` |
| 148 | `ECK4.MndX` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `ECK4.phUb` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `ECK4.USFf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `ECK4.Efcx` | func | `(i32 i32) -> ()` |
| 152 | `ECK4.PZpC` | func | `(i32 i32) -> ()` |
| 153 | `ECK4.FGzo` | func | `(i32 i32) -> ()` |
| 154 | `ECK4.H2gG` | func | `(i32 i32) -> ()` |
| 155 | `ECK4.Vr4F` | func | `(i32) -> (i32)` |
| 156 | `ECK4.Muec` | func | `(i32) -> (i32)` |
| 157 | `ECK4.INFf` | func | `(i32) -> (i32)` |
| 158 | `ECK4.qXW8` | func | `(i32) -> (i32)` |
| 159 | `ECK4.pNu5` | func | `(i32) -> (i32)` |
| 160 | `ECK4.EQie` | func | `() -> (i32)` |
| 161 | `ECK4.Jy3m` | func | `() -> (i32)` |
| 162 | `ECK4.n1s4` | func | `() -> (i32)` |
| 163 | `ECK4.BDI5` | func | `() -> (i32)` |
| 164 | `ECK4.Cmup` | func | `(i32 i32) -> (i32)` |
| 165 | `ECK4.PB6k` | func | `(i32) -> ()` |
| 166 | `ECK4.xRs7` | func | `(i32) -> (i32)` |
| 167 | `ECK4.dyD7` | func | `(i32) -> (i32)` |
| 168 | `ECK4.wULs` | func | `(i32 i32) -> ()` |
| 169 | `ECK4.P9XL` | func | `(i32) -> (i32)` |
| 170 | `ECK4.kMvA` | func | `(i32 i32) -> ()` |
| 171 | `ECK4.SkTp` | func | `(i32) -> (i32)` |
| 172 | `ECK4.UbmY` | func | `(i32) -> (i32)` |
| 173 | `ECK4.Xwxw` | func | `(i32) -> ()` |
| 174 | `ECK4.usuE` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `ECK4.yehs` | func | `(i32) -> (i32)` |
| 176 | `ECK4.tphA` | func | `(i32) -> (i32)` |
| 177 | `ECK4.HHtu` | func | `(i32 i32) -> (i32)` |
| 178 | `ECK4.IVzK` | func | `(i32) -> ()` |
| 179 | `ECK4.QNp8` | func | `() -> (i32)` |
| 180 | `ECK4.ZBju` | func | `(i32 i32) -> (i32)` |
| 181 | `ECK4.E7Mq` | func | `(i32 i32) -> ()` |
| 182 | `ECK4.YAox` | func | `(i32 i32) -> ()` |
| 183 | `ECK4.galT` | func | `(i32) -> (i32)` |
| 184 | `ECK4.emUx` | func | `(i32 i32) -> (i32)` |
| 185 | `ECK4.ny0Y` | func | `(i32) -> ()` |
| 186 | `ECK4.SwUZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `ECK4.YvIX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `ECK4.uYjF` | func | `(i32 i32) -> ()` |
| 189 | `ECK4.q9XK` | func | `(i32 i32) -> ()` |
| 190 | `ECK4.X8nQ` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `ECK4.SXZp` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `ECK4.vsOr` | func | `(i32 f32) -> ()` |
| 193 | `ECK4.zt0e` | func | `(i32 f32) -> ()` |
| 194 | `ECK4.b5By` | func | `(i32 i32) -> ()` |
| 195 | `ECK4.Cy1g` | func | `(i32 i32) -> ()` |
| 196 | `ECK4.juqu` | func | `(i32) -> (i32)` |
| 197 | `ECK4.WZoE` | func | `(i32) -> (i32)` |
| 198 | `ECK4.NCej` | func | `(i32) -> (i32)` |
| 199 | `ECK4.X0Ap` | func | `(i32) -> (i32)` |
| 200 | `ECK4.nzDO` | func | `(i32 i32 i32) -> ()` |
| 201 | `ECK4.I7T1` | func | `(i32 i32 i32) -> ()` |
| 202 | `ECK4.SGVK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `ECK4.tPuj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `ECK4.mdWZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `ECK4.UH8f` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `ECK4.FH6K` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `ECK4.lNeK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `ECK4.I55b` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `ECK4.yBhl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `ECK4.h3Oa` | func | `(i32) -> (i32)` |
| 211 | `ECK4.ew2T` | func | `(i32) -> (i32)` |
| 212 | `ECK4.GHHv` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `ECK4.NJ4s` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `ECK4.AKJt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `ECK4.bfUh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `ECK4.CMps` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `ECK4.xKzW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `ECK4.GWzS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `ECK4.vGm9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `ECK4.h2Og` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `ECK4.ebmX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `ECK4.KRVp` | func | `(i32 i32 i32) -> ()` |
| 223 | `ECK4.wubn` | func | `(i32 i32 i32) -> ()` |
| 224 | `ECK4.yQoc` | func | `(i32 i32) -> ()` |
| 225 | `ECK4.qxL1` | func | `(i32 i32) -> ()` |
| 226 | `ECK4.m5aI` | func | `(i32 i32) -> ()` |
| 227 | `ECK4.LVDJ` | func | `(i32 i32) -> ()` |
| 228 | `ECK4.WOL0` | func | `(i32 i32) -> ()` |
| 229 | `ECK4.boR4` | func | `(i32 i32) -> ()` |
| 230 | `ECK4.gafg` | func | `(i32 f32 f32) -> ()` |
| 231 | `ECK4.FF0V` | func | `(i32 f32 f32) -> ()` |
| 232 | `ECK4.qHbh` | func | `(i32 i32) -> ()` |
| 233 | `ECK4.LRE3` | func | `(i32 i32) -> ()` |
| 234 | `ECK4.iUOI` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `ECK4.T6Xw` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `ECK4.UGLc` | func | `(i32 i32 i32) -> ()` |
| 237 | `ECK4.npJQ` | func | `(i32) -> (i32)` |
| 238 | `ECK4.cTtq` | func | `(i32) -> (i32)` |
| 239 | `ECK4.zOyf` | func | `(i32 i32) -> ()` |
| 240 | `ECK4.IECv` | func | `(i32 i32) -> ()` |
| 241 | `ECK4.onVt` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `ECK4.KjN5` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `ECK4.rIRU` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `ECK4.TGUY` | func | `(i32 i32 i32) -> ()` |
| 245 | `ECK4.BHTr` | func | `(i32 i32 i32) -> ()` |
| 246 | `ECK4.wbXa` | func | `(i32 i32 i32) -> ()` |
| 247 | `ECK4.gsxQ` | func | `(i32 i32 i32) -> ()` |
| 248 | `ECK4.QisJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `ECK4.mAYM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `ECK4.xLeS` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `ECK4.hzdI` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `ECK4.yI1u` | func | `(i32) -> (i32)` |
| 253 | `ECK4.WCyI` | func | `(i32) -> (i32)` |
| 254 | `ECK4.f8q6` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `ECK4.g09a` | func | `(i32 i32) -> ()` |
| 256 | `ECK4.fPdX` | func | `(i32 i32) -> ()` |
| 257 | `ECK4.Zamx` | func | `(i32 i32) -> (i32)` |
| 258 | `ECK4.ToA5` | func | `(i32 i32) -> (i32)` |
| 259 | `ECK4.CsQ8` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `ECK4.Tolx` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `ECK4.y2Hz` | func | `(i32 i32) -> ()` |
| 262 | `ECK4.mwgV` | func | `(i32 i32) -> ()` |
| 263 | `ECK4.pq7r` | func | `(i32) -> (i32)` |
| 264 | `ECK4.wvXP` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `ECK4.KOWI` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `ECK4.LdiV` | func | `(i32) -> ()` |
| 267 | `ECK4.ZOHp` | func | `(i32 i32) -> ()` |
| 268 | `ECK4.FfeJ` | func | `(i32 i32) -> ()` |
| 269 | `ECK4.mPmd` | func | `(i32 i32) -> ()` |
| 270 | `ECK4.CR1V` | func | `(i32 i32) -> ()` |
| 271 | `ECK4.z3Mg` | func | `(i32 i32) -> ()` |
| 272 | `ECK4.sh9D` | func | `(i32 i32) -> ()` |
| 273 | `ECK4.W1J0` | func | `(i32 i32) -> ()` |
| 274 | `ECK4.Rh4i` | func | `(i32 i32) -> ()` |
| 275 | `ECK4.aHcJ` | func | `(i32) -> (i32)` |
| 276 | `ECK4.I6JP` | func | `(i32) -> (i32)` |
| 277 | `ECK4.Kn8e` | func | `(i32) -> (i32)` |
| 278 | `ECK4.ELhf` | func | `(i32) -> (i32)` |
| 279 | `ECK4.mcIE` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `ECK4.Lg2Y` | func | `(i32) -> ()` |
| 281 | `ECK4.cfnI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `ECK4.ptsa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `ECK4.lwfi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `ECK4.FXyb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `ECK4.r3c1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `ECK4.Yjyk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `ECK4.lFqO` | func | `(i32) -> (i32)` |
| 288 | `ECK4.jcYf` | func | `(i32) -> (i32)` |
| 289 | `ECK4.JgpQ` | func | `(i32 i32) -> ()` |
| 290 | `ECK4.ZQaE` | func | `(i32) -> ()` |
| 291 | `ECK4.dr3H` | func | `(i32 i32) -> ()` |
| 292 | `ECK4.JxRR` | func | `(i32) -> (i32)` |
| 293 | `ECK4.mN1Y` | func | `(i32 i32 i32 i32) -> ()` |
| 294 | `ECK4.JgKa` | func | `(i32 i32) -> (i32)` |
| 295 | `ECK4.lU1Q` | func | `(i32 i32) -> (i32)` |
| 296 | `ECK4.aycG` | func | `(i32 i32) -> (i32)` |
| 297 | `ECK4.xKCF` | func | `(f64) -> (i32)` |
| 298 | `ECK4.uFrR` | func | `(i32 i32) -> (i32)` |
| 299 | `ECK4.p5cc` | func | `(i32 i32) -> (i32)` |
| 300 | `ECK4.yGFI` | func | `(i32 i32) -> (i32)` |
| 301 | `ECK4.cUIg` | func | `(i32 i32) -> (i32)` |
| 302 | `ECK4.a4Uk` | func | `(i32 i32) -> (i32)` |
| 303 | `ECK4.h681` | func | `(i32 i32) -> (i32)` |
| 304 | `ECK4.LeS7` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `c6eL` | func | 2655 | `(i32) -> ()` |
| `Hs60` | func | 3323 | `() -> ()` |
| `KhPE` | func | 3316 | `(i32 i32 i32) -> ()` |
| `Uxsw` | func | 3013 | `(i32) -> (i32)` |
| `DQAm` | func | 3398 | `() -> (i32)` |
| `rdwY` | func | 1248 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ya0G` | func | 2409 | `(i32 f64) -> (i32)` |
| `D71W` | func | 3372 | `(i32) -> (i32)` |
| `Nlue` | func | 2408 | `(i32 i32) -> ()` |
| `tjzi` | func | 2645 | `(i32) -> (i32)` |
| `TxSR` | func | 2143 | `(i32 f64) -> (i32)` |
| `svJp` | func | 724 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yRwA` | func | 713 | `(i32 i32) -> (i32)` |
| `BZSg` | func | 2292 | `(i32 i32) -> (i32)` |
| `Z6qT` | func | 3214 | `(i32) -> (i32 i32)` |
| `fUyK` | func | 1731 | `(i32 i32 i32 i32) -> (i32)` |
| `TRkk` | func | 2492 | `(i32 i32) -> (i32)` |
| `MbTq` | func | 2160 | `(i32 f64 f64 f64) -> (i32)` |
| `udQg` | func | 2968 | `(i32) -> (i32)` |
| `pkxA` | func | 2644 | `(i32) -> (i32)` |
| `XQ6b` | func | 1479 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `DIUV` | func | 2642 | `(i32) -> (i32)` |
| `UiN2` | func | 2677 | `(i32) -> (i32)` |
| `URoG` | func | 3192 | `(i32 i32 i32) -> (i32 i32)` |
| `rx22` | func | 3229 | `() -> (i32 i32)` |
| `Zbyq` | func | 2646 | `(i32) -> (i32)` |
| `uvf9` | func | 2641 | `(i32) -> (i32)` |
| `Orwp` | func | 2058 | `(i32) -> (i32)` |
| `bIxv` | func | 1628 | `(i32 i32 i32) -> (i32)` |
| `NFCf` | func | 2593 | `(i32) -> (i32)` |
| `fxVn` | func | 2980 | `(i32) -> (i32)` |
| `Zwsr` | func | 1854 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Om22` | func | 1978 | `(i32 i32 f64 f64 f64) -> ()` |
| `PC09` | func | 3200 | `(i32 i32) -> (i32 i32)` |
| `j0SA` | func | 1372 | `(i32) -> (i32)` |
| `ASy9` | func | 3252 | `(i32 i32 i32 i32) -> ()` |
| `iqLp` | func | 2728 | `() -> (i32)` |
| `DhFc` | func | 2991 | `(i32) -> ()` |
| `wCco` | func | 3228 | `() -> (i32 i32)` |
| `yYzl` | func | 1181 | `(i32 i32) -> ()` |
| `l3cx` | global | 1 | `` |
| `AF9z` | func | 1295 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `qLx0` | func | 905 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `fCr4` | func | 2668 | `(i32) -> (i32)` |
| `Kiad` | func | 2948 | `(i32) -> (i32)` |
| `u1I0` | func | 1365 | `(i32) -> (i32)` |
| `DK3x` | func | 1939 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `QCeW` | func | 3260 | `(i32 i32 i32) -> ()` |
| `UsuE` | func | 2078 | `(i32 i32 i32 i32) -> ()` |
| `G9nP` | func | 3230 | `() -> (i32 i32)` |
| `evzv` | func | 945 | `(i32 i32) -> (i32)` |
| `roPy` | global | 2 | `` |
| `XmdM` | func | 656 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `K95u` | func | 3201 | `(i32 i32) -> (i32 i32)` |
| `AuzZ` | func | 1296 | `(i32 i32 i32 i32) -> (i32)` |
| `NVLP` | func | 1677 | `(i32 i32) -> (i32)` |
| `OMjM` | func | 2639 | `(i32) -> (i32)` |
| `EFQC` | func | 1538 | `(i32) -> (i32)` |
| `RpuF` | func | 2956 | `(i32) -> (i32)` |
| `CLVr` | func | 2494 | `(i32 i32) -> (i32)` |
| `UwZQ` | func | 2764 | `(i32 i32) -> ()` |
| `I6FR` | func | 1934 | `() -> (i32)` |
| `BjXa` | func | 3204 | `(i32 i32) -> (i32 i32)` |
| `eIP4` | func | 1614 | `(i32 i32) -> (i32)` |
| `zS1I` | func | 757 | `(i32 i32) -> (i32)` |
| `rAmE` | func | 1529 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `cyAI` | func | 3397 | `() -> (i32)` |
| `DPMH` | func | 1613 | `(i32 i32) -> (i32)` |
| `EjvM` | func | 2625 | `(i32) -> (i32)` |
| `gTz8` | func | 1480 | `(i32 f64 f64) -> (i32)` |
| `memory` | memory | 0 | `` |
| `bFzA` | func | 2638 | `(i32) -> (f64)` |
| `qXf3` | func | 1694 | `(i32 f64 f64 f64) -> (i32)` |
| `P1f3` | func | 2678 | `(i32) -> (i32)` |
| `Vg3K` | func | 2280 | `(i32 f64) -> (i32)` |
| `rAdP` | func | 1344 | `(i32 i32 i32) -> (i32)` |
| `v5ys` | func | 1427 | `(i32 i32 i32) -> (i32)` |
| `NpKJ` | func | 1560 | `(i32 i32 i32 i32) -> ()` |
| `hdKR` | func | 3193 | `(i32 i32 i32) -> (i32 i32)` |
| `O5B1` | func | 2660 | `(i32) -> (i32)` |
| `zlJm` | func | 2514 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `Vk8k` | func | 1506 | `(i32 i32) -> (i32)` |
| `Hytb` | func | 787 | `(i32 i32 i32 i32) -> (i32)` |
| `yhmg` | func | 670 | `(i32 i32) -> (i32)` |
| `rjAx` | func | 1803 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `oi6p` | func | 2624 | `(i32 i32) -> ()` |
| `CNbb` | func | 2647 | `(i32) -> (i32)` |
| `GHnY` | func | 2495 | `(i32 i32) -> (i32)` |
| `cjr2` | func | 1924 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `oajh` | func | 2324 | `(i32 i32) -> (i32)` |
| `GsJg` | func | 2670 | `(i32 i32) -> (i32)` |
| `L3jq` | func | 2204 | `(i32 i32) -> (i32)` |
| `lFNH` | func | 1180 | `(i32 i32) -> (i32)` |
| `deG3` | func | 1764 | `(i32) -> ()` |
| `Szxc` | func | 1588 | `(i32 i32) -> (i32)` |
| `j9LK` | func | 1956 | `(i32 i32 i32 i32) -> (i32)` |
| `mIeh` | func | 3373 | `(i32) -> ()` |
| `Cxgq` | func | 3166 | `(i32 i32 i32 i32) -> (i32)` |
| `hEQd` | func | 2640 | `(i32) -> (i32)` |
| `kRmP` | func | 2493 | `(i32 i32) -> (i32)` |
| `H5g1` | func | 3141 | `() -> ()` |
| `bxOl` | func | 2116 | `(i32 i32) -> ()` |
| `iKLp` | func | 3202 | `(i32 i32) -> (i32 i32)` |
| `KbGe` | func | 2012 | `(i32) -> ()` |
| `ohVv` | func | 3217 | `(i32) -> (i32 i32)` |
| `oD3T` | func | 3289 | `() -> (i32)` |
| `SqRR` | func | 2573 | `(i32) -> (i32)` |
| `oew6` | func | 2765 | `() -> (i32)` |
| `dCDB` | func | 3322 | `(i32) -> ()` |
| `AaAb` | func | 3173 | `(i32 i32) -> ()` |
| `nxho` | func | 607 | `(i32 i32 i32) -> (i32)` |
| `j7mo` | func | 967 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `HCIG` | func | 3216 | `(i32) -> (i32 i32)` |
| `zosH` | func | 3160 | `(i32 i32) -> (i32)` |
| `TVTo` | func | 2713 | `(i32 i32) -> ()` |
| `dodu` | func | 1616 | `(i32 f64) -> (f64)` |
| `x70L` | func | 944 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ANT3` | func | 2845 | `(i32 i32) -> ()` |
| `d2fo` | func | 748 | `(f64) -> (f64)` |
| `KRFs` | func | 458 | `(i32 f64 i32) -> (i32)` |
| `tZ2m` | func | 2256 | `(i32) -> (i32)` |
| `j2qg` | func | 1387 | `(i32 i32) -> (i32)` |
| `XWJA` | func | 795 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `VpYz` | func | 3215 | `(i32) -> (i32 i32)` |
| `G0RB` | func | 1986 | `(i32 i32) -> ()` |
| `NWWL` | func | 812 | `(i32 i32 i32) -> (i32)` |
| `AUDh` | func | 1582 | `(i32 i32 i32 i32) -> (i32)` |
| `jFtr` | func | 1413 | `(i32 i32) -> (i32)` |
| `iHkC` | func | 1690 | `(i32 i32) -> ()` |
| `C2aX` | func | 3212 | `(i32) -> (i32 i32)` |
| `zmHi` | func | 2532 | `(i32 i32) -> (i32)` |
| `yt52` | func | 2658 | `(i32) -> (i32)` |
| `jVyG` | func | 2659 | `(i32 i32) -> ()` |
| `STv1` | func | 790 | `(i32) -> (i32)` |
| `ayn6` | func | 980 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XnIg` | func | 1350 | `(i32 i32 i32) -> ()` |
| `Ornp` | func | 1997 | `(i32 i32) -> (i32)` |
| `hL7N` | func | 3261 | `(i32 i32) -> ()` |
| `tdp4` | func | 1649 | `(i32 i32 i32 i32) -> (i32)` |
| `oNF7` | func | 2727 | `(i32) -> ()` |
| `HblU` | func | 2543 | `(i32 i32 i32 i32) -> (i32)` |
| `bNrT` | func | 2643 | `(i32) -> (i32)` |
| `awZx` | func | 2834 | `(i32 i32) -> ()` |
| `rN16` | func | 1485 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `famH` | func | 1848 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BJ3n` | func | 3368 | `() -> (f64)` |
| `ZRwT` | func | 3199 | `(i32 i32) -> (i32 i32)` |
| `jjnp` | func | 3203 | `(i32 i32) -> (i32 i32)` |
| `iXtb` | func | 2468 | `(i32 i32 i32 i32) -> ()` |
| `Xwut` | func | 3198 | `(i32 i32) -> (i32 i32)` |
| `G6XE` | func | 1534 | `() -> (i32)` |
| `pYeG` | func | 1401 | `(i32) -> ()` |
| `MaH6` | func | 2440 | `(i32 i32) -> ()` |
| `MWjG` | func | 2077 | `(i32) -> (i32)` |
| `VlrL` | func | 3329 | `(i32) -> ()` |
| `cCAc` | func | 2654 | `(i32 i32) -> ()` |
| `fAMD` | func | 2657 | `(i32) -> (i32)` |
| `V8Vk` | func | 1579 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Qijc` | func | 1601 | `(i32 i32) -> (i32)` |
| `GTGw` | func | 2177 | `(i32 i32) -> ()` |
| `kJaj` | func | 2744 | `(i32) -> ()` |
| `TROA` | func | 2004 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `c3ei` | func | 3213 | `(i32) -> (i32 i32)` |
| `hbk2` | func | 2679 | `(i32) -> (i32)` |
| `CaRl` | func | 1301 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `xqKW` | func | 2669 | `(i32 i32) -> (i32)` |
| `lYmp` | func | 1324 | `(i32 i32) -> (i32)` |
| `tUBe` | func | 2349 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SIiz` | func | 1867 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 774 · max 774
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2745608, `i32` = i32.const 2746276

## Functions

- 3,104 bodies · 4,357,048 code bytes · avg 1.4 KB
- instruction scan: 3,104 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 114 |
| <= 128 bytes | 263 |
| <= 256 bytes | 404 |
| <= 512 bytes | 729 |
| <= 1024 bytes | 615 |
| <= 2048 bytes | 450 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 105 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,108 | 89,519 | local.get×26371, i32.const×9958, i32.load×5653, local.set×4918, local.tee×4607 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 111,338 | 54,016 | local.get×15144, i32.const×6356, i32.add×3142, local.set×2995, i32.load×2984 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,083 | 25,535 | local.get×7517, i32.const×3314, local.set×1403, i32.add×1309, i32.load×1259 |
| 3 | `(i32 i32) -> ()` | 105 | 36,507 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,744 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32) -> ()` | 15 | 19,092 | 9,086 | local.get×2270, i32.load×1181, local.tee×955, i32.const×877, end×650 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 66 | 19,456 | 8,831 | local.get×2502, i32.const×1166, i32.load×538, i32.add×416, local.tee×408 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 26 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32) -> (i32)` | 153 | 24,837 | 11,403 | local.get×3356, i32.const×1181, local.set×628, i32.load×600, br_if×556 |
| 32 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,804 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 219 | `(i32 i32) -> ()` | 10 | 32,283 | 15,580 | local.get×5508, i32.load×1508, i32.const×1186, end×982, i32.add×885 |
| 239 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 774 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1692 | `(i32 i32) -> (i32)` | 179 | 53,758 | 19,435 | local.get×6476, i32.const×2531, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2124 | `(i32 i32) -> ()` | 111 | 39,748 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2771 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 3053 | `(i32 i32 i32 i32) -> ()` | 137 | 31,668 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3072 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatD2D2ArrayCubeD3Some..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 583,096 |
| `i32.const` | 243,565 |
| `local.tee` | 107,639 |
| `local.set` | 102,400 |
| `i32.load` | 101,169 |
| `i32.add` | 93,764 |
| `end` | 85,659 |
| `br_if` | 69,437 |
| `i32.store` | 49,936 |
| `block` | 39,980 |
| `i64.const` | 35,090 |
| `i64.store` | 35,087 |
| `if` | 33,011 |
| `call` | 31,975 |
| `i32.sub` | 26,463 |
| `i64.load` | 26,270 |
| `br` | 25,007 |
| `i32.eqz` | 21,265 |
| `select` | 18,345 |
| `i32.and` | 17,936 |
| `i32.shl` | 17,681 |
| `i32.ne` | 17,077 |
| `i32.load8_u` | 16,653 |
| `i32.eq` | 15,036 |
| `i32.store8` | 13,607 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,104/3,104 (degraded: 0)
