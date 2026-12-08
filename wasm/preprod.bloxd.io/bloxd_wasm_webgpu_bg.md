# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `i61msn.7a9e44af` · analyzed 2026-12-09T00:34:55+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.d54756985f55234d4edb.wasm
> 5,779,932 bytes (5.5 MB) · sha256 `795a4a9f0504d0a1…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,769,098 → 5,779,932 bytes (+10,834)
- defined functions 3,263 → 3,270
- code bytes 4,562,086 → 4,572,654
- data bytes 1,156,102 → 1,156,185
- name-section module id `8cb0f467411c3093.12937` → `30e84ab94294289b.12948`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,270 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,572,654 (4.4 MB) |
| Total local variables | 34,996 |
| Instructions (scanable bodies) | 2,137,905 |
| Data segments / bytes | 3,969 / 1,156,185 |
| Element segments / entries | 1 / 870 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `30e84ab94294289b.12948` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,641 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,333 | 3270 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,747 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,578,647 | 3270 |
| 11 | data | 1,188,301 | 3969 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `vyLX.BZn6` | memory | `[128..14648]` |
| 0 | `vyLX.hbS5` | func | `(i32) -> (i32)` |
| 1 | `vyLX.arLU` | func | `(i32) -> (f64)` |
| 2 | `vyLX.BbVV` | func | `() -> (i32)` |
| 3 | `vyLX.Gz7C` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `vyLX.g9wA` | func | `(i32) -> ()` |
| 5 | `vyLX.dy3B` | func | `(i32 i32) -> (i32)` |
| 6 | `vyLX.DwAJ` | func | `(i32) -> (i32)` |
| 7 | `vyLX.sWnv` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `vyLX.V7bz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `vyLX.ykN3` | func | `(i32) -> (i32)` |
| 10 | `vyLX.EGR2` | func | `(i32 i32) -> ()` |
| 11 | `vyLX.eEv3` | func | `(i32 i32) -> ()` |
| 12 | `vyLX.T7v9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `vyLX.DuJ3` | func | `(i32 i32) -> (i32)` |
| 14 | `vyLX.WVN0` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `vyLX.AkwH` | func | `(i32) -> (i32)` |
| 16 | `vyLX.tMxN` | func | `(i32 i32) -> (i32)` |
| 17 | `vyLX.Cw8f` | func | `(i32 i32) -> (i32)` |
| 18 | `vyLX.Cysd` | func | `(i32 i32) -> ()` |
| 19 | `vyLX.FJpO` | func | `(i32) -> (i32)` |
| 20 | `vyLX.LSkF` | func | `(i32) -> (i32)` |
| 21 | `vyLX.QwV6` | func | `(i32) -> (i32)` |
| 22 | `vyLX.fiSX` | func | `(i32 i32) -> (i32)` |
| 23 | `vyLX.fzD5` | func | `(i32 i32 i32) -> ()` |
| 24 | `vyLX.ioSJ` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `vyLX.ojYj` | func | `(i32) -> (i32)` |
| 26 | `vyLX.OLCI` | func | `(i32) -> (i32)` |
| 27 | `vyLX.dvB8` | func | `(i32) -> (i32)` |
| 28 | `vyLX.FYwS` | func | `(i32) -> (i32)` |
| 29 | `vyLX.yZmS` | func | `(i32) -> (i32)` |
| 30 | `vyLX.ZAnb` | func | `(i32) -> (i32)` |
| 31 | `vyLX.kYf3` | func | `(i32 i32 i32) -> ()` |
| 32 | `vyLX.qcTp` | func | `(i32 i32) -> (i32)` |
| 33 | `vyLX.q2BR` | func | `(i32) -> (i32)` |
| 34 | `vyLX.kPPf` | func | `(i32) -> (i32)` |
| 35 | `vyLX.Ns69` | func | `(i32) -> ()` |
| 36 | `vyLX.EXyB` | func | `(i32) -> (i32)` |
| 37 | `vyLX.kCMG` | func | `(i32) -> (i32)` |
| 38 | `vyLX.LMbl` | func | `(i32) -> ()` |
| 39 | `vyLX.VmtK` | func | `(i32 i32) -> (i32)` |
| 40 | `vyLX.JECB` | func | `(i32 i32) -> ()` |
| 41 | `vyLX.IO2k` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `vyLX.tyAI` | func | `(i32) -> ()` |
| 43 | `vyLX.VHRW` | func | `(i32) -> ()` |
| 44 | `vyLX.ltvY` | func | `() -> (i32)` |
| 45 | `vyLX.qWQW` | func | `(i32 i32) -> (i32)` |
| 46 | `vyLX.f3cn` | func | `(i32 i32) -> (i32)` |
| 47 | `vyLX.sEoY` | func | `(i32) -> (i32)` |
| 48 | `vyLX.ou1o` | func | `(i32) -> (i32)` |
| 49 | `vyLX.YsY4` | func | `(i32) -> (i32)` |
| 50 | `vyLX.dhAw` | func | `(i32 i32) -> ()` |
| 51 | `vyLX.OP5i` | func | `(i32) -> (i32)` |
| 52 | `vyLX.EMPl` | func | `(i32) -> ()` |
| 53 | `vyLX.jMPw` | func | `(i32 i32) -> (i32)` |
| 54 | `vyLX.bKMu` | func | `(i32) -> (i32)` |
| 55 | `vyLX.DEKv` | func | `(i32 i32) -> ()` |
| 56 | `vyLX.dyKI` | func | `(i32 i32) -> (i32)` |
| 57 | `vyLX.VrJ0` | func | `(i32 i32 i32 i32) -> ()` |
| 58 | `vyLX.zVqr` | func | `(i32) -> (i32)` |
| 59 | `vyLX.V5QU` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `vyLX.GojJ` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `vyLX.cQaQ` | func | `(i32) -> ()` |
| 62 | `vyLX.MmhB` | func | `(i32 i32 i32) -> ()` |
| 63 | `vyLX.O5OO` | func | `(i32 i32) -> ()` |
| 64 | `vyLX.s6JT` | func | `(i32) -> (i32)` |
| 65 | `vyLX.VG4G` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `vyLX.eaBF` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `vyLX.JrK8` | func | `(i32) -> ()` |
| 68 | `vyLX.y6SI` | func | `(i32 i32 i32) -> ()` |
| 69 | `vyLX.hOfq` | func | `(i32 i32) -> ()` |
| 70 | `vyLX.w3Eq` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 71 | `vyLX.W1yN` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 72 | `vyLX.nqRV` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `vyLX.Uy7j` | func | `(i32 i32 f64) -> ()` |
| 74 | `vyLX.Tqm1` | func | `(i32) -> (i32)` |
| 75 | `vyLX.dhCb` | func | `(i32 i32) -> ()` |
| 76 | `vyLX.PqWi` | func | `(i32 i32 i32) -> ()` |
| 77 | `vyLX.TCEq` | func | `(i32 i32 i32 i32) -> ()` |
| 78 | `vyLX.UYPo` | func | `(i32 i32) -> ()` |
| 79 | `vyLX.Brlg` | func | `(i32 i32 i32) -> ()` |
| 80 | `vyLX.bss3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 81 | `vyLX.unv5` | func | `(i32) -> ()` |
| 82 | `vyLX.Vkb9` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 83 | `vyLX.MzZK` | func | `(i32 i32 i32) -> ()` |
| 84 | `vyLX.BEa3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `vyLX.todw` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `vyLX.OmII` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 87 | `vyLX.OH6W` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 88 | `vyLX.QOOC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `vyLX.cUZC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 90 | `vyLX.RIXs` | func | `(i32 i32 i32) -> ()` |
| 91 | `vyLX.w3Ib` | func | `(i32) -> ()` |
| 92 | `vyLX.gxYn` | func | `(i32) -> (i32)` |
| 93 | `vyLX.XXJA` | func | `(i32 i32) -> (i32)` |
| 94 | `vyLX.qFQ2` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `vyLX.BceO` | func | `(i32 i32 i32) -> ()` |
| 96 | `vyLX.re55` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `vyLX.QaFX` | func | `() -> (f64)` |
| 98 | `vyLX.Uo9t` | func | `() -> (f64)` |
| 99 | `vyLX.QGLZ` | func | `(i32 i32) -> ()` |
| 100 | `vyLX.L1dx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `vyLX.Y6Gk` | func | `(i32) -> (i32)` |
| 102 | `vyLX.wxld` | func | `(i32) -> (i32)` |
| 103 | `vyLX.MBtA` | func | `(i32) -> (i32)` |
| 104 | `vyLX.bjww` | func | `() -> (i32)` |
| 105 | `vyLX.MIec` | func | `() -> (i32)` |
| 106 | `vyLX.Xkkt` | func | `() -> (i32)` |
| 107 | `vyLX.hgvn` | func | `() -> (i32)` |
| 108 | `vyLX.sEw3` | func | `(i32 i32) -> (i32)` |
| 109 | `vyLX.ufWQ` | func | `(i32) -> ()` |
| 110 | `vyLX.zG32` | func | `(i32 i32) -> (i32)` |
| 111 | `vyLX.jADP` | func | `(i32) -> (i32)` |
| 112 | `vyLX.CeQM` | func | `() -> (f64)` |
| 113 | `vyLX.ctyL` | func | `(i32 i32) -> (i32)` |
| 114 | `vyLX.UYEV` | func | `(i32) -> (i32)` |
| 115 | `vyLX.a95Y` | func | `(i32 i32) -> ()` |
| 116 | `vyLX.ogHm` | func | `(i32 i32) -> ()` |
| 117 | `vyLX.YUQE` | func | `(i32 i32) -> ()` |
| 118 | `vyLX.WqAZ` | func | `(i32 f32) -> ()` |
| 119 | `vyLX.uLNL` | func | `(i32 f32) -> ()` |
| 120 | `vyLX.qeeG` | func | `(i32 i32) -> ()` |
| 121 | `vyLX.WxwZ` | func | `(i32 i32) -> ()` |
| 122 | `vyLX.EuHo` | func | `(i32 i32) -> ()` |
| 123 | `vyLX.IncW` | func | `(i32 i32) -> ()` |
| 124 | `vyLX.PWYT` | func | `(i32 i32 i32) -> ()` |
| 125 | `vyLX.wyk2` | func | `(i32 i32) -> (i32)` |
| 126 | `vyLX.gT5U` | func | `(i32 i32) -> (i32)` |
| 127 | `vyLX.yzU8` | func | `(i32 i32) -> ()` |
| 128 | `vyLX.Hkl5` | func | `(i32 i32) -> ()` |
| 129 | `vyLX.zSpz` | func | `(i32 i32) -> ()` |
| 130 | `vyLX.a66j` | func | `(i32 i32) -> ()` |
| 131 | `vyLX.wSak` | func | `(i32 f64) -> ()` |
| 132 | `vyLX.W3bA` | func | `(i32 f64) -> ()` |
| 133 | `vyLX.OOCw` | func | `(i32 i32) -> ()` |
| 134 | `vyLX.L2Ln` | func | `(i32 i32 i32) -> ()` |
| 135 | `vyLX.aNa7` | func | `(i32 i32) -> ()` |
| 136 | `vyLX.PPTA` | func | `(i32 i32) -> (i32)` |
| 137 | `vyLX.gbr2` | func | `(i32 i32 i32) -> ()` |
| 138 | `vyLX.NVTI` | func | `(i32 i32 i32) -> ()` |
| 139 | `vyLX.hJs5` | func | `(i32 i32) -> (i32)` |
| 140 | `vyLX.ATbo` | func | `(i32 i32) -> (i32)` |
| 141 | `vyLX.EJV0` | func | `(i32 i32 i32) -> ()` |
| 142 | `vyLX.Red3` | func | `(i32 i32 i32) -> ()` |
| 143 | `vyLX.yZJl` | func | `(i32 i32) -> (i32)` |
| 144 | `vyLX.OG2t` | func | `(i32) -> (i32)` |
| 145 | `vyLX.vUzL` | func | `(i32) -> (i32)` |
| 146 | `vyLX.NRsd` | func | `(i32 i32) -> ()` |
| 147 | `vyLX.OpE4` | func | `(i32 i32) -> ()` |
| 148 | `vyLX.KHlA` | func | `(i32 i32) -> ()` |
| 149 | `vyLX.h5XR` | func | `(i32 i32) -> ()` |
| 150 | `vyLX.fysV` | func | `(i32 i32) -> ()` |
| 151 | `vyLX.ou4A` | func | `(i32 i32) -> ()` |
| 152 | `vyLX.MKtb` | func | `(i32 i32) -> ()` |
| 153 | `vyLX.nFq3` | func | `(i32 f64) -> ()` |
| 154 | `vyLX.jJox` | func | `(i32 i32) -> ()` |
| 155 | `vyLX.ZAi0` | func | `(i32 i32) -> ()` |
| 156 | `vyLX.pLAT` | func | `(i32 i32) -> ()` |
| 157 | `vyLX.QK6E` | func | `(i32 i32) -> ()` |
| 158 | `vyLX.tGrV` | func | `(i32 i32) -> ()` |
| 159 | `vyLX.tN3m` | func | `(i32 i32) -> ()` |
| 160 | `vyLX.O1yB` | func | `(i32 i32) -> ()` |
| 161 | `vyLX.ALKC` | func | `(i32 i32) -> ()` |
| 162 | `vyLX.S7h2` | func | `(i32 i32) -> ()` |
| 163 | `vyLX.E4XG` | func | `(i32 i32 i32) -> ()` |
| 164 | `vyLX.bttY` | func | `(i32 i32 i32) -> ()` |
| 165 | `vyLX.QSwH` | func | `(i32 i32) -> (i32)` |
| 166 | `vyLX.A2lr` | func | `(i32 i32) -> ()` |
| 167 | `vyLX.E5CP` | func | `(i32 i32) -> ()` |
| 168 | `vyLX.j1MP` | func | `(i32 f64) -> ()` |
| 169 | `vyLX.Imsw` | func | `(i32 i32) -> ()` |
| 170 | `vyLX.Fjf4` | func | `(i32 i32) -> ()` |
| 171 | `vyLX.QqtW` | func | `(i32 i32) -> ()` |
| 172 | `vyLX.XwK5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `vyLX.trEZ` | func | `(i32 f64) -> ()` |
| 174 | `vyLX.Ppjl` | func | `(i32 f64) -> ()` |
| 175 | `vyLX.C994` | func | `(i32 f64) -> ()` |
| 176 | `vyLX.VZdq` | func | `(i32 f64) -> ()` |
| 177 | `vyLX.Q5PT` | func | `(i32 i32) -> ()` |
| 178 | `vyLX.VNkA` | func | `(i32 i32) -> ()` |
| 179 | `vyLX.DpDo` | func | `(i32 i32) -> ()` |
| 180 | `vyLX.tYxB` | func | `(i32 i32) -> ()` |
| 181 | `vyLX.AT5o` | func | `(i32 i32) -> ()` |
| 182 | `vyLX.oZOT` | func | `(i32 i32 i32) -> ()` |
| 183 | `vyLX.SPTX` | func | `(i32 i32) -> ()` |
| 184 | `vyLX.DhBS` | func | `(i32 f32) -> ()` |
| 185 | `vyLX.ISfl` | func | `(i32 i32) -> ()` |
| 186 | `vyLX.QK0x` | func | `(i32 i32) -> ()` |
| 187 | `vyLX.qwyZ` | func | `(i32 i32) -> ()` |
| 188 | `vyLX.pcHE` | func | `(i32 i32) -> ()` |
| 189 | `vyLX.wflp` | func | `(i32 i32) -> ()` |
| 190 | `vyLX.OcL3` | func | `(i32 i32) -> ()` |
| 191 | `vyLX.b6gS` | func | `(i32 i32) -> ()` |
| 192 | `vyLX.Iaoc` | func | `(i32 i32) -> ()` |
| 193 | `vyLX.tg0D` | func | `(i32 i32) -> ()` |
| 194 | `vyLX.AVFB` | func | `(i32 i32) -> ()` |
| 195 | `vyLX.VcPQ` | func | `(i32 i32) -> ()` |
| 196 | `vyLX.oXnm` | func | `(i32 i32) -> ()` |
| 197 | `vyLX.I3m5` | func | `(i32 i32) -> (i32)` |
| 198 | `vyLX.sfWo` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `vyLX.VvO3` | func | `(i32 i32) -> ()` |
| 200 | `vyLX.OhFE` | func | `(i32 i32 i32) -> ()` |
| 201 | `vyLX.FKVE` | func | `(i32 i32) -> (i32)` |
| 202 | `vyLX.hsJB` | func | `(i32) -> (i32)` |
| 203 | `vyLX.O6MU` | func | `(i32 i32) -> ()` |
| 204 | `vyLX.qPc2` | func | `(i32 i32) -> ()` |
| 205 | `vyLX.zBbl` | func | `(i32 i32) -> ()` |
| 206 | `vyLX.THu4` | func | `(i32 i32) -> ()` |
| 207 | `vyLX.o96t` | func | `(i32 i32) -> ()` |
| 208 | `vyLX.gnjJ` | func | `(i32 i32) -> ()` |
| 209 | `vyLX.x6lf` | func | `(i32 i32) -> ()` |
| 210 | `vyLX.vf0t` | func | `(i32 i32) -> ()` |
| 211 | `vyLX.keld` | func | `(i32) -> (i32)` |
| 212 | `vyLX.HTvA` | func | `(i32 i32 i32) -> ()` |
| 213 | `vyLX.m29h` | func | `(i32 i32) -> ()` |
| 214 | `vyLX.p8LE` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `vyLX.KmtV` | func | `(i32 i32) -> ()` |
| 216 | `vyLX.hotB` | func | `(i32) -> ()` |
| 217 | `vyLX.jf75` | func | `(i32 i32) -> ()` |
| 218 | `vyLX.gjGG` | func | `(i32) -> (i32)` |
| 219 | `vyLX.MaJg` | func | `(i32 i32 i32) -> ()` |
| 220 | `vyLX.kfnx` | func | `(i32 i32) -> ()` |
| 221 | `vyLX.levV` | func | `(i32 i32) -> ()` |
| 222 | `vyLX.wVdK` | func | `(i32 i32) -> ()` |
| 223 | `vyLX.scbZ` | func | `(i32 i32) -> ()` |
| 224 | `vyLX.ZYPN` | func | `(i32 i32) -> (i32)` |
| 225 | `vyLX.A1EP` | func | `(i32 i32) -> ()` |
| 226 | `vyLX.Bbye` | func | `(i32 i32) -> ()` |
| 227 | `vyLX.hg48` | func | `(i32 i32) -> ()` |
| 228 | `vyLX.suqc` | func | `(i32 i32) -> ()` |
| 229 | `vyLX.ZIpc` | func | `(i32 i32) -> ()` |
| 230 | `vyLX.bGUA` | func | `(i32 i32) -> ()` |
| 231 | `vyLX.vL8A` | func | `(i32 i32) -> ()` |
| 232 | `vyLX.SPaM` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `vyLX.zx21` | func | `(i32) -> (i32)` |
| 234 | `vyLX.wTCj` | func | `(i32) -> ()` |
| 235 | `vyLX.QVsA` | func | `(i32 f64) -> ()` |
| 236 | `vyLX.IWkM` | func | `(i32 i32) -> ()` |
| 237 | `vyLX.FV0S` | func | `(i32 i32) -> ()` |
| 238 | `vyLX.LrSR` | func | `(i32 i32 i32) -> ()` |
| 239 | `vyLX.gptg` | func | `(i32 i32) -> (i32)` |
| 240 | `vyLX.Vnyp` | func | `(i32 i32) -> ()` |
| 241 | `vyLX.WAZX` | func | `(i32 i32) -> ()` |
| 242 | `vyLX.eBBe` | func | `(i32 i32) -> ()` |
| 243 | `vyLX.e8F2` | func | `(i32 i32 i32) -> ()` |
| 244 | `vyLX.lr1M` | func | `(i32 i32) -> ()` |
| 245 | `vyLX.UA5z` | func | `(i32 i32) -> ()` |
| 246 | `vyLX.gMP8` | func | `(i32 i32) -> ()` |
| 247 | `vyLX.uKmZ` | func | `(i32 i32 i32) -> ()` |
| 248 | `vyLX.qxR6` | func | `(i32 i32) -> ()` |
| 249 | `vyLX.S579` | func | `(i32 i32) -> ()` |
| 250 | `vyLX.m0T6` | func | `(i32 i32 i32) -> ()` |
| 251 | `vyLX.hIRQ` | func | `(i32 i32) -> (i32)` |
| 252 | `vyLX.C9fh` | func | `(i32 i32) -> ()` |
| 253 | `vyLX.fa9g` | func | `(i32 i32 i32) -> ()` |
| 254 | `vyLX.C4aB` | func | `(i32 i32) -> ()` |
| 255 | `vyLX.CA6N` | func | `(i32 f64) -> ()` |
| 256 | `vyLX.piBS` | func | `(i32 i32) -> ()` |
| 257 | `vyLX.NCL9` | func | `(i32 f64) -> ()` |
| 258 | `vyLX.Tsde` | func | `(i32 i32 i32) -> ()` |
| 259 | `vyLX.BJR0` | func | `(i32 i32) -> ()` |
| 260 | `vyLX.bihG` | func | `(i32 i32 i32) -> ()` |
| 261 | `vyLX.HHI7` | func | `(i32 i32) -> ()` |
| 262 | `vyLX.kibh` | func | `(i32 i32) -> ()` |
| 263 | `vyLX.mifS` | func | `(i32 i32) -> ()` |
| 264 | `vyLX.QROk` | func | `(i32 i32 i32) -> ()` |
| 265 | `vyLX.LULm` | func | `(i32 i32) -> ()` |
| 266 | `vyLX.gHUd` | func | `(i32 i32) -> ()` |
| 267 | `vyLX.wF5O` | func | `(i32 i32) -> ()` |
| 268 | `vyLX.Fzij` | func | `(i32 i32) -> ()` |
| 269 | `vyLX.CRwc` | func | `(i32 f32) -> ()` |
| 270 | `vyLX.f3bx` | func | `(i32 f32) -> ()` |
| 271 | `vyLX.v5c3` | func | `(i32 i32) -> ()` |
| 272 | `vyLX.KZmq` | func | `(i32 i32) -> ()` |
| 273 | `vyLX.ztnf` | func | `(i32 i32) -> ()` |
| 274 | `vyLX.r5b7` | func | `(i32 i32) -> ()` |
| 275 | `vyLX.fJEr` | func | `(i32 i32) -> ()` |
| 276 | `vyLX.qZWA` | func | `(i32 i32) -> ()` |
| 277 | `vyLX.IfLF` | func | `(i32 i32) -> ()` |
| 278 | `vyLX.hBHk` | func | `(i32 i32) -> ()` |
| 279 | `vyLX.D91y` | func | `(i32 i32) -> ()` |
| 280 | `vyLX.KWtf` | func | `(i32 i32) -> ()` |
| 281 | `vyLX.DhR7` | func | `(i32 i32) -> ()` |
| 282 | `vyLX.snCr` | func | `(i32 i32) -> ()` |
| 283 | `vyLX.PXVJ` | func | `(i32 i32) -> ()` |
| 284 | `vyLX.bnNc` | func | `(i32 i32) -> ()` |
| 285 | `vyLX.CFIx` | func | `(i32 i32) -> ()` |
| 286 | `vyLX.Z8a8` | func | `(i32 i32) -> ()` |
| 287 | `vyLX.gEiO` | func | `(i32 i32) -> ()` |
| 288 | `vyLX.TAsx` | func | `(i32 i32) -> ()` |
| 289 | `vyLX.fEYS` | func | `(i32 i32 i32) -> ()` |
| 290 | `vyLX.N5BO` | func | `(i32 i32 i32) -> ()` |
| 291 | `vyLX.k17x` | func | `(i32 i32) -> ()` |
| 292 | `vyLX.s7UF` | func | `(i32 i32) -> ()` |
| 293 | `vyLX.gvry` | func | `(i32 i32) -> ()` |
| 294 | `vyLX.Vrq3` | func | `(i32 i32) -> ()` |
| 295 | `vyLX.djWc` | func | `(i32 i32) -> ()` |
| 296 | `vyLX.K12G` | func | `(i32 i32) -> ()` |
| 297 | `vyLX.Qj6B` | func | `(i32 i32) -> ()` |
| 298 | `vyLX.Fdnm` | func | `(i32 i32) -> ()` |
| 299 | `vyLX.s1BM` | func | `(i32 i32) -> ()` |
| 300 | `vyLX.juWm` | func | `(i32 i32) -> ()` |
| 301 | `vyLX.ws39` | func | `(i32 i32) -> ()` |
| 302 | `vyLX.B7IK` | func | `(i32 i32) -> (i32)` |
| 303 | `vyLX.ttuX` | func | `(i32 i32) -> ()` |
| 304 | `vyLX.rZea` | func | `(i32 i32 i32) -> ()` |
| 305 | `vyLX.Wv7o` | func | `(i32 i32) -> ()` |
| 306 | `vyLX.bFZM` | func | `(i32 i32) -> ()` |
| 307 | `vyLX.U4KM` | func | `(i32 i32) -> ()` |
| 308 | `vyLX.wPdS` | func | `(i32 i32 i32) -> ()` |
| 309 | `vyLX.h0IF` | func | `(i32 i32) -> (i32)` |
| 310 | `vyLX.QKkh` | func | `(i32 i32 i32) -> ()` |
| 311 | `vyLX.i56Q` | func | `(i32 i32 i32) -> ()` |
| 312 | `vyLX.xLlM` | func | `(i32 i32) -> ()` |
| 313 | `vyLX.GAXD` | func | `(i32 i32) -> ()` |
| 314 | `vyLX.OjfU` | func | `(i32 i32) -> ()` |
| 315 | `vyLX.ZAyS` | func | `(i32 i32) -> ()` |
| 316 | `vyLX.Etjm` | func | `(i32 i32) -> (i32)` |
| 317 | `vyLX.B4Qt` | func | `(i32) -> (i32)` |
| 318 | `vyLX.geDN` | func | `(i32) -> (i32)` |
| 319 | `vyLX.AKHc` | func | `(i32) -> (i32)` |
| 320 | `vyLX.Hmyr` | func | `(i32) -> (i32)` |
| 321 | `vyLX.VvYi` | func | `(i32) -> (i32)` |
| 322 | `vyLX.dRoG` | func | `(i32) -> (i32)` |
| 323 | `vyLX.ijar` | func | `(i32) -> (i32)` |
| 324 | `vyLX.x9wP` | func | `(i32) -> (i32)` |
| 325 | `vyLX.ShVL` | func | `(i32) -> (i32)` |
| 326 | `vyLX.lqya` | func | `(i32) -> (i32)` |
| 327 | `vyLX.TJ5z` | func | `(i32) -> (i32)` |
| 328 | `vyLX.hsL0` | func | `(i32) -> (i32)` |
| 329 | `vyLX.lwAZ` | func | `(i32) -> (i32)` |
| 330 | `vyLX.QOOt` | func | `(i32) -> (i32)` |
| 331 | `vyLX.mETJ` | func | `(i32) -> (f64)` |
| 332 | `vyLX.hjdI` | func | `(i32) -> (f64)` |
| 333 | `vyLX.ECWe` | func | `(i32) -> (i32)` |
| 334 | `vyLX.sggS` | func | `(i32) -> (f64)` |
| 335 | `vyLX.II6o` | func | `(i32) -> (i32)` |
| 336 | `vyLX.c4GB` | func | `(i32) -> (i32)` |
| 337 | `vyLX.w8UI` | func | `(i32) -> (i32)` |
| 338 | `vyLX.Kgl6` | func | `(i32) -> (i32)` |
| 339 | `vyLX.vTVs` | func | `(i32) -> (i32)` |
| 340 | `vyLX.aZ8T` | func | `(i32) -> (i32)` |
| 341 | `vyLX.w758` | func | `(i32) -> (i32)` |
| 342 | `vyLX.gokx` | func | `(i32) -> (i32)` |
| 343 | `vyLX.tX75` | func | `(i32) -> (i32)` |
| 344 | `vyLX.Q7PX` | func | `(i32) -> (i32)` |
| 345 | `vyLX.SqWd` | func | `(i32) -> (i32)` |
| 346 | `vyLX.IvZA` | func | `(i32) -> (i32)` |
| 347 | `vyLX.hwix` | func | `(i32) -> (i32)` |
| 348 | `vyLX.LkGK` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `vyLX.ceUl` | func | `() -> (i32)` |
| 350 | `vyLX.fbCT` | func | `(i32 i32) -> ()` |
| 351 | `vyLX.ApvC` | func | `(i32 i32 i32) -> ()` |
| 352 | `vyLX.mswm` | func | `(i32 i32 i32) -> ()` |
| 353 | `vyLX.AN1J` | func | `(i32 i32) -> (i32)` |
| 354 | `vyLX.XX5i` | func | `(i32) -> (i32)` |
| 355 | `vyLX.jbjJ` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `vyLX.sWRe` | func | `(i32) -> ()` |
| 357 | `vyLX.E6y3` | func | `(i32) -> (i32)` |
| 358 | `vyLX.FfZU` | func | `(i32 i32) -> ()` |
| 359 | `vyLX.f1zu` | func | `(i32) -> (i32)` |
| 360 | `vyLX.gFuT` | func | `(i32) -> (i32)` |
| 361 | `vyLX.oY4b` | func | `(i32) -> (i32)` |
| 362 | `vyLX.ha6V` | func | `(i32) -> (i32)` |
| 363 | `vyLX.Xmy7` | func | `(i32) -> (i32)` |
| 364 | `vyLX.zJ7U` | func | `(i32 i32) -> ()` |
| 365 | `vyLX.YVle` | func | `(i32 i32) -> ()` |
| 366 | `vyLX.A1Aj` | func | `(i32 i32) -> ()` |
| 367 | `vyLX.oFbg` | func | `(i32 i32) -> ()` |
| 368 | `vyLX.SOu2` | func | `(i32 i32) -> ()` |
| 369 | `vyLX.oMY2` | func | `(i32 i32) -> ()` |
| 370 | `vyLX.vrfM` | func | `(i32 i32) -> ()` |
| 371 | `vyLX.vVa6` | func | `(i32 i32 i32) -> ()` |
| 372 | `vyLX.pclL` | func | `(i32 i32) -> ()` |
| 373 | `vyLX.d1jI` | func | `(i32 i32) -> (i32)` |
| 374 | `vyLX.QFTa` | func | `(i32) -> (i32)` |
| 375 | `vyLX.SbkU` | func | `(i32) -> (i32)` |
| 376 | `vyLX.VxUl` | func | `(i32 i32) -> ()` |
| 377 | `vyLX.A1y2` | func | `(i32) -> (i32)` |
| 378 | `vyLX.HYd4` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `vyLX.SGqj` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `vyLX.bapv` | func | `(i32 i32) -> ()` |
| 381 | `vyLX.ytht` | func | `(i32) -> (i32)` |
| 382 | `vyLX.pvcy` | func | `(i32) -> (i32)` |
| 383 | `vyLX.cTBJ` | func | `(i32) -> (i32)` |
| 384 | `vyLX.HG4G` | func | `(i32) -> (i32)` |
| 385 | `vyLX.A1IN` | func | `(i32) -> (i32)` |
| 386 | `vyLX.ndaO` | func | `(i32) -> (i32)` |
| 387 | `vyLX.kPOW` | func | `(i32 i32) -> ()` |
| 388 | `vyLX.IVxT` | func | `(i32 i32) -> (i32)` |
| 389 | `vyLX.pnv6` | func | `(i32 i32) -> (i32)` |
| 390 | `vyLX.b7Cn` | func | `(i32 i32) -> (i32)` |
| 391 | `vyLX.a1Qs` | func | `(i32 i32) -> (i32)` |
| 392 | `vyLX.jnWI` | func | `(i32 i32) -> (i32)` |
| 393 | `vyLX.JrQW` | func | `(i32 i32) -> (i32)` |
| 394 | `vyLX.QOqd` | func | `(f64) -> (i32)` |
| 395 | `vyLX.Kynz` | func | `(i32 i32) -> (i32)` |
| 396 | `vyLX.nfRs` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `f486` | func | 3451 | `(i32) -> (i32 i32)` |
| `aN1R` | func | 2094 | `() -> (i32)` |
| `HUr2` | func | 2843 | `(i32) -> (i32)` |
| `vOpg` | func | 2785 | `(i32) -> (i32)` |
| `ZZsg` | func | 3530 | `() -> (i32)` |
| `eFdZ` | func | 3403 | `(i32 i32 i32 i32) -> (i32)` |
| `RBrs` | func | 1775 | `(i32 i32 i32) -> (i32)` |
| `lkfk` | func | 1797 | `(i32 i32 i32 i32) -> (i32)` |
| `Q355` | func | 1472 | `(i32 i32 i32) -> (i32)` |
| `bbwn` | func | 1671 | `() -> (i32)` |
| `j1cK` | func | 2332 | `(i32 f64 f64 f64) -> (i32)` |
| `Gwpl` | func | 2154 | `(i32 i32) -> ()` |
| `ZLks` | func | 3436 | `(i32 i32) -> (i32 i32)` |
| `HaoP` | func | 2686 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `dgo2` | func | 3562 | `(i32 i32 i32) -> ()` |
| `ZO9E` | func | 3428 | `(i32 i32 i32) -> (i32 i32)` |
| `NPpL` | func | 1724 | `(i32 i32 i32 i32) -> (i32)` |
| `VE8J` | func | 2929 | `(i32) -> ()` |
| `aPtN` | func | 2013 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cxSE` | func | 1554 | `(i32 i32 i32) -> (i32)` |
| `G7zP` | func | 1764 | `(i32 f64) -> (f64)` |
| `RhZP` | func | 2678 | `(i32 i32) -> (i32)` |
| `TKVO` | func | 3440 | `(i32 i32) -> (i32 i32)` |
| `UQrm` | func | 3429 | `(i32 i32 i32) -> (i32 i32)` |
| `BNGZ` | func | 2166 | `(i32 i32) -> (i32)` |
| `wbzS` | func | 2527 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QXx5` | func | 1730 | `(i32 i32) -> (i32)` |
| `YrFT` | func | 1847 | `(i32 i32) -> ()` |
| `q95M` | func | 2839 | `(i32) -> (i32)` |
| `mK80` | func | 1001 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Reo8` | func | 2930 | `() -> (i32)` |
| `MGCT` | func | 1634 | `(i32 i32) -> (i32)` |
| `IEAP` | func | 2946 | `(i32) -> ()` |
| `Mlb4` | func | 1473 | `(i32 i32 i32) -> ()` |
| `ejCW` | func | 1851 | `(i32 f64 f64 f64) -> (i32)` |
| `UbtK` | func | 2859 | `(i32) -> (i32)` |
| `siFR` | func | 3654 | `() -> (i32)` |
| `I9Ql` | func | 3572 | `(i32) -> ()` |
| `LeHZ` | func | 3240 | `(i32) -> (i32)` |
| `bACZ` | func | 1834 | `(i32 i32) -> (i32)` |
| `cfuP` | func | 1537 | `(i32) -> ()` |
| `yjX9` | func | 3429 | `(i32 i32 i32) -> (i32 i32)` |
| `TI2w` | func | 3429 | `(i32 i32 i32) -> (i32 i32)` |
| `Zr1V` | func | 2450 | `(i32 f64) -> (i32)` |
| `kPXV` | func | 2288 | `(i32 i32) -> ()` |
| `rAo2` | func | 3442 | `(i32 i32) -> (i32 i32)` |
| `KySb` | func | 3501 | `(i32 i32 i32) -> (i32)` |
| `aOga` | func | 3626 | `(i32) -> (i32)` |
| `NmQG` | func | 3167 | `(i32) -> (i32)` |
| `Gtud` | func | 3574 | `() -> ()` |
| `y8RM` | func | 1418 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `bCG4` | func | 731 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PA2d` | func | 3503 | `(i32 i32 i32) -> ()` |
| `VDA7` | func | 2869 | `(i32) -> (i32)` |
| `Jnw2` | func | 1304 | `(i32 i32) -> ()` |
| `r94W` | func | 2353 | `(i32 i32) -> ()` |
| `HvsZ` | func | 3466 | `() -> (i32 i32)` |
| `ETGZ` | func | 2834 | `(i32) -> (f64)` |
| `urd8` | func | 2084 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Zgml` | func | 1425 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `nlHw` | func | 2589 | `(i32 f64) -> (i32)` |
| `ckbS` | func | 3452 | `(i32) -> (i32 i32)` |
| `nt1I` | func | 3215 | `(i32) -> ()` |
| `R2b0` | func | 2841 | `(i32) -> (i32)` |
| `CPBJ` | func | 2027 | `(i32 i32) -> (i32)` |
| `IGWM` | func | 2462 | `(i32 i32) -> (i32)` |
| `XC8U` | func | 1368 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MoX0` | func | 2180 | `(i32) -> ()` |
| `Ar6W` | func | 1762 | `(i32 i32) -> (i32)` |
| `AYG4` | func | 2858 | `(i32) -> (i32)` |
| `PPix` | func | 2854 | `(i32 i32) -> ()` |
| `UOMp` | func | 1745 | `(i32 i32) -> (i32)` |
| `G5so` | func | 3453 | `(i32) -> (i32 i32)` |
| `SWM2` | func | 2968 | `() -> (i32)` |
| `QHfl` | func | 3396 | `(i32 i32) -> (i32)` |
| `bfwd` | func | 1075 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `otzi` | func | 1761 | `(i32 i32) -> (i32)` |
| `RZLj` | func | 2908 | `(i32 i32) -> ()` |
| `bzKL` | func | 1965 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `HSAL` | func | 2619 | `(i32 i32) -> ()` |
| `LZu5` | func | 887 | `(i32 i32 i32 i32) -> (i32)` |
| `pS45` | func | 2840 | `(i32) -> (i32)` |
| `JMJd` | func | 809 | `(i32 i32) -> (i32)` |
| `E9rO` | func | 2101 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `YWKt` | func | 1489 | `(i32) -> (i32)` |
| `ZRsl` | func | 2230 | `(i32) -> (i32)` |
| `ufPd` | func | 1697 | `(i32 i32 i32 i32) -> ()` |
| `x4l8` | func | 1039 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `FamR` | func | 2675 | `(i32 i32) -> (i32)` |
| `jhFk` | func | 1419 | `(i32 i32 i32 i32) -> (i32)` |
| `zCPq` | func | 3450 | `(i32) -> (i32 i32)` |
| `wjpv` | func | 848 | `(i32) -> (i32)` |
| `NyK3` | func | 2878 | `(i32) -> (i32)` |
| `z8TW` | func | 2870 | `(i32 i32) -> (i32)` |
| `pkk5` | func | 2173 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `KhOh` | func | 3449 | `(i32) -> (i32 i32)` |
| `RZV3` | func | 2677 | `(i32 i32) -> (i32)` |
| `kFiI` | func | 3176 | `(i32) -> (i32)` |
| `avB3` | func | 3467 | `() -> (i32 i32)` |
| `EMyF` | func | 2377 | `(i32 i32) -> (i32)` |
| `lZi0` | func | 892 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `NtE8` | func | 2763 | `(i32) -> (i32)` |
| `uNsv` | func | 1540 | `(i32 i32) -> (i32)` |
| `OR06` | func | 3056 | `(i32 i32) -> ()` |
| `cw7L` | func | 3441 | `(i32 i32) -> (i32 i32)` |
| `mYF5` | func | 3621 | `() -> (f64)` |
| `gSBn` | func | 1892 | `(i32 i32 i32 i32) -> (i32)` |
| `X6hS` | func | 2967 | `(i32 i32) -> ()` |
| `vPez` | func | 3454 | `(i32) -> (i32 i32)` |
| `QNRV` | func | 3193 | `(i32) -> (i32)` |
| `Dzmj` | func | 1303 | `(i32 i32) -> (i32)` |
| `tpjJ` | func | 2731 | `(i32 i32 i32 i32) -> (i32)` |
| `vuZM` | global | 2 | `` |
| `GTCy` | func | 2842 | `(i32) -> (i32)` |
| `oW7R` | func | 2879 | `(i32) -> (i32)` |
| `PyqP` | func | 3041 | `(i32 i32) -> ()` |
| `TPlB` | global | 1 | `` |
| `czOS` | func | 3375 | `() -> ()` |
| `JDVS` | func | 3429 | `(i32 i32 i32) -> (i32 i32)` |
| `BFeB` | func | 2247 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `voLL` | func | 3438 | `(i32 i32) -> (i32 i32)` |
| `tS5z` | func | 2426 | `(i32) -> (i32)` |
| `TTww` | func | 1040 | `(i32 i32) -> (i32)` |
| `IZYe` | func | 2676 | `(i32 i32) -> (i32)` |
| `FUHk` | func | 909 | `(i32 i32 i32) -> (i32)` |
| `TmdY` | func | 3664 | `(i32) -> ()` |
| `u5qH` | func | 3437 | `(i32 i32) -> (i32 i32)` |
| `JN6b` | func | 2820 | `(i32 i32) -> ()` |
| `yGi1` | func | 2871 | `(i32 i32) -> (i32)` |
| `YZEN` | func | 1664 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `x4x1` | func | 2821 | `(i32) -> (i32)` |
| `anKG` | func | 1498 | `(i32) -> (i32)` |
| `UucS` | func | 3439 | `(i32 i32) -> (i32 i32)` |
| `Q0Sb` | func | 2147 | `(i32 i32 f64 f64 f64) -> ()` |
| `vUvN` | func | 2880 | `(i32) -> (i32)` |
| `jPlO` | func | 2121 | `(i32 i32 i32 i32) -> (i32)` |
| `Vnwu` | func | 824 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `E0kZ` | func | 3409 | `(i32 i32) -> ()` |
| `ZumF` | func | 2715 | `(i32 i32) -> (i32)` |
| `oINu` | func | 1676 | `(i32) -> (i32)` |
| `yz8V` | func | 2005 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rS5c` | func | 1512 | `(i32 i32) -> (i32)` |
| `oKok` | func | 2860 | `(i32 i32) -> ()` |
| `rS2z` | func | 2588 | `(i32 i32) -> ()` |
| `pfCB` | func | 554 | `(i32 f64 i32) -> (i32)` |
| `kKIt` | func | 1059 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `AfZs` | func | 2316 | `(i32 f64) -> (i32)` |
| `CzLx` | func | 2835 | `(i32) -> (i32)` |
| `lhtp` | func | 1451 | `(i32 i32) -> (i32)` |
| `GnlW` | func | 2501 | `(i32 i32) -> (i32)` |
| `VJau` | func | 3492 | `(i32 i32 i32 i32) -> ()` |
| `xvug` | func | 703 | `(i32 i32 i32) -> (i32)` |
| `qbvM` | func | 765 | `(i32 i32) -> (i32)` |
| `U9c2` | func | 2838 | `(i32) -> (i32)` |
| `DMri` | func | 1612 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `qW8x` | func | 858 | `(i32 i32) -> (i32)` |
| `PxO5` | func | 1606 | `(i32 f64 f64) -> (i32)` |
| `kUIQ` | func | 1605 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `gEkk` | func | 2836 | `(i32) -> (i32)` |
| `sZCl` | func | 3204 | `(i32) -> (i32)` |
| `ZK8S` | func | 1717 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mF29` | func | 3627 | `(i32) -> ()` |
| `TOyx` | func | 1922 | `(i32) -> ()` |
| `QKQe` | func | 2837 | `(i32) -> (i32)` |
| `dgul` | func | 2861 | `(i32) -> (i32)` |
| `yOhH` | func | 2653 | `(i32 i32 i32 i32) -> ()` |
| `nTuy` | func | 2855 | `(i32) -> ()` |
| `CsCk` | func | 3653 | `() -> (i32)` |
| `Uld3` | func | 3649 | `(f64) -> (f64)` |
| `Z1De` | func | 3468 | `() -> (i32 i32)` |
| `HbqW` | func | 2248 | `(i32 i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 871 · max 871
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2370896, `i32` = i32.const 2371812

## Functions

- 3,270 bodies · 4,572,654 code bytes · avg 1.4 KB
- instruction scan: 3,270 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 180 |
| <= 64 bytes | 116 |
| <= 128 bytes | 293 |
| <= 256 bytes | 430 |
| <= 512 bytes | 755 |
| <= 1024 bytes | 666 |
| <= 2048 bytes | 452 |
| <= 4096 bytes | 197 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,836 | 89,814 | local.get×26475, i32.const×9917, i32.load×5726, local.set×4936, local.tee×4623 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 146 | 108,526 | 52,395 | local.get×14789, i32.const×6188, i32.add×3114, local.set×2964, i32.load×2903 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 97,314 | 43,330 | local.get×13085, i32.const×5298, local.set×2363, i32.load×2028, i32.add×1996 |
| 3 | `(i32 i32 i32) -> ()` | 67 | 35,400 | 15,797 | local.get×4508, i32.const×2173, i32.load×974, i32.add×731, local.tee×705 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,993 | 19,823 | local.get×5161, i32.const×2297, local.tee×1170, i32.add×1058, local.set×1022 |
| 6 | `(i32 i32) -> ()` | 101 | 32,974 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 28,485 | 13,413 | local.get×3876, i32.const×1663, local.set×799, br_if×581, i32.load×566 |
| 8 | `(i32 i32) -> ()` | 92 | 25,553 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 13 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 121 | 23,917 | 9,002 | local.get×3320, i32.const×1069, i64.store×927, i32.store×719, i64.const×559 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 23 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 48 | `(i32 i32 i32 i32) -> (i32)` | 171 | 34,773 | 15,586 | local.get×4503, i32.const×1743, local.set×880, i32.load×758, br_if×709 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,008 | 14,584 | local.get×4175, i32.const×2090, i32.add×840, local.set×823, end×645 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 221 | `(i32 i32) -> ()` | 10 | 34,647 | 16,729 | local.get×5925, i32.load×1629, i32.const×1255, end×1058, i32.add×949 |
| 245 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 790 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1082 | `(i32 i32) -> (i32)` | 58 | 24,228 | 9,513 | local.get×2938, i32.const×1133, i64.store×653, local.set×453, i32.load×435 |
| 1769 | `(i32 i32) -> (i32)` | 181 | 54,670 | 19,724 | local.get×6592, i32.const×2538, i64.store×1970, i64.load×1094, i64.const×1091 |
| 2213 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2910 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 3212 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3234 | `(i32 i32) -> ()` | 146 | 34,377 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
| `local.get` | 612,072 |
| `i32.const` | 257,100 |
| `local.tee` | 111,559 |
| `local.set` | 107,681 |
| `i32.load` | 104,222 |
| `i32.add` | 97,766 |
| `end` | 89,379 |
| `br_if` | 71,998 |
| `i32.store` | 52,361 |
| `block` | 41,915 |
| `i64.store` | 37,620 |
| `i64.const` | 35,582 |
| `call` | 34,362 |
| `if` | 34,319 |
| `i64.load` | 27,793 |
| `i32.sub` | 27,235 |
| `br` | 26,155 |
| `i32.eqz` | 21,713 |
| `select` | 19,204 |
| `i32.and` | 18,614 |
| `i32.load8_u` | 18,286 |
| `i32.shl` | 17,995 |
| `i32.ne` | 17,812 |
| `i32.eq` | 15,719 |
| `i32.store8` | 15,119 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,270/3,270 (degraded: 0)
