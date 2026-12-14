# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `wzxp2c.0107583b` · analyzed 2026-12-15T01:45:08+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.7ba20aba8c57ddd9d7f3.wasm
> 6,406,588 bytes (6.1 MB) · sha256 `982aa9c3cfbd6ed2…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,375,528 → 6,406,588 bytes (+31,060)
- defined functions 3,176 → 3,186
- code bytes 4,401,190 → 4,423,653
- data bytes 1,909,578 → 1,917,887
- name-section module id `9d5cf78dd7f9a86e.11571` → `71a962cb664f811d.11613`
- export signatures: +1 × `(i32 i32 i32 i32) -> ()`; +1 × `(i32) -> (f64)`
- export identifiers rotated by the obfuscator: 1/174 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `HovercraftYellow KartWhite KartRed KartPurple KartPink KartO`; `render-gpu (gl): AMD on Apple's OpenGL driver: terrain draws`; `the flipped image's scratch cannot be readthe texture cannot`
- removed embedded strings: `                                                            `; `  !!""##$$%%&&''(())**++,,--.#/#############################`; `render-gpu (gl): AMD on Apple's OpenGL driver: terrain draws`; `the flipped image's scratch cannot be readthe texture cannot`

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
| name-section module id | `71a962cb664f811d.11613` |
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
| 0 | `vCWV.IPGH` | memory | `[128..14648]` |
| 0 | `vCWV.d9vX` | func | `(i32) -> (f64)` |
| 1 | `vCWV.c32e` | func | `(i32) -> (i32)` |
| 2 | `vCWV.Efpp` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `vCWV.LHft` | func | `(i32) -> (i32)` |
| 4 | `vCWV.Ccuo` | func | `(i32) -> ()` |
| 5 | `vCWV.MEvP` | func | `(i32 i32) -> ()` |
| 6 | `vCWV.xGcf` | func | `(i32 i32) -> ()` |
| 7 | `vCWV.fr84` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `vCWV.OzHO` | func | `(i32 i32) -> (i32)` |
| 9 | `vCWV.hqu0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `vCWV.BVOv` | func | `(i32 i32) -> (i32)` |
| 11 | `vCWV.cRYb` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `vCWV.hvKG` | func | `(i32) -> (i32)` |
| 13 | `vCWV.kRP5` | func | `(i32 i32) -> (i32)` |
| 14 | `vCWV.yoqM` | func | `(i32 i32) -> (i32)` |
| 15 | `vCWV.p921` | func | `(i32 i32) -> ()` |
| 16 | `vCWV.Vqnh` | func | `(i32) -> (i32)` |
| 17 | `vCWV.sUM2` | func | `(i32) -> (i32)` |
| 18 | `vCWV.eluX` | func | `(i32) -> (i32)` |
| 19 | `vCWV.r1aM` | func | `(i32) -> ()` |
| 20 | `vCWV.u9En` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `vCWV.SNFt` | func | `(i32) -> ()` |
| 22 | `vCWV.CmBK` | func | `(i32 i32) -> ()` |
| 23 | `vCWV.DnzO` | func | `(i32 i32) -> ()` |
| 24 | `vCWV.Q4rt` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `vCWV.xw2p` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `vCWV.K2iv` | func | `(i32 i32) -> (i32)` |
| 27 | `vCWV.OeMx` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `vCWV.NSL6` | func | `(i32) -> (i32)` |
| 29 | `vCWV.yX7e` | func | `(i32 i32) -> ()` |
| 30 | `vCWV.rR1I` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `vCWV.nil2` | func | `(i32) -> (i32)` |
| 32 | `vCWV.tlMv` | func | `(i32) -> (i32)` |
| 33 | `vCWV.O3q5` | func | `(i32) -> (i32)` |
| 34 | `vCWV.GVqp` | func | `(i32 i32) -> (i32)` |
| 35 | `vCWV.SaW5` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `vCWV.T7tg` | func | `(i32) -> (i32)` |
| 37 | `vCWV.urj5` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `vCWV.B0ol` | func | `(i32) -> (i32)` |
| 39 | `vCWV.XBqF` | func | `(i32 i32) -> ()` |
| 40 | `vCWV.i9B3` | func | `(i32 i32) -> (i32)` |
| 41 | `vCWV.ieYO` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `vCWV.VHE4` | func | `(i32) -> (i32)` |
| 43 | `vCWV.YmG8` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `vCWV.qvKX` | func | `() -> (f64)` |
| 45 | `vCWV.LlVA` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `vCWV.TXDW` | func | `() -> (i32)` |
| 47 | `vCWV.LYLy` | func | `(i32) -> ()` |
| 48 | `vCWV.ask0` | func | `(i32) -> (i32)` |
| 49 | `vCWV.gomi` | func | `(i32 i32 i32) -> ()` |
| 50 | `vCWV.AxPA` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `vCWV.dTyw` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `vCWV.BlHE` | func | `(i32 i32) -> ()` |
| 53 | `vCWV.xRFK` | func | `(i32 i32) -> ()` |
| 54 | `vCWV.PLoc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `vCWV.mgEC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `vCWV.UYhO` | func | `(i32 f32 f32) -> ()` |
| 57 | `vCWV.JIoR` | func | `(i32 f32 f32) -> ()` |
| 58 | `vCWV.Zth7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `vCWV.UWsb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `vCWV.H0fo` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `vCWV.uUfe` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `vCWV.F7cC` | func | `(i32 i32 i32) -> ()` |
| 63 | `vCWV.vWo4` | func | `(i32 i32 i32) -> ()` |
| 64 | `vCWV.mToK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `vCWV.MMFN` | func | `(i32 i32 i32) -> ()` |
| 66 | `vCWV.oGIF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `vCWV.hfjy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `vCWV.vrAA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `vCWV.tuL9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `vCWV.eSm0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `vCWV.xerS` | func | `(i32) -> (i32)` |
| 72 | `vCWV.eYuS` | func | `(i32) -> ()` |
| 73 | `vCWV.cJFz` | func | `(i32) -> ()` |
| 74 | `vCWV.ULkU` | func | `(i32) -> ()` |
| 75 | `vCWV.hyif` | func | `(i32 i32) -> (i32)` |
| 76 | `vCWV.DpRv` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `vCWV.Qh7M` | func | `(i32 i32 i32) -> ()` |
| 78 | `vCWV.nja9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `vCWV.hdv1` | func | `() -> (f64)` |
| 80 | `vCWV.VlJA` | func | `() -> (f64)` |
| 81 | `vCWV.O6RY` | func | `(i32 i32) -> ()` |
| 82 | `vCWV.i8py` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `vCWV.SlBh` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `vCWV.Miak` | func | `(i32 i32 i32) -> ()` |
| 85 | `vCWV.Z7hV` | func | `(i32 i32 i32) -> ()` |
| 86 | `vCWV.ID0V` | func | `(i32 i32) -> ()` |
| 87 | `vCWV.hVtG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `vCWV.vHNH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `vCWV.aDDV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `vCWV.qJlZ` | func | `(i32 i32) -> ()` |
| 91 | `vCWV.SxWb` | func | `(i32 i32) -> ()` |
| 92 | `vCWV.BYwG` | func | `(i32) -> (i32)` |
| 93 | `vCWV.Df3y` | func | `(i32 i32 i32) -> ()` |
| 94 | `vCWV.lDTK` | func | `(i32 i32 i32) -> ()` |
| 95 | `vCWV.LOtK` | func | `(i32) -> (i32)` |
| 96 | `vCWV.KwmX` | func | `(i32) -> (i32)` |
| 97 | `vCWV.es7q` | func | `(i32 i32) -> ()` |
| 98 | `vCWV.v44s` | func | `(i32 i32) -> ()` |
| 99 | `vCWV.CRWg` | func | `(i32 i32) -> ()` |
| 100 | `vCWV.VMD5` | func | `(i32 i32) -> ()` |
| 101 | `vCWV.epTk` | func | `(i32 i32 i32) -> ()` |
| 102 | `vCWV.gn5K` | func | `(i32 i32 i32) -> ()` |
| 103 | `vCWV.pgxt` | func | `(i32 i32 f32) -> ()` |
| 104 | `vCWV.uAbe` | func | `(i32 i32 f32) -> ()` |
| 105 | `vCWV.xLuK` | func | `(i32 i32 i32) -> ()` |
| 106 | `vCWV.fXge` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `vCWV.njgX` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `vCWV.LeAl` | func | `(i32 i32) -> ()` |
| 109 | `vCWV.rOzL` | func | `(i32 i32) -> ()` |
| 110 | `vCWV.tmUW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `vCWV.xTtW` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `vCWV.qqN4` | func | `(i32 i32 i32) -> ()` |
| 113 | `vCWV.UpJZ` | func | `(i32 i32 i32) -> ()` |
| 114 | `vCWV.TRnh` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `vCWV.OKrH` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `vCWV.VG4b` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `vCWV.NFHm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `vCWV.Pi2y` | func | `(i32 i32) -> ()` |
| 119 | `vCWV.xQ9Y` | func | `(i32 i32) -> ()` |
| 120 | `vCWV.cJ0J` | func | `(i32 i32) -> (i32)` |
| 121 | `vCWV.UMtI` | func | `(i32 i32) -> (i32)` |
| 122 | `vCWV.OOiP` | func | `(i32) -> (i32)` |
| 123 | `vCWV.f32z` | func | `(i32) -> (i32)` |
| 124 | `vCWV.VGHM` | func | `(i32 i32) -> ()` |
| 125 | `vCWV.bfXO` | func | `(i32 i32) -> ()` |
| 126 | `vCWV.JK1a` | func | `(i32) -> (i32)` |
| 127 | `vCWV.zppG` | func | `(i32) -> (i32)` |
| 128 | `vCWV.L68u` | func | `(i32) -> (i32)` |
| 129 | `vCWV.Srb2` | func | `(i32 i32) -> ()` |
| 130 | `vCWV.AQAT` | func | `(i32 i32) -> ()` |
| 131 | `vCWV.Qaj3` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `vCWV.CkNc` | func | `(i32 i32 i32) -> ()` |
| 133 | `vCWV.qMYA` | func | `(i32 i32 i32) -> ()` |
| 134 | `vCWV.uuvU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `vCWV.uBtb` | func | `(i32 i32) -> ()` |
| 136 | `vCWV.eicG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `vCWV.xvFR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `vCWV.Ghox` | func | `(i32) -> ()` |
| 139 | `vCWV.g2LI` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `vCWV.BdUz` | func | `(i32 i32 i32) -> ()` |
| 141 | `vCWV.wf11` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `vCWV.dlrx` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `vCWV.SnpS` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `vCWV.qPCj` | func | `(i32 i32) -> ()` |
| 145 | `vCWV.XQ0s` | func | `(i32) -> (i32)` |
| 146 | `vCWV.qCFv` | func | `(i32 i32) -> ()` |
| 147 | `vCWV.H7oF` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `vCWV.Zt69` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `vCWV.VaSk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `vCWV.EW7s` | func | `(i32 i32) -> ()` |
| 151 | `vCWV.Hj1q` | func | `(i32 i32) -> ()` |
| 152 | `vCWV.E8Se` | func | `(i32 i32) -> ()` |
| 153 | `vCWV.lpEa` | func | `(i32 i32) -> ()` |
| 154 | `vCWV.VMIh` | func | `(i32) -> (i32)` |
| 155 | `vCWV.a2iH` | func | `(i32) -> (i32)` |
| 156 | `vCWV.pBHe` | func | `(i32) -> (i32)` |
| 157 | `vCWV.FwCV` | func | `(i32) -> (i32)` |
| 158 | `vCWV.K1gu` | func | `(i32) -> (i32)` |
| 159 | `vCWV.Vl9x` | func | `(i32) -> (i32)` |
| 160 | `vCWV.yZOh` | func | `() -> (i32)` |
| 161 | `vCWV.LgxT` | func | `() -> (i32)` |
| 162 | `vCWV.STdl` | func | `() -> (i32)` |
| 163 | `vCWV.i8tt` | func | `() -> (i32)` |
| 164 | `vCWV.jEzr` | func | `(i32 i32) -> (i32)` |
| 165 | `vCWV.gBCY` | func | `(i32) -> ()` |
| 166 | `vCWV.F2Jc` | func | `(i32 i32) -> (i32)` |
| 167 | `vCWV.QhuJ` | func | `(i32) -> (i32)` |
| 168 | `vCWV.HsWh` | func | `(i32) -> (i32)` |
| 169 | `vCWV.AAdX` | func | `(i32 i32) -> ()` |
| 170 | `vCWV.C66x` | func | `(i32) -> (i32)` |
| 171 | `vCWV.ZHO5` | func | `(i32 i32) -> ()` |
| 172 | `vCWV.Qpcy` | func | `(i32) -> (i32)` |
| 173 | `vCWV.HQKE` | func | `(i32) -> (i32)` |
| 174 | `vCWV.eMvQ` | func | `(i32) -> ()` |
| 175 | `vCWV.NyVg` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `vCWV.r2ib` | func | `(i32) -> (i32)` |
| 177 | `vCWV.ZR4J` | func | `(i32) -> (i32)` |
| 178 | `vCWV.FfU9` | func | `(i32 i32) -> (i32)` |
| 179 | `vCWV.ldZW` | func | `(i32) -> ()` |
| 180 | `vCWV.U789` | func | `(i32) -> (i32)` |
| 181 | `vCWV.RLDB` | func | `(i32 i32) -> (i32)` |
| 182 | `vCWV.Jzf2` | func | `() -> (i32)` |
| 183 | `vCWV.zfgi` | func | `(i32 i32) -> (i32)` |
| 184 | `vCWV.JShF` | func | `(i32 i32) -> ()` |
| 185 | `vCWV.a842` | func | `(i32 i32) -> ()` |
| 186 | `vCWV.XGHa` | func | `(i32 i32) -> ()` |
| 187 | `vCWV.raqf` | func | `(i32 i32) -> ()` |
| 188 | `vCWV.Poxj` | func | `(i32 i32 i32) -> ()` |
| 189 | `vCWV.tVMp` | func | `(i32 i32 i32) -> ()` |
| 190 | `vCWV.qvwY` | func | `(i32 i32) -> ()` |
| 191 | `vCWV.ACFB` | func | `(i32 i32) -> ()` |
| 192 | `vCWV.QiRw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `vCWV.fdfD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `vCWV.Q5gU` | func | `(i32 i32) -> ()` |
| 195 | `vCWV.MK1w` | func | `(i32 i32) -> ()` |
| 196 | `vCWV.v9Pu` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `vCWV.Mz5F` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `vCWV.xTjZ` | func | `(i32 f32) -> ()` |
| 199 | `vCWV.SXvV` | func | `(i32 f32) -> ()` |
| 200 | `vCWV.euJA` | func | `(i32 i32) -> ()` |
| 201 | `vCWV.nyx8` | func | `(i32 i32) -> ()` |
| 202 | `vCWV.dPjL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `vCWV.fQq7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `vCWV.boIv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `vCWV.JoxP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `vCWV.PggH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `vCWV.l2V2` | func | `(i32) -> (i32)` |
| 208 | `vCWV.L1Nz` | func | `(i32) -> (i32)` |
| 209 | `vCWV.M4DT` | func | `(i32 i32 i32) -> ()` |
| 210 | `vCWV.sqYq` | func | `(i32 i32 i32) -> ()` |
| 211 | `vCWV.OuVk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `vCWV.Jcpn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `vCWV.m5Ye` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `vCWV.XiLI` | func | `(i32) -> (i32)` |
| 215 | `vCWV.ksEW` | func | `(i32) -> (i32)` |
| 216 | `vCWV.oC8Z` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `vCWV.Kk15` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `vCWV.QWlF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `vCWV.TVKK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `vCWV.VSPh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `vCWV.N1Ak` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `vCWV.ckiA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `vCWV.DcR1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `vCWV.gMNH` | func | `(i32 i32 i32) -> ()` |
| 225 | `vCWV.wGCr` | func | `(i32 i32 i32) -> ()` |
| 226 | `vCWV.QkMz` | func | `(i32 i32) -> ()` |
| 227 | `vCWV.XfUl` | func | `(i32 i32) -> ()` |
| 228 | `vCWV.M1YD` | func | `(i32 i32) -> ()` |
| 229 | `vCWV.u2Gb` | func | `(i32 i32) -> ()` |
| 230 | `vCWV.grTJ` | func | `(i32 i32) -> ()` |
| 231 | `vCWV.NGCj` | func | `(i32 i32) -> ()` |
| 232 | `vCWV.C8dd` | func | `(i32 f32 f32) -> ()` |
| 233 | `vCWV.xpVQ` | func | `(i32 f32 f32) -> ()` |
| 234 | `vCWV.Nk2r` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `vCWV.X239` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `vCWV.skEc` | func | `(i32 i32 i32) -> ()` |
| 237 | `vCWV.Cwsz` | func | `(i32 i32) -> ()` |
| 238 | `vCWV.WqQO` | func | `(i32 i32) -> ()` |
| 239 | `vCWV.e2VL` | func | `(i32 i32 i32) -> ()` |
| 240 | `vCWV.ZRPP` | func | `(i32 i32 i32) -> ()` |
| 241 | `vCWV.Irdt` | func | `(i32 i32 i32) -> ()` |
| 242 | `vCWV.l1FJ` | func | `(i32 i32 i32) -> ()` |
| 243 | `vCWV.XgkI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `vCWV.jGsJ` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `vCWV.ukCj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `vCWV.rKIi` | func | `(i32 i32 i32) -> ()` |
| 247 | `vCWV.XqIy` | func | `(i32 i32 i32) -> ()` |
| 248 | `vCWV.ga4y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `vCWV.Q8D2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `vCWV.QtR0` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `vCWV.g17Q` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `vCWV.uEil` | func | `(i32) -> (i32)` |
| 253 | `vCWV.LMGQ` | func | `(i32) -> (i32)` |
| 254 | `vCWV.okyd` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `vCWV.V0te` | func | `(i32 i32) -> ()` |
| 256 | `vCWV.YoYw` | func | `(i32 i32) -> ()` |
| 257 | `vCWV.WVSL` | func | `(i32 i32) -> (i32)` |
| 258 | `vCWV.N5BW` | func | `(i32 i32) -> (i32)` |
| 259 | `vCWV.eaXj` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `vCWV.muYn` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `vCWV.XJyR` | func | `(i32 i32) -> ()` |
| 262 | `vCWV.SLk8` | func | `(i32 i32) -> ()` |
| 263 | `vCWV.mMZO` | func | `(i32) -> (i32)` |
| 264 | `vCWV.FLI0` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `vCWV.whGR` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `vCWV.lgJS` | func | `(i32) -> ()` |
| 267 | `vCWV.TrYn` | func | `(i32 i32) -> ()` |
| 268 | `vCWV.nETM` | func | `(i32 i32) -> ()` |
| 269 | `vCWV.HeKa` | func | `(i32 i32) -> ()` |
| 270 | `vCWV.Du1e` | func | `(i32 i32) -> ()` |
| 271 | `vCWV.bL6u` | func | `(i32 i32) -> ()` |
| 272 | `vCWV.E7oN` | func | `(i32 i32) -> ()` |
| 273 | `vCWV.kHmB` | func | `(i32 i32) -> ()` |
| 274 | `vCWV.B3at` | func | `(i32 i32) -> ()` |
| 275 | `vCWV.Zj5J` | func | `(i32) -> (i32)` |
| 276 | `vCWV.Kn7U` | func | `(i32) -> (i32)` |
| 277 | `vCWV.HqhD` | func | `(i32) -> (i32)` |
| 278 | `vCWV.Dy9Z` | func | `(i32) -> (i32)` |
| 279 | `vCWV.T8Sy` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `vCWV.vrnd` | func | `(i32) -> ()` |
| 281 | `vCWV.k3TQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `vCWV.tZL8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `vCWV.yGJu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `vCWV.ENHy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `vCWV.os5d` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `vCWV.v3gN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `vCWV.BvHP` | func | `(i32) -> (i32)` |
| 288 | `vCWV.gRiI` | func | `(i32) -> (i32)` |
| 289 | `vCWV.ssXu` | func | `(i32 i32) -> ()` |
| 290 | `vCWV.VyZD` | func | `(i32) -> ()` |
| 291 | `vCWV.qAFQ` | func | `(i32 i32) -> ()` |
| 292 | `vCWV.uZwy` | func | `(i32) -> (i32)` |
| 293 | `vCWV.a3Du` | func | `(i32 i32) -> (i32)` |
| 294 | `vCWV.IMOa` | func | `(i32 i32) -> (i32)` |
| 295 | `vCWV.gUb0` | func | `(i32 i32) -> (i32)` |
| 296 | `vCWV.u4zG` | func | `(f64) -> (i32)` |
| 297 | `vCWV.Dlr6` | func | `(i32 i32) -> (i32)` |
| 298 | `vCWV.iCbC` | func | `(i32 i32) -> (i32)` |
| 299 | `vCWV.iR5c` | func | `(i32 i32) -> (i32)` |
| 300 | `vCWV.nt2Q` | func | `(i32 i32) -> (i32)` |
| 301 | `vCWV.DIZp` | func | `(i32 i32) -> (i32)` |
| 302 | `vCWV.crhr` | func | `(i32 i32) -> (i32)` |
| 303 | `vCWV.gabb` | func | `(i32 i32) -> (i32)` |

