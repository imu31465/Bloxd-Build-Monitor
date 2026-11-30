# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `qj933q.ae719458` · analyzed 2026-12-01T05:29:14+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.ceaa0c9a8693bd30b63a.wasm
> 5,082,112 bytes (4.8 MB) · sha256 `38771817c517e213…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `d06045615c9e1f94.11002` → `069c4e2cdfb129b7.11002` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,002 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,217,291 (4.0 MB) |
| Total local variables | 32,656 |
| Instructions (scanable bodies) | 1,980,983 |
| Data segments / bytes | 3,841 / 817,208 |
| Element segments / entries | 1 / 747 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `069c4e2cdfb129b7.11002` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,570 | 184 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,060 | 3002 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,501 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,222,822 | 3002 |
| 11 | data | 848,252 | 3841 |
| 0 | custom:name | 30 | — |

## Types

184 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `iyNZ.IOSw` | memory | `[128..14648]` |
| 0 | `iyNZ.lDUp` | func | `(i32) -> (f64)` |
| 1 | `iyNZ.kG4s` | func | `() -> (i32)` |
| 2 | `iyNZ.IHd4` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `iyNZ.hvym` | func | `(i32) -> ()` |
| 4 | `iyNZ.WxS4` | func | `(i32 i32) -> (i32)` |
| 5 | `iyNZ.NIrB` | func | `(i32) -> (i32)` |
| 6 | `iyNZ.miLJ` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `iyNZ.hGOM` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `iyNZ.ncYk` | func | `(i32) -> (i32)` |
| 9 | `iyNZ.lYxF` | func | `(i32 i32) -> ()` |
| 10 | `iyNZ.iDFa` | func | `(i32 i32) -> ()` |
| 11 | `iyNZ.mMQm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `iyNZ.A4dc` | func | `(i32 i32) -> (i32)` |
| 13 | `iyNZ.kInj` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `iyNZ.JB2s` | func | `(i32) -> (i32)` |
| 15 | `iyNZ.W95B` | func | `(i32 i32) -> (i32)` |
| 16 | `iyNZ.HjEQ` | func | `(i32 i32) -> (i32)` |
| 17 | `iyNZ.sdv5` | func | `(i32 i32) -> ()` |
| 18 | `iyNZ.RtpK` | func | `(i32) -> (i32)` |
| 19 | `iyNZ.gXHZ` | func | `(i32) -> (i32)` |
| 20 | `iyNZ.ZS6k` | func | `(i32) -> (i32)` |
| 21 | `iyNZ.Ne4X` | func | `(i32) -> ()` |
| 22 | `iyNZ.XHJE` | func | `(i32 i32) -> ()` |
| 23 | `iyNZ.gWRD` | func | `(i32 i32) -> ()` |
| 24 | `iyNZ.l5f2` | func | `(i32 i32) -> (i32)` |
| 25 | `iyNZ.kjMt` | func | `(i32 i32) -> ()` |
| 26 | `iyNZ.wINc` | func | `(i32 i32) -> (i32)` |
| 27 | `iyNZ.uuCw` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `iyNZ.DyZG` | func | `(i32) -> (i32)` |
| 29 | `iyNZ.b5zt` | func | `() -> (f64)` |
| 30 | `iyNZ.pZwC` | func | `(i32 i32) -> ()` |
| 31 | `iyNZ.Onnz` | func | `(i32) -> (i32)` |
| 32 | `iyNZ.H5QQ` | func | `(i32) -> (i32)` |
| 33 | `iyNZ.tD1a` | func | `(i32) -> ()` |
| 34 | `iyNZ.xCi7` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `iyNZ.Xkzr` | func | `(i32) -> (i32)` |
| 36 | `iyNZ.eVxh` | func | `(i32) -> (i32)` |
| 37 | `iyNZ.YPeI` | func | `(i32) -> (i32)` |
| 38 | `iyNZ.Zfrg` | func | `(i32 i32) -> (i32)` |
| 39 | `iyNZ.BuBk` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `iyNZ.TYls` | func | `(i32) -> (i32)` |
| 41 | `iyNZ.syc8` | func | `(i32 i32) -> ()` |
| 42 | `iyNZ.hxpr` | func | `(i32 i32) -> (i32)` |
| 43 | `iyNZ.JNyr` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `iyNZ.Vza4` | func | `(i32) -> (i32)` |
| 45 | `iyNZ.bGTr` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `iyNZ.Nkx7` | func | `(i32) -> (i32)` |
| 47 | `iyNZ.ZFMn` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `iyNZ.BsxZ` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 49 | `iyNZ.vJRZ` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 50 | `iyNZ.fMDn` | func | `(i32 i32 i32) -> ()` |
| 51 | `iyNZ.MK0G` | func | `(i32 i32 i32) -> ()` |
| 52 | `iyNZ.ST7P` | func | `(i32 i32 i32) -> ()` |
| 53 | `iyNZ.gpTw` | func | `(i32 i32) -> ()` |
| 54 | `iyNZ.gQdh` | func | `(i32 i32) -> ()` |
| 55 | `iyNZ.zN7X` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `iyNZ.kR3K` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `iyNZ.vifm` | func | `(i32 f32 f32) -> ()` |
| 58 | `iyNZ.GjCc` | func | `(i32 f32 f32) -> ()` |
| 59 | `iyNZ.uhYB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `iyNZ.ySzg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `iyNZ.LWW2` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `iyNZ.OKEg` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `iyNZ.GNcT` | func | `(i32 i32 i32) -> ()` |
| 64 | `iyNZ.LA2Q` | func | `(i32 i32 i32) -> ()` |
| 65 | `iyNZ.KxS7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `iyNZ.igyi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `iyNZ.oIZV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `iyNZ.FU7K` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `iyNZ.e4oS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `iyNZ.EbEn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `iyNZ.ZBag` | func | `(i32) -> (i32)` |
| 72 | `iyNZ.GRzR` | func | `(i32) -> ()` |
| 73 | `iyNZ.Qdin` | func | `(i32) -> (i32)` |
| 74 | `iyNZ.aTnv` | func | `(i32 i32) -> (i32)` |
| 75 | `iyNZ.MmnM` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `iyNZ.YTTs` | func | `(i32 i32 i32) -> ()` |
| 77 | `iyNZ.TFjN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `iyNZ.TNb8` | func | `() -> (f64)` |
| 79 | `iyNZ.fODF` | func | `() -> (f64)` |
| 80 | `iyNZ.gZuU` | func | `(i32 i32) -> ()` |
| 81 | `iyNZ.kEOb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `iyNZ.UDFY` | func | `(i32 i32 i32) -> ()` |
| 83 | `iyNZ.Ist8` | func | `(i32 i32 i32) -> ()` |
| 84 | `iyNZ.epct` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `iyNZ.Q0XO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `iyNZ.Ahq3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `iyNZ.lpel` | func | `(i32 i32) -> ()` |
| 88 | `iyNZ.xI5S` | func | `(i32 i32) -> ()` |
| 89 | `iyNZ.jLoH` | func | `(i32) -> (i32)` |
| 90 | `iyNZ.AbvA` | func | `(i32 i32) -> ()` |
| 91 | `iyNZ.R7xI` | func | `(i32 i32) -> ()` |
| 92 | `iyNZ.rIok` | func | `(i32 i32 i32) -> ()` |
| 93 | `iyNZ.UIJE` | func | `(i32 i32 i32) -> ()` |
| 94 | `iyNZ.CQoO` | func | `(i32) -> (i32)` |
| 95 | `iyNZ.H6U5` | func | `(i32) -> (i32)` |
| 96 | `iyNZ.Lgii` | func | `(i32 i32) -> (i32)` |
| 97 | `iyNZ.iaYn` | func | `(i32 i32) -> (i32)` |
| 98 | `iyNZ.KiVR` | func | `(i32 i32) -> ()` |
| 99 | `iyNZ.ai7u` | func | `(i32 i32) -> ()` |
| 100 | `iyNZ.CDos` | func | `(i32 i32 i32) -> ()` |
| 101 | `iyNZ.crj3` | func | `(i32 i32 i32) -> ()` |
| 102 | `iyNZ.cDHD` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `iyNZ.zBhq` | func | `(i32 i32 i32 i32) -> ()` |
| 104 | `iyNZ.T1JX` | func | `(i32 i32 f32) -> ()` |
| 105 | `iyNZ.HBII` | func | `(i32 i32 f32) -> ()` |
| 106 | `iyNZ.DZ9m` | func | `(i32 i32 i32) -> ()` |
| 107 | `iyNZ.Dyrb` | func | `(i32 i32 i32) -> ()` |
| 108 | `iyNZ.mLj0` | func | `(i32 i32 i32) -> ()` |
| 109 | `iyNZ.FdRJ` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `iyNZ.naFT` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `iyNZ.mdbI` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `iyNZ.Pqud` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 113 | `iyNZ.Wr8Y` | func | `(i32 i32) -> ()` |
| 114 | `iyNZ.XC09` | func | `(i32 i32) -> ()` |
| 115 | `iyNZ.zmFN` | func | `(i32 i32) -> ()` |
| 116 | `iyNZ.L5fk` | func | `(i32 i32) -> ()` |
| 117 | `iyNZ.HYts` | func | `(i32) -> (i32)` |
| 118 | `iyNZ.ZYst` | func | `(i32) -> (i32)` |
| 119 | `iyNZ.gS07` | func | `(i32) -> (i32)` |
| 120 | `iyNZ.qFa1` | func | `(i32) -> (i32)` |
| 121 | `iyNZ.uDRu` | func | `(i32 i32) -> ()` |
| 122 | `iyNZ.yiJ6` | func | `(i32 i32) -> ()` |
| 123 | `iyNZ.nvHC` | func | `(i32 i32) -> ()` |
| 124 | `iyNZ.pADm` | func | `(i32 i32) -> ()` |
| 125 | `iyNZ.uogn` | func | `(i32 i32) -> ()` |
| 126 | `iyNZ.vH5S` | func | `(i32 i32) -> ()` |
| 127 | `iyNZ.EcAQ` | func | `(i32 i32) -> (i32)` |
| 128 | `iyNZ.U4Z2` | func | `(i32 i32) -> (i32)` |
| 129 | `iyNZ.qi23` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `iyNZ.SiPK` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `iyNZ.vJ8k` | func | `(i32 i32) -> ()` |
| 132 | `iyNZ.Mcf8` | func | `(i32 i32) -> ()` |
| 133 | `iyNZ.xbsU` | func | `(i32) -> (i32)` |
| 134 | `iyNZ.qjjh` | func | `(i32) -> (i32)` |
| 135 | `iyNZ.kwZj` | func | `(i32) -> (i32)` |
| 136 | `iyNZ.vrPc` | func | `(i32 i32) -> ()` |
| 137 | `iyNZ.PT9K` | func | `(i32 i32) -> ()` |
| 138 | `iyNZ.uyUD` | func | `(i32 i32 i32) -> ()` |
| 139 | `iyNZ.Nkd8` | func | `(i32 i32 i32) -> ()` |
| 140 | `iyNZ.HkLu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `iyNZ.OYMX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `iyNZ.ROBy` | func | `(i32 i32 i32) -> ()` |
| 143 | `iyNZ.ED5C` | func | `(i32 i32 i32) -> ()` |
| 144 | `iyNZ.qxbh` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `iyNZ.HK4n` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `iyNZ.GJ44` | func | `(i32 i32 i32) -> ()` |
| 147 | `iyNZ.tGPA` | func | `(i32 i32 i32) -> ()` |
| 148 | `iyNZ.i4M8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `iyNZ.XX50` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `iyNZ.ntoD` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `iyNZ.WPyU` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `iyNZ.CE9e` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `iyNZ.JBc1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 154 | `iyNZ.N6Vb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `iyNZ.ykip` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `iyNZ.bmp7` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `iyNZ.AW7s` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `iyNZ.mUK5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `iyNZ.qetK` | func | `(i32) -> (i32)` |
| 160 | `iyNZ.E54n` | func | `(i32) -> (i32)` |
| 161 | `iyNZ.Qgj9` | func | `(i32) -> (i32)` |
| 162 | `iyNZ.pfmz` | func | `(i32) -> (i32)` |
| 163 | `iyNZ.rI1l` | func | `() -> (i32)` |
| 164 | `iyNZ.isgL` | func | `() -> (i32)` |
| 165 | `iyNZ.i2Vg` | func | `() -> (i32)` |
| 166 | `iyNZ.VBFT` | func | `() -> (i32)` |
| 167 | `iyNZ.tOK7` | func | `(i32 i32) -> (i32)` |
| 168 | `iyNZ.hheW` | func | `(i32) -> ()` |
| 169 | `iyNZ.Vsdz` | func | `(i32) -> (i32)` |
| 170 | `iyNZ.ztzE` | func | `(i32) -> (i32)` |
| 171 | `iyNZ.ySU3` | func | `(i32 i32) -> ()` |
| 172 | `iyNZ.XQSr` | func | `(i32) -> (i32)` |
| 173 | `iyNZ.ICQr` | func | `(i32 i32) -> ()` |
| 174 | `iyNZ.IWY9` | func | `(i32) -> (i32)` |
| 175 | `iyNZ.jeMS` | func | `(i32) -> (i32)` |
| 176 | `iyNZ.W58I` | func | `(i32) -> ()` |
| 177 | `iyNZ.AI0h` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `iyNZ.pNlY` | func | `(i32) -> (i32)` |
| 179 | `iyNZ.A86p` | func | `(i32) -> (i32)` |
| 180 | `iyNZ.zE7A` | func | `(i32 i32) -> (i32)` |
| 181 | `iyNZ.qVgm` | func | `(i32 i32 i32) -> (i32)` |
| 182 | `iyNZ.vknf` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `iyNZ.U1aW` | func | `(i32) -> (i32)` |
| 184 | `iyNZ.wWiJ` | func | `(i32) -> (i32)` |
| 185 | `iyNZ.hK38` | func | `(i32) -> (i32)` |
| 186 | `iyNZ.n7NI` | func | `(i32 i32 i32 i32) -> ()` |
| 187 | `iyNZ.SrdL` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `iyNZ.XEIV` | func | `(i32 i32) -> ()` |
| 189 | `iyNZ.cNdI` | func | `(i32 i32 i32) -> ()` |
| 190 | `iyNZ.r9SB` | func | `(i32 i32) -> ()` |
| 191 | `iyNZ.DQRb` | func | `(i32 i32 i32) -> ()` |
| 192 | `iyNZ.AjZ0` | func | `(i32 i32) -> ()` |
| 193 | `iyNZ.DzZP` | func | `(i32 i32) -> ()` |
| 194 | `iyNZ.yvRg` | func | `(i32) -> (i32)` |
| 195 | `iyNZ.okyQ` | func | `(i32 i32) -> (i32)` |
| 196 | `iyNZ.ubNi` | func | `(i32) -> ()` |
| 197 | `iyNZ.IMyl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `iyNZ.dYBB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `iyNZ.y6Gv` | func | `(i32 i32) -> ()` |
| 200 | `iyNZ.WPQf` | func | `(i32 i32) -> ()` |
| 201 | `iyNZ.ThLw` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `iyNZ.kPtV` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `iyNZ.LB36` | func | `(i32 f32) -> ()` |
| 204 | `iyNZ.WKsr` | func | `(i32 f32) -> ()` |
| 205 | `iyNZ.c62a` | func | `(i32 i32) -> ()` |
| 206 | `iyNZ.cMoh` | func | `(i32 i32) -> ()` |
| 207 | `iyNZ.FDhD` | func | `(i32) -> (i32)` |
| 208 | `iyNZ.yFkZ` | func | `(i32) -> (i32)` |
| 209 | `iyNZ.sPHK` | func | `(i32) -> (i32)` |
| 210 | `iyNZ.qAOL` | func | `(i32) -> (i32)` |
| 211 | `iyNZ.BXbc` | func | `(i32 i32 i32) -> ()` |
| 212 | `iyNZ.XiPT` | func | `(i32 i32 i32) -> ()` |
| 213 | `iyNZ.nye0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `iyNZ.kh51` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `iyNZ.wA6P` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `iyNZ.x0UH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `iyNZ.i2iW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `iyNZ.a4YF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `iyNZ.QqL4` | func | `(i32 i32) -> ()` |
| 220 | `iyNZ.uGEW` | func | `(i32 i32) -> ()` |
| 221 | `iyNZ.tTEE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `iyNZ.hBdS` | func | `(i32 i32 i32 f32) -> ()` |
| 223 | `iyNZ.Eq1U` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `iyNZ.jpaF` | func | `(i32 i32) -> ()` |
| 225 | `iyNZ.NJZg` | func | `(i32 i32) -> ()` |
| 226 | `iyNZ.vQL3` | func | `(i32 i32 i32) -> (i32)` |
| 227 | `iyNZ.uAlW` | func | `(i32) -> (i32)` |
| 228 | `iyNZ.olSE` | func | `(i32) -> (i32)` |
| 229 | `iyNZ.ZDGP` | func | `(i32 i32) -> ()` |
| 230 | `iyNZ.n7v7` | func | `(i32 i32 i32) -> (i32)` |
| 231 | `iyNZ.xwyc` | func | `(i32 i32) -> ()` |
| 232 | `iyNZ.FvBp` | func | `(i32 i32) -> ()` |
| 233 | `iyNZ.Dhhe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 234 | `iyNZ.fjVx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `iyNZ.uQNe` | func | `(i32 i32 i32) -> ()` |
| 236 | `iyNZ.mxY5` | func | `(i32 i32 i32) -> ()` |
| 237 | `iyNZ.l21Y` | func | `(i32 i32) -> ()` |
| 238 | `iyNZ.hiKv` | func | `(i32 i32) -> ()` |
| 239 | `iyNZ.MTZh` | func | `(i32 i32) -> ()` |
| 240 | `iyNZ.yhZF` | func | `(i32 i32) -> ()` |
| 241 | `iyNZ.mwpv` | func | `(i32 i32) -> ()` |
| 242 | `iyNZ.WZVD` | func | `(i32 i32) -> ()` |
| 243 | `iyNZ.k3Mc` | func | `(i32 f32 f32) -> ()` |
| 244 | `iyNZ.dRRC` | func | `(i32 f32 f32) -> ()` |
| 245 | `iyNZ.DmPH` | func | `(i32 i32 i32 i32) -> ()` |
| 246 | `iyNZ.TuOF` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `iyNZ.UaXG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 248 | `iyNZ.a2uX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `iyNZ.CN3K` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `iyNZ.PDOd` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `iyNZ.kEMg` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `iyNZ.cxlb` | func | `(i32 i32 i32 i32) -> ()` |
| 253 | `iyNZ.DJqg` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `iyNZ.fIdZ` | func | `(i32) -> ()` |
| 255 | `iyNZ.UJCn` | func | `(i32 i32) -> ()` |
| 256 | `iyNZ.SXuP` | func | `(i32 i32) -> ()` |
| 257 | `iyNZ.xYcu` | func | `(i32 i32) -> ()` |
| 258 | `iyNZ.M4j8` | func | `(i32 i32) -> ()` |
| 259 | `iyNZ.zDVR` | func | `(i32 i32) -> ()` |
| 260 | `iyNZ.vAtW` | func | `(i32 i32) -> ()` |
| 261 | `iyNZ.g3b0` | func | `(i32 i32) -> ()` |
| 262 | `iyNZ.TJe8` | func | `(i32 i32) -> ()` |
| 263 | `iyNZ.gjee` | func | `(i32) -> (i32)` |
| 264 | `iyNZ.USN5` | func | `(i32) -> (i32)` |
| 265 | `iyNZ.rGFq` | func | `(i32) -> (i32)` |
| 266 | `iyNZ.rRVs` | func | `(i32) -> (i32)` |
| 267 | `iyNZ.AUCq` | func | `(i32) -> ()` |
| 268 | `iyNZ.dnrO` | func | `(i32 i32 i32 i32) -> ()` |
| 269 | `iyNZ.uiCD` | func | `(i32) -> ()` |
| 270 | `iyNZ.R0p6` | func | `(i32) -> (i32)` |
| 271 | `iyNZ.vx0w` | func | `(i32) -> (i32)` |
| 272 | `iyNZ.tHQQ` | func | `(i32 i32) -> ()` |
| 273 | `iyNZ.sHfi` | func | `(i32) -> ()` |
| 274 | `iyNZ.Z12J` | func | `(i32 i32) -> ()` |
| 275 | `iyNZ.vsPY` | func | `(i32) -> (i32)` |
| 276 | `iyNZ.zbJv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 277 | `iyNZ.X1Uj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `iyNZ.e1k2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `iyNZ.k3O1` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `iyNZ.vis7` | func | `(i32 i32) -> (i32)` |
| 281 | `iyNZ.Cdv4` | func | `(i32 i32) -> (i32)` |
| 282 | `iyNZ.mZ9A` | func | `(i32 i32) -> (i32)` |
| 283 | `iyNZ.nv3U` | func | `(f64) -> (i32)` |
| 284 | `iyNZ.sLmQ` | func | `(i32 i32) -> (i32)` |
| 285 | `iyNZ.s9WI` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `WOuH` | func | 2334 | `(i32 i32) -> ()` |
| `FzoY` | func | 2335 | `(i32 f64) -> (i32)` |
| `osV0` | func | 2737 | `(i32 i32) -> ()` |
| `wonQ` | func | 3113 | `() -> (i32 i32)` |
| `SguC` | func | 1341 | `(i32 i32) -> (i32)` |
| `Tqqr` | func | 1931 | `(i32 i32) -> (i32)` |
| `Mf6v` | func | 1483 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `EbsL` | func | 1143 | `(i32 i32) -> (i32)` |
| `dTqH` | func | 1260 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `abqm` | func | 1328 | `(i32) -> (i32)` |
| `bQjf` | func | 1253 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `H7dT` | func | 1534 | `(i32 i32 i32 i32) -> (i32)` |
| `f9Yn` | func | 2551 | `(i32) -> (i32)` |
| `jIlg` | func | 1434 | `(i32 f64 f64) -> (i32)` |
| `pOj0` | func | 1598 | `(i32 i32 i32 i32) -> (i32)` |
| `yckV` | func | 3135 | `(i32 i32 i32 i32) -> ()` |
| `cHnJ` | func | 2090 | `(i32 f64 f64 f64) -> (i32)` |
| `ewC1` | func | 1989 | `(i32) -> (i32)` |
| `YcX7` | func | 1488 | `() -> (i32)` |
| `X2Y7` | func | 2633 | `(i32) -> ()` |
| `EUuP` | func | 3099 | `(i32) -> (i32 i32)` |
| `B6Lt` | func | 3250 | `() -> (f64)` |
| `JFz2` | global | 1 | `` |
| `VkHm` | func | 2570 | `(i32 i32) -> ()` |
| `LKH4` | func | 1632 | `(i32 i32) -> (i32)` |
| `bDpi` | func | 2553 | `(i32) -> (i32)` |
| `iToj` | func | 1643 | `(i32 i32) -> ()` |
| `ou3U` | func | 875 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `DfFY` | func | 1321 | `(i32) -> (i32)` |
| `wwUV` | func | 1459 | `(i32 i32) -> (i32)` |
| `b0hj` | func | 2418 | `(i32 i32) -> (i32)` |
| `E6qh` | func | 2555 | `(i32) -> (i32)` |
| `W5oY` | func | 2872 | `(i32) -> (i32)` |
| `eAsp` | func | 1796 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kJml` | func | 2557 | `(i32) -> (i32)` |
| `qf1f` | func | 2043 | `(i32 i32) -> ()` |
| `QDYN` | func | 1938 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `QoI4` | func | 3098 | `(i32) -> (i32 i32)` |
| `pzJt` | func | 758 | `(i32 i32 i32 i32) -> (i32)` |
| `ibND` | func | 2552 | `(i32) -> (i32)` |
| `Ixe8` | func | 2579 | `(i32) -> (i32)` |
| `op2Y` | func | 1206 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gnLV` | func | 2073 | `(i32 f64) -> (i32)` |
| `WcfM` | func | 3103 | `(i32) -> (i32 i32)` |
| `f2Se` | func | 762 | `(i32) -> (i32)` |
| `ytpu` | func | 1552 | `(i32 i32) -> (i32)` |
| `k6TN` | func | 1368 | `(i32 i32) -> (i32)` |
| `TryA` | func | 2568 | `(i32) -> (i32)` |
| `pbVP` | func | 2219 | `(i32 i32) -> (i32)` |
| `nnHl` | func | 1365 | `(i32) -> ()` |
| `jLsY` | func | 3035 | `() -> ()` |
| `Fk4t` | func | 912 | `(i32 i32) -> (i32)` |
| `VWAz` | func | 2588 | `(i32) -> (i32)` |
| `sQ3V` | func | 2252 | `(i32 i32) -> (i32)` |
| `Rk7n` | func | 1530 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `y5Ht` | func | 1439 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `szac` | func | 2859 | `(i32) -> (i32)` |
| `XwTS` | func | 2851 | `(i32) -> (i32)` |
| `iELg` | func | 3199 | `(i32 i32 i32) -> ()` |
| `jlTU` | global | 2 | `` |
| `hH74` | func | 2416 | `(i32 i32) -> (i32)` |
| `v4b0` | func | 2566 | `(i32) -> ()` |
| `GT1C` | func | 3278 | `() -> (i32)` |
| `BkT8` | func | 434 | `(i32 f64 i32) -> (i32)` |
| `dyBm` | func | 3066 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `hzRS` | func | 3100 | `(i32) -> (i32 i32)` |
| `BXRQ` | func | 3088 | `(i32 i32) -> (i32 i32)` |
| `L08S` | func | 2448 | `(i32 i32) -> (i32)` |
| `PCnu` | func | 1384 | `(i32 i32 i32) -> (i32)` |
| `Jb4N` | func | 2621 | `(i32 i32) -> ()` |
| `hK4k` | func | 2670 | `() -> (i32)` |
| `zb1s` | func | 685 | `(i32 i32) -> (i32)` |
| `m1Q7` | func | 3212 | `(i32) -> ()` |
| `LG2F` | func | 2556 | `(i32) -> (i32)` |
| `ymKX` | func | 728 | `(i32 i32) -> (i32)` |
| `YwwC` | func | 2365 | `(i32 i32) -> ()` |
| `hYEq` | func | 3094 | `(i32 i32) -> (i32 i32)` |
| `tMeT` | func | 932 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `u94m` | func | 3091 | `(i32 i32) -> (i32 i32)` |
| `xMsb` | func | 1144 | `(i32 i32) -> ()` |
| `uyl9` | func | 2394 | `(i32 i32 i32 i32) -> ()` |
| `vQHH` | func | 2554 | `(i32) -> (i32)` |
| `pcqu` | func | 3255 | `(i32) -> ()` |
| `LXgb` | func | 911 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `FHe6` | func | 3143 | `(i32 i32 i32) -> ()` |
| `DrHo` | func | 3277 | `() -> (i32)` |
| `fGWi` | func | 2590 | `(i32) -> (i32)` |
| `mpUR` | func | 1876 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `k3TI` | func | 3101 | `(i32) -> (i32 i32)` |
| `x1oR` | func | 1946 | `(i32) -> ()` |
| `Tl8v` | func | 1871 | `() -> (i32)` |
| `TubR` | func | 2749 | `(i32 i32) -> ()` |
| `HBSK` | func | 3172 | `() -> (i32)` |
| `iwvK` | func | 944 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qJ1D` | func | 2460 | `(i32 i32 i32 i32) -> (i32)` |
| `Xtb6` | func | 700 | `(i32 i32) -> (i32)` |
| `aV0D` | func | 3254 | `(i32) -> (i32)` |
| `u8V3` | func | 1647 | `(i32 f64 f64 f64) -> (i32)` |
| `z92R` | func | 1790 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PdJH` | func | 2571 | `(i32) -> (i32)` |
| `mql5` | func | 1563 | `(i32 i32) -> (i32)` |
| `N0FZ` | func | 3205 | `(i32) -> ()` |
| `RTfg` | func | 2415 | `(i32 i32) -> (i32)` |
| `iZHE` | func | 3115 | `() -> (i32 i32)` |
| `RWdk` | func | 2209 | `(i32 f64) -> (i32)` |
| `EFvh` | func | 2490 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `KMOg` | func | 2589 | `(i32) -> (i32)` |
| `RPq2` | func | 1492 | `(i32) -> (i32)` |
| `U6fA` | func | 3054 | `(i32 i32) -> (i32)` |
| `brjq` | func | 2669 | `(i32 i32) -> ()` |
| `QEJN` | func | 719 | `(f64) -> (f64)` |
| `n4ZJ` | func | 1567 | `(i32 f64) -> (f64)` |
| `Q5uF` | func | 2550 | `(i32) -> (f64)` |
| `rKOt` | func | 2005 | `(i32) -> (i32)` |
| `pMt5` | func | 1564 | `(i32 i32) -> (i32)` |
| `aedN` | func | 696 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mfeE` | func | 3090 | `(i32 i32) -> (i32 i32)` |
| `MCRq` | func | 1862 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `b5EA` | func | 3102 | `(i32) -> (i32 i32)` |
| `VUdk` | func | 2006 | `(i32 i32 i32 i32) -> ()` |
| `Gkjo` | func | 2651 | `(i32) -> ()` |
| `z6Zj` | func | 1540 | `(i32 i32) -> (i32)` |
| `kOyx` | func | 3089 | `(i32 i32) -> (i32 i32)` |
| `pECY` | func | 2276 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RM0V` | func | 2558 | `(i32) -> (i32)` |
| `BlSQ` | func | 3060 | `(i32 i32 i32 i32) -> (i32)` |
| `Ng56` | func | 2580 | `(i32 i32) -> (i32)` |
| `jJHZ` | func | 1892 | `(i32 i32 i32 i32) -> (i32)` |
| `Pgzz` | func | 2569 | `(i32) -> (i32)` |
| `BLcl` | func | 2134 | `(i32 i32) -> (i32)` |
| `EFVi` | func | 2882 | `(i32) -> (i32)` |
| `m9lN` | func | 3083 | `(i32 i32 i32) -> (i32 i32)` |
| `yh51` | func | 2559 | `(i32) -> (i32)` |
| `GgAF` | func | 1772 | `(i32) -> (i32)` |
| `N9kt` | func | 2581 | `(i32 i32) -> (i32)` |
| `xgVR` | func | 1511 | `(i32 i32 i32 i32) -> ()` |
| `X0n5` | func | 782 | `(i32 i32 i32) -> (i32)` |
| `l8wz` | func | 1914 | `(i32 i32 f64 f64 f64) -> ()` |
| `VfLi` | func | 1578 | `(i32 i32 i32) -> (i32)` |
| `YPjx` | func | 1254 | `(i32 i32 i32 i32) -> (i32)` |
| `Dzh7` | func | 1682 | `(i32 i32 i32 i32) -> (i32)` |
| `kDC0` | func | 1809 | `(i32 i32) -> (i32)` |
| `Ad9D` | func | 765 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `pefP` | func | 631 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `K9U2` | func | 3206 | `() -> ()` |
| `VY85` | func | 3092 | `(i32 i32) -> (i32 i32)` |
| `wdxs` | func | 579 | `(i32 i32 i32) -> (i32)` |
| `TnZQ` | func | 1284 | `(i32 i32) -> (i32)` |
| `EiZu` | func | 1308 | `(i32 i32 i32) -> ()` |
| `ZPSa` | func | 3093 | `(i32 i32) -> (i32 i32)` |
| `neSG` | func | 1921 | `(i32 i32) -> ()` |
| `Io4d` | func | 2108 | `(i32 i32) -> ()` |
| `EfcE` | func | 1712 | `(i32) -> ()` |
| `KhZb` | func | 3084 | `(i32 i32 i32) -> (i32 i32)` |
| `JL6g` | func | 2487 | `(i32) -> (i32)` |
| `YNSK` | func | 2892 | `(i32) -> ()` |
| `doby` | func | 2417 | `(i32 i32) -> (i32)` |
| `iUvx` | func | 2565 | `(i32 i32) -> ()` |
| `hpON` | func | 2507 | `(i32) -> (i32)` |
| `ho25` | func | 1750 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `nxVF` | func | 2536 | `(i32 i32) -> ()` |
| `bdMv` | func | 2537 | `(i32) -> (i32)` |
| `lu6z` | func | 3144 | `(i32 i32) -> ()` |
| `Pfki` | func | 1303 | `(i32 i32 i32) -> (i32)` |
| `uKkb` | func | 2914 | `(i32) -> (i32)` |
| `laB4` | func | 1433 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `XJlw` | func | 3114 | `() -> (i32 i32)` |
| `naC7` | func | 2634 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 748 · max 748
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2031320, `i32` = i32.const 2031948

## Functions

- 3,002 bodies · 4,217,291 code bytes · avg 1.4 KB
- instruction scan: 3,002 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 158 |
| <= 64 bytes | 102 |
| <= 128 bytes | 254 |
| <= 256 bytes | 385 |
| <= 512 bytes | 706 |
| <= 1024 bytes | 601 |
| <= 2048 bytes | 438 |
| <= 4096 bytes | 191 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 194,730 | 88,452 | local.get×26050, i32.const×9849, i32.load×5607, local.set×4855, local.tee×4552 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 107,750 | 52,265 | local.get×14610, i32.const×6227, i32.add×3053, local.set×2956, i32.load×2864 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,699 | 21,474 | local.get×6240, i32.const×2842, local.set×1235, i32.add×1137, i32.load×1019 |
| 3 | `(i32 i32) -> ()` | 105 | 36,568 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,739 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1045 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,834 | 19,823 | local.get×5158, i32.const×2316, local.tee×1177, i32.add×1064, local.set×999 |
| 6 | `(i32 i32) -> ()` | 92 | 25,549 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> (i32)` | 77 | 18,923 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 25 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,817 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 56 | 17,781 | 8,189 | local.get×2292, i32.const×1035, i32.load×479, i32.add×456, local.tee×418 |
| 39 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 110 | 27,569 | 13,050 | local.get×3796, i32.const×1688, i32.load×857, local.set×787, i32.add×673 |
| 215 | `(i32 i32) -> ()` | 10 | 31,958 | 15,423 | local.get×5451, i32.load×1490, i32.const×1178, end×971, i32.add×877 |
| 233 | `(i32) -> ()` | 19 | 22,512 | 10,554 | local.get×2642, i32.load×1431, i32.const×1155, local.tee×969, end×828 |
| 760 | `(i32 i32 i32 i32) -> ()` | 73 | 31,251 | 14,677 | local.get×4321, i32.const×1833, i32.load×1038, i32.add×858, local.set×828 |
| 1645 | `(i32 i32) -> (i32)` | 180 | 53,454 | 19,331 | local.get×6422, i32.const×2532, i64.store×1860, i64.const×1049, i64.load×1026 |
| 2070 | `(i32 i32) -> ()` | 111 | 39,746 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2685 | `(i32 i32) -> ()` | 401 | 142,573 | 64,254 | local.get×18439, i32.const×8018, local.set×3832, i32.load×3146, end×2806 |
| 2953 | `(i32 i32 i32 i32) -> ()` | 137 | 31,374 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2973 | `(i32 i32) -> ()` | 146 | 34,377 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILLUM
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 564,861 |
| `i32.const` | 236,661 |
| `local.tee` | 104,434 |
| `local.set` | 99,806 |
| `i32.load` | 98,120 |
| `i32.add` | 91,109 |
| `end` | 83,102 |
| `br_if` | 67,509 |
| `i32.store` | 48,353 |
| `block` | 38,864 |
| `i64.const` | 33,787 |
| `i64.store` | 33,109 |
| `if` | 31,899 |
| `call` | 30,561 |
| `i32.sub` | 25,757 |
| `i64.load` | 24,658 |
| `br` | 24,478 |
| `i32.eqz` | 20,406 |
| `select` | 17,911 |
| `i32.and` | 17,612 |
| `i32.shl` | 17,322 |
| `i32.ne` | 16,679 |
| `i32.load8_u` | 15,976 |
| `i32.eq` | 14,703 |
| `i32.store8` | 13,084 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,002/3,002 (degraded: 0)
