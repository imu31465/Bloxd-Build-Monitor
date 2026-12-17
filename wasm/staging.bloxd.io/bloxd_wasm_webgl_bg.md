# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `kq0h7.48001e13` · analyzed 2026-12-18T01:20:05+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.2ec77c52c78e47afd07c.wasm
> 6,594,386 bytes (6.3 MB) · sha256 `ff98888c91b51657…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,561,268 → 6,594,386 bytes (+33,118)
- defined functions 3,265 → 3,273
- code bytes 4,542,524 → 4,547,746
- data bytes 1,944,612 → 1,971,467
- name-section module id `e12a170e94f2684f.11823` → `290eeb98afa466ce.11841`
- export signatures: +1 × `(i32) -> (f64)`
- export identifiers rotated by the obfuscator: 1/181 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `FOGLIGHT0LIGHT1LIGHT2LIGHT3TWOSIDEDLIGHTINGNONUNIFORMSCALING`
- removed embedded strings: `terrain-atlasn-lit-packed-tex-low-strict-terrainterrain-atla`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,273 / 304 |
| Exports / imports | 181 / 305 |
| Code bytes (function bodies) | 4,547,746 (4.3 MB) |
| Total local variables | 34,656 |
| Instructions (scanable bodies) | 2,129,812 |
| Data segments / bytes | 7,108 / 1,971,467 |
| Element segments / entries | 1 / 809 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `290eeb98afa466ce.11841` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,690 | 197 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,343 | 3273 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,449 | 181 |
| 9 | element | 1,625 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,553,767 | 3273 |
| 11 | data | 2,028,742 | 7108 |
| 0 | custom:name | 30 | — |

## Types

197 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `vZ3n.bnAP` | memory | `[128..14648]` |
| 0 | `vZ3n.h4PD` | func | `(i32) -> (f64)` |
| 1 | `vZ3n.Fmd9` | func | `(i32) -> (i32)` |
| 2 | `vZ3n.b3p9` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `vZ3n.Kf9e` | func | `(i32) -> (i32)` |
| 4 | `vZ3n.p9qa` | func | `(i32) -> ()` |
| 5 | `vZ3n.K898` | func | `(i32 i32) -> ()` |
| 6 | `vZ3n.io3B` | func | `(i32 i32) -> ()` |
| 7 | `vZ3n.ckxC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `vZ3n.Ql38` | func | `(i32 i32) -> (i32)` |
| 9 | `vZ3n.SOgZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `vZ3n.GVtm` | func | `(i32 i32) -> (i32)` |
| 11 | `vZ3n.NpzL` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `vZ3n.kDcy` | func | `(i32) -> (i32)` |
| 13 | `vZ3n.hrgz` | func | `(i32 i32) -> (i32)` |
| 14 | `vZ3n.ANch` | func | `(i32 i32) -> (i32)` |
| 15 | `vZ3n.Dtuc` | func | `(i32 i32) -> ()` |
| 16 | `vZ3n.rXCB` | func | `(i32) -> (i32)` |
| 17 | `vZ3n.VEu8` | func | `(i32) -> (i32)` |
| 18 | `vZ3n.e5Q1` | func | `(i32) -> (i32)` |
| 19 | `vZ3n.W2vC` | func | `(i32) -> ()` |
| 20 | `vZ3n.YdfE` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `vZ3n.J3w2` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `vZ3n.qmvH` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `vZ3n.U3Jq` | func | `(i32) -> ()` |
| 24 | `vZ3n.ArPe` | func | `(i32 i32) -> ()` |
| 25 | `vZ3n.Ct42` | func | `(i32 i32) -> ()` |
| 26 | `vZ3n.JATx` | func | `(i32 i32) -> (i32)` |
| 27 | `vZ3n.zC9J` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `vZ3n.Htjm` | func | `(i32) -> (i32)` |
| 29 | `vZ3n.sa3W` | func | `(i32 i32) -> ()` |
| 30 | `vZ3n.IOUT` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `vZ3n.v31Z` | func | `(i32) -> (i32)` |
| 32 | `vZ3n.jIvl` | func | `(i32) -> (i32)` |
| 33 | `vZ3n.NLia` | func | `(i32) -> (i32)` |
| 34 | `vZ3n.IwUe` | func | `(i32 i32) -> (i32)` |
| 35 | `vZ3n.BUgJ` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `vZ3n.GOiO` | func | `(i32) -> (i32)` |
| 37 | `vZ3n.GNxi` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `vZ3n.lguR` | func | `(i32) -> (i32)` |
| 39 | `vZ3n.jajc` | func | `(i32 i32) -> ()` |
| 40 | `vZ3n.RVz6` | func | `(i32 i32) -> (i32)` |
| 41 | `vZ3n.f7m2` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `vZ3n.VWbX` | func | `(i32) -> (i32)` |
| 43 | `vZ3n.I4qS` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `vZ3n.m2tO` | func | `() -> (f64)` |
| 45 | `vZ3n.iG2N` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `vZ3n.Odk4` | func | `() -> (i32)` |
| 47 | `vZ3n.CvBg` | func | `(i32) -> ()` |
| 48 | `vZ3n.bJnZ` | func | `(i32) -> (i32)` |
| 49 | `vZ3n.cFsG` | func | `(i32 i32 i32) -> ()` |
| 50 | `vZ3n.cJIm` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `vZ3n.pKxx` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `vZ3n.BD1E` | func | `(i32 i32) -> ()` |
| 53 | `vZ3n.kKHZ` | func | `(i32 i32) -> ()` |
| 54 | `vZ3n.HatS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `vZ3n.XXLj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `vZ3n.AvnU` | func | `(i32 f32 f32) -> ()` |
| 57 | `vZ3n.KYLs` | func | `(i32 f32 f32) -> ()` |
| 58 | `vZ3n.uDPC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `vZ3n.NGzS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `vZ3n.Q0gU` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `vZ3n.gjBR` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `vZ3n.A3YL` | func | `(i32 i32 i32) -> ()` |
| 63 | `vZ3n.bL21` | func | `(i32 i32 i32) -> ()` |
| 64 | `vZ3n.VLeR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `vZ3n.InRr` | func | `(i32 i32 i32) -> ()` |
| 66 | `vZ3n.aU2p` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `vZ3n.Xnx1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `vZ3n.LRrZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `vZ3n.tbZl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `vZ3n.AVJM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `vZ3n.maVQ` | func | `(i32) -> (i32)` |
| 72 | `vZ3n.nqXQ` | func | `(i32) -> ()` |
| 73 | `vZ3n.YsET` | func | `(i32) -> ()` |
| 74 | `vZ3n.kf9T` | func | `(i32) -> ()` |
| 75 | `vZ3n.K2jQ` | func | `(i32 i32) -> (i32)` |
| 76 | `vZ3n.JO0n` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `vZ3n.YIcs` | func | `(i32 i32 i32) -> ()` |
| 78 | `vZ3n.dLiI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `vZ3n.opRE` | func | `() -> (f64)` |
| 80 | `vZ3n.HvVt` | func | `() -> (f64)` |
| 81 | `vZ3n.Fopa` | func | `(i32 i32) -> ()` |
| 82 | `vZ3n.Bxh4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `vZ3n.Nwfm` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `vZ3n.E1VV` | func | `(i32 i32 i32) -> ()` |
| 85 | `vZ3n.gGYL` | func | `(i32 i32 i32) -> ()` |
| 86 | `vZ3n.Uvph` | func | `(i32 i32) -> ()` |
| 87 | `vZ3n.iAwo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `vZ3n.m8aX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `vZ3n.F1ML` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `vZ3n.N0na` | func | `(i32 i32) -> ()` |
| 91 | `vZ3n.dZqw` | func | `(i32 i32) -> ()` |
| 92 | `vZ3n.FIuW` | func | `(i32) -> (i32)` |
| 93 | `vZ3n.f7Cy` | func | `(i32 i32 i32) -> ()` |
| 94 | `vZ3n.KKY4` | func | `(i32 i32 i32) -> ()` |
| 95 | `vZ3n.p5Kj` | func | `(i32) -> (i32)` |
| 96 | `vZ3n.Olz1` | func | `(i32) -> (i32)` |
| 97 | `vZ3n.c9XW` | func | `(i32 i32) -> ()` |
| 98 | `vZ3n.tcP0` | func | `(i32 i32) -> ()` |
| 99 | `vZ3n.VE6e` | func | `(i32 i32) -> ()` |
| 100 | `vZ3n.B7Sb` | func | `(i32 i32) -> ()` |
| 101 | `vZ3n.WwUH` | func | `(i32 i32 i32) -> ()` |
| 102 | `vZ3n.SCz9` | func | `(i32 i32 i32) -> ()` |
| 103 | `vZ3n.T424` | func | `(i32 i32 f32) -> ()` |
| 104 | `vZ3n.u69A` | func | `(i32 i32 f32) -> ()` |
| 105 | `vZ3n.RmiQ` | func | `(i32 i32 i32) -> ()` |
| 106 | `vZ3n.Hh3C` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `vZ3n.y8Ax` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `vZ3n.NL5N` | func | `(i32 i32) -> ()` |
| 109 | `vZ3n.wVm6` | func | `(i32 i32) -> ()` |
| 110 | `vZ3n.VAif` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `vZ3n.LOdb` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `vZ3n.I17g` | func | `(i32 i32 i32) -> ()` |
| 113 | `vZ3n.BRGB` | func | `(i32 i32 i32) -> ()` |
| 114 | `vZ3n.SLL9` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `vZ3n.pABi` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `vZ3n.oHhc` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `vZ3n.xpL5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `vZ3n.qNj0` | func | `(i32 i32) -> ()` |
| 119 | `vZ3n.mfs9` | func | `(i32 i32) -> ()` |
| 120 | `vZ3n.jNfw` | func | `(i32 i32) -> (i32)` |
| 121 | `vZ3n.jxPO` | func | `(i32 i32) -> (i32)` |
| 122 | `vZ3n.EOaJ` | func | `(i32) -> (i32)` |
| 123 | `vZ3n.FXsf` | func | `(i32) -> (i32)` |
| 124 | `vZ3n.pXbx` | func | `(i32 i32) -> ()` |
| 125 | `vZ3n.eJrH` | func | `(i32 i32) -> ()` |
| 126 | `vZ3n.BeIV` | func | `(i32) -> (i32)` |
| 127 | `vZ3n.IskV` | func | `(i32) -> (i32)` |
| 128 | `vZ3n.RmMW` | func | `(i32) -> (i32)` |
| 129 | `vZ3n.qKH3` | func | `(i32 i32) -> ()` |
| 130 | `vZ3n.ELvh` | func | `(i32 i32) -> ()` |
| 131 | `vZ3n.a3Qh` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `vZ3n.XCBR` | func | `(i32 i32 i32) -> ()` |
| 133 | `vZ3n.uRkr` | func | `(i32 i32 i32) -> ()` |
| 134 | `vZ3n.lsNw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `vZ3n.ROxk` | func | `(i32 i32) -> ()` |
| 136 | `vZ3n.YC98` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `vZ3n.VL46` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `vZ3n.DIz4` | func | `(i32) -> ()` |
| 139 | `vZ3n.x8GE` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `vZ3n.NOpE` | func | `(i32 i32 i32) -> ()` |
| 141 | `vZ3n.rFK1` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `vZ3n.eIYc` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `vZ3n.kyRO` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `vZ3n.QX3L` | func | `(i32 i32) -> ()` |
| 145 | `vZ3n.nszy` | func | `(i32) -> (i32)` |
| 146 | `vZ3n.J4Ry` | func | `(i32 i32) -> ()` |
| 147 | `vZ3n.scFU` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `vZ3n.PKk7` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `vZ3n.pqDu` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `vZ3n.jCht` | func | `(i32 i32) -> ()` |
| 151 | `vZ3n.b1iG` | func | `(i32 i32) -> ()` |
| 152 | `vZ3n.pLQj` | func | `(i32 i32) -> ()` |
| 153 | `vZ3n.J8RP` | func | `(i32 i32) -> ()` |
| 154 | `vZ3n.PoHM` | func | `(i32) -> (i32)` |
| 155 | `vZ3n.Sv1j` | func | `(i32) -> (i32)` |
| 156 | `vZ3n.Np1s` | func | `(i32) -> (i32)` |
| 157 | `vZ3n.q0q8` | func | `(i32) -> (i32)` |
| 158 | `vZ3n.coZ6` | func | `(i32) -> (i32)` |
| 159 | `vZ3n.YZvk` | func | `(i32) -> (i32)` |
| 160 | `vZ3n.JBYa` | func | `() -> (i32)` |
| 161 | `vZ3n.jEbc` | func | `() -> (i32)` |
| 162 | `vZ3n.hw74` | func | `() -> (i32)` |
| 163 | `vZ3n.yeah` | func | `() -> (i32)` |
| 164 | `vZ3n.MRZS` | func | `(i32 i32) -> (i32)` |
| 165 | `vZ3n.AT1c` | func | `(i32) -> ()` |
| 166 | `vZ3n.IJvR` | func | `(i32 i32) -> (i32)` |
| 167 | `vZ3n.pB5q` | func | `(i32) -> (i32)` |
| 168 | `vZ3n.t92g` | func | `(i32) -> (i32)` |
| 169 | `vZ3n.uypg` | func | `(i32 i32) -> ()` |
| 170 | `vZ3n.TBlr` | func | `(i32) -> (i32)` |
| 171 | `vZ3n.GC8L` | func | `(i32 i32) -> ()` |
| 172 | `vZ3n.BHwF` | func | `(i32) -> (i32)` |
| 173 | `vZ3n.hD6Z` | func | `(i32) -> (i32)` |
| 174 | `vZ3n.oxsp` | func | `(i32) -> ()` |
| 175 | `vZ3n.IVSW` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `vZ3n.Y7kS` | func | `(i32) -> (i32)` |
| 177 | `vZ3n.U4by` | func | `(i32) -> (i32)` |
| 178 | `vZ3n.J0bo` | func | `(i32 i32) -> (i32)` |
| 179 | `vZ3n.vrsE` | func | `(i32) -> ()` |
| 180 | `vZ3n.W13d` | func | `(i32) -> (i32)` |
| 181 | `vZ3n.uzwx` | func | `(i32 i32) -> (i32)` |
| 182 | `vZ3n.UoS3` | func | `() -> (i32)` |
| 183 | `vZ3n.Z09d` | func | `(i32 i32) -> (i32)` |
| 184 | `vZ3n.hGE6` | func | `(i32 i32) -> ()` |
| 185 | `vZ3n.mDJ6` | func | `(i32 i32) -> ()` |
| 186 | `vZ3n.Fo0x` | func | `(i32 i32) -> ()` |
| 187 | `vZ3n.VJGG` | func | `(i32 i32) -> ()` |
| 188 | `vZ3n.FF3i` | func | `(i32 i32 i32) -> ()` |
| 189 | `vZ3n.F9Bk` | func | `(i32 i32 i32) -> ()` |
| 190 | `vZ3n.w5Dq` | func | `(i32 i32) -> ()` |
| 191 | `vZ3n.wDp3` | func | `(i32 i32) -> ()` |
| 192 | `vZ3n.Scza` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `vZ3n.wDS0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `vZ3n.uGbk` | func | `(i32 i32) -> ()` |
| 195 | `vZ3n.xHHg` | func | `(i32 i32) -> ()` |
| 196 | `vZ3n.RlPa` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `vZ3n.FVgv` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `vZ3n.dhr6` | func | `(i32 f32) -> ()` |
| 199 | `vZ3n.MEcU` | func | `(i32 f32) -> ()` |
| 200 | `vZ3n.OCWc` | func | `(i32 i32) -> ()` |
| 201 | `vZ3n.tvXA` | func | `(i32 i32) -> ()` |
| 202 | `vZ3n.aevV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `vZ3n.KnF9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `vZ3n.yw1n` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `vZ3n.NH2m` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `vZ3n.bAkK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `vZ3n.sKjs` | func | `(i32) -> (i32)` |
| 208 | `vZ3n.BYIv` | func | `(i32) -> (i32)` |
| 209 | `vZ3n.XQZD` | func | `(i32 i32 i32) -> ()` |
| 210 | `vZ3n.GV2t` | func | `(i32 i32 i32) -> ()` |
| 211 | `vZ3n.TWTD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `vZ3n.xPI5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `vZ3n.uEa4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `vZ3n.SE52` | func | `(i32) -> (i32)` |
| 215 | `vZ3n.jvUQ` | func | `(i32) -> (i32)` |
| 216 | `vZ3n.TkzV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `vZ3n.DcKw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `vZ3n.Pen2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `vZ3n.xBVQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `vZ3n.s3u3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `vZ3n.vPwr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `vZ3n.fe0Z` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `vZ3n.cydI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `vZ3n.mAMv` | func | `(i32 i32 i32) -> ()` |
| 225 | `vZ3n.HXci` | func | `(i32 i32 i32) -> ()` |
| 226 | `vZ3n.J4mq` | func | `(i32 i32) -> ()` |
| 227 | `vZ3n.THFA` | func | `(i32 i32) -> ()` |
| 228 | `vZ3n.NFYI` | func | `(i32 i32) -> ()` |
| 229 | `vZ3n.LPZP` | func | `(i32 i32) -> ()` |
| 230 | `vZ3n.Vjb9` | func | `(i32 i32) -> ()` |
| 231 | `vZ3n.isTQ` | func | `(i32 i32) -> ()` |
| 232 | `vZ3n.oYzd` | func | `(i32 f32 f32) -> ()` |
| 233 | `vZ3n.fOwM` | func | `(i32 f32 f32) -> ()` |
| 234 | `vZ3n.r5iz` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `vZ3n.BxFl` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `vZ3n.yM0Y` | func | `(i32 i32 i32) -> ()` |
| 237 | `vZ3n.gAOW` | func | `(i32 i32) -> ()` |
| 238 | `vZ3n.F6rM` | func | `(i32 i32) -> ()` |
| 239 | `vZ3n.DU2M` | func | `(i32 i32 i32) -> ()` |
| 240 | `vZ3n.J1oc` | func | `(i32 i32 i32) -> ()` |
| 241 | `vZ3n.iCgU` | func | `(i32 i32 i32) -> ()` |
| 242 | `vZ3n.pklX` | func | `(i32 i32 i32) -> ()` |
| 243 | `vZ3n.oMn2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `vZ3n.WaZI` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `vZ3n.Kslz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `vZ3n.I5od` | func | `(i32 i32 i32) -> ()` |
| 247 | `vZ3n.JiAk` | func | `(i32 i32 i32) -> ()` |
| 248 | `vZ3n.R9va` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `vZ3n.lENR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `vZ3n.YriN` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `vZ3n.E2Xj` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `vZ3n.RttM` | func | `(i32) -> (i32)` |
| 253 | `vZ3n.fb7a` | func | `(i32) -> (i32)` |
| 254 | `vZ3n.gSJk` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `vZ3n.Op2U` | func | `(i32 i32) -> ()` |
| 256 | `vZ3n.O2Qr` | func | `(i32 i32) -> ()` |
| 257 | `vZ3n.lVfs` | func | `(i32 i32) -> (i32)` |
| 258 | `vZ3n.AOKs` | func | `(i32 i32) -> (i32)` |
| 259 | `vZ3n.SDWD` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `vZ3n.Weyj` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `vZ3n.DOR5` | func | `(i32 i32) -> ()` |
| 262 | `vZ3n.AxDR` | func | `(i32 i32) -> ()` |
| 263 | `vZ3n.umwq` | func | `(i32) -> (i32)` |
| 264 | `vZ3n.sfaf` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `vZ3n.h1xH` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `vZ3n.IxbP` | func | `(i32) -> ()` |
| 267 | `vZ3n.Wo9w` | func | `(i32 i32) -> ()` |
| 268 | `vZ3n.hDb3` | func | `(i32 i32) -> ()` |
| 269 | `vZ3n.eQxn` | func | `(i32 i32) -> ()` |
| 270 | `vZ3n.hL31` | func | `(i32 i32) -> ()` |
| 271 | `vZ3n.FDjP` | func | `(i32 i32) -> ()` |
| 272 | `vZ3n.rOvs` | func | `(i32 i32) -> ()` |
| 273 | `vZ3n.AupL` | func | `(i32 i32) -> ()` |
| 274 | `vZ3n.XymE` | func | `(i32 i32) -> ()` |
| 275 | `vZ3n.jF8G` | func | `(i32) -> (i32)` |
| 276 | `vZ3n.Xqku` | func | `(i32) -> (i32)` |
| 277 | `vZ3n.XinT` | func | `(i32) -> (i32)` |
| 278 | `vZ3n.RZdf` | func | `(i32) -> (i32)` |
| 279 | `vZ3n.ytSr` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `vZ3n.AtjL` | func | `(i32) -> ()` |
| 281 | `vZ3n.Gk16` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `vZ3n.SeOZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `vZ3n.Kgfc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `vZ3n.aVrf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `vZ3n.Cppm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `vZ3n.AMJ1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `vZ3n.nA99` | func | `(i32) -> (i32)` |
| 288 | `vZ3n.uG6Q` | func | `(i32) -> (i32)` |
| 289 | `vZ3n.MyNh` | func | `(i32 i32) -> ()` |
| 290 | `vZ3n.o7K3` | func | `(i32) -> ()` |
| 291 | `vZ3n.gEjz` | func | `(i32 i32) -> ()` |
| 292 | `vZ3n.E4Ej` | func | `(i32) -> (i32)` |
| 293 | `vZ3n.VwTA` | func | `(i32 i32) -> (i32)` |
| 294 | `vZ3n.gkn7` | func | `(i32 i32) -> (i32)` |
| 295 | `vZ3n.i3et` | func | `(i32 i32) -> (i32)` |
| 296 | `vZ3n.Zp5G` | func | `(f64) -> (i32)` |
| 297 | `vZ3n.leqC` | func | `(i32 i32) -> (i32)` |
| 298 | `vZ3n.Xe6L` | func | `(i32 i32) -> (i32)` |
| 299 | `vZ3n.eZcv` | func | `(i32 i32) -> (i32)` |
| 300 | `vZ3n.E07p` | func | `(i32 i32) -> (i32)` |
| 301 | `vZ3n.J05c` | func | `(i32 i32) -> (i32)` |
| 302 | `vZ3n.ChHp` | func | `(i32 i32) -> (i32)` |
| 303 | `vZ3n.uwwR` | func | `(i32 i32) -> (i32)` |

