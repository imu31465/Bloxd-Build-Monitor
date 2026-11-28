# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `2ftl9.b431fc5e` · analyzed 2026-11-29T02:01:39+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.875a9d475da1d56f00e6.wasm
> 4,934,167 bytes (4.7 MB) · sha256 `91d48e1a62990743…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `04df1d78befa8171.10828` → `fe972bcfe3520fc2.10828` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/167 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 2,930 / 284 |
| Exports / imports | 167 / 285 |
| Code bytes (function bodies) | 4,076,337 (3.9 MB) |
| Total local variables | 31,448 |
| Instructions (scanable bodies) | 1,912,836 |
| Data segments / bytes | 3,779 / 811,034 |
| Element segments / entries | 1 / 739 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `fe972bcfe3520fc2.10828` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,528 | 180 |
| 2 | import | 3,426 | 285 |
| 3 | function | 2,984 | 2930 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,337 | 167 |
| 9 | element | 1,485 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,081,725 | 2930 |
| 11 | data | 841,578 | 3779 |
| 0 | custom:name | 30 | — |

## Types

180 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

285 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `DCcu.wyMe` | memory | `[128..14648]` |
| 0 | `DCcu.mGaB` | func | `(i32) -> (f64)` |
| 1 | `DCcu.eZ6u` | func | `() -> (i32)` |
| 2 | `DCcu.vtC6` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `DCcu.i6Op` | func | `(i32) -> ()` |
| 4 | `DCcu.R0wI` | func | `(i32 i32) -> (i32)` |
| 5 | `DCcu.UpMB` | func | `(i32) -> (i32)` |
| 6 | `DCcu.aAyr` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `DCcu.hOZ4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `DCcu.Sw2C` | func | `(i32) -> (i32)` |
| 9 | `DCcu.O0OP` | func | `(i32 i32) -> ()` |
| 10 | `DCcu.Wexw` | func | `(i32 i32) -> ()` |
| 11 | `DCcu.zgh8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `DCcu.xV7T` | func | `(i32 i32) -> (i32)` |
| 13 | `DCcu.fb89` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `DCcu.WLCD` | func | `(i32) -> (i32)` |
| 15 | `DCcu.l05s` | func | `(i32 i32) -> (i32)` |
| 16 | `DCcu.VsiE` | func | `(i32 i32) -> (i32)` |
| 17 | `DCcu.csv7` | func | `(i32 i32) -> ()` |
| 18 | `DCcu.ZJOF` | func | `(i32) -> (i32)` |
| 19 | `DCcu.HAQJ` | func | `(i32) -> (i32)` |
| 20 | `DCcu.y3MR` | func | `(i32) -> (i32)` |
| 21 | `DCcu.tFJ0` | func | `(i32) -> ()` |
| 22 | `DCcu.PXoC` | func | `(i32 i32) -> ()` |
| 23 | `DCcu.mjeU` | func | `(i32 i32) -> ()` |
| 24 | `DCcu.FPhh` | func | `(i32) -> (i32)` |
| 25 | `DCcu.Eexi` | func | `(i32 i32) -> ()` |
| 26 | `DCcu.W2AU` | func | `(i32 i32) -> (i32)` |
| 27 | `DCcu.jiLW` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `DCcu.F92x` | func | `(i32 i32) -> (i32)` |
| 29 | `DCcu.HwVe` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `DCcu.HM5w` | func | `(i32) -> (i32)` |
| 31 | `DCcu.psST` | func | `() -> (f64)` |
| 32 | `DCcu.TP7y` | func | `(i32 i32) -> ()` |
| 33 | `DCcu.zb7S` | func | `(i32) -> (i32)` |
| 34 | `DCcu.JCe8` | func | `(i32) -> (i32)` |
| 35 | `DCcu.FZMy` | func | `(i32) -> ()` |
| 36 | `DCcu.cRpL` | func | `(i32 i32 i32) -> (i32)` |
| 37 | `DCcu.J7nL` | func | `(i32) -> (i32)` |
| 38 | `DCcu.Ng4L` | func | `(i32) -> (i32)` |
| 39 | `DCcu.Apji` | func | `(i32) -> (i32)` |
| 40 | `DCcu.vQvV` | func | `(i32 i32) -> (i32)` |
| 41 | `DCcu.c9y8` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `DCcu.HsTk` | func | `(i32) -> (i32)` |
| 43 | `DCcu.R5RM` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `DCcu.wNhj` | func | `(i32) -> (i32)` |
| 45 | `DCcu.FEF5` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `DCcu.lqSv` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `DCcu.U9He` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 48 | `DCcu.WHjI` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 49 | `DCcu.GkGe` | func | `(i32 i32 i32) -> ()` |
| 50 | `DCcu.evwH` | func | `(i32 i32 i32) -> ()` |
| 51 | `DCcu.ZZA4` | func | `(i32 i32 i32) -> ()` |
| 52 | `DCcu.wwUE` | func | `(i32 i32) -> ()` |
| 53 | `DCcu.ERJe` | func | `(i32 i32) -> ()` |
| 54 | `DCcu.N2Bj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `DCcu.XeGn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `DCcu.iIzT` | func | `(i32 f32 f32) -> ()` |
| 57 | `DCcu.muYg` | func | `(i32 f32 f32) -> ()` |
| 58 | `DCcu.A5YO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `DCcu.WXoC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `DCcu.VlyI` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `DCcu.tkwr` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `DCcu.dXWD` | func | `(i32 i32 i32) -> ()` |
| 63 | `DCcu.eHH8` | func | `(i32 i32 i32) -> ()` |
| 64 | `DCcu.lEXG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `DCcu.ojkx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `DCcu.vrfD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `DCcu.at02` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `DCcu.vVSq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `DCcu.Ndq9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `DCcu.zFw0` | func | `(i32) -> (i32)` |
| 71 | `DCcu.mksm` | func | `(i32) -> ()` |
| 72 | `DCcu.ofmY` | func | `(i32) -> (i32)` |
| 73 | `DCcu.Iyiw` | func | `(i32 i32) -> (i32)` |
| 74 | `DCcu.KQNy` | func | `(i32 i32 i32) -> (i32)` |
| 75 | `DCcu.yWD1` | func | `(i32 i32 i32) -> ()` |
| 76 | `DCcu.XAHD` | func | `(i32 i32 i32 i32) -> (i32)` |
| 77 | `DCcu.dOHD` | func | `() -> (f64)` |
| 78 | `DCcu.iFQq` | func | `() -> (f64)` |
| 79 | `DCcu.f6Dc` | func | `(i32 i32) -> ()` |
| 80 | `DCcu.ZIAZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 81 | `DCcu.wzLb` | func | `(i32 i32 i32) -> ()` |
| 82 | `DCcu.piJu` | func | `(i32 i32 i32) -> ()` |
| 83 | `DCcu.vYEx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `DCcu.L6WH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `DCcu.fzH6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `DCcu.ygCf` | func | `(i32 i32) -> ()` |
| 87 | `DCcu.ZjnD` | func | `(i32 i32) -> ()` |
| 88 | `DCcu.uSDp` | func | `(i32) -> (i32)` |
| 89 | `DCcu.mg6X` | func | `(i32 i32) -> ()` |
| 90 | `DCcu.Gyud` | func | `(i32 i32) -> ()` |
| 91 | `DCcu.ANoR` | func | `(i32 i32 i32) -> ()` |
| 92 | `DCcu.G0UB` | func | `(i32 i32 i32) -> ()` |
| 93 | `DCcu.tOuD` | func | `(i32) -> (i32)` |
| 94 | `DCcu.UkjB` | func | `(i32) -> (i32)` |
| 95 | `DCcu.gpUi` | func | `(i32 i32) -> (i32)` |
| 96 | `DCcu.kOSP` | func | `(i32 i32) -> (i32)` |
| 97 | `DCcu.DRo5` | func | `(i32 i32) -> ()` |
| 98 | `DCcu.fj2n` | func | `(i32 i32) -> ()` |
| 99 | `DCcu.XKEb` | func | `(i32 i32 i32) -> ()` |
| 100 | `DCcu.KNE3` | func | `(i32 i32 i32) -> ()` |
| 101 | `DCcu.ckCp` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `DCcu.OZVG` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `DCcu.fnhs` | func | `(i32 i32 f32) -> ()` |
| 104 | `DCcu.hRBf` | func | `(i32 i32 f32) -> ()` |
| 105 | `DCcu.OTPg` | func | `(i32 i32 i32) -> ()` |
| 106 | `DCcu.fjQn` | func | `(i32 i32 i32) -> ()` |
| 107 | `DCcu.JeFI` | func | `(i32 i32 i32) -> ()` |
| 108 | `DCcu.Z0UF` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `DCcu.W5vN` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `DCcu.OIwr` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `DCcu.uSH2` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `DCcu.vgyc` | func | `(i32 i32) -> ()` |
| 113 | `DCcu.yBRo` | func | `(i32 i32) -> ()` |
| 114 | `DCcu.S2en` | func | `(i32 i32) -> ()` |
| 115 | `DCcu.a49V` | func | `(i32 i32) -> ()` |
| 116 | `DCcu.hsfj` | func | `(i32) -> (i32)` |
| 117 | `DCcu.v1ao` | func | `(i32) -> (i32)` |
| 118 | `DCcu.fS8O` | func | `(i32) -> (i32)` |
| 119 | `DCcu.Izuq` | func | `(i32) -> (i32)` |
| 120 | `DCcu.mZ0U` | func | `(i32 i32) -> ()` |
| 121 | `DCcu.lMOP` | func | `(i32 i32) -> ()` |
| 122 | `DCcu.fU5A` | func | `(i32 i32) -> ()` |
| 123 | `DCcu.veTG` | func | `(i32 i32) -> ()` |
| 124 | `DCcu.n659` | func | `(i32 i32) -> ()` |
| 125 | `DCcu.xWiP` | func | `(i32 i32) -> ()` |
| 126 | `DCcu.vW7K` | func | `(i32 i32) -> (i32)` |
| 127 | `DCcu.Os9T` | func | `(i32 i32) -> (i32)` |
| 128 | `DCcu.hkLy` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `DCcu.ww4e` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `DCcu.ZaMe` | func | `(i32 i32) -> ()` |
| 131 | `DCcu.bfqU` | func | `(i32 i32) -> ()` |
| 132 | `DCcu.IGmp` | func | `(i32) -> (i32)` |
| 133 | `DCcu.sWN7` | func | `(i32 i32) -> ()` |
| 134 | `DCcu.X4H4` | func | `(i32 i32) -> ()` |
| 135 | `DCcu.urH7` | func | `(i32 i32 i32) -> ()` |
| 136 | `DCcu.miDA` | func | `(i32 i32 i32) -> ()` |
| 137 | `DCcu.t9lH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `DCcu.Vj82` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `DCcu.I0Xo` | func | `(i32 i32) -> ()` |
| 140 | `DCcu.LQy7` | func | `(i32 i32 i32) -> ()` |
| 141 | `DCcu.O0QB` | func | `(i32 i32 i32) -> ()` |
| 142 | `DCcu.dzQk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `DCcu.tH9A` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `DCcu.POat` | func | `(i32 i32 i32) -> ()` |
| 145 | `DCcu.WLq2` | func | `(i32 i32 i32) -> ()` |
| 146 | `DCcu.RnBV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `DCcu.R8Vo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `DCcu.zvET` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `DCcu.ZCJo` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `DCcu.qRJq` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `DCcu.I9XQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 152 | `DCcu.aYj9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 153 | `DCcu.AFZb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `DCcu.x2PH` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `DCcu.D3Cc` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `DCcu.hda1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `DCcu.JfnX` | func | `(i32) -> (i32)` |
| 158 | `DCcu.fxLq` | func | `(i32) -> (i32)` |
| 159 | `DCcu.K9mt` | func | `(i32) -> (i32)` |
| 160 | `DCcu.IDEw` | func | `(i32) -> (i32)` |
| 161 | `DCcu.iJib` | func | `() -> (i32)` |
| 162 | `DCcu.Lilx` | func | `() -> (i32)` |
| 163 | `DCcu.rXuT` | func | `() -> (i32)` |
| 164 | `DCcu.OUnH` | func | `() -> (i32)` |
| 165 | `DCcu.Wt5p` | func | `(i32 i32) -> (i32)` |
| 166 | `DCcu.Z1y7` | func | `(i32) -> ()` |
| 167 | `DCcu.eF6V` | func | `(i32 i32) -> (i32)` |
| 168 | `DCcu.dZZE` | func | `(i32) -> (i32)` |
| 169 | `DCcu.vt2K` | func | `(i32) -> (i32)` |
| 170 | `DCcu.VWI3` | func | `(i32) -> (i32)` |
| 171 | `DCcu.y5fg` | func | `(i32) -> ()` |
| 172 | `DCcu.P0dM` | func | `(i32 i32 i32) -> (i32)` |
| 173 | `DCcu.PRDH` | func | `(i32) -> (i32)` |
| 174 | `DCcu.bpOR` | func | `(i32) -> (i32)` |
| 175 | `DCcu.NLDO` | func | `(i32 i32) -> (i32)` |
| 176 | `DCcu.klKB` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `DCcu.ckt6` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `DCcu.kpQM` | func | `(i32) -> (i32)` |
| 179 | `DCcu.rm9Z` | func | `(i32) -> (i32)` |
| 180 | `DCcu.JC8W` | func | `(i32) -> (i32)` |
| 181 | `DCcu.fDKR` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `DCcu.Iorg` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `DCcu.hB7y` | func | `(i32 i32) -> ()` |
| 184 | `DCcu.LWD8` | func | `(i32 i32 i32) -> ()` |
| 185 | `DCcu.rhPo` | func | `(i32 i32) -> ()` |
| 186 | `DCcu.HZXv` | func | `(i32 i32 i32) -> ()` |
| 187 | `DCcu.vMOV` | func | `(i32 i32) -> ()` |
| 188 | `DCcu.FU07` | func | `(i32 i32) -> ()` |
| 189 | `DCcu.zCUU` | func | `(i32) -> (i32)` |
| 190 | `DCcu.xPGe` | func | `(i32 i32) -> (i32)` |
| 191 | `DCcu.MQYL` | func | `(i32) -> ()` |
| 192 | `DCcu.wUBB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `DCcu.lybq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `DCcu.HMHd` | func | `(i32 i32) -> ()` |
| 195 | `DCcu.qrUk` | func | `(i32 i32) -> ()` |
| 196 | `DCcu.wxyD` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `DCcu.DFR3` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `DCcu.jGSJ` | func | `(i32 f32) -> ()` |
| 199 | `DCcu.X475` | func | `(i32 f32) -> ()` |
| 200 | `DCcu.mu1c` | func | `(i32 i32) -> ()` |
| 201 | `DCcu.J1uz` | func | `(i32 i32) -> ()` |
| 202 | `DCcu.RZWY` | func | `(i32) -> (i32)` |
| 203 | `DCcu.gOxQ` | func | `(i32) -> (i32)` |
| 204 | `DCcu.j0q9` | func | `(i32) -> (i32)` |
| 205 | `DCcu.UAzt` | func | `(i32) -> (i32)` |
| 206 | `DCcu.X5h6` | func | `(i32 i32 i32) -> ()` |
| 207 | `DCcu.fW1S` | func | `(i32 i32 i32) -> ()` |
| 208 | `DCcu.nPqI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `DCcu.pqTQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `DCcu.pmNo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `DCcu.e0OO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `DCcu.Eb7d` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `DCcu.pL9B` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `DCcu.YMe0` | func | `(i32 i32) -> ()` |
| 215 | `DCcu.GUal` | func | `(i32 i32) -> ()` |
| 216 | `DCcu.EOU1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `DCcu.A1Xk` | func | `(i32 i32 i32 f32) -> ()` |
| 218 | `DCcu.aypa` | func | `(i32 i32 i32 f32) -> ()` |
| 219 | `DCcu.kzzA` | func | `(i32) -> (i32)` |
| 220 | `DCcu.L3P3` | func | `(i32) -> (i32)` |
| 221 | `DCcu.kIjy` | func | `(i32 i32) -> ()` |
| 222 | `DCcu.S91Y` | func | `(i32 i32) -> ()` |
| 223 | `DCcu.SF7q` | func | `(i32 i32 i32) -> (i32)` |
| 224 | `DCcu.PUot` | func | `(i32) -> (i32)` |
| 225 | `DCcu.RXjE` | func | `(i32) -> (i32)` |
| 226 | `DCcu.UMvI` | func | `(i32 i32) -> ()` |
| 227 | `DCcu.AQu4` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `DCcu.vN4D` | func | `(i32 i32) -> ()` |
| 229 | `DCcu.d4eu` | func | `(i32 i32) -> ()` |
| 230 | `DCcu.dNkC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `DCcu.VvYV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `DCcu.jJ41` | func | `(i32 i32 i32) -> ()` |
| 233 | `DCcu.SQqG` | func | `(i32 i32 i32) -> ()` |
| 234 | `DCcu.dXpB` | func | `(i32 i32) -> ()` |
| 235 | `DCcu.b8Yi` | func | `(i32 i32) -> ()` |
| 236 | `DCcu.DN7U` | func | `(i32 i32) -> ()` |
| 237 | `DCcu.Nyr8` | func | `(i32 i32) -> ()` |
| 238 | `DCcu.jKbo` | func | `(i32 i32) -> ()` |
| 239 | `DCcu.Cve0` | func | `(i32 i32) -> ()` |
| 240 | `DCcu.bZ48` | func | `(i32 f32 f32) -> ()` |
| 241 | `DCcu.OAxR` | func | `(i32 f32 f32) -> ()` |
| 242 | `DCcu.bsch` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `DCcu.mrQs` | func | `(i32 i32 i32 i32) -> ()` |
| 244 | `DCcu.xa71` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 245 | `DCcu.gFwC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 246 | `DCcu.YbAp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 247 | `DCcu.z3oM` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 248 | `DCcu.XcOg` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 249 | `DCcu.XQFS` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `DCcu.rAWs` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `DCcu.O8TA` | func | `(i32) -> ()` |
| 252 | `DCcu.YQ0d` | func | `(i32 i32) -> ()` |
| 253 | `DCcu.eUcZ` | func | `(i32 i32) -> ()` |
| 254 | `DCcu.oJ8L` | func | `(i32 i32) -> ()` |
| 255 | `DCcu.oR0A` | func | `(i32 i32) -> ()` |
| 256 | `DCcu.Box3` | func | `(i32 i32) -> ()` |
| 257 | `DCcu.JDZP` | func | `(i32 i32) -> ()` |
| 258 | `DCcu.urTz` | func | `(i32 i32) -> ()` |
| 259 | `DCcu.Vb7L` | func | `(i32 i32) -> ()` |
| 260 | `DCcu.W8hg` | func | `(i32) -> (i32)` |
| 261 | `DCcu.OPck` | func | `(i32) -> (i32)` |
| 262 | `DCcu.Im8b` | func | `(i32) -> (i32)` |
| 263 | `DCcu.JHOh` | func | `(i32) -> (i32)` |
| 264 | `DCcu.RD2P` | func | `(i32) -> ()` |
| 265 | `DCcu.u2hb` | func | `(i32 i32 i32 i32) -> ()` |
| 266 | `DCcu.eaEz` | func | `(i32) -> ()` |
| 267 | `DCcu.nWf2` | func | `(i32) -> (i32)` |
| 268 | `DCcu.ubcr` | func | `(i32) -> (i32)` |
| 269 | `DCcu.fz63` | func | `(i32) -> (i32)` |
| 270 | `DCcu.MUYL` | func | `(i32) -> (i32)` |
| 271 | `DCcu.hsLn` | func | `(i32 i32) -> ()` |
| 272 | `DCcu.YPlt` | func | `(i32) -> ()` |
| 273 | `DCcu.FP0s` | func | `(i32 i32) -> ()` |
| 274 | `DCcu.Mjsg` | func | `(i32) -> (i32)` |
| 275 | `DCcu.e3GC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 276 | `DCcu.k1Sb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 277 | `DCcu.wmJS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `DCcu.FvJf` | func | `(i32 i32) -> (i32)` |
| 279 | `DCcu.p0rd` | func | `(i32 i32) -> (i32)` |
| 280 | `DCcu.NyhW` | func | `(i32 i32) -> (i32)` |
| 281 | `DCcu.igVu` | func | `(f64) -> (i32)` |
| 282 | `DCcu.WRza` | func | `(i32 i32) -> (i32)` |
| 283 | `DCcu.LAzQ` | func | `(i32 i32) -> (i32)` |