## Exports

174 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `fV0U` | func | 3290 | `(i32) -> (i32 i32)` |
| `w8Rv` | func | 3292 | `(i32) -> (i32 i32)` |
| `iVvL` | func | 1425 | `(i32 i32) -> (i32)` |
| `Pl3A` | func | 745 | `(f64) -> (f64)` |
| `LNwn` | func | 2350 | `(i32 i32) -> (i32)` |
| `rbMr` | func | 1907 | `(i32 i32) -> (i32)` |
| `cgV6` | func | 3366 | `() -> (i32)` |
| `Xwes` | func | 3237 | `(i32 i32) -> (i32)` |
| `eb3r` | func | 2557 | `(i32 i32) -> (i32)` |
| `xpY3` | func | 1654 | `(i32 i32 i32) -> (i32)` |
| `Shq5` | func | 3054 | `(i32) -> (i32)` |
| `LVN4` | func | 3401 | `(i32) -> ()` |
| `SE1F` | func | 2685 | `(i32 i32) -> ()` |
| `NBKB` | func | 3217 | `() -> ()` |
| `OL6H` | func | 1399 | `(i32 i32) -> (i32)` |
| `xpOw` | func | 3281 | `(i32 i32) -> (i32 i32)` |
| `zZ07` | func | 2530 | `(i32 i32 i32 i32) -> ()` |
| `nghu` | func | 3291 | `(i32) -> (i32 i32)` |
| `XAOz` | func | 3270 | `(i32 i32 i32) -> (i32 i32)` |
| `Fh0F` | global | 2 | `` |
| `g9ZL` | func | 2604 | `(i32 i32 i32 i32) -> (i32)` |
| `n5Fg` | func | 3293 | `(i32) -> (i32 i32)` |
| `OgsN` | func | 923 | `(i32 i32) -> (i32)` |
| `TqJx` | func | 2497 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `wdju` | func | 1613 | `(i32 i32) -> (i32)` |
| `L56g` | func | 2469 | `(i32 f64) -> (i32)` |
| `xG01` | func | 2724 | `(i32 i32) -> ()` |
| `eG37` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `fdVa` | func | 2554 | `(i32 i32) -> (i32)` |
| `IR9S` | func | 2705 | `(i32) -> (i32)` |
| `L8Tl` | func | 3030 | `(i32) -> (i32)` |
| `rUY4` | func | 2592 | `(i32 i32) -> (i32)` |
| `rRYr` | func | 950 | `(i32 i32) -> (i32)` |
| `OXxT` | func | 3410 | `(i32) -> ()` |
| `e8QF` | func | 949 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ABnO` | func | 810 | `(i32 i32 i32) -> (i32)` |
| `wG6I` | func | 2686 | `(i32) -> (i32)` |
| `vNnW` | func | 2028 | `(i32 i32) -> ()` |
| `TZHl` | func | 3276 | `(i32 i32) -> (i32 i32)` |
| `eMVB` | func | 2634 | `(i32) -> (i32)` |
| `JSVe` | global | 1 | `` |
| `OnBu` | func | 1518 | `(i32 i32) -> (i32)` |
| `IM2k` | func | 3023 | `(i32) -> (i32)` |
| `hNsn` | func | 2040 | `(i32 i32) -> (i32)` |
| `qiCe` | func | 1562 | `(i32) -> (i32)` |
| `y4N8` | func | 2701 | `(i32) -> (i32)` |
| `R74P` | func | 746 | `(i32) -> (i32)` |
| `UFOk` | func | 1303 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `EstV` | func | 1843 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `DXzT` | func | 3065 | `(i32) -> ()` |
| `LXtq` | func | 1780 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wyC7` | func | 2379 | `(i32 i32) -> (i32)` |
| `rjfr` | func | 1193 | `(i32 i32) -> ()` |
| `xcIp` | func | 3455 | `(i32) -> ()` |
| `V4gJ` | func | 1641 | `(i32 i32) -> (i32)` |
| `qHyR` | func | 1754 | `(i32) -> ()` |
| `vRxd` | func | 1554 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `c1VU` | func | 1644 | `(i32 f64) -> (f64)` |
| `YKkH` | func | 2915 | `(i32 i32 i32) -> (i32)` |
| `Jhwh` | func | 3480 | `() -> (i32)` |
| `B4sa` | func | 2313 | `(i32) -> (i32)` |
| `eIwT` | func | 3305 | `() -> (i32 i32)` |
| `Wpka` | func | 3402 | `() -> ()` |
| `b7Cw` | func | 1886 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OFHo` | func | 3269 | `(i32 i32 i32) -> (i32 i32)` |
| `QqBi` | func | 2702 | `(i32) -> (i32)` |
| `oGET` | func | 2734 | `(i32) -> (i32)` |
| `xBUS` | func | 1643 | `(i32 i32 i32 i32) -> ()` |
| `r73c` | func | 1359 | `(i32 i32 i32) -> (i32)` |
| `fMUy` | func | 2793 | `(i32) -> ()` |
| `lurw` | func | 3454 | `(i32) -> (i32)` |
| `etDW` | func | 3331 | `(i32 i32 i32 i32) -> ()` |
| `Rs0o` | func | 2832 | `(i32 i32) -> ()` |
| `trjv` | func | 2404 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jx8O` | func | 966 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `e43T` | func | 1996 | `(i32 i32 i32 i32) -> (i32)` |
| `MNgR` | func | 2744 | `(i32) -> (i32)` |
| `jAsv` | func | 3089 | `(i32) -> (i32)` |
| `ffCJ` | func | 1513 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `RgCV` | func | 2735 | `(i32 i32) -> (i32)` |
| `vAJr` | func | 1769 | `(i32 i32 i32 i32) -> (i32)` |
| `dIUV` | func | 1963 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ne2G` | func | 2193 | `(i32 f64) -> (i32)` |
| `wSBL` | func | 2812 | `(i32) -> ()` |
| `zU1M` | func | 1585 | `(i32 i32 i32 i32) -> ()` |
| `enkH` | func | 2708 | `(i32) -> (i32)` |
| `R0gM` | func | 1489 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `gPvu` | func | 1972 | `() -> (i32)` |
| `YBxO` | func | 2794 | `() -> (i32)` |
| `CdbK` | func | 1422 | `(i32) -> ()` |
| `Xb3i` | func | 2126 | `(i32) -> (i32)` |
| `CMhp` | func | 3340 | `(i32 i32) -> ()` |
| `TrpK` | func | 3394 | `(i32 i32 i32) -> ()` |
| `fpWM` | func | 1440 | `(i32 i32 i32) -> (i32)` |
| `gp1K` | func | 3282 | `(i32 i32) -> (i32 i32)` |
| `CBa6` | func | 2833 | `() -> (i32)` |
| `MsFb` | func | 3043 | `(i32) -> (i32)` |
| `uniR` | func | 2233 | `(i32 i32) -> ()` |
| `J7Jq` | func | 3306 | `() -> (i32 i32)` |
| `uJwg` | func | 1192 | `(i32 i32) -> (i32)` |
| `quIZ` | func | 1979 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `nDKA` | func | 2704 | `(i32) -> (i32)` |
| `yoVU` | func | 2048 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Gar0` | func | 2468 | `(i32 i32) -> ()` |
| `B4Ag` | func | 2707 | `(i32) -> (i32)` |
| `AF6Z` | func | 2706 | `(i32) -> (i32)` |
| `Fiow` | func | 720 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EivA` | func | 786 | `(i32 i32 i32 i32) -> (i32)` |
| `m004` | func | 2107 | `(i32) -> (i32)` |
| `U0A6` | func | 3307 | `() -> (i32 i32)` |
| `rSI0` | func | 992 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `O2tU` | func | 2722 | `(i32) -> (i32)` |
| `s0XB` | func | 1710 | `(i32 i32) -> (i32)` |
| `QGVq` | func | 1496 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Df0G` | func | 1892 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ID7e` | func | 2210 | `(i32 f64 f64 f64) -> (i32)` |
| `MZno` | func | 2716 | `(i32 i32) -> ()` |
| `gTpz` | func | 1722 | `(i32 i32) -> ()` |
| `Dnuu` | func | 1627 | `(i32 i32) -> (i32)` |
| `FFgS` | func | 1304 | `(i32 i32 i32 i32) -> (i32)` |
| `XZ7K` | func | 457 | `(i32 f64 i32) -> (i32)` |
| `Dh49` | func | 1698 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `AmLr` | func | 3339 | `(i32 i32 i32) -> ()` |
| `Bmz8` | func | 2779 | `(i32 i32) -> ()` |
| `lav2` | func | 2056 | `(i32) -> ()` |
| `kE0L` | func | 1339 | `(i32 i32 i32) -> ()` |
| `YIdc` | func | 3479 | `() -> (i32)` |
| `HzRC` | func | 2610 | `(i32) -> (f64)` |
| `FSA0` | func | 611 | `(i32 i32 i32) -> (i32)` |
| `YzOf` | func | 3294 | `(i32) -> (i32 i32)` |
| `pIUQ` | func | 1385 | `(i32) -> (i32)` |
| `iSp2` | func | 2718 | `(i32 i32 i32) -> (i32)` |
| `dCKo` | func | 1640 | `(i32 i32) -> (i32)` |
| `eR1R` | func | 2258 | `(i32 i32) -> (i32)` |
| `E9LG` | func | 1601 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `r7ve` | func | 2555 | `(i32 i32) -> (i32)` |
| `ro6o` | func | 2709 | `(i32) -> (i32)` |
| `QFA0` | func | 2723 | `(i32) -> (i32)` |
| `KUDp` | func | 3449 | `() -> (f64)` |
| `zWLT` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `mwzN` | func | 2339 | `(i32 f64) -> (i32)` |
| `v4IL` | func | 666 | `(i32 i32) -> (i32)` |
| `Otf3` | func | 2700 | `(i32) -> (f64)` |
| `SGBG` | func | 2654 | `(i32) -> (i32)` |
| `p6rY` | func | 709 | `(i32 i32) -> (i32)` |
| `rhkC` | func | 2169 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `uaaS` | func | 2743 | `(i32) -> (i32)` |
| `bspE` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `XLaY` | func | 1377 | `(i32) -> (i32)` |
| `hyBY` | func | 2745 | `(i32) -> (i32)` |
| `sW5x` | func | 2021 | `(i32 i32 f64 f64 f64) -> ()` |
| `fIQH` | func | 2736 | `(i32 i32) -> (i32)` |
| `IkUE` | func | 2721 | `(i32 i32) -> ()` |
| `De4K` | func | 2549 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `T9ma` | func | 2717 | `(i32) -> ()` |
| `ZEOl` | func | 1558 | `() -> (i32)` |
| `JMjG` | func | 2501 | `(i32 i32) -> ()` |
| `iaLg` | func | 2556 | `(i32 i32) -> (i32)` |
| `Nnpu` | func | 1607 | `(i32 i32 i32 i32) -> (i32)` |
| `EIMo` | func | 757 | `(i32 i32) -> (i32)` |
| `rQkR` | func | 2703 | `(i32) -> (i32)` |
| `PW66` | func | 2725 | `(i32) -> (i32)` |
| `keA3` | func | 2746 | `(i32 i32) -> ()` |
| `Kcp6` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `dRf1` | func | 3250 | `(i32 i32) -> ()` |
| `RD36` | func | 1726 | `(i32 f64 f64 f64) -> (i32)` |
| `fPeD` | func | 906 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Q350` | func | 1677 | `(i32 i32 i32 i32) -> (i32)` |
| `F11f` | func | 1490 | `(i32 f64 f64) -> (i32)` |
| `MM8a` | func | 3293 | `(i32) -> (i32 i32)` |
| `qUcO` | func | 2127 | `(i32 i32 i32 i32) -> ()` |
| `tqdQ` | func | 2720 | `(i32 i32) -> ()` |
| `x1wD` | func | 3243 | `(i32 i32 i32 i32) -> (i32)` |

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
