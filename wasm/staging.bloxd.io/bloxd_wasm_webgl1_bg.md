# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `g2svyd.62c6887b` · analyzed 2026-12-07T06:03:42+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.7b9c0e894fc36ee98673.wasm
> 5,090,481 bytes (4.9 MB) · sha256 `2505eb3e426a9a99…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `5100a0db0627bfe7.11023` → `511c6d7be44be7e4.11023` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,008 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,212,789 (4.0 MB) |
| Total local variables | 32,385 |
| Instructions (scanable bodies) | 1,974,478 |
| Data segments / bytes | 3,896 / 829,617 |
| Element segments / entries | 1 / 750 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `511c6d7be44be7e4.11023` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,578 | 185 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,067 | 3008 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,507 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,218,321 | 3008 |
| 11 | data | 861,101 | 3896 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `JRMS.rn8f` | memory | `[128..14648]` |
| 0 | `JRMS.Rdar` | func | `(i32) -> (f64)` |
| 1 | `JRMS.dEEj` | func | `() -> (i32)` |
| 2 | `JRMS.Oqg9` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `JRMS.i10m` | func | `(i32) -> ()` |
| 4 | `JRMS.Bb3v` | func | `(i32 i32) -> (i32)` |
| 5 | `JRMS.YWy2` | func | `(i32) -> (i32)` |
| 6 | `JRMS.aTbn` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `JRMS.yOQW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `JRMS.BG8y` | func | `(i32) -> (i32)` |
| 9 | `JRMS.Xy3m` | func | `(i32 i32) -> ()` |
| 10 | `JRMS.scjv` | func | `(i32 i32) -> ()` |
| 11 | `JRMS.IRNF` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `JRMS.S5v1` | func | `(i32 i32) -> (i32)` |
| 13 | `JRMS.C3N3` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `JRMS.GLb6` | func | `(i32) -> (i32)` |
| 15 | `JRMS.HHbD` | func | `(i32 i32) -> (i32)` |
| 16 | `JRMS.vjC4` | func | `(i32 i32) -> (i32)` |
| 17 | `JRMS.OLnd` | func | `(i32 i32) -> ()` |
| 18 | `JRMS.nr1W` | func | `(i32) -> (i32)` |
| 19 | `JRMS.aDCJ` | func | `(i32) -> (i32)` |
| 20 | `JRMS.ckqg` | func | `(i32) -> (i32)` |
| 21 | `JRMS.r2U9` | func | `(i32) -> ()` |
| 22 | `JRMS.UyIr` | func | `(i32 i32) -> ()` |
| 23 | `JRMS.b9YV` | func | `(i32 i32) -> ()` |
| 24 | `JRMS.KYHm` | func | `(i32 i32) -> (i32)` |
| 25 | `JRMS.wnFR` | func | `(i32 i32) -> ()` |
| 26 | `JRMS.U7bz` | func | `(i32 i32) -> (i32)` |
| 27 | `JRMS.fC4l` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `JRMS.Q6JQ` | func | `(i32) -> (i32)` |
| 29 | `JRMS.dyAY` | func | `() -> (f64)` |
| 30 | `JRMS.KWJn` | func | `(i32 i32) -> ()` |
| 31 | `JRMS.U2KZ` | func | `(i32) -> (i32)` |
| 32 | `JRMS.vCCE` | func | `(i32) -> (i32)` |
| 33 | `JRMS.L8SY` | func | `(i32) -> ()` |
| 34 | `JRMS.L3M8` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `JRMS.QBbT` | func | `(i32) -> (i32)` |
| 36 | `JRMS.e3Rr` | func | `(i32) -> (i32)` |
| 37 | `JRMS.QOlo` | func | `(i32) -> (i32)` |
| 38 | `JRMS.Ca5Z` | func | `(i32 i32) -> (i32)` |
| 39 | `JRMS.bHGQ` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `JRMS.k4ee` | func | `(i32) -> (i32)` |
| 41 | `JRMS.BOxL` | func | `(i32 i32) -> ()` |
| 42 | `JRMS.Emyw` | func | `(i32 i32) -> (i32)` |
| 43 | `JRMS.x2c6` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `JRMS.CZ1a` | func | `(i32) -> (i32)` |
| 45 | `JRMS.Men4` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `JRMS.og0A` | func | `(i32) -> (i32)` |
| 47 | `JRMS.Wiz0` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `JRMS.WKOj` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `JRMS.BlGi` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 50 | `JRMS.y52n` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 51 | `JRMS.mj7G` | func | `(i32 i32 i32) -> ()` |
| 52 | `JRMS.wv1y` | func | `(i32 i32 i32) -> ()` |
| 53 | `JRMS.iw2l` | func | `(i32 i32 i32) -> ()` |
| 54 | `JRMS.n56J` | func | `(i32 i32) -> ()` |
| 55 | `JRMS.YGKy` | func | `(i32 i32) -> ()` |
| 56 | `JRMS.evQ6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `JRMS.q5Lr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `JRMS.D7PI` | func | `(i32 f32 f32) -> ()` |
| 59 | `JRMS.pM6u` | func | `(i32 f32 f32) -> ()` |
| 60 | `JRMS.M8oV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `JRMS.i4xG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `JRMS.LCwr` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `JRMS.q3Vx` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `JRMS.r9aP` | func | `(i32 i32 i32) -> ()` |
| 65 | `JRMS.o5BC` | func | `(i32 i32 i32) -> ()` |
| 66 | `JRMS.vyBa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `JRMS.c8SJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `JRMS.phKd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `JRMS.gQnr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `JRMS.k8R8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `JRMS.cZss` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `JRMS.lrJX` | func | `(i32) -> (i32)` |
| 73 | `JRMS.MTE6` | func | `(i32) -> ()` |
| 74 | `JRMS.a3Ua` | func | `(i32) -> (i32)` |
| 75 | `JRMS.RdxK` | func | `(i32 i32) -> (i32)` |
| 76 | `JRMS.VaME` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `JRMS.uzOQ` | func | `(i32 i32 i32) -> ()` |
| 78 | `JRMS.bZAs` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `JRMS.ctZ4` | func | `() -> (f64)` |
| 80 | `JRMS.IRdE` | func | `() -> (f64)` |
| 81 | `JRMS.YX0W` | func | `(i32 i32) -> ()` |
| 82 | `JRMS.fZaD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `JRMS.OIHj` | func | `(i32 i32 i32) -> ()` |
| 84 | `JRMS.vsvb` | func | `(i32 i32 i32) -> ()` |
| 85 | `JRMS.Pfox` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `JRMS.PoEo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `JRMS.mfVE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `JRMS.KKBN` | func | `(i32 i32) -> ()` |
| 89 | `JRMS.YHcu` | func | `(i32 i32) -> ()` |
| 90 | `JRMS.u3xd` | func | `(i32) -> (i32)` |
| 91 | `JRMS.HJUa` | func | `(i32 i32) -> ()` |
| 92 | `JRMS.oO0Y` | func | `(i32 i32) -> ()` |
| 93 | `JRMS.KCcz` | func | `(i32 i32 i32) -> ()` |
| 94 | `JRMS.wc4V` | func | `(i32 i32 i32) -> ()` |
| 95 | `JRMS.cAV3` | func | `(i32) -> (i32)` |
| 96 | `JRMS.seBa` | func | `(i32) -> (i32)` |
| 97 | `JRMS.zKiq` | func | `(i32 i32) -> (i32)` |
| 98 | `JRMS.s90w` | func | `(i32 i32) -> (i32)` |
| 99 | `JRMS.xiKb` | func | `(i32 i32) -> ()` |
| 100 | `JRMS.caT2` | func | `(i32 i32) -> ()` |
| 101 | `JRMS.iD4N` | func | `(i32 i32 i32) -> ()` |
| 102 | `JRMS.fE3f` | func | `(i32 i32 i32) -> ()` |
| 103 | `JRMS.zvVu` | func | `(i32 i32 i32 i32) -> ()` |
| 104 | `JRMS.L2td` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `JRMS.mfZy` | func | `(i32 i32 f32) -> ()` |
| 106 | `JRMS.NOEK` | func | `(i32 i32 f32) -> ()` |
| 107 | `JRMS.aQjW` | func | `(i32 i32 i32) -> ()` |
| 108 | `JRMS.vcEI` | func | `(i32 i32 i32) -> ()` |
| 109 | `JRMS.KYvj` | func | `(i32 i32 i32) -> ()` |
| 110 | `JRMS.CY3Z` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `JRMS.Bgxx` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `JRMS.AOg1` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 113 | `JRMS.styj` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `JRMS.v5lq` | func | `(i32 i32) -> ()` |
| 115 | `JRMS.dqFx` | func | `(i32 i32) -> ()` |
| 116 | `JRMS.Dkl5` | func | `(i32 i32) -> ()` |
| 117 | `JRMS.GHuy` | func | `(i32 i32) -> ()` |
| 118 | `JRMS.khAh` | func | `(i32) -> (i32)` |
| 119 | `JRMS.quAm` | func | `(i32) -> (i32)` |
| 120 | `JRMS.AIMx` | func | `(i32) -> (i32)` |
| 121 | `JRMS.w21X` | func | `(i32) -> (i32)` |
| 122 | `JRMS.o1FA` | func | `(i32 i32) -> ()` |
| 123 | `JRMS.gNUY` | func | `(i32 i32) -> ()` |
| 124 | `JRMS.rbcM` | func | `(i32 i32) -> ()` |
| 125 | `JRMS.z9DZ` | func | `(i32 i32) -> ()` |
| 126 | `JRMS.SGqS` | func | `(i32 i32) -> ()` |
| 127 | `JRMS.raIE` | func | `(i32 i32) -> ()` |
| 128 | `JRMS.ftbD` | func | `(i32 i32) -> (i32)` |
| 129 | `JRMS.SZMG` | func | `(i32 i32) -> (i32)` |
| 130 | `JRMS.Z3zH` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `JRMS.w9hV` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `JRMS.ERUL` | func | `(i32 i32) -> ()` |
| 133 | `JRMS.HB56` | func | `(i32 i32) -> ()` |
| 134 | `JRMS.YWLF` | func | `(i32) -> (i32)` |
| 135 | `JRMS.hfHa` | func | `(i32) -> (i32)` |
| 136 | `JRMS.kLsr` | func | `(i32) -> (i32)` |
| 137 | `JRMS.DFn9` | func | `(i32 i32) -> ()` |
| 138 | `JRMS.Upwq` | func | `(i32 i32) -> ()` |
| 139 | `JRMS.F6Jw` | func | `(i32 i32 i32) -> ()` |
| 140 | `JRMS.P4en` | func | `(i32 i32 i32) -> ()` |
| 141 | `JRMS.eH9s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `JRMS.CsCh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `JRMS.fS8Y` | func | `(i32 i32 i32) -> ()` |
| 144 | `JRMS.nfVu` | func | `(i32 i32 i32) -> ()` |
| 145 | `JRMS.y9uA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `JRMS.hnw2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `JRMS.TVVg` | func | `(i32 i32 i32) -> ()` |
| 148 | `JRMS.aHAl` | func | `(i32 i32 i32) -> ()` |
| 149 | `JRMS.xhWh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `JRMS.Px3w` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `JRMS.PS3W` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `JRMS.XDkL` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `JRMS.EI6h` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `JRMS.VLes` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `JRMS.r0jO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `JRMS.xFfZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `JRMS.r3IX` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `JRMS.Yn4e` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `JRMS.rYe1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `JRMS.tjA9` | func | `(i32) -> (i32)` |
| 161 | `JRMS.qJUG` | func | `(i32) -> (i32)` |
| 162 | `JRMS.QaBT` | func | `(i32) -> (i32)` |
| 163 | `JRMS.XAjo` | func | `(i32) -> (i32)` |
| 164 | `JRMS.x4rn` | func | `() -> (i32)` |
| 165 | `JRMS.JXPn` | func | `() -> (i32)` |
| 166 | `JRMS.zpPj` | func | `() -> (i32)` |
| 167 | `JRMS.Liol` | func | `() -> (i32)` |
| 168 | `JRMS.FCLR` | func | `(i32 i32) -> (i32)` |
| 169 | `JRMS.a50p` | func | `(i32) -> ()` |
| 170 | `JRMS.kQ2B` | func | `(i32) -> (i32)` |
| 171 | `JRMS.Yahi` | func | `(i32) -> (i32)` |
| 172 | `JRMS.RgIz` | func | `(i32 i32) -> ()` |
| 173 | `JRMS.GiWY` | func | `(i32) -> (i32)` |
| 174 | `JRMS.tuf3` | func | `(i32 i32) -> ()` |
| 175 | `JRMS.aFu7` | func | `(i32) -> (i32)` |
| 176 | `JRMS.gxX0` | func | `(i32) -> (i32)` |
| 177 | `JRMS.Owwg` | func | `(i32) -> ()` |
| 178 | `JRMS.thJA` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `JRMS.fpkt` | func | `(i32) -> (i32)` |
| 180 | `JRMS.b52b` | func | `(i32) -> (i32)` |
| 181 | `JRMS.qFNA` | func | `(i32 i32) -> (i32)` |
| 182 | `JRMS.ksKW` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `JRMS.XduV` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `JRMS.fgIA` | func | `(i32) -> (i32)` |
| 185 | `JRMS.K0vl` | func | `(i32) -> (i32)` |
| 186 | `JRMS.lfKI` | func | `(i32) -> (i32)` |
| 187 | `JRMS.fG5O` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `JRMS.bdjb` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `JRMS.AULz` | func | `(i32 i32) -> ()` |
| 190 | `JRMS.GWnq` | func | `(i32 i32 i32) -> ()` |
| 191 | `JRMS.pNe4` | func | `(i32 i32) -> ()` |
| 192 | `JRMS.dsY9` | func | `(i32 i32 i32) -> ()` |
| 193 | `JRMS.VTq2` | func | `(i32 i32) -> ()` |
| 194 | `JRMS.HbQI` | func | `(i32 i32) -> ()` |
| 195 | `JRMS.Jcq8` | func | `(i32) -> (i32)` |
| 196 | `JRMS.X22z` | func | `(i32 i32) -> (i32)` |
| 197 | `JRMS.VFQ6` | func | `(i32) -> ()` |
| 198 | `JRMS.yYEd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `JRMS.vevy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `JRMS.ShxL` | func | `(i32 i32) -> ()` |
| 201 | `JRMS.E6kG` | func | `(i32 i32) -> ()` |
| 202 | `JRMS.A4c2` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `JRMS.taOQ` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `JRMS.h9x8` | func | `(i32 f32) -> ()` |
| 205 | `JRMS.BYMS` | func | `(i32 f32) -> ()` |
| 206 | `JRMS.cJos` | func | `(i32 i32) -> ()` |
| 207 | `JRMS.QTWb` | func | `(i32 i32) -> ()` |
| 208 | `JRMS.pIAI` | func | `(i32) -> (i32)` |
| 209 | `JRMS.ymxL` | func | `(i32) -> (i32)` |
| 210 | `JRMS.AL9y` | func | `(i32) -> (i32)` |
| 211 | `JRMS.uXeA` | func | `(i32) -> (i32)` |
| 212 | `JRMS.rVze` | func | `(i32 i32 i32) -> ()` |
| 213 | `JRMS.QUrU` | func | `(i32 i32 i32) -> ()` |
| 214 | `JRMS.D1hC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `JRMS.q2IT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `JRMS.Fi8h` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `JRMS.Mk34` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `JRMS.tJjo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `JRMS.RJmA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `JRMS.JT1L` | func | `(i32 i32) -> ()` |
| 221 | `JRMS.SpCL` | func | `(i32 i32) -> ()` |
| 222 | `JRMS.pXVo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `JRMS.YcxK` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `JRMS.qE3H` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `JRMS.jKyv` | func | `(i32 i32) -> ()` |
| 226 | `JRMS.o8Yp` | func | `(i32 i32) -> ()` |
| 227 | `JRMS.DiGe` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `JRMS.FhQX` | func | `(i32) -> (i32)` |
| 229 | `JRMS.l9p3` | func | `(i32) -> (i32)` |
| 230 | `JRMS.g6DD` | func | `(i32 i32) -> ()` |
| 231 | `JRMS.Zp2x` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `JRMS.iqKM` | func | `(i32 i32) -> ()` |
| 233 | `JRMS.J0UP` | func | `(i32 i32) -> ()` |
| 234 | `JRMS.H6w1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `JRMS.BPiQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `JRMS.ASG1` | func | `(i32 i32 i32) -> ()` |
| 237 | `JRMS.cQbI` | func | `(i32 i32 i32) -> ()` |
| 238 | `JRMS.fAFG` | func | `(i32 i32) -> ()` |
| 239 | `JRMS.pE1H` | func | `(i32 i32) -> ()` |
| 240 | `JRMS.XoE7` | func | `(i32 i32) -> ()` |
| 241 | `JRMS.Sewj` | func | `(i32 i32) -> ()` |
| 242 | `JRMS.lmnX` | func | `(i32 i32) -> ()` |
| 243 | `JRMS.lBjW` | func | `(i32 i32) -> ()` |
| 244 | `JRMS.wj4J` | func | `(i32 f32 f32) -> ()` |
| 245 | `JRMS.TGtO` | func | `(i32 f32 f32) -> ()` |
| 246 | `JRMS.cMge` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `JRMS.HZck` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `JRMS.UM43` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `JRMS.WLJ4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `JRMS.hSsb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `JRMS.iVO5` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `JRMS.moVK` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `JRMS.qfxL` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `JRMS.aHHB` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `JRMS.Rp30` | func | `(i32) -> ()` |
| 256 | `JRMS.pDOZ` | func | `(i32 i32) -> ()` |
| 257 | `JRMS.AUY8` | func | `(i32 i32) -> ()` |
| 258 | `JRMS.Lk8j` | func | `(i32 i32) -> ()` |
| 259 | `JRMS.svrK` | func | `(i32 i32) -> ()` |
| 260 | `JRMS.JgZ9` | func | `(i32 i32) -> ()` |
| 261 | `JRMS.lvfh` | func | `(i32 i32) -> ()` |
| 262 | `JRMS.qD6A` | func | `(i32 i32) -> ()` |
| 263 | `JRMS.OYvz` | func | `(i32 i32) -> ()` |
| 264 | `JRMS.mynz` | func | `(i32) -> (i32)` |
| 265 | `JRMS.orgD` | func | `(i32) -> (i32)` |
| 266 | `JRMS.Db6D` | func | `(i32) -> (i32)` |
| 267 | `JRMS.ZvvC` | func | `(i32) -> (i32)` |
| 268 | `JRMS.BH0U` | func | `(i32) -> ()` |
| 269 | `JRMS.WtGn` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `JRMS.Udix` | func | `(i32) -> ()` |
| 271 | `JRMS.PuQr` | func | `(i32) -> (i32)` |
| 272 | `JRMS.cRKx` | func | `(i32) -> (i32)` |
| 273 | `JRMS.SZb2` | func | `(i32 i32) -> ()` |
| 274 | `JRMS.msBE` | func | `(i32) -> ()` |
| 275 | `JRMS.DUqi` | func | `(i32 i32) -> ()` |
| 276 | `JRMS.vQDA` | func | `(i32) -> (i32)` |
| 277 | `JRMS.ksGj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `JRMS.kjie` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `JRMS.ofmo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `JRMS.lJWH` | func | `(i32 i32) -> (i32)` |
| 281 | `JRMS.LxIm` | func | `(i32 i32) -> (i32)` |
| 282 | `JRMS.HKRi` | func | `(i32 i32) -> (i32)` |
| 283 | `JRMS.hc5J` | func | `(f64) -> (i32)` |
| 284 | `JRMS.k5fK` | func | `(i32 i32) -> (i32)` |
| 285 | `JRMS.qVHQ` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Zt0X` | func | 3203 | `(i32 i32 i32) -> ()` |
| `UMMx` | func | 2128 | `(i32 i32) -> (i32)` |
| `y0YW` | func | 2207 | `(i32 f64) -> (i32)` |
| `T1rc` | func | 1552 | `(i32 i32) -> (i32)` |
| `C3bp` | func | 3260 | `(i32) -> (i32)` |
| `OxN6` | func | 1849 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `PZeJ` | func | 2567 | `(i32 i32) -> ()` |
| `j3Wp` | func | 1476 | `() -> (i32)` |
| `KWfb` | func | 2084 | `(i32 f64 f64 f64) -> (i32)` |
| `SYGI` | func | 1555 | `(i32 f64) -> (f64)` |
| `kVsl` | func | 1669 | `(i32 i32 i32 i32) -> (i32)` |
| `HT9R` | func | 3071 | `(i32 i32) -> ()` |
| `LICT` | global | 1 | `` |
| `ghzP` | func | 1445 | `(i32 i32) -> (i32)` |
| `FkAn` | func | 3107 | `(i32) -> (i32 i32)` |
| `mN9B` | func | 574 | `(i32 i32 i32) -> (i32)` |
| `E7Qy` | func | 1783 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Pofu` | func | 1277 | `(i32 i32) -> (i32)` |
| `hZDo` | func | 1914 | `(i32 i32) -> ()` |
| `Y7s7` | func | 2548 | `(i32) -> (i32)` |
| `RwVz` | func | 3108 | `(i32) -> (i32 i32)` |
| `HY0b` | func | 1517 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bnKN` | func | 2586 | `(i32) -> (i32)` |
| `af0q` | func | 1925 | `(i32 i32) -> (i32)` |
| `LAgr` | func | 2588 | `(i32) -> (i32)` |
| `jp9G` | func | 2417 | `(i32 i32) -> (i32)` |
| `uRNu` | func | 3106 | `(i32) -> (i32 i32)` |
| `bEz8` | func | 1586 | `(i32 i32 i32 i32) -> (i32)` |
| `foun` | func | 2551 | `(i32) -> (i32)` |
| `zzt2` | func | 2458 | `(i32 i32 i32 i32) -> (i32)` |
| `Nsob` | func | 1938 | `(i32) -> ()` |
| `buny` | func | 1425 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `EFmD` | func | 3095 | `(i32 i32) -> (i32 i32)` |
| `Yh1x` | func | 3176 | `() -> (i32)` |
| `mbtu` | func | 3089 | `(i32 i32 i32) -> (i32 i32)` |
| `I7tw` | func | 1931 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Xnlj` | func | 2735 | `(i32 i32) -> ()` |
| `Byxy` | func | 2485 | `(i32) -> (i32)` |
| `iLcw` | func | 1252 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `lXUp` | func | 3284 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `r4uC` | func | 2549 | `(i32) -> (i32)` |
| `h65l` | func | 638 | `(i32 i32) -> (i32)` |
| `R535` | func | 3065 | `(i32 i32 i32 i32) -> (i32)` |
| `JZM8` | func | 2895 | `(i32) -> ()` |
| `XTzY` | func | 2668 | `() -> (i32)` |
| `tVTX` | func | 1881 | `(i32 i32 i32 i32) -> (i32)` |
| `sxLH` | func | 2546 | `(i32) -> (f64)` |
| `PNMY` | func | 2578 | `(i32 i32) -> (i32)` |
| `kcVZ` | func | 1246 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `QsHv` | func | 2001 | `(i32) -> (i32)` |
| `XF71` | func | 776 | `(i32 i32 i32) -> (i32)` |
| `vRBI` | func | 2332 | `(i32 i32) -> ()` |
| `K7G3` | func | 2504 | `(i32) -> (i32)` |
| `Oaa4` | func | 2579 | `(i32 i32) -> (i32)` |
| `e2So` | func | 2414 | `(i32 i32) -> (i32)` |
| `LfV8` | func | 1419 | `(i32 f64 f64) -> (i32)` |
| `lGZA` | func | 1616 | `(i32 i32) -> (i32)` |
| `orja` | func | 3256 | `() -> (f64)` |
| `Bj4i` | func | 1796 | `(i32 i32) -> (i32)` |
| `jR11` | func | 3097 | `(i32 i32) -> (i32 i32)` |
| `awR8` | func | 1471 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `CxOO` | func | 3104 | `(i32) -> (i32 i32)` |
| `CdRy` | func | 2617 | `(i32 i32) -> ()` |
| `SLnQ` | func | 2562 | `(i32 i32) -> ()` |
| `fKOY` | func | 2533 | `(i32) -> (i32)` |
| `Fmc4` | func | 1133 | `(i32 i32) -> ()` |
| `ikbO` | func | 1479 | `(i32) -> (i32)` |
| `Uwwy` | func | 2917 | `(i32) -> (i32)` |
| `bCqD` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `FQgr` | func | 2103 | `(i32 i32) -> ()` |
| `m31t` | func | 3118 | `() -> (i32 i32)` |
| `zjyb` | func | 1296 | `(i32 i32 i32) -> (i32)` |
| `DJ2X` | func | 605 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `t6Th` | func | 1312 | `(i32) -> (i32)` |
| `hj2p` | func | 1355 | `(i32) -> ()` |
| `E2uy` | func | 3210 | `(i32) -> ()` |
| `CWNk` | func | 1357 | `(i32 i32) -> (i32)` |
| `s7jE` | func | 3039 | `() -> ()` |
| `ofsK` | func | 3107 | `(i32) -> (i32 i32)` |
| `YHX2` | func | 2446 | `(i32 i32) -> (i32)` |
| `aJ8u` | func | 1297 | `(i32 i32 i32) -> ()` |
| `cnif` | func | 2884 | `(i32) -> (i32)` |
| `WKsM` | func | 2630 | `(i32) -> ()` |
| `jiir` | func | 2587 | `(i32) -> (i32)` |
| `ndYw` | func | 1864 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `wK1B` | func | 2067 | `(i32 f64) -> (i32)` |
| `ejCF` | func | 1332 | `(i32 i32) -> (i32)` |
| `SXIU` | func | 1859 | `() -> (i32)` |
| `d69O` | func | 1628 | `(i32 i32) -> ()` |
| `CRLn` | func | 2218 | `(i32 i32) -> (i32)` |
| `ejcr` | func | 1527 | `(i32 i32) -> (i32)` |
| `VETs` | func | 2250 | `(i32 i32) -> (i32)` |
| `CoTY` | func | 1632 | `(i32 f64 f64 f64) -> (i32)` |
| `oc43` | func | 693 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `srY8` | func | 725 | `(i32 i32) -> (i32)` |
| `NXqW` | func | 2648 | `(i32) -> ()` |
| `ECw5` | func | 3098 | `(i32 i32) -> (i32 i32)` |
| `tV7L` | func | 2333 | `(i32 f64) -> (i32)` |
| `DfFU` | func | 1196 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `j4SR` | func | 2631 | `() -> (i32)` |
| `vDNv` | func | 1984 | `(i32) -> (i32)` |
| `ajER` | func | 2552 | `(i32) -> (i32)` |
| `TAJL` | func | 1699 | `(i32) -> ()` |
| `Utjt` | func | 935 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Uxsv` | func | 907 | `(i32 i32) -> (i32)` |
| `BhIf` | func | 1373 | `(i32 i32 i32) -> (i32)` |
| `NfEF` | func | 2391 | `(i32 i32 i32 i32) -> ()` |
| `e9Md` | func | 1247 | `(i32 i32 i32 i32) -> (i32)` |
| `U7Jo` | func | 2565 | `(i32) -> (i32)` |
| `BBWw` | func | 3094 | `(i32 i32) -> (i32 i32)` |
| `qnW4` | func | 1132 | `(i32 i32) -> (i32)` |
| `C7V2` | func | 3096 | `(i32 i32) -> (i32 i32)` |
| `JBR4` | func | 2553 | `(i32) -> (i32)` |
| `s1z0` | func | 2667 | `(i32 i32) -> ()` |
| `QQFn` | func | 2861 | `(i32) -> (i32)` |
| `F1NI` | func | 3090 | `(i32 i32 i32) -> (i32 i32)` |
| `piBg` | func | 2577 | `(i32) -> (i32)` |
| `fctz` | func | 2874 | `(i32) -> (i32)` |
| `f1JV` | func | 3211 | `() -> ()` |
| `gbWg` | func | 713 | `(f64) -> (f64)` |
| `knOq` | func | 2547 | `(i32) -> (i32)` |
| `ZoIE` | func | 3140 | `(i32 i32 i32 i32) -> ()` |
| `O6F1` | func | 2550 | `(i32) -> (i32)` |
| `EeZH` | func | 681 | `(i32 i32) -> (i32)` |
| `r85S` | func | 1521 | `(i32 i32 i32 i32) -> (i32)` |
| `vuUs` | func | 2363 | `(i32 i32) -> ()` |
| `SDCT` | func | 3100 | `(i32 i32) -> (i32 i32)` |
| `H2r9` | func | 2002 | `(i32 i32 i32 i32) -> ()` |
| `jGZH` | func | 1551 | `(i32 i32) -> (i32)` |
| `oFFs` | func | 2040 | `(i32 i32) -> ()` |
| `pSU1` | func | 716 | `(i32) -> (i32)` |
| `O8bp` | func | 2181 | `(i32) -> (i32)` |
| `boUP` | func | 3119 | `() -> (i32 i32)` |
| `HYrD` | func | 3120 | `() -> (i32 i32)` |
| `LiDW` | func | 752 | `(i32 i32 i32 i32) -> (i32)` |
| `oqP7` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `IsMF` | func | 2415 | `(i32 i32) -> (i32)` |
| `DCo7` | func | 1778 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Qdc2` | func | 1739 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `spfp` | func | 2555 | `(i32) -> (i32)` |
| `HP2n` | func | 2747 | `(i32 i32) -> ()` |
| `eGKb` | func | 2416 | `(i32 i32) -> (i32)` |
| `olfM` | func | 1319 | `(i32) -> (i32)` |
| `SxHP` | func | 3148 | `(i32 i32 i32) -> ()` |
| `abK3` | func | 926 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `qjmw` | func | 906 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `inJ2` | func | 1418 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oUWz` | func | 3099 | `(i32 i32) -> (i32 i32)` |
| `VyK2` | func | 1539 | `(i32 i32) -> (i32)` |
| `t3tm` | func | 431 | `(i32 f64 i32) -> (i32)` |
| `i1n9` | global | 2 | `` |
| `wfcS` | func | 1906 | `(i32 i32 f64 f64 f64) -> ()` |
| `tkuh` | func | 2275 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JSCe` | func | 3105 | `(i32) -> (i32 i32)` |
| `wY4L` | func | 2563 | `(i32) -> ()` |
| `erYt` | func | 1498 | `(i32 i32 i32 i32) -> ()` |
| `fTcE` | func | 2568 | `(i32) -> (i32)` |
| `k5vp` | func | 1566 | `(i32 i32 i32) -> (i32)` |
| `Pco1` | func | 2554 | `(i32) -> (i32)` |
| `fD7t` | func | 3059 | `(i32 i32) -> (i32)` |
| `DDGW` | func | 2532 | `(i32 i32) -> ()` |
| `sCvt` | func | 2409 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vJLk` | func | 3149 | `(i32 i32) -> ()` |
| `DtDN` | func | 3283 | `() -> (i32)` |
| `Brqu` | func | 2854 | `(i32) -> (i32)` |
| `jeU2` | func | 3261 | `(i32) -> ()` |
| `HA29` | func | 3217 | `(i32) -> ()` |
| `czi3` | func | 2566 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 751 · max 751
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2045272, `i32` = i32.const 2045908

