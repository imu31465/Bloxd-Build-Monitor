# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `bgtm8b.a4ed267c` · analyzed 2026-12-15T20:42:37+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.172d24837a758084e784.wasm
> 6,406,588 bytes (6.1 MB) · sha256 `ffc161399f28fdaf…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,407,309 → 6,406,588 bytes (-721)
- code bytes 4,423,652 → 4,423,653
- data bytes 1,918,609 → 1,917,887
- name-section module id `3e0c95ef12f4f120.11613` → `1c4ce942a9aafe55.11613` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/174 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,186 / 304 |
| Exports / imports | 174 / 305 |
| Code bytes (function bodies) | 4,423,653 (4.2 MB) |
| Total local variables | 33,829 |
| Instructions (scanable bodies) | 2,072,099 |
| Data segments / bytes | 5,895 / 1,917,887 |
| Element segments / entries | 1 / 797 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `1c4ce942a9aafe55.11613` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,635 | 190 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,250 | 3186 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,393 | 174 |
| 9 | element | 1,601 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,429,517 | 3186 |
| 11 | data | 1,965,422 | 5895 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `g55g.a61l` | memory | `[128..14648]` |
| 0 | `g55g.lbEH` | func | `(i32) -> (f64)` |
| 1 | `g55g.xiue` | func | `(i32) -> (i32)` |
| 2 | `g55g.gd9h` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `g55g.YqaW` | func | `(i32) -> (i32)` |
| 4 | `g55g.UYKs` | func | `(i32) -> ()` |
| 5 | `g55g.xci9` | func | `(i32 i32) -> ()` |
| 6 | `g55g.cj8d` | func | `(i32 i32) -> ()` |
| 7 | `g55g.lrFL` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `g55g.SFtI` | func | `(i32 i32) -> (i32)` |
| 9 | `g55g.BnDI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `g55g.UUxN` | func | `(i32 i32) -> (i32)` |
| 11 | `g55g.zAIK` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `g55g.bt47` | func | `(i32) -> (i32)` |
| 13 | `g55g.x7uC` | func | `(i32 i32) -> (i32)` |
| 14 | `g55g.q6RM` | func | `(i32 i32) -> (i32)` |
| 15 | `g55g.YIR8` | func | `(i32 i32) -> ()` |
| 16 | `g55g.KdmP` | func | `(i32) -> (i32)` |
| 17 | `g55g.Svea` | func | `(i32) -> (i32)` |
| 18 | `g55g.T4sK` | func | `(i32) -> (i32)` |
| 19 | `g55g.ybQJ` | func | `(i32) -> ()` |
| 20 | `g55g.vW9B` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `g55g.ZYmh` | func | `(i32) -> ()` |
| 22 | `g55g.vbaJ` | func | `(i32 i32) -> ()` |
| 23 | `g55g.PkSa` | func | `(i32 i32) -> ()` |
| 24 | `g55g.oLZi` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `g55g.ngf8` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `g55g.RLnn` | func | `(i32 i32) -> (i32)` |
| 27 | `g55g.CWeM` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `g55g.qNN6` | func | `(i32) -> (i32)` |
| 29 | `g55g.tkK9` | func | `(i32 i32) -> ()` |
| 30 | `g55g.Etjl` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `g55g.ONUW` | func | `(i32) -> (i32)` |
| 32 | `g55g.E3kA` | func | `(i32) -> (i32)` |
| 33 | `g55g.Ld3C` | func | `(i32) -> (i32)` |
| 34 | `g55g.amQf` | func | `(i32 i32) -> (i32)` |
| 35 | `g55g.z7id` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `g55g.sjxf` | func | `(i32) -> (i32)` |
| 37 | `g55g.B1XF` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `g55g.ghLU` | func | `(i32) -> (i32)` |
| 39 | `g55g.ux1y` | func | `(i32 i32) -> ()` |
| 40 | `g55g.NN9u` | func | `(i32 i32) -> (i32)` |
| 41 | `g55g.euia` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `g55g.j9Uq` | func | `(i32) -> (i32)` |
| 43 | `g55g.TXA9` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `g55g.QTjh` | func | `() -> (f64)` |
| 45 | `g55g.iPZ6` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `g55g.UiGk` | func | `() -> (i32)` |
| 47 | `g55g.t3XA` | func | `(i32) -> ()` |
| 48 | `g55g.YIBL` | func | `(i32) -> (i32)` |
| 49 | `g55g.aYrP` | func | `(i32 i32 i32) -> ()` |
| 50 | `g55g.ITKS` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `g55g.rSSO` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `g55g.MkUN` | func | `(i32 i32) -> ()` |
| 53 | `g55g.ZwgP` | func | `(i32 i32) -> ()` |
| 54 | `g55g.uUQ3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `g55g.UXhg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `g55g.im8w` | func | `(i32 f32 f32) -> ()` |
| 57 | `g55g.pJnP` | func | `(i32 f32 f32) -> ()` |
| 58 | `g55g.XtQ1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `g55g.R9wq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `g55g.jHaa` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `g55g.yTV7` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `g55g.xYAX` | func | `(i32 i32 i32) -> ()` |
| 63 | `g55g.HCzh` | func | `(i32 i32 i32) -> ()` |
| 64 | `g55g.QKdr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `g55g.xago` | func | `(i32 i32 i32) -> ()` |
| 66 | `g55g.wmIF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `g55g.kAmr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `g55g.xWHv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `g55g.eFtc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `g55g.IWeq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `g55g.UKgU` | func | `(i32) -> (i32)` |
| 72 | `g55g.CwX9` | func | `(i32) -> ()` |
| 73 | `g55g.we6n` | func | `(i32) -> ()` |
| 74 | `g55g.kW1a` | func | `(i32) -> ()` |
| 75 | `g55g.utKh` | func | `(i32 i32) -> (i32)` |
| 76 | `g55g.J4wb` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `g55g.a7hz` | func | `(i32 i32 i32) -> ()` |
| 78 | `g55g.DDAo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `g55g.KazJ` | func | `() -> (f64)` |
| 80 | `g55g.wpAL` | func | `() -> (f64)` |
| 81 | `g55g.wUAK` | func | `(i32 i32) -> ()` |
| 82 | `g55g.SzhR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `g55g.mC8i` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `g55g.IxTl` | func | `(i32 i32 i32) -> ()` |
| 85 | `g55g.FTQy` | func | `(i32 i32 i32) -> ()` |
| 86 | `g55g.KelC` | func | `(i32 i32) -> ()` |
| 87 | `g55g.KYaM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `g55g.KxVX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `g55g.t7kM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `g55g.IVE1` | func | `(i32 i32) -> ()` |
| 91 | `g55g.RBAc` | func | `(i32 i32) -> ()` |
| 92 | `g55g.xeGW` | func | `(i32) -> (i32)` |
| 93 | `g55g.j5n0` | func | `(i32 i32 i32) -> ()` |
| 94 | `g55g.XN8D` | func | `(i32 i32 i32) -> ()` |
| 95 | `g55g.oA78` | func | `(i32) -> (i32)` |
| 96 | `g55g.duRg` | func | `(i32) -> (i32)` |
| 97 | `g55g.Nys7` | func | `(i32 i32) -> ()` |
| 98 | `g55g.IcjF` | func | `(i32 i32) -> ()` |
| 99 | `g55g.sQtu` | func | `(i32 i32) -> ()` |
| 100 | `g55g.rwy6` | func | `(i32 i32) -> ()` |
| 101 | `g55g.Guv9` | func | `(i32 i32 i32) -> ()` |
| 102 | `g55g.VccU` | func | `(i32 i32 i32) -> ()` |
| 103 | `g55g.iNLu` | func | `(i32 i32 f32) -> ()` |
| 104 | `g55g.r9Of` | func | `(i32 i32 f32) -> ()` |
| 105 | `g55g.kC7A` | func | `(i32 i32 i32) -> ()` |
| 106 | `g55g.sS3F` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `g55g.LE2M` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `g55g.BOHy` | func | `(i32 i32) -> ()` |
| 109 | `g55g.vmVQ` | func | `(i32 i32) -> ()` |
| 110 | `g55g.x4DW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `g55g.sIjr` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `g55g.A62R` | func | `(i32 i32 i32) -> ()` |
| 113 | `g55g.XC78` | func | `(i32 i32 i32) -> ()` |
| 114 | `g55g.sGh3` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `g55g.uNex` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `g55g.oXqO` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `g55g.sC0A` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `g55g.gwfT` | func | `(i32 i32) -> ()` |
| 119 | `g55g.pKdW` | func | `(i32 i32) -> ()` |
| 120 | `g55g.pTsu` | func | `(i32 i32) -> (i32)` |
| 121 | `g55g.XKto` | func | `(i32 i32) -> (i32)` |
| 122 | `g55g.Ayql` | func | `(i32) -> (i32)` |
| 123 | `g55g.ggqv` | func | `(i32) -> (i32)` |
| 124 | `g55g.ZGnq` | func | `(i32 i32) -> ()` |
| 125 | `g55g.gEfu` | func | `(i32 i32) -> ()` |
| 126 | `g55g.S9zn` | func | `(i32) -> (i32)` |
| 127 | `g55g.tGTy` | func | `(i32) -> (i32)` |
| 128 | `g55g.dFv0` | func | `(i32) -> (i32)` |
| 129 | `g55g.K6g1` | func | `(i32 i32) -> ()` |
| 130 | `g55g.EJlI` | func | `(i32 i32) -> ()` |
| 131 | `g55g.dTzL` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `g55g.zlU6` | func | `(i32 i32 i32) -> ()` |
| 133 | `g55g.wKxH` | func | `(i32 i32 i32) -> ()` |
| 134 | `g55g.eHZb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `g55g.kFrn` | func | `(i32 i32) -> ()` |
| 136 | `g55g.dgut` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `g55g.DP7b` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `g55g.lwXn` | func | `(i32) -> ()` |
| 139 | `g55g.nXj8` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `g55g.xLBu` | func | `(i32 i32 i32) -> ()` |
| 141 | `g55g.bovI` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `g55g.nVsJ` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `g55g.svoO` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `g55g.Ae24` | func | `(i32 i32) -> ()` |
| 145 | `g55g.QGRR` | func | `(i32) -> (i32)` |
| 146 | `g55g.U8D9` | func | `(i32 i32) -> ()` |
| 147 | `g55g.T2Xw` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `g55g.dANI` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `g55g.nqU0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `g55g.zdLJ` | func | `(i32 i32) -> ()` |
| 151 | `g55g.uero` | func | `(i32 i32) -> ()` |
| 152 | `g55g.p243` | func | `(i32 i32) -> ()` |
| 153 | `g55g.AJO0` | func | `(i32 i32) -> ()` |
| 154 | `g55g.xgan` | func | `(i32) -> (i32)` |
| 155 | `g55g.vqGs` | func | `(i32) -> (i32)` |
| 156 | `g55g.XyX7` | func | `(i32) -> (i32)` |
| 157 | `g55g.sA54` | func | `(i32) -> (i32)` |
| 158 | `g55g.VCR9` | func | `(i32) -> (i32)` |
| 159 | `g55g.zZwc` | func | `(i32) -> (i32)` |
| 160 | `g55g.Q6Q6` | func | `() -> (i32)` |
| 161 | `g55g.D8xj` | func | `() -> (i32)` |
| 162 | `g55g.yPUP` | func | `() -> (i32)` |
| 163 | `g55g.vbVk` | func | `() -> (i32)` |
| 164 | `g55g.pNzx` | func | `(i32 i32) -> (i32)` |
| 165 | `g55g.EkmF` | func | `(i32) -> ()` |
| 166 | `g55g.q5Y6` | func | `(i32 i32) -> (i32)` |
| 167 | `g55g.Ti1k` | func | `(i32) -> (i32)` |
| 168 | `g55g.KtyY` | func | `(i32) -> (i32)` |
| 169 | `g55g.y8qx` | func | `(i32 i32) -> ()` |
| 170 | `g55g.EB0R` | func | `(i32) -> (i32)` |
| 171 | `g55g.oqdP` | func | `(i32 i32) -> ()` |
| 172 | `g55g.nBKw` | func | `(i32) -> (i32)` |
| 173 | `g55g.Ljmy` | func | `(i32) -> (i32)` |
| 174 | `g55g.zpDr` | func | `(i32) -> ()` |
| 175 | `g55g.RUWx` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `g55g.BLlc` | func | `(i32) -> (i32)` |
| 177 | `g55g.rd0e` | func | `(i32) -> (i32)` |
| 178 | `g55g.SRGM` | func | `(i32 i32) -> (i32)` |
| 179 | `g55g.f41a` | func | `(i32) -> ()` |
| 180 | `g55g.vWNl` | func | `(i32) -> (i32)` |
| 181 | `g55g.CJis` | func | `(i32 i32) -> (i32)` |
| 182 | `g55g.C0W6` | func | `() -> (i32)` |
| 183 | `g55g.pNrD` | func | `(i32 i32) -> (i32)` |
| 184 | `g55g.BuTG` | func | `(i32 i32) -> ()` |
| 185 | `g55g.OXtk` | func | `(i32 i32) -> ()` |
| 186 | `g55g.vDis` | func | `(i32 i32) -> ()` |
| 187 | `g55g.k5T9` | func | `(i32 i32) -> ()` |
| 188 | `g55g.oazt` | func | `(i32 i32 i32) -> ()` |
| 189 | `g55g.Gont` | func | `(i32 i32 i32) -> ()` |
| 190 | `g55g.e5Kv` | func | `(i32 i32) -> ()` |
| 191 | `g55g.gMnh` | func | `(i32 i32) -> ()` |
| 192 | `g55g.mlyJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `g55g.Pxir` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `g55g.wlKm` | func | `(i32 i32) -> ()` |
| 195 | `g55g.FREB` | func | `(i32 i32) -> ()` |
| 196 | `g55g.jfpv` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `g55g.AofF` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `g55g.mvqv` | func | `(i32 f32) -> ()` |
| 199 | `g55g.s3al` | func | `(i32 f32) -> ()` |
| 200 | `g55g.GVoH` | func | `(i32 i32) -> ()` |
| 201 | `g55g.Q9Ho` | func | `(i32 i32) -> ()` |
| 202 | `g55g.iolB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `g55g.xipD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `g55g.lqHF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `g55g.W7kM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `g55g.PZu0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `g55g.XZHK` | func | `(i32) -> (i32)` |
| 208 | `g55g.Fidz` | func | `(i32) -> (i32)` |
| 209 | `g55g.hsjD` | func | `(i32 i32 i32) -> ()` |
| 210 | `g55g.cJX7` | func | `(i32 i32 i32) -> ()` |
| 211 | `g55g.cO3s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `g55g.OXl2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `g55g.Yvik` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `g55g.o7lt` | func | `(i32) -> (i32)` |
| 215 | `g55g.HEAj` | func | `(i32) -> (i32)` |
| 216 | `g55g.KV1a` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `g55g.Gj04` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `g55g.I4KO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `g55g.nAIE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `g55g.nieT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `g55g.vELK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `g55g.kiPS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `g55g.toMf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `g55g.VW56` | func | `(i32 i32 i32) -> ()` |
| 225 | `g55g.Tpek` | func | `(i32 i32 i32) -> ()` |
| 226 | `g55g.X9hf` | func | `(i32 i32) -> ()` |
| 227 | `g55g.JLuJ` | func | `(i32 i32) -> ()` |
| 228 | `g55g.KC8C` | func | `(i32 i32) -> ()` |
| 229 | `g55g.vTPT` | func | `(i32 i32) -> ()` |
| 230 | `g55g.YIRy` | func | `(i32 i32) -> ()` |
| 231 | `g55g.dykL` | func | `(i32 i32) -> ()` |
| 232 | `g55g.Jtaj` | func | `(i32 f32 f32) -> ()` |
| 233 | `g55g.dLeJ` | func | `(i32 f32 f32) -> ()` |
| 234 | `g55g.dOwP` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `g55g.L5GB` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `g55g.KJIA` | func | `(i32 i32 i32) -> ()` |
| 237 | `g55g.JDcZ` | func | `(i32 i32) -> ()` |
| 238 | `g55g.OMOl` | func | `(i32 i32) -> ()` |
| 239 | `g55g.Cj5n` | func | `(i32 i32 i32) -> ()` |
| 240 | `g55g.fszv` | func | `(i32 i32 i32) -> ()` |
| 241 | `g55g.NsKK` | func | `(i32 i32 i32) -> ()` |
| 242 | `g55g.jooK` | func | `(i32 i32 i32) -> ()` |
| 243 | `g55g.xn6z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `g55g.SdQX` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `g55g.w80t` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `g55g.Poyu` | func | `(i32 i32 i32) -> ()` |
| 247 | `g55g.bTT2` | func | `(i32 i32 i32) -> ()` |
| 248 | `g55g.lIYY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `g55g.wj0D` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `g55g.Pyhz` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `g55g.WNDu` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `g55g.SvHA` | func | `(i32) -> (i32)` |
| 253 | `g55g.e961` | func | `(i32) -> (i32)` |
| 254 | `g55g.X8En` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `g55g.dgiW` | func | `(i32 i32) -> ()` |
| 256 | `g55g.wHmf` | func | `(i32 i32) -> ()` |
| 257 | `g55g.KgtJ` | func | `(i32 i32) -> (i32)` |
| 258 | `g55g.Grm4` | func | `(i32 i32) -> (i32)` |
| 259 | `g55g.ezaQ` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `g55g.hRRd` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `g55g.AfO6` | func | `(i32 i32) -> ()` |
| 262 | `g55g.BVKu` | func | `(i32 i32) -> ()` |
| 263 | `g55g.cTdI` | func | `(i32) -> (i32)` |
| 264 | `g55g.Dzmh` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `g55g.JgZO` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `g55g.S8Hg` | func | `(i32) -> ()` |
| 267 | `g55g.aOqp` | func | `(i32 i32) -> ()` |
| 268 | `g55g.zCtC` | func | `(i32 i32) -> ()` |
| 269 | `g55g.TqF1` | func | `(i32 i32) -> ()` |
| 270 | `g55g.vH6e` | func | `(i32 i32) -> ()` |
| 271 | `g55g.J8zb` | func | `(i32 i32) -> ()` |
| 272 | `g55g.VXUd` | func | `(i32 i32) -> ()` |
| 273 | `g55g.V6BN` | func | `(i32 i32) -> ()` |
| 274 | `g55g.qsHP` | func | `(i32 i32) -> ()` |
| 275 | `g55g.pgIH` | func | `(i32) -> (i32)` |
| 276 | `g55g.J103` | func | `(i32) -> (i32)` |
| 277 | `g55g.pHBb` | func | `(i32) -> (i32)` |
| 278 | `g55g.jeSe` | func | `(i32) -> (i32)` |
| 279 | `g55g.LWan` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `g55g.bwbJ` | func | `(i32) -> ()` |
| 281 | `g55g.gASR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `g55g.U6R4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `g55g.VHih` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `g55g.Zol3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `g55g.YWZg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `g55g.eaB7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `g55g.gWGp` | func | `(i32) -> (i32)` |
| 288 | `g55g.qSMQ` | func | `(i32) -> (i32)` |
| 289 | `g55g.gbUw` | func | `(i32 i32) -> ()` |
| 290 | `g55g.qmnS` | func | `(i32) -> ()` |
| 291 | `g55g.MpDK` | func | `(i32 i32) -> ()` |
| 292 | `g55g.bJga` | func | `(i32) -> (i32)` |
| 293 | `g55g.jDkI` | func | `(i32 i32) -> (i32)` |
| 294 | `g55g.h0Wa` | func | `(i32 i32) -> (i32)` |
| 295 | `g55g.XnFD` | func | `(i32 i32) -> (i32)` |
| 296 | `g55g.PjvG` | func | `(f64) -> (i32)` |
| 297 | `g55g.HHT2` | func | `(i32 i32) -> (i32)` |
| 298 | `g55g.ukfr` | func | `(i32 i32) -> (i32)` |
| 299 | `g55g.C6EB` | func | `(i32 i32) -> (i32)` |
| 300 | `g55g.jvNz` | func | `(i32 i32) -> (i32)` |
| 301 | `g55g.ekTd` | func | `(i32 i32) -> (i32)` |
| 302 | `g55g.ixcH` | func | `(i32 i32) -> (i32)` |
| 303 | `g55g.SVwb` | func | `(i32 i32) -> (i32)` |

## Exports

174 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Z3ZU` | func | 2832 | `(i32 i32) -> ()` |
| `PVKO` | global | 2 | `` |
| `zIDc` | func | 3455 | `(i32) -> ()` |
| `mkYx` | func | 2744 | `(i32) -> (i32)` |
| `nUXn` | func | 1963 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `MJoI` | func | 1518 | `(i32 i32) -> (i32)` |
| `RkVg` | func | 3306 | `() -> (i32 i32)` |
| `hzQY` | func | 3292 | `(i32) -> (i32 i32)` |
| `vzwP` | func | 2717 | `(i32) -> ()` |
| `G4qA` | func | 1722 | `(i32 i32) -> ()` |
| `I0lO` | func | 2604 | `(i32 i32 i32 i32) -> (i32)` |
| `KP6D` | func | 1489 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `PgYI` | func | 3276 | `(i32 i32) -> (i32 i32)` |
| `q1Oj` | func | 1643 | `(i32 i32 i32 i32) -> ()` |
| `xU8K` | func | 1843 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `OIhP` | func | 1422 | `(i32) -> ()` |
| `xwKD` | func | 2233 | `(i32 i32) -> ()` |
| `kchm` | func | 1385 | `(i32) -> (i32)` |
| `uMu8` | func | 3394 | `(i32 i32 i32) -> ()` |
| `Reit` | func | 923 | `(i32 i32) -> (i32)` |
| `AxNV` | func | 2193 | `(i32 f64) -> (i32)` |
| `wuCx` | func | 950 | `(i32 i32) -> (i32)` |
| `ZZXC` | func | 2549 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `EwEl` | func | 2703 | `(i32) -> (i32)` |
| `nUoP` | func | 2127 | `(i32 i32 i32 i32) -> ()` |
| `TMm7` | func | 1710 | `(i32 i32) -> (i32)` |
| `we3K` | func | 1304 | `(i32 i32 i32 i32) -> (i32)` |
| `U8Ea` | func | 1726 | `(i32 f64 f64 f64) -> (i32)` |
| `y3LN` | func | 1644 | `(i32 f64) -> (f64)` |
| `C9qx` | func | 2610 | `(i32) -> (f64)` |
| `R97f` | func | 2720 | `(i32 i32) -> ()` |
| `DyPb` | func | 3250 | `(i32 i32) -> ()` |
| `snO9` | func | 709 | `(i32 i32) -> (i32)` |
| `NQ2b` | func | 2313 | `(i32) -> (i32)` |
| `Nz6u` | func | 1613 | `(i32 i32) -> (i32)` |
| `ncg9` | func | 2705 | `(i32) -> (i32)` |
| `km3Y` | func | 3217 | `() -> ()` |
| `rZbF` | func | 2833 | `() -> (i32)` |
| `veTF` | func | 2794 | `() -> (i32)` |
| `Luu9` | func | 2048 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `HZRU` | func | 3340 | `(i32 i32) -> ()` |
| `t1IW` | func | 3293 | `(i32) -> (i32 i32)` |
| `FCZL` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `B3sa` | func | 2745 | `(i32) -> (i32)` |
| `uVOP` | func | 3043 | `(i32) -> (i32)` |
| `FAHj` | func | 2734 | `(i32) -> (i32)` |
| `Y0Jg` | func | 1892 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Cqej` | func | 720 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LzQ4` | func | 2685 | `(i32 i32) -> ()` |
| `XBza` | func | 2746 | `(i32 i32) -> ()` |
| `p32M` | func | 1886 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iBU6` | func | 2725 | `(i32) -> (i32)` |
| `XuMT` | func | 2497 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `UAlU` | func | 2736 | `(i32 i32) -> (i32)` |
| `Rqrb` | func | 2654 | `(i32) -> (i32)` |
| `QOjl` | func | 786 | `(i32 i32 i32 i32) -> (i32)` |
| `Ub8C` | func | 2339 | `(i32 f64) -> (i32)` |
| `BzD0` | func | 2379 | `(i32 i32) -> (i32)` |
| `Z16p` | func | 2708 | `(i32) -> (i32)` |
| `hfMC` | func | 2686 | `(i32) -> (i32)` |
| `Sg1m` | func | 2634 | `(i32) -> (i32)` |
| `kVXw` | func | 2724 | `(i32 i32) -> ()` |
| `SwxS` | func | 1440 | `(i32 i32 i32) -> (i32)` |
| `YcsF` | func | 1627 | `(i32 i32) -> (i32)` |
| `E43s` | func | 2501 | `(i32 i32) -> ()` |
| `RqLj` | func | 1513 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `pYFt` | func | 2350 | `(i32 i32) -> (i32)` |
| `Guw9` | func | 1769 | `(i32 i32 i32 i32) -> (i32)` |
| `P81C` | func | 2721 | `(i32 i32) -> ()` |
| `fS5d` | func | 3307 | `() -> (i32 i32)` |
| `LKwH` | func | 2028 | `(i32 i32) -> ()` |
| `Llrc` | func | 1554 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `ZCDG` | func | 2126 | `(i32) -> (i32)` |
| `qmH2` | func | 1303 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `LhcK` | func | 3023 | `(i32) -> (i32)` |
| `Ebx1` | func | 906 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `GMcV` | func | 1425 | `(i32 i32) -> (i32)` |
| `UHeW` | func | 611 | `(i32 i32 i32) -> (i32)` |
| `jS6o` | func | 1979 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `UkdS` | func | 1780 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mMMa` | func | 746 | `(i32) -> (i32)` |
| `ba8b` | func | 3270 | `(i32 i32 i32) -> (i32 i32)` |
| `YeWy` | func | 3290 | `(i32) -> (i32 i32)` |
| `NOSm` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `cU4A` | func | 3402 | `() -> ()` |
| `PPXO` | func | 3339 | `(i32 i32 i32) -> ()` |
| `ZvWJ` | func | 2707 | `(i32) -> (i32)` |
| `Rz28` | global | 1 | `` |
| `QTIf` | func | 3030 | `(i32) -> (i32)` |
| `NhJi` | func | 3243 | `(i32 i32 i32 i32) -> (i32)` |
| `SrZi` | func | 1654 | `(i32 i32 i32) -> (i32)` |
| `GA90` | func | 2700 | `(i32) -> (f64)` |
| `bB9v` | func | 457 | `(i32 f64 i32) -> (i32)` |
| `fs7u` | func | 3401 | `(i32) -> ()` |
| `z2nu` | func | 3282 | `(i32 i32) -> (i32 i32)` |
| `jeNo` | func | 2404 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TYyu` | func | 1192 | `(i32 i32) -> (i32)` |
| `MFBc` | func | 757 | `(i32 i32) -> (i32)` |
| `gEGz` | func | 1698 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `v2Uo` | func | 2530 | `(i32 i32 i32 i32) -> ()` |
| `iClm` | func | 3065 | `(i32) -> ()` |
| `RnFp` | func | 3305 | `() -> (i32 i32)` |
| `Dpxn` | func | 2793 | `(i32) -> ()` |
| `rIva` | func | 2723 | `(i32) -> (i32)` |
| `tofv` | func | 2812 | `(i32) -> ()` |
| `yKDW` | func | 1496 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `JmIo` | func | 2210 | `(i32 f64 f64 f64) -> (i32)` |
| `yMzS` | func | 1607 | `(i32 i32 i32 i32) -> (i32)` |
| `iKXE` | func | 3293 | `(i32) -> (i32 i32)` |
| `eYNC` | func | 2107 | `(i32) -> (i32)` |
| `tgpO` | func | 3480 | `() -> (i32)` |
| `wiw9` | func | 1339 | `(i32 i32 i32) -> ()` |
| `ZbPN` | func | 1490 | `(i32 f64 f64) -> (i32)` |
| `TCQ7` | func | 2040 | `(i32 i32) -> (i32)` |
| `W9LS` | func | 3269 | `(i32 i32 i32) -> (i32 i32)` |
| `WaFw` | func | 1677 | `(i32 i32 i32 i32) -> (i32)` |
| `sWRQ` | func | 2716 | `(i32 i32) -> ()` |
| `unRn` | func | 810 | `(i32 i32 i32) -> (i32)` |
| `bw3D` | func | 1193 | `(i32 i32) -> ()` |
| `Q5V7` | func | 2709 | `(i32) -> (i32)` |
| `zOls` | func | 2169 | `(i32 i32) -> ()` |
| `qm1S` | func | 1359 | `(i32 i32 i32) -> (i32)` |
| `vYV6` | func | 1641 | `(i32 i32) -> (i32)` |
| `zFqy` | func | 2557 | `(i32 i32) -> (i32)` |
| `Pxk9` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `UetO` | func | 2718 | `(i32 i32 i32) -> (i32)` |
| `PHEg` | func | 3291 | `(i32) -> (i32 i32)` |
| `iMAU` | func | 1996 | `(i32 i32 i32 i32) -> (i32)` |
| `fPOK` | func | 1601 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yKSA` | func | 3449 | `() -> (f64)` |
| `f08g` | func | 992 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c1Zr` | func | 1562 | `(i32) -> (i32)` |
| `i9YK` | func | 3281 | `(i32 i32) -> (i32 i32)` |
| `cRdX` | func | 2722 | `(i32) -> (i32)` |
| `tkWK` | func | 2556 | `(i32 i32) -> (i32)` |
| `l5Qn` | func | 2735 | `(i32 i32) -> (i32)` |
| `ZAIG` | func | 3366 | `() -> (i32)` |
| `XTWv` | func | 3479 | `() -> (i32)` |
| `t6ys` | func | 2743 | `(i32) -> (i32)` |
| `pxDY` | func | 2056 | `(i32) -> ()` |
| `sRcg` | func | 2469 | `(i32 f64) -> (i32)` |
| `iPID` | func | 2702 | `(i32) -> (i32)` |
| `lEaK` | func | 949 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `e9uB` | func | 3331 | `(i32 i32 i32 i32) -> ()` |
| `xs6S` | func | 2915 | `(i32 i32 i32) -> (i32)` |
| `JZBi` | func | 2779 | `(i32 i32) -> ()` |
| `Yvox` | func | 1377 | `(i32) -> (i32)` |
| `Bi0x` | func | 2468 | `(i32 i32) -> ()` |
| `v2ZJ` | func | 2701 | `(i32) -> (i32)` |
| `IL5j` | func | 2258 | `(i32 i32) -> (i32)` |
| `PL2j` | func | 2554 | `(i32 i32) -> (i32)` |
| `Df7M` | func | 3237 | `(i32 i32) -> (i32)` |
| `cZIP` | func | 1558 | `() -> (i32)` |
| `A6yG` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `q7Jq` | func | 745 | `(f64) -> (f64)` |
| `yk8V` | func | 1754 | `(i32) -> ()` |
| `QvCS` | func | 3089 | `(i32) -> (i32)` |
| `OWkB` | func | 1640 | `(i32 i32) -> (i32)` |
| `F6v2` | func | 3410 | `(i32) -> ()` |
| `V1vF` | func | 2021 | `(i32 i32 f64 f64 f64) -> ()` |
| `Uxrc` | func | 1399 | `(i32 i32) -> (i32)` |
| `K3Lf` | func | 1585 | `(i32 i32 i32 i32) -> ()` |
| `tCHd` | func | 3054 | `(i32) -> (i32)` |
| `dTI8` | func | 966 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Rgxw` | func | 2706 | `(i32) -> (i32)` |
| `Atii` | func | 666 | `(i32 i32) -> (i32)` |
| `k8zE` | func | 3294 | `(i32) -> (i32 i32)` |
| `LGYz` | func | 2592 | `(i32 i32) -> (i32)` |
| `pJKN` | func | 1972 | `() -> (i32)` |
| `nLgx` | func | 1907 | `(i32 i32) -> (i32)` |
| `ND0t` | func | 3454 | `(i32) -> (i32)` |
| `YB2q` | func | 2555 | `(i32 i32) -> (i32)` |
| `YhxK` | func | 2704 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 798 · max 798
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3156448, `i32` = i32.const 3157108

