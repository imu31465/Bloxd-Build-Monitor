# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `wzxp2c.0107583b` · analyzed 2026-12-15T01:45:08+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.d9152a486695b4806daf.wasm
> 5,250,949 bytes (5.0 MB) · sha256 `4615864545992fbf…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,221,617 → 5,250,949 bytes (+29,332)
- defined functions 3,091 → 3,101
- code bytes 4,306,511 → 4,325,056
- data bytes 864,239 → 874,754
- name-section module id `6ace758669c18b39.11195` → `ccf9ac3fce697629.11229`
- export signatures: +1 × `(i32) -> (f64)`
- export identifiers rotated by the obfuscator: 1/173 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `render-gpu (gl): AMD under ANGLE's Metal: a program failing `
- removed embedded strings: `                                                            `; `  !!""##$$%%&&''(())**++,,--.#/#############################`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,101 / 286 |
| Exports / imports | 173 / 287 |
| Code bytes (function bodies) | 4,325,056 (4.1 MB) |
| Total local variables | 33,072 |
| Instructions (scanable bodies) | 2,027,955 |
| Data segments / bytes | 4,227 / 874,754 |
| Element segments / entries | 1 / 779 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `ccf9ac3fce697629.11229` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,600 | 186 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,161 | 3101 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,385 | 173 |
| 9 | element | 1,565 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,330,764 | 3101 |
| 11 | data | 908,920 | 4227 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `tdsA.fmMQ` | memory | `[128..14648]` |
| 0 | `tdsA.EDss` | func | `(i32) -> (f64)` |
| 1 | `tdsA.bsn3` | func | `(i32) -> (i32)` |
| 2 | `tdsA.zTkE` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `tdsA.r3aH` | func | `(i32) -> (i32)` |
| 4 | `tdsA.trcS` | func | `(i32) -> ()` |
| 5 | `tdsA.Y25b` | func | `(i32 i32) -> ()` |
| 6 | `tdsA.JjSR` | func | `(i32 i32) -> ()` |
| 7 | `tdsA.IcAZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `tdsA.mLg4` | func | `(i32 i32) -> (i32)` |
| 9 | `tdsA.z28a` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `tdsA.SFMw` | func | `(i32 i32) -> (i32)` |
| 11 | `tdsA.aCS5` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `tdsA.Bzjy` | func | `(i32) -> (i32)` |
| 13 | `tdsA.HWjS` | func | `(i32 i32) -> (i32)` |
| 14 | `tdsA.vaLm` | func | `(i32 i32) -> (i32)` |
| 15 | `tdsA.ZqhA` | func | `(i32 i32) -> ()` |
| 16 | `tdsA.GsyV` | func | `(i32) -> (i32)` |
| 17 | `tdsA.rSlE` | func | `(i32) -> (i32)` |
| 18 | `tdsA.AtLV` | func | `(i32) -> (i32)` |
| 19 | `tdsA.DxJ4` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `tdsA.M6q2` | func | `(i32) -> ()` |
| 21 | `tdsA.mN5I` | func | `(i32 i32) -> ()` |
| 22 | `tdsA.IdTX` | func | `(i32 i32) -> ()` |
| 23 | `tdsA.jMwA` | func | `(i32 i32) -> (i32)` |
| 24 | `tdsA.wkie` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `tdsA.bnQu` | func | `(i32) -> (i32)` |
| 26 | `tdsA.krr1` | func | `() -> (f64)` |
| 27 | `tdsA.Wgrw` | func | `(i32 i32) -> ()` |
| 28 | `tdsA.cewe` | func | `(i32) -> (i32)` |
| 29 | `tdsA.pSqQ` | func | `(i32) -> (i32)` |
| 30 | `tdsA.r0uh` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `tdsA.t0z6` | func | `(i32) -> (i32)` |
| 32 | `tdsA.xIjc` | func | `(i32) -> (i32)` |
| 33 | `tdsA.QrSw` | func | `(i32) -> (i32)` |
| 34 | `tdsA.PaWo` | func | `(i32 i32) -> (i32)` |
| 35 | `tdsA.b43D` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `tdsA.N46K` | func | `(i32) -> (i32)` |
| 37 | `tdsA.C8Lt` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `tdsA.A40M` | func | `(i32) -> (i32)` |
| 39 | `tdsA.Oker` | func | `(i32 i32) -> ()` |
| 40 | `tdsA.tcKO` | func | `(i32 i32) -> (i32)` |
| 41 | `tdsA.tIUu` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `tdsA.Il2y` | func | `(i32) -> (i32)` |
| 43 | `tdsA.WYC8` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `tdsA.dqXF` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `tdsA.kGSv` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `tdsA.tk9g` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `tdsA.r7uh` | func | `() -> (i32)` |
| 48 | `tdsA.FmF3` | func | `(i32) -> ()` |
| 49 | `tdsA.Bn9x` | func | `(i32 i32 i32) -> ()` |
| 50 | `tdsA.nH1v` | func | `(i32 i32) -> ()` |
| 51 | `tdsA.rpsw` | func | `(i32 i32) -> ()` |
| 52 | `tdsA.Rc7d` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `tdsA.ZrYX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `tdsA.mlhc` | func | `(i32 f32 f32) -> ()` |
| 55 | `tdsA.ZuZi` | func | `(i32 f32 f32) -> ()` |
| 56 | `tdsA.Hrps` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `tdsA.pGXO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `tdsA.KXt3` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `tdsA.u9aq` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `tdsA.JiJd` | func | `(i32 i32 i32) -> ()` |
| 61 | `tdsA.dm8f` | func | `(i32 i32 i32) -> ()` |
| 62 | `tdsA.O2or` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `tdsA.DrAL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `tdsA.r6QD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `tdsA.Y4Vs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `tdsA.TrFb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `tdsA.zb1t` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `tdsA.bT3u` | func | `(i32) -> (i32)` |
| 69 | `tdsA.ZTVv` | func | `(i32) -> ()` |
| 70 | `tdsA.O4Ow` | func | `(i32) -> (i32)` |
| 71 | `tdsA.TIcr` | func | `(i32 i32) -> (i32)` |
| 72 | `tdsA.GoMG` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `tdsA.Tonx` | func | `(i32 i32 i32) -> ()` |
| 74 | `tdsA.COHG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `tdsA.eUE2` | func | `() -> (f64)` |
| 76 | `tdsA.FBCS` | func | `() -> (f64)` |
| 77 | `tdsA.UdwS` | func | `(i32 i32) -> ()` |
| 78 | `tdsA.B8jI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `tdsA.enDI` | func | `(i32 i32 i32) -> ()` |
| 80 | `tdsA.UCM6` | func | `(i32 i32 i32) -> ()` |
| 81 | `tdsA.L4eW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `tdsA.sst5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `tdsA.k0qj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `tdsA.YGwp` | func | `(i32 i32) -> ()` |
| 85 | `tdsA.T9KC` | func | `(i32 i32) -> ()` |
| 86 | `tdsA.S6uo` | func | `(i32 i32 i32) -> ()` |
| 87 | `tdsA.KxDJ` | func | `(i32 i32 i32) -> ()` |
| 88 | `tdsA.uN9j` | func | `(i32) -> (i32)` |
| 89 | `tdsA.HiEO` | func | `(i32 i32) -> ()` |
| 90 | `tdsA.pXfi` | func | `(i32 i32) -> ()` |
| 91 | `tdsA.eHMH` | func | `(i32 i32 i32) -> ()` |
| 92 | `tdsA.zC1b` | func | `(i32 i32 i32) -> ()` |
| 93 | `tdsA.J9ym` | func | `(i32) -> (i32)` |
| 94 | `tdsA.LYdi` | func | `(i32) -> (i32)` |
| 95 | `tdsA.SQbl` | func | `(i32 i32) -> (i32)` |
| 96 | `tdsA.kQHx` | func | `(i32 i32) -> (i32)` |
| 97 | `tdsA.jbPE` | func | `(i32 i32) -> ()` |
| 98 | `tdsA.lgmb` | func | `(i32 i32) -> ()` |
| 99 | `tdsA.CaXc` | func | `(i32 i32 i32) -> ()` |
| 100 | `tdsA.dkoQ` | func | `(i32 i32 i32) -> ()` |
| 101 | `tdsA.UkGr` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `tdsA.flPs` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `tdsA.XQ2O` | func | `(i32 i32 f32) -> ()` |
| 104 | `tdsA.KvGf` | func | `(i32 i32 f32) -> ()` |
| 105 | `tdsA.qNTx` | func | `(i32 i32 i32) -> ()` |
| 106 | `tdsA.zI99` | func | `(i32 i32 i32) -> ()` |
| 107 | `tdsA.Kt8h` | func | `(i32 i32 i32) -> ()` |
| 108 | `tdsA.d0Oz` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `tdsA.xHFQ` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `tdsA.NvFv` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `tdsA.XfdJ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `tdsA.zhu4` | func | `(i32 i32) -> ()` |
| 113 | `tdsA.QN62` | func | `(i32 i32) -> ()` |
| 114 | `tdsA.pIR9` | func | `(i32 i32) -> ()` |
| 115 | `tdsA.Abuk` | func | `(i32 i32) -> ()` |
| 116 | `tdsA.NNcs` | func | `(i32) -> (i32)` |
| 117 | `tdsA.fY54` | func | `(i32) -> (i32)` |
| 118 | `tdsA.YLsM` | func | `(i32) -> (i32)` |
| 119 | `tdsA.aOZ4` | func | `(i32) -> (i32)` |
| 120 | `tdsA.Rn0l` | func | `(i32 i32) -> ()` |
| 121 | `tdsA.XbW8` | func | `(i32 i32) -> ()` |
| 122 | `tdsA.RhON` | func | `(i32 i32) -> ()` |
| 123 | `tdsA.ij6J` | func | `(i32 i32) -> ()` |
| 124 | `tdsA.FN1f` | func | `(i32 i32) -> (i32)` |
| 125 | `tdsA.XiJp` | func | `(i32 i32) -> (i32)` |
| 126 | `tdsA.aooK` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `tdsA.ZEF6` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `tdsA.XoVi` | func | `(i32) -> (i32)` |
| 129 | `tdsA.rdrg` | func | `(i32) -> (i32)` |
| 130 | `tdsA.jKGj` | func | `(i32 i32) -> ()` |
| 131 | `tdsA.gccd` | func | `(i32 i32) -> ()` |
| 132 | `tdsA.xEB6` | func | `(i32) -> (i32)` |
| 133 | `tdsA.eyDr` | func | `(i32) -> (i32)` |
| 134 | `tdsA.Qd2V` | func | `(i32) -> (i32)` |
| 135 | `tdsA.EXqj` | func | `(i32 i32) -> ()` |
| 136 | `tdsA.N9tJ` | func | `(i32 i32) -> ()` |
| 137 | `tdsA.RWKt` | func | `(i32 i32 i32) -> ()` |
| 138 | `tdsA.ba3H` | func | `(i32 i32 i32) -> ()` |
| 139 | `tdsA.UqnI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `tdsA.uzTe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `tdsA.sj9I` | func | `(i32 i32) -> ()` |
| 142 | `tdsA.qE9q` | func | `(i32 i32 i32) -> ()` |
| 143 | `tdsA.elPy` | func | `(i32 i32 i32) -> ()` |
| 144 | `tdsA.lBq8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `tdsA.L7Ut` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `tdsA.EIbB` | func | `(i32 i32 i32) -> ()` |
| 147 | `tdsA.aUau` | func | `(i32 i32 i32) -> ()` |
| 148 | `tdsA.ADuR` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `tdsA.bDbG` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `tdsA.eMUx` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `tdsA.PSLR` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `tdsA.YFLf` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `tdsA.h6c8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `tdsA.WZMD` | func | `(i32) -> (i32)` |
| 155 | `tdsA.Bu1M` | func | `(i32) -> (i32)` |
| 156 | `tdsA.EvUi` | func | `(i32) -> (i32)` |
| 157 | `tdsA.SNzf` | func | `(i32) -> (i32)` |
| 158 | `tdsA.eESQ` | func | `() -> (i32)` |
| 159 | `tdsA.E7Oy` | func | `() -> (i32)` |
| 160 | `tdsA.F2hg` | func | `() -> (i32)` |
| 161 | `tdsA.TgVo` | func | `() -> (i32)` |
| 162 | `tdsA.nJR3` | func | `(i32 i32) -> (i32)` |
| 163 | `tdsA.Nx5c` | func | `(i32) -> ()` |
| 164 | `tdsA.fBi1` | func | `(i32 i32) -> (i32)` |
| 165 | `tdsA.HYUm` | func | `(i32) -> (i32)` |
| 166 | `tdsA.oFl9` | func | `(i32) -> (i32)` |
| 167 | `tdsA.BBCJ` | func | `(i32 i32) -> ()` |
| 168 | `tdsA.T3OJ` | func | `(i32) -> (i32)` |
| 169 | `tdsA.JrCz` | func | `(i32 i32) -> ()` |
| 170 | `tdsA.vzol` | func | `(i32) -> (i32)` |
| 171 | `tdsA.o08x` | func | `(i32) -> (i32)` |
| 172 | `tdsA.TzvN` | func | `(i32) -> ()` |
| 173 | `tdsA.QElP` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `tdsA.rz8k` | func | `(i32) -> (i32)` |
| 175 | `tdsA.pmzE` | func | `(i32) -> (i32)` |
| 176 | `tdsA.eLY9` | func | `(i32 i32) -> (i32)` |
| 177 | `tdsA.kFhU` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `tdsA.T5V6` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `tdsA.mpNl` | func | `(i32) -> (i32)` |
| 180 | `tdsA.L4G1` | func | `(i32) -> (i32)` |
| 181 | `tdsA.xXg9` | func | `(i32) -> (i32)` |
| 182 | `tdsA.R666` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `tdsA.tnhs` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `tdsA.OJzZ` | func | `(i32 i32) -> ()` |
| 185 | `tdsA.KGPk` | func | `(i32 i32 i32) -> ()` |
| 186 | `tdsA.k08U` | func | `(i32 i32) -> ()` |
| 187 | `tdsA.TgPX` | func | `(i32 i32 i32) -> ()` |
| 188 | `tdsA.ouAS` | func | `(i32) -> ()` |
| 189 | `tdsA.xqvf` | func | `(i32 i32) -> ()` |
| 190 | `tdsA.hEFO` | func | `(i32 i32) -> ()` |
| 191 | `tdsA.VKEK` | func | `(i32 i32) -> ()` |
| 192 | `tdsA.wa4H` | func | `(i32 i32) -> ()` |
| 193 | `tdsA.vSlM` | func | `(i32) -> (i32)` |
| 194 | `tdsA.yxzi` | func | `(i32 i32) -> (i32)` |
| 195 | `tdsA.SK4A` | func | `(i32) -> ()` |
| 196 | `tdsA.CWvy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `tdsA.DU5f` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `tdsA.i2NE` | func | `(i32 i32) -> ()` |
| 199 | `tdsA.mqMU` | func | `(i32 i32) -> ()` |
| 200 | `tdsA.MoJn` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `tdsA.nY2A` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `tdsA.w2xT` | func | `(i32 f32) -> ()` |
| 203 | `tdsA.ugMA` | func | `(i32 f32) -> ()` |
| 204 | `tdsA.QIwC` | func | `(i32 i32) -> ()` |
| 205 | `tdsA.ZWaK` | func | `(i32 i32) -> ()` |
| 206 | `tdsA.XMgX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `tdsA.x7uf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `tdsA.T8SN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `tdsA.nlYB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `tdsA.G9mr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `tdsA.Wr3C` | func | `(i32) -> (i32)` |
| 212 | `tdsA.cam3` | func | `(i32) -> (i32)` |
| 213 | `tdsA.Fqus` | func | `(i32 i32 i32) -> ()` |
| 214 | `tdsA.euWm` | func | `(i32 i32 i32) -> ()` |
| 215 | `tdsA.kSp4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `tdsA.fWbg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `tdsA.alRV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `tdsA.ztsw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `tdsA.JSGC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `tdsA.XcbP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `tdsA.luUf` | func | `(i32 i32) -> ()` |
| 222 | `tdsA.n8pU` | func | `(i32 i32) -> ()` |
| 223 | `tdsA.kmPv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `tdsA.qkH0` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `tdsA.ZKaW` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `tdsA.i26T` | func | `(i32 i32) -> ()` |
| 227 | `tdsA.DKMT` | func | `(i32 i32) -> ()` |
| 228 | `tdsA.Lnmc` | func | `(i32 i32 i32) -> (i32)` |
| 229 | `tdsA.y61U` | func | `(i32) -> (i32)` |
| 230 | `tdsA.p0fn` | func | `(i32) -> (i32)` |
| 231 | `tdsA.o35k` | func | `(i32 i32) -> ()` |
| 232 | `tdsA.S7mo` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `tdsA.K5Mn` | func | `(i32 i32) -> ()` |
| 234 | `tdsA.jRYe` | func | `(i32 i32) -> ()` |
| 235 | `tdsA.PhNS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `tdsA.ufyq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 237 | `tdsA.ZPpV` | func | `(i32 i32 i32) -> ()` |
| 238 | `tdsA.x0kO` | func | `(i32 i32 i32) -> ()` |
| 239 | `tdsA.BMDn` | func | `(i32 i32) -> ()` |
| 240 | `tdsA.cRme` | func | `(i32 i32) -> ()` |
| 241 | `tdsA.A2vW` | func | `(i32 i32) -> ()` |
| 242 | `tdsA.JH6M` | func | `(i32 i32) -> ()` |
| 243 | `tdsA.TzlP` | func | `(i32 i32) -> ()` |
| 244 | `tdsA.fTmu` | func | `(i32 i32) -> ()` |
| 245 | `tdsA.A5Z4` | func | `(i32 f32 f32) -> ()` |
| 246 | `tdsA.sWRE` | func | `(i32 f32 f32) -> ()` |
| 247 | `tdsA.IHPr` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `tdsA.ZW3D` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `tdsA.MO16` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `tdsA.PSGH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `tdsA.mjFH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `tdsA.FIvx` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `tdsA.Xntf` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `tdsA.op3J` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `tdsA.SL7R` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `tdsA.V4Eo` | func | `(i32 i32) -> ()` |
| 257 | `tdsA.MtPh` | func | `(i32 i32) -> ()` |
| 258 | `tdsA.fzS1` | func | `(i32 i32) -> ()` |
| 259 | `tdsA.KvBy` | func | `(i32 i32) -> ()` |
| 260 | `tdsA.CwSO` | func | `(i32 i32) -> ()` |
| 261 | `tdsA.Vlnh` | func | `(i32 i32) -> ()` |
| 262 | `tdsA.OCqo` | func | `(i32 i32) -> ()` |
| 263 | `tdsA.qkMb` | func | `(i32 i32) -> ()` |
| 264 | `tdsA.A2It` | func | `(i32) -> (i32)` |
| 265 | `tdsA.dCSo` | func | `(i32) -> (i32)` |
| 266 | `tdsA.dGoN` | func | `(i32) -> (i32)` |
| 267 | `tdsA.CPtU` | func | `(i32) -> (i32)` |
| 268 | `tdsA.HsWE` | func | `(i32) -> ()` |
| 269 | `tdsA.TQQT` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `tdsA.qJUt` | func | `(i32) -> ()` |
| 271 | `tdsA.viN6` | func | `(i32) -> (i32)` |
| 272 | `tdsA.UWvk` | func | `(i32) -> (i32)` |
| 273 | `tdsA.nGw4` | func | `(i32 i32) -> ()` |
| 274 | `tdsA.zbYW` | func | `(i32) -> ()` |
| 275 | `tdsA.qj8E` | func | `(i32 i32) -> ()` |
| 276 | `tdsA.oQry` | func | `(i32) -> (i32)` |
| 277 | `tdsA.nauW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `tdsA.i08v` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `tdsA.Lr1Z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `tdsA.jbqc` | func | `(i32 i32) -> (i32)` |
| 281 | `tdsA.lEGK` | func | `(i32 i32) -> (i32)` |
| 282 | `tdsA.rM7W` | func | `(i32 i32) -> (i32)` |
| 283 | `tdsA.p2dM` | func | `(f64) -> (i32)` |
| 284 | `tdsA.Alle` | func | `(i32 i32) -> (i32)` |
| 285 | `tdsA.E9uc` | func | `(i32 i32) -> (i32)` |