## Functions

- 3,008 bodies · 4,212,789 code bytes · avg 1.4 KB
- instruction scan: 3,008 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 102 |
| <= 128 bytes | 260 |
| <= 256 bytes | 384 |
| <= 512 bytes | 717 |
| <= 1024 bytes | 600 |
| <= 2048 bytes | 428 |
| <= 4096 bytes | 189 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 33 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,633 | 88,862 | local.get×26190, i32.const×9893, i32.load×5647, local.set×4876, local.tee×4580 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 110,592 | 53,600 | local.get×14997, i32.const×6406, i32.add×3145, local.set×3043, i32.load×2963 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 57,079 | 25,967 | local.get×7604, i32.const×3375, local.set×1420, i32.add×1326, i32.load×1296 |
| 3 | `(i32 i32) -> ()` | 105 | 36,497 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,740 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32) -> ()` | 15 | 19,041 | 9,074 | local.get×2257, i32.load×1171, local.tee×951, i32.const×889, end×645 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,783 | 8,539 | local.get×2421, i32.const×1119, i32.load×508, i32.add×391, local.tee×390 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 20 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,863 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 58 | 18,714 | 8,619 | local.get×2429, i32.const×1098, i32.add×490, i32.load×484, local.set×442 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,599 | 13,059 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×672 |
| 208 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 231 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 748 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1639 | `(i32 i32) -> (i32)` | 180 | 54,721 | 19,871 | local.get×6589, i32.const×2602, i64.store×1921, i64.const×1076, i64.load×1060 |
| 2067 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2689 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 2959 | `(i32 i32 i32 i32) -> ()` | 135 | 27,279 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 2978 | `(i32 i32) -> ()` | 146 | 34,395 | 15,285 | local.get×4287, i32.const×1996, local.set×814, local.tee×744, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 563,006 |
| `i32.const` | 236,311 |
| `local.tee` | 102,636 |
| `local.set` | 99,442 |
| `i32.load` | 97,853 |
| `i32.add` | 90,712 |
| `end` | 83,210 |
| `br_if` | 67,865 |
| `i32.store` | 48,555 |
| `block` | 39,129 |
| `i64.store` | 33,663 |
| `i64.const` | 33,522 |
| `if` | 31,891 |
| `call` | 30,833 |
| `i32.sub` | 25,322 |
| `i64.load` | 24,940 |
| `br` | 24,642 |
| `i32.eqz` | 20,607 |
| `i32.and` | 17,507 |
| `i32.shl` | 17,081 |
| `select` | 16,981 |
| `i32.ne` | 16,712 |
| `i32.load8_u` | 16,431 |
| `i32.eq` | 14,903 |
| `i32.store8` | 13,308 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,008/3,008 (degraded: 0)