## Exports

167 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `jOob` | func | 2354 | `(i32 i32) -> (i32)` |
| `RfSN` | func | 3072 | `(i32 i32) -> ()` |
| `yGYz` | func | 2436 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `BmI6` | func | 3029 | `(i32) -> (i32 i32)` |
| `N1yA` | func | 1764 | `(i32 i32) -> (i32)` |
| `iCzt` | func | 2495 | `(i32 i32) -> ()` |
| `rLoO` | func | 3020 | `(i32 i32) -> (i32 i32)` |
| `KOWw` | func | 3042 | `() -> (i32 i32)` |
| `TlcX` | func | 2809 | `(i32) -> (i32)` |
| `Ev4M` | func | 3040 | `() -> (i32 i32)` |
| `PWyS` | func | 2194 | `(i32 i32) -> (i32)` |
| `zTNX` | func | 2778 | `(i32) -> (i32)` |
| `SITJ` | func | 2055 | `(i32 i32) -> ()` |
| `VS0g` | func | 561 | `(i32 i32 i32) -> (i32)` |
| `uSiZ` | func | 2961 | `() -> ()` |
| `B9Nu` | func | 1872 | `(i32 i32) -> ()` |
| `pgk8` | func | 3027 | `(i32) -> (i32 i32)` |
| `DXi1` | func | 2483 | `(i32) -> (i32)` |
| `SqX9` | global | 2 | `` |
| `YbQv` | func | 3181 | `(i32) -> ()` |
| `XLkX` | func | 1492 | `(i32) -> (i32)` |
| `nShB` | func | 1898 | `(i32) -> ()` |
| `cTNA` | func | 2665 | `(i32 i32) -> ()` |
| `aPDt` | func | 2507 | `(i32) -> (i32)` |
| `AgsI` | func | 1537 | `(i32 i32 i32) -> (i32)` |
| `cPK3` | func | 2841 | `(i32) -> (i32)` |
| `PGbi` | func | 2272 | `(i32 i32) -> ()` |
| `nh2s` | func | 1843 | `(i32 i32 i32 i32) -> (i32)` |
| `Bxi4` | func | 887 | `(i32 i32) -> (i32)` |
| `dAVG` | func | 3133 | `(i32) -> ()` |
| `dlti` | func | 1219 | `(i32 i32 i32 i32) -> (i32)` |
| `KnV8` | func | 732 | `(i32 i32 i32 i32) -> (i32)` |
| `plUa` | func | 2330 | `(i32 i32 i32 i32) -> ()` |
| `pYCm` | func | 1398 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `DiYu` | func | 700 | `(i32 i32) -> (i32)` |
| `thSe` | func | 676 | `(i32 i32) -> (i32)` |
| `DVdC` | func | 1558 | `(i32 i32 i32 i32) -> (i32)` |
| `te8Z` | func | 1225 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `q0am` | func | 3026 | `(i32) -> (i32 i32)` |
| `rg4z` | func | 2382 | `(i32 i32) -> (i32)` |
| `Byna` | func | 850 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `aJFU` | func | 1642 | `(i32 i32 i32 i32) -> (i32)` |
| `fMWs` | func | 2598 | `() -> (i32)` |
| `HMYG` | func | 2039 | `(i32 f64 f64 f64) -> (i32)` |
| `BXST` | func | 2980 | `(i32 i32) -> (i32)` |
| `j7n5` | func | 2437 | `(i32) -> (i32)` |
| `o8rN` | func | 1601 | `(i32 i32) -> ()` |
| `m3ad` | func | 2303 | `(i32 i32) -> ()` |
| `NbRi` | func | 3030 | `(i32) -> (i32 i32)` |
| `DvRm` | func | 886 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ylsL` | func | 2799 | `(i32) -> (i32)` |
| `LYil` | func | 2499 | `(i32 i32) -> ()` |
| `S4yc` | func | 2678 | `(i32 i32) -> ()` |
| `e5NG` | func | 3041 | `() -> (i32 i32)` |
| `Ivlh` | func | 1443 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `do8j` | func | 3204 | `() -> (i32)` |
| `q27D` | func | 2162 | `(i32 i32) -> (i32)` |
| `Rljd` | func | 1753 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eYGI` | func | 2498 | `(i32) -> (i32)` |
| `J6UJ` | func | 672 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Q08V` | func | 1511 | `(i32 i32) -> (i32)` |
| `ezED` | func | 2517 | `(i32) -> (i32)` |
| `C2Qz` | func | 3180 | `(i32) -> (i32)` |
| `CR60` | func | 3010 | `(i32 i32 i32) -> (i32 i32)` |
| `IPSu` | func | 661 | `(i32 i32) -> (i32)` |
| `fSk3` | func | 3100 | `() -> (i32)` |
| `xwVS` | func | 1331 | `(i32 i32) -> (i32)` |
| `MwN7` | func | 1942 | `(i32) -> (i32)` |
| `Sd7W` | func | 1815 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `RJ4y` | func | 2486 | `(i32) -> (i32)` |
| `mmFr` | func | 2485 | `(i32) -> ()` |
| `ux55` | func | 1250 | `(i32 i32) -> (i32)` |
| `sZJT` | func | 2080 | `(i32 i32) -> (i32)` |
| `MbBH` | func | 1590 | `(i32 i32) -> (i32)` |
| `XHOX` | func | 2488 | `(i32) -> (i32)` |
| `sbv3` | func | 1828 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `XAwi` | func | 2019 | `(i32 f64) -> (i32)` |
| `luHG` | func | 1959 | `(i32 i32 i32 i32) -> ()` |
| `bQ04` | func | 2516 | `(i32) -> (i32)` |
| `nzls` | func | 1303 | `(i32 i32) -> (i32)` |
| `Ki8D` | func | 3017 | `(i32 i32) -> (i32 i32)` |
| `n3RP` | func | 1328 | `(i32) -> ()` |
| `gQqv` | func | 2563 | `() -> (i32)` |
| `oaza` | func | 1823 | `() -> (i32)` |
| `Psgs` | func | 1486 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GGBY` | func | 693 | `(f64) -> (f64)` |
| `FWws` | func | 1469 | `(i32 i32 i32 i32) -> ()` |
| `gR87` | func | 3019 | `(i32 i32) -> (i32 i32)` |
| `yui5` | func | 3140 | `(i32) -> ()` |
| `nGU4` | func | 1957 | `(i32) -> (i32)` |
| `dwDD` | func | 2500 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `iltL` | func | 1347 | `(i32 i32 i32) -> (i32)` |
| `ukhR` | func | 3176 | `() -> (f64)` |
| `GR2A` | func | 738 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `G7ur` | func | 2352 | `(i32 i32) -> (i32)` |
| `hIRR` | func | 610 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kwtA` | func | 2217 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hUAk` | func | 1730 | `(i32) -> (i32)` |
| `zI4J` | func | 1293 | `(i32) -> (i32)` |
| `WeT6` | func | 1116 | `(i32 i32) -> ()` |
| `GcA2` | func | 3025 | `(i32) -> (i32 i32)` |
| `RY4l` | func | 1523 | `(i32 i32) -> (i32)` |
| `nKCC` | func | 2482 | `(i32) -> (i32)` |
| `KBcV` | func | 3015 | `(i32 i32) -> (i32 i32)` |
| `l8cJ` | func | 3011 | `(i32 i32 i32) -> (i32 i32)` |
| `h5lC` | func | 1396 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dAj5` | func | 2480 | `(i32) -> (i32)` |
| `IgEV` | func | 1672 | `(i32) -> ()` |
| `RNMc` | func | 1709 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `kYmh` | func | 757 | `(i32 i32 i32) -> (i32)` |
| `avTR` | func | 3063 | `(i32 i32 i32 i32) -> ()` |
| `aIQ8` | func | 2986 | `(i32 i32 i32 i32) -> (i32)` |
| `djQZ` | func | 2518 | `(i32) -> (i32)` |
| `V1Ik` | func | 2550 | `(i32 i32) -> ()` |
| `qMMB` | func | 2785 | `(i32) -> (i32)` |
| `SApy` | global | 1 | `` |
| `JQnt` | func | 2992 | `(i32 i32) -> ()` |
| `mX0q` | func | 3018 | `(i32 i32) -> (i32 i32)` |
| `TGD2` | func | 2562 | `(i32) -> ()` |
| `mWWs` | func | 1174 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `COxB` | func | 2273 | `(i32 f64) -> (i32)` |
| `kk0l` | func | 2353 | `(i32 i32) -> (i32)` |
| `YQdV` | func | 2509 | `(i32 i32) -> (i32)` |
| `Mfcd` | func | 2487 | `(i32) -> (i32)` |
| `BJfF` | func | 1605 | `(i32 f64 f64 f64) -> (i32)` |
| `jkv6` | func | 1993 | `(i32 i32) -> ()` |
| `bqxg` | func | 907 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `yyII` | func | 2465 | `(i32 i32) -> ()` |
| `Xz3E` | func | 2395 | `(i32 i32 i32 i32) -> (i32)` |
| `ior8` | func | 2508 | `(i32 i32) -> (i32)` |
| `Sgzd` | func | 1448 | `() -> (i32)` |
| `trCa` | func | 1451 | `(i32) -> (i32)` |
| `N0LX` | func | 1419 | `(i32 i32) -> (i32)` |
| `X4lu` | func | 1269 | `(i32 i32 i32) -> (i32)` |
| `TxG6` | func | 2481 | `(i32) -> (i32)` |
| `btDx` | func | 2580 | `(i32) -> ()` |
| `tksf` | func | 1864 | `(i32 i32 f64 f64 f64) -> ()` |
| `M3f7` | func | 2819 | `(i32) -> ()` |
| `FPGK` | func | 3203 | `() -> (i32)` |
| `EyTI` | func | 2478 | `(i32) -> (f64)` |
| `zUMh` | func | 1746 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VQoK` | func | 2497 | `(i32) -> (i32)` |
| `nV4H` | func | 3071 | `(i32 i32 i32) -> ()` |
| `HccK` | func | 2484 | `(i32) -> (i32)` |
| `IhJe` | func | 2466 | `(i32) -> (i32)` |
| `ZsFQ` | func | 735 | `(i32) -> (i32)` |
| `eREd` | func | 1890 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `l1O5` | func | 2479 | `(i32) -> (i32)` |
| `hcbH` | func | 2597 | `(i32 i32) -> ()` |
| `xNSF` | func | 2420 | `(i32) -> (i32)` |
| `vYXD` | func | 1526 | `(i32 f64) -> (f64)` |
| `LEt5` | func | 1883 | `(i32 i32) -> (i32)` |
| `mOhz` | func | 1522 | `(i32 i32) -> (i32)` |
| `xWjW` | func | 1115 | `(i32 i32) -> (i32)` |
| `P0It` | func | 1274 | `(i32 i32 i32) -> ()` |
| `Nz6j` | func | 1499 | `(i32 i32) -> (i32)` |
| `a9VQ` | func | 1218 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `njc3` | func | 3134 | `() -> ()` |
| `m06W` | func | 3016 | `(i32 i32) -> (i32 i32)` |
| `Mrjb` | func | 1491 | `(i32 i32 i32 i32) -> (i32)` |
| `wQXq` | func | 2351 | `(i32 i32) -> (i32)` |
| `H9c4` | func | 3127 | `(i32 i32 i32) -> ()` |
| `XCgZ` | func | 3021 | `(i32 i32) -> (i32 i32)` |
| `dAKw` | func | 3028 | `(i32) -> (i32 i32)` |
| `Laug` | func | 919 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aAN3` | func | 1397 | `(i32 f64 f64) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 740 · max 740
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2024384, `i32` = i32.const 2024964

