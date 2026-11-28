# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `75ii39.2d2d305d` · analyzed 2026-11-29T03:52:41+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.65b6a5e031ac8248a6f3.wasm
> 5,238,928 bytes (5.0 MB) · sha256 `6f2ba89d3255e526…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `2a88867bb06292d6.12491` → `ceb84a9849eed27f.12491` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/170 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,025 / 394 |
| Exports / imports | 170 / 395 |
| Code bytes (function bodies) | 4,142,840 (4.0 MB) |
| Total local variables | 31,921 |
| Instructions (scanable bodies) | 1,938,528 |
| Data segments / bytes | 3,552 / 1,049,293 |
| Element segments / entries | 1 / 844 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `ceb84a9849eed27f.12491` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,542 | 180 |
| 2 | import | 4,746 | 395 |
| 3 | function | 3,079 | 3025 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,361 | 170 |
| 9 | element | 1,695 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,148,372 | 3025 |
| 11 | data | 1,078,029 | 3552 |
| 0 | custom:name | 30 | — |

## Types

180 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

395 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ruZH.cL5P` | memory | `[128..14648]` |
| 0 | `ruZH.vqNU` | func | `(i32) -> (i32)` |
| 1 | `ruZH.PzBJ` | func | `(i32) -> (f64)` |
| 2 | `ruZH.lJei` | func | `() -> (i32)` |
| 3 | `ruZH.h0mF` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `ruZH.SA4M` | func | `(i32) -> ()` |
| 5 | `ruZH.f17I` | func | `(i32 i32) -> (i32)` |
| 6 | `ruZH.Rd4I` | func | `(i32) -> (i32)` |
| 7 | `ruZH.fw4G` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `ruZH.cgGO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `ruZH.oGFL` | func | `(i32) -> (i32)` |
| 10 | `ruZH.qifb` | func | `(i32 i32) -> ()` |
| 11 | `ruZH.rgC2` | func | `(i32 i32) -> ()` |
| 12 | `ruZH.AuFb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `ruZH.amac` | func | `(i32 i32) -> (i32)` |
| 14 | `ruZH.UNER` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `ruZH.XjlL` | func | `(i32) -> (i32)` |
| 16 | `ruZH.pCPL` | func | `(i32 i32) -> (i32)` |
| 17 | `ruZH.JqDK` | func | `(i32 i32) -> (i32)` |
| 18 | `ruZH.p6cS` | func | `(i32 i32) -> ()` |
| 19 | `ruZH.gzoE` | func | `(i32) -> (i32)` |
| 20 | `ruZH.AXS4` | func | `(i32) -> (i32)` |
| 21 | `ruZH.bFin` | func | `(i32 i32 i32) -> ()` |
| 22 | `ruZH.X5ie` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `ruZH.Gy7h` | func | `(i32) -> (i32)` |
| 24 | `ruZH.UQiy` | func | `(i32) -> (i32)` |
| 25 | `ruZH.fZYi` | func | `(i32 i32) -> ()` |
| 26 | `ruZH.G16h` | func | `(i32 i32) -> (i32)` |
| 27 | `ruZH.D9xs` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `ruZH.s9GE` | func | `(i32) -> (i32)` |
| 29 | `ruZH.EuLZ` | func | `(i32) -> (i32)` |
| 30 | `ruZH.NSVh` | func | `(i32) -> (i32)` |
| 31 | `ruZH.Wuxz` | func | `(i32) -> (i32)` |
| 32 | `ruZH.A62A` | func | `(i32) -> (i32)` |
| 33 | `ruZH.iYuO` | func | `(i32 i32 i32) -> ()` |
| 34 | `ruZH.LEFG` | func | `(i32 i32) -> (i32)` |
| 35 | `ruZH.mk93` | func | `(i32) -> (i32)` |
| 36 | `ruZH.RORG` | func | `(i32) -> ()` |
| 37 | `ruZH.ENFB` | func | `(i32) -> (i32)` |
| 38 | `ruZH.bycd` | func | `(i32) -> (i32)` |
| 39 | `ruZH.JvtC` | func | `(i32) -> ()` |
| 40 | `ruZH.DgIH` | func | `(i32 i32) -> (i32)` |
| 41 | `ruZH.wDVv` | func | `(i32) -> ()` |
| 42 | `ruZH.CE0A` | func | `(i32 i32) -> ()` |
| 43 | `ruZH.wobS` | func | `(i32 i32 i32) -> (i32)` |
| 44 | `ruZH.AGzG` | func | `(i32) -> ()` |
| 45 | `ruZH.yeWS` | func | `(i32) -> ()` |
| 46 | `ruZH.AuXM` | func | `() -> (i32)` |
| 47 | `ruZH.clRt` | func | `(i32 i32) -> (i32)` |
| 48 | `ruZH.Dlpq` | func | `(i32 i32) -> (i32)` |
| 49 | `ruZH.fu4m` | func | `(i32) -> (i32)` |
| 50 | `ruZH.yhnO` | func | `(i32) -> (i32)` |
| 51 | `ruZH.G9KV` | func | `(i32) -> (i32)` |
| 52 | `ruZH.hEJv` | func | `(i32 i32) -> ()` |
| 53 | `ruZH.zJDg` | func | `(i32) -> (i32)` |
| 54 | `ruZH.SLYh` | func | `(i32) -> ()` |
| 55 | `ruZH.Bmbn` | func | `(i32 i32) -> (i32)` |
| 56 | `ruZH.HvbO` | func | `(i32 i32 i32) -> (i32)` |
| 57 | `ruZH.VI3J` | func | `(i32) -> (i32)` |
| 58 | `ruZH.G8ek` | func | `(i32 i32 i32) -> ()` |
| 59 | `ruZH.rXIL` | func | `(i32 i32) -> ()` |
| 60 | `ruZH.D2CZ` | func | `(i32) -> (i32)` |
| 61 | `ruZH.sznN` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 62 | `ruZH.vt69` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 63 | `ruZH.mBmI` | func | `(i32) -> ()` |
| 64 | `ruZH.utLf` | func | `(i32 i32 i32) -> ()` |
| 65 | `ruZH.H1SN` | func | `(i32 i32) -> ()` |
| 66 | `ruZH.Kebo` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 67 | `ruZH.VRxE` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 68 | `ruZH.Nzae` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 69 | `ruZH.jWvr` | func | `(i32 i32 f64) -> ()` |
| 70 | `ruZH.xTOn` | func | `(i32) -> (i32)` |
| 71 | `ruZH.lX5w` | func | `(i32 i32) -> ()` |
| 72 | `ruZH.fHhZ` | func | `(i32 i32 i32) -> ()` |
| 73 | `ruZH.nKby` | func | `(i32 i32 i32 i32) -> ()` |
| 74 | `ruZH.HyjG` | func | `(i32) -> ()` |
| 75 | `ruZH.iMI3` | func | `(i32 i32 i32) -> ()` |
| 76 | `ruZH.jJta` | func | `(i32 i32) -> ()` |
| 77 | `ruZH.LbSK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 78 | `ruZH.DqJa` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 79 | `ruZH.ssh4` | func | `(i32 i32 i32) -> ()` |
| 80 | `ruZH.P1ss` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 81 | `ruZH.Om2h` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 82 | `ruZH.vOWv` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 83 | `ruZH.kJSx` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `ruZH.lIjf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `ruZH.RORL` | func | `(i32 i32 i32) -> ()` |
| 86 | `ruZH.bdUk` | func | `(i32 i32) -> (i32)` |
| 87 | `ruZH.Zy2Y` | func | `(i32) -> (i32)` |
| 88 | `ruZH.WLsF` | func | `(i32) -> (i32)` |
| 89 | `ruZH.aHmb` | func | `(i32) -> (i32)` |
| 90 | `ruZH.Dlm5` | func | `(i32 i32) -> (i32)` |
| 91 | `ruZH.XC3U` | func | `(i32) -> ()` |
| 92 | `ruZH.EpQD` | func | `(i32) -> (i32)` |
| 93 | `ruZH.HlBk` | func | `(i32 i32) -> (i32)` |
| 94 | `ruZH.sJ5L` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `ruZH.sYvR` | func | `(i32 i32 i32) -> ()` |
| 96 | `ruZH.aLXJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `ruZH.YxWi` | func | `() -> (f64)` |
| 98 | `ruZH.lIQj` | func | `() -> (f64)` |
| 99 | `ruZH.vBIZ` | func | `(i32 i32) -> ()` |
| 100 | `ruZH.cuyk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `ruZH.AJMz` | func | `(i32) -> (i32)` |
| 102 | `ruZH.jJSF` | func | `(i32) -> (i32)` |
| 103 | `ruZH.wnk5` | func | `(i32) -> (i32)` |
| 104 | `ruZH.o1SM` | func | `() -> (i32)` |
| 105 | `ruZH.v0o0` | func | `() -> (i32)` |
| 106 | `ruZH.fsU9` | func | `() -> (i32)` |
| 107 | `ruZH.BLaz` | func | `() -> (i32)` |
| 108 | `ruZH.dWin` | func | `(i32 i32) -> (i32)` |
| 109 | `ruZH.lH9X` | func | `(i32) -> ()` |
| 110 | `ruZH.ZSyd` | func | `(i32 i32) -> (i32)` |
| 111 | `ruZH.r9W2` | func | `(i32) -> (i32)` |
| 112 | `ruZH.bA4B` | func | `() -> (f64)` |
| 113 | `ruZH.O0zn` | func | `(i32) -> (i32)` |
| 114 | `ruZH.kUJ5` | func | `(i32 i32) -> ()` |
| 115 | `ruZH.E85N` | func | `(i32 i32) -> ()` |
| 116 | `ruZH.F5Z3` | func | `(i32 i32) -> ()` |
| 117 | `ruZH.Lo0P` | func | `(i32 f32) -> ()` |
| 118 | `ruZH.W5eG` | func | `(i32 f32) -> ()` |
| 119 | `ruZH.s2at` | func | `(i32 i32) -> ()` |
| 120 | `ruZH.Niqj` | func | `(i32 i32) -> ()` |
| 121 | `ruZH.X3GH` | func | `(i32 i32) -> ()` |
| 122 | `ruZH.FI85` | func | `(i32 i32) -> ()` |
| 123 | `ruZH.XzrD` | func | `(i32 i32 i32) -> ()` |
| 124 | `ruZH.Qj4P` | func | `(i32 i32) -> (i32)` |
| 125 | `ruZH.tkZy` | func | `(i32 i32) -> ()` |
| 126 | `ruZH.Keiq` | func | `(i32 i32) -> ()` |
| 127 | `ruZH.VCPr` | func | `(i32 i32) -> ()` |
| 128 | `ruZH.NjrO` | func | `(i32 i32) -> ()` |
| 129 | `ruZH.ewpk` | func | `(i32 f64) -> ()` |
| 130 | `ruZH.oVDB` | func | `(i32 f64) -> ()` |
| 131 | `ruZH.mN7v` | func | `(i32 i32) -> ()` |
| 132 | `ruZH.CneE` | func | `(i32 i32 i32) -> ()` |
| 133 | `ruZH.x1sD` | func | `(i32 i32) -> ()` |
| 134 | `ruZH.iOG0` | func | `(i32 i32) -> (i32)` |
| 135 | `ruZH.GdwC` | func | `(i32 i32 i32) -> ()` |
| 136 | `ruZH.W5Nt` | func | `(i32 i32 i32) -> ()` |
| 137 | `ruZH.f5Ip` | func | `(i32 i32) -> (i32)` |
| 138 | `ruZH.hVjG` | func | `(i32 i32) -> (i32)` |
| 139 | `ruZH.RXbN` | func | `(i32 i32 i32) -> ()` |
| 140 | `ruZH.omhB` | func | `(i32 i32 i32) -> ()` |
| 141 | `ruZH.po1j` | func | `(i32 i32) -> (i32)` |
| 142 | `ruZH.wjT6` | func | `(i32 i32) -> ()` |
| 143 | `ruZH.iyU9` | func | `(i32 i32) -> ()` |
| 144 | `ruZH.GZ6i` | func | `(i32 i32) -> ()` |
| 145 | `ruZH.Bzfg` | func | `(i32 i32) -> ()` |
| 146 | `ruZH.j1rv` | func | `(i32 i32) -> ()` |
| 147 | `ruZH.ZIqr` | func | `(i32 i32) -> ()` |
| 148 | `ruZH.Fg8U` | func | `(i32 i32) -> ()` |
| 149 | `ruZH.mf4y` | func | `(i32 f64) -> ()` |
| 150 | `ruZH.a5Hc` | func | `(i32 i32) -> ()` |
| 151 | `ruZH.OG5x` | func | `(i32 i32) -> ()` |
| 152 | `ruZH.tOcp` | func | `(i32 i32) -> ()` |
| 153 | `ruZH.r3oF` | func | `(i32 i32) -> ()` |
| 154 | `ruZH.kgj0` | func | `(i32 i32) -> ()` |
| 155 | `ruZH.tPso` | func | `(i32 i32) -> ()` |
| 156 | `ruZH.wnNF` | func | `(i32 i32) -> ()` |
| 157 | `ruZH.UgHA` | func | `(i32 i32) -> ()` |
| 158 | `ruZH.FTUP` | func | `(i32 i32) -> ()` |
| 159 | `ruZH.Slgy` | func | `(i32 i32 i32) -> ()` |
| 160 | `ruZH.hSPS` | func | `(i32 i32 i32) -> ()` |
| 161 | `ruZH.NPDg` | func | `(i32 i32) -> (i32)` |
| 162 | `ruZH.IrfC` | func | `(i32 i32) -> (i32)` |
| 163 | `ruZH.Y1Wd` | func | `(i32 i32) -> ()` |
| 164 | `ruZH.fgiG` | func | `(i32 i32) -> ()` |
| 165 | `ruZH.tiTk` | func | `(i32 f64) -> ()` |
| 166 | `ruZH.TgFl` | func | `(i32 i32) -> ()` |
| 167 | `ruZH.ibOT` | func | `(i32 i32) -> ()` |
| 168 | `ruZH.WNIB` | func | `(i32 i32) -> ()` |
| 169 | `ruZH.xpEK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 170 | `ruZH.D1qi` | func | `(i32 f64) -> ()` |
| 171 | `ruZH.C4Yy` | func | `(i32 f64) -> ()` |
| 172 | `ruZH.YO0d` | func | `(i32 f64) -> ()` |
| 173 | `ruZH.syiS` | func | `(i32 f64) -> ()` |
| 174 | `ruZH.wrEV` | func | `(i32 i32) -> ()` |
| 175 | `ruZH.S2hL` | func | `(i32 i32) -> ()` |
| 176 | `ruZH.jG6S` | func | `(i32 i32) -> ()` |
| 177 | `ruZH.TbhW` | func | `(i32 i32) -> ()` |
| 178 | `ruZH.TNC7` | func | `(i32 i32) -> ()` |
| 179 | `ruZH.kht4` | func | `(i32 i32 i32) -> ()` |
| 180 | `ruZH.LqaQ` | func | `(i32 i32) -> ()` |
| 181 | `ruZH.RNEe` | func | `(i32 f32) -> ()` |
| 182 | `ruZH.skYM` | func | `(i32 i32) -> ()` |
| 183 | `ruZH.J8aD` | func | `(i32 i32) -> ()` |
| 184 | `ruZH.AUGD` | func | `(i32 i32) -> ()` |
| 185 | `ruZH.v57a` | func | `(i32 i32) -> ()` |
| 186 | `ruZH.YO0b` | func | `(i32 i32) -> ()` |
| 187 | `ruZH.hH8Z` | func | `(i32 i32) -> ()` |
| 188 | `ruZH.d8pC` | func | `(i32 i32) -> ()` |
| 189 | `ruZH.eAug` | func | `(i32 i32) -> ()` |
| 190 | `ruZH.hzIu` | func | `(i32 i32) -> ()` |
| 191 | `ruZH.RwvK` | func | `(i32 i32) -> ()` |
| 192 | `ruZH.iJdK` | func | `(i32 i32) -> ()` |
| 193 | `ruZH.TiH6` | func | `(i32 i32) -> ()` |
| 194 | `ruZH.V08D` | func | `(i32 i32) -> (i32)` |
| 195 | `ruZH.XmCv` | func | `(i32 i32 i32 i32) -> ()` |
| 196 | `ruZH.CLUX` | func | `(i32 i32) -> ()` |
| 197 | `ruZH.XeUX` | func | `(i32 i32 i32) -> ()` |
| 198 | `ruZH.FlSD` | func | `(i32 i32) -> (i32)` |
| 199 | `ruZH.jzuP` | func | `(i32) -> (i32)` |
| 200 | `ruZH.wYUh` | func | `(i32 i32) -> ()` |
| 201 | `ruZH.TUJm` | func | `(i32 i32) -> ()` |
| 202 | `ruZH.tTgM` | func | `(i32 i32) -> ()` |
| 203 | `ruZH.Lvv8` | func | `(i32 i32) -> ()` |
| 204 | `ruZH.m6wJ` | func | `(i32 i32) -> ()` |
| 205 | `ruZH.zpCg` | func | `(i32 i32) -> ()` |
| 206 | `ruZH.m13e` | func | `(i32 i32) -> ()` |
| 207 | `ruZH.HrdD` | func | `(i32 i32) -> ()` |
| 208 | `ruZH.bDiG` | func | `(i32) -> (i32)` |
| 209 | `ruZH.ZiI8` | func | `(i32 i32 i32) -> ()` |
| 210 | `ruZH.FgWG` | func | `(i32 i32) -> ()` |
| 211 | `ruZH.PFUA` | func | `(i32 i32 i32 i32) -> ()` |
| 212 | `ruZH.HAsL` | func | `(i32 i32) -> ()` |
| 213 | `ruZH.VbQb` | func | `(i32) -> ()` |
| 214 | `ruZH.Bu1O` | func | `(i32 i32) -> ()` |
| 215 | `ruZH.RLCq` | func | `(i32) -> (i32)` |
| 216 | `ruZH.k7Va` | func | `(i32 i32 i32) -> ()` |
| 217 | `ruZH.aKdN` | func | `(i32 i32) -> ()` |
| 218 | `ruZH.dBJo` | func | `(i32 i32) -> ()` |
| 219 | `ruZH.bM2u` | func | `(i32 i32) -> ()` |
| 220 | `ruZH.u6Bg` | func | `(i32 i32) -> ()` |
| 221 | `ruZH.heLL` | func | `(i32 i32) -> (i32)` |
| 222 | `ruZH.txD6` | func | `(i32 i32) -> ()` |
| 223 | `ruZH.yvU0` | func | `(i32 i32) -> ()` |
| 224 | `ruZH.WGcM` | func | `(i32 i32) -> ()` |
| 225 | `ruZH.oE9J` | func | `(i32 i32) -> ()` |
| 226 | `ruZH.zNcT` | func | `(i32 i32) -> ()` |
| 227 | `ruZH.u7Sl` | func | `(i32 i32) -> ()` |
| 228 | `ruZH.xWF0` | func | `(i32 i32) -> ()` |
| 229 | `ruZH.eVe9` | func | `(i32 i32 f64 f64) -> (i32)` |
| 230 | `ruZH.uuqb` | func | `(i32) -> (i32)` |
| 231 | `ruZH.kzUV` | func | `(i32) -> ()` |
| 232 | `ruZH.NDa8` | func | `(i32 f64) -> ()` |
| 233 | `ruZH.l20i` | func | `(i32 i32) -> ()` |
| 234 | `ruZH.z9Hd` | func | `(i32 i32) -> ()` |
| 235 | `ruZH.wDm1` | func | `(i32 i32 i32) -> ()` |
| 236 | `ruZH.WKFt` | func | `(i32 i32) -> (i32)` |
| 237 | `ruZH.f9rs` | func | `(i32 i32) -> ()` |
| 238 | `ruZH.S3Fw` | func | `(i32 i32) -> ()` |
| 239 | `ruZH.Wzu6` | func | `(i32 i32) -> ()` |
| 240 | `ruZH.RuRS` | func | `(i32 i32 i32) -> ()` |
| 241 | `ruZH.T9B7` | func | `(i32 i32) -> ()` |
| 242 | `ruZH.QhIw` | func | `(i32 i32) -> ()` |
| 243 | `ruZH.RkOs` | func | `(i32 i32) -> ()` |
| 244 | `ruZH.cffR` | func | `(i32 i32 i32) -> ()` |
| 245 | `ruZH.A39v` | func | `(i32 i32) -> ()` |
| 246 | `ruZH.pUYl` | func | `(i32 i32) -> ()` |
| 247 | `ruZH.bAcA` | func | `(i32 i32 i32) -> ()` |
| 248 | `ruZH.n9jo` | func | `(i32 i32) -> (i32)` |
| 249 | `ruZH.sT6v` | func | `(i32 i32) -> ()` |
| 250 | `ruZH.tMmq` | func | `(i32 i32 i32) -> ()` |
| 251 | `ruZH.pav3` | func | `(i32 i32) -> ()` |
| 252 | `ruZH.GRyv` | func | `(i32 f64) -> ()` |
| 253 | `ruZH.mVgM` | func | `(i32 i32) -> ()` |
| 254 | `ruZH.Hb9k` | func | `(i32 f64) -> ()` |
| 255 | `ruZH.UOoR` | func | `(i32 i32 i32) -> ()` |
| 256 | `ruZH.ofGv` | func | `(i32 i32) -> ()` |
| 257 | `ruZH.p2xe` | func | `(i32 i32 i32) -> ()` |
| 258 | `ruZH.SqwY` | func | `(i32 i32) -> ()` |
| 259 | `ruZH.e9Pq` | func | `(i32 i32) -> ()` |
| 260 | `ruZH.Fk8E` | func | `(i32 i32) -> ()` |
| 261 | `ruZH.adsc` | func | `(i32 i32 i32) -> ()` |
| 262 | `ruZH.X1Zy` | func | `(i32 i32) -> ()` |
| 263 | `ruZH.HLBx` | func | `(i32 i32) -> ()` |
| 264 | `ruZH.qDqr` | func | `(i32 i32) -> ()` |
| 265 | `ruZH.Qb1q` | func | `(i32 i32) -> ()` |
| 266 | `ruZH.vblW` | func | `(i32 f32) -> ()` |
| 267 | `ruZH.fScV` | func | `(i32 f32) -> ()` |
| 268 | `ruZH.Nx1S` | func | `(i32 i32) -> ()` |
| 269 | `ruZH.W3Ps` | func | `(i32 i32) -> ()` |
| 270 | `ruZH.RUK9` | func | `(i32 i32) -> ()` |
| 271 | `ruZH.RhZO` | func | `(i32 i32) -> ()` |
| 272 | `ruZH.Psls` | func | `(i32 i32) -> ()` |
| 273 | `ruZH.IAn8` | func | `(i32 i32) -> ()` |
| 274 | `ruZH.IKzs` | func | `(i32 i32) -> ()` |
| 275 | `ruZH.nbLb` | func | `(i32 i32) -> ()` |
| 276 | `ruZH.APfQ` | func | `(i32 i32) -> ()` |
| 277 | `ruZH.mZPe` | func | `(i32 i32) -> ()` |
| 278 | `ruZH.A4l6` | func | `(i32 i32) -> ()` |
| 279 | `ruZH.SFHZ` | func | `(i32 i32) -> ()` |
| 280 | `ruZH.fOJI` | func | `(i32 i32) -> ()` |
| 281 | `ruZH.zRyA` | func | `(i32 i32) -> ()` |
| 282 | `ruZH.v1Wj` | func | `(i32 i32) -> ()` |
| 283 | `ruZH.SyLy` | func | `(i32 i32) -> ()` |
| 284 | `ruZH.U6z0` | func | `(i32 i32) -> ()` |
| 285 | `ruZH.tPyu` | func | `(i32 i32) -> ()` |
| 286 | `ruZH.nqA3` | func | `(i32 i32 i32) -> ()` |
| 287 | `ruZH.xBip` | func | `(i32 i32 i32) -> ()` |
| 288 | `ruZH.Q8mV` | func | `(i32 i32) -> ()` |
| 289 | `ruZH.VXa5` | func | `(i32 i32) -> ()` |
| 290 | `ruZH.giPz` | func | `(i32 i32) -> ()` |
| 291 | `ruZH.Jv1q` | func | `(i32 i32) -> ()` |
| 292 | `ruZH.jKKY` | func | `(i32 i32) -> ()` |
| 293 | `ruZH.NLrz` | func | `(i32 i32) -> ()` |
| 294 | `ruZH.wMFI` | func | `(i32 i32) -> ()` |
| 295 | `ruZH.EznL` | func | `(i32 i32) -> ()` |
| 296 | `ruZH.RIze` | func | `(i32 i32) -> ()` |
| 297 | `ruZH.eOX0` | func | `(i32 i32) -> ()` |
| 298 | `ruZH.ku0e` | func | `(i32 i32) -> ()` |
| 299 | `ruZH.S63K` | func | `(i32 i32) -> (i32)` |
| 300 | `ruZH.DKLH` | func | `(i32 i32) -> ()` |
| 301 | `ruZH.nhvz` | func | `(i32 i32 i32) -> ()` |
| 302 | `ruZH.Q84W` | func | `(i32 i32) -> ()` |
| 303 | `ruZH.tseV` | func | `(i32 i32) -> ()` |
| 304 | `ruZH.cHXu` | func | `(i32 i32) -> ()` |
| 305 | `ruZH.MRVX` | func | `(i32 i32 i32) -> ()` |
| 306 | `ruZH.zbcI` | func | `(i32 i32) -> (i32)` |
| 307 | `ruZH.qeaJ` | func | `(i32 i32 i32) -> ()` |
| 308 | `ruZH.Sv8O` | func | `(i32 i32 i32) -> ()` |
| 309 | `ruZH.TXBX` | func | `(i32 i32) -> ()` |
| 310 | `ruZH.tdqG` | func | `(i32 i32) -> ()` |
| 311 | `ruZH.LCYm` | func | `(i32 i32) -> ()` |
| 312 | `ruZH.sJ87` | func | `(i32 i32) -> ()` |
| 313 | `ruZH.H80M` | func | `(i32 i32) -> (i32)` |
| 314 | `ruZH.UWsP` | func | `(i32) -> (i32)` |
| 315 | `ruZH.Jibu` | func | `(i32) -> (i32)` |
| 316 | `ruZH.pBNp` | func | `(i32) -> (i32)` |
| 317 | `ruZH.rnF7` | func | `(i32) -> (i32)` |
| 318 | `ruZH.TWb5` | func | `(i32) -> (i32)` |
| 319 | `ruZH.UBMv` | func | `(i32) -> (i32)` |
| 320 | `ruZH.Htjq` | func | `(i32) -> (i32)` |
| 321 | `ruZH.mtmu` | func | `(i32) -> (i32)` |
| 322 | `ruZH.crQS` | func | `(i32) -> (i32)` |
| 323 | `ruZH.IOuW` | func | `(i32) -> (i32)` |
| 324 | `ruZH.xr48` | func | `(i32) -> (i32)` |
| 325 | `ruZH.GKkT` | func | `(i32) -> (i32)` |
| 326 | `ruZH.gaXz` | func | `(i32) -> (i32)` |
| 327 | `ruZH.yLNj` | func | `(i32) -> (i32)` |
| 328 | `ruZH.hEzi` | func | `(i32) -> (f64)` |
| 329 | `ruZH.MVUK` | func | `(i32) -> (f64)` |
| 330 | `ruZH.KNy6` | func | `(i32) -> (i32)` |
| 331 | `ruZH.GFR0` | func | `(i32) -> (f64)` |
| 332 | `ruZH.o7Ut` | func | `(i32) -> (i32)` |
| 333 | `ruZH.PTwe` | func | `(i32) -> (i32)` |
| 334 | `ruZH.Pktu` | func | `(i32) -> (i32)` |
| 335 | `ruZH.RZOg` | func | `(i32) -> (i32)` |
| 336 | `ruZH.szp8` | func | `(i32) -> (i32)` |
| 337 | `ruZH.jUNS` | func | `(i32) -> (i32)` |
| 338 | `ruZH.Juu9` | func | `(i32) -> (i32)` |
| 339 | `ruZH.b9FL` | func | `(i32) -> (i32)` |
| 340 | `ruZH.uFBn` | func | `(i32) -> (i32)` |
| 341 | `ruZH.RkCE` | func | `(i32) -> (i32)` |
| 342 | `ruZH.RPEP` | func | `(i32) -> (i32)` |
| 343 | `ruZH.OviO` | func | `(i32) -> (i32)` |
| 344 | `ruZH.WSQ6` | func | `(i32) -> (i32)` |
| 345 | `ruZH.d5rE` | func | `(i32 i32 i32) -> (i32)` |
| 346 | `ruZH.rlcf` | func | `() -> (i32)` |
| 347 | `ruZH.ZVxV` | func | `(i32 i32) -> ()` |
| 348 | `ruZH.YkIY` | func | `(i32 i32 i32) -> ()` |
| 349 | `ruZH.e25G` | func | `(i32 i32 i32) -> ()` |
| 350 | `ruZH.gHbM` | func | `(i32 i32) -> (i32)` |
| 351 | `ruZH.fB6Z` | func | `(i32) -> (i32)` |
| 352 | `ruZH.lHAB` | func | `(i32 i32 i32) -> (i32)` |
| 353 | `ruZH.zxM3` | func | `(i32) -> ()` |
| 354 | `ruZH.GTl5` | func | `(i32) -> (i32)` |
| 355 | `ruZH.q1SE` | func | `(i32 i32) -> ()` |
| 356 | `ruZH.IZ8J` | func | `(i32) -> (i32)` |
| 357 | `ruZH.JPTL` | func | `(i32) -> (i32)` |
| 358 | `ruZH.YpmJ` | func | `(i32) -> (i32)` |
| 359 | `ruZH.v1qM` | func | `(i32) -> (i32)` |
| 360 | `ruZH.ULKN` | func | `(i32) -> (i32)` |
| 361 | `ruZH.Z1pe` | func | `(i32 i32) -> ()` |
| 362 | `ruZH.lCec` | func | `(i32 i32) -> ()` |
| 363 | `ruZH.dQ5h` | func | `(i32 i32) -> ()` |
| 364 | `ruZH.qMjx` | func | `(i32 i32) -> ()` |
| 365 | `ruZH.PvON` | func | `(i32 i32) -> ()` |
| 366 | `ruZH.bmzR` | func | `(i32 i32) -> ()` |
| 367 | `ruZH.HtLP` | func | `(i32 i32) -> ()` |
| 368 | `ruZH.nseH` | func | `(i32 i32 i32) -> ()` |
| 369 | `ruZH.ejOP` | func | `(i32 i32) -> ()` |
| 370 | `ruZH.Sljn` | func | `(i32 i32) -> (i32)` |
| 371 | `ruZH.y337` | func | `(i32) -> (i32)` |
| 372 | `ruZH.GTm6` | func | `(i32) -> (i32)` |
| 373 | `ruZH.PBHO` | func | `(i32 i32) -> ()` |
| 374 | `ruZH.rMoU` | func | `(i32) -> (i32)` |
| 375 | `ruZH.PwSF` | func | `(i32 f64 f64) -> (i32)` |
| 376 | `ruZH.g97s` | func | `(i32 i32 i32) -> (i32)` |
| 377 | `ruZH.J2PM` | func | `(i32 i32) -> ()` |
| 378 | `ruZH.OMam` | func | `(i32) -> (i32)` |
| 379 | `ruZH.EUXO` | func | `(i32) -> (i32)` |
| 380 | `ruZH.y2W1` | func | `(i32) -> (i32)` |
| 381 | `ruZH.MJ7Q` | func | `(i32) -> (i32)` |
| 382 | `ruZH.AsVV` | func | `(i32) -> (i32)` |
| 383 | `ruZH.frjE` | func | `(i32) -> (i32)` |
| 384 | `ruZH.Gagb` | func | `(i32 i32) -> ()` |
| 385 | `ruZH.zBW6` | func | `(i32 i32) -> (i32)` |
| 386 | `ruZH.OUzE` | func | `(i32 i32) -> (i32)` |
| 387 | `ruZH.LkuM` | func | `(i32 i32) -> (i32)` |
| 388 | `ruZH.e8v1` | func | `(i32 i32) -> (i32)` |
| 389 | `ruZH.pjmv` | func | `(i32 i32) -> (i32)` |
| 390 | `ruZH.s2lt` | func | `(i32 i32) -> (i32)` |
| 391 | `ruZH.T0hH` | func | `(f64) -> (i32)` |
| 392 | `ruZH.irl0` | func | `(i32 i32) -> (i32)` |
| 393 | `ruZH.hf10` | func | `(i32 i32) -> (i32)` |

## Exports

170 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `KOp2` | func | 3416 | `(i32) -> ()` |
| `FlYt` | func | 1945 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Ysb8` | func | 1614 | `(i32 i32 i32 i32) -> (i32)` |
| `Fxqp` | func | 1608 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RTg7` | func | 2099 | `(i32 i32 i32 i32) -> ()` |
| `FCG6` | func | 845 | `(i32) -> (i32)` |
| `FndP` | func | 2720 | `() -> (i32)` |
| `q2iN` | func | 2662 | `(i32 i32) -> (i32)` |
| `QDKh` | func | 2404 | `(i32 i32) -> ()` |
| `rsYf` | func | 2661 | `(i32 i32) -> (i32)` |
| `AnRq` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `YayC` | func | 2638 | `(i32) -> (i32)` |
| `n84s` | func | 779 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DkmY` | func | 785 | `(i32 i32) -> (i32)` |
| `S9PX` | func | 2615 | `(i32) -> (i32)` |
| `axuX` | func | 3216 | `(i32) -> (i32 i32)` |
| `Nod4` | func | 1329 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `gpZA` | func | 2653 | `(i32 i32) -> ()` |
| `lMg5` | func | 2079 | `(i32) -> (i32)` |
| `FjBm` | func | 3228 | `() -> (i32 i32)` |
| `FyW5` | func | 2405 | `(i32 f64) -> (i32)` |
| `zhD0` | func | 3405 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `DFF9` | func | 3263 | `(i32 i32 i32) -> (i32)` |
| `pzNR` | func | 3200 | `(i32 i32) -> (i32 i32)` |
| `Goep` | func | 988 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `T7Aq` | func | 1874 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iKgK` | func | 2133 | `(i32 i32) -> ()` |
| `JlKU` | func | 1288 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Fy8w` | func | 2001 | `(i32 i32 f64 f64 f64) -> ()` |
| `sBdj` | func | 1532 | `(i32 i32) -> (i32)` |
| `NxGG` | func | 1330 | `(i32 i32 i32 i32) -> (i32)` |
| `uVym` | func | 1230 | `(i32 i32) -> ()` |
| `yNXy` | func | 3381 | `(i32) -> (i32)` |
| `Q1TN` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `xAyN` | func | 2950 | `(i32) -> (i32)` |
| `cJM8` | func | 2634 | `(i32) -> (i32)` |
| `xOuS` | func | 2018 | `(i32 i32) -> (i32)` |
| `iGaN` | func | 1506 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `OqWf` | func | 2218 | `(i32 i32) -> (i32)` |
| `LkXr` | func | 1665 | `(i32 i32 i32) -> (i32)` |
| `WgMk` | func | 3140 | `() -> ()` |
| `hVtI` | func | 2007 | `(i32 i32) -> ()` |
| `KIQ6` | func | 2636 | `(i32) -> (i32)` |
| `Pr5T` | func | 1795 | `(i32) -> ()` |
| `JS7t` | func | 2652 | `(i32) -> (i32)` |
| `bMUh` | func | 713 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WGF7` | func | 2522 | `(i32 i32) -> (i32)` |
| `OhLM` | func | 1405 | `(i32) -> (i32)` |
| `n3wT` | func | 1507 | `(i32 f64 f64) -> (i32)` |
| `zXJS` | func | 1615 | `(i32) -> (i32)` |
| `mvhD` | func | 3160 | `(i32 i32) -> (i32)` |
| `LasM` | func | 1955 | `() -> (i32)` |
| `XQd7` | func | 3203 | `(i32 i32) -> (i32 i32)` |
| `v2Xq` | func | 1455 | `(i32 i32 i32) -> (i32)` |
| `wJNl` | func | 989 | `(i32 i32) -> (i32)` |
| `ka0x` | func | 3173 | `(i32 i32) -> ()` |
| `kUq8` | func | 1856 | `(i32) -> (i32)` |
| `mSp9` | func | 2177 | `(i32 f64 f64 f64) -> (i32)` |
| `Ky0N` | func | 1653 | `(i32 i32) -> (i32)` |
| `zo5W` | func | 1685 | `(i32 i32 i32 i32) -> (i32)` |
| `geAw` | func | 2097 | `(i32) -> (i32)` |
| `JZQ5` | func | 848 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `PvLL` | func | 1731 | `(i32 f64 f64 f64) -> (i32)` |
| `kWLf` | func | 2353 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `a90O` | func | 1508 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `qBgT` | func | 2671 | `(i32) -> (i32)` |
| `rGFJ` | func | 2631 | `(i32) -> (i32)` |
| `oT6y` | func | 3322 | `(i32 i32 i32) -> ()` |
| `t1HT` | func | 2700 | `(i32 i32) -> ()` |
| `ohTH` | func | 1652 | `(i32 i32) -> (i32)` |
| `bnMm` | func | 2637 | `(i32) -> (i32)` |
| `MtoP` | func | 3202 | `(i32 i32) -> (i32 i32)` |
| `kjJe` | func | 1962 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `UPDQ` | func | 2754 | `(i32 i32) -> ()` |
| `Q7Ss` | func | 2630 | `(i32) -> (i32)` |
| `kUqO` | func | 1442 | `(i32 i32) -> (i32)` |
| `gwZE` | func | 2988 | `(i32) -> ()` |
| `fFXE` | func | 2942 | `(i32) -> (i32)` |
| `WGnM` | func | 1978 | `(i32 i32 i32 i32) -> (i32)` |
| `BNTp` | func | 3229 | `() -> (i32 i32)` |
| `wLla` | func | 2719 | `(i32) -> ()` |
| `JN1G` | func | 2485 | `(i32 i32) -> (i32)` |
| `HCXh` | func | 2025 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `wQvl` | func | 3199 | `(i32 i32) -> (i32 i32)` |
| `CSGz` | func | 1589 | `(i32 i32 i32 i32) -> ()` |
| `izub` | func | 1010 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `gldY` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `MQT3` | func | 951 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `FGG6` | func | 2533 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32) -> (i32)` |
| `CSKO` | func | 3333 | `() -> ()` |
| `hf4i` | func | 3292 | `() -> (i32)` |
| `Upsq` | func | 3167 | `(i32 i32 i32 i32) -> (i32)` |
| `imuN` | func | 2538 | `(i32 i32 i32 i32) -> (i32)` |
| `yGmH` | func | 2755 | `() -> (i32)` |
| `C7XP` | func | 1655 | `(i32 f64) -> (f64)` |
| `YVwp` | func | 3212 | `(i32) -> (i32 i32)` |
| `VIgk` | func | 2432 | `(i32 i32) -> ()` |
| `wPuq` | func | 2487 | `(i32 i32) -> (i32)` |
| `Xi5U` | func | 1569 | `(i32) -> (i32)` |
| `yB60` | func | 2194 | `(i32 i32) -> ()` |
| `ORBq` | func | 768 | `(i32 i32) -> (i32)` |
| `URqH` | func | 1769 | `(i32 i32 i32 i32) -> (i32)` |
| `QvWi` | func | 3190 | `(i32 i32 i32) -> (i32 i32)` |
| `xlK1` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `HeDP` | func | 1022 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qGQ4` | func | 2292 | `(i32 i32) -> (i32)` |
| `rHr6` | func | 2628 | `(i32) -> (f64)` |
| `XHOW` | func | 2160 | `(i32 f64) -> (i32)` |
| `jRKi` | func | 2565 | `(i32) -> (i32)` |
| `ZAUx` | func | 2836 | `(i32 i32) -> ()` |
| `i143` | func | 3213 | `(i32) -> (i32 i32)` |
| `HwYF` | func | 2488 | `(i32 i32) -> (i32)` |
| `X9hM` | func | 3012 | `(i32) -> (i32)` |
| `gCxi` | func | 2977 | `(i32) -> (i32)` |
| `wS4G` | func | 3198 | `(i32 i32) -> (i32 i32)` |
| `uSLY` | func | 1379 | `(i32 i32 i32) -> (i32)` |
| `y2uP` | func | 2670 | `(i32) -> (i32)` |
| `yPYH` | func | 2966 | `(i32) -> (i32)` |
| `LOv6` | func | 3401 | `(f64) -> (f64)` |
| `BopT` | func | 3377 | `() -> (f64)` |
| `evwc` | func | 1716 | `(i32 i32) -> (i32)` |
| `TunW` | func | 809 | `(i32 i32) -> (i32)` |
| `JIOG` | func | 3230 | `() -> (i32 i32)` |
| `Tx61` | func | 2583 | `(i32) -> (i32)` |
| `DRyW` | func | 2614 | `(i32 i32) -> ()` |
| `cA1P` | func | 3265 | `(i32 i32 i32) -> ()` |
| `vJKe` | func | 3254 | `(i32 i32 i32 i32) -> ()` |
| `F7KP` | func | 2633 | `(i32) -> (i32)` |
| `aWy7` | func | 1727 | `(i32 i32) -> ()` |
| `lQbF` | func | 3406 | `() -> (i32)` |
| `nSnj` | func | 3214 | `(i32) -> (i32 i32)` |
| `mjHZ` | func | 1336 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `grav` | func | 3211 | `(i32) -> (i32 i32)` |
| `KoSz` | func | 3331 | `(i32) -> ()` |
| `zmeM` | func | 2632 | `(i32) -> (i32)` |
| `KwPy` | global | 1 | `` |
| `qX10` | func | 1623 | `(i32 i32) -> (i32)` |
| `EhT6` | func | 1566 | `() -> (i32)` |
| `Eyj9` | func | 2822 | `(i32 i32) -> ()` |
| `fhRl` | func | 1833 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `CR1x` | func | 2331 | `(i32 i32) -> (i32)` |
| `EzrI` | func | 2629 | `(i32) -> (i32)` |
| `juXR` | func | 1384 | `(i32 i32 i32) -> ()` |
| `aNIx` | func | 862 | `(i32 i32 i32) -> (i32)` |
| `zf86` | func | 2486 | `(i32 i32) -> (i32)` |
| `Ye6B` | func | 671 | `(i32 i32 i32) -> (i32)` |
| `JTIG` | func | 2635 | `(i32) -> ()` |
| `kSdH` | func | 1360 | `(i32 i32) -> (i32)` |
| `WguQ` | func | 2033 | `(i32) -> ()` |
| `GZcZ` | func | 3382 | `(i32) -> ()` |
| `FsRv` | func | 1880 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jycR` | func | 2651 | `(i32) -> (i32)` |
| `uuip` | func | 2660 | `(i32) -> (i32)` |
| `LbDl` | func | 1438 | `(i32) -> ()` |
| `UBJ3` | func | 842 | `(i32 i32 i32 i32) -> (i32)` |
| `EHly` | func | 1413 | `(i32 i32) -> (i32)` |
| `uaEv` | func | 1636 | `(i32 i32) -> (i32)` |
| `ld22` | func | 2647 | `(i32 i32) -> ()` |
| `qQo9` | func | 3215 | `(i32) -> (i32 i32)` |
| `DfkT` | func | 1229 | `(i32 i32) -> (i32)` |
| `Sai1` | func | 2669 | `(i32) -> (i32)` |
| `nfCc` | func | 3201 | `(i32 i32) -> (i32 i32)` |
| `buuz` | func | 1559 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `T91h` | func | 2654 | `(i32) -> (i32)` |
| `SGdw` | func | 3204 | `(i32 i32) -> (i32 i32)` |
| `ULH4` | func | 1893 | `(i32 i32) -> (i32)` |
| `Y0S3` | global | 2 | `` |
| `hInf` | func | 2735 | `(i32) -> ()` |
| `jqK0` | func | 2465 | `(i32 i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 845 · max 845
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2257920, `i32` = i32.const 2258484

## Functions

- 3,025 bodies · 4,142,840 code bytes · avg 1.3 KB
- instruction scan: 3,025 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 170 |
| <= 64 bytes | 113 |
| <= 128 bytes | 277 |
| <= 256 bytes | 399 |
| <= 512 bytes | 687 |
| <= 1024 bytes | 606 |
| <= 2048 bytes | 429 |
| <= 4096 bytes | 184 |
| <= 8192 bytes | 97 |
| <= 16384 bytes | 27 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32) -> ()` | 150 | 117,778 | 56,609 | local.get×16100, i32.const×6734, i32.add×3268, local.set×3248, i32.load×3016 |
| 1 | `(i32 i32 i32 i32) -> ()` | 218 | 195,037 | 88,336 | local.get×25973, i32.const×9814, i32.load×5552, local.set×4795, local.tee×4566 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 132 | 56,258 | 25,605 | local.get×7564, i32.const×3391, local.set×1401, i32.add×1293, i32.load×1168 |
| 3 | `(i32 i32) -> ()` | 105 | 36,615 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 58 | 29,792 | 14,312 | local.get×4209, i32.const×1738, i32.load×1042, local.set×931, i32.add×820 |
| 5 | `(i32 i32 i32) -> ()` | 66 | 30,661 | 13,617 | local.get×3991, i32.const×1839, i32.load×847, i32.add×623, local.tee×591 |
| 6 | `(i32 i32) -> ()` | 90 | 26,046 | 12,563 | local.get×3702, i32.const×1379, local.set×779, i32.load×721, local.tee×698 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 170 | 23,746 | 11,210 | local.get×3269, i32.const×1369, local.set×657, br_if×494, i32.load×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,835 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 106 | 20,589 | 7,881 | local.get×2959, i32.const×902, i64.store×835, i32.store×633, i64.const×483 |
| 22 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 23 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 26 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 43 | `(i32 i32 i32 i32 i32) -> ()` | 82 | 27,582 | 12,950 | local.get×3686, i32.const×1878, i32.add×765, local.set×717, end×580 |
| 66 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,605 | 13,066 | local.get×3810, i32.const×1687, i32.load×857, local.set×788, i32.add×672 |
| 200 | `(i32 i32) -> ()` | 10 | 30,134 | 14,535 | local.get×5127, i32.load×1394, i32.const×1130, end×911, i32.add×829 |
| 220 | `(i32) -> ()` | 19 | 23,308 | 10,931 | local.get×2739, i32.load×1499, i32.const×1189, local.tee×1013, end×857 |
| 730 | `(i32 i32) -> ()` | 139 | 42,975 | 20,266 | local.get×5275, i32.const×2347, local.tee×1198, i32.add×1066, local.set×1006 |
| 731 | `(i32 i32 i32 i32) -> ()` | 54 | 21,809 | 10,215 | local.get×2971, i32.const×1257, i32.load×778, i32.add×634, br_if×536 |
| 1046 | `(i32 i32) -> (i32)` | 40 | 20,198 | 7,815 | local.get×2521, i32.const×859, i64.store×586, i32.load×393, local.set×358 |
| 1624 | `(i32 i32) -> (i32)` | 182 | 55,135 | 19,838 | local.get×6600, i32.const×2596, i64.store×1935, i64.const×1087, i64.load×1068 |
| 2030 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2682 | `(i32 i32) -> ()` | 398 | 142,193 | 64,164 | local.get×18413, i32.const×8006, local.set×3828, i32.load×3150, end×2805 |
| 2973 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2992 | `(i32 i32) -> ()` | 143 | 33,660 | 15,072 | local.get×4234, i32.const×1988, local.set×803, local.tee×732, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
R8UnormR8SnormR8UintR8SintR16UintR16SintR16UnormR16SnormR16FloatRg8UnormRg8SnormRg8UintRg8SintR32UintR32SintR32FloatRg16UintRg16SintRg16UnormRg16SnormRg16FloatRgba8UnormRgba8UnormSrgbRgba8SnormRgba8Ui
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 554,136 |
| `i32.const` | 232,929 |
| `local.tee` | 101,816 |
| `local.set` | 96,628 |
| `i32.load` | 95,577 |
| `i32.add` | 89,145 |
| `end` | 81,079 |
| `br_if` | 65,304 |
| `i32.store` | 47,910 |
| `block` | 38,038 |
| `i64.store` | 33,701 |
| `i64.const` | 32,914 |
| `if` | 31,075 |
| `call` | 30,902 |
| `i64.load` | 24,933 |
| `i32.sub` | 24,708 |
| `br` | 23,650 |
| `i32.eqz` | 19,516 |
| `select` | 17,179 |
| `i32.and` | 16,537 |
| `i32.shl` | 16,500 |
| `i32.ne` | 16,149 |
| `i32.load8_u` | 15,732 |
| `i32.eq` | 14,050 |
| `i32.store8` | 13,661 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,025/3,025 (degraded: 0)
