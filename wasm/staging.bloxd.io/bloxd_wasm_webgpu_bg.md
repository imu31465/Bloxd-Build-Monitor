# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `v5qzeo.0542a4bb` · analyzed 2026-12-15T07:40:51+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.8241579bff24f12484b6.wasm
> 6,039,630 bytes (5.8 MB) · sha256 `ad528ce1cc5e237a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,038,716 → 6,039,630 bytes (+914)
- data bytes 1,341,449 → 1,342,363
- name-section module id `874a8e62faabc931.13100` → `4d25a4a1685a583a.13100` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/176 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,329 / 397 |
| Exports / imports | 176 / 398 |
| Code bytes (function bodies) | 4,645,645 (4.4 MB) |
| Total local variables | 35,482 |
| Instructions (scanable bodies) | 2,174,462 |
| Data segments / bytes | 4,001 / 1,342,363 |
| Element segments / entries | 1 / 894 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `4d25a4a1685a583a.13100` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,653 | 190 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,393 | 3329 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,409 | 176 |
| 9 | element | 1,795 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,651,753 | 3329 |
| 11 | data | 1,374,741 | 4001 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `i00E.wOyX` | memory | `[128..14648]` |
| 0 | `i00E.q39G` | func | `(i32) -> (i32)` |
| 1 | `i00E.VZqa` | func | `(i32) -> (f64)` |
| 2 | `i00E.dcZJ` | func | `(i32) -> (i32)` |
| 3 | `i00E.ujG5` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `i00E.hSGe` | func | `(i32) -> (i32)` |
| 5 | `i00E.gAy0` | func | `(i32) -> ()` |
| 6 | `i00E.PPe1` | func | `(i32 i32) -> ()` |
| 7 | `i00E.NDaa` | func | `(i32 i32) -> ()` |
| 8 | `i00E.EFOx` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `i00E.GAUu` | func | `(i32 i32) -> (i32)` |
| 10 | `i00E.bFrP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `i00E.Bpi8` | func | `(i32 i32) -> (i32)` |
| 12 | `i00E.cMBS` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `i00E.EZlY` | func | `(i32) -> (i32)` |
| 14 | `i00E.ZOBo` | func | `(i32 i32) -> (i32)` |
| 15 | `i00E.TiKs` | func | `(i32 i32) -> (i32)` |
| 16 | `i00E.wpw2` | func | `(i32 i32) -> ()` |
| 17 | `i00E.wLSO` | func | `(i32) -> (i32)` |
| 18 | `i00E.X4VH` | func | `(i32) -> (i32)` |
| 19 | `i00E.lg7I` | func | `(i32) -> (i32)` |
| 20 | `i00E.jvl5` | func | `(i32 i32) -> (i32)` |
| 21 | `i00E.IZ4j` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `i00E.pJSP` | func | `(i32 i32 i32) -> ()` |
| 23 | `i00E.pvmF` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `i00E.yuYC` | func | `(i32) -> (i32)` |
| 25 | `i00E.iW88` | func | `(i32) -> (i32)` |
| 26 | `i00E.v2Nt` | func | `(i32) -> (i32)` |
| 27 | `i00E.jOE6` | func | `(i32) -> (i32)` |
| 28 | `i00E.PKju` | func | `(i32) -> (i32)` |
| 29 | `i00E.YiKZ` | func | `(i32) -> (i32)` |
| 30 | `i00E.ysw2` | func | `() -> (i32)` |
| 31 | `i00E.gWxU` | func | `(i32 i32 i32) -> ()` |
| 32 | `i00E.F1dI` | func | `(i32 i32) -> (i32)` |
| 33 | `i00E.ZyZd` | func | `(i32) -> (i32)` |
| 34 | `i00E.AVRU` | func | `(i32) -> (i32)` |
| 35 | `i00E.mQiU` | func | `(i32) -> ()` |
| 36 | `i00E.OquZ` | func | `(i32) -> (i32)` |
| 37 | `i00E.F3X6` | func | `(i32) -> (i32)` |
| 38 | `i00E.QmqK` | func | `(i32) -> ()` |
| 39 | `i00E.N3Fi` | func | `(i32 i32) -> (i32)` |
| 40 | `i00E.SQzU` | func | `(i32 i32) -> ()` |
| 41 | `i00E.f29s` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `i00E.aYsN` | func | `(i32) -> ()` |
| 43 | `i00E.Kc5B` | func | `(i32) -> ()` |
| 44 | `i00E.CIGl` | func | `() -> (i32)` |
| 45 | `i00E.A1Hz` | func | `(i32 i32) -> (i32)` |
| 46 | `i00E.fKE2` | func | `(i32 i32) -> (i32)` |
| 47 | `i00E.KOR3` | func | `(i32) -> (i32)` |
| 48 | `i00E.VXzE` | func | `(i32) -> (i32)` |
| 49 | `i00E.VsSW` | func | `(i32) -> (i32)` |
| 50 | `i00E.bmSU` | func | `(i32 i32) -> ()` |
| 51 | `i00E.fSmU` | func | `(i32) -> (i32)` |
| 52 | `i00E.LsLW` | func | `(i32) -> ()` |
| 53 | `i00E.ZQb6` | func | `(i32 i32) -> (i32)` |
| 54 | `i00E.QtCb` | func | `(i32) -> (i32)` |
| 55 | `i00E.GWJ4` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `i00E.kEDJ` | func | `(i32) -> (i32)` |
| 57 | `i00E.uZiz` | func | `(i32 i32) -> ()` |
| 58 | `i00E.eE1M` | func | `(i32 i32) -> (i32)` |
| 59 | `i00E.lUzu` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `i00E.Fdbi` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `i00E.UWyr` | func | `(i32) -> ()` |
| 62 | `i00E.VCIu` | func | `(i32 i32 i32) -> ()` |
| 63 | `i00E.wRE1` | func | `(i32 i32) -> ()` |
| 64 | `i00E.LWiT` | func | `(i32) -> (i32)` |
| 65 | `i00E.zgpu` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `i00E.mwCD` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `i00E.Hjfw` | func | `(i32) -> ()` |
| 68 | `i00E.NZVb` | func | `(i32 i32 i32) -> ()` |
| 69 | `i00E.Ii6z` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `i00E.Sgee` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `i00E.HPpk` | func | `(i32 i32 f64) -> ()` |
| 72 | `i00E.McBO` | func | `(i32) -> (i32)` |
| 73 | `i00E.DajB` | func | `(i32 i32) -> ()` |
| 74 | `i00E.caQX` | func | `(i32 i32 i32) -> ()` |
| 75 | `i00E.oIy2` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `i00E.PZyd` | func | `(i32 i32) -> ()` |
| 77 | `i00E.QpFp` | func | `(i32 i32 i32) -> ()` |
| 78 | `i00E.CAaT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `i00E.VssX` | func | `(i32) -> ()` |
| 80 | `i00E.dhl0` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `i00E.WZRa` | func | `(i32 i32 i32) -> ()` |
| 82 | `i00E.Gktt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `i00E.u4cU` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `i00E.zEz9` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `i00E.eZ63` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `i00E.zuLn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `i00E.EiHE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `i00E.fcmt` | func | `(i32 i32 i32) -> ()` |
| 89 | `i00E.OIuY` | func | `(i32) -> ()` |
| 90 | `i00E.beRS` | func | `(i32) -> (i32)` |
| 91 | `i00E.rrmt` | func | `(i32 i32) -> (i32)` |
| 92 | `i00E.yc7R` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `i00E.JaDZ` | func | `(i32 i32 i32) -> ()` |
| 94 | `i00E.scKl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `i00E.IecF` | func | `() -> (f64)` |
| 96 | `i00E.T6ls` | func | `() -> (f64)` |
| 97 | `i00E.hyHW` | func | `(i32 i32) -> ()` |
| 98 | `i00E.XHQJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `i00E.ZZCb` | func | `(i32) -> (i32)` |
| 100 | `i00E.Rgzd` | func | `(i32) -> (i32)` |
| 101 | `i00E.SebW` | func | `(i32) -> (i32)` |
| 102 | `i00E.badI` | func | `() -> (i32)` |
| 103 | `i00E.h5Ps` | func | `() -> (i32)` |
| 104 | `i00E.CbdR` | func | `() -> (i32)` |
| 105 | `i00E.xFnz` | func | `() -> (i32)` |
| 106 | `i00E.w3g0` | func | `(i32 i32) -> (i32)` |
| 107 | `i00E.OzIc` | func | `(i32) -> ()` |
| 108 | `i00E.n1LT` | func | `(i32 i32) -> (i32)` |
| 109 | `i00E.YkTY` | func | `(i32) -> (i32)` |
| 110 | `i00E.QhDd` | func | `() -> (f64)` |
| 111 | `i00E.oJzQ` | func | `(i32 i32) -> (i32)` |
| 112 | `i00E.Tlqp` | func | `(i32) -> (i32)` |
| 113 | `i00E.QWqo` | func | `(i32 i32) -> ()` |
| 114 | `i00E.woDR` | func | `(i32 i32) -> ()` |
| 115 | `i00E.nUNC` | func | `(i32 i32) -> ()` |
| 116 | `i00E.c0lM` | func | `(i32 f32) -> ()` |
| 117 | `i00E.KNfg` | func | `(i32 f32) -> ()` |
| 118 | `i00E.wQ81` | func | `(i32 i32) -> ()` |
| 119 | `i00E.ILbF` | func | `(i32 i32) -> ()` |
| 120 | `i00E.X08Z` | func | `(i32 i32) -> ()` |
| 121 | `i00E.Ozbm` | func | `(i32 i32) -> ()` |
| 122 | `i00E.qdui` | func | `(i32 i32 i32) -> ()` |
| 123 | `i00E.DzmX` | func | `(i32 i32) -> (i32)` |
| 124 | `i00E.TuCZ` | func | `(i32 i32) -> (i32)` |
| 125 | `i00E.lv2T` | func | `(i32 i32) -> ()` |
| 126 | `i00E.IZEQ` | func | `(i32 i32) -> ()` |
| 127 | `i00E.Ar3u` | func | `(i32 i32) -> ()` |
| 128 | `i00E.UBk5` | func | `(i32 i32) -> ()` |
| 129 | `i00E.Rml4` | func | `(i32 f64) -> ()` |
| 130 | `i00E.iyLA` | func | `(i32 f64) -> ()` |
| 131 | `i00E.eYva` | func | `(i32 i32) -> ()` |
| 132 | `i00E.OcZo` | func | `(i32 i32 i32) -> ()` |
| 133 | `i00E.jxmz` | func | `(i32 i32) -> ()` |
| 134 | `i00E.YQzn` | func | `(i32 i32) -> (i32)` |
| 135 | `i00E.Q3t4` | func | `(i32 i32 i32) -> ()` |
| 136 | `i00E.XDcd` | func | `(i32 i32 i32) -> ()` |
| 137 | `i00E.Ijko` | func | `(i32 i32) -> (i32)` |
| 138 | `i00E.IrmV` | func | `(i32 i32) -> (i32)` |
| 139 | `i00E.zoRK` | func | `(i32 i32 i32) -> ()` |
| 140 | `i00E.N3Hf` | func | `(i32 i32 i32) -> ()` |
| 141 | `i00E.CWA9` | func | `(i32 i32) -> (i32)` |
| 142 | `i00E.YRid` | func | `(i32) -> (i32)` |
| 143 | `i00E.x7oe` | func | `(i32) -> (i32)` |
| 144 | `i00E.RCAb` | func | `(i32 i32) -> ()` |
| 145 | `i00E.GAqb` | func | `(i32 i32) -> ()` |
| 146 | `i00E.Ifnh` | func | `(i32 i32) -> ()` |
| 147 | `i00E.v1AF` | func | `(i32 i32) -> ()` |
| 148 | `i00E.SiA6` | func | `(i32 i32) -> ()` |
| 149 | `i00E.gWp2` | func | `(i32 i32) -> ()` |
| 150 | `i00E.cEML` | func | `(i32 i32) -> ()` |
| 151 | `i00E.SqCQ` | func | `(i32 f64) -> ()` |
| 152 | `i00E.PAYZ` | func | `(i32 i32) -> ()` |
| 153 | `i00E.TFF9` | func | `(i32 i32) -> ()` |
| 154 | `i00E.M1W9` | func | `(i32 i32) -> ()` |
| 155 | `i00E.YjRC` | func | `(i32 i32) -> ()` |
| 156 | `i00E.vwIw` | func | `(i32 i32) -> ()` |
| 157 | `i00E.mshq` | func | `(i32 i32) -> ()` |
| 158 | `i00E.xH2L` | func | `(i32 i32) -> ()` |
| 159 | `i00E.pJSc` | func | `(i32 i32) -> ()` |
| 160 | `i00E.jSwa` | func | `(i32 i32) -> ()` |
| 161 | `i00E.jcXe` | func | `(i32 i32 i32) -> ()` |
| 162 | `i00E.z58m` | func | `(i32 i32 i32) -> ()` |
| 163 | `i00E.qreo` | func | `(i32 i32) -> (i32)` |
| 164 | `i00E.Z8q8` | func | `(i32 i32) -> ()` |
| 165 | `i00E.iiwl` | func | `(i32 i32) -> ()` |
| 166 | `i00E.RlMH` | func | `(i32 f64) -> ()` |
| 167 | `i00E.pisZ` | func | `(i32 i32) -> ()` |
| 168 | `i00E.cSyC` | func | `(i32 i32) -> ()` |
| 169 | `i00E.T54i` | func | `(i32 i32) -> ()` |
| 170 | `i00E.UNLi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `i00E.iMge` | func | `(i32 i32) -> ()` |
| 172 | `i00E.CYqC` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `i00E.BxJ0` | func | `(i32 f64) -> ()` |
| 174 | `i00E.nuUg` | func | `(i32 f64) -> ()` |
| 175 | `i00E.vPn2` | func | `(i32 f64) -> ()` |
| 176 | `i00E.VnBl` | func | `(i32 f64) -> ()` |
| 177 | `i00E.eJiO` | func | `(i32 i32) -> ()` |
| 178 | `i00E.FBiY` | func | `(i32 i32) -> ()` |
| 179 | `i00E.lfwg` | func | `(i32 i32) -> ()` |
| 180 | `i00E.wuZJ` | func | `(i32 i32) -> ()` |
| 181 | `i00E.DK3n` | func | `(i32 i32) -> ()` |
| 182 | `i00E.WndD` | func | `(i32 i32 i32) -> ()` |
| 183 | `i00E.XrKo` | func | `(i32 i32) -> ()` |
| 184 | `i00E.JhLO` | func | `(i32 f32) -> ()` |
| 185 | `i00E.J6A1` | func | `(i32 i32) -> ()` |
| 186 | `i00E.wEVb` | func | `(i32 i32) -> ()` |
| 187 | `i00E.Y7dK` | func | `(i32 i32) -> ()` |
| 188 | `i00E.DWVr` | func | `(i32 i32) -> ()` |
| 189 | `i00E.N8qd` | func | `(i32 i32) -> ()` |
| 190 | `i00E.AUp4` | func | `(i32 i32) -> ()` |
| 191 | `i00E.XGH1` | func | `(i32 i32) -> ()` |
| 192 | `i00E.V3yO` | func | `(i32 i32) -> ()` |
| 193 | `i00E.ysMt` | func | `(i32 i32) -> ()` |
| 194 | `i00E.nmrF` | func | `(i32 i32) -> ()` |
| 195 | `i00E.u2th` | func | `(i32 i32) -> ()` |
| 196 | `i00E.svgV` | func | `(i32 i32) -> ()` |
| 197 | `i00E.kqpi` | func | `(i32 i32) -> (i32)` |
| 198 | `i00E.qFCd` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `i00E.BV72` | func | `(i32 i32) -> ()` |
| 200 | `i00E.n96w` | func | `(i32 i32 i32) -> ()` |
| 201 | `i00E.lYlw` | func | `(i32 i32) -> (i32)` |
| 202 | `i00E.g37A` | func | `(i32) -> (i32)` |
| 203 | `i00E.AERV` | func | `(i32 i32) -> ()` |
| 204 | `i00E.LlIg` | func | `(i32 i32) -> ()` |
| 205 | `i00E.igdZ` | func | `(i32 i32) -> ()` |
| 206 | `i00E.wxSu` | func | `(i32 i32) -> ()` |
| 207 | `i00E.mPzI` | func | `(i32 i32) -> ()` |
| 208 | `i00E.smEh` | func | `(i32 i32) -> ()` |
| 209 | `i00E.kRC4` | func | `(i32 i32) -> ()` |
| 210 | `i00E.gar9` | func | `(i32 i32) -> ()` |
| 211 | `i00E.gDiZ` | func | `(i32) -> (i32)` |
| 212 | `i00E.OOvI` | func | `(i32 i32 i32) -> ()` |
| 213 | `i00E.yUX2` | func | `(i32 i32) -> ()` |
| 214 | `i00E.cuxn` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `i00E.FABm` | func | `(i32 i32) -> ()` |
| 216 | `i00E.iB8M` | func | `(i32) -> ()` |
| 217 | `i00E.srgr` | func | `(i32 i32) -> ()` |
| 218 | `i00E.IwV6` | func | `(i32) -> (i32)` |
| 219 | `i00E.JIgk` | func | `(i32 i32 i32) -> ()` |
| 220 | `i00E.AIpf` | func | `(i32 i32) -> ()` |
| 221 | `i00E.neeG` | func | `(i32 i32) -> ()` |
| 222 | `i00E.i7sk` | func | `(i32 i32) -> ()` |
| 223 | `i00E.dnhS` | func | `(i32 i32) -> ()` |
| 224 | `i00E.iDY0` | func | `(i32 i32) -> (i32)` |
| 225 | `i00E.emR2` | func | `(i32 i32) -> ()` |
| 226 | `i00E.FvfA` | func | `(i32 i32) -> ()` |
| 227 | `i00E.h1X3` | func | `(i32 i32) -> ()` |
| 228 | `i00E.ZgHO` | func | `(i32 i32) -> ()` |
| 229 | `i00E.E0Xm` | func | `(i32 i32) -> ()` |
| 230 | `i00E.IB20` | func | `(i32 i32) -> ()` |
| 231 | `i00E.SCz8` | func | `(i32 i32) -> ()` |
| 232 | `i00E.B1Np` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `i00E.ubuC` | func | `(i32) -> (i32)` |
| 234 | `i00E.bjnz` | func | `(i32) -> ()` |
| 235 | `i00E.Kj3K` | func | `(i32 f64) -> ()` |
| 236 | `i00E.ezPs` | func | `(i32 i32) -> ()` |
| 237 | `i00E.y2bY` | func | `(i32 i32) -> ()` |
| 238 | `i00E.u0FW` | func | `(i32 i32 i32) -> ()` |
| 239 | `i00E.ujE6` | func | `(i32 i32) -> (i32)` |
| 240 | `i00E.rQJl` | func | `(i32 i32) -> ()` |
| 241 | `i00E.XFmm` | func | `(i32 i32) -> ()` |
| 242 | `i00E.RIM0` | func | `(i32 i32) -> ()` |
| 243 | `i00E.Ep3u` | func | `(i32 i32 i32) -> ()` |
| 244 | `i00E.E8d5` | func | `(i32 i32) -> ()` |
| 245 | `i00E.U4DG` | func | `(i32 i32) -> ()` |
| 246 | `i00E.DXio` | func | `(i32 i32) -> ()` |
| 247 | `i00E.HWSf` | func | `(i32 i32 i32) -> ()` |
| 248 | `i00E.XxcH` | func | `(i32 i32) -> ()` |
| 249 | `i00E.fSAw` | func | `(i32 i32) -> ()` |
| 250 | `i00E.H8nf` | func | `(i32 i32 i32) -> ()` |
| 251 | `i00E.t4Jh` | func | `(i32 i32) -> (i32)` |
| 252 | `i00E.B2zY` | func | `(i32 i32) -> ()` |
| 253 | `i00E.FE1c` | func | `(i32 i32 i32) -> ()` |
| 254 | `i00E.FTjQ` | func | `(i32 i32) -> ()` |
| 255 | `i00E.pQDI` | func | `(i32 f64) -> ()` |
| 256 | `i00E.vGjb` | func | `(i32 i32) -> ()` |
| 257 | `i00E.ji1d` | func | `(i32 f64) -> ()` |
| 258 | `i00E.yKWS` | func | `(i32 i32 i32) -> ()` |
| 259 | `i00E.Kcq7` | func | `(i32 i32) -> ()` |
| 260 | `i00E.wihS` | func | `(i32 i32 i32) -> ()` |
| 261 | `i00E.De3v` | func | `(i32 i32) -> ()` |
| 262 | `i00E.mTqR` | func | `(i32 i32) -> ()` |
| 263 | `i00E.i5m9` | func | `(i32 i32) -> ()` |
| 264 | `i00E.IcP9` | func | `(i32 i32 i32) -> ()` |
| 265 | `i00E.bBtN` | func | `(i32 i32) -> ()` |
| 266 | `i00E.n4L1` | func | `(i32 i32) -> ()` |
| 267 | `i00E.cfML` | func | `(i32 i32) -> ()` |
| 268 | `i00E.Fizf` | func | `(i32 i32) -> ()` |
| 269 | `i00E.u7Z2` | func | `(i32 f32) -> ()` |
| 270 | `i00E.X8cu` | func | `(i32 f32) -> ()` |
| 271 | `i00E.pBOv` | func | `(i32 i32) -> ()` |
| 272 | `i00E.XstH` | func | `(i32 i32) -> ()` |
| 273 | `i00E.biiz` | func | `(i32 i32) -> ()` |
| 274 | `i00E.UfUT` | func | `(i32 i32) -> ()` |
| 275 | `i00E.na0M` | func | `(i32 i32) -> ()` |
| 276 | `i00E.o8WW` | func | `(i32 i32) -> ()` |
| 277 | `i00E.dCeB` | func | `(i32 i32) -> ()` |
| 278 | `i00E.c6GN` | func | `(i32 i32) -> ()` |
| 279 | `i00E.fMCN` | func | `(i32 i32) -> ()` |
| 280 | `i00E.vdFH` | func | `(i32 i32) -> ()` |
| 281 | `i00E.f8bQ` | func | `(i32 i32) -> ()` |
| 282 | `i00E.hnkB` | func | `(i32 i32) -> ()` |
| 283 | `i00E.JJO0` | func | `(i32 i32) -> ()` |
| 284 | `i00E.TA1j` | func | `(i32 i32) -> ()` |
| 285 | `i00E.GHwa` | func | `(i32 i32) -> ()` |
| 286 | `i00E.ZOGU` | func | `(i32 i32) -> ()` |
| 287 | `i00E.YRyU` | func | `(i32 i32) -> ()` |
| 288 | `i00E.uWGW` | func | `(i32 i32) -> ()` |
| 289 | `i00E.vs3E` | func | `(i32 i32 i32) -> ()` |
| 290 | `i00E.W2O8` | func | `(i32 i32 i32) -> ()` |
| 291 | `i00E.T7mh` | func | `(i32 i32) -> ()` |
| 292 | `i00E.b7GL` | func | `(i32 i32) -> ()` |
| 293 | `i00E.Dlb8` | func | `(i32 i32) -> ()` |
| 294 | `i00E.nh1D` | func | `(i32 i32) -> ()` |
| 295 | `i00E.HMzi` | func | `(i32 i32) -> ()` |
| 296 | `i00E.MMVL` | func | `(i32 i32) -> ()` |
| 297 | `i00E.yxe0` | func | `(i32 i32) -> ()` |
| 298 | `i00E.SDvM` | func | `(i32 i32) -> ()` |
| 299 | `i00E.O6mi` | func | `(i32 i32) -> ()` |
| 300 | `i00E.iUIv` | func | `(i32 i32) -> ()` |
| 301 | `i00E.Qo3L` | func | `(i32 i32) -> ()` |
| 302 | `i00E.hWRX` | func | `(i32 i32) -> (i32)` |
| 303 | `i00E.PVwp` | func | `(i32 i32) -> ()` |
| 304 | `i00E.dedK` | func | `(i32 i32 i32) -> ()` |
| 305 | `i00E.ST5d` | func | `(i32 i32) -> ()` |
| 306 | `i00E.rBNU` | func | `(i32 i32) -> ()` |
| 307 | `i00E.WnC4` | func | `(i32 i32) -> ()` |
| 308 | `i00E.a5EW` | func | `(i32 i32 i32) -> ()` |
| 309 | `i00E.oVEB` | func | `(i32 i32) -> (i32)` |
| 310 | `i00E.EUEo` | func | `(i32 i32 i32) -> ()` |
| 311 | `i00E.zuFP` | func | `(i32 i32 i32) -> ()` |
| 312 | `i00E.WAaJ` | func | `(i32 i32) -> ()` |
| 313 | `i00E.pV2K` | func | `(i32 i32) -> ()` |
| 314 | `i00E.NbAz` | func | `(i32 i32) -> ()` |
| 315 | `i00E.nyj0` | func | `(i32 i32) -> ()` |
| 316 | `i00E.hdXo` | func | `(i32 i32) -> (i32)` |
| 317 | `i00E.Kyod` | func | `(i32) -> (i32)` |
| 318 | `i00E.aXt8` | func | `(i32) -> (i32)` |
| 319 | `i00E.rjNx` | func | `(i32) -> (i32)` |
| 320 | `i00E.aQXa` | func | `(i32) -> (i32)` |
| 321 | `i00E.Dh3k` | func | `(i32) -> (i32)` |
| 322 | `i00E.RoR0` | func | `(i32) -> (i32)` |
| 323 | `i00E.SI6Q` | func | `(i32) -> (i32)` |
| 324 | `i00E.xH4H` | func | `(i32) -> (i32)` |
| 325 | `i00E.RrO6` | func | `(i32) -> (i32)` |
| 326 | `i00E.Be2s` | func | `(i32) -> (i32)` |
| 327 | `i00E.O9xC` | func | `(i32) -> (i32)` |
| 328 | `i00E.CEre` | func | `(i32) -> (i32)` |
| 329 | `i00E.np7I` | func | `(i32) -> (i32)` |
| 330 | `i00E.Zu8Q` | func | `(i32) -> (i32)` |
| 331 | `i00E.QppY` | func | `(i32) -> (f64)` |
| 332 | `i00E.FF2x` | func | `(i32) -> (f64)` |
| 333 | `i00E.O7FL` | func | `(i32) -> (i32)` |
| 334 | `i00E.Kfzx` | func | `(i32) -> (f64)` |
| 335 | `i00E.BUgW` | func | `(i32) -> (i32)` |
| 336 | `i00E.ft3y` | func | `(i32) -> (i32)` |
| 337 | `i00E.ERvl` | func | `(i32) -> (i32)` |
| 338 | `i00E.TWXR` | func | `(i32) -> (i32)` |
| 339 | `i00E.AhDY` | func | `(i32) -> (i32)` |
| 340 | `i00E.qE0p` | func | `(i32) -> (i32)` |
| 341 | `i00E.cOTm` | func | `(i32) -> (i32)` |
| 342 | `i00E.UFkG` | func | `(i32) -> (i32)` |
| 343 | `i00E.BzL1` | func | `(i32) -> (i32)` |
| 344 | `i00E.rC0G` | func | `(i32) -> (i32)` |
| 345 | `i00E.yIec` | func | `(i32) -> (i32)` |
| 346 | `i00E.URFF` | func | `(i32) -> (i32)` |
| 347 | `i00E.h0Eq` | func | `(i32) -> (i32)` |
| 348 | `i00E.mvfZ` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `i00E.SfZO` | func | `() -> (i32)` |
| 350 | `i00E.C1l3` | func | `(i32 i32) -> ()` |
| 351 | `i00E.UpyJ` | func | `(i32 i32 i32) -> ()` |
| 352 | `i00E.E35i` | func | `(i32 i32 i32) -> ()` |
| 353 | `i00E.WKlR` | func | `(i32 i32) -> (i32)` |
| 354 | `i00E.v4ds` | func | `(i32) -> (i32)` |
| 355 | `i00E.wMDu` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `i00E.a6rv` | func | `(i32) -> ()` |
| 357 | `i00E.FCxG` | func | `(i32) -> (i32)` |
| 358 | `i00E.S5rd` | func | `(i32 i32) -> ()` |
| 359 | `i00E.gHph` | func | `(i32) -> (i32)` |
| 360 | `i00E.WGlK` | func | `(i32) -> (i32)` |
| 361 | `i00E.d4c3` | func | `(i32) -> (i32)` |
| 362 | `i00E.N22G` | func | `(i32) -> (i32)` |
| 363 | `i00E.Dn2g` | func | `(i32) -> (i32)` |
| 364 | `i00E.lDTV` | func | `(i32 i32) -> ()` |
| 365 | `i00E.QDr5` | func | `(i32 i32) -> ()` |
| 366 | `i00E.pQ2Y` | func | `(i32 i32) -> ()` |
| 367 | `i00E.MbR1` | func | `(i32 i32) -> ()` |
| 368 | `i00E.WjHb` | func | `(i32 i32) -> ()` |
| 369 | `i00E.bgAx` | func | `(i32 i32) -> ()` |
| 370 | `i00E.BlNI` | func | `(i32 i32) -> ()` |
| 371 | `i00E.xsbt` | func | `(i32 i32 i32) -> ()` |
| 372 | `i00E.hJm2` | func | `(i32 i32) -> ()` |
| 373 | `i00E.aPcv` | func | `(i32 i32) -> (i32)` |
| 374 | `i00E.aHGR` | func | `(i32) -> (i32)` |
| 375 | `i00E.IZin` | func | `(i32) -> (i32)` |
| 376 | `i00E.T21d` | func | `(i32 i32) -> ()` |
| 377 | `i00E.Ceuz` | func | `(i32) -> (i32)` |
| 378 | `i00E.yCDr` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `i00E.QWVX` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `i00E.g1Hv` | func | `(i32 i32) -> ()` |
| 381 | `i00E.spk5` | func | `(i32) -> (i32)` |
| 382 | `i00E.xclD` | func | `(i32) -> (i32)` |
| 383 | `i00E.DLgD` | func | `(i32) -> (i32)` |
| 384 | `i00E.VlJg` | func | `(i32) -> (i32)` |
| 385 | `i00E.IP9h` | func | `(i32) -> (i32)` |
| 386 | `i00E.Y8ev` | func | `(i32) -> (i32)` |
| 387 | `i00E.IQ4r` | func | `(i32 i32) -> ()` |
| 388 | `i00E.hsoC` | func | `(i32 i32) -> (i32)` |
| 389 | `i00E.nlA6` | func | `(i32 i32) -> (i32)` |
| 390 | `i00E.ZsRb` | func | `(i32 i32) -> (i32)` |
| 391 | `i00E.SWN3` | func | `(i32 i32) -> (i32)` |
| 392 | `i00E.I9Kw` | func | `(i32 i32) -> (i32)` |
| 393 | `i00E.f45G` | func | `(i32 i32) -> (i32)` |
| 394 | `i00E.fcua` | func | `(f64) -> (i32)` |
| 395 | `i00E.hnQF` | func | `(i32 i32) -> (i32)` |
| 396 | `i00E.WwOl` | func | `(i32 i32) -> (i32)` |

## Exports

176 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `gPhW` | func | 1875 | `(i32 i32) -> (i32)` |
| `C7fw` | func | 2819 | `(i32) -> (i32)` |
| `rnZM` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `amoU` | func | 1056 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `eie7` | func | 2367 | `(i32 f64) -> (i32)` |
| `w2kD` | func | 3261 | `(i32) -> (i32)` |
| `m449` | func | 2795 | `(i32) -> (f64)` |
| `GjoW` | func | 2893 | `(i32) -> (i32)` |
| `QJ5W` | func | 3679 | `() -> (f64)` |
| `KtWv` | func | 2890 | `(i32) -> (i32)` |
| `Sa4N` | func | 3484 | `(i32 i32 i32) -> (i32 i32)` |
| `tig0` | func | 3451 | `(i32 i32) -> (i32)` |
| `vHFx` | func | 3112 | `(i32 i32) -> ()` |
| `vHNK` | func | 3629 | `(i32) -> ()` |
| `MPGM` | func | 3510 | `(i32) -> (i32 i32)` |
| `VFkm` | func | 3631 | `() -> ()` |
| `Thfm` | func | 2012 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `wbAP` | func | 1078 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `z0fw` | func | 3499 | `(i32 i32) -> (i32 i32)` |
| `UtEi` | func | 1515 | `(i32) -> (i32)` |
| `WrhK` | func | 816 | `(i32 i32) -> (i32)` |
| `kQYn` | func | 2934 | `(i32) -> (i32)` |
| `VPHy` | func | 3525 | `() -> (i32 i32)` |
| `IIzc` | func | 2150 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `T7Yf` | func | 2892 | `(i32) -> (i32)` |
| `xJRR` | func | 2876 | `(i32) -> (i32)` |
| `yMen` | func | 2963 | `(i32 i32) -> ()` |
| `Tu4K` | func | 1888 | `(i32 i32) -> ()` |
| `wnqi` | func | 2197 | `(i32 i32 f64 f64 f64) -> ()` |
| `UIzq` | func | 3712 | `() -> (i32)` |
| `AVAo` | func | 1442 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `PfWT` | func | 3523 | `() -> (i32 i32)` |
| `ZUjt` | func | 2142 | `() -> (i32)` |
| `Ty2A` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TQmd` | func | 2924 | `(i32) -> (i32)` |
| `pMzU` | func | 2734 | `(i32 i32) -> (i32)` |
| `F3Dt` | func | 3496 | `(i32 i32) -> (i32 i32)` |
| `Zz2j` | func | 3430 | `() -> ()` |
| `igom` | func | 3498 | `(i32 i32) -> (i32 i32)` |
| `BO4S` | func | 1728 | `(i32 i32 i32 i32) -> ()` |
| `D2qK` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `CW44` | func | 2297 | `(i32) -> (i32)` |
| `hquM` | func | 1108 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UdRJ` | func | 827 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mnlN` | func | 1582 | `(i32 i32 i32) -> (i32)` |
| `lted` | func | 2576 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dSXH` | func | 2787 | `(i32 i32 i32 i32) -> (i32)` |
| `qFc9` | func | 3021 | `() -> (i32)` |
| `A8lK` | func | 1703 | `() -> (i32)` |
| `WwhQ` | func | 1795 | `(i32 i32) -> (i32)` |
| `cTx5` | func | 2643 | `(i32 f64) -> (i32)` |
| `b54Z` | func | 770 | `(i32 i32) -> (i32)` |
| `aBnQ` | func | 1755 | `(i32 i32 i32 i32) -> (i32)` |
| `xU4d` | func | 2935 | `(i32) -> (i32)` |
| `GXWE` | func | 3684 | `(i32) -> (i32)` |
| `GrTg` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `NAhM` | func | 3493 | `(i32 i32) -> (i32 i32)` |
| `yrjV` | func | 1697 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `pphj` | func | 1797 | `(i32 f64) -> (f64)` |
| `bEum` | func | 2840 | `(i32) -> (i32)` |
| `Itot` | func | 2889 | `(i32) -> (f64)` |
| `rwXh` | func | 3250 | `(i32) -> (i32)` |
| `dggP` | func | 2514 | `(i32 i32) -> (i32)` |
| `Msct` | func | 2705 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `A9La` | func | 3550 | `(i32 i32 i32 i32) -> ()` |
| `F96w` | func | 3115 | `(i32 i32 i32) -> (i32)` |
| `tLVn` | func | 2982 | `(i32) -> ()` |
| `B43w` | func | 3506 | `(i32) -> (i32 i32)` |
| `mixx` | func | 3508 | `(i32) -> (i32 i32)` |
| `HtgG` | func | 3271 | `(i32) -> ()` |
| `ULqc` | func | 1794 | `(i32 i32) -> (i32)` |
| `gyYS` | func | 1892 | `(i32 f64 f64 f64) -> (i32)` |
| `iBfF` | func | 2406 | `(i32 i32) -> ()` |
| `AM5r` | func | 2896 | `(i32) -> (i32)` |
| `AZyE` | func | 2216 | `(i32 i32) -> (i32)` |
| `LQcK` | func | 3619 | `(i32 i32 i32) -> ()` |
| `No9w` | func | 1945 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RReV` | func | 1656 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `JKk1` | func | 2912 | `(i32) -> (i32)` |
| `xw0A` | func | 1934 | `(i32 i32 i32 i32) -> (i32)` |
| `Qx1Z` | func | 2203 | `(i32 i32) -> ()` |
| `RoYe` | func | 2915 | `(i32) -> (i32)` |
| `Kpx6` | func | 3000 | `(i32) -> ()` |
| `b2R1` | func | 1778 | `(i32 i32) -> (i32)` |
| `LslK` | func | 1830 | `(i32 i32 i32 i32) -> (i32)` |
| `tUli` | func | 2279 | `(i32) -> (i32)` |
| `kNfM` | func | 3495 | `(i32 i32) -> (i32 i32)` |
| `hYgG` | func | 2642 | `(i32 i32) -> ()` |
| `bCxP` | func | 2897 | `(i32) -> (i32)` |
| `PJeS` | func | 2913 | `(i32) -> (i32)` |
| `wws1` | func | 3561 | `(i32 i32 i32) -> ()` |
| `NAds` | func | 1633 | `(i32 f64 f64) -> (i32)` |
| `vFK3` | func | 1443 | `(i32 i32 i32 i32) -> (i32)` |
| `qAIl` | func | 3559 | `(i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `PnKf` | func | 3507 | `(i32) -> (i32 i32)` |
| `YK7T` | func | 1057 | `(i32 i32) -> (i32)` |
| `PHa6` | func | 2340 | `(i32 i32) -> ()` |
| `G95l` | func | 3708 | `(f64) -> (f64)` |
| `DJLj` | func | 2933 | `(i32) -> (i32)` |
| `psFc` | func | 1326 | `(i32 i32) -> ()` |
| `kalK` | func | 2737 | `(i32 i32) -> (i32)` |
| `ncDL` | func | 3723 | `(i32) -> ()` |
| `gtr9` | func | 2894 | `(i32) -> (i32)` |
| `gaMA` | func | 3097 | `(i32 i32) -> ()` |
| `CKXc` | func | 1747 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MTEU` | func | 2053 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `T3kD` | func | 867 | `(i32 i32) -> (i32)` |
| `dIeZ` | func | 2909 | `(i32) -> ()` |
| `HRiD` | func | 2983 | `() -> (i32)` |
| `ku4q` | func | 1325 | `(i32 i32) -> (i32)` |
| `Exoo` | func | 1632 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `FxKs` | func | 1565 | `(i32) -> ()` |
| `PcJ8` | func | 1538 | `(i32 i32) -> (i32)` |
| `TEut` | func | 1968 | `(i32) -> ()` |
| `uA9w` | func | 3465 | `(i32 i32) -> ()` |
| `PrDe` | func | 2895 | `(i32) -> (i32)` |
| `eUI6` | func | 1807 | `(i32 i32 i32) -> (i32)` |
| `bu9j` | func | 1496 | `(i32 i32 i32) -> (i32)` |
| `s7Vf` | func | 3497 | `(i32 i32) -> (i32 i32)` |
| `KWVk` | func | 2384 | `(i32 f64 f64 f64) -> (i32)` |
| `om6r` | func | 856 | `(i32) -> (i32)` |
| `Uy4J` | func | 2891 | `(i32) -> (i32)` |
| `oDU6` | func | 3020 | `(i32 i32) -> ()` |
| `kras` | func | 3459 | `(i32 i32 i32 i32) -> (i32)` |
| `vFWl` | func | 1761 | `(i32 i32) -> (i32)` |
| `qlpP` | func | 2228 | `(i32) -> ()` |
| `eTQC` | func | 3298 | `(i32) -> (i32)` |
| `SSTc` | func | 1639 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `jqgT` | func | 1014 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `gRqs` | func | 2429 | `(i32 i32) -> (i32)` |
| `y3cb` | func | 3509 | `(i32) -> (i32 i32)` |
| `ofM0` | func | 2736 | `(i32 i32) -> (i32)` |
| `MOwk` | func | 1476 | `(i32 i32 i32) -> ()` |
| `l1bn` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `kyb6` | func | 1031 | `(i32 i32) -> (i32)` |
| `oZHS` | func | 2063 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pj1R` | func | 2132 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Edcc` | func | 1524 | `(i32) -> (i32)` |
| `pEot` | func | 2898 | `(i32) -> (i32)` |
| `jT2r` | global | 2 | `` |
| `lRIx` | func | 2914 | `(i32 i32) -> ()` |
| `d9Hx` | func | 2925 | `(i32 i32) -> (i32)` |
| `NDSL` | func | 896 | `(i32 i32 i32 i32) -> (i32)` |
| `flT5` | func | 2550 | `(i32 i32) -> (i32)` |
| `C5Yy` | func | 2171 | `(i32 i32 i32 i32) -> (i32)` |
| `N9qP` | func | 2910 | `(i32 i32 i32) -> (i32)` |
| `nE6p` | func | 3511 | `(i32) -> (i32 i32)` |
| `YWDT` | func | 3587 | `() -> (i32)` |
| `zHAn` | func | 2735 | `(i32 i32) -> (i32)` |
| `BagH` | func | 713 | `(i32 i32 i32) -> (i32)` |
| `lj1k` | func | 1661 | `(i32 i32) -> (i32)` |
| `DtaN` | func | 2770 | `(i32 i32) -> (i32)` |
| `cvlw` | func | 2926 | `(i32 i32) -> (i32)` |
| `B694` | func | 2502 | `(i32 f64) -> (i32)` |
| `yseT` | func | 2298 | `(i32 i32 i32 i32) -> ()` |
| `GkJv` | global | 1 | `` |
| `KWiq` | func | 1858 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nFJy` | func | 2936 | `(i32 i32) -> ()` |
| `gZH1` | func | 2078 | `(i32 i32) -> (i32)` |
| `kkxV` | func | 3685 | `(i32) -> ()` |
| `E6W7` | func | 3226 | `(i32) -> (i32)` |
| `y53v` | func | 2908 | `(i32 i32) -> ()` |
| `hqQT` | func | 1708 | `(i32) -> (i32)` |
| `gJu0` | func | 2675 | `(i32 i32) -> ()` |
| `BV7M` | func | 916 | `(i32 i32 i32) -> (i32)` |
| `lg63` | func | 555 | `(i32 f64 i32) -> (i32)` |
| `uAZK` | func | 3494 | `(i32 i32) -> (i32 i32)` |
| `Wyzj` | func | 1568 | `(i32 i32) -> (i32)` |
| `qBuA` | func | 2712 | `(i32 i32 i32 i32) -> ()` |
| `OiMa` | func | 3233 | `(i32) -> (i32)` |
| `VadP` | func | 2478 | `(i32) -> (i32)` |
| `sBnn` | func | 2875 | `(i32 i32) -> ()` |
| `ucgO` | func | 3524 | `() -> (i32 i32)` |
| `MCwS` | func | 2223 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `nrei` | func | 3713 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 895 · max 895
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2557928, `i32` = i32.const 2558900

## Functions

- 3,329 bodies · 4,645,645 code bytes · avg 1.4 KB
- instruction scan: 3,329 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 182 |
| <= 64 bytes | 118 |
| <= 128 bytes | 292 |
| <= 256 bytes | 433 |
| <= 512 bytes | 768 |
| <= 1024 bytes | 683 |
| <= 2048 bytes | 472 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 109 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,241 | 90,156 | local.get×26553, i32.const×9929, i32.load×5681, local.set×4938, local.tee×4655 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 108,559 | 52,415 | local.get×14813, i32.const×6178, i32.add×3116, local.set×2977, i32.load×2908 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 181 | 102,223 | 45,463 | local.get×13706, i32.const×5597, local.set×2488, i32.load×2122, i32.add×2077 |
| 3 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 4 | `(i32 i32) -> ()` | 104 | 34,286 | 15,796 | local.get×4386, i32.const×1522, local.set×936, local.tee×840, i32.load×793 |
| 5 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,078 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 72 | 28,289 | 13,644 | local.get×3641, i32.const×1869, local.set×702, br_if×625, i32.load×578 |
| 8 | `(i32 i32) -> ()` | 92 | 25,544 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 21,806 | 10,327 | local.get×2500, i32.load×1212, i32.const×1098, local.tee×1028, end×775 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 13 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,529 | 9,202 | local.get×3411, i32.const×1069, i64.store×976, i32.store×710, i64.const×578 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 38 | `(i32 i32 i32 i32) -> (i32)` | 175 | 36,060 | 16,135 | local.get×4590, i32.const×1812, local.set×890, br_if×800, i32.load×792 |
| 55 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,515 | 14,819 | local.get×4256, i32.const×2105, local.set×850, i32.add×849, i32.load×662 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 222 | `(i32 i32) -> ()` | 10 | 36,927 | 17,839 | local.get×6330, i32.load×1749, i32.const×1315, end×1133, i32.add×1009 |
| 245 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 813 | `(i32 i32 i32 i32) -> ()` | 73 | 31,282 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1039 | `(i32 i32) -> (i32)` | 70 | 24,976 | 9,927 | local.get×3031, i32.const×1247, i64.store×633, local.set×492, i32.load×441 |
| 1819 | `(i32 i32) -> (i32)` | 178 | 54,646 | 19,745 | local.get×6604, i32.const×2533, i64.store×1978, i64.const×1097, i64.load×1096 |
| 2268 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2966 | `(i32 i32) -> ()` | 404 | 144,253 | 64,823 | local.get×18594, i32.const×8104, local.set×3861, i32.load×3157, end×2814 |
| 3269 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3292 | `(i32 i32) -> ()` | 146 | 34,254 | 15,274 | local.get×4288, i32.const×1994, local.set×811, local.tee×743, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4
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
| `local.get` | 621,769 |
| `i32.const` | 262,329 |
| `local.tee` | 113,500 |
| `local.set` | 109,581 |
| `i32.load` | 105,414 |
| `i32.add` | 99,523 |
| `end` | 90,915 |
| `br_if` | 73,518 |
| `i32.store` | 52,904 |
| `block` | 42,520 |
| `i64.store` | 38,123 |
| `i64.const` | 36,119 |
| `call` | 34,990 |
| `if` | 34,929 |
| `i64.load` | 28,173 |
| `i32.sub` | 27,765 |
| `br` | 26,557 |
| `i32.eqz` | 22,193 |
| `select` | 19,886 |
| `i32.and` | 19,041 |
| `i32.load8_u` | 18,944 |
| `i32.ne` | 18,301 |
| `i32.shl` | 18,249 |
| `i32.eq` | 16,069 |
| `i32.store8` | 15,236 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,329/3,329 (degraded: 0)