## Exports

173 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `FOSR` | func | 3207 | `() -> (i32 i32)` |
| `mIwc` | func | 898 | `(i32 i32) -> (i32)` |
| `sJ5u` | func | 1557 | `(i32 i32 i32 i32) -> (i32)` |
| `Xex3` | func | 922 | `(i32 i32) -> (i32)` |
| `bQ82` | func | 3308 | `(i32) -> ()` |
| `YsJu` | func | 1322 | `(i32 i32 i32) -> (i32)` |
| `BrC8` | func | 2651 | `(i32) -> (i32)` |
| `u7oe` | func | 2142 | `(i32 f64 f64 f64) -> (i32)` |
| `p8yd` | func | 3181 | `(i32 i32) -> (i32 i32)` |
| `ywFf` | func | 1158 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `W8hB` | func | 3376 | `() -> (i32)` |
| `PfUW` | func | 3186 | `(i32 i32) -> (i32 i32)` |
| `M06G` | func | 3348 | `() -> (f64)` |
| `pTkp` | func | 643 | `(i32 i32) -> (i32)` |
| `D7zS` | func | 2830 | `(i32 i32 i32) -> (i32)` |
| `lpN2` | func | 940 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `oB4U` | func | 2976 | `(i32) -> ()` |
| `rHle` | func | 3238 | `(i32 i32) -> ()` |
| `ThnT` | func | 1606 | `(i32 i32 i32) -> (i32)` |
| `MapU` | func | 3176 | `(i32 i32 i32) -> (i32 i32)` |
| `t2CG` | func | 2624 | `(i32) -> (i32)` |
| `bWXe` | func | 1788 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `diom` | func | 2559 | `(i32) -> (i32)` |
| `eCME` | func | 3205 | `() -> (i32 i32)` |
| `HmMf` | func | 723 | `(f64) -> (f64)` |
| `nO3f` | func | 1677 | `(i32 f64 f64 f64) -> (i32)` |
| `CmIz` | func | 3175 | `(i32 i32 i32) -> (i32 i32)` |
| `iEuL` | func | 3157 | `(i32 i32) -> ()` |
| `fgE6` | func | 1991 | `(i32) -> ()` |
| `fZwh` | func | 2314 | `(i32 i32) -> (i32)` |
| `e2Ed` | func | 700 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uc7b` | func | 2744 | `(i32 i32) -> ()` |
| `BUcC` | func | 1578 | `(i32 i32) -> (i32)` |
| `qCPi` | func | 2164 | `(i32 i32) -> ()` |
| `c29R` | func | 1406 | `(i32 i32 i32) -> (i32)` |
| `yZO7` | func | 1303 | `(i32 i32 i32) -> ()` |
| `vNBZ` | func | 1628 | `(i32 i32 i32 i32) -> (i32)` |
| `EPNn` | func | 2489 | `(i32 i32) -> (i32)` |
| `Bpl5` | func | 1534 | `(i32 i32 i32 i32) -> ()` |
| `RUkg` | func | 2660 | `(i32) -> (i32)` |
| `M8et` | func | 2640 | `(i32) -> (i32)` |
| `RRSl` | func | 3192 | `(i32) -> (i32 i32)` |
| `yFk1` | func | 1505 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `xdfk` | func | 2531 | `(i32 i32 i32 i32) -> (i32)` |
| `YCr7` | func | 2641 | `(i32 i32) -> ()` |
| `SP5Q` | func | 1978 | `(i32 i32) -> (i32)` |
| `RJko` | func | 1476 | `(i32 i32) -> (i32)` |
| `Spod` | func | 3194 | `(i32) -> (i32 i32)` |
| `dN4s` | func | 1387 | `(i32) -> ()` |
| `ERSG` | func | 2607 | `(i32 i32) -> ()` |
| `NQWw` | func | 3264 | `() -> (i32)` |
| `Qoki` | func | 3145 | `(i32 i32) -> (i32)` |
| `VKPt` | func | 2058 | `(i32 i32 i32 i32) -> ()` |
| `HVLF` | func | 2630 | `(i32) -> (i32)` |
| `TYFs` | func | 2125 | `(i32 f64) -> (i32)` |
| `IRS7` | func | 3191 | `(i32) -> (i32 i32)` |
| `TExl` | func | 2745 | `() -> (i32)` |
| `Sttu` | func | 3000 | `(i32) -> (i32)` |
| `ew0b` | func | 2608 | `(i32) -> (i32)` |
| `cNtf` | func | 2691 | `(i32 i32) -> ()` |
| `Zoh5` | func | 2662 | `(i32) -> (i32)` |
| `jkYL` | func | 2482 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `h0g2` | func | 2955 | `(i32) -> (i32)` |
| `utc5` | func | 2283 | `(i32 i32) -> (i32)` |
| `LFJx` | func | 2621 | `(i32) -> (f64)` |
| `hoyr` | func | 1591 | `(i32 i32) -> (i32)` |
| `yugC` | func | 2623 | `(i32) -> (i32)` |
| `YOkP` | func | 761 | `(i32 i32 i32 i32) -> (i32)` |
| `Vkkl` | func | 3300 | `() -> ()` |
| `rmHB` | func | 2464 | `(i32 i32 i32 i32) -> ()` |
| `gynf` | func | 734 | `(i32 i32) -> (i32)` |
| `PlNG` | func | 1966 | `(i32 i32) -> ()` |
| `YcoH` | func | 3292 | `(i32 i32 i32) -> ()` |
| `H85Y` | func | 1730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pBTF` | func | 3353 | `(i32) -> (i32)` |
| `XWlt` | func | 1899 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `CkBa` | func | 1985 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `UEQi` | func | 2637 | `(i32) -> ()` |
| `uFHK` | func | 1513 | `(i32) -> (i32)` |
| `iUOn` | global | 2 | `` |
| `WrZ7` | func | 1509 | `() -> (i32)` |
| `nzNj` | func | 2705 | `(i32) -> ()` |
| `sZkH` | func | 2537 | `(i32) -> (f64)` |
| `ue9C` | func | 1934 | `(i32 i32 i32 i32) -> (i32)` |
| `RgDI` | func | 2400 | `(i32 i32) -> ()` |
| `wZZq` | func | 2486 | `(i32 i32) -> (i32)` |
| `a0KL` | func | 2622 | `(i32) -> (i32)` |
| `H8Oo` | func | 2965 | `(i32) -> (i32)` |
| `IIKq` | func | 1592 | `(i32 i32) -> (i32)` |
| `kmC6` | func | 882 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TpZp` | func | 2040 | `(i32) -> (i32)` |
| `SPnD` | func | 1595 | `(i32 f64) -> (f64)` |
| `X3kx` | func | 1834 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `neNY` | func | 2653 | `(i32 i32) -> (i32)` |
| `i4z9` | func | 1648 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CvW3` | func | 1909 | `() -> (i32)` |
| `xOph` | global | 1 | `` |
| `W0RY` | func | 1361 | `(i32 i32) -> (i32)` |
| `k52m` | func | 2816 | `(i32 i32) -> ()` |
| `NU1G` | func | 2430 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `Pnxd` | func | 2725 | `(i32) -> ()` |
| `snq9` | func | 2401 | `(i32 f64) -> (i32)` |
| `Fiue` | func | 2941 | `(i32) -> (i32)` |
| `dZ7G` | func | 1828 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mWmP` | func | 785 | `(i32 i32 i32) -> (i32)` |
| `lkEF` | func | 1269 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Qp9t` | func | 2488 | `(i32 i32) -> (i32)` |
| `BGiM` | func | 1390 | `(i32 i32) -> (i32)` |
| `uMzV` | func | 2661 | `(i32) -> (i32)` |
| `sihV` | func | 2706 | `() -> (i32)` |
| `T3Kg` | func | 2188 | `(i32 i32) -> (i32)` |
| `tX30` | func | 1270 | `(i32 i32 i32 i32) -> (i32)` |
| `dtxl` | func | 724 | `(i32) -> (i32)` |
| `mTHe` | func | 1959 | `(i32 i32 f64 f64 f64) -> ()` |
| `R7DB` | func | 3182 | `(i32 i32) -> (i32 i32)` |
| `mb4p` | func | 2098 | `(i32 i32) -> ()` |
| `W6NJ` | func | 3184 | `(i32 i32) -> (i32 i32)` |
| `HMzP` | func | 2338 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `W7pr` | func | 2518 | `(i32 i32) -> (i32)` |
| `SyVY` | func | 1157 | `(i32 i32) -> (i32)` |
| `IEiG` | func | 2271 | `(i32 f64) -> (i32)` |
| `tETu` | func | 1473 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `CbG8` | func | 3187 | `(i32 i32) -> (i32 i32)` |
| `TQnH` | func | 1916 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `t2LK` | func | 3151 | `(i32 i32 i32 i32) -> (i32)` |
| `xY3w` | func | 2642 | `(i32) -> (i32)` |
| `XAPU` | func | 3194 | `(i32) -> (i32 i32)` |
| `MYwD` | func | 3195 | `(i32) -> (i32 i32)` |
| `W0cG` | func | 2828 | `(i32 i32) -> ()` |
| `Rkqy` | func | 962 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dVfS` | func | 3299 | `(i32) -> ()` |
| `J9DZ` | func | 2057 | `(i32) -> (i32)` |
| `KKkW` | func | 2636 | `(i32 i32) -> ()` |
| `bdxH` | func | 2577 | `(i32) -> (i32)` |
| `deov` | func | 1338 | `(i32) -> (i32)` |
| `ZIl8` | func | 688 | `(i32 i32) -> (i32)` |
| `Wq3w` | func | 2625 | `(i32) -> (i32)` |
| `viQi` | func | 435 | `(i32 f64 i32) -> (i32)` |
| `LhBE` | func | 1848 | `(i32 i32) -> (i32)` |
| `xFA2` | func | 1563 | `(i32 i32) -> (i32)` |
| `J3JL` | func | 1748 | `(i32) -> ()` |
| `zczp` | func | 3354 | `(i32) -> ()` |
| `ZbiC` | func | 589 | `(i32 i32 i32) -> (i32)` |
| `nSw1` | func | 1661 | `(i32 i32) -> (i32)` |
| `hy90` | func | 2627 | `(i32) -> (i32)` |
| `ZBbI` | func | 3377 | `() -> (i32)` |
| `URU6` | func | 3185 | `(i32 i32) -> (i32 i32)` |
| `tyZ8` | func | 3125 | `() -> ()` |
| `bb2H` | func | 1346 | `(i32) -> (i32)` |
| `B3U4` | func | 1451 | `(i32 f64 f64) -> (i32)` |
| `GTm8` | func | 1450 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `p4Yb` | func | 2935 | `(i32) -> (i32)` |
| `Zp3Q` | func | 2652 | `(i32 i32) -> (i32)` |
| `k4rh` | func | 1456 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `CxFZ` | func | 3183 | `(i32 i32) -> (i32 i32)` |
| `qXvK` | func | 3193 | `(i32) -> (i32 i32)` |
| `S9Fq` | func | 2638 | `(i32 i32 i32) -> (i32)` |
| `eS8k` | func | 3206 | `() -> (i32 i32)` |
| `M30y` | func | 1673 | `(i32 i32) -> ()` |
| `FS47` | func | 2629 | `(i32) -> (i32)` |
| `sjzF` | func | 1552 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cBo2` | func | 2487 | `(i32 i32) -> (i32)` |
| `SU5Z` | func | 3237 | `(i32 i32 i32) -> ()` |
| `Se41` | func | 2626 | `(i32) -> (i32)` |
| `TZID` | func | 2434 | `(i32 i32) -> ()` |
| `Ltcb` | func | 3229 | `(i32 i32 i32 i32) -> ()` |
| `vSHs` | func | 921 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `fzOO` | func | 2628 | `(i32) -> (i32)` |
| `bctF` | func | 1718 | `(i32 i32 i32 i32) -> (i32)` |
| `r0xd` | func | 2663 | `(i32 i32) -> ()` |
| `quWD` | func | 2245 | `(i32) -> (i32)` |
| `b5Yi` | func | 2639 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 780 · max 780
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2095072, `i32` = i32.const 2095716