## Functions

- 2,930 bodies · 4,076,337 code bytes · avg 1.4 KB
- instruction scan: 2,930 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 156 |
| <= 64 bytes | 103 |
| <= 128 bytes | 255 |
| <= 256 bytes | 374 |
| <= 512 bytes | 683 |
| <= 1024 bytes | 590 |
| <= 2048 bytes | 426 |
| <= 4096 bytes | 184 |
| <= 8192 bytes | 93 |
| <= 16384 bytes | 32 |
| > 16384 bytes | 34 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 218 | 195,073 | 88,356 | local.get×25977, i32.const×9822, i32.load×5552, local.set×4795, local.tee×4567 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 107,789 | 52,285 | local.get×14621, i32.const×6216, i32.add×3024, local.set×2957, i32.load×2872 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,699 | 21,474 | local.get×6240, i32.const×2842, local.set×1235, i32.add×1137, i32.load×1019 |
| 3 | `(i32 i32) -> ()` | 105 | 36,606 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 58 | 29,787 | 14,312 | local.get×4209, i32.const×1738, i32.load×1042, local.set×931, i32.add×820 |
| 5 | `(i32 i32) -> ()` | 90 | 26,046 | 12,563 | local.get×3702, i32.const×1379, local.set×779, i32.load×721, local.tee×698 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 9 | `(i32 i32 i32) -> (i32)` | 74 | 22,653 | 10,819 | local.get×2894, i32.const×1298, i32.load×755, local.set×500, i32.add×479 |
| 10 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 11 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 12 | `(i32 i32 i32) -> (i32)` | 77 | 18,923 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 16 | `(i32 i32) -> ()` | 96 | 31,835 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 18 | `(i32 i32 i32 i32 i32 i32) -> ()` | 153 | 17,217 | 8,058 | local.get×2506, i32.const×894, local.set×541, i32.load×399, i32.add×366 |
| 23 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 24 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,817 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 34 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 71 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,605 | 13,066 | local.get×3810, i32.const×1687, i32.load×857, local.set×788, i32.add×672 |
| 200 | `(i32 i32) -> ()` | 10 | 30,134 | 14,535 | local.get×5127, i32.load×1394, i32.const×1130, end×911, i32.add×829 |
| 220 | `(i32) -> ()` | 19 | 23,308 | 10,931 | local.get×2739, i32.load×1499, i32.const×1189, local.tee×1013, end×857 |
| 735 | `(i32 i32) -> ()` | 139 | 42,975 | 20,266 | local.get×5275, i32.const×2347, local.tee×1198, i32.add×1066, local.set×1006 |
| 736 | `(i32 i32 i32 i32) -> ()` | 54 | 21,809 | 10,215 | local.get×2971, i32.const×1257, i32.load×778, i32.add×634, br_if×536 |
| 1599 | `(i32 i32) -> (i32)` | 182 | 55,130 | 19,838 | local.get×6600, i32.const×2596, i64.store×1935, i64.const×1087, i64.load×1068 |
| 2010 | `(i32 i32) -> ()` | 111 | 39,746 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2612 | `(i32 i32) -> ()` | 398 | 142,193 | 64,164 | local.get×18413, i32.const×8006, local.set×3828, i32.load×3150, end×2805 |
| 2882 | `(i32 i32 i32 i32) -> ()` | 137 | 31,374 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2901 | `(i32 i32) -> ()` | 143 | 33,660 | 15,072 | local.get×4234, i32.const×1988, local.set×803, local.tee×732, i32.add×689 |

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
| `local.get` | 545,914 |
| `i32.const` | 227,790 |
| `local.tee` | 101,473 |
| `i32.load` | 95,347 |
| `local.set` | 95,239 |
| `i32.add` | 88,016 |
| `end` | 80,077 |
| `br_if` | 65,184 |
| `i32.store` | 47,003 |
| `block` | 37,619 |
| `i64.const` | 32,893 |
| `i64.store` | 32,114 |
| `if` | 30,606 |
| `call` | 29,554 |
| `i32.sub` | 24,904 |
| `i64.load` | 23,787 |
| `br` | 23,446 |
| `i32.eqz` | 19,773 |
| `select` | 17,421 |
| `i32.shl` | 16,613 |
| `i32.and` | 16,505 |
| `i32.ne` | 16,083 |
| `i32.load8_u` | 15,107 |
| `i32.eq` | 14,068 |
| `i32.store8` | 12,722 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 2,930/2,930 (degraded: 0)
