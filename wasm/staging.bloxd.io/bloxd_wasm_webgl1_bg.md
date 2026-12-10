# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `usu52f.2792ba6c` · analyzed 2026-12-10T21:20:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.68a800d5563085ba8f1c.wasm
> 5,210,713 bytes (5.0 MB) · sha256 `0d4cf8ca57d26c6a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `3502c0ff9355c270.11165` → `d927bc6ad44468c8.11165` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,083 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,296,617 (4.1 MB) |
| Total local variables | 33,133 |
| Instructions (scanable bodies) | 2,014,213 |
| Data segments / bytes | 4,201 / 863,264 |
| Element segments / entries | 1 / 772 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `d927bc6ad44468c8.11165` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,600 | 186 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,143 | 3083 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,551 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,302,293 | 3083 |
| 11 | data | 897,219 | 4201 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Gbo4.fuUI` | memory | `[128..14648]` |
| 0 | `Gbo4.RGiJ` | func | `(i32) -> (f64)` |
| 1 | `Gbo4.M3LZ` | func | `(i32) -> (i32)` |
| 2 | `Gbo4.pnEY` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Gbo4.ZH3h` | func | `(i32) -> (i32)` |
| 4 | `Gbo4.AMat` | func | `(i32) -> ()` |
| 5 | `Gbo4.ziY7` | func | `(i32 i32) -> ()` |
| 6 | `Gbo4.X5gG` | func | `(i32 i32) -> ()` |
| 7 | `Gbo4.yd2o` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Gbo4.G7Jr` | func | `(i32 i32) -> (i32)` |
| 9 | `Gbo4.QJc2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `Gbo4.vCVK` | func | `(i32 i32) -> (i32)` |
| 11 | `Gbo4.zHNb` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `Gbo4.XFZz` | func | `(i32) -> (i32)` |
| 13 | `Gbo4.xDEL` | func | `(i32 i32) -> (i32)` |
| 14 | `Gbo4.ixct` | func | `(i32 i32) -> (i32)` |
| 15 | `Gbo4.X8zW` | func | `(i32 i32) -> ()` |
| 16 | `Gbo4.tmhN` | func | `(i32) -> (i32)` |
| 17 | `Gbo4.H3hv` | func | `(i32) -> (i32)` |
| 18 | `Gbo4.fLud` | func | `(i32) -> (i32)` |
| 19 | `Gbo4.NJp6` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `Gbo4.gzjy` | func | `(i32) -> ()` |
| 21 | `Gbo4.ZQVY` | func | `(i32 i32) -> ()` |
| 22 | `Gbo4.EYBe` | func | `(i32 i32) -> ()` |
| 23 | `Gbo4.gYU9` | func | `(i32 i32) -> (i32)` |
| 24 | `Gbo4.ximr` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `Gbo4.m4Bx` | func | `(i32) -> (i32)` |
| 26 | `Gbo4.kuhc` | func | `() -> (f64)` |
| 27 | `Gbo4.TdpU` | func | `(i32 i32) -> ()` |
| 28 | `Gbo4.nV1U` | func | `(i32) -> (i32)` |
| 29 | `Gbo4.mWTG` | func | `(i32) -> (i32)` |
| 30 | `Gbo4.uWEC` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `Gbo4.TEYU` | func | `(i32) -> (i32)` |
| 32 | `Gbo4.lVti` | func | `(i32) -> (i32)` |
| 33 | `Gbo4.fxsj` | func | `(i32) -> (i32)` |
| 34 | `Gbo4.VgsL` | func | `(i32 i32) -> (i32)` |
| 35 | `Gbo4.WiOt` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `Gbo4.zrox` | func | `(i32) -> (i32)` |
| 37 | `Gbo4.WWll` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `Gbo4.gsXo` | func | `(i32) -> (i32)` |
| 39 | `Gbo4.alDJ` | func | `(i32 i32) -> ()` |
| 40 | `Gbo4.WUR7` | func | `(i32 i32) -> (i32)` |
| 41 | `Gbo4.GX1C` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `Gbo4.OEMZ` | func | `(i32) -> (i32)` |
| 43 | `Gbo4.rMgt` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `Gbo4.rioH` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `Gbo4.EikF` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `Gbo4.Q1DH` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `Gbo4.KwNY` | func | `() -> (i32)` |
| 48 | `Gbo4.xA0e` | func | `(i32) -> ()` |
| 49 | `Gbo4.IGIJ` | func | `(i32 i32 i32) -> ()` |
| 50 | `Gbo4.kjLv` | func | `(i32 i32) -> ()` |
| 51 | `Gbo4.S34n` | func | `(i32 i32) -> ()` |
| 52 | `Gbo4.kFhu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `Gbo4.q08E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `Gbo4.UJG8` | func | `(i32 f32 f32) -> ()` |
| 55 | `Gbo4.qT6o` | func | `(i32 f32 f32) -> ()` |
| 56 | `Gbo4.tkju` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `Gbo4.xse1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `Gbo4.rIyC` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `Gbo4.ZJhC` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `Gbo4.PFSB` | func | `(i32 i32 i32) -> ()` |
| 61 | `Gbo4.RR83` | func | `(i32 i32 i32) -> ()` |
| 62 | `Gbo4.ADMx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `Gbo4.iD6s` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `Gbo4.XMTM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `Gbo4.kyWD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `Gbo4.ru7d` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `Gbo4.Fd4F` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `Gbo4.PM3g` | func | `(i32) -> (i32)` |
| 69 | `Gbo4.GYBY` | func | `(i32) -> ()` |
| 70 | `Gbo4.djrq` | func | `(i32) -> (i32)` |
| 71 | `Gbo4.iKrs` | func | `(i32 i32) -> (i32)` |
| 72 | `Gbo4.pM2S` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `Gbo4.KH7v` | func | `(i32 i32 i32) -> ()` |
| 74 | `Gbo4.muwQ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `Gbo4.Svnl` | func | `() -> (f64)` |
| 76 | `Gbo4.RgoM` | func | `() -> (f64)` |
| 77 | `Gbo4.PYak` | func | `(i32 i32) -> ()` |
| 78 | `Gbo4.itXj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `Gbo4.qUHW` | func | `(i32 i32 i32) -> ()` |
| 80 | `Gbo4.RXI7` | func | `(i32 i32 i32) -> ()` |
| 81 | `Gbo4.kNE9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `Gbo4.Ky9O` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `Gbo4.Erdl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `Gbo4.qNu6` | func | `(i32 i32) -> ()` |
| 85 | `Gbo4.fR1B` | func | `(i32 i32) -> ()` |
| 86 | `Gbo4.Wg5H` | func | `(i32 i32 i32) -> ()` |
| 87 | `Gbo4.xgJ0` | func | `(i32 i32 i32) -> ()` |
| 88 | `Gbo4.O1EU` | func | `(i32) -> (i32)` |
| 89 | `Gbo4.ej0z` | func | `(i32 i32) -> ()` |
| 90 | `Gbo4.kHt4` | func | `(i32 i32) -> ()` |
| 91 | `Gbo4.KQfq` | func | `(i32 i32 i32) -> ()` |
| 92 | `Gbo4.vNHy` | func | `(i32 i32 i32) -> ()` |
| 93 | `Gbo4.NEpG` | func | `(i32) -> (i32)` |
| 94 | `Gbo4.RRk7` | func | `(i32) -> (i32)` |
| 95 | `Gbo4.gRfr` | func | `(i32 i32) -> (i32)` |
| 96 | `Gbo4.C2jh` | func | `(i32 i32) -> (i32)` |
| 97 | `Gbo4.MwGV` | func | `(i32 i32) -> ()` |
| 98 | `Gbo4.cOhh` | func | `(i32 i32) -> ()` |
| 99 | `Gbo4.IhFt` | func | `(i32 i32 i32) -> ()` |
| 100 | `Gbo4.Xm7g` | func | `(i32 i32 i32) -> ()` |
| 101 | `Gbo4.bSkc` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `Gbo4.cUhf` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `Gbo4.h4m4` | func | `(i32 i32 f32) -> ()` |
| 104 | `Gbo4.M1d6` | func | `(i32 i32 f32) -> ()` |
| 105 | `Gbo4.lkld` | func | `(i32 i32 i32) -> ()` |
| 106 | `Gbo4.qeeN` | func | `(i32 i32 i32) -> ()` |
| 107 | `Gbo4.n93s` | func | `(i32 i32 i32) -> ()` |
| 108 | `Gbo4.CtJQ` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `Gbo4.eNrK` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `Gbo4.XGS8` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `Gbo4.BVYD` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `Gbo4.Ewu4` | func | `(i32 i32) -> ()` |
| 113 | `Gbo4.QGsq` | func | `(i32 i32) -> ()` |
| 114 | `Gbo4.g4CK` | func | `(i32 i32) -> ()` |
| 115 | `Gbo4.cGee` | func | `(i32 i32) -> ()` |
| 116 | `Gbo4.JLPv` | func | `(i32) -> (i32)` |
| 117 | `Gbo4.FVls` | func | `(i32) -> (i32)` |
| 118 | `Gbo4.N5yV` | func | `(i32) -> (i32)` |
| 119 | `Gbo4.HZT3` | func | `(i32) -> (i32)` |
| 120 | `Gbo4.IqWk` | func | `(i32 i32) -> ()` |
| 121 | `Gbo4.JvS5` | func | `(i32 i32) -> ()` |
| 122 | `Gbo4.DATv` | func | `(i32 i32) -> ()` |
| 123 | `Gbo4.MmS4` | func | `(i32 i32) -> ()` |
| 124 | `Gbo4.aTY6` | func | `(i32 i32) -> (i32)` |
| 125 | `Gbo4.SCmb` | func | `(i32 i32) -> (i32)` |
| 126 | `Gbo4.DuZH` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `Gbo4.WmV8` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `Gbo4.waKr` | func | `(i32) -> (i32)` |
| 129 | `Gbo4.U808` | func | `(i32) -> (i32)` |
| 130 | `Gbo4.J1Eb` | func | `(i32 i32) -> ()` |
| 131 | `Gbo4.z31u` | func | `(i32 i32) -> ()` |
| 132 | `Gbo4.McSQ` | func | `(i32) -> (i32)` |
| 133 | `Gbo4.gFE9` | func | `(i32) -> (i32)` |
| 134 | `Gbo4.U0Nj` | func | `(i32) -> (i32)` |
| 135 | `Gbo4.u2qc` | func | `(i32 i32) -> ()` |
| 136 | `Gbo4.BRmV` | func | `(i32 i32) -> ()` |
| 137 | `Gbo4.hEiS` | func | `(i32 i32 i32) -> ()` |
| 138 | `Gbo4.SfNm` | func | `(i32 i32 i32) -> ()` |
| 139 | `Gbo4.zKGZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `Gbo4.Yoe2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `Gbo4.NTF3` | func | `(i32 i32) -> ()` |
| 142 | `Gbo4.TiBN` | func | `(i32 i32 i32) -> ()` |
| 143 | `Gbo4.Oa1s` | func | `(i32 i32 i32) -> ()` |
| 144 | `Gbo4.tHLt` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `Gbo4.AtYN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `Gbo4.zyCI` | func | `(i32 i32 i32) -> ()` |
| 147 | `Gbo4.pw6Q` | func | `(i32 i32 i32) -> ()` |
| 148 | `Gbo4.luVp` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `Gbo4.GTep` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `Gbo4.H8Am` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `Gbo4.vZu0` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `Gbo4.bUy9` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `Gbo4.ax1m` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `Gbo4.xdkU` | func | `(i32) -> (i32)` |
| 155 | `Gbo4.LXqU` | func | `(i32) -> (i32)` |
| 156 | `Gbo4.DTFf` | func | `(i32) -> (i32)` |
| 157 | `Gbo4.ly1n` | func | `(i32) -> (i32)` |
| 158 | `Gbo4.Of2E` | func | `() -> (i32)` |
| 159 | `Gbo4.bORd` | func | `() -> (i32)` |
| 160 | `Gbo4.rGYz` | func | `() -> (i32)` |
| 161 | `Gbo4.jLsz` | func | `() -> (i32)` |
| 162 | `Gbo4.XY1W` | func | `(i32 i32) -> (i32)` |
| 163 | `Gbo4.SxFU` | func | `(i32) -> ()` |
| 164 | `Gbo4.fWIB` | func | `(i32 i32) -> (i32)` |
| 165 | `Gbo4.nwc1` | func | `(i32) -> (i32)` |
| 166 | `Gbo4.kguw` | func | `(i32) -> (i32)` |
| 167 | `Gbo4.Tdxw` | func | `(i32 i32) -> ()` |
| 168 | `Gbo4.gf5M` | func | `(i32) -> (i32)` |
| 169 | `Gbo4.ULYv` | func | `(i32 i32) -> ()` |
| 170 | `Gbo4.K4A7` | func | `(i32) -> (i32)` |
| 171 | `Gbo4.NKIA` | func | `(i32) -> (i32)` |
| 172 | `Gbo4.RRzU` | func | `(i32) -> ()` |
| 173 | `Gbo4.ZToC` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `Gbo4.BuZI` | func | `(i32) -> (i32)` |
| 175 | `Gbo4.i7Tc` | func | `(i32) -> (i32)` |
| 176 | `Gbo4.VIEi` | func | `(i32 i32) -> (i32)` |
| 177 | `Gbo4.ODs8` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `Gbo4.zpJf` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `Gbo4.ijK4` | func | `(i32) -> (i32)` |
| 180 | `Gbo4.kyFZ` | func | `(i32) -> (i32)` |
| 181 | `Gbo4.lCgc` | func | `(i32) -> (i32)` |
| 182 | `Gbo4.a0gp` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `Gbo4.aIvB` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `Gbo4.pfaG` | func | `(i32 i32) -> ()` |
| 185 | `Gbo4.K8Fl` | func | `(i32 i32 i32) -> ()` |
| 186 | `Gbo4.pL73` | func | `(i32 i32) -> ()` |
| 187 | `Gbo4.pI1V` | func | `(i32 i32 i32) -> ()` |
| 188 | `Gbo4.vc4u` | func | `(i32 i32) -> ()` |
| 189 | `Gbo4.vJzF` | func | `(i32 i32) -> ()` |
| 190 | `Gbo4.HXz8` | func | `(i32 i32) -> ()` |
| 191 | `Gbo4.bNdG` | func | `(i32 i32) -> ()` |
| 192 | `Gbo4.IOSS` | func | `(i32) -> (i32)` |
| 193 | `Gbo4.tQDo` | func | `(i32 i32) -> (i32)` |
| 194 | `Gbo4.i6mP` | func | `(i32) -> ()` |
| 195 | `Gbo4.pCGM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `Gbo4.O9kd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `Gbo4.Gpzp` | func | `(i32 i32) -> ()` |
| 198 | `Gbo4.lNLz` | func | `(i32 i32) -> ()` |
| 199 | `Gbo4.vD8r` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `Gbo4.sqxY` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `Gbo4.FLBO` | func | `(i32 f32) -> ()` |
| 202 | `Gbo4.jgfb` | func | `(i32 f32) -> ()` |
| 203 | `Gbo4.LRx0` | func | `(i32 i32) -> ()` |
| 204 | `Gbo4.pukZ` | func | `(i32 i32) -> ()` |
| 205 | `Gbo4.JapK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `Gbo4.IdfX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `Gbo4.NURg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `Gbo4.sv95` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `Gbo4.tJSq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `Gbo4.IH99` | func | `(i32) -> (i32)` |
| 211 | `Gbo4.b6Yh` | func | `(i32) -> (i32)` |
| 212 | `Gbo4.AZ2e` | func | `(i32 i32 i32) -> ()` |
| 213 | `Gbo4.A0Yg` | func | `(i32 i32 i32) -> ()` |
| 214 | `Gbo4.oifm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `Gbo4.W9CI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `Gbo4.C17p` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `Gbo4.W5zh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `Gbo4.oFlq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `Gbo4.F3G4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `Gbo4.u9su` | func | `(i32 i32) -> ()` |
| 221 | `Gbo4.SenP` | func | `(i32 i32) -> ()` |
| 222 | `Gbo4.oFp7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `Gbo4.hT1k` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `Gbo4.obnu` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `Gbo4.JqEj` | func | `(i32 i32) -> ()` |
| 226 | `Gbo4.Mvvu` | func | `(i32 i32) -> ()` |
| 227 | `Gbo4.ik9f` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `Gbo4.R98U` | func | `(i32) -> (i32)` |
| 229 | `Gbo4.eF7J` | func | `(i32) -> (i32)` |
| 230 | `Gbo4.HIkV` | func | `(i32 i32) -> ()` |
| 231 | `Gbo4.zRWn` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `Gbo4.KhDz` | func | `(i32 i32) -> ()` |
| 233 | `Gbo4.A9HF` | func | `(i32 i32) -> ()` |
| 234 | `Gbo4.dZWk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `Gbo4.txje` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `Gbo4.pL7C` | func | `(i32 i32 i32) -> ()` |
| 237 | `Gbo4.wdJu` | func | `(i32 i32 i32) -> ()` |
| 238 | `Gbo4.xIFh` | func | `(i32 i32) -> ()` |
| 239 | `Gbo4.Ye1s` | func | `(i32 i32) -> ()` |
| 240 | `Gbo4.Dhlc` | func | `(i32 i32) -> ()` |
| 241 | `Gbo4.G5h4` | func | `(i32 i32) -> ()` |
| 242 | `Gbo4.PTxP` | func | `(i32 i32) -> ()` |
| 243 | `Gbo4.BNnr` | func | `(i32 i32) -> ()` |
| 244 | `Gbo4.YZkP` | func | `(i32 f32 f32) -> ()` |
| 245 | `Gbo4.yrNd` | func | `(i32 f32 f32) -> ()` |
| 246 | `Gbo4.QHLc` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `Gbo4.ip6J` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `Gbo4.kZZL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `Gbo4.CWiQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `Gbo4.PRg8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `Gbo4.ELYS` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `Gbo4.OJvG` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `Gbo4.YO1k` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `Gbo4.nOED` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `Gbo4.ZptV` | func | `(i32) -> ()` |
| 256 | `Gbo4.JxFf` | func | `(i32 i32) -> ()` |
| 257 | `Gbo4.lgcx` | func | `(i32 i32) -> ()` |
| 258 | `Gbo4.BPG7` | func | `(i32 i32) -> ()` |
| 259 | `Gbo4.hglF` | func | `(i32 i32) -> ()` |
| 260 | `Gbo4.axpZ` | func | `(i32 i32) -> ()` |
| 261 | `Gbo4.vMmz` | func | `(i32 i32) -> ()` |
| 262 | `Gbo4.DwPT` | func | `(i32 i32) -> ()` |
| 263 | `Gbo4.IMBz` | func | `(i32 i32) -> ()` |
| 264 | `Gbo4.vA8g` | func | `(i32) -> (i32)` |
| 265 | `Gbo4.FtHV` | func | `(i32) -> (i32)` |
| 266 | `Gbo4.Ng89` | func | `(i32) -> (i32)` |
| 267 | `Gbo4.aWWd` | func | `(i32) -> (i32)` |
| 268 | `Gbo4.GkRs` | func | `(i32) -> ()` |
| 269 | `Gbo4.pql9` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `Gbo4.TcEe` | func | `(i32) -> ()` |
| 271 | `Gbo4.HZSE` | func | `(i32) -> (i32)` |
| 272 | `Gbo4.BNlC` | func | `(i32) -> (i32)` |
| 273 | `Gbo4.DdOI` | func | `(i32 i32) -> ()` |
| 274 | `Gbo4.w0Dz` | func | `(i32) -> ()` |
| 275 | `Gbo4.khZJ` | func | `(i32 i32) -> ()` |
| 276 | `Gbo4.buyg` | func | `(i32) -> (i32)` |
| 277 | `Gbo4.lTsU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `Gbo4.LD4G` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `Gbo4.PMTF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `Gbo4.Z4ng` | func | `(i32 i32) -> (i32)` |
| 281 | `Gbo4.Xm63` | func | `(i32 i32) -> (i32)` |
| 282 | `Gbo4.cVY2` | func | `(i32 i32) -> (i32)` |
| 283 | `Gbo4.FIZV` | func | `(f64) -> (i32)` |
| 284 | `Gbo4.Rm49` | func | `(i32 i32) -> (i32)` |
| 285 | `Gbo4.WYHd` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `VqIY` | func | 2648 | `(i32) -> (i32)` |
| `ns5o` | func | 1216 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OF2o` | func | 1653 | `(i32 i32) -> (i32)` |
| `EruA` | func | 1559 | `(i32 i32) -> (i32)` |
| `FlXF` | func | 3275 | `(i32 i32 i32) -> ()` |
| `FhtB` | func | 2629 | `(i32) -> (i32)` |
| `Lvi9` | func | 921 | `(i32 i32) -> (i32)` |
| `KF1B` | func | 1949 | `(i32 i32 f64 f64 f64) -> ()` |
| `hpdR` | func | 1899 | `() -> (i32)` |
| `XH0j` | func | 2132 | `(i32 f64 f64 f64) -> (i32)` |
| `sX21` | func | 2649 | `(i32) -> (i32)` |
| `uGnK` | func | 1975 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Ow9f` | func | 1924 | `(i32 i32 i32 i32) -> (i32)` |
| `CEjW` | func | 2650 | `(i32) -> (i32)` |
| `jkyW` | func | 2049 | `(i32 i32 i32 i32) -> ()` |
| `dDo1` | func | 950 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LZ8x` | func | 1738 | `(i32) -> ()` |
| `NePg` | func | 3169 | `(i32 i32) -> (i32 i32)` |
| `s7lZ` | func | 2920 | `(i32) -> (i32)` |
| `PK3s` | func | 2618 | `(i32) -> (i32)` |
| `zQsc` | func | 2625 | `(i32 i32) -> ()` |
| `KQVU` | func | 2595 | `(i32 i32) -> ()` |
| `H1Fp` | func | 2927 | `(i32) -> (i32)` |
| `tUui` | func | 2617 | `(i32) -> (i32)` |
| `xtDn` | func | 1265 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `cBAy` | func | 2950 | `(i32) -> (i32)` |
| `E3BQ` | func | 790 | `(i32 i32 i32) -> (i32)` |
| `BTbe` | func | 3175 | `(i32) -> (i32 i32)` |
| `KUoD` | func | 3135 | `(i32 i32 i32 i32) -> (i32)` |
| `T52p` | func | 1600 | `(i32 i32 i32) -> (i32)` |
| `lwkq` | func | 1509 | `(i32) -> (i32)` |
| `x24s` | func | 3247 | `() -> (i32)` |
| `iKrg` | func | 2476 | `(i32 i32) -> (i32)` |
| `RrkU` | func | 3170 | `(i32 i32) -> (i32 i32)` |
| `qctJ` | func | 2804 | `(i32 i32) -> ()` |
| `sgBW` | func | 2451 | `(i32 i32 i32 i32) -> ()` |
| `AM3C` | func | 738 | `(i32 i32) -> (i32)` |
| `ji2J` | func | 702 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hLb6` | func | 2639 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `Mcw8` | func | 3165 | `(i32 i32) -> (i32 i32)` |
| `odwD` | func | 3108 | `() -> ()` |
| `I0a1` | func | 3283 | `() -> ()` |
| `qZt8` | func | 2616 | `(i32) -> (i32)` |
| `Wkm1` | func | 3358 | `() -> (i32)` |
| `XIpi` | func | 3129 | `(i32 i32) -> (i32)` |
| `PZOA` | func | 3177 | `(i32) -> (i32 i32)` |
| `RbIE` | func | 1586 | `(i32 i32) -> (i32)` |
| `TQBy` | func | 3189 | `() -> (i32 i32)` |
| `C92q` | func | 2477 | `(i32 i32) -> (i32)` |
| `loHX` | func | 2640 | `(i32 i32) -> (i32)` |
| `t1rq` | func | 3166 | `(i32 i32) -> (i32 i32)` |
| `hyz5` | func | 2262 | `(i32 f64) -> (i32)` |
| `fh4y` | func | 2305 | `(i32 i32) -> (i32)` |
| `fr9i` | func | 1271 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `EjEb` | func | 1317 | `(i32 i32 i32) -> (i32)` |
| `Z64K` | func | 435 | `(i32 f64 i32) -> (i32)` |
| `IAqX` | func | 2596 | `(i32) -> (i32)` |
| `vQ1N` | func | 2389 | `(i32 i32) -> ()` |
| `eb6D` | func | 2732 | `(i32 i32) -> ()` |
| `MBGG` | func | 3160 | `(i32 i32 i32) -> (i32 i32)` |
| `XWNo` | func | 1153 | `(i32 i32) -> ()` |
| `D7NN` | global | 2 | `` |
| `EUWm` | func | 3167 | `(i32 i32) -> (i32 i32)` |
| `SOBf` | func | 1449 | `(i32 f64 f64) -> (i32)` |
| `LBEY` | func | 646 | `(i32 i32) -> (i32)` |
| `NTcK` | func | 1505 | `() -> (i32)` |
| `fEU9` | func | 2390 | `(i32 f64) -> (i32)` |
| `Bk8r` | func | 1817 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pyAb` | func | 3282 | `(i32) -> ()` |
| `atcN` | func | 689 | `(i32 i32) -> (i32)` |
| `Sr6Q` | func | 2031 | `(i32) -> (i32)` |
| `nmxI` | func | 3335 | `(i32) -> (i32)` |
| `WWcX` | func | 2153 | `(i32 i32) -> ()` |
| `VvCr` | func | 727 | `(i32) -> (i32)` |
| `wCtC` | func | 1400 | `(i32 i32 i32) -> (i32)` |
| `jin0` | func | 2641 | `(i32 i32) -> (i32)` |
| `urvB` | func | 1381 | `(i32) -> ()` |
| `tYp2` | func | 2475 | `(i32 i32) -> (i32)` |
| `p434` | func | 1823 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pOne` | func | 1473 | `(i32 i32) -> (i32)` |
| `kME5` | func | 2469 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `kUUS` | func | 1531 | `(i32 i32 i32 i32) -> ()` |
| `LJ1z` | func | 1574 | `(i32 i32) -> (i32)` |
| `kNlW` | func | 2692 | `(i32) -> ()` |
| `nbyp` | func | 1448 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `BXwP` | func | 2180 | `(i32 i32) -> (i32)` |
| `jcEs` | func | 3141 | `(i32 i32) -> ()` |
| `oYAb` | func | 2115 | `(i32 f64) -> (i32)` |
| `G3Xu` | func | 1266 | `(i32 i32 i32 i32) -> (i32)` |
| `VZxM` | func | 765 | `(i32 i32 i32 i32) -> (i32)` |
| `MCI9` | func | 3219 | `(i32 i32 i32) -> ()` |
| `O4fG` | func | 2519 | `(i32 i32 i32 i32) -> (i32)` |
| `Xl7X` | func | 1358 | `(i32 i32) -> (i32)` |
| `PJNj` | func | 1778 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `D1ha` | func | 2940 | `(i32) -> (i32)` |
| `MHSj` | func | 2418 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `OfSs` | func | 884 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `V6yf` | func | 2628 | `(i32) -> (i32)` |
| `qzmI` | func | 3359 | `() -> (i32)` |
| `BeWp` | func | 1335 | `(i32) -> (i32)` |
| `ZKgz` | func | 3164 | `(i32 i32) -> (i32 i32)` |
| `dKfl` | func | 1968 | `(i32 i32) -> (i32)` |
| `bdPn` | func | 3291 | `(i32) -> ()` |
| `JJd3` | func | 2506 | `(i32 i32) -> (i32)` |
| `qlTE` | func | 2983 | `(i32) -> (i32)` |
| `fQVg` | func | 920 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QDPT` | func | 1837 | `(i32 i32) -> (i32)` |
| `rW6A` | func | 1982 | `(i32) -> ()` |
| `R3Bv` | func | 2614 | `(i32) -> (i32)` |
| `ThOr` | func | 1590 | `(i32 f64) -> (f64)` |
| `hfFY` | func | 3177 | `(i32) -> (i32 i32)` |
| `vi50` | func | 2331 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KKAA` | func | 2274 | `(i32 i32) -> (i32)` |
| `Cfe9` | func | 1553 | `(i32 i32 i32 i32) -> (i32)` |
| `DhiO` | func | 2546 | `(i32) -> (i32)` |
| `VnVW` | func | 1957 | `(i32 i32) -> ()` |
| `FbWS` | func | 1343 | `(i32) -> (i32)` |
| `L7bk` | func | 1549 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xxuS` | func | 3188 | `() -> (i32 i32)` |
| `KFg8` | func | 2816 | `(i32 i32) -> ()` |
| `cjWL` | func | 2610 | `(i32) -> (i32)` |
| `lPvt` | func | 2693 | `() -> (i32)` |
| `qTmo` | func | 2611 | `(i32) -> (i32)` |
| `hEtL` | func | 2612 | `(i32) -> (i32)` |
| `U45M` | func | 940 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `RIVp` | func | 3178 | `(i32) -> (i32 i32)` |
| `hzoB` | func | 3211 | `(i32 i32 i32 i32) -> ()` |
| `HKSn` | func | 3176 | `(i32) -> (i32 i32)` |
| `j0Vh` | func | 1905 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Jtim` | global | 1 | `` |
| `UzUk` | func | 2630 | `(i32 i32) -> ()` |
| `r12M` | func | 1665 | `(i32 i32) -> ()` |
| `AONJ` | func | 3190 | `() -> (i32 i32)` |
| `ujs6` | func | 726 | `(f64) -> (f64)` |
| `Y2tG` | func | 1384 | `(i32 i32) -> (i32)` |
| `GYz3` | func | 3168 | `(i32 i32) -> (i32 i32)` |
| `XQzF` | func | 3220 | `(i32 i32) -> ()` |
| `vVAk` | func | 1621 | `(i32 i32 i32 i32) -> (i32)` |
| `yJBx` | func | 2678 | `(i32 i32) -> ()` |
| `XNc9` | func | 2609 | `(i32) -> (f64)` |
| `xAXL` | func | 2422 | `(i32 i32) -> ()` |
| `R9bH` | func | 2613 | `(i32) -> (i32)` |
| `zbQe` | func | 2631 | `(i32) -> (i32)` |
| `cNai` | func | 3336 | `(i32) -> ()` |
| `Kv0A` | func | 2048 | `(i32) -> (i32)` |
| `QyiJ` | func | 1709 | `(i32 i32 i32 i32) -> (i32)` |
| `QBEM` | func | 1318 | `(i32 i32 i32) -> ()` |
| `pZBU` | func | 2566 | `(i32) -> (i32)` |
| `JYVG` | func | 1501 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `SFzA` | func | 2474 | `(i32 i32) -> (i32)` |
| `EY5B` | func | 613 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `e40Z` | func | 1297 | `(i32 i32) -> (i32)` |
| `bWu2` | func | 1889 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wruG` | func | 2712 | `(i32) -> ()` |
| `aNTs` | func | 1587 | `(i32 i32) -> (i32)` |
| `NWDd` | func | 2626 | `(i32) -> ()` |
| `HYuB` | func | 1669 | `(i32 f64 f64 f64) -> (i32)` |
| `X96m` | func | 1152 | `(i32 i32) -> (i32)` |
| `lUio` | func | 2733 | `() -> (i32)` |
| `XU36` | func | 2088 | `(i32 i32) -> ()` |
| `Vv6W` | func | 3159 | `(i32 i32 i32) -> (i32 i32)` |
| `fq9k` | func | 2615 | `(i32) -> (i32)` |
| `oJh1` | func | 1454 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `J0AJ` | func | 3174 | `(i32) -> (i32 i32)` |
| `GJx6` | func | 3330 | `() -> (f64)` |
| `NCDE` | func | 580 | `(i32 i32 i32) -> (i32)` |
| `uv0k` | func | 2237 | `(i32) -> (i32)` |
| `HxGe` | func | 2961 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 773 · max 773
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2082832, `i32` = i32.const 2083476

## Functions

- 3,083 bodies · 4,296,617 code bytes · avg 1.4 KB
- instruction scan: 3,083 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 164 |
| <= 64 bytes | 105 |
| <= 128 bytes | 260 |
| <= 256 bytes | 394 |
| <= 512 bytes | 737 |
| <= 1024 bytes | 621 |
| <= 2048 bytes | 436 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 34 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,972 | 89,884 | local.get×26492, i32.const×9934, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,426 | 53,522 | local.get×14979, i32.const×6385, i32.add×3166, local.set×3017, i32.load×2965 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 133 | 60,146 | 27,252 | local.get×7957, i32.const×3459, local.set×1478, i32.add×1348, i32.load×1314 |
| 3 | `(i32 i32) -> ()` | 69 | 36,709 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,759 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 20,118 | 9,582 | local.get×2387, i32.load×1239, local.tee×1005, i32.const×937, end×679 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,650 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 97 | 18,750 | 9,019 | local.get×2614, i32.const×993, local.tee×545, local.set×535, i32.load×514 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,717 | 8,517 | local.get×2414, i32.const×1117, i32.load×498, local.tee×391, i32.add×388 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,887 | 8,916 | local.get×2499, i32.const×1120, local.set×435, local.tee×385, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,307 | 9,046 | local.get×2814, i32.const×1016, local.set×579, i32.load×453, i32.add×439 |
| 19 | `(i32 i32) -> ()` | 96 | 31,854 | 14,868 | local.get×4485, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,349 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 27 | `(i32 i32 i32 i32) -> (i32)` | 69 | 28,676 | 13,260 | local.get×3643, i32.const×1674, i32.load×725, local.set×710, i32.add×679 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 215 | `(i32 i32) -> ()` | 10 | 35,103 | 16,951 | local.get×6006, i32.load×1653, i32.const×1267, end×1073, i32.add×961 |
| 236 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 762 | `(i32 i32 i32 i32) -> ()` | 73 | 31,254 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1682 | `(i32 i32) -> (i32)` | 179 | 55,604 | 20,166 | local.get×6716, i32.const×2616, i64.store×1979, i64.load×1101, i64.const×1093 |
| 2125 | `(i32 i32) -> ()` | 111 | 39,998 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2756 | `(i32 i32) -> ()` | 404 | 143,799 | 64,602 | local.get×18534, i32.const×8072, local.set×3851, i32.load×3149, end×2806 |
| 3032 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3053 | `(i32 i32) -> ()` | 146 | 34,292 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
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
| `local.get` | 574,554 |
| `i32.const` | 240,679 |
| `local.tee` | 104,625 |
| `local.set` | 101,331 |
| `i32.load` | 99,522 |
| `i32.add` | 92,359 |
| `end` | 84,819 |
| `br_if` | 69,323 |
| `i32.store` | 49,189 |
| `block` | 39,923 |
| `i64.store` | 34,596 |
| `i64.const` | 34,238 |
| `if` | 32,448 |
| `call` | 31,484 |
| `i32.sub` | 25,725 |
| `i64.load` | 25,643 |
| `br` | 25,027 |
| `i32.eqz` | 21,075 |
| `i32.and` | 17,873 |
| `select` | 17,619 |
| `i32.shl` | 17,409 |
| `i32.ne` | 17,049 |
| `i32.load8_u` | 17,037 |
| `i32.eq` | 15,298 |
| `i32.store8` | 13,603 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,083/3,083 (degraded: 0)
