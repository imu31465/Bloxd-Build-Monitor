# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `tjvbl.ddc90569` · analyzed 2026-12-05T01:44:58+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.66e0c94ee0c9f80efd75.wasm
> 5,634,151 bytes (5.4 MB) · sha256 `d90356f95d63016b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,628,954 → 5,634,151 bytes (+5,197)
- defined functions 3,214 → 3,215
- code bytes 4,484,961 → 4,486,903
- data bytes 1,095,569 → 1,098,804
- name-section module id `a0645cd22858897a.12861` → `5a977250f21173b0.12862`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `animation.cosmetic.bubbles_eyesanimation.cosmetic.bubbles_ta`
- removed embedded strings: `DEEJJJJJJHHHHEEEHHHHHHEDDDDDDDDDDDEEEEEEEEEEEEEEEEEEEEEEEEEE`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,215 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,486,903 (4.3 MB) |
| Total local variables | 34,448 |
| Instructions (scanable bodies) | 2,099,541 |
| Data segments / bytes | 3,666 / 1,098,804 |
| Element segments / entries | 1 / 866 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `5a977250f21173b0.12862` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,620 | 187 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,276 | 3215 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,739 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,492,792 | 3215 |
| 11 | data | 1,128,461 | 3666 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `At8q.La96` | memory | `[128..14648]` |
| 0 | `At8q.Lnhg` | func | `(i32) -> (i32)` |
| 1 | `At8q.v89Q` | func | `(i32) -> (f64)` |
| 2 | `At8q.zfro` | func | `() -> (i32)` |
| 3 | `At8q.T7nF` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `At8q.Xh1J` | func | `(i32) -> ()` |
| 5 | `At8q.ltFJ` | func | `(i32 i32) -> (i32)` |
| 6 | `At8q.lTqG` | func | `(i32) -> (i32)` |
| 7 | `At8q.Ve8Z` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `At8q.aJst` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `At8q.x8nS` | func | `(i32) -> (i32)` |
| 10 | `At8q.wvDx` | func | `(i32 i32) -> ()` |
| 11 | `At8q.W2t5` | func | `(i32 i32) -> ()` |
| 12 | `At8q.a2dh` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `At8q.rOyv` | func | `(i32 i32) -> (i32)` |
| 14 | `At8q.BEhG` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `At8q.uoza` | func | `(i32) -> (i32)` |
| 16 | `At8q.B5Xf` | func | `(i32 i32) -> (i32)` |
| 17 | `At8q.Twd5` | func | `(i32 i32) -> (i32)` |
| 18 | `At8q.t4Tz` | func | `(i32 i32) -> ()` |
| 19 | `At8q.RSLG` | func | `(i32) -> (i32)` |
| 20 | `At8q.F3C4` | func | `(i32) -> (i32)` |
| 21 | `At8q.ooi0` | func | `(i32) -> (i32)` |
| 22 | `At8q.vXwV` | func | `(i32 i32) -> (i32)` |
| 23 | `At8q.AH1t` | func | `(i32 i32 i32) -> ()` |
| 24 | `At8q.h44V` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `At8q.B6fn` | func | `(i32) -> (i32)` |
| 26 | `At8q.OEFb` | func | `(i32) -> (i32)` |
| 27 | `At8q.kAal` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `At8q.orwu` | func | `(i32 i32) -> (i32)` |
| 29 | `At8q.BuS2` | func | `(i32 i32) -> ()` |
| 30 | `At8q.GZHS` | func | `(i32) -> (i32)` |
| 31 | `At8q.eRPu` | func | `(i32) -> (i32)` |
| 32 | `At8q.v1OP` | func | `(i32) -> (i32)` |
| 33 | `At8q.p2Kt` | func | `(i32) -> (i32)` |
| 34 | `At8q.p34M` | func | `(i32) -> (i32)` |
| 35 | `At8q.QE4K` | func | `(i32 i32 i32) -> ()` |
| 36 | `At8q.qb5W` | func | `(i32 i32) -> (i32)` |
| 37 | `At8q.dVF1` | func | `(i32) -> (i32)` |
| 38 | `At8q.HNMF` | func | `(i32) -> (i32)` |
| 39 | `At8q.Zp7D` | func | `(i32) -> ()` |
| 40 | `At8q.ewBS` | func | `(i32) -> (i32)` |
| 41 | `At8q.cLeg` | func | `(i32) -> (i32)` |
| 42 | `At8q.SSwN` | func | `(i32) -> ()` |
| 43 | `At8q.KrTZ` | func | `(i32 i32) -> (i32)` |
| 44 | `At8q.TULa` | func | `(i32) -> ()` |
| 45 | `At8q.luCB` | func | `(i32 i32) -> ()` |
| 46 | `At8q.JOcw` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `At8q.gG0k` | func | `(i32) -> ()` |
| 48 | `At8q.yeeq` | func | `(i32) -> ()` |
| 49 | `At8q.vh0D` | func | `() -> (i32)` |
| 50 | `At8q.Us7j` | func | `(i32 i32) -> (i32)` |
| 51 | `At8q.JBuZ` | func | `(i32 i32) -> (i32)` |
| 52 | `At8q.OzJg` | func | `(i32) -> (i32)` |
| 53 | `At8q.pgqy` | func | `(i32) -> (i32)` |
| 54 | `At8q.lUgt` | func | `(i32) -> (i32)` |
| 55 | `At8q.iDmw` | func | `(i32) -> (i32)` |
| 56 | `At8q.igk2` | func | `(i32) -> ()` |
| 57 | `At8q.KXSN` | func | `(i32 i32) -> (i32)` |
| 58 | `At8q.TIVU` | func | `(i32) -> (i32)` |
| 59 | `At8q.PZov` | func | `(i32 i32) -> ()` |
| 60 | `At8q.zzna` | func | `(i32 i32) -> (i32)` |
| 61 | `At8q.KTKo` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `At8q.sNDD` | func | `(i32 i32 i32) -> (i32)` |
| 63 | `At8q.BC5J` | func | `(i32 i32 i32) -> ()` |
| 64 | `At8q.kYuf` | func | `(i32 i32) -> ()` |
| 65 | `At8q.VZzv` | func | `(i32) -> (i32)` |
| 66 | `At8q.OGhF` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 67 | `At8q.QH1o` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 68 | `At8q.SCPR` | func | `(i32) -> ()` |
| 69 | `At8q.onCY` | func | `(i32 i32 i32) -> ()` |
| 70 | `At8q.jMYM` | func | `(i32 i32) -> ()` |
| 71 | `At8q.CjE0` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 72 | `At8q.qoSC` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `At8q.QPyB` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 74 | `At8q.WXw5` | func | `(i32 i32 f64) -> ()` |
| 75 | `At8q.ZYry` | func | `(i32) -> (i32)` |
| 76 | `At8q.kV5F` | func | `(i32 i32) -> ()` |
| 77 | `At8q.vNQH` | func | `(i32 i32 i32) -> ()` |
| 78 | `At8q.PrhE` | func | `(i32 i32 i32 i32) -> ()` |
| 79 | `At8q.ixQy` | func | `(i32 i32) -> ()` |
| 80 | `At8q.Kwn6` | func | `(i32 i32 i32) -> ()` |
| 81 | `At8q.u5I8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 82 | `At8q.SCpG` | func | `(i32) -> ()` |
| 83 | `At8q.l0Vn` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 84 | `At8q.S1TB` | func | `(i32 i32 i32) -> ()` |
| 85 | `At8q.VDal` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `At8q.ZB5E` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `At8q.iYCy` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 88 | `At8q.QY6B` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 89 | `At8q.aMeA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `At8q.pAyN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 91 | `At8q.eS0o` | func | `(i32 i32 i32) -> ()` |
| 92 | `At8q.qS0x` | func | `(i32) -> ()` |
| 93 | `At8q.W5lr` | func | `(i32) -> (i32)` |
| 94 | `At8q.Vm2A` | func | `(i32 i32) -> (i32)` |
| 95 | `At8q.Yzpw` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `At8q.NCPg` | func | `(i32 i32 i32) -> ()` |
| 97 | `At8q.aKNV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `At8q.SV7P` | func | `() -> (f64)` |
| 99 | `At8q.UgzJ` | func | `() -> (f64)` |
| 100 | `At8q.Hhu0` | func | `(i32 i32) -> ()` |
| 101 | `At8q.n3ys` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `At8q.c5iv` | func | `(i32) -> (i32)` |
| 103 | `At8q.uKGx` | func | `(i32) -> (i32)` |
| 104 | `At8q.DXg5` | func | `(i32) -> (i32)` |
| 105 | `At8q.pWDJ` | func | `() -> (i32)` |
| 106 | `At8q.yd8Y` | func | `() -> (i32)` |
| 107 | `At8q.qcYx` | func | `() -> (i32)` |
| 108 | `At8q.L5V9` | func | `() -> (i32)` |
| 109 | `At8q.h0zH` | func | `(i32 i32) -> (i32)` |
| 110 | `At8q.q1m4` | func | `(i32) -> ()` |
| 111 | `At8q.OLSR` | func | `(i32) -> (i32)` |
| 112 | `At8q.xxDF` | func | `(i32 i32) -> (i32)` |
| 113 | `At8q.SNur` | func | `() -> (f64)` |
| 114 | `At8q.reRW` | func | `(i32) -> (i32)` |
| 115 | `At8q.tDbh` | func | `(i32 i32) -> ()` |
| 116 | `At8q.O7HY` | func | `(i32 i32) -> ()` |
| 117 | `At8q.aaVx` | func | `(i32 i32) -> ()` |
| 118 | `At8q.x2NF` | func | `(i32 f32) -> ()` |
| 119 | `At8q.Cb78` | func | `(i32 f32) -> ()` |
| 120 | `At8q.zDVP` | func | `(i32 i32) -> ()` |
| 121 | `At8q.DSeM` | func | `(i32 i32) -> ()` |
| 122 | `At8q.al35` | func | `(i32 i32) -> ()` |
| 123 | `At8q.aW2k` | func | `(i32 i32) -> ()` |
| 124 | `At8q.jLTB` | func | `(i32 i32 i32) -> ()` |
| 125 | `At8q.Gslg` | func | `(i32 i32) -> (i32)` |
| 126 | `At8q.NrIL` | func | `(i32 i32) -> ()` |
| 127 | `At8q.yKYb` | func | `(i32 i32) -> ()` |
| 128 | `At8q.LpCF` | func | `(i32 i32) -> ()` |
| 129 | `At8q.YvtR` | func | `(i32 i32) -> ()` |
| 130 | `At8q.NIRp` | func | `(i32 f64) -> ()` |
| 131 | `At8q.wdTt` | func | `(i32 f64) -> ()` |
| 132 | `At8q.nTJT` | func | `(i32 i32) -> ()` |
| 133 | `At8q.GtpS` | func | `(i32 i32 i32) -> ()` |
| 134 | `At8q.q6Dj` | func | `(i32 i32) -> ()` |
| 135 | `At8q.UeeY` | func | `(i32 i32) -> (i32)` |
| 136 | `At8q.AtSU` | func | `(i32 i32 i32) -> ()` |
| 137 | `At8q.Q7MD` | func | `(i32 i32 i32) -> ()` |
| 138 | `At8q.FQat` | func | `(i32 i32) -> (i32)` |
| 139 | `At8q.jabn` | func | `(i32 i32) -> (i32)` |
| 140 | `At8q.G1Sv` | func | `(i32 i32 i32) -> ()` |
| 141 | `At8q.xD8z` | func | `(i32 i32 i32) -> ()` |
| 142 | `At8q.cEVn` | func | `(i32 i32) -> (i32)` |
| 143 | `At8q.qfK0` | func | `(i32) -> (i32)` |
| 144 | `At8q.wD94` | func | `(i32) -> (i32)` |
| 145 | `At8q.hNls` | func | `(i32 i32) -> ()` |
| 146 | `At8q.K80N` | func | `(i32 i32) -> ()` |
| 147 | `At8q.Q2KV` | func | `(i32 i32) -> ()` |
| 148 | `At8q.QraO` | func | `(i32 i32) -> ()` |
| 149 | `At8q.hcpL` | func | `(i32 i32) -> ()` |
| 150 | `At8q.KKvc` | func | `(i32 i32) -> ()` |
| 151 | `At8q.Z12M` | func | `(i32 i32) -> ()` |
| 152 | `At8q.Fn3J` | func | `(i32 f64) -> ()` |
| 153 | `At8q.ppbo` | func | `(i32 i32) -> ()` |
| 154 | `At8q.A7CR` | func | `(i32 i32) -> ()` |
| 155 | `At8q.zZyc` | func | `(i32 i32) -> ()` |
| 156 | `At8q.RGmE` | func | `(i32 i32) -> ()` |
| 157 | `At8q.PzeH` | func | `(i32 i32) -> ()` |
| 158 | `At8q.pir1` | func | `(i32 i32) -> ()` |
| 159 | `At8q.zdnY` | func | `(i32 i32) -> ()` |
| 160 | `At8q.acqJ` | func | `(i32 i32) -> ()` |
| 161 | `At8q.jgao` | func | `(i32 i32) -> ()` |
| 162 | `At8q.NqTo` | func | `(i32 i32 i32) -> ()` |
| 163 | `At8q.zrxW` | func | `(i32 i32 i32) -> ()` |
| 164 | `At8q.a5Cq` | func | `(i32 i32) -> (i32)` |
| 165 | `At8q.lANG` | func | `(i32 i32) -> (i32)` |
| 166 | `At8q.cJMG` | func | `(i32 i32) -> ()` |
| 167 | `At8q.kolk` | func | `(i32 i32) -> ()` |
| 168 | `At8q.Pom9` | func | `(i32 f64) -> ()` |
| 169 | `At8q.RvJC` | func | `(i32 i32) -> ()` |
| 170 | `At8q.KRiZ` | func | `(i32 i32) -> ()` |
| 171 | `At8q.vVoZ` | func | `(i32 i32) -> ()` |
| 172 | `At8q.ygC6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `At8q.qDXc` | func | `(i32 f64) -> ()` |
| 174 | `At8q.wQZx` | func | `(i32 f64) -> ()` |
| 175 | `At8q.SY3l` | func | `(i32 f64) -> ()` |
| 176 | `At8q.gTJL` | func | `(i32 f64) -> ()` |
| 177 | `At8q.NHsG` | func | `(i32 i32) -> ()` |
| 178 | `At8q.pZ6X` | func | `(i32 i32) -> ()` |
| 179 | `At8q.XoEp` | func | `(i32 i32) -> ()` |
| 180 | `At8q.qwQY` | func | `(i32 i32) -> ()` |
| 181 | `At8q.e1fN` | func | `(i32 i32) -> ()` |
| 182 | `At8q.RQO7` | func | `(i32 i32 i32) -> ()` |
| 183 | `At8q.LlM1` | func | `(i32 i32) -> ()` |
| 184 | `At8q.pVjI` | func | `(i32 f32) -> ()` |
| 185 | `At8q.ZtSE` | func | `(i32 i32) -> ()` |
| 186 | `At8q.tTV6` | func | `(i32 i32) -> ()` |
| 187 | `At8q.UazR` | func | `(i32 i32) -> ()` |
| 188 | `At8q.Cx6Z` | func | `(i32 i32) -> ()` |
| 189 | `At8q.fqEp` | func | `(i32 i32) -> ()` |
| 190 | `At8q.DZJA` | func | `(i32 i32) -> ()` |
| 191 | `At8q.nSrL` | func | `(i32 i32) -> ()` |
| 192 | `At8q.Wlz9` | func | `(i32 i32) -> ()` |
| 193 | `At8q.DLru` | func | `(i32 i32) -> ()` |
| 194 | `At8q.AJ4v` | func | `(i32 i32) -> ()` |
| 195 | `At8q.vsQO` | func | `(i32 i32) -> ()` |
| 196 | `At8q.zf8U` | func | `(i32 i32) -> ()` |
| 197 | `At8q.IVeT` | func | `(i32 i32) -> (i32)` |
| 198 | `At8q.eNPj` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `At8q.WjCC` | func | `(i32 i32) -> ()` |
| 200 | `At8q.QUCT` | func | `(i32 i32 i32) -> ()` |
| 201 | `At8q.zOs7` | func | `(i32 i32) -> (i32)` |
| 202 | `At8q.H50H` | func | `(i32) -> (i32)` |
| 203 | `At8q.mTEx` | func | `(i32 i32) -> ()` |
| 204 | `At8q.SurK` | func | `(i32 i32) -> ()` |
| 205 | `At8q.rilU` | func | `(i32 i32) -> ()` |
| 206 | `At8q.R4dg` | func | `(i32 i32) -> ()` |
| 207 | `At8q.Qxtm` | func | `(i32 i32) -> ()` |
| 208 | `At8q.HpzF` | func | `(i32 i32) -> ()` |
| 209 | `At8q.F5cZ` | func | `(i32 i32) -> ()` |
| 210 | `At8q.itCI` | func | `(i32 i32) -> ()` |
| 211 | `At8q.Dg3u` | func | `(i32) -> (i32)` |
| 212 | `At8q.FN8I` | func | `(i32 i32 i32) -> ()` |
| 213 | `At8q.blNe` | func | `(i32 i32) -> ()` |
| 214 | `At8q.MoMS` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `At8q.vX0E` | func | `(i32 i32) -> ()` |
| 216 | `At8q.MfxZ` | func | `(i32) -> ()` |
| 217 | `At8q.X6Rr` | func | `(i32 i32) -> ()` |
| 218 | `At8q.wnb9` | func | `(i32) -> (i32)` |
| 219 | `At8q.FNrF` | func | `(i32 i32 i32) -> ()` |
| 220 | `At8q.MCK8` | func | `(i32 i32) -> ()` |
| 221 | `At8q.uMWQ` | func | `(i32 i32) -> ()` |
| 222 | `At8q.uUaE` | func | `(i32 i32) -> ()` |
| 223 | `At8q.EEZ9` | func | `(i32 i32) -> ()` |
| 224 | `At8q.Gjq8` | func | `(i32 i32) -> (i32)` |
| 225 | `At8q.XX6U` | func | `(i32 i32) -> ()` |
| 226 | `At8q.M7h5` | func | `(i32 i32) -> ()` |
| 227 | `At8q.sDyB` | func | `(i32 i32) -> ()` |
| 228 | `At8q.FoAP` | func | `(i32 i32) -> ()` |
| 229 | `At8q.C35K` | func | `(i32 i32) -> ()` |
| 230 | `At8q.nOLP` | func | `(i32 i32) -> ()` |
| 231 | `At8q.ALRP` | func | `(i32 i32) -> ()` |
| 232 | `At8q.ISmp` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `At8q.r3JF` | func | `(i32) -> (i32)` |
| 234 | `At8q.RYJc` | func | `(i32) -> ()` |
| 235 | `At8q.vwVm` | func | `(i32 f64) -> ()` |
| 236 | `At8q.isNg` | func | `(i32 i32) -> ()` |
| 237 | `At8q.btUp` | func | `(i32 i32) -> ()` |
| 238 | `At8q.LdBd` | func | `(i32 i32 i32) -> ()` |
| 239 | `At8q.aMe9` | func | `(i32 i32) -> (i32)` |
| 240 | `At8q.M6Xx` | func | `(i32 i32) -> ()` |
| 241 | `At8q.TOAR` | func | `(i32 i32) -> ()` |
| 242 | `At8q.WRUM` | func | `(i32 i32) -> ()` |
| 243 | `At8q.sJEM` | func | `(i32 i32 i32) -> ()` |
| 244 | `At8q.vzsT` | func | `(i32 i32) -> ()` |
| 245 | `At8q.NZKm` | func | `(i32 i32) -> ()` |
| 246 | `At8q.mChY` | func | `(i32 i32) -> ()` |
| 247 | `At8q.XXbu` | func | `(i32 i32 i32) -> ()` |
| 248 | `At8q.JjNh` | func | `(i32 i32) -> ()` |
| 249 | `At8q.ICiH` | func | `(i32 i32) -> ()` |
| 250 | `At8q.YzV9` | func | `(i32 i32 i32) -> ()` |
| 251 | `At8q.SxJh` | func | `(i32 i32) -> (i32)` |
| 252 | `At8q.EvWe` | func | `(i32 i32) -> ()` |
| 253 | `At8q.wNlR` | func | `(i32 i32 i32) -> ()` |
| 254 | `At8q.exBf` | func | `(i32 i32) -> ()` |
| 255 | `At8q.xH7Z` | func | `(i32 f64) -> ()` |
| 256 | `At8q.xUsy` | func | `(i32 i32) -> ()` |
| 257 | `At8q.ZGIp` | func | `(i32 f64) -> ()` |
| 258 | `At8q.mhEO` | func | `(i32 i32 i32) -> ()` |
| 259 | `At8q.iZbH` | func | `(i32 i32) -> ()` |
| 260 | `At8q.xvqr` | func | `(i32 i32 i32) -> ()` |
| 261 | `At8q.y3nz` | func | `(i32 i32) -> ()` |
| 262 | `At8q.vsqI` | func | `(i32 i32) -> ()` |
| 263 | `At8q.Jrps` | func | `(i32 i32) -> ()` |
| 264 | `At8q.KIC7` | func | `(i32 i32 i32) -> ()` |
| 265 | `At8q.zIwr` | func | `(i32 i32) -> ()` |
| 266 | `At8q.zeJO` | func | `(i32 i32) -> ()` |
| 267 | `At8q.Qd2J` | func | `(i32 i32) -> ()` |
| 268 | `At8q.zMpc` | func | `(i32 i32) -> ()` |
| 269 | `At8q.GjPZ` | func | `(i32 f32) -> ()` |
| 270 | `At8q.uSWC` | func | `(i32 f32) -> ()` |
| 271 | `At8q.hMMG` | func | `(i32 i32) -> ()` |
| 272 | `At8q.QLD9` | func | `(i32 i32) -> ()` |
| 273 | `At8q.aCvn` | func | `(i32 i32) -> ()` |
| 274 | `At8q.elQa` | func | `(i32 i32) -> ()` |
| 275 | `At8q.uHRI` | func | `(i32 i32) -> ()` |
| 276 | `At8q.SxcL` | func | `(i32 i32) -> ()` |
| 277 | `At8q.wrSR` | func | `(i32 i32) -> ()` |
| 278 | `At8q.OYGR` | func | `(i32 i32) -> ()` |
| 279 | `At8q.uX9d` | func | `(i32 i32) -> ()` |
| 280 | `At8q.otx0` | func | `(i32 i32) -> ()` |
| 281 | `At8q.OmAN` | func | `(i32 i32) -> ()` |
| 282 | `At8q.tZfj` | func | `(i32 i32) -> ()` |
| 283 | `At8q.Yz7p` | func | `(i32 i32) -> ()` |
| 284 | `At8q.IZq8` | func | `(i32 i32) -> ()` |
| 285 | `At8q.lXWv` | func | `(i32 i32) -> ()` |
| 286 | `At8q.OopE` | func | `(i32 i32) -> ()` |
| 287 | `At8q.Ef8K` | func | `(i32 i32) -> ()` |
| 288 | `At8q.rURl` | func | `(i32 i32) -> ()` |
| 289 | `At8q.A7rC` | func | `(i32 i32 i32) -> ()` |
| 290 | `At8q.Rdcw` | func | `(i32 i32 i32) -> ()` |
| 291 | `At8q.dfpT` | func | `(i32 i32) -> ()` |
| 292 | `At8q.P2Is` | func | `(i32 i32) -> ()` |
| 293 | `At8q.Wmc4` | func | `(i32 i32) -> ()` |
| 294 | `At8q.xj8w` | func | `(i32 i32) -> ()` |
| 295 | `At8q.y5u5` | func | `(i32 i32) -> ()` |
| 296 | `At8q.q8Oz` | func | `(i32 i32) -> ()` |
| 297 | `At8q.Nk8r` | func | `(i32 i32) -> ()` |
| 298 | `At8q.V2WF` | func | `(i32 i32) -> ()` |
| 299 | `At8q.aHmO` | func | `(i32 i32) -> ()` |
| 300 | `At8q.pjqA` | func | `(i32 i32) -> ()` |
| 301 | `At8q.NKPf` | func | `(i32 i32) -> ()` |
| 302 | `At8q.drqZ` | func | `(i32 i32) -> (i32)` |
| 303 | `At8q.f9qW` | func | `(i32 i32) -> ()` |
| 304 | `At8q.IHu7` | func | `(i32 i32 i32) -> ()` |
| 305 | `At8q.RpBM` | func | `(i32 i32) -> ()` |
| 306 | `At8q.Usco` | func | `(i32 i32) -> ()` |
| 307 | `At8q.EpQH` | func | `(i32 i32) -> ()` |
| 308 | `At8q.WTPB` | func | `(i32 i32 i32) -> ()` |
| 309 | `At8q.aQVR` | func | `(i32 i32) -> (i32)` |
| 310 | `At8q.ZFyz` | func | `(i32 i32 i32) -> ()` |
| 311 | `At8q.pmRu` | func | `(i32 i32 i32) -> ()` |
| 312 | `At8q.elqp` | func | `(i32 i32) -> ()` |
| 313 | `At8q.PGMX` | func | `(i32 i32) -> ()` |
| 314 | `At8q.md0Z` | func | `(i32 i32) -> ()` |
| 315 | `At8q.B4sO` | func | `(i32 i32) -> ()` |
| 316 | `At8q.z4Ob` | func | `(i32 i32) -> (i32)` |
| 317 | `At8q.O6w4` | func | `(i32) -> (i32)` |
| 318 | `At8q.SSvw` | func | `(i32) -> (i32)` |
| 319 | `At8q.Ezri` | func | `(i32) -> (i32)` |
| 320 | `At8q.nSxb` | func | `(i32) -> (i32)` |
| 321 | `At8q.zpul` | func | `(i32) -> (i32)` |
| 322 | `At8q.RxQi` | func | `(i32) -> (i32)` |
| 323 | `At8q.ZZjy` | func | `(i32) -> (i32)` |
| 324 | `At8q.YX9s` | func | `(i32) -> (i32)` |
| 325 | `At8q.tWRl` | func | `(i32) -> (i32)` |
| 326 | `At8q.Oy3Z` | func | `(i32) -> (i32)` |
| 327 | `At8q.Yj0G` | func | `(i32) -> (i32)` |
| 328 | `At8q.LVZx` | func | `(i32) -> (i32)` |
| 329 | `At8q.OgKP` | func | `(i32) -> (i32)` |
| 330 | `At8q.qxMV` | func | `(i32) -> (i32)` |
| 331 | `At8q.A0dl` | func | `(i32) -> (f64)` |
| 332 | `At8q.xr7T` | func | `(i32) -> (f64)` |
| 333 | `At8q.B4jn` | func | `(i32) -> (i32)` |
| 334 | `At8q.yNCH` | func | `(i32) -> (f64)` |
| 335 | `At8q.IpjQ` | func | `(i32) -> (i32)` |
| 336 | `At8q.g3dy` | func | `(i32) -> (i32)` |
| 337 | `At8q.xvIV` | func | `(i32) -> (i32)` |
| 338 | `At8q.cAjV` | func | `(i32) -> (i32)` |
| 339 | `At8q.fWUv` | func | `(i32) -> (i32)` |
| 340 | `At8q.ufGh` | func | `(i32) -> (i32)` |
| 341 | `At8q.hlML` | func | `(i32) -> (i32)` |
| 342 | `At8q.Gf6y` | func | `(i32) -> (i32)` |
| 343 | `At8q.wRpL` | func | `(i32) -> (i32)` |
| 344 | `At8q.sPsP` | func | `(i32) -> (i32)` |
| 345 | `At8q.DlDH` | func | `(i32) -> (i32)` |
| 346 | `At8q.WyW7` | func | `(i32) -> (i32)` |
| 347 | `At8q.MrRF` | func | `(i32) -> (i32)` |
| 348 | `At8q.dar5` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `At8q.S8yf` | func | `() -> (i32)` |
| 350 | `At8q.t1rE` | func | `(i32 i32) -> ()` |
| 351 | `At8q.BuVJ` | func | `(i32 i32 i32) -> ()` |
| 352 | `At8q.TmPf` | func | `(i32 i32 i32) -> ()` |
| 353 | `At8q.DHkx` | func | `(i32 i32) -> (i32)` |
| 354 | `At8q.uLxb` | func | `(i32) -> (i32)` |
| 355 | `At8q.Busf` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `At8q.Ol7c` | func | `(i32) -> ()` |
| 357 | `At8q.j9FS` | func | `(i32) -> (i32)` |
| 358 | `At8q.RQp0` | func | `(i32 i32) -> ()` |
| 359 | `At8q.mj1Z` | func | `(i32) -> (i32)` |
| 360 | `At8q.pRML` | func | `(i32) -> (i32)` |
| 361 | `At8q.a6PP` | func | `(i32) -> (i32)` |
| 362 | `At8q.kAai` | func | `(i32) -> (i32)` |
| 363 | `At8q.bakD` | func | `(i32) -> (i32)` |
| 364 | `At8q.Y5oC` | func | `(i32 i32) -> ()` |
| 365 | `At8q.NqVH` | func | `(i32 i32) -> ()` |
| 366 | `At8q.qcPg` | func | `(i32 i32) -> ()` |
| 367 | `At8q.yPex` | func | `(i32 i32) -> ()` |
| 368 | `At8q.CatN` | func | `(i32 i32) -> ()` |
| 369 | `At8q.xoWX` | func | `(i32 i32) -> ()` |
| 370 | `At8q.XK20` | func | `(i32 i32) -> ()` |
| 371 | `At8q.wadO` | func | `(i32 i32 i32) -> ()` |
| 372 | `At8q.ZVDa` | func | `(i32 i32) -> ()` |
| 373 | `At8q.v5QM` | func | `(i32 i32) -> (i32)` |
| 374 | `At8q.hbHH` | func | `(i32) -> (i32)` |
| 375 | `At8q.CSkD` | func | `(i32) -> (i32)` |
| 376 | `At8q.crED` | func | `(i32 i32) -> ()` |
| 377 | `At8q.EA3H` | func | `(i32) -> (i32)` |
| 378 | `At8q.lngb` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `At8q.TraO` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `At8q.HGXb` | func | `(i32 i32) -> ()` |
| 381 | `At8q.ltn3` | func | `(i32) -> (i32)` |
| 382 | `At8q.b8Ap` | func | `(i32) -> (i32)` |
| 383 | `At8q.kAXA` | func | `(i32) -> (i32)` |
| 384 | `At8q.vzPU` | func | `(i32) -> (i32)` |
| 385 | `At8q.pz1x` | func | `(i32) -> (i32)` |
| 386 | `At8q.GBcn` | func | `(i32) -> (i32)` |
| 387 | `At8q.ky0X` | func | `(i32 i32) -> ()` |
| 388 | `At8q.juSJ` | func | `(i32 i32) -> (i32)` |
| 389 | `At8q.PEDw` | func | `(i32 i32) -> (i32)` |
| 390 | `At8q.JEMy` | func | `(i32 i32) -> (i32)` |
| 391 | `At8q.ndqR` | func | `(i32 i32) -> (i32)` |
| 392 | `At8q.e786` | func | `(i32 i32) -> (i32)` |
| 393 | `At8q.stHI` | func | `(i32 i32) -> (i32)` |
| 394 | `At8q.Jj3K` | func | `(f64) -> (i32)` |
| 395 | `At8q.bxsj` | func | `(i32 i32) -> (i32)` |
| 396 | `At8q.TUnI` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Fodq` | func | 843 | `(i32) -> (i32)` |
| `UvDK` | func | 2791 | `(i32) -> (i32)` |
| `Mz1g` | func | 3007 | `(i32 i32) -> ()` |
| `lhY2` | func | 1537 | `(i32 i32 i32) -> (i32)` |
| `BnQo` | func | 1823 | `(i32 i32) -> ()` |
| `FWGj` | func | 1069 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uqjW` | func | 1521 | `(i32) -> ()` |
| `Snh8` | func | 2136 | `(i32 i32) -> (i32)` |
| `Ucl6` | func | 3390 | `(i32 i32) -> (i32 i32)` |
| `YtOZ` | func | 1497 | `(i32 i32) -> (i32)` |
| `Cejo` | func | 1743 | `(i32 f64) -> (f64)` |
| `HBPs` | func | 3401 | `(i32) -> (i32 i32)` |
| `ygZs` | func | 2795 | `(i32) -> (i32)` |
| `tdQ4` | func | 1938 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `XRmG` | func | 3388 | `(i32 i32) -> (i32 i32)` |
| `R8SQ` | func | 3392 | `(i32 i32) -> (i32 i32)` |
| `oJiX` | func | 3441 | `(i32 i32 i32 i32) -> ()` |
| `S4pR` | func | 1295 | `(i32 i32) -> (i32)` |
| `qNUi` | func | 2547 | `(i32 i32) -> ()` |
| `krGI` | func | 2797 | `(i32) -> (i32)` |
| `UOgq` | func | 2613 | `(i32 i32 i32 i32) -> ()` |
| `ZzQy` | func | 2423 | `(i32 i32) -> (i32)` |
| `mtjK` | func | 1651 | `() -> (i32)` |
| `z7P1` | func | 2789 | `(i32) -> (i32)` |
| `xAeH` | func | 3118 | `(i32) -> (i32)` |
| `NVs4` | func | 3403 | `(i32) -> (i32 i32)` |
| `ybmB` | func | 852 | `(i32 i32) -> (i32)` |
| `XJop` | func | 1827 | `(i32 f64 f64 f64) -> (i32)` |
| `Smi4` | func | 2118 | `(i32 i32 f64 f64 f64) -> ()` |
| `m520` | func | 1358 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ufe1` | func | 2092 | `(i32 i32 i32 i32) -> (i32)` |
| `eTSs` | func | 3127 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `MdoL` | func | 3418 | `() -> (i32 i32)` |
| `R1ue` | func | 2824 | `(i32) -> (i32)` |
| `dpWx` | func | 2814 | `(i32) -> (i32)` |
| `pJ8K` | func | 3389 | `(i32 i32) -> (i32 i32)` |
| `WXpz` | func | 3378 | `(i32 i32 i32) -> (i32 i32)` |
| `uoJZ` | func | 2299 | `(i32 f64 f64 f64) -> (i32)` |
| `rXmi` | func | 2635 | `(i32 i32) -> (i32)` |
| `gyxc` | func | 2578 | `(i32 i32) -> ()` |
| `fUMh` | func | 2774 | `(i32 i32) -> ()` |
| `yY8l` | func | 1055 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `rDpt` | func | 1987 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XSjw` | func | 1709 | `(i32 i32) -> (i32)` |
| `tIGL` | func | 725 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CAso` | func | 1414 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `xjoa` | func | 3452 | `(i32 i32 i32) -> ()` |
| `bokf` | func | 1754 | `(i32 i32 i32) -> (i32)` |
| `uPtZ` | func | 2775 | `(i32) -> (i32)` |
| `gGoi` | func | 1459 | `(i32 i32 i32) -> ()` |
| `W9Pe` | func | 2834 | `(i32) -> (i32)` |
| `BDci` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `anos` | func | 2810 | `(i32) -> ()` |
| `J8Gh` | func | 2835 | `(i32) -> (i32)` |
| `cZix` | func | 2213 | `(i32) -> (i32)` |
| `XD3p` | func | 696 | `(i32 i32 i32) -> (i32)` |
| `Anl6` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `MGra` | func | 1439 | `(i32 i32) -> (i32)` |
| `FFYl` | func | 3325 | `() -> ()` |
| `GSMa` | func | 1810 | `(i32 i32) -> (i32)` |
| `oTqH` | func | 997 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `U3XX` | func | 2319 | `(i32 i32) -> ()` |
| `BkNC` | func | 3450 | `(i32 i32 i32) -> (i32)` |
| `jzvF` | func | 1484 | `(i32) -> (i32)` |
| `B3hd` | func | 2074 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `KSJ2` | func | 887 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `kKC3` | func | 2741 | `(i32) -> (i32)` |
| `PCJ4` | func | 3479 | `() -> (i32)` |
| `N0X3` | func | 1655 | `(i32) -> (i32)` |
| `KdQT` | func | 1523 | `(i32 i32) -> (i32)` |
| `JN1f` | global | 2 | `` |
| `mO1K` | func | 2919 | `(i32 i32) -> ()` |
| `bZ01` | func | 2815 | `(i32 i32) -> ()` |
| `BTl5` | func | 1458 | `(i32 i32 i32) -> (i32)` |
| `G4bz` | func | 2882 | `(i32) -> ()` |
| `kqRO` | func | 1740 | `(i32 i32) -> (i32)` |
| `ak30` | func | 2638 | `(i32 i32) -> (i32)` |
| `dZGV` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `TShh` | func | 1614 | `(i32 i32) -> (i32)` |
| `izs7` | func | 2788 | `(i32) -> (f64)` |
| `urkL` | func | 760 | `(i32 i32) -> (i32)` |
| `rW5q` | func | 3155 | `(i32) -> (i32)` |
| `e3hd` | func | 3144 | `(i32) -> (i32)` |
| `qLky` | func | 1643 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `q5vV` | func | 3399 | `(i32) -> (i32 i32)` |
| `g9MB` | func | 3379 | `(i32 i32 i32) -> (i32 i32)` |
| `KeaI` | func | 1036 | `(i32 i32) -> (i32)` |
| `fQWz` | func | 3386 | `(i32 i32) -> (i32 i32)` |
| `mWev` | func | 2883 | `() -> (i32)` |
| `IQBv` | func | 1979 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hF1Y` | func | 1896 | `(i32) -> ()` |
| `dYVT` | func | 2142 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `ji90` | func | 2813 | `(i32) -> (i32)` |
| `vTbN` | func | 1296 | `(i32 i32) -> ()` |
| `l1Q0` | func | 2833 | `(i32) -> (i32)` |
| `iEWd` | func | 3359 | `(i32 i32) -> ()` |
| `oJcX` | func | 1035 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `skcz` | func | 3598 | `() -> (i32)` |
| `cFjm` | func | 3520 | `(i32) -> ()` |
| `YwLF` | func | 2282 | `(i32 f64) -> (i32)` |
| `Z2uX` | func | 3387 | `(i32 i32) -> (i32 i32)` |
| `ORX6` | func | 3346 | `(i32 i32) -> (i32)` |
| `tZu0` | func | 2825 | `(i32 i32) -> (i32)` |
| `pFKS` | func | 3416 | `() -> (i32 i32)` |
| `UvKr` | func | 2920 | `() -> (i32)` |
| `ThXr` | func | 3417 | `() -> (i32 i32)` |
| `TJxw` | func | 2690 | `(i32 i32 i32 i32) -> (i32)` |
| `ty83` | func | 2898 | `(i32) -> ()` |
| `pWGA` | func | 2067 | `() -> (i32)` |
| `tyWw` | func | 1408 | `(i32 i32 i32 i32) -> (i32)` |
| `VTna` | func | 2675 | `(i32 i32) -> (i32)` |
| `W7gs` | func | 3510 | `(i32 i32 i32) -> ()` |
| `GzXM` | func | 2793 | `(i32) -> (i32)` |
| `aLge` | func | 819 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NU5E` | func | 3609 | `(i32) -> ()` |
| `jFwH` | func | 3599 | `() -> (i32)` |
| `Jgvf` | func | 3166 | `(i32) -> ()` |
| `A9oa` | func | 1741 | `(i32 i32) -> (i32)` |
| `k8RS` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MkRC` | func | 1476 | `(i32) -> (i32)` |
| `qRJs` | func | 2826 | `(i32 i32) -> (i32)` |
| `BL8p` | func | 3594 | `(f64) -> (f64)` |
| `HWbC` | func | 1584 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `UUZe` | func | 2636 | `(i32 i32) -> (i32)` |
| `HaNQ` | func | 3404 | `(i32) -> (i32 i32)` |
| `Atxc` | func | 2412 | `(i32 f64) -> (i32)` |
| `s6fa` | func | 1675 | `(i32 i32 i32 i32) -> ()` |
| `jMlu` | func | 3400 | `(i32) -> (i32 i32)` |
| `XsBb` | func | 2195 | `(i32) -> (i32)` |
| `wlKt` | func | 2548 | `(i32 f64) -> (i32)` |
| `UDDk` | func | 3391 | `(i32 i32) -> (i32 i32)` |
| `IxSv` | func | 2254 | `(i32 i32) -> ()` |
| `j7eJ` | func | 2720 | `(i32) -> (i32)` |
| `yuvD` | func | 1696 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LCUe` | func | 1591 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `G7Mw` | func | 2125 | `(i32 i32) -> ()` |
| `xR1w` | func | 2809 | `(i32 i32) -> ()` |
| `I5nu` | func | 2637 | `(i32 i32) -> (i32)` |
| `Z4Wk` | func | 1774 | `(i32 i32 i32 i32) -> (i32)` |
| `WMZW` | func | 882 | `(i32 i32 i32 i32) -> (i32)` |
| `tfYk` | func | 2214 | `(i32 i32 i32 i32) -> ()` |
| `nAmP` | func | 3522 | `() -> ()` |
| `LD70` | global | 1 | `` |
| `tAhN` | func | 3572 | `(i32) -> ()` |
| `CrTs` | func | 549 | `(i32 f64 i32) -> (i32)` |
| `WuM8` | func | 1702 | `(i32 i32 i32 i32) -> (i32)` |
| `RMPn` | func | 2862 | `(i32 i32) -> ()` |
| `pWp0` | func | 2462 | `(i32 i32) -> (i32)` |
| `PrHV` | func | 3402 | `(i32) -> (i32 i32)` |
| `O7zJ` | func | 2001 | `(i32 i32) -> (i32)` |
| `B5Y1` | func | 1585 | `(i32 f64 f64) -> (i32)` |
| `qTLE` | func | 2792 | `(i32) -> (i32)` |
| `Lfpq` | func | 2796 | `(i32) -> (i32)` |
| `GPLB` | func | 1407 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `z4gr` | func | 3567 | `() -> (f64)` |
| `oLE3` | func | 1723 | `(i32 i32) -> (i32)` |
| `ZGpI` | func | 2790 | `(i32) -> (i32)` |
| `yvps` | func | 3191 | `(i32) -> (i32)` |
| `gyV0` | func | 2816 | `(i32) -> (i32)` |
| `S3iH` | func | 2149 | `(i32) -> ()` |
| `nhT9` | func | 3353 | `(i32 i32 i32 i32) -> (i32)` |
| `bZmd` | func | 3571 | `(i32) -> (i32)` |
| `MHuw` | func | 2390 | `(i32) -> (i32)` |
| `GaIY` | func | 2992 | `(i32 i32) -> ()` |
| `SyFy` | func | 1866 | `(i32 i32 i32 i32) -> (i32)` |
| `cIuK` | func | 903 | `(i32 i32 i32) -> (i32)` |
| `TEGW` | func | 2057 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wfIX` | func | 2794 | `(i32) -> (i32)` |
| `uncz` | func | 804 | `(i32 i32) -> (i32)` |
| `svDn` | func | 2661 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `S6Wl` | func | 2343 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 867 · max 867
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2309688, `i32` = i32.const 2310308

