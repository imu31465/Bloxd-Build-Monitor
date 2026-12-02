# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `e4gpbt.0c8acc4d` · analyzed 2026-12-02T20:23:43+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.4f96e4c6ec1320e89e66.wasm
> 5,572,922 bytes (5.3 MB) · sha256 `85a659a9d74209d3…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,569,701 → 5,572,922 bytes (+3,221)
- code bytes 4,433,064 → 4,436,265
- data bytes 1,088,741 → 1,088,761
- name-section module id `f4a4ce6d672df217.12782` → `e907d9eff64a186a.12782` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,178 / 396 |
| Exports / imports | 172 / 397 |
| Code bytes (function bodies) | 4,436,265 (4.2 MB) |
| Total local variables | 34,004 |
| Instructions (scanable bodies) | 2,074,108 |
| Data segments / bytes | 3,616 / 1,088,761 |
| Element segments / entries | 1 / 862 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `e907d9eff64a186a.12782` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,599 | 185 |
| 2 | import | 4,770 | 397 |
| 3 | function | 3,237 | 3178 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,731 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,442,086 | 3178 |
| 11 | data | 1,118,018 | 3616 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

397 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `oGEV.CKzF` | memory | `[128..14648]` |
| 0 | `oGEV.xDZO` | func | `(i32) -> (i32)` |
| 1 | `oGEV.iZEh` | func | `(i32) -> (f64)` |
| 2 | `oGEV.zXYU` | func | `() -> (i32)` |
| 3 | `oGEV.pzWM` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `oGEV.B8GI` | func | `(i32) -> ()` |
| 5 | `oGEV.VaUd` | func | `(i32 i32) -> (i32)` |
| 6 | `oGEV.ivwf` | func | `(i32) -> (i32)` |
| 7 | `oGEV.qkJv` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `oGEV.BhPk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `oGEV.c2x9` | func | `(i32) -> (i32)` |
| 10 | `oGEV.dvau` | func | `(i32 i32) -> ()` |
| 11 | `oGEV.r3nD` | func | `(i32 i32) -> ()` |
| 12 | `oGEV.gfbx` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `oGEV.L1HJ` | func | `(i32 i32) -> (i32)` |
| 14 | `oGEV.FZI4` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `oGEV.HMda` | func | `(i32) -> (i32)` |
| 16 | `oGEV.IswN` | func | `(i32 i32) -> (i32)` |
| 17 | `oGEV.LMrz` | func | `(i32 i32) -> (i32)` |
| 18 | `oGEV.O7vI` | func | `(i32 i32) -> ()` |
| 19 | `oGEV.YljK` | func | `(i32) -> (i32)` |
| 20 | `oGEV.CcbQ` | func | `(i32) -> (i32)` |
| 21 | `oGEV.shog` | func | `(i32) -> (i32)` |
| 22 | `oGEV.rM97` | func | `(i32 i32) -> (i32)` |
| 23 | `oGEV.P77R` | func | `(i32 i32 i32) -> ()` |
| 24 | `oGEV.fUHV` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `oGEV.TjKb` | func | `(i32) -> (i32)` |
| 26 | `oGEV.spDm` | func | `(i32 i32) -> (i32)` |
| 27 | `oGEV.NoUH` | func | `(i32 i32) -> ()` |
| 28 | `oGEV.VTef` | func | `(i32) -> (i32)` |
| 29 | `oGEV.MpnG` | func | `(i32) -> (i32)` |
| 30 | `oGEV.s5EF` | func | `(i32) -> (i32)` |
| 31 | `oGEV.tsOA` | func | `(i32) -> (i32)` |
| 32 | `oGEV.Hqja` | func | `(i32) -> (i32)` |
| 33 | `oGEV.eOMD` | func | `(i32 i32 i32) -> ()` |
| 34 | `oGEV.lIXJ` | func | `(i32 i32) -> (i32)` |
| 35 | `oGEV.sIT0` | func | `(i32) -> (i32)` |
| 36 | `oGEV.qcTf` | func | `(i32) -> (i32)` |
| 37 | `oGEV.mVc7` | func | `(i32) -> ()` |
| 38 | `oGEV.SNLS` | func | `(i32) -> (i32)` |
| 39 | `oGEV.wAyY` | func | `(i32) -> (i32)` |
| 40 | `oGEV.Jes9` | func | `(i32) -> ()` |
| 41 | `oGEV.tNbY` | func | `(i32 i32) -> (i32)` |
| 42 | `oGEV.GIcJ` | func | `(i32) -> ()` |
| 43 | `oGEV.oO0L` | func | `(i32 i32) -> ()` |
| 44 | `oGEV.z7JH` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `oGEV.IpgN` | func | `(i32) -> ()` |
| 46 | `oGEV.i47V` | func | `(i32) -> ()` |
| 47 | `oGEV.RY1X` | func | `() -> (i32)` |
| 48 | `oGEV.NZjn` | func | `(i32 i32) -> (i32)` |
| 49 | `oGEV.cFzP` | func | `(i32 i32) -> (i32)` |
| 50 | `oGEV.DB2F` | func | `(i32) -> (i32)` |
| 51 | `oGEV.Eiw5` | func | `(i32) -> (i32)` |
| 52 | `oGEV.UCXQ` | func | `(i32) -> (i32)` |
| 53 | `oGEV.xqhr` | func | `(i32) -> (i32)` |
| 54 | `oGEV.mm3j` | func | `(i32) -> ()` |
| 55 | `oGEV.ApjN` | func | `(i32 i32) -> (i32)` |
| 56 | `oGEV.PQrH` | func | `(i32) -> (i32)` |
| 57 | `oGEV.QBjz` | func | `(i32 i32) -> ()` |
| 58 | `oGEV.sQYM` | func | `(i32 i32) -> (i32)` |
| 59 | `oGEV.NgqA` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `oGEV.I4A7` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `oGEV.rEtf` | func | `(i32) -> (i32)` |
| 62 | `oGEV.LPxk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 63 | `oGEV.s7EQ` | func | `(i32 i32 i32) -> ()` |
| 64 | `oGEV.ZNIO` | func | `(i32 i32) -> ()` |
| 65 | `oGEV.SBvR` | func | `(i32) -> (i32)` |
| 66 | `oGEV.KDmD` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 67 | `oGEV.STVv` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 68 | `oGEV.cux6` | func | `(i32) -> ()` |
| 69 | `oGEV.FyLr` | func | `(i32 i32 i32) -> ()` |
| 70 | `oGEV.RT8J` | func | `(i32 i32) -> ()` |
| 71 | `oGEV.IsAp` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 72 | `oGEV.koB9` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `oGEV.v8ks` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 74 | `oGEV.RCVL` | func | `(i32 i32 f64) -> ()` |
| 75 | `oGEV.B3gl` | func | `(i32) -> (i32)` |
| 76 | `oGEV.qiLs` | func | `(i32 i32) -> ()` |
| 77 | `oGEV.d2qh` | func | `(i32 i32 i32) -> ()` |
| 78 | `oGEV.XtcU` | func | `(i32 i32 i32 i32) -> ()` |
| 79 | `oGEV.VvN4` | func | `(i32 i32) -> ()` |
| 80 | `oGEV.hy7M` | func | `(i32 i32 i32) -> ()` |
| 81 | `oGEV.M9Vn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 82 | `oGEV.stnM` | func | `(i32) -> ()` |
| 83 | `oGEV.jhCp` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 84 | `oGEV.H7AC` | func | `(i32 i32 i32) -> ()` |
| 85 | `oGEV.SaBc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `oGEV.DEsV` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `oGEV.CK7m` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 88 | `oGEV.Erva` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 89 | `oGEV.sp7O` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `oGEV.WCTM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 91 | `oGEV.huAg` | func | `(i32 i32 i32) -> ()` |
| 92 | `oGEV.FHGs` | func | `(i32) -> ()` |
| 93 | `oGEV.rFsj` | func | `(i32) -> (i32)` |
| 94 | `oGEV.cSad` | func | `(i32 i32) -> (i32)` |
| 95 | `oGEV.xSwr` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `oGEV.NM3O` | func | `(i32 i32 i32) -> ()` |
| 97 | `oGEV.ytN6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `oGEV.Hng2` | func | `() -> (f64)` |
| 99 | `oGEV.g5gB` | func | `() -> (f64)` |
| 100 | `oGEV.aq25` | func | `(i32 i32) -> ()` |
| 101 | `oGEV.ezfF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `oGEV.ffxj` | func | `(i32) -> (i32)` |
| 103 | `oGEV.p8W1` | func | `(i32) -> (i32)` |
| 104 | `oGEV.eJgA` | func | `() -> (i32)` |
| 105 | `oGEV.ZBt6` | func | `() -> (i32)` |
| 106 | `oGEV.Ljnf` | func | `() -> (i32)` |
| 107 | `oGEV.nO3x` | func | `() -> (i32)` |
| 108 | `oGEV.v4ja` | func | `(i32 i32) -> (i32)` |
| 109 | `oGEV.BYdU` | func | `(i32) -> ()` |
| 110 | `oGEV.BJGk` | func | `(i32) -> (i32)` |
| 111 | `oGEV.oFN2` | func | `(i32 i32) -> (i32)` |
| 112 | `oGEV.P4UZ` | func | `() -> (f64)` |
| 113 | `oGEV.qGUj` | func | `(i32) -> (i32)` |
| 114 | `oGEV.KvQ2` | func | `(i32 i32) -> ()` |
| 115 | `oGEV.pA8P` | func | `(i32 i32) -> ()` |
| 116 | `oGEV.tizn` | func | `(i32 i32) -> ()` |
| 117 | `oGEV.EBaU` | func | `(i32 f32) -> ()` |
| 118 | `oGEV.sGj7` | func | `(i32 f32) -> ()` |
| 119 | `oGEV.AFRC` | func | `(i32 i32) -> ()` |
| 120 | `oGEV.bVNa` | func | `(i32 i32) -> ()` |
| 121 | `oGEV.gPEh` | func | `(i32 i32) -> ()` |
| 122 | `oGEV.TcCy` | func | `(i32 i32) -> ()` |
| 123 | `oGEV.ChoQ` | func | `(i32 i32 i32) -> ()` |
| 124 | `oGEV.ejRU` | func | `(i32 i32) -> (i32)` |
| 125 | `oGEV.oPnn` | func | `(i32 i32) -> ()` |
| 126 | `oGEV.rasN` | func | `(i32 i32) -> ()` |
| 127 | `oGEV.OV8Q` | func | `(i32 i32) -> ()` |
| 128 | `oGEV.kUw2` | func | `(i32 i32) -> ()` |
| 129 | `oGEV.XAoh` | func | `(i32 f64) -> ()` |
| 130 | `oGEV.JNCe` | func | `(i32 f64) -> ()` |
| 131 | `oGEV.ERQP` | func | `(i32 i32) -> ()` |
| 132 | `oGEV.brFY` | func | `(i32 i32 i32) -> ()` |
| 133 | `oGEV.OMEE` | func | `(i32 i32) -> ()` |
| 134 | `oGEV.bkJp` | func | `(i32 i32) -> (i32)` |
| 135 | `oGEV.CMhF` | func | `(i32 i32 i32) -> ()` |
| 136 | `oGEV.OhqB` | func | `(i32 i32 i32) -> ()` |
| 137 | `oGEV.E7jw` | func | `(i32 i32) -> (i32)` |
| 138 | `oGEV.FXt7` | func | `(i32 i32) -> (i32)` |
| 139 | `oGEV.oWP5` | func | `(i32 i32 i32) -> ()` |
| 140 | `oGEV.UliP` | func | `(i32 i32 i32) -> ()` |
| 141 | `oGEV.l60t` | func | `(i32 i32) -> (i32)` |
| 142 | `oGEV.xxf7` | func | `(i32) -> (i32)` |
| 143 | `oGEV.OxMQ` | func | `(i32) -> (i32)` |
| 144 | `oGEV.vNDn` | func | `(i32 i32) -> ()` |
| 145 | `oGEV.CL5p` | func | `(i32 i32) -> ()` |
| 146 | `oGEV.vQrq` | func | `(i32 i32) -> ()` |
| 147 | `oGEV.e5iA` | func | `(i32 i32) -> ()` |
| 148 | `oGEV.cxSY` | func | `(i32 i32) -> ()` |
| 149 | `oGEV.k2qB` | func | `(i32 i32) -> ()` |
| 150 | `oGEV.w7Bp` | func | `(i32 i32) -> ()` |
| 151 | `oGEV.G92k` | func | `(i32 f64) -> ()` |
| 152 | `oGEV.qzqo` | func | `(i32 i32) -> ()` |
| 153 | `oGEV.QcCa` | func | `(i32 i32) -> ()` |
| 154 | `oGEV.BoCX` | func | `(i32 i32) -> ()` |
| 155 | `oGEV.UMag` | func | `(i32 i32) -> ()` |
| 156 | `oGEV.l4jF` | func | `(i32 i32) -> ()` |
| 157 | `oGEV.TDpa` | func | `(i32 i32) -> ()` |
| 158 | `oGEV.ltnG` | func | `(i32 i32) -> ()` |
| 159 | `oGEV.DGDk` | func | `(i32 i32) -> ()` |
| 160 | `oGEV.hPek` | func | `(i32 i32) -> ()` |
| 161 | `oGEV.WpBL` | func | `(i32 i32 i32) -> ()` |
| 162 | `oGEV.EcLd` | func | `(i32 i32 i32) -> ()` |
| 163 | `oGEV.R9CA` | func | `(i32 i32) -> (i32)` |
| 164 | `oGEV.ieUj` | func | `(i32 i32) -> (i32)` |
| 165 | `oGEV.UNw4` | func | `(i32 i32) -> ()` |
| 166 | `oGEV.AmvZ` | func | `(i32 i32) -> ()` |
| 167 | `oGEV.EybE` | func | `(i32 f64) -> ()` |
| 168 | `oGEV.U2Qp` | func | `(i32 i32) -> ()` |
| 169 | `oGEV.KrAh` | func | `(i32 i32) -> ()` |
| 170 | `oGEV.IOC9` | func | `(i32 i32) -> ()` |
| 171 | `oGEV.Ht8h` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 172 | `oGEV.euKy` | func | `(i32 f64) -> ()` |
| 173 | `oGEV.cCeG` | func | `(i32 f64) -> ()` |
| 174 | `oGEV.VyEb` | func | `(i32 f64) -> ()` |
| 175 | `oGEV.wh3m` | func | `(i32 f64) -> ()` |
| 176 | `oGEV.Lrti` | func | `(i32 i32) -> ()` |
| 177 | `oGEV.UfRs` | func | `(i32 i32) -> ()` |
| 178 | `oGEV.OefC` | func | `(i32 i32) -> ()` |
| 179 | `oGEV.iMdo` | func | `(i32 i32) -> ()` |
| 180 | `oGEV.yAVW` | func | `(i32 i32) -> ()` |
| 181 | `oGEV.KTcX` | func | `(i32 i32 i32) -> ()` |
| 182 | `oGEV.rsU7` | func | `(i32 i32) -> ()` |
| 183 | `oGEV.mBsT` | func | `(i32 f32) -> ()` |
| 184 | `oGEV.o5ij` | func | `(i32 i32) -> ()` |
| 185 | `oGEV.hHV6` | func | `(i32 i32) -> ()` |
| 186 | `oGEV.PKQ8` | func | `(i32 i32) -> ()` |
| 187 | `oGEV.NnMI` | func | `(i32 i32) -> ()` |
| 188 | `oGEV.ij4t` | func | `(i32 i32) -> ()` |
| 189 | `oGEV.vPb8` | func | `(i32 i32) -> ()` |
| 190 | `oGEV.cr3Y` | func | `(i32 i32) -> ()` |
| 191 | `oGEV.TJr2` | func | `(i32 i32) -> ()` |
| 192 | `oGEV.xSk6` | func | `(i32 i32) -> ()` |
| 193 | `oGEV.nAlR` | func | `(i32 i32) -> ()` |
| 194 | `oGEV.uP4y` | func | `(i32 i32) -> ()` |
| 195 | `oGEV.qDtp` | func | `(i32 i32) -> ()` |
| 196 | `oGEV.omxa` | func | `(i32 i32) -> (i32)` |
| 197 | `oGEV.MwXX` | func | `(i32 i32 i32 i32) -> ()` |
| 198 | `oGEV.KEbg` | func | `(i32 i32) -> ()` |
| 199 | `oGEV.sAzO` | func | `(i32 i32 i32) -> ()` |
| 200 | `oGEV.PWl2` | func | `(i32 i32) -> (i32)` |
| 201 | `oGEV.waD9` | func | `(i32) -> (i32)` |
| 202 | `oGEV.HRVs` | func | `(i32 i32) -> ()` |
| 203 | `oGEV.lfxo` | func | `(i32 i32) -> ()` |
| 204 | `oGEV.iPVT` | func | `(i32 i32) -> ()` |
| 205 | `oGEV.A8xV` | func | `(i32 i32) -> ()` |
| 206 | `oGEV.B4Fj` | func | `(i32 i32) -> ()` |
| 207 | `oGEV.Nshm` | func | `(i32 i32) -> ()` |
| 208 | `oGEV.XGaV` | func | `(i32 i32) -> ()` |
| 209 | `oGEV.G4iJ` | func | `(i32 i32) -> ()` |
| 210 | `oGEV.KYJs` | func | `(i32) -> (i32)` |
| 211 | `oGEV.Gi9O` | func | `(i32 i32 i32) -> ()` |
| 212 | `oGEV.LJOm` | func | `(i32 i32) -> ()` |
| 213 | `oGEV.V4jY` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `oGEV.GN9u` | func | `(i32 i32) -> ()` |
| 215 | `oGEV.urgk` | func | `(i32) -> ()` |
| 216 | `oGEV.kvwh` | func | `(i32 i32) -> ()` |
| 217 | `oGEV.tdgB` | func | `(i32) -> (i32)` |
| 218 | `oGEV.r1mG` | func | `(i32 i32 i32) -> ()` |
| 219 | `oGEV.roGZ` | func | `(i32 i32) -> ()` |
| 220 | `oGEV.q4I7` | func | `(i32 i32) -> ()` |
| 221 | `oGEV.H7fD` | func | `(i32 i32) -> ()` |
| 222 | `oGEV.v2sk` | func | `(i32 i32) -> ()` |
| 223 | `oGEV.s8r2` | func | `(i32 i32) -> (i32)` |
| 224 | `oGEV.TRRH` | func | `(i32 i32) -> ()` |
| 225 | `oGEV.Ofl9` | func | `(i32 i32) -> ()` |
| 226 | `oGEV.rTAv` | func | `(i32 i32) -> ()` |
| 227 | `oGEV.p2Nh` | func | `(i32 i32) -> ()` |
| 228 | `oGEV.vjt2` | func | `(i32 i32) -> ()` |
| 229 | `oGEV.PQMg` | func | `(i32 i32) -> ()` |
| 230 | `oGEV.H7a9` | func | `(i32 i32) -> ()` |
| 231 | `oGEV.G4k1` | func | `(i32 i32 f64 f64) -> (i32)` |
| 232 | `oGEV.HBko` | func | `(i32) -> (i32)` |
| 233 | `oGEV.Ynhp` | func | `(i32) -> ()` |
| 234 | `oGEV.AeXd` | func | `(i32 f64) -> ()` |
| 235 | `oGEV.nuPB` | func | `(i32 i32) -> ()` |
| 236 | `oGEV.ZdKE` | func | `(i32 i32) -> ()` |
| 237 | `oGEV.PxQ2` | func | `(i32 i32 i32) -> ()` |
| 238 | `oGEV.fAh4` | func | `(i32 i32) -> (i32)` |
| 239 | `oGEV.PnvX` | func | `(i32 i32) -> ()` |
| 240 | `oGEV.i3q6` | func | `(i32 i32) -> ()` |
| 241 | `oGEV.KDAZ` | func | `(i32 i32) -> ()` |
| 242 | `oGEV.OYo4` | func | `(i32 i32 i32) -> ()` |
| 243 | `oGEV.RRsy` | func | `(i32 i32) -> ()` |
| 244 | `oGEV.HDvP` | func | `(i32 i32) -> ()` |
| 245 | `oGEV.RUwW` | func | `(i32 i32) -> ()` |
| 246 | `oGEV.YiXG` | func | `(i32 i32 i32) -> ()` |
| 247 | `oGEV.bLPA` | func | `(i32 i32) -> ()` |
| 248 | `oGEV.aQqj` | func | `(i32 i32) -> ()` |
| 249 | `oGEV.AXsR` | func | `(i32 i32 i32) -> ()` |
| 250 | `oGEV.OKvx` | func | `(i32 i32) -> (i32)` |
| 251 | `oGEV.bK7o` | func | `(i32 i32) -> ()` |
| 252 | `oGEV.wtAk` | func | `(i32 i32 i32) -> ()` |
| 253 | `oGEV.V2F4` | func | `(i32 i32) -> ()` |
| 254 | `oGEV.ZxC3` | func | `(i32 f64) -> ()` |
| 255 | `oGEV.QzQu` | func | `(i32 i32) -> ()` |
| 256 | `oGEV.SPZk` | func | `(i32 f64) -> ()` |
| 257 | `oGEV.AMZ2` | func | `(i32 i32 i32) -> ()` |
| 258 | `oGEV.LyHN` | func | `(i32 i32) -> ()` |
| 259 | `oGEV.vQzf` | func | `(i32 i32 i32) -> ()` |
| 260 | `oGEV.zeQD` | func | `(i32 i32) -> ()` |
| 261 | `oGEV.tlXV` | func | `(i32 i32) -> ()` |
| 262 | `oGEV.hYo0` | func | `(i32 i32) -> ()` |
| 263 | `oGEV.H0u4` | func | `(i32 i32 i32) -> ()` |
| 264 | `oGEV.vSrl` | func | `(i32 i32) -> ()` |
| 265 | `oGEV.O2bT` | func | `(i32 i32) -> ()` |
| 266 | `oGEV.HagA` | func | `(i32 i32) -> ()` |
| 267 | `oGEV.mBez` | func | `(i32 i32) -> ()` |
| 268 | `oGEV.NsJ7` | func | `(i32 f32) -> ()` |
| 269 | `oGEV.ZQUu` | func | `(i32 f32) -> ()` |
| 270 | `oGEV.qPSQ` | func | `(i32 i32) -> ()` |
| 271 | `oGEV.LXmI` | func | `(i32 i32) -> ()` |
| 272 | `oGEV.kwlX` | func | `(i32 i32) -> ()` |
| 273 | `oGEV.oWQb` | func | `(i32 i32) -> ()` |
| 274 | `oGEV.ekTv` | func | `(i32 i32) -> ()` |
| 275 | `oGEV.vCUz` | func | `(i32 i32) -> ()` |
| 276 | `oGEV.yiBF` | func | `(i32 i32) -> ()` |
| 277 | `oGEV.fiD9` | func | `(i32 i32) -> ()` |
| 278 | `oGEV.jri2` | func | `(i32 i32) -> ()` |
| 279 | `oGEV.iqbp` | func | `(i32 i32) -> ()` |
| 280 | `oGEV.Ob9Q` | func | `(i32 i32) -> ()` |
| 281 | `oGEV.wi8E` | func | `(i32 i32) -> ()` |
| 282 | `oGEV.nLBq` | func | `(i32 i32) -> ()` |
| 283 | `oGEV.hYZw` | func | `(i32 i32) -> ()` |
| 284 | `oGEV.TChN` | func | `(i32 i32) -> ()` |
| 285 | `oGEV.ViQv` | func | `(i32 i32) -> ()` |
| 286 | `oGEV.cdTn` | func | `(i32 i32) -> ()` |
| 287 | `oGEV.vzRM` | func | `(i32 i32) -> ()` |
| 288 | `oGEV.dIWb` | func | `(i32 i32 i32) -> ()` |
| 289 | `oGEV.HXc6` | func | `(i32 i32 i32) -> ()` |
| 290 | `oGEV.Ytbv` | func | `(i32 i32) -> ()` |
| 291 | `oGEV.Ex3m` | func | `(i32 i32) -> ()` |
| 292 | `oGEV.JhQz` | func | `(i32 i32) -> ()` |
| 293 | `oGEV.SU0A` | func | `(i32 i32) -> ()` |
| 294 | `oGEV.xxrR` | func | `(i32 i32) -> ()` |
| 295 | `oGEV.T4r7` | func | `(i32 i32) -> ()` |
| 296 | `oGEV.IK2g` | func | `(i32 i32) -> ()` |
| 297 | `oGEV.I88V` | func | `(i32 i32) -> ()` |
| 298 | `oGEV.L5Ru` | func | `(i32 i32) -> ()` |
| 299 | `oGEV.VwUO` | func | `(i32 i32) -> ()` |
| 300 | `oGEV.rzMP` | func | `(i32 i32) -> ()` |
| 301 | `oGEV.jyvW` | func | `(i32 i32) -> (i32)` |
| 302 | `oGEV.mkJq` | func | `(i32 i32) -> ()` |
| 303 | `oGEV.FgEr` | func | `(i32 i32 i32) -> ()` |
| 304 | `oGEV.wD9K` | func | `(i32 i32) -> ()` |
| 305 | `oGEV.Dffm` | func | `(i32 i32) -> ()` |
| 306 | `oGEV.l4SO` | func | `(i32 i32) -> ()` |
| 307 | `oGEV.bkL1` | func | `(i32 i32 i32) -> ()` |
| 308 | `oGEV.WObC` | func | `(i32 i32) -> (i32)` |
| 309 | `oGEV.D00F` | func | `(i32 i32 i32) -> ()` |
| 310 | `oGEV.oy3S` | func | `(i32 i32 i32) -> ()` |
| 311 | `oGEV.R4pY` | func | `(i32 i32) -> ()` |
| 312 | `oGEV.QIHd` | func | `(i32 i32) -> ()` |
| 313 | `oGEV.nai5` | func | `(i32 i32) -> ()` |
| 314 | `oGEV.DayM` | func | `(i32 i32) -> ()` |
| 315 | `oGEV.uDFr` | func | `(i32 i32) -> (i32)` |
| 316 | `oGEV.QvNe` | func | `(i32) -> (i32)` |
| 317 | `oGEV.JBOr` | func | `(i32) -> (i32)` |
| 318 | `oGEV.NU3P` | func | `(i32) -> (i32)` |
| 319 | `oGEV.iX5q` | func | `(i32) -> (i32)` |
| 320 | `oGEV.j738` | func | `(i32) -> (i32)` |
| 321 | `oGEV.J3AY` | func | `(i32) -> (i32)` |
| 322 | `oGEV.snlY` | func | `(i32) -> (i32)` |
| 323 | `oGEV.Wtni` | func | `(i32) -> (i32)` |
| 324 | `oGEV.mM9X` | func | `(i32) -> (i32)` |
| 325 | `oGEV.piLb` | func | `(i32) -> (i32)` |
| 326 | `oGEV.g3rG` | func | `(i32) -> (i32)` |
| 327 | `oGEV.b34w` | func | `(i32) -> (i32)` |
| 328 | `oGEV.m0T9` | func | `(i32) -> (i32)` |
| 329 | `oGEV.cqWy` | func | `(i32) -> (i32)` |
| 330 | `oGEV.S2dw` | func | `(i32) -> (f64)` |
| 331 | `oGEV.gFcv` | func | `(i32) -> (f64)` |
| 332 | `oGEV.k6om` | func | `(i32) -> (i32)` |
| 333 | `oGEV.b943` | func | `(i32) -> (f64)` |
| 334 | `oGEV.wSEG` | func | `(i32) -> (i32)` |
| 335 | `oGEV.VIIx` | func | `(i32) -> (i32)` |
| 336 | `oGEV.PUcm` | func | `(i32) -> (i32)` |
| 337 | `oGEV.iz0F` | func | `(i32) -> (i32)` |
| 338 | `oGEV.kcUc` | func | `(i32) -> (i32)` |
| 339 | `oGEV.l9ex` | func | `(i32) -> (i32)` |
| 340 | `oGEV.dWTm` | func | `(i32) -> (i32)` |
| 341 | `oGEV.TkOF` | func | `(i32) -> (i32)` |
| 342 | `oGEV.dznJ` | func | `(i32) -> (i32)` |
| 343 | `oGEV.k3Ti` | func | `(i32) -> (i32)` |
| 344 | `oGEV.zeWd` | func | `(i32) -> (i32)` |
| 345 | `oGEV.sLuM` | func | `(i32) -> (i32)` |
| 346 | `oGEV.gXhw` | func | `(i32) -> (i32)` |
| 347 | `oGEV.QzM8` | func | `(i32 i32 i32) -> (i32)` |
| 348 | `oGEV.v9ux` | func | `() -> (i32)` |
| 349 | `oGEV.UMpx` | func | `(i32 i32) -> ()` |
| 350 | `oGEV.rtkS` | func | `(i32 i32 i32) -> ()` |
| 351 | `oGEV.jyj3` | func | `(i32 i32 i32) -> ()` |
| 352 | `oGEV.TuLJ` | func | `(i32 i32) -> (i32)` |
| 353 | `oGEV.SUt3` | func | `(i32) -> (i32)` |
| 354 | `oGEV.OPis` | func | `(i32 i32 i32) -> (i32)` |
| 355 | `oGEV.UYcQ` | func | `(i32) -> ()` |
| 356 | `oGEV.fLxV` | func | `(i32) -> (i32)` |
| 357 | `oGEV.pPJG` | func | `(i32 i32) -> ()` |
| 358 | `oGEV.vJgo` | func | `(i32) -> (i32)` |
| 359 | `oGEV.Y2rn` | func | `(i32) -> (i32)` |
| 360 | `oGEV.ACGq` | func | `(i32) -> (i32)` |
| 361 | `oGEV.PMzF` | func | `(i32) -> (i32)` |
| 362 | `oGEV.eHBe` | func | `(i32) -> (i32)` |
| 363 | `oGEV.yyMR` | func | `(i32 i32) -> ()` |
| 364 | `oGEV.KPYW` | func | `(i32 i32) -> ()` |
| 365 | `oGEV.y3Uj` | func | `(i32 i32) -> ()` |
| 366 | `oGEV.K9gg` | func | `(i32 i32) -> ()` |
| 367 | `oGEV.TEf7` | func | `(i32 i32) -> ()` |
| 368 | `oGEV.XfBq` | func | `(i32 i32) -> ()` |
| 369 | `oGEV.KtVM` | func | `(i32 i32) -> ()` |
| 370 | `oGEV.gDq5` | func | `(i32 i32 i32) -> ()` |
| 371 | `oGEV.wB0g` | func | `(i32 i32) -> ()` |
| 372 | `oGEV.cxsp` | func | `(i32 i32) -> (i32)` |
| 373 | `oGEV.obTl` | func | `(i32) -> (i32)` |
| 374 | `oGEV.wnvl` | func | `(i32) -> (i32)` |
| 375 | `oGEV.cepr` | func | `(i32 i32) -> ()` |
| 376 | `oGEV.y7vt` | func | `(i32) -> (i32)` |
| 377 | `oGEV.C1QG` | func | `(i32 f64 f64) -> (i32)` |
| 378 | `oGEV.TDxP` | func | `(i32 i32 i32) -> (i32)` |
| 379 | `oGEV.ehIY` | func | `(i32 i32) -> ()` |
| 380 | `oGEV.bS1s` | func | `(i32) -> (i32)` |
| 381 | `oGEV.G7Kf` | func | `(i32) -> (i32)` |
| 382 | `oGEV.BAeZ` | func | `(i32) -> (i32)` |
| 383 | `oGEV.NUTs` | func | `(i32) -> (i32)` |
| 384 | `oGEV.W25F` | func | `(i32) -> (i32)` |
| 385 | `oGEV.FIuP` | func | `(i32) -> (i32)` |
| 386 | `oGEV.qb5I` | func | `(i32 i32) -> ()` |
| 387 | `oGEV.d5o8` | func | `(i32 i32) -> (i32)` |
| 388 | `oGEV.vlON` | func | `(i32 i32) -> (i32)` |
| 389 | `oGEV.WAoq` | func | `(i32 i32) -> (i32)` |
| 390 | `oGEV.fVBe` | func | `(i32 i32) -> (i32)` |
| 391 | `oGEV.lirJ` | func | `(i32 i32) -> (i32)` |
| 392 | `oGEV.s2dQ` | func | `(i32 i32) -> (i32)` |
| 393 | `oGEV.Ib11` | func | `(f64) -> (i32)` |
| 394 | `oGEV.u3Bl` | func | `(i32 i32) -> (i32)` |
| 395 | `oGEV.NVNu` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `hMng` | func | 3290 | `() -> ()` |
| `WTff` | func | 2032 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Lx17` | func | 1424 | `(i32 i32) -> (i32)` |
| `aUGC` | func | 2853 | `() -> (i32)` |
| `nfKc` | func | 3484 | `() -> ()` |
| `TVhk` | func | 1462 | `(i32) -> (i32)` |
| `KcFF` | func | 893 | `(i32 i32 i32) -> (i32)` |
| `YnMa` | func | 1350 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `atMz` | func | 1497 | `(i32) -> ()` |
| `UDTp` | func | 1962 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IwHj` | func | 1800 | `(i32 i32) -> ()` |
| `Akip` | func | 2124 | `(i32) -> ()` |
| `HAWV` | func | 1482 | `(i32 i32) -> (i32)` |
| `KVIK` | func | 3442 | `() -> (i32)` |
| `rlUx` | func | 3109 | `(i32) -> (i32)` |
| `XiQr` | func | 2634 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `gYlu` | func | 545 | `(i32 f64 i32) -> (i32)` |
| `cCof` | func | 3473 | `(i32 i32 i32) -> ()` |
| `li6X` | func | 1508 | `(i32 i32) -> (i32)` |
| `uKIX` | func | 2868 | `(i32) -> ()` |
| `L7Ma` | func | 841 | `(i32 i32) -> (i32)` |
| `iNCW` | func | 2766 | `(i32) -> (i32)` |
| `bZYZ` | func | 3404 | `(i32 i32 i32 i32) -> ()` |
| `bWXg` | func | 3535 | `(i32) -> ()` |
| `uYsC` | func | 2889 | `() -> (i32)` |
| `sxM9` | func | 2975 | `(i32 i32) -> ()` |
| `rLH0` | func | 1683 | `(i32 i32 i32 i32) -> (i32)` |
| `cwuO` | func | 874 | `(i32 i32 i32 i32) -> (i32)` |
| `QHqm` | func | 3482 | `(i32) -> ()` |
| `ykZm` | func | 2765 | `(i32) -> (i32)` |
| `h3t7` | func | 3083 | `(i32) -> (i32)` |
| `CzYF` | func | 1657 | `(i32 i32 i32 i32) -> ()` |
| `z4fJ` | func | 1912 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `DrND` | func | 1723 | `(i32 i32) -> (i32)` |
| `MlaL` | func | 3092 | `(i32) -> (i32)` |
| `yLpc` | func | 2099 | `(i32 i32) -> ()` |
| `szwN` | func | 3530 | `() -> (f64)` |
| `Xlj8` | func | 2092 | `(i32 i32 f64 f64 f64) -> ()` |
| `iPby` | func | 2293 | `(i32 i32) -> ()` |
| `A4YS` | func | 2747 | `(i32 i32) -> ()` |
| `jI5e` | func | 1444 | `(i32 i32 i32) -> ()` |
| `iRVT` | func | 2960 | `(i32 i32) -> ()` |
| `H7cS` | func | 2190 | `(i32) -> (i32)` |
| `gGiT` | func | 3415 | `(i32 i32 i32) -> ()` |
| `B9EO` | func | 2610 | `(i32 i32) -> (i32)` |
| `mek5` | func | 3366 | `(i32) -> (i32 i32)` |
| `aXYz` | func | 2550 | `(i32 i32) -> ()` |
| `TRMx` | func | 2779 | `(i32 i32) -> ()` |
| `h60b` | func | 2803 | `(i32) -> (i32)` |
| `xAJ9` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `oS60` | func | 1954 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Eus2` | func | 3413 | `(i32 i32 i32) -> (i32)` |
| `JiQP` | func | 2786 | `(i32) -> (i32)` |
| `lxg1` | func | 2764 | `(i32) -> (i32)` |
| `zArv` | func | 1637 | `(i32) -> (i32)` |
| `O49E` | func | 2436 | `(i32 i32) -> (i32)` |
| `ZwiG` | func | 2769 | `(i32) -> (i32)` |
| `mE8g` | func | 3349 | `(i32 i32) -> (i32 i32)` |
| `kAIa` | func | 3156 | `(i32) -> (i32)` |
| `LlXM` | func | 2170 | `(i32) -> (i32)` |
| `QBx5` | func | 3323 | `(i32 i32) -> ()` |
| `Zd9l` | func | 2662 | `(i32 i32 i32 i32) -> (i32)` |
| `NlOs` | func | 2852 | `(i32) -> ()` |
| `d6IP` | func | 1051 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `FelH` | global | 1 | `` |
| `xIQT` | func | 1573 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `bk7c` | func | 2608 | `(i32 i32) -> (i32)` |
| `hqwE` | func | 1736 | `(i32 i32 i32) -> (i32)` |
| `gjWh` | func | 2888 | `(i32 i32) -> ()` |
| `RaTq` | func | 3317 | `(i32 i32 i32 i32) -> (i32)` |
| `WiG7` | func | 2067 | `(i32 i32 i32 i32) -> (i32)` |
| `sxC9` | func | 1284 | `(i32 i32) -> (i32)` |
| `w6PK` | func | 2793 | `(i32) -> (i32)` |
| `J0bd` | func | 3354 | `(i32 i32) -> (i32 i32)` |
| `ieDb` | func | 3310 | `(i32 i32) -> (i32)` |
| `oSak` | func | 2585 | `(i32 i32 i32 i32) -> ()` |
| `lzXu` | func | 1521 | `(i32 i32 i32) -> (i32)` |
| `Ctgg` | func | 3380 | `() -> (i32 i32)` |
| `g62w` | func | 1788 | `(i32 i32) -> (i32)` |
| `fQzP` | func | 2794 | `(i32 i32) -> (i32)` |
| `CE9x` | func | 3367 | `(i32) -> (i32 i32)` |
| `xMpJ` | func | 3561 | `() -> (i32)` |
| `T6dJ` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `tZ74` | func | 2229 | `(i32 i32) -> ()` |
| `xohA` | func | 879 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YCAh` | func | 3355 | `(i32 i32) -> (i32 i32)` |
| `VhUA` | func | 2648 | `(i32 i32) -> (i32)` |
| `b9K0` | func | 1725 | `(i32 f64) -> (f64)` |
| `FSfX` | func | 692 | `(i32 i32 i32) -> (i32)` |
| `R1RI` | func | 2318 | `(i32 i32) -> (i32)` |
| `KR9t` | func | 2770 | `(i32) -> (i32)` |
| `GDXB` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `QtSk` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `tIxN` | func | 2832 | `(i32 i32) -> ()` |
| `O9zm` | func | 1690 | `(i32 i32) -> (i32)` |
| `vezk` | func | 2607 | `(i32 i32) -> (i32)` |
| `lF0f` | func | 3352 | `(i32 i32) -> (i32 i32)` |
| `yMAh` | func | 2275 | `(i32 f64 f64 f64) -> (i32)` |
| `I88D` | func | 3350 | `(i32 i32) -> (i32 i32)` |
| `rQ7g` | func | 3362 | `(i32) -> (i32 i32)` |
| `qHMa` | func | 3556 | `(f64) -> (f64)` |
| `ajGE` | func | 2767 | `(i32) -> (i32)` |
| `gB4f` | func | 2520 | `(i32 f64) -> (i32)` |
| `FosW` | func | 1285 | `(i32 i32) -> ()` |
| `HEgi` | func | 833 | `(i32) -> (i32)` |
| `Bjos` | func | 1574 | `(i32 f64 f64) -> (i32)` |
| `E79P` | func | 1633 | `() -> (i32)` |
| `po7w` | func | 1579 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `N4Sa` | func | 2191 | `(i32 i32 i32 i32) -> ()` |
| `cWXW` | func | 2712 | `(i32) -> (i32)` |
| `Y4Gi` | func | 2117 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `goEh` | func | 3363 | `(i32) -> (i32 i32)` |
| `EvNE` | func | 2783 | `(i32) -> (i32)` |
| `Che6` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `aTMl` | func | 2762 | `(i32) -> (i32)` |
| `p56d` | func | 2804 | `(i32) -> (i32)` |
| `Wl1v` | func | 2519 | `(i32 i32) -> ()` |
| `dHaO` | func | 3353 | `(i32 i32) -> (i32 i32)` |
| `W4JW` | func | 2780 | `(i32) -> ()` |
| `oQX6` | func | 2364 | `(i32) -> (i32)` |
| `g32b` | func | 3365 | `(i32) -> (i32 i32)` |
| `i4k4` | func | 1470 | `(i32) -> (i32)` |
| `xKa7` | func | 3534 | `(i32) -> (i32)` |
| `acre` | func | 2763 | `(i32) -> (i32)` |
| `uuoq` | func | 1722 | `(i32 i32) -> (i32)` |
| `Rjza` | func | 3560 | `() -> (i32)` |
| `PCb1` | func | 2761 | `(i32) -> (f64)` |
| `zLgU` | global | 2 | `` |
| `ew2Q` | func | 2609 | `(i32 i32) -> (i32)` |
| `YXQC` | func | 3571 | `(i32) -> ()` |
| `o5Rz` | func | 3381 | `() -> (i32 i32)` |
| `Kcju` | func | 1705 | `(i32 i32) -> (i32)` |
| `Fr9U` | func | 2049 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `yfpf` | func | 1601 | `(i32 i32) -> (i32)` |
| `H7U1` | func | 1871 | `(i32) -> ()` |
| `bwdQ` | func | 3364 | `(i32) -> (i32 i32)` |
| `Yiha` | func | 2385 | `(i32 f64) -> (i32)` |
| `qcT2` | func | 2461 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GTz8` | func | 989 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `w3gV` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `JV73` | func | 1396 | `(i32 i32 i32 i32) -> (i32)` |
| `zxiN` | func | 796 | `(i32 i32) -> (i32)` |
| `nV69` | func | 1976 | `(i32 i32) -> (i32)` |
| `YCHs` | func | 2785 | `(i32 i32) -> ()` |
| `Cnsb` | func | 750 | `(i32 i32) -> (i32)` |
| `bLyW` | func | 1443 | `(i32 i32 i32) -> (i32)` |
| `peJs` | func | 2784 | `(i32) -> (i32)` |
| `vsag` | func | 3131 | `(i32) -> ()` |
| `fDR2` | func | 1395 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `aQCN` | func | 2768 | `(i32) -> (i32)` |
| `y4DL` | func | 1678 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Nkfp` | func | 3120 | `(i32) -> (i32)` |
| `UiRu` | func | 2748 | `(i32) -> (i32)` |
| `XAM2` | func | 1030 | `(i32 i32) -> (i32)` |
| `Tpdq` | func | 2111 | `(i32 i32) -> (i32)` |
| `AjkN` | func | 2396 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `L3g0` | func | 3351 | `(i32 i32) -> (i32 i32)` |
| `r2a8` | func | 2802 | `(i32) -> (i32)` |
| `g7mL` | func | 1625 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `vmIf` | func | 2691 | `(i32) -> (i32)` |
| `o4yo` | func | 3379 | `() -> (i32 i32)` |
| `tBNO` | func | 1804 | `(i32 f64 f64 f64) -> (i32)` |
| `xSPj` | func | 1401 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `TF1I` | func | 1841 | `(i32 i32 i32 i32) -> (i32)` |
| `QIQh` | func | 2258 | `(i32 f64) -> (i32)` |
| `TCTt` | func | 1029 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `klEZ` | func | 2795 | `(i32 i32) -> (i32)` |
| `lMIF` | func | 736 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RYU4` | func | 809 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EizO` | func | 1064 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Q4aB` | func | 2042 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 863 · max 863
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2298160, `i32` = i32.const 2298788

## Functions

- 3,178 bodies · 4,436,265 code bytes · avg 1.4 KB
- instruction scan: 3,178 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 113 |
| <= 128 bytes | 289 |
| <= 256 bytes | 415 |
| <= 512 bytes | 735 |
| <= 1024 bytes | 631 |
| <= 2048 bytes | 453 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 105 |
| <= 16384 bytes | 33 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32) -> ()` | 162 | 122,731 | 58,968 | local.get×16784, i32.const×6990, i32.add×3397, local.set×3352, i32.load×3127 |
| 1 | `(i32 i32 i32 i32) -> ()` | 207 | 197,054 | 89,499 | local.get×26367, i32.const×9950, i32.load×5653, local.set×4918, local.tee×4606 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 176 | 88,001 | 39,123 | local.get×11907, i32.const×4935, local.set×2150, i32.load×1868, i32.add×1828 |
| 3 | `(i32 i32) -> ()` | 105 | 36,507 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,744 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32 i32) -> ()` | 66 | 33,386 | 14,825 | local.get×4286, i32.const×2023, i32.load×927, i32.add×674, local.tee×655 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 9 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 23,743 | 11,209 | local.get×3269, i32.const×1368, local.set×656, br_if×494, i32.load×486 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,468 | 8,478 | local.get×3151, i32.const×1021, i64.store×881, i32.store×704, i64.const×516 |
| 21 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 23 | `(i32 i32) -> ()` | 82 | 29,324 | 13,223 | local.get×4676, i32.const×1471, i32.store×707, i32.add×699, local.tee×656 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,804 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 48 | `(i32 i32 i32 i32 i32) -> ()` | 80 | 27,920 | 13,103 | local.get×3731, i32.const×1900, i32.add×766, local.set×728, end×584 |
| 54 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,353 | 10,826 | local.get×3280, i32.const×1098, local.set×617, i32.load×541, br_if×489 |
| 73 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 215 | `(i32 i32) -> ()` | 10 | 32,339 | 15,604 | local.get×5518, i32.load×1510, i32.const×1187, end×983, i32.add×886 |
| 240 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 778 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1056 | `(i32 i32) -> (i32)` | 44 | 22,272 | 8,535 | local.get×2718, i32.const×973, i64.store×647, i32.load×412, local.set×390 |
| 1715 | `(i32 i32) -> (i32)` | 179 | 53,846 | 19,497 | local.get×6492, i32.const×2549, i64.store×1892, i64.load×1058, i64.const×1049 |
| 2145 | `(i32 i32) -> ()` | 111 | 40,004 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2826 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 3123 | `(i32 i32 i32 i32) -> ()` | 137 | 31,668 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3143 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
ue:keydownkeyupmousedownmouseuptouchstarttouchendotherMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyA
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
targetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(transparentaliceblueantiquewhitea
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
| `local.get` | 593,798 |
| `i32.const` | 249,456 |
| `local.tee` | 108,541 |
| `local.set` | 104,326 |
| `i32.load` | 100,959 |
| `i32.add` | 94,818 |
| `end` | 86,559 |
| `br_if` | 69,436 |
| `i32.store` | 51,041 |
| `block` | 40,440 |
| `i64.store` | 36,777 |
| `i64.const` | 34,898 |
| `if` | 33,385 |
| `call` | 33,363 |
| `i64.load` | 27,293 |
| `i32.sub` | 26,303 |
| `br` | 25,372 |
| `i32.eqz` | 20,927 |
| `select` | 18,503 |
| `i32.and` | 17,998 |
| `i32.shl` | 17,584 |
| `i32.load8_u` | 17,356 |
| `i32.ne` | 17,110 |
| `i32.eq` | 15,033 |
| `i32.store8` | 14,608 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,178/3,178 (degraded: 0)
