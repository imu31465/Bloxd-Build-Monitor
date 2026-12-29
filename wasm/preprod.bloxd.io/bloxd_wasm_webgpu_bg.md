# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `gzjsf9.ce86c1f8` · analyzed 2026-12-30T00:03:11+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.e167695cb9b0322d80eb.wasm
> 6,449,215 bytes (6.2 MB) · sha256 `b4d4a9337baeb03c…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,435,206 → 6,449,215 bytes (+14,009)
- defined functions 3,469 → 3,481
- code bytes 4,879,421 → 4,893,054
- data bytes 1,500,618 → 1,500,717
- name-section module id `2d17186d5df1da44.13494` → `df30281c882fd54b.13490`
- export signatures: +1 × `(i32) -> (i32 i32)`; +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/188 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,481 / 403 |
| Exports / imports | 188 / 404 |
| Code bytes (function bodies) | 4,893,054 (4.7 MB) |
| Total local variables | 37,143 |
| Instructions (scanable bodies) | 2,286,131 |
| Data segments / bytes | 4,391 / 1,500,717 |
| Element segments / entries | 1 / 927 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `df30281c882fd54b.13490` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,656 | 191 |
| 2 | import | 4,854 | 404 |
| 3 | function | 3,546 | 3481 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,505 | 188 |
| 9 | element | 1,861 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,899,437 | 3481 |
| 11 | data | 1,536,252 | 4391 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

404 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `LPnb.zIt7` | memory | `[128..14648]` |
| 0 | `LPnb.G2av` | func | `(i32) -> (i32)` |
| 1 | `LPnb.aG10` | func | `(i32) -> (f64)` |
| 2 | `LPnb.LSIh` | func | `(i32 i32) -> (i32)` |
| 3 | `LPnb.JFKj` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `LPnb.M5kz` | func | `(i32) -> ()` |
| 5 | `LPnb.JsN4` | func | `(i32) -> (i32)` |
| 6 | `LPnb.EKHg` | func | `(i32 i32 i32) -> ()` |
| 7 | `LPnb.omJp` | func | `(i32) -> (i32)` |
| 8 | `LPnb.iRvU` | func | `(i32 i32 i32) -> (i32)` |
| 9 | `LPnb.Xpz0` | func | `(i32) -> (i32)` |
| 10 | `LPnb.xYdm` | func | `(i32 i32) -> ()` |
| 11 | `LPnb.syq1` | func | `(i32 i32) -> ()` |
| 12 | `LPnb.m1jA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `LPnb.EKP4` | func | `(i32 i32) -> (i32)` |
| 14 | `LPnb.Cjuv` | func | `(i32 i32 i32 i32) -> (i32)` |
| 15 | `LPnb.OIIa` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 16 | `LPnb.GbCz` | func | `(i32) -> (i32)` |
| 17 | `LPnb.YcH3` | func | `(i32 i32) -> (i32)` |
| 18 | `LPnb.mwIl` | func | `(i32 i32) -> (i32)` |
| 19 | `LPnb.cTZk` | func | `(i32 i32) -> ()` |
| 20 | `LPnb.ofXM` | func | `(i32) -> (i32)` |
| 21 | `LPnb.nzTz` | func | `(i32) -> (i32)` |
| 22 | `LPnb.nh2Z` | func | `(i32) -> (i32)` |
| 23 | `LPnb.YF0m` | func | `(i32 i32 i32) -> ()` |
| 24 | `LPnb.YwZo` | func | `(i32) -> (i32)` |
| 25 | `LPnb.JLJ4` | func | `(i32 i32) -> (i32)` |
| 26 | `LPnb.BQfI` | func | `(i32 i32 i32) -> (i32)` |
| 27 | `LPnb.p8BE` | func | `(i32 i32) -> (i32)` |
| 28 | `LPnb.P33o` | func | `(i32 i32 i32) -> (i32)` |
| 29 | `LPnb.vvmh` | func | `(i32) -> (i32)` |
| 30 | `LPnb.PPsd` | func | `(i32) -> (i32)` |
| 31 | `LPnb.QEoh` | func | `(i32) -> (i32)` |
| 32 | `LPnb.iCJL` | func | `(i32) -> (i32)` |
| 33 | `LPnb.iS91` | func | `(i32) -> (i32)` |
| 34 | `LPnb.LL6c` | func | `(i32) -> (i32)` |
| 35 | `LPnb.VQ7D` | func | `() -> (i32)` |
| 36 | `LPnb.aMYD` | func | `(i32 i32 i32) -> ()` |
| 37 | `LPnb.IooE` | func | `(i32 i32) -> (i32)` |
| 38 | `LPnb.donE` | func | `(i32) -> (i32)` |
| 39 | `LPnb.oc5m` | func | `(i32) -> (i32)` |
| 40 | `LPnb.S0SR` | func | `(i32) -> ()` |
| 41 | `LPnb.hzRg` | func | `(i32) -> (i32)` |
| 42 | `LPnb.VcxN` | func | `(i32) -> (i32)` |
| 43 | `LPnb.hmUR` | func | `(i32) -> ()` |
| 44 | `LPnb.ssxO` | func | `(i32) -> ()` |
| 45 | `LPnb.C1q8` | func | `(i32 i32) -> ()` |
| 46 | `LPnb.YWKT` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `LPnb.UJJI` | func | `(i32) -> ()` |
| 48 | `LPnb.uxtA` | func | `(i32) -> ()` |
| 49 | `LPnb.HiQT` | func | `() -> (i32)` |
| 50 | `LPnb.NhJB` | func | `(i32 i32) -> (i32)` |
| 51 | `LPnb.Jkst` | func | `(i32 i32) -> (i32)` |
| 52 | `LPnb.fzw4` | func | `(i32) -> (i32)` |
| 53 | `LPnb.czu9` | func | `(i32) -> (i32)` |
| 54 | `LPnb.WBB0` | func | `(i32) -> (i32)` |
| 55 | `LPnb.dLvi` | func | `(i32 i32) -> ()` |
| 56 | `LPnb.iMlF` | func | `(i32) -> (i32)` |
| 57 | `LPnb.iwjw` | func | `(i32) -> ()` |
| 58 | `LPnb.vO71` | func | `(i32 i32) -> (i32)` |
| 59 | `LPnb.LdVY` | func | `(i32) -> (i32)` |
| 60 | `LPnb.W1qy` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `LPnb.HLhM` | func | `(i32) -> (i32)` |
| 62 | `LPnb.KDtY` | func | `(i32 i32) -> ()` |
| 63 | `LPnb.dMHC` | func | `(i32 i32) -> (i32)` |
| 64 | `LPnb.Fxgn` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `LPnb.vc0j` | func | `(i32 i32 i32) -> (i32)` |
| 66 | `LPnb.EGZv` | func | `(i32) -> (i32)` |
| 67 | `LPnb.RuXo` | func | `(i32 i32) -> (i32)` |
| 68 | `LPnb.fRDO` | func | `(i32 i32 i32) -> ()` |
| 69 | `LPnb.W63k` | func | `(i32 i32) -> ()` |
| 70 | `LPnb.WVwr` | func | `(i32) -> (i32)` |
| 71 | `LPnb.FF7s` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 72 | `LPnb.OAC6` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 73 | `LPnb.hQdg` | func | `(i32) -> ()` |
| 74 | `LPnb.QJQr` | func | `(i32 i32 i32) -> ()` |
| 75 | `LPnb.xEc0` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 76 | `LPnb.QQYp` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 77 | `LPnb.AKRa` | func | `(i32 i32 f64) -> ()` |
| 78 | `LPnb.ctRn` | func | `(i32) -> (i32)` |
| 79 | `LPnb.V3dy` | func | `(i32 i32) -> ()` |
| 80 | `LPnb.FWS0` | func | `(i32 i32 i32) -> ()` |
| 81 | `LPnb.AUal` | func | `(i32 i32 i32 i32) -> ()` |
| 82 | `LPnb.xptA` | func | `(i32 i32) -> ()` |
| 83 | `LPnb.McjE` | func | `(i32 i32 i32) -> ()` |
| 84 | `LPnb.PLpV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 85 | `LPnb.dyZA` | func | `(i32) -> ()` |
| 86 | `LPnb.ZjTC` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 87 | `LPnb.dhRo` | func | `(i32 i32 i32) -> ()` |
| 88 | `LPnb.vO8V` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `LPnb.S6Qv` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 90 | `LPnb.APeP` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 91 | `LPnb.IYzd` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 92 | `LPnb.XDr0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `LPnb.zVmc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 94 | `LPnb.UUIS` | func | `(i32 i32 i32) -> ()` |
| 95 | `LPnb.c8vK` | func | `(i32) -> ()` |
| 96 | `LPnb.hZ2f` | func | `(i32) -> (i32)` |
| 97 | `LPnb.cZIB` | func | `(i32 i32) -> (i32)` |
| 98 | `LPnb.DwzY` | func | `(i32 i32 i32) -> (i32)` |
| 99 | `LPnb.BIZX` | func | `(i32 i32 i32) -> ()` |
| 100 | `LPnb.pR0X` | func | `(i32 i32 i32 i32) -> (i32)` |
| 101 | `LPnb.XirW` | func | `() -> (f64)` |
| 102 | `LPnb.hZtd` | func | `() -> (f64)` |
| 103 | `LPnb.GJJL` | func | `(i32 i32) -> ()` |
| 104 | `LPnb.JtvU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 105 | `LPnb.nEeN` | func | `(i32) -> (i32)` |
| 106 | `LPnb.gEcW` | func | `(i32) -> (i32)` |
| 107 | `LPnb.zYtK` | func | `(i32) -> (i32)` |
| 108 | `LPnb.Toza` | func | `() -> (i32)` |
| 109 | `LPnb.Gb6q` | func | `() -> (i32)` |
| 110 | `LPnb.Zs1d` | func | `() -> (i32)` |
| 111 | `LPnb.ABkR` | func | `() -> (i32)` |
| 112 | `LPnb.IFfN` | func | `(i32 i32) -> (i32)` |
| 113 | `LPnb.eu7F` | func | `(i32) -> ()` |
| 114 | `LPnb.gmUp` | func | `(i32 i32) -> (i32)` |
| 115 | `LPnb.CDKp` | func | `(i32) -> (i32)` |
| 116 | `LPnb.sKMi` | func | `() -> (f64)` |
| 117 | `LPnb.LS1J` | func | `(i32 i32) -> (i32)` |
| 118 | `LPnb.RAYL` | func | `(i32) -> (i32)` |
| 119 | `LPnb.s43O` | func | `(i32 i32) -> ()` |
| 120 | `LPnb.VhUw` | func | `(i32 i32) -> ()` |
| 121 | `LPnb.nYME` | func | `(i32 i32) -> ()` |
| 122 | `LPnb.Q1wU` | func | `(i32 f32) -> ()` |
| 123 | `LPnb.zT4q` | func | `(i32 f32) -> ()` |
| 124 | `LPnb.P3ZA` | func | `(i32 i32) -> ()` |
| 125 | `LPnb.YAms` | func | `(i32 i32) -> ()` |
| 126 | `LPnb.o1i3` | func | `(i32 i32) -> ()` |
| 127 | `LPnb.EjAK` | func | `(i32 i32) -> ()` |
| 128 | `LPnb.IWQV` | func | `(i32 i32 i32) -> ()` |
| 129 | `LPnb.lNNW` | func | `(i32 i32) -> (i32)` |
| 130 | `LPnb.IrjQ` | func | `(i32 i32) -> (i32)` |
| 131 | `LPnb.KUTx` | func | `(i32 i32) -> ()` |
| 132 | `LPnb.EoIC` | func | `(i32 i32) -> ()` |
| 133 | `LPnb.pYOQ` | func | `(i32 i32) -> ()` |
| 134 | `LPnb.RdVX` | func | `(i32 i32) -> ()` |
| 135 | `LPnb.VQdf` | func | `(i32 f64) -> ()` |
| 136 | `LPnb.SUsY` | func | `(i32 f64) -> ()` |
| 137 | `LPnb.Ne50` | func | `(i32 i32) -> ()` |
| 138 | `LPnb.R1bV` | func | `(i32 i32 i32) -> ()` |
| 139 | `LPnb.J3Ho` | func | `(i32 i32) -> ()` |
| 140 | `LPnb.e6oH` | func | `(i32 i32) -> (i32)` |
| 141 | `LPnb.EYOK` | func | `(i32 i32 i32) -> ()` |
| 142 | `LPnb.HvqW` | func | `(i32 i32 i32) -> ()` |
| 143 | `LPnb.f5d8` | func | `(i32 i32) -> (i32)` |
| 144 | `LPnb.M29a` | func | `(i32 i32) -> (i32)` |
| 145 | `LPnb.yWGr` | func | `(i32 i32 i32) -> ()` |
| 146 | `LPnb.htEt` | func | `(i32 i32 i32) -> ()` |
| 147 | `LPnb.OdQd` | func | `(i32 i32) -> (i32)` |
| 148 | `LPnb.CPJE` | func | `(i32 i32) -> (i32)` |
| 149 | `LPnb.v86b` | func | `(i32) -> (i32)` |
| 150 | `LPnb.iGJ8` | func | `(i32) -> (i32)` |
| 151 | `LPnb.Nlcc` | func | `(i32 i32) -> ()` |
| 152 | `LPnb.lb6u` | func | `(i32 i32) -> ()` |
| 153 | `LPnb.J2Pg` | func | `(i32 i32) -> ()` |
| 154 | `LPnb.Ddhn` | func | `(i32 i32) -> ()` |
| 155 | `LPnb.EEnT` | func | `(i32 i32) -> ()` |
| 156 | `LPnb.VnMW` | func | `(i32 i32) -> ()` |
| 157 | `LPnb.IdJU` | func | `(i32 i32) -> ()` |
| 158 | `LPnb.IS0s` | func | `(i32 f64) -> ()` |
| 159 | `LPnb.e0ZU` | func | `(i32 i32) -> ()` |
| 160 | `LPnb.gerM` | func | `(i32 i32) -> ()` |
| 161 | `LPnb.a56o` | func | `(i32 i32) -> ()` |
| 162 | `LPnb.qeIV` | func | `(i32 i32) -> ()` |
| 163 | `LPnb.lZGZ` | func | `(i32 i32) -> ()` |
| 164 | `LPnb.bsYL` | func | `(i32 i32) -> ()` |
| 165 | `LPnb.rQij` | func | `(i32 i32) -> ()` |
| 166 | `LPnb.oW2D` | func | `(i32 i32) -> ()` |
| 167 | `LPnb.nmuB` | func | `(i32 i32) -> ()` |
| 168 | `LPnb.B1lY` | func | `(i32 i32 i32) -> ()` |
| 169 | `LPnb.qC3h` | func | `(i32 i32 i32) -> ()` |
| 170 | `LPnb.zdRN` | func | `(i32 i32) -> (i32)` |
| 171 | `LPnb.xFGj` | func | `(i32 i32) -> ()` |
| 172 | `LPnb.ByDq` | func | `(i32 i32) -> ()` |
| 173 | `LPnb.S7sk` | func | `(i32 f64) -> ()` |
| 174 | `LPnb.L36q` | func | `(i32 i32) -> ()` |
| 175 | `LPnb.iqdZ` | func | `(i32 i32) -> ()` |
| 176 | `LPnb.TA7C` | func | `(i32 i32) -> ()` |
| 177 | `LPnb.oLxR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 178 | `LPnb.wsQd` | func | `(i32 i32) -> ()` |
| 179 | `LPnb.bf7B` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 180 | `LPnb.l4Av` | func | `(i32 f64) -> ()` |
| 181 | `LPnb.sTds` | func | `(i32 f64) -> ()` |
| 182 | `LPnb.DZrX` | func | `(i32 f64) -> ()` |
| 183 | `LPnb.Xnag` | func | `(i32 f64) -> ()` |
| 184 | `LPnb.AAOx` | func | `(i32 i32) -> ()` |
| 185 | `LPnb.Sqdp` | func | `(i32 i32) -> ()` |
| 186 | `LPnb.rFJM` | func | `(i32 i32) -> ()` |
| 187 | `LPnb.uhUB` | func | `(i32 i32) -> ()` |
| 188 | `LPnb.E9IO` | func | `(i32 i32) -> ()` |
| 189 | `LPnb.oepe` | func | `(i32 i32 i32) -> ()` |
| 190 | `LPnb.t5TW` | func | `(i32 i32) -> ()` |
| 191 | `LPnb.s4jh` | func | `(i32 f32) -> ()` |
| 192 | `LPnb.yn93` | func | `(i32 i32) -> ()` |
| 193 | `LPnb.ZpH9` | func | `(i32 i32) -> ()` |
| 194 | `LPnb.anWu` | func | `(i32 i32) -> ()` |
| 195 | `LPnb.sjxl` | func | `(i32 i32) -> ()` |
| 196 | `LPnb.rcDT` | func | `(i32 i32) -> ()` |
| 197 | `LPnb.kQRx` | func | `(i32 i32) -> ()` |
| 198 | `LPnb.UFgQ` | func | `(i32 i32) -> ()` |
| 199 | `LPnb.ofan` | func | `(i32 i32) -> ()` |
| 200 | `LPnb.dwt8` | func | `(i32 i32) -> ()` |
| 201 | `LPnb.W9zV` | func | `(i32 i32) -> ()` |
| 202 | `LPnb.v3bv` | func | `(i32 i32) -> ()` |
| 203 | `LPnb.FF63` | func | `(i32 i32) -> ()` |
| 204 | `LPnb.okTX` | func | `(i32 i32) -> (i32)` |
| 205 | `LPnb.S00Y` | func | `(i32 i32 i32 i32) -> ()` |
| 206 | `LPnb.hSed` | func | `(i32 i32) -> ()` |
| 207 | `LPnb.WYoV` | func | `(i32 i32 i32) -> ()` |
| 208 | `LPnb.NdGK` | func | `(i32 i32) -> (i32)` |
| 209 | `LPnb.EufG` | func | `(i32) -> (i32)` |
| 210 | `LPnb.agW0` | func | `(i32 i32) -> ()` |
| 211 | `LPnb.TCYs` | func | `(i32 i32) -> ()` |
| 212 | `LPnb.WEAz` | func | `(i32 i32) -> ()` |
| 213 | `LPnb.olJm` | func | `(i32 i32) -> ()` |
| 214 | `LPnb.hiPU` | func | `(i32 i32) -> ()` |
| 215 | `LPnb.hHEU` | func | `(i32 i32) -> ()` |
| 216 | `LPnb.crgl` | func | `(i32 i32) -> ()` |
| 217 | `LPnb.qNP7` | func | `(i32 i32) -> ()` |
| 218 | `LPnb.Iz5y` | func | `(i32) -> (i32)` |
| 219 | `LPnb.BxY0` | func | `(i32 i32 i32) -> ()` |
| 220 | `LPnb.v5RH` | func | `(i32 i32) -> ()` |
| 221 | `LPnb.wqi4` | func | `(i32 i32 i32 i32) -> ()` |
| 222 | `LPnb.ket1` | func | `(i32 i32) -> ()` |
| 223 | `LPnb.V43x` | func | `(i32) -> ()` |
| 224 | `LPnb.Jb1G` | func | `(i32 i32) -> ()` |
| 225 | `LPnb.IQJl` | func | `(i32) -> (i32)` |
| 226 | `LPnb.numA` | func | `(i32 i32 i32) -> ()` |
| 227 | `LPnb.IXjv` | func | `(i32 i32) -> ()` |
| 228 | `LPnb.uh6W` | func | `(i32 i32) -> ()` |
| 229 | `LPnb.wU9p` | func | `(i32 i32) -> ()` |
| 230 | `LPnb.qTDX` | func | `(i32 i32) -> ()` |
| 231 | `LPnb.ZZ6v` | func | `(i32 i32) -> (i32)` |
| 232 | `LPnb.vljU` | func | `(i32 i32) -> ()` |
| 233 | `LPnb.CFxN` | func | `(i32 i32) -> ()` |
| 234 | `LPnb.X4hP` | func | `(i32 i32) -> ()` |
| 235 | `LPnb.CbZB` | func | `(i32 i32) -> ()` |
| 236 | `LPnb.Z5je` | func | `(i32 i32) -> ()` |
| 237 | `LPnb.PNkg` | func | `(i32 i32) -> ()` |
| 238 | `LPnb.ib2j` | func | `(i32 i32) -> ()` |
| 239 | `LPnb.TlWt` | func | `(i32 i32 f64 f64) -> (i32)` |
| 240 | `LPnb.cUP0` | func | `(i32) -> (i32)` |
| 241 | `LPnb.xa0x` | func | `(i32) -> ()` |
| 242 | `LPnb.uGh9` | func | `(i32 f64) -> ()` |
| 243 | `LPnb.IpeV` | func | `(i32 i32) -> ()` |
| 244 | `LPnb.xH0h` | func | `(i32 i32) -> ()` |
| 245 | `LPnb.uDfJ` | func | `(i32 i32 i32) -> ()` |
| 246 | `LPnb.z5dF` | func | `(i32 i32) -> (i32)` |
| 247 | `LPnb.U7N1` | func | `(i32 i32) -> ()` |
| 248 | `LPnb.ojrG` | func | `(i32 i32) -> ()` |
| 249 | `LPnb.Valh` | func | `(i32 i32) -> ()` |
| 250 | `LPnb.xEyz` | func | `(i32 i32 i32) -> ()` |
| 251 | `LPnb.d2rN` | func | `(i32 i32) -> ()` |
| 252 | `LPnb.RLl0` | func | `(i32 i32) -> ()` |
| 253 | `LPnb.GXqc` | func | `(i32 i32) -> ()` |
| 254 | `LPnb.wF1R` | func | `(i32 i32 i32) -> ()` |
| 255 | `LPnb.BMF7` | func | `(i32 i32) -> ()` |
| 256 | `LPnb.OR6z` | func | `(i32 i32) -> ()` |
| 257 | `LPnb.EHPp` | func | `(i32 i32 i32) -> ()` |
| 258 | `LPnb.un10` | func | `(i32 i32) -> (i32)` |
| 259 | `LPnb.hedA` | func | `(i32 i32) -> ()` |
| 260 | `LPnb.J3Ci` | func | `(i32 i32 i32) -> ()` |
| 261 | `LPnb.DtIe` | func | `(i32 i32) -> ()` |
| 262 | `LPnb.q6Gq` | func | `(i32 f64) -> ()` |
| 263 | `LPnb.vY5z` | func | `(i32 i32) -> ()` |
| 264 | `LPnb.Kpof` | func | `(i32 f64) -> ()` |
| 265 | `LPnb.fsl5` | func | `(i32 i32 i32) -> ()` |
| 266 | `LPnb.ZPyK` | func | `(i32 i32) -> ()` |
| 267 | `LPnb.ojwy` | func | `(i32 i32 i32) -> ()` |
| 268 | `LPnb.DTPr` | func | `(i32 i32) -> ()` |
| 269 | `LPnb.rVEL` | func | `(i32 i32) -> ()` |
| 270 | `LPnb.oxlx` | func | `(i32 i32) -> ()` |
| 271 | `LPnb.sTY9` | func | `(i32 i32 i32) -> ()` |
| 272 | `LPnb.t803` | func | `(i32 i32) -> ()` |
| 273 | `LPnb.UXu0` | func | `(i32 i32) -> ()` |
| 274 | `LPnb.kb95` | func | `(i32 i32) -> ()` |
| 275 | `LPnb.eh09` | func | `(i32 i32) -> ()` |
| 276 | `LPnb.wpgE` | func | `(i32 f32) -> ()` |
| 277 | `LPnb.xi1F` | func | `(i32 f32) -> ()` |
| 278 | `LPnb.bwLu` | func | `(i32 i32) -> ()` |
| 279 | `LPnb.hkz7` | func | `(i32 i32) -> ()` |
| 280 | `LPnb.MyMG` | func | `(i32 i32) -> ()` |
| 281 | `LPnb.GDWo` | func | `(i32 i32) -> ()` |
| 282 | `LPnb.HRdn` | func | `(i32 i32) -> ()` |
| 283 | `LPnb.l1Pn` | func | `(i32 i32) -> ()` |
| 284 | `LPnb.kBMw` | func | `(i32 i32) -> ()` |
| 285 | `LPnb.XefX` | func | `(i32 i32) -> ()` |
| 286 | `LPnb.kvud` | func | `(i32 i32) -> ()` |
| 287 | `LPnb.t6al` | func | `(i32 i32) -> ()` |
| 288 | `LPnb.Ua7T` | func | `(i32 i32) -> ()` |
| 289 | `LPnb.K3rf` | func | `(i32 i32) -> ()` |
| 290 | `LPnb.CQCA` | func | `(i32 i32) -> ()` |
| 291 | `LPnb.Kfvz` | func | `(i32 i32) -> ()` |
| 292 | `LPnb.biRN` | func | `(i32 i32) -> ()` |
| 293 | `LPnb.Mcfo` | func | `(i32 i32) -> ()` |
| 294 | `LPnb.TlBn` | func | `(i32 i32) -> ()` |
| 295 | `LPnb.gPPb` | func | `(i32 i32) -> ()` |
| 296 | `LPnb.t1vO` | func | `(i32 i32 i32) -> ()` |
| 297 | `LPnb.j5OL` | func | `(i32 i32 i32) -> ()` |
| 298 | `LPnb.GYuC` | func | `(i32 i32) -> ()` |
| 299 | `LPnb.AFn6` | func | `(i32 i32) -> ()` |
| 300 | `LPnb.DEcl` | func | `(i32 i32) -> ()` |
| 301 | `LPnb.FZMt` | func | `(i32 i32) -> ()` |
| 302 | `LPnb.hQCt` | func | `(i32 i32) -> ()` |
| 303 | `LPnb.Gz0i` | func | `(i32 i32) -> ()` |
| 304 | `LPnb.dMgy` | func | `(i32 i32) -> ()` |
| 305 | `LPnb.Fgxt` | func | `(i32 i32) -> ()` |
| 306 | `LPnb.FBFM` | func | `(i32 i32) -> ()` |
| 307 | `LPnb.lbso` | func | `(i32 i32) -> ()` |
| 308 | `LPnb.xj2c` | func | `(i32 i32) -> ()` |
| 309 | `LPnb.xXXp` | func | `(i32 i32) -> (i32)` |
| 310 | `LPnb.hFfP` | func | `(i32 i32) -> ()` |
| 311 | `LPnb.iQ5H` | func | `(i32 i32 i32) -> ()` |
| 312 | `LPnb.Bd2V` | func | `(i32 i32) -> ()` |
| 313 | `LPnb.EyCQ` | func | `(i32 i32) -> ()` |
| 314 | `LPnb.CavT` | func | `(i32 i32) -> ()` |
| 315 | `LPnb.UXZG` | func | `(i32 i32 i32) -> ()` |
| 316 | `LPnb.TwLa` | func | `(i32 i32) -> (i32)` |
| 317 | `LPnb.R3at` | func | `(i32 i32 i32) -> ()` |
| 318 | `LPnb.slOt` | func | `(i32 i32 i32) -> ()` |
| 319 | `LPnb.Mq2h` | func | `(i32 i32) -> ()` |
| 320 | `LPnb.pEAY` | func | `(i32 i32) -> ()` |
| 321 | `LPnb.zLQW` | func | `(i32 i32) -> ()` |
| 322 | `LPnb.tqMH` | func | `(i32 i32) -> ()` |
| 323 | `LPnb.nKIg` | func | `(i32 i32) -> (i32)` |
| 324 | `LPnb.rmGF` | func | `(i32) -> (i32)` |
| 325 | `LPnb.bsby` | func | `(i32) -> (i32)` |
| 326 | `LPnb.MkoN` | func | `(i32) -> (i32)` |
| 327 | `LPnb.j7E3` | func | `(i32) -> (i32)` |
| 328 | `LPnb.yHKa` | func | `(i32) -> (i32)` |
| 329 | `LPnb.XDHa` | func | `(i32) -> (i32)` |
| 330 | `LPnb.KGy5` | func | `(i32) -> (i32)` |
| 331 | `LPnb.Rq92` | func | `(i32) -> (i32)` |
| 332 | `LPnb.oJtd` | func | `(i32) -> (i32)` |
| 333 | `LPnb.o1KD` | func | `(i32) -> (i32)` |
| 334 | `LPnb.xv5m` | func | `(i32) -> (i32)` |
| 335 | `LPnb.jo83` | func | `(i32) -> (i32)` |
| 336 | `LPnb.js8s` | func | `(i32) -> (i32)` |
| 337 | `LPnb.MrVm` | func | `(i32) -> (i32)` |
| 338 | `LPnb.n5k4` | func | `(i32) -> (f64)` |
| 339 | `LPnb.zlMw` | func | `(i32) -> (f64)` |
| 340 | `LPnb.eGdZ` | func | `(i32) -> (i32)` |
| 341 | `LPnb.ClvH` | func | `(i32) -> (f64)` |
| 342 | `LPnb.aMWX` | func | `(i32) -> (i32)` |
| 343 | `LPnb.xHCU` | func | `(i32) -> (i32)` |
| 344 | `LPnb.fwXl` | func | `(i32) -> (i32)` |
| 345 | `LPnb.X81G` | func | `(i32) -> (i32)` |
| 346 | `LPnb.UAAk` | func | `(i32) -> (i32)` |
| 347 | `LPnb.FFlq` | func | `(i32) -> (i32)` |
| 348 | `LPnb.OVd4` | func | `(i32) -> (i32)` |
| 349 | `LPnb.ccqg` | func | `(i32) -> (i32)` |
| 350 | `LPnb.jvDF` | func | `(i32) -> (i32)` |
| 351 | `LPnb.bQxw` | func | `(i32) -> (i32)` |
| 352 | `LPnb.pPR4` | func | `(i32) -> (i32)` |
| 353 | `LPnb.gQnD` | func | `(i32) -> (i32)` |
| 354 | `LPnb.Q9WL` | func | `(i32) -> (i32)` |
| 355 | `LPnb.JWzh` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `LPnb.vg3P` | func | `() -> (i32)` |
| 357 | `LPnb.X1ob` | func | `(i32 i32) -> ()` |
| 358 | `LPnb.IqzC` | func | `(i32 i32 i32) -> ()` |
| 359 | `LPnb.BOG4` | func | `(i32 i32 i32) -> ()` |
| 360 | `LPnb.Dr3F` | func | `(i32 i32) -> (i32)` |
| 361 | `LPnb.m2jB` | func | `(i32) -> (i32)` |
| 362 | `LPnb.FqrN` | func | `(i32 i32 i32) -> (i32)` |
| 363 | `LPnb.zsmy` | func | `(i32) -> ()` |
| 364 | `LPnb.Uryy` | func | `(i32) -> (i32)` |
| 365 | `LPnb.o4Km` | func | `(i32 i32) -> ()` |
| 366 | `LPnb.NMXX` | func | `(i32) -> (i32)` |
| 367 | `LPnb.HmhC` | func | `(i32) -> (i32)` |
| 368 | `LPnb.G9nV` | func | `(i32) -> (i32)` |
| 369 | `LPnb.uaU9` | func | `(i32) -> (i32)` |
| 370 | `LPnb.DQtO` | func | `(i32 i32) -> ()` |
| 371 | `LPnb.S9PJ` | func | `(i32 i32) -> ()` |
| 372 | `LPnb.w9gP` | func | `(i32 i32) -> ()` |
| 373 | `LPnb.ubRh` | func | `(i32 i32) -> ()` |
| 374 | `LPnb.t8GL` | func | `(i32 i32) -> ()` |
| 375 | `LPnb.hsFY` | func | `(i32 i32) -> ()` |
| 376 | `LPnb.zByX` | func | `(i32 i32) -> ()` |
| 377 | `LPnb.B7RG` | func | `(i32 i32 i32) -> ()` |
| 378 | `LPnb.koLU` | func | `(i32 i32) -> ()` |
| 379 | `LPnb.xR15` | func | `(i32 i32) -> (i32)` |
| 380 | `LPnb.HDAt` | func | `(i32) -> (i32)` |
| 381 | `LPnb.ojaQ` | func | `(i32) -> (i32)` |
| 382 | `LPnb.Sk4p` | func | `(i32 i32) -> ()` |
| 383 | `LPnb.t187` | func | `(i32) -> (i32)` |
| 384 | `LPnb.sLJv` | func | `(i32 f64 f64) -> (i32)` |
| 385 | `LPnb.Rh78` | func | `(i32 i32 i32) -> (i32)` |
| 386 | `LPnb.zKTb` | func | `(i32 i32) -> ()` |
| 387 | `LPnb.PDc6` | func | `(i32) -> (i32)` |
| 388 | `LPnb.YAzy` | func | `(i32) -> (i32)` |
| 389 | `LPnb.d5mn` | func | `(i32) -> (i32)` |
| 390 | `LPnb.ZX10` | func | `(i32) -> (i32)` |
| 391 | `LPnb.jjRp` | func | `(i32) -> (i32)` |
| 392 | `LPnb.Bedt` | func | `(i32) -> (i32)` |
| 393 | `LPnb.qBhE` | func | `(i32 i32) -> ()` |
| 394 | `LPnb.cAN0` | func | `(i32 i32) -> (i32)` |
| 395 | `LPnb.L0p1` | func | `(i32 i32) -> (i32)` |
| 396 | `LPnb.rj25` | func | `(i32 i32) -> (i32)` |
| 397 | `LPnb.dg4i` | func | `(i32 i32) -> (i32)` |
| 398 | `LPnb.pyfX` | func | `(i32 i32) -> (i32)` |
| … | 4 more in `bloxd_wasm_webgpu_bg.facts.json` | | |

## Exports

188 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `ZkQm` | func | 2476 | `(i32 f64) -> (i32)` |
| `AFTX` | func | 3018 | `(i32) -> (i32)` |
| `YbeI` | func | 3795 | `(i32) -> ()` |
| `hYQb` | func | 3656 | `(i32) -> (i32 i32)` |
| `i93X` | func | 3035 | `(i32) -> (i32)` |
| `uqUy` | func | 3019 | `(i32) -> (i32)` |
| `echI` | func | 3058 | `(i32 i32) -> ()` |
| `hJrb` | func | 853 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aVZz` | func | 1545 | `(i32) -> (i32)` |
| `vE0o` | func | 3045 | `(i32) -> (i32)` |
| `U3kt` | func | 2847 | `(i32 i32) -> (i32)` |
| `Kh7O` | func | 3600 | `(i32 i32 i32 i32) -> (i32)` |
| `HCH3` | func | 2450 | `(i32 i32) -> ()` |
| `l9wI` | func | 3781 | `(i32) -> ()` |
| `VMPO` | func | 1062 | `(i32 i32) -> (i32)` |
| `wLAy` | func | 3637 | `(i32 i32) -> (i32 i32)` |
| `u9V4` | func | 3032 | `(i32) -> (i32)` |
| `gNeR` | func | 2007 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tKHR` | func | 3671 | `() -> (i32 i32)` |
| `dJtC` | func | 1586 | `(i32) -> ()` |
| `Nlq5` | func | 2540 | `(i32 i32 f64) -> ()` |
| `SbkL` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `FqlV` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `c8jQ` | func | 3017 | `(i32) -> (i32)` |
| `MuVZ` | func | 1487 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `G5gb` | func | 3397 | `(i32) -> ()` |
| `Nngf` | func | 3669 | `() -> (i32 i32)` |
| `dPOW` | func | 3105 | `(i32) -> ()` |
| `l7y4` | func | 3448 | `(i32) -> (f64)` |
| `Nhtj` | func | 925 | `(i32 i32 i32 i32) -> (i32)` |
| `nkJb` | func | 1091 | `(i32 i32) -> (i32)` |
| `A8W9` | func | 3657 | `(i32) -> (i32 i32)` |
| `SEkq` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `k22F` | func | 930 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `lqoR` | func | 3353 | `(i32) -> (i32)` |
| `zHr4` | func | 3376 | `(i32) -> (i32)` |
| `zFzf` | func | 3028 | `(i32 i32) -> ()` |
| `P4IC` | func | 1139 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iNAO` | func | 2387 | `(i32) -> (i32)` |
| `bjor` | func | 3055 | `(i32) -> (i32)` |
| `aTMN` | func | 2994 | `(i32) -> (i32)` |
| `jOnF` | func | 1927 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KCfG` | func | 2846 | `(i32 i32) -> (i32)` |
| `HxC9` | func | 2091 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `WDnD` | func | 1860 | `(i32 i32) -> (i32)` |
| `JCmB` | func | 3013 | `(i32) -> (i32)` |
| `QMn8` | func | 537 | `(i32 f64 i32) -> (i32)` |
| `tn0G` | func | 3360 | `(i32) -> (i32)` |
| `c22z` | func | 3016 | `(i32) -> (i32)` |
| `vQDI` | func | 1544 | `(i32 i32 i32) -> (i32)` |
| `lxE1` | func | 2759 | `(i32 i32) -> ()` |
| `wKIf` | func | 3033 | `(i32) -> (i32)` |
| `DG5k` | func | 1810 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ch92` | func | 2493 | `(i32 f64 f64 f64) -> (i32)` |
| `NGC1` | func | 1859 | `(i32 i32) -> (i32)` |
| `Lmfe` | func | 3651 | `(i32) -> (i32 i32)` |
| `MflG` | func | 3709 | `(i32 i32 i32) -> ()` |
| `ZwRV` | func | 1634 | `(i32 i32 i32) -> (i32)` |
| `aNbE` | func | 1826 | `(i32 i32) -> (i32)` |
| `JibY` | func | 3593 | `(i32 i32) -> (i32)` |
| `yylp` | func | 2515 | `(i32 i32) -> ()` |
| `QYZr` | func | 1863 | `(i32 f64) -> (f64)` |
| `udBO` | global | 2 | `` |
| `TTj8` | func | 3670 | `() -> (i32 i32)` |
| `z3Ck` | func | 3865 | `() -> (i32)` |
| `sY3r` | func | 3870 | `() -> (i32)` |
| `LbnD` | func | 3029 | `(i32) -> ()` |
| `eO7e` | func | 1590 | `(i32 i32) -> (i32)` |
| `AsMi` | func | 2516 | `(i32 i32) -> (i32)` |
| `he88` | func | 3237 | `(i32 i32) -> ()` |
| `cDZs` | global | 1 | `` |
| `ctTn` | func | 3606 | `(i32 i32) -> ()` |
| `UMOw` | func | 3005 | `() -> (i32)` |
| `pBzR` | func | 1790 | `(i32 i32 i32 i32) -> ()` |
| `hv4s` | func | 1846 | `(i32 i32) -> (i32)` |
| `GBDo` | func | 3653 | `(i32) -> (i32 i32)` |
| `wBpQ` | func | 2146 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cF3e` | func | 2411 | `(i32 i32 i32 i32) -> ()` |
| `hjRl` | func | 1368 | `(i32 i32) -> (i32)` |
| `SVjx` | func | 1694 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `gCvj` | func | 1521 | `(i32 i32 i32) -> ()` |
| `X2Bw` | func | 3123 | `(i32) -> ()` |
| `Q3Np` | func | 1767 | `() -> (i32)` |
| `h72V` | func | 2042 | `(i32) -> ()` |
| `MQQE` | func | 3736 | `() -> (i32)` |
| `n465` | func | 3698 | `(i32 i32 i32 i32) -> ()` |
| `aE90` | func | 1687 | `(i32 f64 f64) -> (i32)` |
| `ifXX` | func | 3570 | `() -> ()` |
| `X5VZ` | func | 3628 | `(i32 i32 i32) -> (i32 i32)` |
| `WzBj` | func | 3011 | `(i32) -> (i32)` |
| `hvdw` | func | 1488 | `(i32 i32 i32 i32) -> (i32)` |
| `uzU5` | func | 2225 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `u7We` | func | 3783 | `() -> ()` |
| `ZmQf` | func | 3014 | `(i32) -> (i32)` |
| `Qrzx` | func | 1715 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `yjsx` | func | 2410 | `(i32) -> (i32)` |
| `SgFa` | func | 2617 | `(i32 f64) -> (i32)` |
| `AHGq` | func | 2628 | `(i32 i32) -> (i32)` |
| `QnDW` | func | 1942 | `(i32 i32) -> (i32)` |
| `xCA0` | func | 2312 | `(i32 i32) -> (i32)` |
| `VuOZ` | func | 2589 | `(i32) -> (i32)` |
| `OgMt` | func | 883 | `(i32) -> (i32)` |
| `rVPa` | func | 2237 | `() -> (i32)` |
| `WwcJ` | func | 3652 | `(i32) -> (i32 i32)` |
| `mfa6` | func | 2880 | `(i32 i32) -> (i32)` |
| `XyJ2` | func | 1572 | `(i32) -> (i32)` |
| `meH6` | func | 3639 | `(i32 i32) -> (i32 i32)` |
| `Tf3x` | func | 3840 | `(i32) -> ()` |
| `gaOT` | func | 3427 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `h0J3` | func | 2665 | `(i32 i32) -> (i32)` |
| `bSXK` | func | 732 | `(i32 i32 i32) -> (i32)` |
| `tcR4` | func | 3012 | `(i32) -> (i32)` |
| `R2oe` | func | 2006 | `(i32 i32 i32 i32) -> (i32)` |
| `yjQT` | func | 3871 | `() -> (i32)` |
| `V8eI` | func | 1563 | `(i32) -> (i32)` |
| `jWiB` | func | 3770 | `(i32 i32 i32) -> ()` |
| `ii7o` | func | 3654 | `(i32) -> (i32 i32)` |
| `EbPV` | func | 1369 | `(i32 i32) -> ()` |
| `rtjP` | func | 1046 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vl1b` | func | 3222 | `(i32 i32) -> ()` |
| `eECI` | func | 2238 | `(i32 f64) -> (f64)` |
| `I64Q` | func | 3144 | `(i32 i32) -> ()` |
| `HOl0` | func | 2909 | `(i32) -> (f64)` |
| `qfh4` | func | 3856 | `() -> (i32)` |
| `LMDl` | func | 2162 | `(i32 i32) -> (i32)` |
| `rZi3` | func | 894 | `(i32 i32) -> (i32)` |
| `RKOn` | func | 842 | `(i32 i32) -> (i32)` |
| `UB4v` | func | 3057 | `(i32) -> (i32)` |
| `sIjQ` | func | 3030 | `(i32 i32 i32) -> (i32)` |
| `gJ1A` | func | 751 | `(i32 i32) -> (i32)` |
| `ne9E` | func | 3640 | `(i32 i32) -> (i32 i32)` |
| `QkBp` | func | 2328 | `(i32) -> ()` |
| `mEUU` | func | 3672 | `() -> (i32 i32)` |
| `FB7m` | func | 1712 | `(i32 i32) -> (i32)` |
| `YhM1` | func | 3034 | `(i32 i32) -> ()` |
| `TWHZ` | func | 3641 | `(i32 i32) -> (i32 i32)` |
| `Gy0c` | func | 1620 | `(i32 i32) -> (i32)` |
| `uAsJ` | func | 1092 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `gYce` | func | 943 | `(i32 i32 i32) -> (i32)` |
| `kVfC` | func | 2993 | `(i32 i32) -> ()` |
| `YIig` | func | 2784 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `zSTB` | func | 1817 | `(i32 i32 i32 i32) -> (i32)` |
| `Lr2X` | func | 2899 | `(i32 i32 i32 i32) -> (i32)` |
| `JEQS` | func | 3010 | `(i32) -> (f64)` |
| `PlUI` | func | 3655 | `(i32) -> (i32 i32)` |
| `gmZq` | func | 2291 | `(i32 i32 f64 f64 f64) -> ()` |
| `w87E` | func | 2845 | `(i32 i32) -> (i32)` |
| `JOPX` | func | 1955 | `(i32 i32) -> ()` |
| `WHLe` | func | 3650 | `(i32) -> (i32 i32)` |
| `mr5u` | func | 1111 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `c9pt` | func | 2955 | `(i32) -> (i32)` |
| `LJil` | func | 3792 | `(i32) -> ()` |
| `dA32` | func | 3087 | `(i32 i32) -> ()` |
| `l95H` | func | 3627 | `(i32 i32 i32) -> (i32 i32)` |
| `RMYa` | func | 3056 | `(i32) -> (i32)` |
| `zd1k` | func | 2245 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `D2WW` | func | 2718 | `(i32 f64) -> (i32)` |
| `kSzN` | func | 3643 | `(i32 i32) -> (i32 i32)` |
| `gstN` | func | 2756 | `(i32 i32 i32 i32 i32) -> ()` |
| `VORW` | func | 2135 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `A4VR` | func | 2844 | `(i32 i32) -> (i32)` |
| `BRe9` | func | 3642 | `(i32 i32) -> (i32 i32)` |
| `BC9m` | func | 1989 | `(i32 i32 i32 i32 i32) -> ()` |
| `iMqj` | func | 2933 | `(i32) -> (i32)` |
| `bz4N` | func | 3240 | `(i32 i32 i32) -> (i32)` |
| `Ifgc` | func | 2788 | `(i32 i32) -> ()` |
| `eNQl` | func | 1898 | `(i32 i32 i32 i32) -> (i32)` |
| `JlfU` | func | 2298 | `(i32 i32) -> ()` |
| `ClH6` | func | 1686 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `cuHk` | func | 1959 | `(i32 f64 f64 f64) -> (i32)` |
| `P3My` | func | 3015 | `(i32) -> (i32)` |
| `mZXm` | func | 3046 | `(i32 i32) -> (i32)` |
| `akBg` | func | 2934 | `(i32 i32 f64) -> ()` |
| `G367` | func | 3707 | `(i32 i32 i32) -> (i32)` |
| `cLyA` | func | 2691 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zdcR` | func | 3145 | `() -> (i32)` |
| `jZH7` | func | 3047 | `(i32 i32) -> (i32)` |
| `oZkT` | func | 3638 | `(i32 i32) -> (i32 i32)` |
| `xeF6` | func | 3834 | `() -> (f64)` |
| `cauf` | func | 2321 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `a90x` | func | 3866 | `(f64) -> (f64)` |
| `nPbP` | func | 1763 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `a6wW` | func | 3386 | `(i32) -> (i32)` |
| `ESO3` | func | 1873 | `(i32 i32 i32) -> (i32)` |
| `r0vh` | func | 3839 | `(i32) -> (i32)` |
| `MIbb` | func | 2613 | `(i32 i32) -> ()` |
| `yyCH` | func | 2264 | `(i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 928 · max 928
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2736368, `i32` = i32.const 2737460

## Functions

- 3,481 bodies · 4,893,054 code bytes · avg 1.4 KB
- instruction scan: 3,481 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 189 |
| <= 64 bytes | 132 |
| <= 128 bytes | 302 |
| <= 256 bytes | 441 |
| <= 512 bytes | 811 |
| <= 1024 bytes | 719 |
| <= 2048 bytes | 487 |
| <= 4096 bytes | 213 |
| <= 8192 bytes | 109 |
| <= 16384 bytes | 41 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 200,456 | 90,765 | local.get×26704, i32.const×9951, i32.load×5721, local.set×4980, local.tee×4702 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 114,447 | 55,052 | local.get×15615, i32.const×6517, i32.add×3218, i32.load×3084, local.set×3074 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 188 | 107,023 | 47,734 | local.get×14435, i32.const×5741, local.set×2644, local.tee×2209, i32.load×2195 |
| 3 | `(i32 i32) -> ()` | 105 | 46,578 | 20,758 | local.get×5778, i32.const×2156, local.set×1141, local.tee×1010, i32.load×931 |
| 4 | `(i32 f64 i32 i32 i32) -> ()` | 135 | 43,161 | 20,291 | local.get×5410, i32.const×2295, local.tee×1208, i32.add×1047, local.set×1041 |
| 5 | `(i32 i32 i32) -> ()` | 72 | 36,768 | 16,435 | local.get×4661, i32.const×2263, i32.load×1011, i32.add×768, local.set×743 |
| 6 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 77 | 30,271 | 14,577 | local.get×3892, i32.const×1978, local.set×754, br_if×671, i32.load×625 |
| 7 | `(i32 i32) -> ()` | 92 | 28,212 | 13,643 | local.get×4015, i32.const×1532, local.set×843, i32.load×806, local.tee×757 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,477 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 9 | `(i32) -> ()` | 17 | 22,585 | 10,699 | local.get×2592, i32.load×1260, i32.const×1135, local.tee×1069, end×800 |
| 10 | `(i32 i32) -> ()` | 86 | 38,203 | 17,163 | local.get×5900, i32.const×1917, i32.add×908, local.tee×869, i32.store×822 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 22,467 | 11,013 | local.get×3056, i32.const×1557, local.set×741, i32.add×625, local.tee×524 |
| 12 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 142 | 26,814 | 9,983 | local.get×3712, i32.const×1150, i64.store×1082, i32.store×706, i64.const×582 |
| 14 | `(i32 i32 i32 i32) -> ()` | 104 | 25,744 | 12,385 | local.get×3698, i32.const×1558, local.set×971, i32.add×645, i32.load×637 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,314 | 9,087 | local.get×2546, i32.const×1158, local.set×437, local.tee×395, i32.load×387 |
| 20 | `(i32 i32) -> ()` | 96 | 32,275 | 15,064 | local.get×4550, i32.const×1933, i32.add×771, local.set×694, i32.load×684 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,324 | 11,239 | local.get×2706, i32.const×1756, local.set×748, end×611, block×469 |
| 29 | `(i32 i32 i32 i32) -> (i32)` | 177 | 46,052 | 20,746 | local.get×5822, i32.const×2424, local.set×1187, i32.load×1007, br_if×1001 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,690 | 13,958 | local.get×4095, i32.const×1820, i32.load×918, local.set×809, i32.add×703 |
| 84 | `(i32 i32) -> (i32)` | 75 | 24,918 | 10,096 | local.get×2996, i32.const×1328, i64.store×581, local.set×570, i32.load×460 |
| 227 | `(i32 i32) -> ()` | 10 | 39,986 | 19,329 | local.get×6850, i32.load×1892, i32.const×1435, end×1228, i32.add×1099 |
| 256 | `(i32) -> ()` | 17 | 24,188 | 11,332 | local.get×2830, i32.load×1543, i32.const×1239, local.tee×1042, end×886 |
| 843 | `(i32 i32 i32 i32) -> ()` | 73 | 32,636 | 15,280 | local.get×4515, i32.const×1913, i32.load×1092, i32.add×893, local.set×838 |
| 1909 | `(i32 i32) -> (i32)` | 180 | 64,299 | 22,822 | local.get×7897, i32.const×2721, i64.store×2610, i64.load×1550, i64.const×1280 |
| 2374 | `(i32 i32) -> ()` | 112 | 42,007 | 18,626 | local.get×5426, i32.const×1779, local.set×967, local.tee×795, end×719 |
| 2863 | `(i32 i32) -> ()` | 403 | 150,631 | 67,443 | local.get×19380, i32.const×8392, local.set×3986, i32.load×3256, end×2896 |
| 3416 | `(i32 i32 i32 i32) -> ()` | 135 | 27,181 | 12,371 | local.get×3692, i32.const×1392, local.tee×625, br_if×586, local.set×575 |
| 3417 | `(i32 i32) -> ()` | 81 | 38,655 | 18,610 | local.get×5438, i32.const×2275, i32.load×1313, local.set×1175, i32.add×1071 |
| 3441 | `(i32 i32) -> ()` | 157 | 35,505 | 15,764 | local.get×4434, i32.const×2034, local.set×868, local.tee×746, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
EEEETTTTTTEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b000053_packfs_mes
vs_mesh_0040b000053_packvs_mesh_0040b0b0073vs_mesh_0040d000053_l3vs_mesh_0040d000053_l7vs_mesh_0040d040073_l3vs_mesh_0040d040073_l7vs_mesh_0040d0b0053_l1vs_mesh_0040d0b0073_l1vs_mesh_0042b000053vs_mes
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
HarvestLevelTtbAttackRangeBridgeLengthMinChargeStateToUseDamageAltActionableAbsorbThrowableGunStatsAfterEatenItemStoodOnSpeedMultiplierShowInCreativeInvenAttackCooldownMsFireIntervalAirtargetcolourmax
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWcanChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrus
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
              !!!!!!!!!!!!!!""""""""""""""##############$$$$$$$$$$$$$$%%%%%%%%%%%%%%&&&&&&&&&&&&&&''''''''''''''(((((((((((((())))))))))))))**************++++++++++++++,,,,,,,,,,,,,,--------------....
gggggggggggggggggggggggggggggggggggggggggggggggggggggggggggggghhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiiijjjjjjjjjjjjjj
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 653,683 |
| `i32.const` | 275,664 |
| `local.tee` | 118,825 |
| `local.set` | 115,019 |
| `i32.load` | 110,016 |
| `i32.add` | 104,566 |
| `end` | 95,163 |
| `br_if` | 77,348 |
| `i32.store` | 55,461 |
| `block` | 44,510 |
| `i64.store` | 40,602 |
| `i64.const` | 38,341 |
| `call` | 36,664 |
| `if` | 36,582 |
| `i64.load` | 29,897 |
| `i32.sub` | 28,875 |
| `br` | 27,683 |
| `i32.eqz` | 23,485 |
| `select` | 21,140 |
| `i32.and` | 20,310 |
| `i32.load8_u` | 20,179 |
| `i32.ne` | 19,268 |
| `i32.shl` | 19,211 |
| `i32.eq` | 16,869 |
| `i32.store8` | 15,935 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,481/3,481 (degraded: 0)