## Functions

- 3,101 bodies · 4,325,056 code bytes · avg 1.4 KB
- instruction scan: 3,101 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 106 |
| <= 128 bytes | 264 |
| <= 256 bytes | 393 |
| <= 512 bytes | 742 |
| <= 1024 bytes | 628 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 99 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,377 | 90,226 | local.get×26570, i32.const×9946, i32.load×5687, local.set×4939, local.tee×4660 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 110,531 | 53,524 | local.get×14984, i32.const×6382, i32.add×3165, local.set×3020, i32.load×2965 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 136 | 63,629 | 28,851 | local.get×8387, i32.const×3668, local.set×1601, i32.add×1425, i32.load×1350 |
| 3 | `(i32 i32) -> ()` | 104 | 34,279 | 15,796 | local.get×4386, i32.const×1522, local.set×936, local.tee×840, i32.load×793 |
| 4 | `(i32 i32) -> ()` | 69 | 36,710 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,693 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,444 | 9,665 | local.get×2409, i32.load×1251, local.tee×1014, i32.const×944, end×685 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,650 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 65 | 19,589 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 20 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 70 | 30,133 | 13,806 | local.get×3805, i32.const×1702, i32.load×767, local.set×740, i32.add×694 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 39 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 212 | `(i32 i32) -> ()` | 10 | 36,927 | 17,839 | local.get×6330, i32.load×1749, i32.const×1315, end×1133, i32.add×1009 |
| 231 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 764 | `(i32 i32 i32 i32) -> ()` | 73 | 31,282 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1692 | `(i32 i32) -> (i32)` | 178 | 55,538 | 20,109 | local.get×6694, i32.const×2601, i64.store×1982, i64.const×1101, i64.load×1096 |
| 2136 | `(i32 i32) -> ()` | 111 | 40,318 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2772 | `(i32 i32) -> ()` | 404 | 144,253 | 64,823 | local.get×18594, i32.const×8104, local.set×3861, i32.load×3157, end×2814 |
| 3049 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3071 | `(i32 i32) -> ()` | 146 | 34,254 | 15,274 | local.get×4288, i32.const×1994, local.set×811, local.tee×743, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4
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
| `local.get` | 577,919 |
| `i32.const` | 242,906 |
| `local.tee` | 105,474 |
| `local.set` | 102,183 |
| `i32.load` | 99,945 |
| `i32.add` | 93,237 |
| `end` | 85,517 |
| `br_if` | 69,916 |
| `i32.store` | 49,357 |
| `block` | 40,156 |
| `i64.store` | 34,635 |
| `i64.const` | 34,430 |
| `if` | 32,736 |
| `call` | 31,678 |
| `i32.sub` | 25,857 |
| `i64.load` | 25,562 |
| `br` | 25,219 |
| `i32.eqz` | 21,283 |
| `i32.and` | 18,052 |
| `select` | 18,043 |
| `i32.shl` | 17,571 |
| `i32.ne` | 17,246 |
| `i32.load8_u` | 17,086 |
| `i32.eq` | 15,397 |
| `i32.store8` | 13,610 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,101/3,101 (degraded: 0)