## Exports

181 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `UgEk` | func | 1582 | `() -> (i32)` |
| `Ltdb` | func | 1377 | `(i32 i32 i32) -> (i32)` |
| `zKAE` | func | 1421 | `(i32 i32) -> (i32)` |
| `c9vO` | func | 2760 | `(i32) -> (i32)` |
| `l8Ic` | func | 3492 | `(i32) -> ()` |
| `YHiL` | func | 1669 | `(i32 i32) -> (i32)` |
| `xoz6` | func | 676 | `(i32 i32) -> (i32)` |
| `m2tx` | func | 1809 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `T9OP` | func | 3387 | `() -> (i32 i32)` |
| `cciU` | func | 2605 | `(i32 i32) -> (i32)` |
| `kkmn` | func | 2261 | `(i32 f64 f64 f64) -> (i32)` |
| `wYy3` | func | 3184 | `(i32) -> (f64)` |
| `qez0` | func | 3385 | `() -> (i32 i32)` |
| `ezTb` | func | 2795 | `(i32 i32) -> (i32)` |
| `TbAC` | func | 1512 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `L6lM` | func | 2388 | `(i32 f64) -> (i32)` |
| `Jl1t` | func | 1519 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `FgbK` | func | 2761 | `(i32) -> (i32)` |
| `GtLn` | func | 3139 | `(i32) -> ()` |
| `eEBG` | func | 3357 | `(i32 i32) -> (i32 i32)` |
| `tPjX` | func | 1682 | `(i32 i32 i32) -> (i32)` |
| `bv2U` | func | 767 | `(i32 i32) -> (i32)` |
| `rraw` | func | 1762 | `(i32 f64 f64 f64) -> (i32)` |
| `ysaD` | func | 3164 | `(i32) -> (i32)` |
| `rWVM` | func | 3566 | `() -> (i32)` |
| `pDsS` | func | 965 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wUhM` | func | 3370 | `(i32) -> (i32 i32)` |
| `IgYP` | func | 3538 | `(i32) -> (i32)` |
| `gMD1` | func | 3319 | `(i32 i32 i32 i32) -> (i32)` |
| `mIjb` | func | 756 | `(f64) -> (f64)` |
| `Z9Rg` | func | 937 | `(i32 i32) -> (i32)` |
| `Hr2j` | func | 3327 | `(i32) -> (i32)` |
| `kzpq` | func | 2103 | `(i32) -> ()` |
| `vgbY` | func | 3447 | `() -> (i32)` |
| `Lsi8` | func | 1670 | `(i32 i32) -> (i32)` |
| `ZEKJ` | func | 731 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DezI` | func | 2855 | `(i32) -> ()` |
| `mHvz` | func | 1927 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aH8k` | func | 2362 | `(i32) -> (i32)` |
| `hS8M` | func | 1534 | `(i32 i32) -> (i32)` |
| `iSEu` | func | 3412 | `(i32 i32 i32 i32) -> ()` |
| `Nid2` | func | 3388 | `() -> (i32 i32)` |
| `pAM9` | func | 464 | `(i32 f64 i32) -> (i32)` |
| `eRg0` | func | 2762 | `(i32) -> (i32)` |
| `llzz` | func | 3335 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `xJdZ` | func | 1626 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HWXL` | func | 1537 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `iLsp` | func | 2600 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `eH1l` | func | 1578 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Pb3m` | func | 3476 | `(i32 i32 i32) -> ()` |
| `Iq3W` | func | 1357 | `(i32 i32 i32) -> ()` |
| `xolL` | func | 1934 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `F3eQ` | func | 757 | `(i32) -> (i32)` |
| `QF4V` | func | 1709 | `(i32 i32 i32 i32) -> (i32)` |
| `cCHZ` | func | 1008 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MvS8` | func | 3373 | `(i32) -> (i32 i32)` |
| `TrDa` | func | 1793 | `(i32) -> ()` |
| `RfQ3` | func | 1209 | `(i32 i32) -> ()` |
| `cWBs` | func | 3369 | `(i32) -> (i32 i32)` |
| `E51a` | func | 3484 | `() -> ()` |
| `vR6w` | func | 2551 | `(i32 i32) -> ()` |
| `gpkR` | func | 3533 | `() -> (f64)` |
| `kzJ9` | func | 2766 | `(i32) -> (i32)` |
| `vzpc` | func | 2284 | `(i32 i32) -> ()` |
| `iALF` | func | 1639 | `(i32 i32) -> (i32)` |
| `lw05` | func | 3386 | `() -> (i32 i32)` |
| `qdHN` | func | 2644 | `(i32 i32) -> (i32)` |
| `NtT5` | func | 1633 | `(i32 i32 i32 i32) -> (i32)` |
| `gWfz` | func | 2897 | `() -> (i32)` |
| `ZiOT` | func | 3293 | `() -> ()` |
| `r5KZ` | func | 2741 | `(i32 i32) -> ()` |
| `DxyQ` | func | 1513 | `(i32 f64 f64) -> (i32)` |
| `Ooyu` | func | 1949 | `(i32 i32) -> (i32)` |
| `uAOS` | func | 2742 | `(i32) -> (i32)` |
| `LJOo` | func | 820 | `(i32 i32 i32) -> (i32)` |
| `cFi3` | func | 2708 | `(i32) -> (i32)` |
| `vcOy` | func | 1464 | `(i32 i32 i32) -> (i32)` |
| `dKU6` | func | 2765 | `(i32) -> (i32)` |
| `B8Uk` | func | 2753 | `() -> (i32)` |
| `tTng` | func | 2088 | `(i32 i32) -> (i32)` |
| `HhgY` | func | 2767 | `(i32) -> (i32)` |
| `v4zn` | func | 3359 | `(i32 i32) -> (i32 i32)` |
| `gip4` | func | 2608 | `(i32 i32) -> (i32)` |
| `iWeC` | func | 3372 | `(i32) -> (i32 i32)` |
| `sOvs` | func | 1321 | `(i32 i32 i32 i32) -> (i32)` |
| `QjXF` | func | 2806 | `(i32) -> (i32)` |
| `euEl` | func | 3348 | `(i32 i32 i32) -> (i32 i32)` |
| `NWjA` | func | 1449 | `(i32 i32) -> (i32)` |
| `jGLc` | func | 3494 | `(i32) -> ()` |
| `Jf73` | func | 1609 | `(i32 i32 i32 i32) -> ()` |
| `pNiV` | func | 2780 | `(i32 i32) -> ()` |
| `AGVG` | func | 2758 | `(i32) -> (f64)` |
| `BVuE` | func | 3483 | `(i32) -> ()` |
| `FmKU` | func | 2155 | `(i32) -> (i32)` |
| `Qas8` | func | 2807 | `(i32 i32) -> ()` |
| `fUfD` | func | 2759 | `(i32) -> (i32)` |
| `tCuv` | func | 2657 | `(i32 i32 i32 i32) -> (i32)` |
| `Vgiz` | func | 2784 | `(i32 i32) -> ()` |
| `flYY` | func | 2764 | `(i32) -> (i32)` |
| `RHAX` | func | 1733 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `olit` | func | 2218 | `(i32 i32) -> ()` |
| `D7ay` | global | 1 | `` |
| `B2PB` | func | 2782 | `(i32) -> (i32)` |
| `l2ll` | func | 3421 | `(i32 i32) -> ()` |
| `nGPL` | func | 2688 | `(i32) -> (i32)` |
| `Ih3s` | func | 618 | `(i32 i32 i32) -> (i32)` |
| `Upsj` | func | 3551 | `() -> (i32)` |
| `XhTC` | func | 1208 | `(i32 i32) -> (i32)` |
| `Rkyx` | func | 1320 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `RDlj` | func | 2982 | `(i32 i32 i32) -> (i32)` |
| `TkzJ` | func | 2778 | `(i32 i32 i32) -> (i32)` |
| `NgWb` | func | 3128 | `(i32) -> (i32)` |
| `Od8s` | func | 1397 | `(i32) -> (i32)` |
| `zctB` | func | 2399 | `(i32 i32) -> (i32)` |
| `VCz3` | func | 1672 | `(i32 i32 i32 i32) -> ()` |
| `OfDk` | func | 2785 | `(i32) -> (i32)` |
| `NzXT` | func | 3355 | `(i32 i32) -> (i32 i32)` |
| `EPWg` | func | 2794 | `(i32) -> (i32)` |
| `lilh` | func | 2285 | `(i32 i32) -> (i32)` |
| `jYXb` | func | 3356 | `(i32 i32) -> (i32 i32)` |
| `zCV4` | func | 2244 | `(i32 f64) -> (i32)` |
| `OLCI` | func | 2481 | `(i32 f64) -> (i32)` |
| `tusW` | func | 2841 | `(i32 i32) -> ()` |
| `Z4Wu` | func | 3553 | `() -> (i32)` |
| `LUcm` | func | 2606 | `(i32 i32) -> (i32)` |
| `Faa3` | func | 3420 | `(i32 i32 i32) -> ()` |
| `pdzc` | func | 2781 | `(i32 i32) -> ()` |
| `ozfo` | func | 2581 | `(i32 i32 i32 i32) -> ()` |
| `pF7d` | func | 1586 | `(i32) -> (i32)` |
| `B0ep` | func | 3096 | `(i32) -> (i32)` |
| `T3jI` | func | 2520 | `(i32 i32) -> ()` |
| `bORa` | func | 2009 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `P0GA` | func | 3313 | `(i32 i32) -> (i32)` |
| `sfKz` | func | 2805 | `(i32) -> (i32)` |
| `jArm` | func | 1405 | `(i32) -> (i32)` |
| `M81K` | func | 2776 | `(i32 i32) -> ()` |
| `SFTD` | func | 2804 | `(i32) -> (i32)` |
| `WX5r` | func | 1758 | `(i32 i32) -> ()` |
| `vXAB` | func | 1416 | `(i32) -> ()` |
| `D3q8` | func | 2456 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `M9Wd` | func | 3358 | `(i32 i32) -> (i32 i32)` |
| `REeV` | func | 3539 | `(i32) -> ()` |
| `bfif` | func | 1656 | `(i32 i32) -> (i32)` |
| `ZcA5` | func | 3349 | `(i32 i32 i32) -> (i32 i32)` |
| `GGn6` | func | 2175 | `(i32) -> (i32)` |
| `ieoS` | func | 1883 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `DC0M` | func | 2896 | `(i32 i32) -> ()` |
| `vz7N` | func | 2068 | `(i32 i32 f64 f64 f64) -> ()` |
| `bgM9` | func | 2019 | `() -> (i32)` |
| `Y4NE` | func | 3360 | `(i32 i32) -> (i32 i32)` |
| `OTH8` | func | 2043 | `(i32 i32 i32 i32) -> (i32)` |
| `XpgJ` | func | 2777 | `(i32) -> ()` |
| `HmwI` | func | 2176 | `(i32 i32 i32 i32) -> ()` |
| `IzOU` | func | 2874 | `(i32) -> ()` |
| `SgIT` | func | 2430 | `(i32 i32) -> (i32)` |
| `cDnS` | func | 2763 | `(i32) -> (i32)` |
| `HgXL` | func | 1746 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `NPMl` | func | 1808 | `(i32 i32 i32 i32) -> (i32)` |
| `VRan` | func | 2547 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `jO1J` | func | 3103 | `(i32) -> (i32)` |
| `GvCY` | func | 981 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `aziY` | func | 2075 | `(i32 i32) -> ()` |
| `KuT0` | func | 2796 | `(i32 i32) -> (i32)` |
| `RzFv` | func | 3361 | `(i32 i32) -> (i32 i32)` |
| `OEir` | func | 2026 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `tjFq` | func | 920 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `scnk` | func | 2607 | `(i32 i32) -> (i32)` |
| `unSM` | func | 3372 | `(i32) -> (i32 i32)` |
| `q3B4` | func | 2095 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `W4s6` | func | 2783 | `(i32) -> (i32)` |
| `iiuT` | func | 3567 | `() -> (i32)` |
| `Qyo0` | func | 966 | `(i32 i32) -> (i32)` |
| `aP1W` | func | 3371 | `(i32) -> (i32 i32)` |
| `w84K` | func | 3326 | `(i32 i32) -> ()` |
| `MO36` | func | 1673 | `(i32 f64) -> (f64)` |
| `cd6U` | global | 2 | `` |
| `X4wx` | func | 798 | `(i32 i32 i32 i32) -> (i32)` |
| `AwEX` | func | 2664 | `(i32) -> (f64)` |
| `Kd1s` | func | 3117 | `(i32) -> (i32)` |
| `DH2j` | func | 720 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 810 · max 810
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3225360, `i32` = i32.const 3226132