## Functions

- 3,186 bodies · 4,423,653 code bytes · avg 1.4 KB
- instruction scan: 3,186 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 117 |
| <= 128 bytes | 268 |
| <= 256 bytes | 413 |
| <= 512 bytes | 752 |
| <= 1024 bytes | 647 |
| <= 2048 bytes | 454 |
| <= 4096 bytes | 194 |
| <= 8192 bytes | 103 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,395 | 90,226 | local.get×26570, i32.const×9946, i32.load×5687, local.set×4939, local.tee×4660 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 109,346 | 52,868 | local.get×14850, i32.const×6253, i32.add×3112, local.set×2988, i32.load×2960 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 137 | 64,844 | 29,414 | local.get×8555, i32.const×3701, local.set×1620, i32.add×1431, i32.load×1344 |
| 3 | `(i32 i32) -> ()` | 104 | 34,286 | 15,796 | local.get×4386, i32.const×1522, local.set×936, local.tee×840, i32.load×793 |
| 4 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,693 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,590 | 9,733 | local.get×2427, i32.load×1261, local.tee×1024, i32.const×947, end×688 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,353 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32 i32) -> ()` | 65 | 20,609 | 9,300 | local.get×2595, i32.const×1232, i32.load×535, local.tee×435, i32.add×428 |
| 11 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 21 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 23 | `(i32 i32 i32 i32) -> (i32)` | 157 | 40,565 | 18,645 | local.get×5291, i32.const×2082, local.set×1026, br_if×987, i32.load×978 |
| 24 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 212 | `(i32 i32) -> ()` | 10 | 36,927 | 17,839 | local.get×6330, i32.load×1749, i32.const×1315, end×1133, i32.add×1009 |
| 235 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 779 | `(i32 i32 i32 i32) -> ()` | 73 | 31,282 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1736 | `(i32 i32) -> (i32)` | 178 | 55,538 | 20,109 | local.get×6694, i32.const×2601, i64.store×1982, i64.const×1101, i64.load×1096 |
| 2184 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2847 | `(i32 i32) -> ()` | 404 | 144,253 | 64,823 | local.get×18594, i32.const×8104, local.set×3861, i32.load×3157, end×2814 |
| 3133 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3154 | `(i32 i32) -> ()` | 146 | 34,254 | 15,274 | local.get×4288, i32.const×1994, local.set×811, local.tee×743, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020289f0052-underwatermesh-020381f0042-underwatermesh-020389f0042-underwatermesh-020489f0053-underwatermesh-020581
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatSomeD2D2ArrayCubeD3..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 590,685 |
| `i32.const` | 248,186 |
| `local.tee` | 107,367 |
| `local.set` | 104,390 |
| `i32.load` | 102,317 |
| `i32.add` | 95,063 |
| `end` | 87,420 |
| `br_if` | 71,391 |
| `i32.store` | 50,699 |
| `block` | 41,034 |
| `i64.store` | 35,834 |
| `i64.const` | 35,143 |
| `if` | 33,513 |
| `call` | 32,824 |
| `i64.load` | 26,635 |
| `i32.sub` | 26,305 |
| `br` | 25,665 |
| `i32.eqz` | 21,915 |
| `i32.and` | 18,365 |
| `select` | 18,282 |
| `i32.shl` | 17,729 |
| `i32.load8_u` | 17,724 |
| `i32.ne` | 17,661 |
| `i32.eq` | 15,735 |
| `i32.store8` | 14,107 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,186/3,186 (degraded: 0)
