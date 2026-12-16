# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `awn0ps.888c7eee` · analyzed 2026-12-17T02:47:01+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.094aaab72efa312f5353.wasm
> 5,301,440 bytes (5.1 MB) · sha256 `5f86128f25138d73…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,300,701 → 5,301,440 bytes (+739)
- data bytes 879,464 → 880,203
- name-section module id `1f1461ecc17c6a4d.11300` → `f421d16d8e74fa05.11300` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/176 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,128 / 286 |
| Exports / imports | 176 / 287 |
| Code bytes (function bodies) | 4,369,438 (4.2 MB) |
| Total local variables | 33,325 |
| Instructions (scanable bodies) | 2,047,038 |
| Data segments / bytes | 4,293 / 880,203 |
| Element segments / entries | 1 / 781 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `f421d16d8e74fa05.11300` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,614 | 188 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,190 | 3128 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,409 | 176 |
| 9 | element | 1,569 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,375,196 | 3128 |
| 11 | data | 914,908 | 4293 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `r4HZ.XL0b` | memory | `[128..14648]` |
| 0 | `r4HZ.kJ15` | func | `(i32) -> (f64)` |
| 1 | `r4HZ.EWjO` | func | `(i32) -> (i32)` |
| 2 | `r4HZ.gg2O` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `r4HZ.X4Uc` | func | `(i32) -> (i32)` |
| 4 | `r4HZ.eioY` | func | `(i32) -> ()` |
| 5 | `r4HZ.gm3F` | func | `(i32 i32) -> ()` |
| 6 | `r4HZ.Bq7A` | func | `(i32 i32) -> ()` |
| 7 | `r4HZ.klxI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `r4HZ.yayf` | func | `(i32 i32) -> (i32)` |
| 9 | `r4HZ.YA9z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `r4HZ.jU0n` | func | `(i32 i32) -> (i32)` |
| 11 | `r4HZ.Zmks` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `r4HZ.zFeI` | func | `(i32) -> (i32)` |
| 13 | `r4HZ.l5Ey` | func | `(i32 i32) -> (i32)` |
| 14 | `r4HZ.Of29` | func | `(i32 i32) -> (i32)` |
| 15 | `r4HZ.NmGl` | func | `(i32 i32) -> ()` |
| 16 | `r4HZ.fAWo` | func | `(i32) -> (i32)` |
| 17 | `r4HZ.egNR` | func | `(i32) -> (i32)` |
| 18 | `r4HZ.T7yp` | func | `(i32) -> (i32)` |
| 19 | `r4HZ.jQJ3` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `r4HZ.dRkF` | func | `(i32) -> ()` |
| 21 | `r4HZ.gd9Z` | func | `(i32 i32) -> ()` |
| 22 | `r4HZ.JwAt` | func | `(i32 i32) -> ()` |
| 23 | `r4HZ.UPSq` | func | `(i32 i32) -> (i32)` |
| 24 | `r4HZ.sAy0` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `r4HZ.f1V5` | func | `(i32) -> (i32)` |
| 26 | `r4HZ.eHir` | func | `() -> (f64)` |
| 27 | `r4HZ.vPyV` | func | `(i32 i32) -> ()` |
| 28 | `r4HZ.v3HA` | func | `(i32) -> (i32)` |
| 29 | `r4HZ.xM6c` | func | `(i32) -> (i32)` |
| 30 | `r4HZ.s8C5` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `r4HZ.XF2s` | func | `(i32) -> (i32)` |
| 32 | `r4HZ.UnOk` | func | `(i32) -> (i32)` |
| 33 | `r4HZ.GEZl` | func | `(i32) -> (i32)` |
| 34 | `r4HZ.nIs5` | func | `(i32 i32) -> (i32)` |
| 35 | `r4HZ.hMW2` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `r4HZ.Te83` | func | `(i32) -> (i32)` |
| 37 | `r4HZ.cEo9` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `r4HZ.ArcQ` | func | `(i32) -> (i32)` |
| 39 | `r4HZ.ff0v` | func | `(i32 i32) -> ()` |
| 40 | `r4HZ.ctLi` | func | `(i32 i32) -> (i32)` |
| 41 | `r4HZ.Z1uE` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `r4HZ.JjhI` | func | `(i32) -> (i32)` |
| 43 | `r4HZ.ip6E` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `r4HZ.YIBm` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `r4HZ.hhwn` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `r4HZ.qx9V` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `r4HZ.fb9I` | func | `() -> (i32)` |
| 48 | `r4HZ.iDki` | func | `(i32) -> ()` |
| 49 | `r4HZ.MEju` | func | `(i32 i32 i32) -> ()` |
| 50 | `r4HZ.t1pm` | func | `(i32 i32) -> ()` |
| 51 | `r4HZ.RKVa` | func | `(i32 i32) -> ()` |
| 52 | `r4HZ.V35v` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `r4HZ.U72a` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `r4HZ.ZmiA` | func | `(i32 f32 f32) -> ()` |
| 55 | `r4HZ.fLta` | func | `(i32 f32 f32) -> ()` |
| 56 | `r4HZ.tgMK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `r4HZ.IBPS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `r4HZ.SlvV` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `r4HZ.ORuY` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `r4HZ.KODb` | func | `(i32 i32 i32) -> ()` |
| 61 | `r4HZ.JA8D` | func | `(i32 i32 i32) -> ()` |
| 62 | `r4HZ.NlY3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `r4HZ.qF3X` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `r4HZ.VpNh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `r4HZ.HOxG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `r4HZ.vk06` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `r4HZ.BbCW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `r4HZ.jBnE` | func | `(i32) -> (i32)` |
| 69 | `r4HZ.oFJG` | func | `(i32) -> ()` |
| 70 | `r4HZ.Fyay` | func | `(i32) -> (i32)` |
| 71 | `r4HZ.Gr7Y` | func | `(i32 i32) -> (i32)` |
| 72 | `r4HZ.iE2k` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `r4HZ.GOqI` | func | `(i32 i32 i32) -> ()` |
| 74 | `r4HZ.BDCT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `r4HZ.Wuk1` | func | `() -> (f64)` |
| 76 | `r4HZ.mTXF` | func | `() -> (f64)` |
| 77 | `r4HZ.iJyw` | func | `(i32 i32) -> ()` |
| 78 | `r4HZ.ahb9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `r4HZ.CyB7` | func | `(i32 i32 i32) -> ()` |
| 80 | `r4HZ.ovVh` | func | `(i32 i32 i32) -> ()` |
| 81 | `r4HZ.qPtt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `r4HZ.L9yH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `r4HZ.uamr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `r4HZ.HGFz` | func | `(i32 i32) -> ()` |
| 85 | `r4HZ.S9hh` | func | `(i32 i32) -> ()` |
| 86 | `r4HZ.uWBK` | func | `(i32 i32 i32) -> ()` |
| 87 | `r4HZ.Vf0h` | func | `(i32 i32 i32) -> ()` |
| 88 | `r4HZ.M41b` | func | `(i32) -> (i32)` |
| 89 | `r4HZ.ji3P` | func | `(i32 i32) -> ()` |
| 90 | `r4HZ.EwXG` | func | `(i32 i32) -> ()` |
| 91 | `r4HZ.Vdkg` | func | `(i32 i32 i32) -> ()` |
| 92 | `r4HZ.tQjQ` | func | `(i32 i32 i32) -> ()` |
| 93 | `r4HZ.dqFz` | func | `(i32) -> (i32)` |
| 94 | `r4HZ.Qg9f` | func | `(i32) -> (i32)` |
| 95 | `r4HZ.Uyxa` | func | `(i32 i32) -> (i32)` |
| 96 | `r4HZ.KAft` | func | `(i32 i32) -> (i32)` |
| 97 | `r4HZ.Q84A` | func | `(i32 i32) -> ()` |
| 98 | `r4HZ.BGjY` | func | `(i32 i32) -> ()` |
| 99 | `r4HZ.eikB` | func | `(i32 i32 i32) -> ()` |
| 100 | `r4HZ.LhzQ` | func | `(i32 i32 i32) -> ()` |
| 101 | `r4HZ.TTdI` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `r4HZ.rG76` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `r4HZ.WYx0` | func | `(i32 i32 f32) -> ()` |
| 104 | `r4HZ.ZtG4` | func | `(i32 i32 f32) -> ()` |
| 105 | `r4HZ.YkXq` | func | `(i32 i32 i32) -> ()` |
| 106 | `r4HZ.y2hB` | func | `(i32 i32 i32) -> ()` |
| 107 | `r4HZ.qPz9` | func | `(i32 i32 i32) -> ()` |
| 108 | `r4HZ.jWZL` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `r4HZ.iFW2` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `r4HZ.Pv97` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `r4HZ.gZzN` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `r4HZ.CQMV` | func | `(i32 i32) -> ()` |
| 113 | `r4HZ.VOa2` | func | `(i32 i32) -> ()` |
| 114 | `r4HZ.eoYJ` | func | `(i32 i32) -> ()` |
| 115 | `r4HZ.mCpL` | func | `(i32 i32) -> ()` |
| 116 | `r4HZ.WS0f` | func | `(i32) -> (i32)` |
| 117 | `r4HZ.q5t5` | func | `(i32) -> (i32)` |
| 118 | `r4HZ.NIXf` | func | `(i32) -> (i32)` |
| 119 | `r4HZ.w0L4` | func | `(i32) -> (i32)` |
| 120 | `r4HZ.BF2s` | func | `(i32 i32) -> ()` |
| 121 | `r4HZ.g8bf` | func | `(i32 i32) -> ()` |
| 122 | `r4HZ.rQya` | func | `(i32 i32) -> ()` |
| 123 | `r4HZ.djHe` | func | `(i32 i32) -> ()` |
| 124 | `r4HZ.ekRa` | func | `(i32 i32) -> (i32)` |
| 125 | `r4HZ.KVdZ` | func | `(i32 i32) -> (i32)` |
| 126 | `r4HZ.K5a9` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `r4HZ.RlOB` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `r4HZ.it9a` | func | `(i32) -> (i32)` |
| 129 | `r4HZ.RyUz` | func | `(i32) -> (i32)` |
| 130 | `r4HZ.hODp` | func | `(i32 i32) -> ()` |
| 131 | `r4HZ.O4i1` | func | `(i32 i32) -> ()` |
| 132 | `r4HZ.gLrT` | func | `(i32) -> (i32)` |
| 133 | `r4HZ.gyX6` | func | `(i32) -> (i32)` |
| 134 | `r4HZ.AsQd` | func | `(i32) -> (i32)` |
| 135 | `r4HZ.yGko` | func | `(i32 i32) -> ()` |
| 136 | `r4HZ.uxGm` | func | `(i32 i32) -> ()` |
| 137 | `r4HZ.GqSV` | func | `(i32 i32 i32) -> ()` |
| 138 | `r4HZ.zH6f` | func | `(i32 i32 i32) -> ()` |
| 139 | `r4HZ.Gxka` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `r4HZ.gypj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `r4HZ.BfNZ` | func | `(i32 i32) -> ()` |
| 142 | `r4HZ.j7ig` | func | `(i32 i32 i32) -> ()` |
| 143 | `r4HZ.PA6e` | func | `(i32 i32 i32) -> ()` |
| 144 | `r4HZ.JGNg` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `r4HZ.PXzX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `r4HZ.cn6q` | func | `(i32 i32 i32) -> ()` |
| 147 | `r4HZ.tOWB` | func | `(i32 i32 i32) -> ()` |
| 148 | `r4HZ.CXXL` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `r4HZ.gIfT` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `r4HZ.u4vP` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `r4HZ.puM7` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `r4HZ.aZ3Q` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `r4HZ.uC3L` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `r4HZ.FSXE` | func | `(i32) -> (i32)` |
| 155 | `r4HZ.FCTL` | func | `(i32) -> (i32)` |
| 156 | `r4HZ.decc` | func | `(i32) -> (i32)` |
| 157 | `r4HZ.W1gM` | func | `(i32) -> (i32)` |
| 158 | `r4HZ.wG04` | func | `() -> (i32)` |
| 159 | `r4HZ.Yjb2` | func | `() -> (i32)` |
| 160 | `r4HZ.Bb14` | func | `() -> (i32)` |
| 161 | `r4HZ.G4sp` | func | `() -> (i32)` |
| 162 | `r4HZ.B1ji` | func | `(i32 i32) -> (i32)` |
| 163 | `r4HZ.UoXW` | func | `(i32) -> ()` |
| 164 | `r4HZ.WbBm` | func | `(i32 i32) -> (i32)` |
| 165 | `r4HZ.wyoS` | func | `(i32) -> (i32)` |
| 166 | `r4HZ.oY5y` | func | `(i32) -> (i32)` |
| 167 | `r4HZ.jpUK` | func | `(i32 i32) -> ()` |
| 168 | `r4HZ.KvpS` | func | `(i32) -> (i32)` |
| 169 | `r4HZ.jiup` | func | `(i32 i32) -> ()` |
| 170 | `r4HZ.D2V7` | func | `(i32) -> (i32)` |
| 171 | `r4HZ.bAIP` | func | `(i32) -> (i32)` |
| 172 | `r4HZ.FBpq` | func | `(i32) -> ()` |
| 173 | `r4HZ.lXQH` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `r4HZ.Kwhy` | func | `(i32) -> (i32)` |
| 175 | `r4HZ.STwH` | func | `(i32) -> (i32)` |
| 176 | `r4HZ.Uiry` | func | `(i32 i32) -> (i32)` |
| 177 | `r4HZ.FJDK` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `r4HZ.mBhF` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `r4HZ.jR71` | func | `(i32) -> (i32)` |
| 180 | `r4HZ.lEp1` | func | `(i32) -> (i32)` |
| 181 | `r4HZ.yakZ` | func | `(i32) -> (i32)` |
| 182 | `r4HZ.FGOA` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `r4HZ.LqVl` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `r4HZ.ujXR` | func | `(i32 i32) -> ()` |
| 185 | `r4HZ.hQcW` | func | `(i32 i32 i32) -> ()` |
| 186 | `r4HZ.waKJ` | func | `(i32 i32) -> ()` |
| 187 | `r4HZ.NHEo` | func | `(i32 i32 i32) -> ()` |
| 188 | `r4HZ.e83h` | func | `(i32) -> ()` |
| 189 | `r4HZ.OaOn` | func | `(i32 i32) -> ()` |
| 190 | `r4HZ.qzTn` | func | `(i32 i32) -> ()` |
| 191 | `r4HZ.osbi` | func | `(i32 i32) -> ()` |
| 192 | `r4HZ.tWvp` | func | `(i32 i32) -> ()` |
| 193 | `r4HZ.wOY0` | func | `(i32) -> (i32)` |
| 194 | `r4HZ.VOAY` | func | `(i32 i32) -> (i32)` |
| 195 | `r4HZ.gYbR` | func | `(i32) -> ()` |
| 196 | `r4HZ.ETAl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `r4HZ.S5bQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `r4HZ.YTfy` | func | `(i32 i32) -> ()` |
| 199 | `r4HZ.aKqG` | func | `(i32 i32) -> ()` |
| 200 | `r4HZ.LpFf` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `r4HZ.eULd` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `r4HZ.z9fr` | func | `(i32 f32) -> ()` |
| 203 | `r4HZ.Fnfc` | func | `(i32 f32) -> ()` |
| 204 | `r4HZ.A4zY` | func | `(i32 i32) -> ()` |
| 205 | `r4HZ.xsZe` | func | `(i32 i32) -> ()` |
| 206 | `r4HZ.jYkv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `r4HZ.uhtT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `r4HZ.QHKE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `r4HZ.ejQu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `r4HZ.sMsq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `r4HZ.IZHr` | func | `(i32) -> (i32)` |
| 212 | `r4HZ.spcR` | func | `(i32) -> (i32)` |
| 213 | `r4HZ.QjZI` | func | `(i32 i32 i32) -> ()` |
| 214 | `r4HZ.If8E` | func | `(i32 i32 i32) -> ()` |
| 215 | `r4HZ.GJ3A` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `r4HZ.qyJn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `r4HZ.KJe4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `r4HZ.ZPf8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `r4HZ.Amyu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `r4HZ.QJCK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `r4HZ.DEsW` | func | `(i32 i32) -> ()` |
| 222 | `r4HZ.qHi0` | func | `(i32 i32) -> ()` |
| 223 | `r4HZ.lZrv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `r4HZ.xPFZ` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `r4HZ.Qd5s` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `r4HZ.SfNY` | func | `(i32 i32) -> ()` |
| 227 | `r4HZ.rh8R` | func | `(i32 i32) -> ()` |
| 228 | `r4HZ.PefC` | func | `(i32 i32 i32) -> (i32)` |
| 229 | `r4HZ.AeAm` | func | `(i32) -> (i32)` |
| 230 | `r4HZ.sfsC` | func | `(i32) -> (i32)` |
| 231 | `r4HZ.sIGS` | func | `(i32 i32) -> ()` |
| 232 | `r4HZ.BdNy` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `r4HZ.shYZ` | func | `(i32 i32) -> ()` |
| 234 | `r4HZ.UwaL` | func | `(i32 i32) -> ()` |
| 235 | `r4HZ.hunQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `r4HZ.GAjl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 237 | `r4HZ.M1ye` | func | `(i32 i32 i32) -> ()` |
| 238 | `r4HZ.EQj6` | func | `(i32 i32 i32) -> ()` |
| 239 | `r4HZ.WgNd` | func | `(i32 i32) -> ()` |
| 240 | `r4HZ.oNzH` | func | `(i32 i32) -> ()` |
| 241 | `r4HZ.b2bJ` | func | `(i32 i32) -> ()` |
| 242 | `r4HZ.pgr8` | func | `(i32 i32) -> ()` |
| 243 | `r4HZ.nvTi` | func | `(i32 i32) -> ()` |
| 244 | `r4HZ.N3HS` | func | `(i32 i32) -> ()` |
| 245 | `r4HZ.es68` | func | `(i32 f32 f32) -> ()` |
| 246 | `r4HZ.ww5z` | func | `(i32 f32 f32) -> ()` |
| 247 | `r4HZ.LASj` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `r4HZ.DZld` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `r4HZ.lMLW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `r4HZ.UD5m` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `r4HZ.eAtn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `r4HZ.yQsu` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `r4HZ.EL74` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `r4HZ.z8i8` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `r4HZ.QNJH` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `r4HZ.dMAB` | func | `(i32 i32) -> ()` |
| 257 | `r4HZ.mC7N` | func | `(i32 i32) -> ()` |
| 258 | `r4HZ.f9dD` | func | `(i32 i32) -> ()` |
| 259 | `r4HZ.eCbz` | func | `(i32 i32) -> ()` |
| 260 | `r4HZ.gpvg` | func | `(i32 i32) -> ()` |
| 261 | `r4HZ.lQ40` | func | `(i32 i32) -> ()` |
| 262 | `r4HZ.rW43` | func | `(i32 i32) -> ()` |
| 263 | `r4HZ.XV8Q` | func | `(i32 i32) -> ()` |
| 264 | `r4HZ.P2jp` | func | `(i32) -> (i32)` |
| 265 | `r4HZ.XHHq` | func | `(i32) -> (i32)` |
| 266 | `r4HZ.XZRL` | func | `(i32) -> (i32)` |
| 267 | `r4HZ.FeE0` | func | `(i32) -> (i32)` |
| 268 | `r4HZ.pB4J` | func | `(i32) -> ()` |
| 269 | `r4HZ.bp1w` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `r4HZ.Xuyn` | func | `(i32) -> ()` |
| 271 | `r4HZ.aEcR` | func | `(i32) -> (i32)` |
| 272 | `r4HZ.juC2` | func | `(i32) -> (i32)` |
| 273 | `r4HZ.LCdc` | func | `(i32 i32) -> ()` |
| 274 | `r4HZ.jYF7` | func | `(i32) -> ()` |
| 275 | `r4HZ.zb7n` | func | `(i32 i32) -> ()` |
| 276 | `r4HZ.ZloH` | func | `(i32) -> (i32)` |
| 277 | `r4HZ.I3Zn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `r4HZ.LZ5F` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `r4HZ.nIx6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `r4HZ.BloQ` | func | `(i32 i32) -> (i32)` |
| 281 | `r4HZ.jiXu` | func | `(i32 i32) -> (i32)` |
| 282 | `r4HZ.zYen` | func | `(i32 i32) -> (i32)` |
| 283 | `r4HZ.eRdA` | func | `(f64) -> (i32)` |
| 284 | `r4HZ.Tx2o` | func | `(i32 i32) -> (i32)` |
| 285 | `r4HZ.CVKf` | func | `(i32 i32) -> (i32)` |

## Exports

176 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `vl7f` | func | 2661 | `(i32 i32) -> ()` |
| `tNjr` | func | 1685 | `(i32 f64 f64 f64) -> (i32)` |
| `hdCH` | func | 1162 | `(i32 i32) -> (i32)` |
| `PkDU` | func | 3023 | `(i32) -> (i32)` |
| `jQHY` | func | 3199 | `(i32 i32 i32) -> (i32 i32)` |
| `k8ZJ` | func | 885 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `g583` | func | 3207 | `(i32 i32) -> (i32 i32)` |
| `G9F9` | func | 2179 | `(i32 i32) -> ()` |
| `O96P` | func | 2261 | `(i32) -> (i32)` |
| `aJcU` | func | 2657 | `(i32) -> ()` |
| `UkXg` | func | 1515 | `() -> (i32)` |
| `xaM7` | func | 3206 | `(i32 i32) -> (i32 i32)` |
| `Dsl7` | func | 3210 | `(i32 i32) -> (i32 i32)` |
| `brfK` | func | 3379 | `(i32) -> ()` |
| `oOVP` | func | 1274 | `(i32 i32 i32 i32) -> (i32)` |
| `sXYI` | func | 2498 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `pB7k` | func | 1842 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tGmX` | func | 3253 | `(i32 i32 i32 i32) -> ()` |
| `wdTm` | func | 2417 | `(i32 f64) -> (i32)` |
| `O8xO` | func | 1614 | `(i32 i32 i32) -> (i32)` |
| `lWjd` | func | 2180 | `(i32 i32) -> (i32)` |
| `v6TZ` | func | 1681 | `(i32 i32) -> ()` |
| `d8J8` | func | 2003 | `(i32) -> ()` |
| `tDIU` | func | 3229 | `() -> (i32 i32)` |
| `a1QU` | func | 2643 | `(i32) -> (i32)` |
| `ilSP` | func | 691 | `(i32 i32) -> (i32)` |
| `ZTgs` | func | 2157 | `(i32 f64 f64 f64) -> (i32)` |
| `pU02` | func | 1476 | `(i32 i32) -> (i32)` |
| `Di6T` | func | 927 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `d5GL` | func | 647 | `(i32 i32) -> (i32)` |
| `xPRA` | func | 2503 | `(i32 i32) -> (i32)` |
| `i4vf` | func | 1604 | `(i32 f64) -> (f64)` |
| `vwSa` | func | 2978 | `(i32) -> (i32)` |
| `iCPV` | func | 2577 | `(i32) -> (i32)` |
| `ZY21` | func | 2999 | `(i32) -> ()` |
| `km2i` | func | 1273 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `JRxW` | func | 2658 | `(i32 i32 i32) -> (i32)` |
| `Rbwb` | func | 2662 | `(i32) -> (i32)` |
| `Po6N` | func | 2649 | `(i32) -> (i32)` |
| `eQH2` | func | 2642 | `(i32) -> (i32)` |
| `xw41` | func | 2113 | `(i32 i32) -> ()` |
| `cfYL` | func | 2071 | `(i32) -> (i32)` |
| `TJFW` | func | 703 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `AD1v` | func | 3218 | `(i32) -> (i32 i32)` |
| `y1cT` | func | 1352 | `(i32) -> (i32)` |
| `KKaz` | func | 2713 | `(i32 i32) -> ()` |
| `MXDz` | func | 3389 | `() -> (i32)` |
| `Q6Xv` | func | 3209 | `(i32 i32) -> (i32 i32)` |
| `oHIC` | func | 2354 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wVq5` | func | 943 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `mAF3` | func | 1587 | `(i32 i32) -> (i32)` |
| `hv8m` | func | 2299 | `(i32 i32) -> (i32)` |
| `yQpx` | func | 2682 | `(i32) -> (i32)` |
| `IMnG` | func | 1927 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `hbeb` | func | 902 | `(i32 i32) -> (i32)` |
| `gkdR` | func | 3169 | `(i32 i32) -> (i32)` |
| `jt5V` | func | 766 | `(i32 i32 i32 i32) -> (i32)` |
| `F15W` | func | 1564 | `(i32 i32 i32 i32) -> (i32)` |
| `K5KH` | func | 2688 | `() -> (i32)` |
| `G1gS` | func | 1454 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `uqvK` | func | 2684 | `(i32 i32) -> ()` |
| `fkjq` | func | 3218 | `(i32) -> (i32 i32)` |
| `uMgy` | func | 3216 | `(i32) -> (i32 i32)` |
| `UIgz` | func | 2053 | `(i32) -> (i32)` |
| `DtGx` | func | 1757 | `(i32) -> ()` |
| `UPLz` | func | 3208 | `(i32 i32) -> (i32 i32)` |
| `Wez8` | func | 3378 | `(i32) -> (i32)` |
| `ofEF` | func | 1455 | `(i32 f64 f64) -> (i32)` |
| `IL2O` | func | 3230 | `() -> (i32 i32)` |
| `kUvb` | func | 3316 | `(i32 i32 i32) -> ()` |
| `XABR` | func | 1669 | `(i32 i32) -> (i32)` |
| `cTL9` | func | 2646 | `(i32) -> (i32)` |
| `Iq2c` | func | 2641 | `(i32) -> (f64)` |
| `lRSn` | func | 3332 | `(i32) -> ()` |
| `XMxU` | func | 3211 | `(i32 i32) -> (i32 i32)` |
| `UNto` | func | 2644 | `(i32) -> (i32)` |
| `Cfl2` | func | 3217 | `(i32) -> (i32 i32)` |
| `axg9` | func | 728 | `(i32) -> (i32)` |
| `WbWW` | func | 3288 | `() -> (i32)` |
| `jMDE` | func | 2850 | `(i32 i32) -> ()` |
| `rzAY` | func | 1410 | `(i32 i32 i32) -> (i32)` |
| `ZNQJ` | func | 2555 | `(i32) -> (f64)` |
| `KMRx` | func | 2627 | `(i32) -> (i32)` |
| `p4X6` | func | 1977 | `(i32 i32) -> ()` |
| `vvTU` | func | 2958 | `(i32) -> (i32)` |
| `g2Wj` | func | 2672 | `(i32 i32) -> (i32)` |
| `kGjF` | func | 2838 | `(i32 i32) -> ()` |
| `WUnR` | func | 2671 | `(i32) -> (i32)` |
| `SAX8` | func | 727 | `(f64) -> (f64)` |
| `qosG` | func | 2504 | `(i32 i32) -> (i32)` |
| `Cbos` | func | 2673 | `(i32 i32) -> (i32)` |
| `wArl` | func | 2141 | `(i32 f64) -> (i32)` |
| `Y4yg` | func | 1479 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `MgpD` | func | 1363 | `(i32) -> ()` |
| `n9Sk` | func | 1970 | `(i32 i32 f64 f64 f64) -> ()` |
| `W1pe` | func | 2766 | `(i32 i32) -> ()` |
| `jnMB` | func | 2445 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `KEXe` | func | 789 | `(i32 i32 i32) -> (i32)` |
| `wTQQ` | func | 3231 | `() -> (i32 i32)` |
| `Rmtc` | func | 2852 | `(i32 i32 i32) -> (i32)` |
| `fgsl` | func | 968 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pp8g` | func | 3373 | `() -> (f64)` |
| `bmVg` | func | 1727 | `(i32 i32 i32 i32) -> (i32)` |
| `fO0e` | func | 3403 | `() -> (i32)` |
| `tebq` | func | 1637 | `(i32 i32 i32 i32) -> (i32)` |
| `ocgo` | func | 1519 | `(i32) -> (i32)` |
| `FQcn` | func | 1656 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eFYs` | func | 2287 | `(i32 f64) -> (i32)` |
| `FquU` | func | 2683 | `(i32) -> (i32)` |
| `GJqx` | func | 1394 | `(i32 i32) -> (i32)` |
| `o6SN` | func | 1558 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ksZP` | func | 928 | `(i32 i32) -> (i32)` |
| `KU4i` | func | 1601 | `(i32 i32) -> (i32)` |
| `TPyO` | func | 2416 | `(i32 i32) -> ()` |
| `pHbR` | func | 2072 | `(i32 i32 i32 i32) -> ()` |
| `YHrs` | func | 3181 | `(i32 i32) -> ()` |
| `jsDt` | func | 1910 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `s9bu` | func | 2626 | `(i32 i32) -> ()` |
| `NPys` | func | 1460 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `C5bW` | func | 1836 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `S2Mc` | func | 3323 | `(i32) -> ()` |
| `dgMJ` | func | 3219 | `(i32) -> (i32 i32)` |
| `P1c0` | func | 1571 | `(i32 i32) -> (i32)` |
| `t7Da` | func | 1797 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `JFIn` | func | 3261 | `(i32 i32 i32) -> ()` |
| `r8M5` | func | 2964 | `(i32) -> (i32)` |
| `FTjW` | func | 1600 | `(i32 i32) -> (i32)` |
| `In6X` | func | 2656 | `(i32 i32) -> ()` |
| `zBON` | func | 2330 | `(i32 i32) -> (i32)` |
| `K1TX` | func | 1921 | `() -> (i32)` |
| `dCMW` | func | 2648 | `(i32) -> (i32)` |
| `Euxk` | func | 2480 | `(i32 i32 i32 i32) -> ()` |
| `lst8` | func | 2727 | `(i32) -> ()` |
| `oMTx` | func | 2449 | `(i32 i32) -> ()` |
| `Defe` | func | 2659 | `(i32) -> (i32)` |
| `AHEi` | func | 3404 | `() -> (i32)` |
| `Lq9p` | func | 2647 | `(i32) -> (i32)` |
| `aBIe` | func | 738 | `(i32 i32) -> (i32)` |
| `pEKk` | func | 3262 | `(i32 i32) -> ()` |
| `FADQ` | func | 1541 | `(i32 i32 i32 i32) -> ()` |
| `wZH6` | func | 1945 | `(i32 i32 i32 i32) -> (i32)` |
| `Bv9G` | func | 2767 | `() -> (i32)` |
| `ZiTv` | global | 1 | `` |
| `BqVM` | func | 1728 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oL6g` | func | 438 | `(i32 f64 i32) -> (i32)` |
| `KxgL` | func | 590 | `(i32 i32 i32) -> (i32)` |
| `u9D0` | func | 2645 | `(i32) -> (i32)` |
| `ymYP` | func | 1308 | `(i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `QUzZ` | func | 2534 | `(i32 i32) -> (i32)` |
| `Ogh6` | func | 2681 | `(i32) -> (i32)` |
| `DR1p` | func | 2650 | `(i32) -> (i32)` |
| `cShW` | func | 2505 | `(i32 i32) -> (i32)` |
| `RpPX` | func | 2660 | `(i32) -> (i32)` |
| `BnsX` | func | 1163 | `(i32 i32) -> ()` |
| `DGSW` | func | 1327 | `(i32 i32 i32) -> (i32)` |
| `RtYh` | global | 2 | `` |
| `AR5q` | func | 1856 | `(i32 i32) -> (i32)` |
| `g8Co` | func | 2988 | `(i32) -> (i32)` |
| `Ouj4` | func | 2502 | `(i32 i32) -> (i32)` |
| `MKHV` | func | 3215 | `(i32) -> (i32 i32)` |
| `r14G` | func | 3391 | `() -> (i32)` |
| `nHaI` | func | 2747 | `(i32) -> ()` |
| `Z4OG` | func | 3324 | `() -> ()` |
| `u1HM` | func | 1990 | `(i32 i32) -> (i32)` |
| `OVkb` | func | 3149 | `() -> ()` |
| `gHyt` | func | 3175 | `(i32 i32 i32 i32) -> (i32)` |
| `nu5h` | func | 2595 | `(i32) -> (i32)` |
| `qNdM` | func | 2548 | `(i32 i32 i32 i32) -> (i32)` |
| `lYrP` | func | 1368 | `(i32 i32) -> (i32)` |
| `QJI5` | func | 3200 | `(i32 i32 i32) -> (i32 i32)` |
| `UnMV` | func | 1997 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `j1O8` | func | 3205 | `(i32 i32) -> (i32 i32)` |
| `ApVl` | func | 1344 | `(i32) -> (i32)` |
| `cyVb` | func | 1511 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `rq5Z` | func | 3334 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 782 · max 782
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2101160, `i32` = i32.const 2101796

## Functions

- 3,128 bodies · 4,369,438 code bytes · avg 1.4 KB
- instruction scan: 3,128 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 168 |
| <= 64 bytes | 107 |
| <= 128 bytes | 265 |
| <= 256 bytes | 399 |
| <= 512 bytes | 750 |
| <= 1024 bytes | 633 |
| <= 2048 bytes | 440 |
| <= 4096 bytes | 195 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 198,964 | 90,058 | local.get×26522, i32.const×9932, i32.load×5675, local.set×4936, local.tee×4652 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 140 | 110,760 | 53,654 | local.get×15016, i32.const×6388, i32.add×3159, local.set×3028, i32.load×2945 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 136 | 65,493 | 29,648 | local.get×8643, i32.const×3723, local.set×1631, i32.add×1443, i32.load×1375 |
| 3 | `(i32 i32) -> ()` | 104 | 35,194 | 16,112 | local.get×4502, i32.const×1528, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,705 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 20,807 | 9,828 | local.get×2451, i32.load×1269, local.tee×1030, i32.const×962, end×697 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,652 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,323 | 9,632 | local.get×2772, i32.const×1174, local.set×558, i32.add×523, i32.load×463 |
| 13 | `(i32 i32 i32) -> ()` | 65 | 19,615 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 20 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 22 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 70 | 32,641 | 15,009 | local.get×4084, i32.const×1861, local.set×808, i32.load×801, i32.add×762 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 212 | `(i32 i32) -> ()` | 10 | 38,908 | 18,804 | local.get×6670, i32.load×1846, i32.const×1382, end×1197, i32.add×1065 |
| 231 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 768 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1704 | `(i32 i32) -> (i32)` | 178 | 56,264 | 20,268 | local.get×6754, i32.const×2621, i64.store×2010, i64.const×1117, i64.load×1108 |
| 2151 | `(i32 i32) -> ()` | 111 | 40,448 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2795 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3074 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3096 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020489f0053-underwatermesh-020581f0043-underwatermesh-020589f0043-underwatermesh-04408040052-underwatermesh-044480
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 583,617 |
| `i32.const` | 244,817 |
| `local.tee` | 106,316 |
| `local.set` | 103,095 |
| `i32.load` | 100,709 |
| `i32.add` | 93,966 |
| `end` | 86,296 |
| `br_if` | 70,589 |
| `i32.store` | 49,773 |
| `block` | 40,521 |
| `i64.store` | 35,044 |
| `i64.const` | 34,821 |
| `if` | 33,048 |
| `call` | 31,957 |
| `i32.sub` | 26,047 |
| `i64.load` | 25,885 |
| `br` | 25,444 |
| `i32.eqz` | 21,506 |
| `i32.and` | 18,238 |
| `select` | 18,212 |
| `i32.shl` | 17,681 |
| `i32.ne` | 17,436 |
| `i32.load8_u` | 17,402 |
| `i32.eq` | 15,541 |
| `i32.store8` | 13,728 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,128/3,128 (degraded: 0)
