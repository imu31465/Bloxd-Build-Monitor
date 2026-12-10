# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `u5xdw.1043d2f9` · analyzed 2026-12-11T01:40:03+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.001496cea29840dfa03a.wasm
> 6,353,440 bytes (6.1 MB) · sha256 `aab589f7da56b5d0…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,362,095 → 6,353,440 bytes (-8,655)
- defined functions 3,171 → 3,169
- code bytes 4,388,768 → 4,379,899
- data bytes 1,908,573 → 1,908,763
- name-section module id `3a6a96667e723bbf.11540` → `efa74cffeace2506.11562`
- export signatures: +1 × `(i32 i32) -> ()`; +2 × `(i32 i32 i32) -> (i32)`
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
| name-section module id | `efa74cffeace2506.11562` |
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
| 0 | `aZxq.OAay` | memory | `[128..14648]` |
| 0 | `aZxq.uI3p` | func | `(i32) -> (f64)` |
| 1 | `aZxq.CEQd` | func | `(i32) -> (i32)` |
| 2 | `aZxq.p5M9` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `aZxq.E99O` | func | `(i32) -> (i32)` |
| 4 | `aZxq.kXLQ` | func | `(i32) -> ()` |
| 5 | `aZxq.bNMy` | func | `(i32 i32) -> ()` |
| 6 | `aZxq.AKF9` | func | `(i32 i32) -> ()` |
| 7 | `aZxq.DJTx` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `aZxq.MuYg` | func | `(i32 i32) -> (i32)` |
| 9 | `aZxq.oiAe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `aZxq.a53S` | func | `(i32 i32) -> (i32)` |
| 11 | `aZxq.gbou` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `aZxq.gziC` | func | `(i32) -> (i32)` |
| 13 | `aZxq.D1qS` | func | `(i32 i32) -> (i32)` |
| 14 | `aZxq.mJHb` | func | `(i32 i32) -> (i32)` |
| 15 | `aZxq.WaWd` | func | `(i32 i32) -> ()` |
| 16 | `aZxq.RyZ2` | func | `(i32) -> (i32)` |
| 17 | `aZxq.hT9M` | func | `(i32) -> (i32)` |
| 18 | `aZxq.K4fH` | func | `(i32) -> (i32)` |
| 19 | `aZxq.Ds8G` | func | `(i32) -> ()` |
| 20 | `aZxq.Fwqd` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `aZxq.Dvxq` | func | `(i32) -> ()` |
| 22 | `aZxq.jb5p` | func | `(i32 i32) -> ()` |
| 23 | `aZxq.ho1J` | func | `(i32 i32) -> ()` |
| 24 | `aZxq.b0Xv` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `aZxq.y4gD` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `aZxq.VABS` | func | `(i32 i32) -> (i32)` |
| 27 | `aZxq.Q0PW` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `aZxq.GXkp` | func | `(i32) -> (i32)` |
| 29 | `aZxq.IJi0` | func | `(i32 i32) -> ()` |
| 30 | `aZxq.dfOS` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `aZxq.UFcy` | func | `(i32) -> (i32)` |
| 32 | `aZxq.IRCN` | func | `(i32) -> (i32)` |
| 33 | `aZxq.Oep0` | func | `(i32) -> (i32)` |
| 34 | `aZxq.Sdtp` | func | `(i32 i32) -> (i32)` |
| 35 | `aZxq.OzqY` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `aZxq.lGgt` | func | `(i32) -> (i32)` |
| 37 | `aZxq.NRc4` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `aZxq.v6GV` | func | `(i32) -> (i32)` |
| 39 | `aZxq.rgPA` | func | `(i32 i32) -> ()` |
| 40 | `aZxq.q8WF` | func | `(i32 i32) -> (i32)` |
| 41 | `aZxq.DVzU` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `aZxq.avzV` | func | `(i32) -> (i32)` |
| 43 | `aZxq.EZjB` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `aZxq.uQGL` | func | `() -> (f64)` |
| 45 | `aZxq.VG6s` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `aZxq.WK0z` | func | `() -> (i32)` |
| 47 | `aZxq.Ruep` | func | `(i32) -> ()` |
| 48 | `aZxq.utLb` | func | `(i32 i32 i32) -> ()` |
| 49 | `aZxq.ovio` | func | `(i32 i32 i32 i32) -> ()` |
| 50 | `aZxq.Go9M` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `aZxq.uaBu` | func | `(i32 i32) -> ()` |
| 52 | `aZxq.UZO9` | func | `(i32 i32) -> ()` |
| 53 | `aZxq.cCNW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `aZxq.F2CH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `aZxq.ozkw` | func | `(i32 f32 f32) -> ()` |
| 56 | `aZxq.WuqU` | func | `(i32 f32 f32) -> ()` |
| 57 | `aZxq.lDa5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `aZxq.AhJf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `aZxq.mgOn` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `aZxq.z9G0` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `aZxq.TSVl` | func | `(i32 i32 i32) -> ()` |
| 62 | `aZxq.vOd7` | func | `(i32 i32 i32) -> ()` |
| 63 | `aZxq.I4X2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `aZxq.rF88` | func | `(i32 i32 i32) -> ()` |
| 65 | `aZxq.mGTK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `aZxq.Gqn7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `aZxq.a5WY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `aZxq.Ob8X` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `aZxq.rNyr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `aZxq.KogW` | func | `(i32) -> (i32)` |
| 71 | `aZxq.qqkT` | func | `(i32) -> ()` |
| 72 | `aZxq.vnl6` | func | `(i32) -> ()` |
| 73 | `aZxq.LqFb` | func | `(i32) -> ()` |
| 74 | `aZxq.DIGk` | func | `(i32) -> (i32)` |
| 75 | `aZxq.bUcF` | func | `(i32 i32) -> (i32)` |
| 76 | `aZxq.HZjO` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `aZxq.FamM` | func | `(i32 i32 i32) -> ()` |
| 78 | `aZxq.Jec0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `aZxq.I4C4` | func | `() -> (f64)` |
| 80 | `aZxq.ZKdA` | func | `() -> (f64)` |
| 81 | `aZxq.J6H9` | func | `(i32 i32) -> ()` |
| 82 | `aZxq.ptYk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `aZxq.xC4d` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `aZxq.Rqlq` | func | `(i32 i32 i32) -> ()` |
| 85 | `aZxq.KAsX` | func | `(i32 i32 i32) -> ()` |
| 86 | `aZxq.CsEb` | func | `(i32 i32) -> ()` |
| 87 | `aZxq.wsgE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `aZxq.iGbw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `aZxq.SlmR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `aZxq.sbaw` | func | `(i32 i32) -> ()` |
| 91 | `aZxq.LzGM` | func | `(i32 i32) -> ()` |
| 92 | `aZxq.W537` | func | `(i32) -> (i32)` |
| 93 | `aZxq.vX5m` | func | `(i32 i32 i32) -> ()` |
| 94 | `aZxq.IW13` | func | `(i32 i32 i32) -> ()` |
| 95 | `aZxq.JGMt` | func | `(i32) -> (i32)` |
| 96 | `aZxq.fdfL` | func | `(i32) -> (i32)` |
| 97 | `aZxq.btAw` | func | `(i32 i32) -> ()` |
| 98 | `aZxq.QZcP` | func | `(i32 i32) -> ()` |
| 99 | `aZxq.ordK` | func | `(i32 i32) -> ()` |
| 100 | `aZxq.jyBY` | func | `(i32 i32) -> ()` |
| 101 | `aZxq.yAi3` | func | `(i32 i32 i32) -> ()` |
| 102 | `aZxq.isJc` | func | `(i32 i32 i32) -> ()` |
| 103 | `aZxq.WZ9t` | func | `(i32 i32 f32) -> ()` |
| 104 | `aZxq.ubhT` | func | `(i32 i32 f32) -> ()` |
| 105 | `aZxq.c7dU` | func | `(i32 i32 i32) -> ()` |
| 106 | `aZxq.O4Jc` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `aZxq.Azw1` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `aZxq.udQ8` | func | `(i32 i32) -> ()` |
| 109 | `aZxq.oEAQ` | func | `(i32 i32) -> ()` |
| 110 | `aZxq.FSX1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `aZxq.gdGf` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `aZxq.fJm6` | func | `(i32 i32 i32) -> ()` |
| 113 | `aZxq.mOfW` | func | `(i32 i32 i32) -> ()` |
| 114 | `aZxq.OA4f` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `aZxq.wHgt` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `aZxq.e8as` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `aZxq.AreC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `aZxq.roFV` | func | `(i32 i32) -> ()` |
| 119 | `aZxq.GbP1` | func | `(i32 i32) -> ()` |
| 120 | `aZxq.tyOs` | func | `(i32 i32) -> (i32)` |
| 121 | `aZxq.xQdq` | func | `(i32 i32) -> (i32)` |
| 122 | `aZxq.rYjM` | func | `(i32) -> (i32)` |
| 123 | `aZxq.tyhN` | func | `(i32) -> (i32)` |
| 124 | `aZxq.skpZ` | func | `(i32 i32) -> ()` |
| 125 | `aZxq.CrYk` | func | `(i32 i32) -> ()` |
| 126 | `aZxq.rEfj` | func | `(i32) -> (i32)` |
| 127 | `aZxq.r34n` | func | `(i32) -> (i32)` |
| 128 | `aZxq.DKhI` | func | `(i32) -> (i32)` |
| 129 | `aZxq.zgTv` | func | `(i32 i32) -> ()` |
| 130 | `aZxq.VwvA` | func | `(i32 i32) -> ()` |
| 131 | `aZxq.fl0G` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `aZxq.ZmZt` | func | `(i32 i32 i32) -> ()` |
| 133 | `aZxq.L0CT` | func | `(i32 i32 i32) -> ()` |
| 134 | `aZxq.Bg19` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `aZxq.kcE5` | func | `(i32 i32) -> ()` |
| 136 | `aZxq.e5RN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `aZxq.sepx` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `aZxq.W7uT` | func | `(i32) -> ()` |
| 139 | `aZxq.G8Wn` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `aZxq.KFJU` | func | `(i32 i32 i32) -> ()` |
| 141 | `aZxq.QhNA` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `aZxq.s4aQ` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `aZxq.K2xX` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `aZxq.OMIS` | func | `(i32 i32) -> ()` |
| 145 | `aZxq.sLvy` | func | `(i32) -> (i32)` |
| 146 | `aZxq.SZjG` | func | `(i32 i32) -> ()` |
| 147 | `aZxq.z6xo` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `aZxq.roCa` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `aZxq.fNA4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `aZxq.gPl3` | func | `(i32 i32) -> ()` |
| 151 | `aZxq.OEzn` | func | `(i32 i32) -> ()` |
| 152 | `aZxq.edsU` | func | `(i32 i32) -> ()` |
| 153 | `aZxq.e9Di` | func | `(i32 i32) -> ()` |
| 154 | `aZxq.zV6m` | func | `(i32) -> (i32)` |
| 155 | `aZxq.cYmJ` | func | `(i32) -> (i32)` |
| 156 | `aZxq.mZEL` | func | `(i32) -> (i32)` |
| 157 | `aZxq.RgbF` | func | `(i32) -> (i32)` |
| 158 | `aZxq.xFmU` | func | `(i32) -> (i32)` |
| 159 | `aZxq.Eocz` | func | `(i32) -> (i32)` |
| 160 | `aZxq.LRNI` | func | `() -> (i32)` |
| 161 | `aZxq.B1LJ` | func | `() -> (i32)` |
| 162 | `aZxq.xmjC` | func | `() -> (i32)` |
| 163 | `aZxq.MdJA` | func | `() -> (i32)` |
| 164 | `aZxq.axxQ` | func | `(i32 i32) -> (i32)` |
| 165 | `aZxq.ZsU8` | func | `(i32) -> ()` |
| 166 | `aZxq.scri` | func | `(i32 i32) -> (i32)` |
| 167 | `aZxq.gV6i` | func | `(i32) -> (i32)` |
| 168 | `aZxq.zOtz` | func | `(i32) -> (i32)` |
| 169 | `aZxq.c0WO` | func | `(i32 i32) -> ()` |
| 170 | `aZxq.pWVn` | func | `(i32) -> (i32)` |
| 171 | `aZxq.v0Mv` | func | `(i32 i32) -> ()` |
| 172 | `aZxq.Nscl` | func | `(i32) -> (i32)` |
| 173 | `aZxq.Fr9u` | func | `(i32) -> (i32)` |
| 174 | `aZxq.yURT` | func | `(i32) -> ()` |
| 175 | `aZxq.CP61` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `aZxq.fgXK` | func | `(i32) -> (i32)` |
| 177 | `aZxq.bEP1` | func | `(i32) -> (i32)` |
| 178 | `aZxq.OeQ9` | func | `(i32 i32) -> (i32)` |
| 179 | `aZxq.z0Iw` | func | `(i32) -> ()` |
| 180 | `aZxq.vvyo` | func | `(i32) -> (i32)` |
| 181 | `aZxq.REZy` | func | `(i32 i32) -> (i32)` |
| 182 | `aZxq.K0IG` | func | `() -> (i32)` |
| 183 | `aZxq.Kqfs` | func | `(i32 i32) -> (i32)` |
| 184 | `aZxq.B5rV` | func | `(i32 i32) -> ()` |
| 185 | `aZxq.Kz8C` | func | `(i32 i32) -> ()` |
| 186 | `aZxq.macB` | func | `(i32 i32) -> ()` |
| 187 | `aZxq.S5Go` | func | `(i32 i32) -> ()` |
| 188 | `aZxq.NsnB` | func | `(i32 i32 i32) -> ()` |
| 189 | `aZxq.YUKC` | func | `(i32 i32 i32) -> ()` |
| 190 | `aZxq.eXK8` | func | `(i32 i32) -> ()` |
| 191 | `aZxq.XmAi` | func | `(i32 i32) -> ()` |
| 192 | `aZxq.j6Sr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `aZxq.cpI0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `aZxq.ae0Y` | func | `(i32 i32) -> ()` |
| 195 | `aZxq.mniM` | func | `(i32 i32) -> ()` |
| 196 | `aZxq.wG8R` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `aZxq.hORt` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `aZxq.yl7Y` | func | `(i32 f32) -> ()` |
| 199 | `aZxq.AIzo` | func | `(i32 f32) -> ()` |
| 200 | `aZxq.OZey` | func | `(i32 i32) -> ()` |
| 201 | `aZxq.V3d9` | func | `(i32 i32) -> ()` |
| 202 | `aZxq.RipP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `aZxq.l1Uh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `aZxq.Ed1o` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `aZxq.EQa8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `aZxq.M7ch` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `aZxq.Ej7R` | func | `(i32) -> (i32)` |
| 208 | `aZxq.FdYQ` | func | `(i32) -> (i32)` |
| 209 | `aZxq.obc0` | func | `(i32 i32 i32) -> ()` |
| 210 | `aZxq.SK95` | func | `(i32 i32 i32) -> ()` |
| 211 | `aZxq.y5Rh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `aZxq.XtET` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `aZxq.I69y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `aZxq.igFg` | func | `(i32) -> (i32)` |
| 215 | `aZxq.Lbql` | func | `(i32) -> (i32)` |
| 216 | `aZxq.Qhyd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `aZxq.Sd99` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `aZxq.iocQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `aZxq.rmC4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `aZxq.H4CL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `aZxq.Tktt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `aZxq.Poyf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `aZxq.v8C8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `aZxq.YiqW` | func | `(i32 i32 i32) -> ()` |
| 225 | `aZxq.Up8U` | func | `(i32 i32 i32) -> ()` |
| 226 | `aZxq.PmVX` | func | `(i32 i32) -> ()` |
| 227 | `aZxq.AJYN` | func | `(i32 i32) -> ()` |
| 228 | `aZxq.dd9L` | func | `(i32 i32) -> ()` |
| 229 | `aZxq.tSMc` | func | `(i32 i32) -> ()` |
| 230 | `aZxq.tqDP` | func | `(i32 i32) -> ()` |
| 231 | `aZxq.o4tP` | func | `(i32 i32) -> ()` |
| 232 | `aZxq.N2om` | func | `(i32 f32 f32) -> ()` |
| 233 | `aZxq.h99C` | func | `(i32 f32 f32) -> ()` |
| 234 | `aZxq.R2dk` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `aZxq.QU5H` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `aZxq.K3JI` | func | `(i32 i32 i32) -> ()` |
| 237 | `aZxq.SgXY` | func | `(i32 i32) -> ()` |
| 238 | `aZxq.JjN2` | func | `(i32 i32) -> ()` |
| 239 | `aZxq.ZeZ4` | func | `(i32 i32 i32) -> ()` |
| 240 | `aZxq.JtbC` | func | `(i32 i32 i32) -> ()` |
| 241 | `aZxq.CajT` | func | `(i32 i32 i32) -> ()` |
| 242 | `aZxq.rvq9` | func | `(i32 i32 i32) -> ()` |
| 243 | `aZxq.uKnP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `aZxq.pNfy` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `aZxq.X27e` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `aZxq.W8x0` | func | `(i32 i32 i32) -> ()` |
| 247 | `aZxq.gKly` | func | `(i32 i32 i32) -> ()` |
| 248 | `aZxq.KO1k` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `aZxq.vIPO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `aZxq.Lv2Z` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `aZxq.pzsB` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `aZxq.VA5a` | func | `(i32) -> (i32)` |
| 253 | `aZxq.BmNQ` | func | `(i32) -> (i32)` |
| 254 | `aZxq.sRk6` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `aZxq.Yt7i` | func | `(i32 i32) -> ()` |
| 256 | `aZxq.mi7d` | func | `(i32 i32) -> ()` |
| 257 | `aZxq.DXkU` | func | `(i32 i32) -> (i32)` |
| 258 | `aZxq.hYcw` | func | `(i32 i32) -> (i32)` |
| 259 | `aZxq.Xt5c` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `aZxq.Cqx2` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `aZxq.g8ck` | func | `(i32 i32) -> ()` |
| 262 | `aZxq.GIio` | func | `(i32 i32) -> ()` |
| 263 | `aZxq.VETR` | func | `(i32) -> (i32)` |
| 264 | `aZxq.kjcO` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `aZxq.FktG` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `aZxq.mWYj` | func | `(i32) -> ()` |
| 267 | `aZxq.OKvi` | func | `(i32 i32) -> ()` |
| 268 | `aZxq.jHkZ` | func | `(i32 i32) -> ()` |
| 269 | `aZxq.SYSf` | func | `(i32 i32) -> ()` |
| 270 | `aZxq.mcjI` | func | `(i32 i32) -> ()` |
| 271 | `aZxq.Yjl2` | func | `(i32 i32) -> ()` |
| 272 | `aZxq.jR2x` | func | `(i32 i32) -> ()` |
| 273 | `aZxq.Gj73` | func | `(i32 i32) -> ()` |
| 274 | `aZxq.tbOC` | func | `(i32 i32) -> ()` |
| 275 | `aZxq.owCH` | func | `(i32) -> (i32)` |
| 276 | `aZxq.lKOE` | func | `(i32) -> (i32)` |
| 277 | `aZxq.yAow` | func | `(i32) -> (i32)` |
| 278 | `aZxq.lOZH` | func | `(i32) -> (i32)` |
| 279 | `aZxq.WqdL` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `aZxq.lnH1` | func | `(i32) -> ()` |
| 281 | `aZxq.X27B` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `aZxq.O9xc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `aZxq.F8si` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `aZxq.K5gU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `aZxq.ozbx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `aZxq.UfCY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `aZxq.c5vF` | func | `(i32) -> (i32)` |
| 288 | `aZxq.H0i5` | func | `(i32) -> (i32)` |
| 289 | `aZxq.lJ4O` | func | `(i32 i32) -> ()` |
| 290 | `aZxq.vQ3X` | func | `(i32) -> ()` |
| 291 | `aZxq.oh0V` | func | `(i32 i32) -> ()` |
| 292 | `aZxq.iahw` | func | `(i32) -> (i32)` |
| 293 | `aZxq.qiad` | func | `(i32 i32) -> (i32)` |
| 294 | `aZxq.vtor` | func | `(i32 i32) -> (i32)` |
| 295 | `aZxq.BpoG` | func | `(i32 i32) -> (i32)` |
| 296 | `aZxq.lA8z` | func | `(f64) -> (i32)` |
| 297 | `aZxq.ZOML` | func | `(i32 i32) -> (i32)` |
| 298 | `aZxq.IdvS` | func | `(i32 i32) -> (i32)` |
| 299 | `aZxq.oFvF` | func | `(i32 i32) -> (i32)` |
| 300 | `aZxq.blmO` | func | `(i32 i32) -> (i32)` |
| 301 | `aZxq.YnkX` | func | `(i32 i32) -> (i32)` |
| 302 | `aZxq.rmB3` | func | `(i32 i32) -> (i32)` |
| 303 | `aZxq.XoGc` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `p8br` | func | 2687 | `(i32) -> (i32)` |
| `tpOh` | func | 1579 | `(i32 i32 i32 i32) -> ()` |
| `Bzeb` | func | 1953 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `P3bh` | func | 3438 | `(i32) -> ()` |
| `p7GT` | func | 3462 | `() -> (i32)` |
| `Te0L` | func | 708 | `(i32 i32) -> (i32)` |
| `fDMi` | func | 2156 | `(i32 i32) -> ()` |
| `Gg2V` | func | 1635 | `(i32 f64) -> (f64)` |
| `AEgj` | func | 1620 | `(i32 i32) -> (i32)` |
| `jMdN` | func | 2515 | `(i32 i32 i32 i32) -> ()` |
| `Hpuu` | func | 963 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `xssO` | func | 2619 | `(i32) -> (i32)` |
| `KIu0` | func | 743 | `(f64) -> (f64)` |
| `cxdN` | func | 3265 | `(i32 i32) -> (i32 i32)` |
| `IWWa` | func | 1606 | `(i32 i32) -> (i32)` |
| `tLaw` | func | 2115 | `(i32) -> (i32)` |
| `gU5c` | func | 946 | `(i32 i32) -> (i32)` |
| `Cnoq` | func | 2535 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `k33C` | func | 1418 | `(i32 i32) -> (i32)` |
| `Jy9d` | func | 2729 | `(i32) -> (i32)` |
| `aX5A` | func | 720 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `etBc` | func | 1876 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cSyN` | func | 3072 | `(i32) -> (i32)` |
| `H16j` | func | 1770 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Fagy` | func | 1485 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `DNbU` | func | 601 | `(i32 i32 i32) -> (i32)` |
| `TqtE` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `WrRO` | func | 3394 | `(i32) -> ()` |
| `WlUD` | func | 454 | `(i32 f64 i32) -> (i32)` |
| `rnJy` | func | 2640 | `(i32) -> (i32)` |
| `YVBO` | func | 1415 | `(i32) -> ()` |
| `G1KN` | func | 1968 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `jrnr` | func | 2541 | `(i32 i32) -> (i32)` |
| `z0QO` | func | 2303 | `(i32) -> (i32)` |
| `c0ie` | func | 1354 | `(i32 i32 i32) -> (i32)` |
| `jui3` | func | 3234 | `(i32 i32) -> ()` |
| `Z0ih` | func | 1667 | `(i32 i32 i32 i32) -> (i32)` |
| `mYq4` | func | 2777 | `(i32) -> ()` |
| `iwJu` | func | 2730 | `(i32 i32) -> ()` |
| `F2OA` | func | 1381 | `(i32) -> (i32)` |
| `Xwcy` | func | 3028 | `(i32) -> (i32)` |
| `UUQX` | func | 3263 | `(i32 i32) -> (i32 i32)` |
| `QaUg` | func | 3290 | `() -> (i32 i32)` |
| `VAwf` | func | 1299 | `(i32 i32 i32 i32) -> (i32)` |
| `nFaT` | func | 2796 | `(i32) -> ()` |
| `Npx1` | func | 3201 | `() -> ()` |
| `f6zC` | func | 2887 | `(i32 i32) -> ()` |
| `utdX` | func | 3274 | `(i32) -> (i32 i32)` |
| `L4XW` | func | 2486 | `(i32 i32) -> ()` |
| `U0z8` | func | 2689 | `(i32) -> (i32)` |
| `llX9` | func | 2670 | `(i32 i32) -> ()` |
| `DdKd` | global | 1 | `` |
| `f7JM` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `goFw` | func | 2461 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `fE2T` | func | 2695 | `(i32) -> (i32)` |
| `eR7N` | func | 2817 | `() -> (i32)` |
| `cJSB` | func | 1600 | `(i32 i32 i32 i32) -> (i32)` |
| `c2cN` | func | 2328 | `(i32 f64) -> (i32)` |
| `wZDt` | func | 3386 | `() -> ()` |
| `yfDT` | func | 2577 | `(i32 i32) -> (i32)` |
| `jxdZ` | func | 2540 | `(i32 i32) -> (i32)` |
| `srk1` | func | 3463 | `() -> (i32)` |
| `MnCz` | func | 1185 | `(i32 i32) -> (i32)` |
| `lAV2` | func | 2341 | `(i32 i32) -> (i32)` |
| `Y6HS` | func | 976 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZI7D` | func | 744 | `(i32) -> (i32)` |
| `ZzfH` | func | 2693 | `(i32) -> (i32)` |
| `KnAU` | func | 1373 | `(i32) -> (i32)` |
| `wdtp` | func | 945 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `TylW` | func | 3254 | `(i32 i32 i32) -> (i32 i32)` |
| `WLNx` | func | 783 | `(i32 i32 i32 i32) -> (i32)` |
| `LDPF` | func | 2900 | `(i32 i32 i32) -> (i32)` |
| `NscO` | func | 1632 | `(i32 i32) -> (i32)` |
| `f9EJ` | func | 2763 | `(i32 i32) -> ()` |
| `M2fd` | func | 3288 | `() -> (i32 i32)` |
| `xSp3` | func | 2017 | `(i32 i32) -> ()` |
| `QGK3` | func | 3432 | `() -> (f64)` |
| `ES6I` | func | 3385 | `(i32) -> ()` |
| `oTiW` | func | 755 | `(i32 i32) -> (i32)` |
| `YCGo` | func | 1486 | `(i32 f64 f64) -> (i32)` |
| `ijCN` | func | 1395 | `(i32 i32) -> (i32)` |
| `cZl3` | func | 1645 | `(i32 i32 i32) -> (i32)` |
| `aQ6R` | func | 1433 | `(i32 i32 i32) -> (i32)` |
| `imn8` | func | 1548 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `cmDW` | func | 1633 | `(i32 i32) -> (i32)` |
| `iQh9` | func | 665 | `(i32 i32) -> (i32)` |
| `TbDO` | func | 3275 | `(i32) -> (i32 i32)` |
| `aJ3D` | func | 3039 | `(i32) -> (i32)` |
| `vgBf` | func | 3277 | `(i32) -> (i32 i32)` |
| `hMlR` | func | 2709 | `(i32) -> (i32)` |
| `bEnQ` | func | 2182 | `(i32 f64) -> (i32)` |
| `ERJN` | func | 3273 | `(i32) -> (i32 i32)` |
| `Wb2c` | func | 2455 | `(i32 f64) -> (i32)` |
| `AFsb` | func | 2708 | `(i32 i32) -> ()` |
| `MvHF` | func | 2045 | `(i32) -> ()` |
| `mZpx` | func | 1833 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `UcLf` | func | 3323 | `(i32 i32) -> ()` |
| `h6xA` | global | 2 | `` |
| `HTL3` | func | 1898 | `(i32 i32) -> (i32)` |
| `d2NI` | func | 1882 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Rh3z` | func | 3050 | `(i32) -> ()` |
| `y3h6` | func | 1513 | `(i32 i32) -> (i32)` |
| `Mc4S` | func | 2220 | `(i32 i32) -> ()` |
| `lbtS` | func | 1552 | `() -> (i32)` |
| `a5cx` | func | 1700 | `(i32 i32) -> (i32)` |
| `OmZY` | func | 2688 | `(i32) -> (i32)` |
| `rezh` | func | 2199 | `(i32 f64 f64 f64) -> (i32)` |
| `Stk7` | func | 2694 | `(i32) -> (i32)` |
| `rsBq` | func | 2037 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `TZVK` | func | 1186 | `(i32 i32) -> ()` |
| `eh2Q` | func | 1790 | `(i32) -> ()` |
| `B2Oa` | func | 3276 | `(i32) -> (i32 i32)` |
| `OnOk` | func | 2671 | `(i32) -> (i32)` |
| `xkGt` | func | 2720 | `(i32 i32) -> (i32)` |
| `C5m8` | func | 2703 | `(i32) -> ()` |
| `i7JI` | func | 1304 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `XoQy` | func | 2394 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RbSB` | func | 1595 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EidI` | func | 2778 | `() -> (i32)` |
| `lMzr` | func | 2690 | `(i32) -> (i32)` |
| `xGt1` | func | 3264 | `(i32 i32) -> (i32 i32)` |
| `vccc` | func | 3314 | `(i32 i32 i32 i32) -> ()` |
| `T1JM` | func | 1961 | `() -> (i32)` |
| `y1LV` | func | 1985 | `(i32 i32 i32 i32) -> (i32)` |
| `wIPG` | func | 2727 | `(i32) -> (i32)` |
| `x6i0` | func | 3322 | `(i32 i32 i32) -> ()` |
| `g4UW` | func | 1688 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `n5pZ` | func | 2898 | `(i32 i32) -> ()` |
| `cY3U` | func | 2728 | `(i32) -> (i32)` |
| `fPGc` | func | 3378 | `(i32 i32 i32) -> ()` |
| `TrTg` | func | 2454 | `(i32 i32) -> ()` |
| `HBHp` | func | 3262 | `(i32 i32) -> (i32 i32)` |
| `i1XT` | func | 1334 | `(i32 i32 i32) -> ()` |
| `cmqE` | func | 1556 | `(i32) -> (i32)` |
| `RtB7` | func | 3221 | `(i32 i32) -> (i32)` |
| `ZLWE` | func | 2816 | `(i32 i32) -> ()` |
| `majZ` | func | 3289 | `() -> (i32 i32)` |
| `OEpc` | func | 1298 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `TUnO` | func | 1332 | `(i32 i32) -> (i32)` |
| `Scib` | func | 3227 | `(i32 i32 i32 i32) -> (i32)` |
| `yKUm` | func | 2543 | `(i32 i32) -> (i32)` |
| `bV8Q` | func | 2691 | `(i32) -> (i32)` |
| `gHA5` | func | 2370 | `(i32 i32) -> (i32)` |
| `avNb` | func | 2009 | `(i32 i32 f64 f64 f64) -> ()` |
| `nZdX` | func | 3260 | `(i32 i32) -> (i32 i32)` |
| `IMya` | func | 2707 | `(i32) -> (i32)` |
| `p0Mt` | func | 3015 | `(i32) -> (i32)` |
| `Cn0O` | func | 2542 | `(i32 i32) -> (i32)` |
| `xz9e` | func | 2706 | `(i32) -> (i32)` |
| `apeh` | func | 2702 | `(i32 i32) -> ()` |
| `awPV` | func | 809 | `(i32 i32 i32) -> (i32)` |
| `GltV` | func | 2116 | `(i32 i32 i32 i32) -> ()` |
| `xqpb` | func | 2719 | `(i32 i32) -> (i32)` |
| `plNP` | func | 3350 | `() -> (i32)` |
| `X9PJ` | func | 3437 | `(i32) -> (i32)` |
| `LCcX` | func | 3008 | `(i32) -> (i32)` |
| `OMGZ` | func | 2589 | `(i32 i32 i32 i32) -> (i32)` |
| `Kexe` | func | 1492 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `GyMP` | func | 2029 | `(i32 i32) -> (i32)` |
| `qe68` | func | 2704 | `(i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `jiWe` | func | 3276 | `(i32) -> (i32 i32)` |
| `dBqc` | func | 2686 | `(i32) -> (f64)` |
| `VkgK` | func | 1712 | `(i32 i32) -> ()` |
| `mRFF` | func | 2247 | `(i32 i32) -> (i32)` |
| `I54b` | func | 3261 | `(i32 i32) -> (i32 i32)` |
| `qqhJ` | func | 2096 | `(i32) -> (i32)` |
| `mj7T` | func | 1716 | `(i32 f64 f64 f64) -> (i32)` |
| `aUt6` | func | 2718 | `(i32) -> (i32)` |
| `aX4j` | func | 2692 | `(i32) -> (i32)` |
| `ZddL` | func | 3259 | `(i32 i32) -> (i32 i32)` |
| `FglH` | func | 3253 | `(i32 i32 i32) -> (i32 i32)` |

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