## Functions

- 3,215 bodies · 4,486,903 code bytes · avg 1.4 KB
- instruction scan: 3,215 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 115 |
| <= 128 bytes | 292 |
| <= 256 bytes | 421 |
| <= 512 bytes | 741 |
| <= 1024 bytes | 646 |
| <= 2048 bytes | 450 |
| <= 4096 bytes | 196 |
| <= 8192 bytes | 104 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,511 | 88,799 | local.get×26175, i32.const×9876, i32.load×5643, local.set×4875, local.tee×4575 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 152 | 108,586 | 52,402 | local.get×14796, i32.const×6193, i32.add×3117, local.set×2979, i32.load×2902 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 93,079 | 41,635 | local.get×12616, i32.const×5242, local.set×2310, i32.load×2014, i32.add×1970 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32 i32) -> ()` | 66 | 33,932 | 15,086 | local.get×4340, i32.const×2064, i32.load×944, i32.add×684, local.tee×671 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 41,623 | 19,707 | local.get×5136, i32.const×2290, local.tee×1175, i32.add×1056, local.set×993 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 24,520 | 11,581 | local.get×3372, i32.const×1412, local.set×676, i32.load×513, br_if×510 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,379 | 8,428 | local.get×3135, i32.const×974, i64.store×913, i32.store×655, i64.const×546 |
| 21 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 22 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 30,384 | 14,278 | local.get×4096, i32.const×2061, i32.add×825, local.set×803, end×633 |
| 58 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,349 | 10,834 | local.get×3280, i32.const×1106, local.set×626, i32.load×542, br_if×488 |
| 77 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,599 | 13,059 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×672 |
| 216 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 239 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 784 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1069 | `(i32 i32) -> (i32)` | 45 | 22,188 | 8,548 | local.get×2691, i32.const×989, i64.store×623, i32.load×411, local.set×395 |
| 1739 | `(i32 i32) -> (i32)` | 180 | 53,833 | 19,510 | local.get×6499, i32.const×2535, i64.store×1917, i64.const×1072, i64.load×1060 |
| 2172 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2860 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 3159 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3179 | `(i32 i32) -> ()` | 146 | 34,395 | 15,285 | local.get×4287, i32.const×1996, local.set×814, local.tee×744, i32.add×689 |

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
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 601,108 |
| `i32.const` | 252,666 |
| `local.tee` | 109,821 |
| `local.set` | 105,796 |
| `i32.load` | 102,482 |
| `i32.add` | 96,452 |
| `end` | 87,784 |
| `br_if` | 70,454 |
| `i32.store` | 51,621 |
| `block` | 41,061 |
| `i64.store` | 36,954 |
| `i64.const` | 34,969 |
| `if` | 33,780 |
| `call` | 33,717 |
| `i64.load` | 27,382 |
| `i32.sub` | 26,788 |
| `br` | 25,755 |
| `i32.eqz` | 21,228 |
| `select` | 18,736 |
| `i32.and` | 18,262 |
| `i32.shl` | 17,746 |
| `i32.load8_u` | 17,589 |
| `i32.ne` | 17,420 |
| `i32.eq` | 15,369 |
| `i32.store8` | 14,738 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,215/3,215 (degraded: 0)
