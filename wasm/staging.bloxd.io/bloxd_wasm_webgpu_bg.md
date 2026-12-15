# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `bgtm8b.a4ed267c` · analyzed 2026-12-15T20:42:37+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.b3e6f80835c441ff28c2.wasm
> 6,038,716 bytes (5.8 MB) · sha256 `d9b6d09288632d08…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,039,630 → 6,038,716 bytes (-914)
- data bytes 1,342,363 → 1,341,449
- name-section module id `4d25a4a1685a583a.13100` → `043e20bf360af1a4.13100` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/176 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,329 / 397 |
| Exports / imports | 176 / 398 |
| Code bytes (function bodies) | 4,645,645 (4.4 MB) |
| Total local variables | 35,482 |
| Instructions (scanable bodies) | 2,174,462 |
| Data segments / bytes | 4,001 / 1,341,449 |
| Element segments / entries | 1 / 894 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `043e20bf360af1a4.13100` |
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
| 11 | data | 1,373,827 | 4001 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `rR06.KZkA` | memory | `[128..14648]` |
| 0 | `rR06.vFqp` | func | `(i32) -> (i32)` |
| 1 | `rR06.tIeM` | func | `(i32) -> (f64)` |
| 2 | `rR06.aKGD` | func | `(i32) -> (i32)` |
| 3 | `rR06.ovYT` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `rR06.Cvng` | func | `(i32) -> (i32)` |
| 5 | `rR06.jfsi` | func | `(i32) -> ()` |
| 6 | `rR06.Skse` | func | `(i32 i32) -> ()` |
| 7 | `rR06.yDZq` | func | `(i32 i32) -> ()` |
| 8 | `rR06.IJoj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `rR06.iGHY` | func | `(i32 i32) -> (i32)` |
| 10 | `rR06.TD5z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `rR06.k5Op` | func | `(i32 i32) -> (i32)` |
| 12 | `rR06.EETX` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `rR06.bD1V` | func | `(i32) -> (i32)` |
| 14 | `rR06.eFCK` | func | `(i32 i32) -> (i32)` |
| 15 | `rR06.CM7U` | func | `(i32 i32) -> (i32)` |
| 16 | `rR06.ZD9c` | func | `(i32 i32) -> ()` |
| 17 | `rR06.Aqfe` | func | `(i32) -> (i32)` |
| 18 | `rR06.JgUK` | func | `(i32) -> (i32)` |
| 19 | `rR06.mUGY` | func | `(i32) -> (i32)` |
| 20 | `rR06.fvmX` | func | `(i32 i32) -> (i32)` |
| 21 | `rR06.tFFz` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `rR06.y6XX` | func | `(i32 i32 i32) -> ()` |
| 23 | `rR06.r6tJ` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `rR06.O6sE` | func | `(i32) -> (i32)` |
| 25 | `rR06.wEx3` | func | `(i32) -> (i32)` |
| 26 | `rR06.hF2a` | func | `(i32) -> (i32)` |
| 27 | `rR06.Hhpp` | func | `(i32) -> (i32)` |
| 28 | `rR06.egbl` | func | `(i32) -> (i32)` |
| 29 | `rR06.tWjA` | func | `(i32) -> (i32)` |
| 30 | `rR06.CsiO` | func | `() -> (i32)` |
| 31 | `rR06.Hxsl` | func | `(i32 i32 i32) -> ()` |
| 32 | `rR06.fhZh` | func | `(i32 i32) -> (i32)` |
| 33 | `rR06.CbW2` | func | `(i32) -> (i32)` |
| 34 | `rR06.uAg6` | func | `(i32) -> (i32)` |
| 35 | `rR06.iVKc` | func | `(i32) -> ()` |
| 36 | `rR06.LCSv` | func | `(i32) -> (i32)` |
| 37 | `rR06.MPaA` | func | `(i32) -> (i32)` |
| 38 | `rR06.wvVa` | func | `(i32) -> ()` |
| 39 | `rR06.mgh9` | func | `(i32 i32) -> (i32)` |
| 40 | `rR06.fubj` | func | `(i32 i32) -> ()` |
| 41 | `rR06.plJg` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `rR06.GQ1I` | func | `(i32) -> ()` |
| 43 | `rR06.VUxI` | func | `(i32) -> ()` |
| 44 | `rR06.cxn4` | func | `() -> (i32)` |
| 45 | `rR06.PvZD` | func | `(i32 i32) -> (i32)` |
| 46 | `rR06.Eydc` | func | `(i32 i32) -> (i32)` |
| 47 | `rR06.OSgI` | func | `(i32) -> (i32)` |
| 48 | `rR06.MuJ0` | func | `(i32) -> (i32)` |
| 49 | `rR06.yUVo` | func | `(i32) -> (i32)` |
| 50 | `rR06.FTkn` | func | `(i32 i32) -> ()` |
| 51 | `rR06.zpLf` | func | `(i32) -> (i32)` |
| 52 | `rR06.ufdM` | func | `(i32) -> ()` |
| 53 | `rR06.q9Dm` | func | `(i32 i32) -> (i32)` |
| 54 | `rR06.m1VY` | func | `(i32) -> (i32)` |
| 55 | `rR06.YMIr` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `rR06.Ygzt` | func | `(i32) -> (i32)` |
| 57 | `rR06.Wk84` | func | `(i32 i32) -> ()` |
| 58 | `rR06.E28b` | func | `(i32 i32) -> (i32)` |
| 59 | `rR06.TlGQ` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `rR06.MvI2` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `rR06.LIF1` | func | `(i32) -> ()` |
| 62 | `rR06.RV6S` | func | `(i32 i32 i32) -> ()` |
| 63 | `rR06.LcYQ` | func | `(i32 i32) -> ()` |
| 64 | `rR06.cnd5` | func | `(i32) -> (i32)` |
| 65 | `rR06.W4nc` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `rR06.ejqe` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `rR06.eKkL` | func | `(i32) -> ()` |
| 68 | `rR06.drOB` | func | `(i32 i32 i32) -> ()` |
| 69 | `rR06.q0YW` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `rR06.Delj` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `rR06.XP75` | func | `(i32 i32 f64) -> ()` |
| 72 | `rR06.hBcl` | func | `(i32) -> (i32)` |
| 73 | `rR06.uoBL` | func | `(i32 i32) -> ()` |
| 74 | `rR06.ulPC` | func | `(i32 i32 i32) -> ()` |
| 75 | `rR06.LF5W` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `rR06.eHLj` | func | `(i32 i32) -> ()` |
| 77 | `rR06.oRuB` | func | `(i32 i32 i32) -> ()` |
| 78 | `rR06.iQOh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `rR06.l5F4` | func | `(i32) -> ()` |
| 80 | `rR06.oYCP` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `rR06.OM3I` | func | `(i32 i32 i32) -> ()` |
| 82 | `rR06.YxR3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `rR06.pruL` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `rR06.r676` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `rR06.L4GK` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `rR06.ajsP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `rR06.EZn7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `rR06.n3gv` | func | `(i32 i32 i32) -> ()` |
| 89 | `rR06.lO3o` | func | `(i32) -> ()` |
| 90 | `rR06.kH74` | func | `(i32) -> (i32)` |
| 91 | `rR06.vB4R` | func | `(i32 i32) -> (i32)` |
| 92 | `rR06.hKoL` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `rR06.tjcq` | func | `(i32 i32 i32) -> ()` |
| 94 | `rR06.z76h` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `rR06.fUrM` | func | `() -> (f64)` |
| 96 | `rR06.b7iY` | func | `() -> (f64)` |
| 97 | `rR06.EN33` | func | `(i32 i32) -> ()` |
| 98 | `rR06.XQWI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `rR06.MJZg` | func | `(i32) -> (i32)` |
| 100 | `rR06.G4R1` | func | `(i32) -> (i32)` |
| 101 | `rR06.LBpo` | func | `(i32) -> (i32)` |
| 102 | `rR06.ZSww` | func | `() -> (i32)` |
| 103 | `rR06.YDXq` | func | `() -> (i32)` |
| 104 | `rR06.Y6kZ` | func | `() -> (i32)` |
| 105 | `rR06.w946` | func | `() -> (i32)` |
| 106 | `rR06.NWH9` | func | `(i32 i32) -> (i32)` |
| 107 | `rR06.nt8N` | func | `(i32) -> ()` |
| 108 | `rR06.kPn8` | func | `(i32 i32) -> (i32)` |
| 109 | `rR06.FUZ8` | func | `(i32) -> (i32)` |
| 110 | `rR06.w3V2` | func | `() -> (f64)` |
| 111 | `rR06.HVbH` | func | `(i32 i32) -> (i32)` |
| 112 | `rR06.UzLA` | func | `(i32) -> (i32)` |
| 113 | `rR06.YDhs` | func | `(i32 i32) -> ()` |
| 114 | `rR06.xn9w` | func | `(i32 i32) -> ()` |
| 115 | `rR06.W7nq` | func | `(i32 i32) -> ()` |
| 116 | `rR06.DQou` | func | `(i32 f32) -> ()` |
| 117 | `rR06.JmMl` | func | `(i32 f32) -> ()` |
| 118 | `rR06.uyYk` | func | `(i32 i32) -> ()` |
| 119 | `rR06.ox6A` | func | `(i32 i32) -> ()` |
| 120 | `rR06.wjyO` | func | `(i32 i32) -> ()` |
| 121 | `rR06.bN7h` | func | `(i32 i32) -> ()` |
| 122 | `rR06.Itro` | func | `(i32 i32 i32) -> ()` |
| 123 | `rR06.qAEB` | func | `(i32 i32) -> (i32)` |
| 124 | `rR06.Uc8k` | func | `(i32 i32) -> (i32)` |
| 125 | `rR06.JhRG` | func | `(i32 i32) -> ()` |
| 126 | `rR06.cviz` | func | `(i32 i32) -> ()` |
| 127 | `rR06.BJNa` | func | `(i32 i32) -> ()` |
| 128 | `rR06.Tl5S` | func | `(i32 i32) -> ()` |
| 129 | `rR06.IxT3` | func | `(i32 f64) -> ()` |
| 130 | `rR06.E02h` | func | `(i32 f64) -> ()` |
| 131 | `rR06.nnCA` | func | `(i32 i32) -> ()` |
| 132 | `rR06.EONU` | func | `(i32 i32 i32) -> ()` |
| 133 | `rR06.HLMt` | func | `(i32 i32) -> ()` |
| 134 | `rR06.ETr2` | func | `(i32 i32) -> (i32)` |
| 135 | `rR06.DxPU` | func | `(i32 i32 i32) -> ()` |
| 136 | `rR06.EU7q` | func | `(i32 i32 i32) -> ()` |
| 137 | `rR06.Qzrd` | func | `(i32 i32) -> (i32)` |
| 138 | `rR06.NuOt` | func | `(i32 i32) -> (i32)` |
| 139 | `rR06.CNC3` | func | `(i32 i32 i32) -> ()` |
| 140 | `rR06.WSLs` | func | `(i32 i32 i32) -> ()` |
| 141 | `rR06.gufI` | func | `(i32 i32) -> (i32)` |
| 142 | `rR06.AvaB` | func | `(i32) -> (i32)` |
| 143 | `rR06.ky0j` | func | `(i32) -> (i32)` |
| 144 | `rR06.npIZ` | func | `(i32 i32) -> ()` |
| 145 | `rR06.mHoi` | func | `(i32 i32) -> ()` |
| 146 | `rR06.vxd4` | func | `(i32 i32) -> ()` |
| 147 | `rR06.S9gl` | func | `(i32 i32) -> ()` |
| 148 | `rR06.fojS` | func | `(i32 i32) -> ()` |
| 149 | `rR06.Eszo` | func | `(i32 i32) -> ()` |
| 150 | `rR06.N2gw` | func | `(i32 i32) -> ()` |
| 151 | `rR06.l02z` | func | `(i32 f64) -> ()` |
| 152 | `rR06.P38T` | func | `(i32 i32) -> ()` |
| 153 | `rR06.KIIX` | func | `(i32 i32) -> ()` |
| 154 | `rR06.ivat` | func | `(i32 i32) -> ()` |
| 155 | `rR06.uQbw` | func | `(i32 i32) -> ()` |
| 156 | `rR06.T6aU` | func | `(i32 i32) -> ()` |
| 157 | `rR06.HPtO` | func | `(i32 i32) -> ()` |
| 158 | `rR06.iRex` | func | `(i32 i32) -> ()` |
| 159 | `rR06.wmJN` | func | `(i32 i32) -> ()` |
| 160 | `rR06.O9yi` | func | `(i32 i32) -> ()` |
| 161 | `rR06.I36F` | func | `(i32 i32 i32) -> ()` |
| 162 | `rR06.eeqd` | func | `(i32 i32 i32) -> ()` |
| 163 | `rR06.lt8j` | func | `(i32 i32) -> (i32)` |
| 164 | `rR06.NgxR` | func | `(i32 i32) -> ()` |
| 165 | `rR06.gcz6` | func | `(i32 i32) -> ()` |
| 166 | `rR06.dFyr` | func | `(i32 f64) -> ()` |
| 167 | `rR06.mxXO` | func | `(i32 i32) -> ()` |
| 168 | `rR06.gUhi` | func | `(i32 i32) -> ()` |
| 169 | `rR06.LBoz` | func | `(i32 i32) -> ()` |
| 170 | `rR06.WGrQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `rR06.Mwjp` | func | `(i32 i32) -> ()` |
| 172 | `rR06.DZLv` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `rR06.bwjl` | func | `(i32 f64) -> ()` |
| 174 | `rR06.Qosf` | func | `(i32 f64) -> ()` |
| 175 | `rR06.yNZh` | func | `(i32 f64) -> ()` |
| 176 | `rR06.r32b` | func | `(i32 f64) -> ()` |
| 177 | `rR06.Fei0` | func | `(i32 i32) -> ()` |
| 178 | `rR06.yJMz` | func | `(i32 i32) -> ()` |
| 179 | `rR06.NsqN` | func | `(i32 i32) -> ()` |
| 180 | `rR06.oBMV` | func | `(i32 i32) -> ()` |
| 181 | `rR06.y1ZR` | func | `(i32 i32) -> ()` |
| 182 | `rR06.R39W` | func | `(i32 i32 i32) -> ()` |
| 183 | `rR06.qwnX` | func | `(i32 i32) -> ()` |
| 184 | `rR06.UabB` | func | `(i32 f32) -> ()` |
| 185 | `rR06.cX00` | func | `(i32 i32) -> ()` |
| 186 | `rR06.QmaD` | func | `(i32 i32) -> ()` |
| 187 | `rR06.hMrR` | func | `(i32 i32) -> ()` |
| 188 | `rR06.DYDw` | func | `(i32 i32) -> ()` |
| 189 | `rR06.DpaB` | func | `(i32 i32) -> ()` |
| 190 | `rR06.Al0v` | func | `(i32 i32) -> ()` |
| 191 | `rR06.J5l2` | func | `(i32 i32) -> ()` |
| 192 | `rR06.GCX8` | func | `(i32 i32) -> ()` |
| 193 | `rR06.hUW6` | func | `(i32 i32) -> ()` |
| 194 | `rR06.CbA4` | func | `(i32 i32) -> ()` |
| 195 | `rR06.KEfy` | func | `(i32 i32) -> ()` |
| 196 | `rR06.C3DU` | func | `(i32 i32) -> ()` |
| 197 | `rR06.RKco` | func | `(i32 i32) -> (i32)` |
| 198 | `rR06.jFT3` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `rR06.sz2Q` | func | `(i32 i32) -> ()` |
| 200 | `rR06.BjJt` | func | `(i32 i32 i32) -> ()` |
| 201 | `rR06.Bfhh` | func | `(i32 i32) -> (i32)` |
| 202 | `rR06.PXJC` | func | `(i32) -> (i32)` |
| 203 | `rR06.A4hQ` | func | `(i32 i32) -> ()` |
| 204 | `rR06.JQUM` | func | `(i32 i32) -> ()` |
| 205 | `rR06.mnY8` | func | `(i32 i32) -> ()` |
| 206 | `rR06.r25s` | func | `(i32 i32) -> ()` |
| 207 | `rR06.EWNo` | func | `(i32 i32) -> ()` |
| 208 | `rR06.KYig` | func | `(i32 i32) -> ()` |
| 209 | `rR06.nBd3` | func | `(i32 i32) -> ()` |
| 210 | `rR06.mcmW` | func | `(i32 i32) -> ()` |
| 211 | `rR06.MkEm` | func | `(i32) -> (i32)` |
| 212 | `rR06.YgCq` | func | `(i32 i32 i32) -> ()` |
| 213 | `rR06.Jai5` | func | `(i32 i32) -> ()` |
| 214 | `rR06.s9ma` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `rR06.HZSt` | func | `(i32 i32) -> ()` |
| 216 | `rR06.Wp1q` | func | `(i32) -> ()` |
| 217 | `rR06.v50A` | func | `(i32 i32) -> ()` |
| 218 | `rR06.HNWI` | func | `(i32) -> (i32)` |
| 219 | `rR06.xbfE` | func | `(i32 i32 i32) -> ()` |
| 220 | `rR06.swb0` | func | `(i32 i32) -> ()` |
| 221 | `rR06.N2FW` | func | `(i32 i32) -> ()` |
| 222 | `rR06.f27c` | func | `(i32 i32) -> ()` |
| 223 | `rR06.OsAv` | func | `(i32 i32) -> ()` |
| 224 | `rR06.XdfU` | func | `(i32 i32) -> (i32)` |
| 225 | `rR06.JhgE` | func | `(i32 i32) -> ()` |
| 226 | `rR06.CiLE` | func | `(i32 i32) -> ()` |
| 227 | `rR06.Fodn` | func | `(i32 i32) -> ()` |
| 228 | `rR06.xCtw` | func | `(i32 i32) -> ()` |
| 229 | `rR06.gNyo` | func | `(i32 i32) -> ()` |
| 230 | `rR06.zWH7` | func | `(i32 i32) -> ()` |
| 231 | `rR06.MfBQ` | func | `(i32 i32) -> ()` |
| 232 | `rR06.BLZR` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `rR06.E2Um` | func | `(i32) -> (i32)` |
| 234 | `rR06.dM7e` | func | `(i32) -> ()` |
| 235 | `rR06.EfiQ` | func | `(i32 f64) -> ()` |
| 236 | `rR06.SkIi` | func | `(i32 i32) -> ()` |
| 237 | `rR06.thpk` | func | `(i32 i32) -> ()` |
| 238 | `rR06.hpEK` | func | `(i32 i32 i32) -> ()` |
| 239 | `rR06.iiNt` | func | `(i32 i32) -> (i32)` |
| 240 | `rR06.PmM4` | func | `(i32 i32) -> ()` |
| 241 | `rR06.zLvf` | func | `(i32 i32) -> ()` |
| 242 | `rR06.nmyT` | func | `(i32 i32) -> ()` |
| 243 | `rR06.WKRd` | func | `(i32 i32 i32) -> ()` |
| 244 | `rR06.CIX8` | func | `(i32 i32) -> ()` |
| 245 | `rR06.j3xl` | func | `(i32 i32) -> ()` |
| 246 | `rR06.wszA` | func | `(i32 i32) -> ()` |
| 247 | `rR06.ZosR` | func | `(i32 i32 i32) -> ()` |
| 248 | `rR06.jiZZ` | func | `(i32 i32) -> ()` |
| 249 | `rR06.lbfJ` | func | `(i32 i32) -> ()` |
| 250 | `rR06.M28a` | func | `(i32 i32 i32) -> ()` |
| 251 | `rR06.eziD` | func | `(i32 i32) -> (i32)` |
| 252 | `rR06.xgUu` | func | `(i32 i32) -> ()` |
| 253 | `rR06.KE9u` | func | `(i32 i32 i32) -> ()` |
| 254 | `rR06.qgxo` | func | `(i32 i32) -> ()` |
| 255 | `rR06.LaY2` | func | `(i32 f64) -> ()` |
| 256 | `rR06.NFBq` | func | `(i32 i32) -> ()` |
| 257 | `rR06.qD4c` | func | `(i32 f64) -> ()` |
| 258 | `rR06.wJhC` | func | `(i32 i32 i32) -> ()` |
| 259 | `rR06.BD0A` | func | `(i32 i32) -> ()` |
| 260 | `rR06.ODk1` | func | `(i32 i32 i32) -> ()` |
| 261 | `rR06.FWKZ` | func | `(i32 i32) -> ()` |
| 262 | `rR06.q05u` | func | `(i32 i32) -> ()` |
| 263 | `rR06.Oadc` | func | `(i32 i32) -> ()` |
| 264 | `rR06.WJPa` | func | `(i32 i32 i32) -> ()` |
| 265 | `rR06.Psq6` | func | `(i32 i32) -> ()` |
| 266 | `rR06.it1U` | func | `(i32 i32) -> ()` |
| 267 | `rR06.WTMf` | func | `(i32 i32) -> ()` |
| 268 | `rR06.lhNQ` | func | `(i32 i32) -> ()` |
| 269 | `rR06.IkaY` | func | `(i32 f32) -> ()` |
| 270 | `rR06.uztk` | func | `(i32 f32) -> ()` |
| 271 | `rR06.WCv5` | func | `(i32 i32) -> ()` |
| 272 | `rR06.o8dn` | func | `(i32 i32) -> ()` |
| 273 | `rR06.E836` | func | `(i32 i32) -> ()` |
| 274 | `rR06.qStL` | func | `(i32 i32) -> ()` |
| 275 | `rR06.YyfL` | func | `(i32 i32) -> ()` |
| 276 | `rR06.Zj0o` | func | `(i32 i32) -> ()` |
| 277 | `rR06.OLqu` | func | `(i32 i32) -> ()` |
| 278 | `rR06.H2CS` | func | `(i32 i32) -> ()` |
| 279 | `rR06.KlRb` | func | `(i32 i32) -> ()` |
| 280 | `rR06.uHB0` | func | `(i32 i32) -> ()` |
| 281 | `rR06.qhdi` | func | `(i32 i32) -> ()` |
| 282 | `rR06.NR2H` | func | `(i32 i32) -> ()` |
| 283 | `rR06.Ljlv` | func | `(i32 i32) -> ()` |
| 284 | `rR06.FDPW` | func | `(i32 i32) -> ()` |
| 285 | `rR06.k7Fi` | func | `(i32 i32) -> ()` |
| 286 | `rR06.TI2J` | func | `(i32 i32) -> ()` |
| 287 | `rR06.jj6R` | func | `(i32 i32) -> ()` |
| 288 | `rR06.x0AS` | func | `(i32 i32) -> ()` |
| 289 | `rR06.U9nF` | func | `(i32 i32 i32) -> ()` |
| 290 | `rR06.OyEM` | func | `(i32 i32 i32) -> ()` |
| 291 | `rR06.VblX` | func | `(i32 i32) -> ()` |
| 292 | `rR06.QfDj` | func | `(i32 i32) -> ()` |
| 293 | `rR06.DL68` | func | `(i32 i32) -> ()` |
| 294 | `rR06.pZ78` | func | `(i32 i32) -> ()` |
| 295 | `rR06.B0eT` | func | `(i32 i32) -> ()` |
| 296 | `rR06.X9tC` | func | `(i32 i32) -> ()` |
| 297 | `rR06.Nw8G` | func | `(i32 i32) -> ()` |
| 298 | `rR06.mcWv` | func | `(i32 i32) -> ()` |
| 299 | `rR06.ppiX` | func | `(i32 i32) -> ()` |
| 300 | `rR06.q4cx` | func | `(i32 i32) -> ()` |
| 301 | `rR06.le3F` | func | `(i32 i32) -> ()` |
| 302 | `rR06.oX5o` | func | `(i32 i32) -> (i32)` |
| 303 | `rR06.sHoA` | func | `(i32 i32) -> ()` |
| 304 | `rR06.leV0` | func | `(i32 i32 i32) -> ()` |
| 305 | `rR06.WVE5` | func | `(i32 i32) -> ()` |
| 306 | `rR06.SOpp` | func | `(i32 i32) -> ()` |
| 307 | `rR06.pUZh` | func | `(i32 i32) -> ()` |
| 308 | `rR06.Kacp` | func | `(i32 i32 i32) -> ()` |
| 309 | `rR06.acHQ` | func | `(i32 i32) -> (i32)` |
| 310 | `rR06.OpjZ` | func | `(i32 i32 i32) -> ()` |
| 311 | `rR06.Tucd` | func | `(i32 i32 i32) -> ()` |
| 312 | `rR06.dRp7` | func | `(i32 i32) -> ()` |
| 313 | `rR06.aqwh` | func | `(i32 i32) -> ()` |
| 314 | `rR06.Eb2t` | func | `(i32 i32) -> ()` |
| 315 | `rR06.Eggs` | func | `(i32 i32) -> ()` |
| 316 | `rR06.clbw` | func | `(i32 i32) -> (i32)` |
| 317 | `rR06.wQN6` | func | `(i32) -> (i32)` |
| 318 | `rR06.HTRI` | func | `(i32) -> (i32)` |
| 319 | `rR06.ZMJQ` | func | `(i32) -> (i32)` |
| 320 | `rR06.ZzTF` | func | `(i32) -> (i32)` |
| 321 | `rR06.GyIX` | func | `(i32) -> (i32)` |
| 322 | `rR06.oZkm` | func | `(i32) -> (i32)` |
| 323 | `rR06.j2gq` | func | `(i32) -> (i32)` |
| 324 | `rR06.XDok` | func | `(i32) -> (i32)` |
| 325 | `rR06.eAOa` | func | `(i32) -> (i32)` |
| 326 | `rR06.PcH1` | func | `(i32) -> (i32)` |
| 327 | `rR06.TPID` | func | `(i32) -> (i32)` |
| 328 | `rR06.C8Io` | func | `(i32) -> (i32)` |
| 329 | `rR06.IMO4` | func | `(i32) -> (i32)` |
| 330 | `rR06.TUaE` | func | `(i32) -> (i32)` |
| 331 | `rR06.Baw1` | func | `(i32) -> (f64)` |
| 332 | `rR06.WWCN` | func | `(i32) -> (f64)` |
| 333 | `rR06.AkHR` | func | `(i32) -> (i32)` |
| 334 | `rR06.WekO` | func | `(i32) -> (f64)` |
| 335 | `rR06.xjdX` | func | `(i32) -> (i32)` |
| 336 | `rR06.pZyY` | func | `(i32) -> (i32)` |
| 337 | `rR06.l56I` | func | `(i32) -> (i32)` |
| 338 | `rR06.ag69` | func | `(i32) -> (i32)` |
| 339 | `rR06.iGtL` | func | `(i32) -> (i32)` |
| 340 | `rR06.hinS` | func | `(i32) -> (i32)` |
| 341 | `rR06.epRD` | func | `(i32) -> (i32)` |
| 342 | `rR06.XNg6` | func | `(i32) -> (i32)` |
| 343 | `rR06.qaRT` | func | `(i32) -> (i32)` |
| 344 | `rR06.neob` | func | `(i32) -> (i32)` |
| 345 | `rR06.HQ6J` | func | `(i32) -> (i32)` |
| 346 | `rR06.Oy6i` | func | `(i32) -> (i32)` |
| 347 | `rR06.fAb2` | func | `(i32) -> (i32)` |
| 348 | `rR06.o1Re` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `rR06.Xi4S` | func | `() -> (i32)` |
| 350 | `rR06.iXE2` | func | `(i32 i32) -> ()` |
| 351 | `rR06.dHwZ` | func | `(i32 i32 i32) -> ()` |
| 352 | `rR06.Enq1` | func | `(i32 i32 i32) -> ()` |
| 353 | `rR06.to5l` | func | `(i32 i32) -> (i32)` |
| 354 | `rR06.P5LD` | func | `(i32) -> (i32)` |
| 355 | `rR06.Fw5u` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `rR06.vJt6` | func | `(i32) -> ()` |
| 357 | `rR06.IqE7` | func | `(i32) -> (i32)` |
| 358 | `rR06.XNHU` | func | `(i32 i32) -> ()` |
| 359 | `rR06.GUcF` | func | `(i32) -> (i32)` |
| 360 | `rR06.hv3L` | func | `(i32) -> (i32)` |
| 361 | `rR06.yOnq` | func | `(i32) -> (i32)` |
| 362 | `rR06.o2pw` | func | `(i32) -> (i32)` |
| 363 | `rR06.OK3A` | func | `(i32) -> (i32)` |
| 364 | `rR06.zmve` | func | `(i32 i32) -> ()` |
| 365 | `rR06.p6Wa` | func | `(i32 i32) -> ()` |
| 366 | `rR06.MsDA` | func | `(i32 i32) -> ()` |
| 367 | `rR06.aGeu` | func | `(i32 i32) -> ()` |
| 368 | `rR06.BBM1` | func | `(i32 i32) -> ()` |
| 369 | `rR06.kS4b` | func | `(i32 i32) -> ()` |
| 370 | `rR06.Wflc` | func | `(i32 i32) -> ()` |
| 371 | `rR06.I4Yl` | func | `(i32 i32 i32) -> ()` |
| 372 | `rR06.ap4E` | func | `(i32 i32) -> ()` |
| 373 | `rR06.XnaQ` | func | `(i32 i32) -> (i32)` |
| 374 | `rR06.Ql6y` | func | `(i32) -> (i32)` |
| 375 | `rR06.VvgV` | func | `(i32) -> (i32)` |
| 376 | `rR06.F0E5` | func | `(i32 i32) -> ()` |
| 377 | `rR06.abEH` | func | `(i32) -> (i32)` |
| 378 | `rR06.qj1f` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `rR06.T3jJ` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `rR06.sjV2` | func | `(i32 i32) -> ()` |
| 381 | `rR06.jqSa` | func | `(i32) -> (i32)` |
| 382 | `rR06.NbqH` | func | `(i32) -> (i32)` |
| 383 | `rR06.lbTQ` | func | `(i32) -> (i32)` |
| 384 | `rR06.Wxip` | func | `(i32) -> (i32)` |
| 385 | `rR06.NsiJ` | func | `(i32) -> (i32)` |
| 386 | `rR06.mhaj` | func | `(i32) -> (i32)` |
| 387 | `rR06.BN0U` | func | `(i32 i32) -> ()` |
| 388 | `rR06.D1ui` | func | `(i32 i32) -> (i32)` |
| 389 | `rR06.TKxf` | func | `(i32 i32) -> (i32)` |
| 390 | `rR06.cdML` | func | `(i32 i32) -> (i32)` |
| 391 | `rR06.COob` | func | `(i32 i32) -> (i32)` |
| 392 | `rR06.opqi` | func | `(i32 i32) -> (i32)` |
| 393 | `rR06.Vgmg` | func | `(i32 i32) -> (i32)` |
| 394 | `rR06.t2sm` | func | `(f64) -> (i32)` |
| 395 | `rR06.z7bH` | func | `(i32 i32) -> (i32)` |
| 396 | `rR06.PJmi` | func | `(i32 i32) -> (i32)` |

## Exports

176 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `ahjT` | func | 1057 | `(i32 i32) -> (i32)` |
| `VmAL` | func | 2924 | `(i32) -> (i32)` |
| `u7LQ` | func | 2895 | `(i32) -> (i32)` |
| `t2hf` | func | 3507 | `(i32) -> (i32 i32)` |
| `J2J7` | func | 1795 | `(i32 i32) -> (i32)` |
| `Pm1B` | func | 3020 | `(i32 i32) -> ()` |
| `UJmi` | func | 3459 | `(i32 i32 i32 i32) -> (i32)` |
| `Ec36` | func | 2478 | `(i32) -> (i32)` |
| `dgav` | func | 1568 | `(i32 i32) -> (i32)` |
| `oxMI` | func | 1807 | `(i32 i32 i32) -> (i32)` |
| `qmJH` | func | 2367 | `(i32 f64) -> (i32)` |
| `R4P6` | func | 2908 | `(i32 i32) -> ()` |
| `cI0h` | func | 3550 | `(i32 i32 i32 i32) -> ()` |
| `sIOS` | func | 3465 | `(i32 i32) -> ()` |
| `pksD` | func | 2934 | `(i32) -> (i32)` |
| `AcJ2` | func | 3430 | `() -> ()` |
| `Ax26` | func | 3619 | `(i32 i32 i32) -> ()` |
| `gMWS` | func | 2983 | `() -> (i32)` |
| `gsKx` | func | 2770 | `(i32 i32) -> (i32)` |
| `leUc` | func | 1496 | `(i32 i32 i32) -> (i32)` |
| `nLVK` | func | 1794 | `(i32 i32) -> (i32)` |
| `Fphx` | global | 1 | `` |
| `rpbp` | func | 1325 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `GlKJ` | func | 1639 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Psa2` | func | 1747 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xml8` | func | 2891 | `(i32) -> (i32)` |
| `EvI9` | func | 2737 | `(i32 i32) -> (i32)` |
| `OtTq` | func | 2514 | `(i32 i32) -> (i32)` |
| `kZmw` | func | 1934 | `(i32 i32 i32 i32) -> (i32)` |
| `Zlcv` | func | 2216 | `(i32 i32) -> (i32)` |
| `auTW` | func | 2963 | `(i32 i32) -> ()` |
| `Jkzg` | func | 2898 | `(i32) -> (i32)` |
| `asWW` | func | 3525 | `() -> (i32 i32)` |
| `q8CW` | func | 3712 | `() -> (i32)` |
| `dg1M` | func | 2876 | `(i32) -> (i32)` |
| `rr8C` | func | 3495 | `(i32 i32) -> (i32 i32)` |
| `tNSQ` | func | 3631 | `() -> ()` |
| `kaRv` | func | 2915 | `(i32) -> (i32)` |
| `NnMw` | func | 2892 | `(i32) -> (i32)` |
| `kdoV` | func | 2736 | `(i32 i32) -> (i32)` |
| `rh4m` | func | 3708 | `(f64) -> (f64)` |
| `Bl0B` | func | 2735 | `(i32 i32) -> (i32)` |
| `aAld` | func | 3561 | `(i32 i32 i32) -> ()` |
| `QnKD` | func | 3499 | `(i32 i32) -> (i32 i32)` |
| `GMXo` | global | 2 | `` |
| `ktqa` | func | 2705 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `W68f` | func | 1858 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `g4hX` | func | 3559 | `(i32 i32 i32) -> (i32)` |
| `xKSN` | func | 2935 | `(i32) -> (i32)` |
| `YOyM` | func | 2913 | `(i32) -> (i32)` |
| `Kopa` | func | 1108 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bMIP` | func | 1703 | `() -> (i32)` |
| `n09o` | func | 3524 | `() -> (i32 i32)` |
| `iFRz` | func | 713 | `(i32 i32 i32) -> (i32)` |
| `qlRz` | func | 2914 | `(i32 i32) -> ()` |
| `sXyb` | func | 3510 | `(i32) -> (i32 i32)` |
| `npV5` | func | 1755 | `(i32 i32 i32 i32) -> (i32)` |
| `MdEE` | func | 2132 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `iKFW` | func | 3233 | `(i32) -> (i32)` |
| `oC3l` | func | 2228 | `(i32) -> ()` |
| `t6ZF` | func | 2340 | `(i32 i32) -> ()` |
| `u98T` | func | 1014 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `fH4A` | func | 3685 | `(i32) -> ()` |
| `HE7u` | func | 1443 | `(i32 i32 i32 i32) -> (i32)` |
| `EgCc` | func | 1968 | `(i32) -> ()` |
| `ckYO` | func | 2550 | `(i32 i32) -> (i32)` |
| `ffJc` | func | 3494 | `(i32 i32) -> (i32 i32)` |
| `LQQ7` | func | 2896 | `(i32) -> (i32)` |
| `XgIy` | func | 3115 | `(i32 i32 i32) -> (i32)` |
| `AbLd` | func | 1515 | `(i32) -> (i32)` |
| `Xc4R` | func | 3484 | `(i32 i32 i32) -> (i32 i32)` |
| `PHcV` | func | 1892 | `(i32 f64 f64 f64) -> (i32)` |
| `w5KQ` | func | 3498 | `(i32 i32) -> (i32 i32)` |
| `itj5` | func | 896 | `(i32 i32 i32 i32) -> (i32)` |
| `NwNc` | func | 3097 | `(i32 i32) -> ()` |
| `vOca` | func | 2889 | `(i32) -> (f64)` |
| `TudM` | func | 2897 | `(i32) -> (i32)` |
| `QeLE` | func | 2279 | `(i32) -> (i32)` |
| `jw1k` | func | 2933 | `(i32) -> (i32)` |
| `D1wy` | func | 2171 | `(i32 i32 i32 i32) -> (i32)` |
| `RcSs` | func | 2012 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `NkVf` | func | 2787 | `(i32 i32 i32 i32) -> (i32)` |
| `J0n1` | func | 3684 | `(i32) -> (i32)` |
| `lTqN` | func | 1778 | `(i32 i32) -> (i32)` |
| `L4m0` | func | 2712 | `(i32 i32 i32 i32) -> ()` |
| `DTqm` | func | 3511 | `(i32) -> (i32 i32)` |
| `ct19` | func | 3112 | `(i32 i32) -> ()` |
| `LZ3s` | func | 2642 | `(i32 i32) -> ()` |
| `o4Bt` | func | 2925 | `(i32 i32) -> (i32)` |
| `ytbz` | func | 2576 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Yl6F` | func | 1830 | `(i32 i32 i32 i32) -> (i32)` |
| `s55f` | func | 1056 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `RaXx` | func | 1945 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SnZS` | func | 2142 | `() -> (i32)` |
| `SkKf` | func | 1661 | `(i32 i32) -> (i32)` |
| `qa3p` | func | 867 | `(i32 i32) -> (i32)` |
| `HV5g` | func | 1697 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `tpmM` | func | 3629 | `(i32) -> ()` |
| `QuuG` | func | 2223 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `cUDJ` | func | 1875 | `(i32 i32) -> (i32)` |
| `iPfL` | func | 2893 | `(i32) -> (i32)` |
| `H9Av` | func | 1442 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `zI6F` | func | 1326 | `(i32 i32) -> ()` |
| `Kq8B` | func | 2909 | `(i32) -> ()` |
| `HpYo` | func | 1524 | `(i32) -> (i32)` |
| `vDig` | func | 2384 | `(i32 f64 f64 f64) -> (i32)` |
| `HNOj` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `SHMF` | func | 2936 | `(i32 i32) -> ()` |
| `bx1P` | func | 2875 | `(i32 i32) -> ()` |
| `PNiB` | func | 3226 | `(i32) -> (i32)` |
| `NKMG` | func | 2298 | `(i32 i32 i32 i32) -> ()` |
| `Ohgj` | func | 1708 | `(i32) -> (i32)` |
| `Edvl` | func | 2926 | `(i32 i32) -> (i32)` |
| `NUDn` | func | 1728 | `(i32 i32 i32 i32) -> ()` |
| `Qkbd` | func | 2063 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ff3D` | func | 555 | `(i32 f64 i32) -> (i32)` |
| `w4nF` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `moog` | func | 2197 | `(i32 i32 f64 f64 f64) -> ()` |
| `Sy3X` | func | 3493 | `(i32 i32) -> (i32 i32)` |
| `xqoL` | func | 3496 | `(i32 i32) -> (i32 i32)` |
| `Dxyk` | func | 3451 | `(i32 i32) -> (i32)` |
| `D5Ip` | func | 1761 | `(i32 i32) -> (i32)` |
| `l05W` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `gwUe` | func | 1582 | `(i32 i32 i32) -> (i32)` |
| `zHC0` | func | 1078 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `PBRt` | func | 2406 | `(i32 i32) -> ()` |
| `qhRK` | func | 827 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ixNo` | func | 2643 | `(i32 f64) -> (i32)` |
| `ceUh` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `hFdw` | func | 1565 | `(i32) -> ()` |
| `jO5y` | func | 2502 | `(i32 f64) -> (i32)` |
| `kQlr` | func | 3509 | `(i32) -> (i32 i32)` |
| `nlLO` | func | 3021 | `() -> (i32)` |
| `KHpl` | func | 3298 | `(i32) -> (i32)` |
| `rJH8` | func | 3508 | `(i32) -> (i32 i32)` |
| `nPFO` | func | 1632 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hpuO` | func | 2053 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ebMP` | func | 3250 | `(i32) -> (i32)` |
| `b635` | func | 2894 | `(i32) -> (i32)` |
| `e9fw` | func | 3723 | `(i32) -> ()` |
| `Iq8C` | func | 3679 | `() -> (f64)` |
| `rWyl` | func | 3497 | `(i32 i32) -> (i32 i32)` |
| `xih5` | func | 2840 | `(i32) -> (i32)` |
| `tHH3` | func | 2150 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `VlXn` | func | 2795 | `(i32) -> (f64)` |
| `yRqQ` | func | 2734 | `(i32 i32) -> (i32)` |
| `eXh7` | func | 1031 | `(i32 i32) -> (i32)` |
| `NRXu` | func | 3523 | `() -> (i32 i32)` |
| `v2zc` | func | 3587 | `() -> (i32)` |
| `WucU` | func | 2890 | `(i32) -> (i32)` |
| `wzje` | func | 856 | `(i32) -> (i32)` |
| `Yu3G` | func | 2982 | `(i32) -> ()` |
| `B8WQ` | func | 1656 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `LP3I` | func | 3261 | `(i32) -> (i32)` |
| `ksqL` | func | 2910 | `(i32 i32 i32) -> (i32)` |
| `s7er` | func | 1633 | `(i32 f64 f64) -> (i32)` |
| `BPb4` | func | 2078 | `(i32 i32) -> (i32)` |
| `dOsp` | func | 1797 | `(i32 f64) -> (f64)` |
| `HCCT` | func | 1888 | `(i32 i32) -> ()` |
| `M3Kr` | func | 2297 | `(i32) -> (i32)` |
| `Eib2` | func | 2912 | `(i32) -> (i32)` |
| `L8NB` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `eENL` | func | 3271 | `(i32) -> ()` |
| `AF7x` | func | 770 | `(i32 i32) -> (i32)` |
| `BlOi` | func | 2203 | `(i32 i32) -> ()` |
| `jya5` | func | 2819 | `(i32) -> (i32)` |
| `cSA1` | func | 2675 | `(i32 i32) -> ()` |
| `D8CN` | func | 3506 | `(i32) -> (i32 i32)` |
| `hNSk` | func | 2429 | `(i32 i32) -> (i32)` |
| `tDr1` | func | 816 | `(i32 i32) -> (i32)` |
| `L0j8` | func | 916 | `(i32 i32 i32) -> (i32)` |
| `PTxS` | func | 1476 | `(i32 i32 i32) -> ()` |
| `hzF5` | func | 1538 | `(i32 i32) -> (i32)` |
| `pjI2` | func | 3713 | `() -> (i32)` |
| `ZKap` | func | 3000 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 895 · max 895
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2557016, `i32` = i32.const 2557988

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