## Functions

- 3,273 bodies · 4,547,746 code bytes · avg 1.4 KB
- instruction scan: 3,273 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 171 |
| <= 64 bytes | 121 |
| <= 128 bytes | 277 |
| <= 256 bytes | 427 |
| <= 512 bytes | 775 |
| <= 1024 bytes | 658 |
| <= 2048 bytes | 463 |
| <= 4096 bytes | 199 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 38 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 198,925 | 90,036 | local.get×26514, i32.const×9929, i32.load×5676, local.set×4930, local.tee×4653 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 108,998 | 52,669 | local.get×14847, i32.const×6206, i32.add×3103, local.set×2970, i32.load×2920 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 139 | 75,771 | 34,509 | local.get×9970, i32.const×4305, local.set×1900, i32.add×1728, i32.load×1616 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 21,088 | 9,959 | local.get×2481, i32.load×1289, local.tee×1049, i32.const×972, end×704 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,356 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32) -> (i32)` | 157 | 42,439 | 19,408 | local.get×5511, i32.const×2161, local.set×1046, br_if×1039, i32.load×966 |
| 20 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 25 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 87 | 18,736 | 7,016 | local.get×2390, i32.const×966, i64.store×700, i32.store×594, i64.const×559 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,538 | 13,883 | local.get×4076, i32.const×1807, i32.load×912, local.set×808, i32.add×698 |
| 216 | `(i32 i32) -> ()` | 10 | 38,822 | 18,759 | local.get×6655, i32.load×1840, i32.const×1378, end×1192, i32.add×1062 |
| 242 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 797 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1784 | `(i32 i32) -> (i32)` | 179 | 56,157 | 20,260 | local.get×6741, i32.const×2637, i64.store×1993, i64.const×1112, i64.load×1096 |
| 2234 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2922 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3218 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3238 | `(i32 i32) -> ()` | 157 | 34,761 | 15,470 | local.get×4371, i32.const×1994, local.set×838, local.tee×738, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
mesh-3184000007f-low-strict-model-Placedmesh-1003080000007f-low-strict-model-Placedmesh-10030800040077-low-strict-model-Placedmesh-1003084000007f-low-strict-model-Placedmesh-10030840040077-low-strict-
terrain-single-lit-packed-tex-low-strict-terrainterrain-single-lit-packed-rest-inst-low-strict-terrainterrain-single-lit-packed-inst-low-strict-terrainterrain-single-test-packed-tex-low-strict-terrain
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
terrain-atlasn-anim-lit-packed-tex-low-strict-terrainterrain-atlasn-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasn-anim-lit-packed-inst-low-strict-terrainterrain-atlasn-anim-test-packed-te
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 607,307 |
| `i32.const` | 255,704 |
| `local.tee` | 109,980 |
| `local.set` | 106,935 |
| `i32.load` | 104,707 |
| `i32.add` | 98,173 |
| `end` | 89,696 |
| `br_if` | 73,191 |
| `i32.store` | 52,365 |
| `block` | 42,098 |
| `i64.store` | 36,800 |
| `i64.const` | 36,069 |
| `if` | 34,402 |
| `call` | 33,774 |
| `i64.load` | 27,333 |
| `i32.sub` | 26,940 |
| `br` | 26,331 |
| `i32.eqz` | 22,491 |
| `i32.and` | 19,118 |
| `select` | 18,638 |
| `i32.load8_u` | 18,452 |
| `i32.ne` | 18,170 |
| `i32.shl` | 18,041 |
| `i32.eq` | 16,163 |
| `i32.store8` | 14,518 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,273/3,273 (degraded: 0)
