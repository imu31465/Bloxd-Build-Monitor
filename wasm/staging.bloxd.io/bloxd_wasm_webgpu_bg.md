# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `hvkwon.28d2233f` · analyzed 2026-12-10T19:50:43+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.5c79a28ad20b8a9d0bd5.wasm
> 5,800,113 bytes (5.5 MB) · sha256 `285bce5eb2472943…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `aeb41f22246fd8d1.13019` → `b3d6b34c7aba670f.13019` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,299 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,591,392 (4.4 MB) |
| Total local variables | 35,286 |
| Instructions (scanable bodies) | 2,148,244 |
| Data segments / bytes | 3,974 / 1,157,459 |
| Element segments / entries | 1 / 890 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `b3d6b34c7aba670f.13019` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,643 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,362 | 3299 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,787 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,597,441 | 3299 |
| 11 | data | 1,189,617 | 3974 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `uoPi.Yn8A` | memory | `[128..14648]` |
| 0 | `uoPi.WIs1` | func | `(i32) -> (i32)` |
| 1 | `uoPi.OvKe` | func | `(i32) -> (f64)` |
| 2 | `uoPi.yLIa` | func | `(i32) -> (i32)` |
| 3 | `uoPi.UHLM` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `uoPi.fuGg` | func | `(i32) -> (i32)` |
| 5 | `uoPi.XbEq` | func | `(i32) -> ()` |
| 6 | `uoPi.wF0E` | func | `(i32 i32) -> ()` |
| 7 | `uoPi.rsrY` | func | `(i32 i32) -> ()` |
| 8 | `uoPi.aNyG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `uoPi.gJ1C` | func | `(i32 i32) -> (i32)` |
| 10 | `uoPi.bYwH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `uoPi.duGx` | func | `(i32 i32) -> (i32)` |
| 12 | `uoPi.y2y1` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `uoPi.P6Op` | func | `(i32) -> (i32)` |
| 14 | `uoPi.rd8c` | func | `(i32 i32) -> (i32)` |
| 15 | `uoPi.URWf` | func | `(i32 i32) -> (i32)` |
| 16 | `uoPi.QeXy` | func | `(i32 i32) -> ()` |
| 17 | `uoPi.tuI9` | func | `(i32) -> (i32)` |
| 18 | `uoPi.oX0c` | func | `(i32) -> (i32)` |
| 19 | `uoPi.rEib` | func | `(i32) -> (i32)` |
| 20 | `uoPi.u1VT` | func | `(i32 i32) -> (i32)` |
| 21 | `uoPi.sAPJ` | func | `(i32 i32 i32) -> ()` |
| 22 | `uoPi.SOcT` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `uoPi.Mrze` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `uoPi.H9Za` | func | `(i32) -> (i32)` |
| 25 | `uoPi.Rg59` | func | `(i32) -> (i32)` |
| 26 | `uoPi.zGyD` | func | `(i32) -> (i32)` |
| 27 | `uoPi.vG6F` | func | `(i32) -> (i32)` |
| 28 | `uoPi.yJWk` | func | `(i32) -> (i32)` |
| 29 | `uoPi.T2iY` | func | `(i32) -> (i32)` |
| 30 | `uoPi.UyO4` | func | `() -> (i32)` |
| 31 | `uoPi.sInx` | func | `(i32 i32 i32) -> ()` |
| 32 | `uoPi.xwdE` | func | `(i32 i32) -> (i32)` |
| 33 | `uoPi.w6dK` | func | `(i32) -> (i32)` |
| 34 | `uoPi.H5Wz` | func | `(i32) -> (i32)` |
| 35 | `uoPi.ZUSZ` | func | `(i32) -> ()` |
| 36 | `uoPi.VOqD` | func | `(i32) -> (i32)` |
| 37 | `uoPi.pG2a` | func | `(i32) -> (i32)` |
| 38 | `uoPi.ntp6` | func | `(i32) -> ()` |
| 39 | `uoPi.cA77` | func | `(i32 i32) -> (i32)` |
| 40 | `uoPi.JLBn` | func | `(i32 i32) -> ()` |
| 41 | `uoPi.GX9T` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `uoPi.U71o` | func | `(i32) -> ()` |
| 43 | `uoPi.RXjz` | func | `(i32) -> ()` |
| 44 | `uoPi.l5Yi` | func | `() -> (i32)` |
| 45 | `uoPi.fvIt` | func | `(i32 i32) -> (i32)` |
| 46 | `uoPi.YWt3` | func | `(i32 i32) -> (i32)` |
| 47 | `uoPi.SlKF` | func | `(i32) -> (i32)` |
| 48 | `uoPi.lm57` | func | `(i32) -> (i32)` |
| 49 | `uoPi.nyIS` | func | `(i32) -> (i32)` |
| 50 | `uoPi.UWrR` | func | `(i32 i32) -> ()` |
| 51 | `uoPi.IQ8b` | func | `(i32) -> (i32)` |
| 52 | `uoPi.AiLX` | func | `(i32) -> ()` |
| 53 | `uoPi.hBFL` | func | `(i32 i32) -> (i32)` |
| 54 | `uoPi.RbZi` | func | `(i32) -> (i32)` |
| 55 | `uoPi.ObM4` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `uoPi.P7AT` | func | `(i32) -> (i32)` |
| 57 | `uoPi.AeTJ` | func | `(i32 i32) -> ()` |
| 58 | `uoPi.Q4HQ` | func | `(i32 i32) -> (i32)` |
| 59 | `uoPi.b1vm` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `uoPi.kkx4` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `uoPi.zSNh` | func | `(i32) -> ()` |
| 62 | `uoPi.aBee` | func | `(i32 i32 i32) -> ()` |
| 63 | `uoPi.Ud62` | func | `(i32 i32) -> ()` |
| 64 | `uoPi.MP4t` | func | `(i32) -> (i32)` |
| 65 | `uoPi.SEZU` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `uoPi.q2V8` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `uoPi.LNBo` | func | `(i32) -> ()` |
| 68 | `uoPi.b5Ut` | func | `(i32 i32 i32) -> ()` |
| 69 | `uoPi.o9H2` | func | `(i32 i32) -> ()` |
| 70 | `uoPi.xIcY` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 71 | `uoPi.a0Dd` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 72 | `uoPi.sMS2` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `uoPi.CbPk` | func | `(i32 i32 f64) -> ()` |
| 74 | `uoPi.dQ85` | func | `(i32) -> (i32)` |
| 75 | `uoPi.NIk9` | func | `(i32 i32) -> ()` |
| 76 | `uoPi.yqdr` | func | `(i32 i32 i32) -> ()` |
| 77 | `uoPi.ds4X` | func | `(i32 i32 i32 i32) -> ()` |
| 78 | `uoPi.Zx9Y` | func | `(i32 i32) -> ()` |
| 79 | `uoPi.pteg` | func | `(i32 i32 i32) -> ()` |
| 80 | `uoPi.WvPH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 81 | `uoPi.BroZ` | func | `(i32) -> ()` |
| 82 | `uoPi.RPZY` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 83 | `uoPi.SDiT` | func | `(i32 i32 i32) -> ()` |
| 84 | `uoPi.Qzpj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `uoPi.e0TN` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `uoPi.HeoX` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 87 | `uoPi.MP5G` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 88 | `uoPi.iL0v` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `uoPi.Tjwg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 90 | `uoPi.PHD5` | func | `(i32 i32 i32) -> ()` |
| 91 | `uoPi.yVZ1` | func | `(i32) -> ()` |
| 92 | `uoPi.iznS` | func | `(i32) -> (i32)` |
| 93 | `uoPi.aa75` | func | `(i32 i32) -> (i32)` |
| 94 | `uoPi.iipa` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `uoPi.Ztsj` | func | `(i32 i32 i32) -> ()` |
| 96 | `uoPi.t31T` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `uoPi.KeIp` | func | `() -> (f64)` |
| 98 | `uoPi.I855` | func | `() -> (f64)` |
| 99 | `uoPi.nMbH` | func | `(i32 i32) -> ()` |
| 100 | `uoPi.vrW0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `uoPi.fOOg` | func | `(i32) -> (i32)` |
| 102 | `uoPi.Bidx` | func | `(i32) -> (i32)` |
| 103 | `uoPi.cP5c` | func | `(i32) -> (i32)` |
| 104 | `uoPi.cNC9` | func | `() -> (i32)` |
| 105 | `uoPi.K2Fs` | func | `() -> (i32)` |
| 106 | `uoPi.DOGQ` | func | `() -> (i32)` |
| 107 | `uoPi.h2nA` | func | `() -> (i32)` |
| 108 | `uoPi.C26F` | func | `(i32 i32) -> (i32)` |
| 109 | `uoPi.lNWo` | func | `(i32) -> ()` |
| 110 | `uoPi.btpu` | func | `(i32 i32) -> (i32)` |
| 111 | `uoPi.XGza` | func | `(i32) -> (i32)` |
| 112 | `uoPi.Vi6B` | func | `() -> (f64)` |
| 113 | `uoPi.zC3g` | func | `(i32 i32) -> (i32)` |
| 114 | `uoPi.D3Zm` | func | `(i32) -> (i32)` |
| 115 | `uoPi.ahib` | func | `(i32 i32) -> ()` |
| 116 | `uoPi.MOOJ` | func | `(i32 i32) -> ()` |
| 117 | `uoPi.Z53a` | func | `(i32 i32) -> ()` |
| 118 | `uoPi.UHE6` | func | `(i32 f32) -> ()` |
| 119 | `uoPi.UB6N` | func | `(i32 f32) -> ()` |
| 120 | `uoPi.GQ3P` | func | `(i32 i32) -> ()` |
| 121 | `uoPi.HRW4` | func | `(i32 i32) -> ()` |
| 122 | `uoPi.FVLl` | func | `(i32 i32) -> ()` |
| 123 | `uoPi.bMYO` | func | `(i32 i32) -> ()` |
| 124 | `uoPi.YCbv` | func | `(i32 i32 i32) -> ()` |
| 125 | `uoPi.Cl5M` | func | `(i32 i32) -> (i32)` |
| 126 | `uoPi.JhWb` | func | `(i32 i32) -> (i32)` |
| 127 | `uoPi.OJg3` | func | `(i32 i32) -> ()` |
| 128 | `uoPi.xkiF` | func | `(i32 i32) -> ()` |
| 129 | `uoPi.tk9Z` | func | `(i32 i32) -> ()` |
| 130 | `uoPi.YWuT` | func | `(i32 i32) -> ()` |
| 131 | `uoPi.zzrG` | func | `(i32 f64) -> ()` |
| 132 | `uoPi.FtsY` | func | `(i32 f64) -> ()` |
| 133 | `uoPi.ID3O` | func | `(i32 i32) -> ()` |
| 134 | `uoPi.PFjP` | func | `(i32 i32 i32) -> ()` |
| 135 | `uoPi.zzL8` | func | `(i32 i32) -> ()` |
| 136 | `uoPi.gI1J` | func | `(i32 i32) -> (i32)` |
| 137 | `uoPi.iXQw` | func | `(i32 i32 i32) -> ()` |
| 138 | `uoPi.JC1A` | func | `(i32 i32 i32) -> ()` |
| 139 | `uoPi.vu3e` | func | `(i32 i32) -> (i32)` |
| 140 | `uoPi.JNKO` | func | `(i32 i32) -> (i32)` |
| 141 | `uoPi.H0rN` | func | `(i32 i32 i32) -> ()` |
| 142 | `uoPi.SobI` | func | `(i32 i32 i32) -> ()` |
| 143 | `uoPi.O8HN` | func | `(i32 i32) -> (i32)` |
| 144 | `uoPi.x7ix` | func | `(i32) -> (i32)` |
| 145 | `uoPi.pJaq` | func | `(i32) -> (i32)` |
| 146 | `uoPi.L3Yz` | func | `(i32 i32) -> ()` |
| 147 | `uoPi.Syzc` | func | `(i32 i32) -> ()` |
| 148 | `uoPi.rR9D` | func | `(i32 i32) -> ()` |
| 149 | `uoPi.rPFd` | func | `(i32 i32) -> ()` |
| 150 | `uoPi.LBdu` | func | `(i32 i32) -> ()` |
| 151 | `uoPi.UaC5` | func | `(i32 i32) -> ()` |
| 152 | `uoPi.hb3t` | func | `(i32 i32) -> ()` |
| 153 | `uoPi.gAV1` | func | `(i32 f64) -> ()` |
| 154 | `uoPi.YwFj` | func | `(i32 i32) -> ()` |
| 155 | `uoPi.Yz1f` | func | `(i32 i32) -> ()` |
| 156 | `uoPi.QiMo` | func | `(i32 i32) -> ()` |
| 157 | `uoPi.bN0X` | func | `(i32 i32) -> ()` |
| 158 | `uoPi.PvsH` | func | `(i32 i32) -> ()` |
| 159 | `uoPi.HmkQ` | func | `(i32 i32) -> ()` |
| 160 | `uoPi.VkdR` | func | `(i32 i32) -> ()` |
| 161 | `uoPi.RizU` | func | `(i32 i32) -> ()` |
| 162 | `uoPi.O9RY` | func | `(i32 i32) -> ()` |
| 163 | `uoPi.rhCY` | func | `(i32 i32 i32) -> ()` |
| 164 | `uoPi.w0qf` | func | `(i32 i32 i32) -> ()` |
| 165 | `uoPi.iwUJ` | func | `(i32 i32) -> (i32)` |
| 166 | `uoPi.vmk1` | func | `(i32 i32) -> ()` |
| 167 | `uoPi.mHpP` | func | `(i32 i32) -> ()` |
| 168 | `uoPi.ojM6` | func | `(i32 f64) -> ()` |
| 169 | `uoPi.FGEQ` | func | `(i32 i32) -> ()` |
| 170 | `uoPi.k67T` | func | `(i32 i32) -> ()` |
| 171 | `uoPi.n9zs` | func | `(i32 i32) -> ()` |
| 172 | `uoPi.GtE9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `uoPi.XcSy` | func | `(i32 f64) -> ()` |
| 174 | `uoPi.fCgT` | func | `(i32 f64) -> ()` |
| 175 | `uoPi.XccU` | func | `(i32 f64) -> ()` |
| 176 | `uoPi.Cilx` | func | `(i32 f64) -> ()` |
| 177 | `uoPi.P6wM` | func | `(i32 i32) -> ()` |
| 178 | `uoPi.Fa6E` | func | `(i32 i32) -> ()` |
| 179 | `uoPi.ZB4F` | func | `(i32 i32) -> ()` |
| 180 | `uoPi.CGGD` | func | `(i32 i32) -> ()` |
| 181 | `uoPi.Cgue` | func | `(i32 i32) -> ()` |
| 182 | `uoPi.LLuZ` | func | `(i32 i32 i32) -> ()` |
| 183 | `uoPi.txm0` | func | `(i32 i32) -> ()` |
| 184 | `uoPi.SQ57` | func | `(i32 f32) -> ()` |
| 185 | `uoPi.IF2B` | func | `(i32 i32) -> ()` |
| 186 | `uoPi.jVhm` | func | `(i32 i32) -> ()` |
| 187 | `uoPi.LKkS` | func | `(i32 i32) -> ()` |
| 188 | `uoPi.Zm5P` | func | `(i32 i32) -> ()` |
| 189 | `uoPi.kD7b` | func | `(i32 i32) -> ()` |
| 190 | `uoPi.BZUT` | func | `(i32 i32) -> ()` |
| 191 | `uoPi.Gra9` | func | `(i32 i32) -> ()` |
| 192 | `uoPi.rfMs` | func | `(i32 i32) -> ()` |
| 193 | `uoPi.UNRn` | func | `(i32 i32) -> ()` |
| 194 | `uoPi.GtUm` | func | `(i32 i32) -> ()` |
| 195 | `uoPi.jhPD` | func | `(i32 i32) -> ()` |
| 196 | `uoPi.PYbP` | func | `(i32 i32) -> ()` |
| 197 | `uoPi.WYWL` | func | `(i32 i32) -> (i32)` |
| 198 | `uoPi.ZlOG` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `uoPi.Smq1` | func | `(i32 i32) -> ()` |
| 200 | `uoPi.dMns` | func | `(i32 i32 i32) -> ()` |
| 201 | `uoPi.HpDR` | func | `(i32 i32) -> (i32)` |
| 202 | `uoPi.cMfz` | func | `(i32) -> (i32)` |
| 203 | `uoPi.BLYb` | func | `(i32 i32) -> ()` |
| 204 | `uoPi.Ua7a` | func | `(i32 i32) -> ()` |
| 205 | `uoPi.fc6e` | func | `(i32 i32) -> ()` |
| 206 | `uoPi.UTv3` | func | `(i32 i32) -> ()` |
| 207 | `uoPi.AucF` | func | `(i32 i32) -> ()` |
| 208 | `uoPi.zWIF` | func | `(i32 i32) -> ()` |
| 209 | `uoPi.cx1H` | func | `(i32 i32) -> ()` |
| 210 | `uoPi.PzPZ` | func | `(i32 i32) -> ()` |
| 211 | `uoPi.lRG1` | func | `(i32) -> (i32)` |
| 212 | `uoPi.FP0f` | func | `(i32 i32 i32) -> ()` |
| 213 | `uoPi.DCrl` | func | `(i32 i32) -> ()` |
| 214 | `uoPi.F7cO` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `uoPi.y0qj` | func | `(i32 i32) -> ()` |
| 216 | `uoPi.mfTq` | func | `(i32) -> ()` |
| 217 | `uoPi.aTdz` | func | `(i32 i32) -> ()` |
| 218 | `uoPi.cKL7` | func | `(i32) -> (i32)` |
| 219 | `uoPi.o7SV` | func | `(i32 i32 i32) -> ()` |
| 220 | `uoPi.rOVD` | func | `(i32 i32) -> ()` |
| 221 | `uoPi.M4b1` | func | `(i32 i32) -> ()` |
| 222 | `uoPi.usPh` | func | `(i32 i32) -> ()` |
| 223 | `uoPi.Sd7y` | func | `(i32 i32) -> ()` |
| 224 | `uoPi.oA0Y` | func | `(i32 i32) -> (i32)` |
| 225 | `uoPi.b2bL` | func | `(i32 i32) -> ()` |
| 226 | `uoPi.n5eO` | func | `(i32 i32) -> ()` |
| 227 | `uoPi.ISki` | func | `(i32 i32) -> ()` |
| 228 | `uoPi.k6aR` | func | `(i32 i32) -> ()` |
| 229 | `uoPi.vtbA` | func | `(i32 i32) -> ()` |
| 230 | `uoPi.f9o3` | func | `(i32 i32) -> ()` |
| 231 | `uoPi.b6Es` | func | `(i32 i32) -> ()` |
| 232 | `uoPi.DsJm` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `uoPi.jdie` | func | `(i32) -> (i32)` |
| 234 | `uoPi.vzaj` | func | `(i32) -> ()` |
| 235 | `uoPi.n4BA` | func | `(i32 f64) -> ()` |
| 236 | `uoPi.BSyi` | func | `(i32 i32) -> ()` |
| 237 | `uoPi.SXcK` | func | `(i32 i32) -> ()` |
| 238 | `uoPi.IbIV` | func | `(i32 i32 i32) -> ()` |
| 239 | `uoPi.aJYK` | func | `(i32 i32) -> (i32)` |
| 240 | `uoPi.uwlH` | func | `(i32 i32) -> ()` |
| 241 | `uoPi.jQoL` | func | `(i32 i32) -> ()` |
| 242 | `uoPi.BKqh` | func | `(i32 i32) -> ()` |
| 243 | `uoPi.MN3Y` | func | `(i32 i32 i32) -> ()` |
| 244 | `uoPi.c1wm` | func | `(i32 i32) -> ()` |
| 245 | `uoPi.Viot` | func | `(i32 i32) -> ()` |
| 246 | `uoPi.KS0f` | func | `(i32 i32) -> ()` |
| 247 | `uoPi.OCEC` | func | `(i32 i32 i32) -> ()` |
| 248 | `uoPi.TL3m` | func | `(i32 i32) -> ()` |
| 249 | `uoPi.dr5f` | func | `(i32 i32) -> ()` |
| 250 | `uoPi.YlpQ` | func | `(i32 i32 i32) -> ()` |
| 251 | `uoPi.NORo` | func | `(i32 i32) -> (i32)` |
| 252 | `uoPi.EuuF` | func | `(i32 i32) -> ()` |
| 253 | `uoPi.UXzf` | func | `(i32 i32 i32) -> ()` |
| 254 | `uoPi.VJcy` | func | `(i32 i32) -> ()` |
| 255 | `uoPi.Hdt4` | func | `(i32 f64) -> ()` |
| 256 | `uoPi.ph22` | func | `(i32 i32) -> ()` |
| 257 | `uoPi.xMqg` | func | `(i32 f64) -> ()` |
| 258 | `uoPi.LpBP` | func | `(i32 i32 i32) -> ()` |
| 259 | `uoPi.M1Hp` | func | `(i32 i32) -> ()` |
| 260 | `uoPi.Ttvo` | func | `(i32 i32 i32) -> ()` |
| 261 | `uoPi.mmK3` | func | `(i32 i32) -> ()` |
| 262 | `uoPi.POjc` | func | `(i32 i32) -> ()` |
| 263 | `uoPi.jxnm` | func | `(i32 i32) -> ()` |
| 264 | `uoPi.bC2V` | func | `(i32 i32 i32) -> ()` |
| 265 | `uoPi.Cex1` | func | `(i32 i32) -> ()` |
| 266 | `uoPi.ReY8` | func | `(i32 i32) -> ()` |
| 267 | `uoPi.aqJz` | func | `(i32 i32) -> ()` |
| 268 | `uoPi.C5G0` | func | `(i32 i32) -> ()` |
| 269 | `uoPi.I6ie` | func | `(i32 f32) -> ()` |
| 270 | `uoPi.quFQ` | func | `(i32 f32) -> ()` |
| 271 | `uoPi.CGla` | func | `(i32 i32) -> ()` |
| 272 | `uoPi.vVGN` | func | `(i32 i32) -> ()` |
| 273 | `uoPi.bpW6` | func | `(i32 i32) -> ()` |
| 274 | `uoPi.F7Ri` | func | `(i32 i32) -> ()` |
| 275 | `uoPi.MziX` | func | `(i32 i32) -> ()` |
| 276 | `uoPi.fDcJ` | func | `(i32 i32) -> ()` |
| 277 | `uoPi.Bich` | func | `(i32 i32) -> ()` |
| 278 | `uoPi.T0iX` | func | `(i32 i32) -> ()` |
| 279 | `uoPi.GUhk` | func | `(i32 i32) -> ()` |
| 280 | `uoPi.QjRd` | func | `(i32 i32) -> ()` |
| 281 | `uoPi.q8K9` | func | `(i32 i32) -> ()` |
| 282 | `uoPi.zTKT` | func | `(i32 i32) -> ()` |
| 283 | `uoPi.cz2J` | func | `(i32 i32) -> ()` |
| 284 | `uoPi.XPEE` | func | `(i32 i32) -> ()` |
| 285 | `uoPi.AQv3` | func | `(i32 i32) -> ()` |
| 286 | `uoPi.rrAf` | func | `(i32 i32) -> ()` |
| 287 | `uoPi.YI1S` | func | `(i32 i32) -> ()` |
| 288 | `uoPi.Uf9D` | func | `(i32 i32) -> ()` |
| 289 | `uoPi.BgeF` | func | `(i32 i32 i32) -> ()` |
| 290 | `uoPi.E552` | func | `(i32 i32 i32) -> ()` |
| 291 | `uoPi.AQwf` | func | `(i32 i32) -> ()` |
| 292 | `uoPi.brGE` | func | `(i32 i32) -> ()` |
| 293 | `uoPi.OxQy` | func | `(i32 i32) -> ()` |
| 294 | `uoPi.yLGG` | func | `(i32 i32) -> ()` |
| 295 | `uoPi.TLya` | func | `(i32 i32) -> ()` |
| 296 | `uoPi.BQd5` | func | `(i32 i32) -> ()` |
| 297 | `uoPi.j9C3` | func | `(i32 i32) -> ()` |
| 298 | `uoPi.phUd` | func | `(i32 i32) -> ()` |
| 299 | `uoPi.gWkX` | func | `(i32 i32) -> ()` |
| 300 | `uoPi.xUf2` | func | `(i32 i32) -> ()` |
| 301 | `uoPi.WJnV` | func | `(i32 i32) -> ()` |
| 302 | `uoPi.Tfb3` | func | `(i32 i32) -> (i32)` |
| 303 | `uoPi.RsUP` | func | `(i32 i32) -> ()` |
| 304 | `uoPi.OtH2` | func | `(i32 i32 i32) -> ()` |
| 305 | `uoPi.mXdR` | func | `(i32 i32) -> ()` |
| 306 | `uoPi.A5YQ` | func | `(i32 i32) -> ()` |
| 307 | `uoPi.k07t` | func | `(i32 i32) -> ()` |
| 308 | `uoPi.VHft` | func | `(i32 i32 i32) -> ()` |
| 309 | `uoPi.YGbR` | func | `(i32 i32) -> (i32)` |
| 310 | `uoPi.QKxj` | func | `(i32 i32 i32) -> ()` |
| 311 | `uoPi.VTMB` | func | `(i32 i32 i32) -> ()` |
| 312 | `uoPi.vGqk` | func | `(i32 i32) -> ()` |
| 313 | `uoPi.UFOP` | func | `(i32 i32) -> ()` |
| 314 | `uoPi.bFY5` | func | `(i32 i32) -> ()` |
| 315 | `uoPi.PwKo` | func | `(i32 i32) -> ()` |
| 316 | `uoPi.SF14` | func | `(i32 i32) -> (i32)` |
| 317 | `uoPi.KbV4` | func | `(i32) -> (i32)` |
| 318 | `uoPi.f1Qg` | func | `(i32) -> (i32)` |
| 319 | `uoPi.LGky` | func | `(i32) -> (i32)` |
| 320 | `uoPi.Da6n` | func | `(i32) -> (i32)` |
| 321 | `uoPi.Pt8K` | func | `(i32) -> (i32)` |
| 322 | `uoPi.Pkhk` | func | `(i32) -> (i32)` |
| 323 | `uoPi.RVTp` | func | `(i32) -> (i32)` |
| 324 | `uoPi.pcLw` | func | `(i32) -> (i32)` |
| 325 | `uoPi.Pie7` | func | `(i32) -> (i32)` |
| 326 | `uoPi.wbWb` | func | `(i32) -> (i32)` |
| 327 | `uoPi.ozd3` | func | `(i32) -> (i32)` |
| 328 | `uoPi.RF6r` | func | `(i32) -> (i32)` |
| 329 | `uoPi.bnxS` | func | `(i32) -> (i32)` |
| 330 | `uoPi.xHmK` | func | `(i32) -> (i32)` |
| 331 | `uoPi.p0Pq` | func | `(i32) -> (f64)` |
| 332 | `uoPi.qNKW` | func | `(i32) -> (f64)` |
| 333 | `uoPi.qa79` | func | `(i32) -> (i32)` |
| 334 | `uoPi.Uhtf` | func | `(i32) -> (f64)` |
| 335 | `uoPi.k1oP` | func | `(i32) -> (i32)` |
| 336 | `uoPi.ohTA` | func | `(i32) -> (i32)` |
| 337 | `uoPi.IHPp` | func | `(i32) -> (i32)` |
| 338 | `uoPi.btL2` | func | `(i32) -> (i32)` |
| 339 | `uoPi.EQIa` | func | `(i32) -> (i32)` |
| 340 | `uoPi.qWbO` | func | `(i32) -> (i32)` |
| 341 | `uoPi.dXmO` | func | `(i32) -> (i32)` |
| 342 | `uoPi.cYPR` | func | `(i32) -> (i32)` |
| 343 | `uoPi.Keou` | func | `(i32) -> (i32)` |
| 344 | `uoPi.qvjN` | func | `(i32) -> (i32)` |
| 345 | `uoPi.o2pd` | func | `(i32) -> (i32)` |
| 346 | `uoPi.XGuQ` | func | `(i32) -> (i32)` |
| 347 | `uoPi.y7bS` | func | `(i32) -> (i32)` |
| 348 | `uoPi.nwXL` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `uoPi.bTZS` | func | `() -> (i32)` |
| 350 | `uoPi.uwWS` | func | `(i32 i32) -> ()` |
| 351 | `uoPi.DStx` | func | `(i32 i32 i32) -> ()` |
| 352 | `uoPi.ODr5` | func | `(i32 i32 i32) -> ()` |
| 353 | `uoPi.PHBp` | func | `(i32 i32) -> (i32)` |
| 354 | `uoPi.swNl` | func | `(i32) -> (i32)` |
| 355 | `uoPi.KMHz` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `uoPi.DJCv` | func | `(i32) -> ()` |
| 357 | `uoPi.A5gm` | func | `(i32) -> (i32)` |
| 358 | `uoPi.xPWc` | func | `(i32 i32) -> ()` |
| 359 | `uoPi.XsKJ` | func | `(i32) -> (i32)` |
| 360 | `uoPi.Cfnu` | func | `(i32) -> (i32)` |
| 361 | `uoPi.GWej` | func | `(i32) -> (i32)` |
| 362 | `uoPi.VkeP` | func | `(i32) -> (i32)` |
| 363 | `uoPi.GuSN` | func | `(i32) -> (i32)` |
| 364 | `uoPi.uQJt` | func | `(i32 i32) -> ()` |
| 365 | `uoPi.Wcj8` | func | `(i32 i32) -> ()` |
| 366 | `uoPi.MAAO` | func | `(i32 i32) -> ()` |
| 367 | `uoPi.pduH` | func | `(i32 i32) -> ()` |
| 368 | `uoPi.H63U` | func | `(i32 i32) -> ()` |
| 369 | `uoPi.PUOD` | func | `(i32 i32) -> ()` |
| 370 | `uoPi.dswV` | func | `(i32 i32) -> ()` |
| 371 | `uoPi.y8UZ` | func | `(i32 i32 i32) -> ()` |
| 372 | `uoPi.PPys` | func | `(i32 i32) -> ()` |
| 373 | `uoPi.dA3l` | func | `(i32 i32) -> (i32)` |
| 374 | `uoPi.XKa8` | func | `(i32) -> (i32)` |
| 375 | `uoPi.IaUm` | func | `(i32) -> (i32)` |
| 376 | `uoPi.WTZN` | func | `(i32 i32) -> ()` |
| 377 | `uoPi.ZvJW` | func | `(i32) -> (i32)` |
| 378 | `uoPi.Nfl6` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `uoPi.PM3z` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `uoPi.HfWT` | func | `(i32 i32) -> ()` |
| 381 | `uoPi.Wgmk` | func | `(i32) -> (i32)` |
| 382 | `uoPi.CI0J` | func | `(i32) -> (i32)` |
| 383 | `uoPi.B1bH` | func | `(i32) -> (i32)` |
| 384 | `uoPi.kMzy` | func | `(i32) -> (i32)` |
| 385 | `uoPi.HesS` | func | `(i32) -> (i32)` |
| 386 | `uoPi.vJnH` | func | `(i32) -> (i32)` |
| 387 | `uoPi.FBJP` | func | `(i32 i32) -> ()` |
| 388 | `uoPi.HYKu` | func | `(i32 i32) -> (i32)` |
| 389 | `uoPi.dv7m` | func | `(i32 i32) -> (i32)` |
| 390 | `uoPi.a3QK` | func | `(i32 i32) -> (i32)` |
| 391 | `uoPi.hH4z` | func | `(i32 i32) -> (i32)` |
| 392 | `uoPi.SjAF` | func | `(i32 i32) -> (i32)` |
| 393 | `uoPi.vZJx` | func | `(i32 i32) -> (i32)` |
| 394 | `uoPi.fiGX` | func | `(f64) -> (i32)` |
| 395 | `uoPi.SUml` | func | `(i32 i32) -> (i32)` |
| 396 | `uoPi.NGvr` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `orD1` | func | 2811 | `(i32) -> (i32)` |
| `sXcF` | func | 2883 | `(i32) -> (i32)` |
| `Nigv` | func | 3559 | `() -> (i32)` |
| `hxFO` | func | 828 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TnA6` | func | 3683 | `() -> (i32)` |
| `xBy9` | func | 2954 | `() -> (i32)` |
| `Ahbj` | func | 2886 | `(i32) -> (i32)` |
| `E9mF` | func | 3478 | `(i32) -> (i32 i32)` |
| `Yzqh` | func | 2884 | `(i32) -> (i32)` |
| `HFWY` | func | 2885 | `(i32 i32) -> ()` |
| `EroV` | func | 3195 | `(i32) -> (i32)` |
| `XSE9` | func | 1868 | `(i32 f64 f64 f64) -> (i32)` |
| `JqVe` | func | 3404 | `() -> ()` |
| `xAcl` | func | 1760 | `(i32 i32) -> (i32)` |
| `ykSe` | func | 3465 | `(i32 i32) -> (i32 i32)` |
| `MzNy` | func | 3483 | `(i32) -> (i32 i32)` |
| `AD7W` | func | 813 | `(i32 i32) -> (i32)` |
| `lfcn` | func | 3468 | `(i32 i32) -> (i32 i32)` |
| `sWCq` | func | 2185 | `(i32 i32) -> (i32)` |
| `fJJU` | func | 705 | `(i32 i32 i32) -> (i32)` |
| `EBNC` | func | 2192 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `r1pN` | func | 1048 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Buji` | global | 1 | `` |
| `v0er` | func | 1430 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `rs4h` | func | 2740 | `(i32 i32) -> (i32)` |
| `RCOC` | func | 2612 | `(i32 i32) -> ()` |
| `OknD` | func | 2140 | `(i32 i32 i32 i32) -> (i32)` |
| `C5om` | func | 1069 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `BONu` | func | 2613 | `(i32 f64) -> (i32)` |
| `AlBZ` | func | 3482 | `(i32) -> (i32 i32)` |
| `xck8` | func | 3650 | `() -> (f64)` |
| `c3Iz` | func | 3432 | `(i32 i32 i32 i32) -> (i32)` |
| `O274` | func | 3481 | `(i32) -> (i32 i32)` |
| `QbFK` | func | 2896 | `(i32 i32) -> (i32)` |
| `wQti` | func | 2866 | `(i32) -> (i32)` |
| `yhB4` | func | 1789 | `(i32 i32 i32) -> (i32)` |
| `Fi4R` | func | 2894 | `(i32) -> (i32)` |
| `vqTE` | func | 2971 | `(i32) -> ()` |
| `zrLj` | func | 3530 | `(i32 i32 i32) -> (i32)` |
| `iIM0` | func | 3479 | `(i32) -> (i32 i32)` |
| `lyqp` | func | 1744 | `(i32 i32) -> (i32)` |
| `SViO` | func | 3532 | `(i32 i32 i32) -> ()` |
| `kKIZ` | func | 918 | `(i32 i32 i32) -> (i32)` |
| `lcon` | func | 2904 | `(i32) -> (i32)` |
| `rIsc` | func | 1431 | `(i32 i32 i32 i32) -> (i32)` |
| `TGXv` | func | 1710 | `(i32 i32 i32 i32) -> ()` |
| `T81S` | func | 1678 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `ml2L` | func | 2337 | `(i32 f64) -> (i32)` |
| `wfG9` | func | 3693 | `(i32) -> ()` |
| `y11q` | func | 1624 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Fb1e` | func | 2250 | `(i32) -> (i32)` |
| `HXem` | func | 1485 | `(i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `wHJD` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `cXxK` | func | 2903 | `(i32) -> (i32)` |
| `EBUZ` | func | 1811 | `(i32 i32 i32 i32) -> (i32)` |
| `txhy` | func | 1864 | `(i32 i32) -> ()` |
| `Sjl3` | func | 3084 | `(i32 i32) -> ()` |
| `cpku` | func | 1511 | `(i32) -> (i32)` |
| `redL` | func | 1646 | `(i32 i32) -> (i32)` |
| `VeM3` | func | 2757 | `(i32 i32 i32 i32) -> (i32)` |
| `vFs0` | func | 1567 | `(i32 i32 i32) -> (i32)` |
| `ebUg` | func | 2861 | `(i32) -> (i32)` |
| `EtFr` | func | 2865 | `(i32) -> (i32)` |
| `BB4E` | func | 2166 | `(i32 i32 f64 f64 f64) -> ()` |
| `WD2f` | func | 3601 | `(i32) -> ()` |
| `INgN` | func | 2993 | `() -> (i32)` |
| `zNrG` | func | 1437 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `yhxy` | func | 1731 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rERc` | func | 2679 | `(i32 i32 i32 i32) -> ()` |
| `ehOG` | func | 2879 | `(i32 i32) -> ()` |
| `W4B6` | func | 3470 | `(i32 i32) -> (i32 i32)` |
| `K9Pu` | func | 1618 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `nz1l` | func | 1689 | `(i32) -> (i32)` |
| `oqe9` | func | 1940 | `(i32) -> ()` |
| `QVdL` | func | 856 | `(i32) -> (i32)` |
| `mgQY` | func | 2932 | `(i32 i32) -> ()` |
| `OA0I` | func | 3496 | `() -> (i32 i32)` |
| `AzQ8` | func | 3243 | `(i32) -> ()` |
| `z1xb` | func | 2868 | `(i32) -> (i32)` |
| `amZX` | func | 2400 | `(i32 i32) -> (i32)` |
| `EfXZ` | func | 3603 | `() -> ()` |
| `GPCo` | func | 1738 | `(i32 i32 i32 i32) -> (i32)` |
| `gMid` | func | 2550 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `f0kr` | func | 2860 | `(i32) -> (i32)` |
| `KFUf` | func | 768 | `(i32 i32) -> (i32)` |
| `c6BB` | func | 1502 | `(i32) -> (i32)` |
| `QA8h` | func | 2450 | `(i32) -> (i32)` |
| `Lsh2` | func | 2375 | `(i32 i32) -> ()` |
| `Yxcs` | func | 3438 | `(i32 i32) -> ()` |
| `neyB` | func | 2473 | `(i32 f64) -> (i32)` |
| `Q6UD` | func | 3457 | `(i32 i32 i32) -> (i32 i32)` |
| `gyhy` | func | 2704 | `(i32 i32) -> (i32)` |
| `UBSe` | func | 2173 | `(i32 i32) -> ()` |
| `KswE` | func | 1909 | `(i32 i32 i32 i32) -> (i32)` |
| `dEaf` | func | 2863 | `(i32) -> (i32)` |
| `B5ds` | func | 1983 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `vmmg` | func | 2845 | `(i32 i32) -> ()` |
| `R17j` | func | 1010 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ZrEP` | func | 3469 | `(i32 i32) -> (i32 i32)` |
| `nwex` | func | 2310 | `(i32 i32) -> ()` |
| `R5WY` | func | 1777 | `(i32 i32) -> (i32)` |
| `EQ5a` | func | 3069 | `(i32 i32) -> ()` |
| `lkRj` | func | 2198 | `(i32) -> ()` |
| `clBG` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `KQax` | func | 3471 | `(i32 i32) -> (i32 i32)` |
| `CR8i` | func | 1550 | `(i32) -> ()` |
| `zvN3` | func | 3467 | `(i32 i32) -> (i32 i32)` |
| `uHxe` | func | 2269 | `(i32 i32 i32 i32) -> ()` |
| `XSqJ` | func | 1084 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VpQ5` | func | 2953 | `(i32) -> ()` |
| `kIyv` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `DzQF` | func | 555 | `(i32 f64 i32) -> (i32)` |
| `bFqr` | func | 2895 | `(i32 i32) -> (i32)` |
| `Uh1S` | func | 2119 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `OR15` | func | 3495 | `() -> (i32 i32)` |
| `dtsq` | func | 1776 | `(i32 i32) -> (i32)` |
| `frgu` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `plBX` | func | 1314 | `(i32 i32) -> (i32)` |
| `AQe9` | func | 2846 | `(i32) -> (i32)` |
| `wK9M` | global | 2 | `` |
| `rhUW` | func | 2880 | `(i32) -> ()` |
| `q8US` | func | 3497 | `() -> (i32 i32)` |
| `d76V` | func | 2992 | `(i32 i32) -> ()` |
| `GvK2` | func | 3232 | `(i32) -> (i32)` |
| `n9xD` | func | 2864 | `(i32) -> (i32)` |
| `bZlk` | func | 1619 | `(i32 f64 f64) -> (i32)` |
| `PKbd` | func | 2702 | `(i32 i32) -> (i32)` |
| `ZnvD` | func | 3425 | `(i32 i32) -> (i32)` |
| `wawS` | func | 2032 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BuNG` | func | 1684 | `() -> (i32)` |
| `bIpG` | func | 3656 | `(i32) -> ()` |
| `RvkR` | func | 1779 | `(i32 f64) -> (f64)` |
| `HNAC` | func | 2643 | `(i32 i32) -> ()` |
| `Mo8M` | func | 2788 | `(i32) -> (i32)` |
| `ntsC` | func | 867 | `(i32 i32) -> (i32)` |
| `P4jz` | func | 3521 | `(i32 i32 i32 i32) -> ()` |
| `vaAO` | func | 1378 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gDvN` | func | 3268 | `(i32) -> (i32)` |
| `RDCC` | func | 2111 | `() -> (i32)` |
| `eNFN` | func | 2524 | `(i32 i32) -> (i32)` |
| `e0ED` | func | 3204 | `(i32) -> (i32)` |
| `bso6` | func | 2703 | `(i32 i32) -> (i32)` |
| `Ixly` | func | 2485 | `(i32 i32) -> (i32)` |
| `HsYY` | func | 1525 | `(i32 i32) -> (i32)` |
| `G2yv` | func | 2701 | `(i32 i32) -> (i32)` |
| `Vx14` | func | 3221 | `(i32) -> (i32)` |
| `da5x` | func | 1484 | `(i32 i32 i32) -> (i32)` |
| `hUbl` | func | 2046 | `(i32 i32) -> (i32)` |
| `x8a4` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `QQBR` | func | 2905 | `(i32) -> (i32)` |
| `ec7V` | func | 1463 | `(i32 i32) -> (i32)` |
| `rLvR` | func | 735 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yKwy` | func | 1851 | `(i32 i32) -> (i32)` |
| `UYK1` | func | 2268 | `(i32) -> (i32)` |
| `wcQG` | func | 3655 | `(i32) -> (i32)` |
| `IPp7` | func | 2673 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `GjxI` | func | 3480 | `(i32) -> (i32 i32)` |
| `atY5` | func | 2862 | `(i32) -> (i32)` |
| `wtvK` | func | 1553 | `(i32 i32) -> (i32)` |
| `EvZj` | func | 2354 | `(i32 f64 f64 f64) -> (i32)` |
| `I6iI` | func | 2867 | `(i32) -> (i32)` |
| `Gz7A` | func | 2101 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `OA0N` | func | 896 | `(i32 i32 i32 i32) -> (i32)` |
| `hJbd` | func | 3678 | `(f64) -> (f64)` |
| `yvDF` | func | 3466 | `(i32 i32) -> (i32 i32)` |
| `rlWG` | func | 1049 | `(i32 i32) -> (i32)` |
| `Qphv` | func | 1315 | `(i32 i32) -> ()` |
| `VPec` | func | 2023 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ew8X` | func | 3591 | `(i32 i32 i32) -> ()` |
| `YqZk` | func | 3682 | `() -> (i32)` |
| `gUvQ` | func | 2859 | `(i32) -> (f64)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 891 · max 891
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2372264, `i32` = i32.const 2373188

## Functions

- 3,299 bodies · 4,591,392 code bytes · avg 1.4 KB
- instruction scan: 3,299 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 180 |
| <= 64 bytes | 117 |
| <= 128 bytes | 293 |
| <= 256 bytes | 434 |
| <= 512 bytes | 762 |
| <= 1024 bytes | 673 |
| <= 2048 bytes | 459 |
| <= 4096 bytes | 200 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,836 | 89,814 | local.get×26475, i32.const×9917, i32.load×5726, local.set×4936, local.tee×4623 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 108,483 | 52,384 | local.get×14798, i32.const×6177, i32.add×3116, local.set×2971, i32.load×2906 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 100,396 | 44,623 | local.get×13503, i32.const×5481, local.set×2425, i32.load×2104, i32.add×2046 |
| 3 | `(i32 i32 i32) -> ()` | 67 | 35,400 | 15,797 | local.get×4508, i32.const×2173, i32.load×974, i32.add×731, local.tee×705 |
| 4 | `(i32 i32) -> ()` | 69 | 36,715 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,968 | 19,823 | local.get×5161, i32.const×2297, local.tee×1170, i32.add×1058, local.set×1022 |
| 6 | `(i32 i32) -> ()` | 101 | 32,766 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 28,485 | 13,413 | local.get×3876, i32.const×1663, local.set×799, br_if×581, i32.load×566 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 10 | `(i32) -> ()` | 17 | 21,569 | 10,227 | local.get×2475, i32.load×1198, i32.const×1089, local.tee×1018, end×767 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,062 | 9,045 | local.get×3338, i32.const×1060, i64.store×945, i32.store×708, i64.const×575 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32) -> ()` | 96 | 31,854 | 14,868 | local.get×4485, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 47 | `(i32 i32 i32 i32) -> (i32)` | 171 | 34,586 | 15,480 | local.get×4475, i32.const×1732, local.set×867, i32.load×752, br_if×705 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,008 | 14,584 | local.get×4175, i32.const×2090, i32.add×840, local.set×823, end×645 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 223 | `(i32 i32) -> ()` | 10 | 35,103 | 16,951 | local.get×6006, i32.load×1653, i32.const×1267, end×1073, i32.add×961 |
| 247 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 799 | `(i32 i32 i32 i32) -> ()` | 73 | 31,254 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1027 | `(i32 i32) -> (i32)` | 66 | 24,316 | 9,703 | local.get×2941, i32.const×1195, i64.store×631, local.set×484, i32.load×426 |
| 1788 | `(i32 i32) -> (i32)` | 179 | 54,712 | 19,802 | local.get×6626, i32.const×2548, i64.store×1975, i64.load×1101, i64.const×1089 |
| 2237 | `(i32 i32) -> ()` | 111 | 40,001 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2938 | `(i32 i32) -> ()` | 404 | 143,799 | 64,602 | local.get×18534, i32.const×8072, local.set×3851, i32.load×3149, end×2806 |
| 3241 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3263 | `(i32 i32) -> ()` | 146 | 34,292 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDista
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 615,112 |
| `i32.const` | 258,366 |
| `local.tee` | 112,206 |
| `local.set` | 108,112 |
| `i32.load` | 104,455 |
| `i32.add` | 98,265 |
| `end` | 89,733 |
| `br_if` | 72,301 |
| `i32.store` | 52,517 |
| `block` | 42,044 |
| `i64.store` | 37,908 |
| `i64.const` | 35,700 |
| `call` | 34,543 |
| `if` | 34,459 |
| `i64.load` | 28,140 |
| `i32.sub` | 27,386 |
| `br` | 26,230 |
| `i32.eqz` | 21,812 |
| `select` | 19,404 |
| `i32.and` | 18,735 |
| `i32.load8_u` | 18,497 |
| `i32.shl` | 18,102 |
| `i32.ne` | 17,880 |
| `i32.eq` | 15,821 |
| `i32.store8` | 15,186 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,299/3,299 (degraded: 0)
