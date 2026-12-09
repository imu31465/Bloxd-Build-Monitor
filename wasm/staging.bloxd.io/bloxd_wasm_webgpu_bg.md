# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `pj3onf.6e808522` · analyzed 2026-12-09T10:25:53+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.58cb7e506d531a730120.wasm
> 5,780,975 bytes (5.5 MB) · sha256 `f484c16629c08ff0…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,779,932 → 5,780,975 bytes (+1,043)
- defined functions 3,270 → 3,271
- code bytes 4,572,654 → 4,572,776
- data bytes 1,156,185 → 1,157,103
- name-section module id `30e84ab94294289b.12948` → `255a68e7b6a171af.12949`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,271 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,572,776 (4.4 MB) |
| Total local variables | 34,998 |
| Instructions (scanable bodies) | 2,137,964 |
| Data segments / bytes | 3,969 / 1,157,103 |
| Element segments / entries | 1 / 870 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `255a68e7b6a171af.12949` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,641 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,334 | 3271 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,747 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,578,771 | 3271 |
| 11 | data | 1,189,219 | 3969 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `B1nv.GNTW` | memory | `[128..14648]` |
| 0 | `B1nv.y2ip` | func | `(i32) -> (i32)` |
| 1 | `B1nv.Ruy7` | func | `(i32) -> (f64)` |
| 2 | `B1nv.zzAC` | func | `(i32) -> (i32)` |
| 3 | `B1nv.CxIN` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `B1nv.ZZ0U` | func | `(i32) -> (i32)` |
| 5 | `B1nv.uRwE` | func | `(i32) -> ()` |
| 6 | `B1nv.Teir` | func | `(i32 i32) -> ()` |
| 7 | `B1nv.g2vz` | func | `(i32 i32) -> ()` |
| 8 | `B1nv.x9gl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `B1nv.aRPb` | func | `(i32 i32) -> (i32)` |
| 10 | `B1nv.Bys0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `B1nv.B0vB` | func | `(i32 i32) -> (i32)` |
| 12 | `B1nv.uFU6` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `B1nv.lTM5` | func | `(i32) -> (i32)` |
| 14 | `B1nv.KMdO` | func | `(i32 i32) -> (i32)` |
| 15 | `B1nv.JMcc` | func | `(i32 i32) -> (i32)` |
| 16 | `B1nv.J3vT` | func | `(i32 i32) -> ()` |
| 17 | `B1nv.bfE8` | func | `(i32) -> (i32)` |
| 18 | `B1nv.p92o` | func | `(i32) -> (i32)` |
| 19 | `B1nv.qL6N` | func | `(i32) -> (i32)` |
| 20 | `B1nv.Dyne` | func | `(i32 i32) -> (i32)` |
| 21 | `B1nv.zeFT` | func | `(i32 i32 i32) -> ()` |
| 22 | `B1nv.zAEG` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `B1nv.thvs` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `B1nv.kRF2` | func | `(i32) -> (i32)` |
| 25 | `B1nv.LeJG` | func | `(i32) -> (i32)` |
| 26 | `B1nv.AX1M` | func | `(i32) -> (i32)` |
| 27 | `B1nv.NfjT` | func | `(i32) -> (i32)` |
| 28 | `B1nv.JBAi` | func | `(i32) -> (i32)` |
| 29 | `B1nv.V5td` | func | `(i32) -> (i32)` |
| 30 | `B1nv.dKkQ` | func | `() -> (i32)` |
| 31 | `B1nv.DVEz` | func | `(i32 i32 i32) -> ()` |
| 32 | `B1nv.e7Bf` | func | `(i32 i32) -> (i32)` |
| 33 | `B1nv.Mrla` | func | `(i32) -> (i32)` |
| 34 | `B1nv.tan3` | func | `(i32) -> (i32)` |
| 35 | `B1nv.Blph` | func | `(i32) -> ()` |
| 36 | `B1nv.m8Ma` | func | `(i32) -> (i32)` |
| 37 | `B1nv.G03v` | func | `(i32) -> (i32)` |
| 38 | `B1nv.QtRF` | func | `(i32) -> ()` |
| 39 | `B1nv.dyOM` | func | `(i32 i32) -> (i32)` |
| 40 | `B1nv.GZ2T` | func | `(i32 i32) -> ()` |
| 41 | `B1nv.Brqe` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `B1nv.RDlH` | func | `(i32) -> ()` |
| 43 | `B1nv.itOC` | func | `(i32) -> ()` |
| 44 | `B1nv.JZGE` | func | `() -> (i32)` |
| 45 | `B1nv.uXCL` | func | `(i32 i32) -> (i32)` |
| 46 | `B1nv.nM2o` | func | `(i32 i32) -> (i32)` |
| 47 | `B1nv.MofC` | func | `(i32) -> (i32)` |
| 48 | `B1nv.NKsv` | func | `(i32) -> (i32)` |
| 49 | `B1nv.Mkz0` | func | `(i32) -> (i32)` |
| 50 | `B1nv.RwMU` | func | `(i32 i32) -> ()` |
| 51 | `B1nv.ak92` | func | `(i32) -> (i32)` |
| 52 | `B1nv.yRhY` | func | `(i32) -> ()` |
| 53 | `B1nv.PxJQ` | func | `(i32 i32) -> (i32)` |
| 54 | `B1nv.WpPu` | func | `(i32) -> (i32)` |
| 55 | `B1nv.Bx8o` | func | `(i32 i32) -> ()` |
| 56 | `B1nv.Im9W` | func | `(i32 i32) -> (i32)` |
| 57 | `B1nv.aOFd` | func | `(i32 i32 i32 i32) -> ()` |
| 58 | `B1nv.vUKQ` | func | `(i32) -> (i32)` |
| 59 | `B1nv.qLcJ` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `B1nv.Bshe` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `B1nv.wTby` | func | `(i32) -> ()` |
| 62 | `B1nv.oa7G` | func | `(i32 i32 i32) -> ()` |
| 63 | `B1nv.qcfr` | func | `(i32 i32) -> ()` |
| 64 | `B1nv.WoGk` | func | `(i32) -> (i32)` |
| 65 | `B1nv.vjJH` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `B1nv.yVLq` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `B1nv.iErf` | func | `(i32) -> ()` |
| 68 | `B1nv.IzBP` | func | `(i32 i32 i32) -> ()` |
| 69 | `B1nv.a6L0` | func | `(i32 i32) -> ()` |
| 70 | `B1nv.g0dz` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 71 | `B1nv.uaGP` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 72 | `B1nv.yLof` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `B1nv.Dt0z` | func | `(i32 i32 f64) -> ()` |
| 74 | `B1nv.R6rD` | func | `(i32) -> (i32)` |
| 75 | `B1nv.dnoA` | func | `(i32 i32) -> ()` |
| 76 | `B1nv.RRYN` | func | `(i32 i32 i32) -> ()` |
| 77 | `B1nv.L9Wf` | func | `(i32 i32 i32 i32) -> ()` |
| 78 | `B1nv.xXDX` | func | `(i32 i32) -> ()` |
| 79 | `B1nv.W6jT` | func | `(i32 i32 i32) -> ()` |
| 80 | `B1nv.YtCC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 81 | `B1nv.bjez` | func | `(i32) -> ()` |
| 82 | `B1nv.PeoP` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 83 | `B1nv.LwSJ` | func | `(i32 i32 i32) -> ()` |
| 84 | `B1nv.uO0J` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `B1nv.ShYN` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `B1nv.jJxH` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 87 | `B1nv.sDGJ` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 88 | `B1nv.TnFq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `B1nv.GjMM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 90 | `B1nv.woed` | func | `(i32 i32 i32) -> ()` |
| 91 | `B1nv.kcgD` | func | `(i32) -> ()` |
| 92 | `B1nv.hBUh` | func | `(i32) -> (i32)` |
| 93 | `B1nv.zGi8` | func | `(i32 i32) -> (i32)` |
| 94 | `B1nv.iHic` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `B1nv.I8Si` | func | `(i32 i32 i32) -> ()` |
| 96 | `B1nv.Vwm0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `B1nv.cXpf` | func | `() -> (f64)` |
| 98 | `B1nv.Ryl4` | func | `() -> (f64)` |
| 99 | `B1nv.JF5q` | func | `(i32 i32) -> ()` |
| 100 | `B1nv.O9G6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `B1nv.n844` | func | `(i32) -> (i32)` |
| 102 | `B1nv.jApf` | func | `(i32) -> (i32)` |
| 103 | `B1nv.xbFf` | func | `(i32) -> (i32)` |
| 104 | `B1nv.wmdv` | func | `() -> (i32)` |
| 105 | `B1nv.B4G0` | func | `() -> (i32)` |
| 106 | `B1nv.vOjQ` | func | `() -> (i32)` |
| 107 | `B1nv.suZE` | func | `() -> (i32)` |
| 108 | `B1nv.KDpR` | func | `(i32 i32) -> (i32)` |
| 109 | `B1nv.I7Cg` | func | `(i32) -> ()` |
| 110 | `B1nv.qz2D` | func | `(i32 i32) -> (i32)` |
| 111 | `B1nv.jYNt` | func | `(i32) -> (i32)` |
| 112 | `B1nv.G4aQ` | func | `() -> (f64)` |
| 113 | `B1nv.TyAC` | func | `(i32 i32) -> (i32)` |
| 114 | `B1nv.qmwz` | func | `(i32) -> (i32)` |
| 115 | `B1nv.HbJ0` | func | `(i32 i32) -> ()` |
| 116 | `B1nv.kkfw` | func | `(i32 i32) -> ()` |
| 117 | `B1nv.AvMD` | func | `(i32 i32) -> ()` |
| 118 | `B1nv.jid3` | func | `(i32 f32) -> ()` |
| 119 | `B1nv.D0jF` | func | `(i32 f32) -> ()` |
| 120 | `B1nv.otFj` | func | `(i32 i32) -> ()` |
| 121 | `B1nv.fDZP` | func | `(i32 i32) -> ()` |
| 122 | `B1nv.ARTN` | func | `(i32 i32) -> ()` |
| 123 | `B1nv.KSTe` | func | `(i32 i32) -> ()` |
| 124 | `B1nv.IOxY` | func | `(i32 i32 i32) -> ()` |
| 125 | `B1nv.Nfbv` | func | `(i32 i32) -> (i32)` |
| 126 | `B1nv.yn7q` | func | `(i32 i32) -> (i32)` |
| 127 | `B1nv.VGAR` | func | `(i32 i32) -> ()` |
| 128 | `B1nv.wwo0` | func | `(i32 i32) -> ()` |
| 129 | `B1nv.LDhj` | func | `(i32 i32) -> ()` |
| 130 | `B1nv.dOtN` | func | `(i32 i32) -> ()` |
| 131 | `B1nv.scIh` | func | `(i32 f64) -> ()` |
| 132 | `B1nv.Xfqy` | func | `(i32 f64) -> ()` |
| 133 | `B1nv.cI2d` | func | `(i32 i32) -> ()` |
| 134 | `B1nv.neYQ` | func | `(i32 i32 i32) -> ()` |
| 135 | `B1nv.n88T` | func | `(i32 i32) -> ()` |
| 136 | `B1nv.icE8` | func | `(i32 i32) -> (i32)` |
| 137 | `B1nv.TRqN` | func | `(i32 i32 i32) -> ()` |
| 138 | `B1nv.of3c` | func | `(i32 i32 i32) -> ()` |
| 139 | `B1nv.dBeu` | func | `(i32 i32) -> (i32)` |
| 140 | `B1nv.qBRO` | func | `(i32 i32) -> (i32)` |
| 141 | `B1nv.usVm` | func | `(i32 i32 i32) -> ()` |
| 142 | `B1nv.QOOI` | func | `(i32 i32 i32) -> ()` |
| 143 | `B1nv.gBdh` | func | `(i32 i32) -> (i32)` |
| 144 | `B1nv.WqUy` | func | `(i32) -> (i32)` |
| 145 | `B1nv.ARRC` | func | `(i32) -> (i32)` |
| 146 | `B1nv.TAIt` | func | `(i32 i32) -> ()` |
| 147 | `B1nv.Kpmm` | func | `(i32 i32) -> ()` |
| 148 | `B1nv.iJKA` | func | `(i32 i32) -> ()` |
| 149 | `B1nv.Fav8` | func | `(i32 i32) -> ()` |
| 150 | `B1nv.liVs` | func | `(i32 i32) -> ()` |
| 151 | `B1nv.J4ta` | func | `(i32 i32) -> ()` |
| 152 | `B1nv.AxpI` | func | `(i32 i32) -> ()` |
| 153 | `B1nv.aQ8E` | func | `(i32 f64) -> ()` |
| 154 | `B1nv.HIQL` | func | `(i32 i32) -> ()` |
| 155 | `B1nv.fjN9` | func | `(i32 i32) -> ()` |
| 156 | `B1nv.gVHl` | func | `(i32 i32) -> ()` |
| 157 | `B1nv.Vqx7` | func | `(i32 i32) -> ()` |
| 158 | `B1nv.C95i` | func | `(i32 i32) -> ()` |
| 159 | `B1nv.E4sf` | func | `(i32 i32) -> ()` |
| 160 | `B1nv.yIu0` | func | `(i32 i32) -> ()` |
| 161 | `B1nv.W9rX` | func | `(i32 i32) -> ()` |
| 162 | `B1nv.lZ4S` | func | `(i32 i32) -> ()` |
| 163 | `B1nv.QfQp` | func | `(i32 i32 i32) -> ()` |
| 164 | `B1nv.CeCu` | func | `(i32 i32 i32) -> ()` |
| 165 | `B1nv.EAOC` | func | `(i32 i32) -> (i32)` |
| 166 | `B1nv.yFQC` | func | `(i32 i32) -> ()` |
| 167 | `B1nv.vmlU` | func | `(i32 i32) -> ()` |
| 168 | `B1nv.IZVr` | func | `(i32 f64) -> ()` |
| 169 | `B1nv.mken` | func | `(i32 i32) -> ()` |
| 170 | `B1nv.A9Jw` | func | `(i32 i32) -> ()` |
| 171 | `B1nv.YhfC` | func | `(i32 i32) -> ()` |
| 172 | `B1nv.zFEo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `B1nv.I1eC` | func | `(i32 f64) -> ()` |
| 174 | `B1nv.rla2` | func | `(i32 f64) -> ()` |
| 175 | `B1nv.BzHn` | func | `(i32 f64) -> ()` |
| 176 | `B1nv.SUto` | func | `(i32 f64) -> ()` |
| 177 | `B1nv.szbY` | func | `(i32 i32) -> ()` |
| 178 | `B1nv.EfqB` | func | `(i32 i32) -> ()` |
| 179 | `B1nv.tLOb` | func | `(i32 i32) -> ()` |
| 180 | `B1nv.TnNk` | func | `(i32 i32) -> ()` |
| 181 | `B1nv.nPCw` | func | `(i32 i32) -> ()` |
| 182 | `B1nv.qq8i` | func | `(i32 i32 i32) -> ()` |
| 183 | `B1nv.FG25` | func | `(i32 i32) -> ()` |
| 184 | `B1nv.PVkG` | func | `(i32 f32) -> ()` |
| 185 | `B1nv.WjuM` | func | `(i32 i32) -> ()` |
| 186 | `B1nv.Ni1F` | func | `(i32 i32) -> ()` |
| 187 | `B1nv.qPHM` | func | `(i32 i32) -> ()` |
| 188 | `B1nv.n2yi` | func | `(i32 i32) -> ()` |
| 189 | `B1nv.l8uo` | func | `(i32 i32) -> ()` |
| 190 | `B1nv.EhYD` | func | `(i32 i32) -> ()` |
| 191 | `B1nv.BRP8` | func | `(i32 i32) -> ()` |
| 192 | `B1nv.S7Mj` | func | `(i32 i32) -> ()` |
| 193 | `B1nv.qUms` | func | `(i32 i32) -> ()` |
| 194 | `B1nv.qFyW` | func | `(i32 i32) -> ()` |
| 195 | `B1nv.Bv8U` | func | `(i32 i32) -> ()` |
| 196 | `B1nv.IOmL` | func | `(i32 i32) -> ()` |
| 197 | `B1nv.VZeP` | func | `(i32 i32) -> (i32)` |
| 198 | `B1nv.s1HK` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `B1nv.kzAt` | func | `(i32 i32) -> ()` |
| 200 | `B1nv.ZCQf` | func | `(i32 i32 i32) -> ()` |
| 201 | `B1nv.YdtR` | func | `(i32 i32) -> (i32)` |
| 202 | `B1nv.iJnT` | func | `(i32) -> (i32)` |
| 203 | `B1nv.ty7V` | func | `(i32 i32) -> ()` |
| 204 | `B1nv.lukQ` | func | `(i32 i32) -> ()` |
| 205 | `B1nv.oH9L` | func | `(i32 i32) -> ()` |
| 206 | `B1nv.pWNY` | func | `(i32 i32) -> ()` |
| 207 | `B1nv.phSS` | func | `(i32 i32) -> ()` |
| 208 | `B1nv.REyx` | func | `(i32 i32) -> ()` |
| 209 | `B1nv.VI1v` | func | `(i32 i32) -> ()` |
| 210 | `B1nv.swMB` | func | `(i32 i32) -> ()` |
| 211 | `B1nv.FqL6` | func | `(i32) -> (i32)` |
| 212 | `B1nv.VRNn` | func | `(i32 i32 i32) -> ()` |
| 213 | `B1nv.PS4r` | func | `(i32 i32) -> ()` |
| 214 | `B1nv.JGqs` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `B1nv.Bh9t` | func | `(i32 i32) -> ()` |
| 216 | `B1nv.nPuA` | func | `(i32) -> ()` |
| 217 | `B1nv.vpKD` | func | `(i32 i32) -> ()` |
| 218 | `B1nv.zuNX` | func | `(i32) -> (i32)` |
| 219 | `B1nv.FwVG` | func | `(i32 i32 i32) -> ()` |
| 220 | `B1nv.OAK8` | func | `(i32 i32) -> ()` |
| 221 | `B1nv.sYKw` | func | `(i32 i32) -> ()` |
| 222 | `B1nv.BS8d` | func | `(i32 i32) -> ()` |
| 223 | `B1nv.tNiP` | func | `(i32 i32) -> ()` |
| 224 | `B1nv.iabL` | func | `(i32 i32) -> (i32)` |
| 225 | `B1nv.Z558` | func | `(i32 i32) -> ()` |
| 226 | `B1nv.wTs8` | func | `(i32 i32) -> ()` |
| 227 | `B1nv.Zt0U` | func | `(i32 i32) -> ()` |
| 228 | `B1nv.ZmuD` | func | `(i32 i32) -> ()` |
| 229 | `B1nv.tjUU` | func | `(i32 i32) -> ()` |
| 230 | `B1nv.JNra` | func | `(i32 i32) -> ()` |
| 231 | `B1nv.RCMS` | func | `(i32 i32) -> ()` |
| 232 | `B1nv.rRmY` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `B1nv.ThCf` | func | `(i32) -> (i32)` |
| 234 | `B1nv.x84b` | func | `(i32) -> ()` |
| 235 | `B1nv.fb3H` | func | `(i32 f64) -> ()` |
| 236 | `B1nv.r2cJ` | func | `(i32 i32) -> ()` |
| 237 | `B1nv.NX9w` | func | `(i32 i32) -> ()` |
| 238 | `B1nv.ZOvp` | func | `(i32 i32 i32) -> ()` |
| 239 | `B1nv.Fcgp` | func | `(i32 i32) -> (i32)` |
| 240 | `B1nv.Vxmd` | func | `(i32 i32) -> ()` |
| 241 | `B1nv.GJlF` | func | `(i32 i32) -> ()` |
| 242 | `B1nv.aqIE` | func | `(i32 i32) -> ()` |
| 243 | `B1nv.cKCm` | func | `(i32 i32 i32) -> ()` |
| 244 | `B1nv.Eu7Q` | func | `(i32 i32) -> ()` |
| 245 | `B1nv.O3nN` | func | `(i32 i32) -> ()` |
| 246 | `B1nv.gNAm` | func | `(i32 i32) -> ()` |
| 247 | `B1nv.SVDN` | func | `(i32 i32 i32) -> ()` |
| 248 | `B1nv.RmsP` | func | `(i32 i32) -> ()` |
| 249 | `B1nv.OcNL` | func | `(i32 i32) -> ()` |
| 250 | `B1nv.ZCqW` | func | `(i32 i32 i32) -> ()` |
| 251 | `B1nv.ODzz` | func | `(i32 i32) -> (i32)` |
| 252 | `B1nv.tFdB` | func | `(i32 i32) -> ()` |
| 253 | `B1nv.UTkZ` | func | `(i32 i32 i32) -> ()` |
| 254 | `B1nv.qW5M` | func | `(i32 i32) -> ()` |
| 255 | `B1nv.KbdL` | func | `(i32 f64) -> ()` |
| 256 | `B1nv.yAp2` | func | `(i32 i32) -> ()` |
| 257 | `B1nv.Jzpx` | func | `(i32 f64) -> ()` |
| 258 | `B1nv.isAc` | func | `(i32 i32 i32) -> ()` |
| 259 | `B1nv.cKbk` | func | `(i32 i32) -> ()` |
| 260 | `B1nv.qaso` | func | `(i32 i32 i32) -> ()` |
| 261 | `B1nv.OMYy` | func | `(i32 i32) -> ()` |
| 262 | `B1nv.YQwK` | func | `(i32 i32) -> ()` |
| 263 | `B1nv.KVjE` | func | `(i32 i32) -> ()` |
| 264 | `B1nv.u5bB` | func | `(i32 i32 i32) -> ()` |
| 265 | `B1nv.haHf` | func | `(i32 i32) -> ()` |
| 266 | `B1nv.nPPY` | func | `(i32 i32) -> ()` |
| 267 | `B1nv.Ciir` | func | `(i32 i32) -> ()` |
| 268 | `B1nv.KJaa` | func | `(i32 i32) -> ()` |
| 269 | `B1nv.Um85` | func | `(i32 f32) -> ()` |
| 270 | `B1nv.ujiA` | func | `(i32 f32) -> ()` |
| 271 | `B1nv.at1k` | func | `(i32 i32) -> ()` |
| 272 | `B1nv.d7k9` | func | `(i32 i32) -> ()` |
| 273 | `B1nv.sb93` | func | `(i32 i32) -> ()` |
| 274 | `B1nv.EkXG` | func | `(i32 i32) -> ()` |
| 275 | `B1nv.qjYp` | func | `(i32 i32) -> ()` |
| 276 | `B1nv.xYJo` | func | `(i32 i32) -> ()` |
| 277 | `B1nv.ZZLn` | func | `(i32 i32) -> ()` |
| 278 | `B1nv.KuYq` | func | `(i32 i32) -> ()` |
| 279 | `B1nv.i5qJ` | func | `(i32 i32) -> ()` |
| 280 | `B1nv.sJbO` | func | `(i32 i32) -> ()` |
| 281 | `B1nv.lWMR` | func | `(i32 i32) -> ()` |
| 282 | `B1nv.bPNO` | func | `(i32 i32) -> ()` |
| 283 | `B1nv.tMGa` | func | `(i32 i32) -> ()` |
| 284 | `B1nv.rs2j` | func | `(i32 i32) -> ()` |
| 285 | `B1nv.orky` | func | `(i32 i32) -> ()` |
| 286 | `B1nv.x1ZL` | func | `(i32 i32) -> ()` |
| 287 | `B1nv.TJ9A` | func | `(i32 i32) -> ()` |
| 288 | `B1nv.qL0f` | func | `(i32 i32) -> ()` |
| 289 | `B1nv.yXrf` | func | `(i32 i32 i32) -> ()` |
| 290 | `B1nv.qXrr` | func | `(i32 i32 i32) -> ()` |
| 291 | `B1nv.Bl1x` | func | `(i32 i32) -> ()` |
| 292 | `B1nv.HdOI` | func | `(i32 i32) -> ()` |
| 293 | `B1nv.UVNt` | func | `(i32 i32) -> ()` |
| 294 | `B1nv.NaYR` | func | `(i32 i32) -> ()` |
| 295 | `B1nv.icrM` | func | `(i32 i32) -> ()` |
| 296 | `B1nv.UGHt` | func | `(i32 i32) -> ()` |
| 297 | `B1nv.tAh7` | func | `(i32 i32) -> ()` |
| 298 | `B1nv.dHgc` | func | `(i32 i32) -> ()` |
| 299 | `B1nv.yzTf` | func | `(i32 i32) -> ()` |
| 300 | `B1nv.ux1D` | func | `(i32 i32) -> ()` |
| 301 | `B1nv.lsbf` | func | `(i32 i32) -> ()` |
| 302 | `B1nv.ClfP` | func | `(i32 i32) -> (i32)` |
| 303 | `B1nv.F3bT` | func | `(i32 i32) -> ()` |
| 304 | `B1nv.tHLm` | func | `(i32 i32 i32) -> ()` |
| 305 | `B1nv.xxVe` | func | `(i32 i32) -> ()` |
| 306 | `B1nv.fuGI` | func | `(i32 i32) -> ()` |
| 307 | `B1nv.TMDP` | func | `(i32 i32) -> ()` |
| 308 | `B1nv.tDHR` | func | `(i32 i32 i32) -> ()` |
| 309 | `B1nv.OLc9` | func | `(i32 i32) -> (i32)` |
| 310 | `B1nv.s7zL` | func | `(i32 i32 i32) -> ()` |
| 311 | `B1nv.EJfc` | func | `(i32 i32 i32) -> ()` |
| 312 | `B1nv.AFLO` | func | `(i32 i32) -> ()` |
| 313 | `B1nv.Excm` | func | `(i32 i32) -> ()` |
| 314 | `B1nv.Cfel` | func | `(i32 i32) -> ()` |
| 315 | `B1nv.gO0E` | func | `(i32 i32) -> ()` |
| 316 | `B1nv.rBLG` | func | `(i32 i32) -> (i32)` |
| 317 | `B1nv.Q2BJ` | func | `(i32) -> (i32)` |
| 318 | `B1nv.W9NW` | func | `(i32) -> (i32)` |
| 319 | `B1nv.Onl3` | func | `(i32) -> (i32)` |
| 320 | `B1nv.yBRP` | func | `(i32) -> (i32)` |
| 321 | `B1nv.RcTz` | func | `(i32) -> (i32)` |
| 322 | `B1nv.wI5B` | func | `(i32) -> (i32)` |
| 323 | `B1nv.PqgE` | func | `(i32) -> (i32)` |
| 324 | `B1nv.hrCr` | func | `(i32) -> (i32)` |
| 325 | `B1nv.qjaz` | func | `(i32) -> (i32)` |
| 326 | `B1nv.wcwE` | func | `(i32) -> (i32)` |
| 327 | `B1nv.EMEK` | func | `(i32) -> (i32)` |
| 328 | `B1nv.rTqo` | func | `(i32) -> (i32)` |
| 329 | `B1nv.D8Gd` | func | `(i32) -> (i32)` |
| 330 | `B1nv.PCVg` | func | `(i32) -> (i32)` |
| 331 | `B1nv.GDTj` | func | `(i32) -> (f64)` |
| 332 | `B1nv.OPfD` | func | `(i32) -> (f64)` |
| 333 | `B1nv.j3Si` | func | `(i32) -> (i32)` |
| 334 | `B1nv.LzuB` | func | `(i32) -> (f64)` |
| 335 | `B1nv.QQv4` | func | `(i32) -> (i32)` |
| 336 | `B1nv.bfdY` | func | `(i32) -> (i32)` |
| 337 | `B1nv.dztT` | func | `(i32) -> (i32)` |
| 338 | `B1nv.zjyi` | func | `(i32) -> (i32)` |
| 339 | `B1nv.lVWx` | func | `(i32) -> (i32)` |
| 340 | `B1nv.WFE0` | func | `(i32) -> (i32)` |
| 341 | `B1nv.briN` | func | `(i32) -> (i32)` |
| 342 | `B1nv.uH6r` | func | `(i32) -> (i32)` |
| 343 | `B1nv.yPLx` | func | `(i32) -> (i32)` |
| 344 | `B1nv.sxX2` | func | `(i32) -> (i32)` |
| 345 | `B1nv.fUHB` | func | `(i32) -> (i32)` |
| 346 | `B1nv.lbEl` | func | `(i32) -> (i32)` |
| 347 | `B1nv.eTef` | func | `(i32) -> (i32)` |
| 348 | `B1nv.uINf` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `B1nv.XNlT` | func | `() -> (i32)` |
| 350 | `B1nv.uleA` | func | `(i32 i32) -> ()` |
| 351 | `B1nv.BN1e` | func | `(i32 i32 i32) -> ()` |
| 352 | `B1nv.w3Og` | func | `(i32 i32 i32) -> ()` |
| 353 | `B1nv.xRe2` | func | `(i32 i32) -> (i32)` |
| 354 | `B1nv.eMPD` | func | `(i32) -> (i32)` |
| 355 | `B1nv.Unk1` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `B1nv.nAza` | func | `(i32) -> ()` |
| 357 | `B1nv.AX3X` | func | `(i32) -> (i32)` |
| 358 | `B1nv.lit6` | func | `(i32 i32) -> ()` |
| 359 | `B1nv.PUEr` | func | `(i32) -> (i32)` |
| 360 | `B1nv.jtVT` | func | `(i32) -> (i32)` |
| 361 | `B1nv.HFxH` | func | `(i32) -> (i32)` |
| 362 | `B1nv.fpOq` | func | `(i32) -> (i32)` |
| 363 | `B1nv.mp9o` | func | `(i32) -> (i32)` |
| 364 | `B1nv.nWlN` | func | `(i32 i32) -> ()` |
| 365 | `B1nv.tBdj` | func | `(i32 i32) -> ()` |
| 366 | `B1nv.Tn3b` | func | `(i32 i32) -> ()` |
| 367 | `B1nv.uFfs` | func | `(i32 i32) -> ()` |
| 368 | `B1nv.OyYZ` | func | `(i32 i32) -> ()` |
| 369 | `B1nv.jEcb` | func | `(i32 i32) -> ()` |
| 370 | `B1nv.Nggr` | func | `(i32 i32) -> ()` |
| 371 | `B1nv.i4Yg` | func | `(i32 i32 i32) -> ()` |
| 372 | `B1nv.m8sh` | func | `(i32 i32) -> ()` |
| 373 | `B1nv.Mj42` | func | `(i32 i32) -> (i32)` |
| 374 | `B1nv.LKsv` | func | `(i32) -> (i32)` |
| 375 | `B1nv.gIk3` | func | `(i32) -> (i32)` |
| 376 | `B1nv.eqmd` | func | `(i32 i32) -> ()` |
| 377 | `B1nv.nxK6` | func | `(i32) -> (i32)` |
| 378 | `B1nv.vHvA` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `B1nv.keEe` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `B1nv.U39j` | func | `(i32 i32) -> ()` |
| 381 | `B1nv.jQYZ` | func | `(i32) -> (i32)` |
| 382 | `B1nv.ULwy` | func | `(i32) -> (i32)` |
| 383 | `B1nv.JqAy` | func | `(i32) -> (i32)` |
| 384 | `B1nv.gtra` | func | `(i32) -> (i32)` |
| 385 | `B1nv.uJV2` | func | `(i32) -> (i32)` |
| 386 | `B1nv.hrLd` | func | `(i32) -> (i32)` |
| 387 | `B1nv.Kk7a` | func | `(i32 i32) -> ()` |
| 388 | `B1nv.swIg` | func | `(i32 i32) -> (i32)` |
| 389 | `B1nv.FONe` | func | `(i32 i32) -> (i32)` |
| 390 | `B1nv.oByh` | func | `(i32 i32) -> (i32)` |
| 391 | `B1nv.OzkR` | func | `(i32 i32) -> (i32)` |
| 392 | `B1nv.shmC` | func | `(i32 i32) -> (i32)` |
| 393 | `B1nv.b5rt` | func | `(i32 i32) -> (i32)` |
| 394 | `B1nv.yHN2` | func | `(f64) -> (i32)` |
| 395 | `B1nv.ncKx` | func | `(i32 i32) -> (i32)` |
| 396 | `B1nv.svwd` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `f1cS` | func | 3057 | `(i32 i32) -> ()` |
| `Ovhv` | func | 3627 | `(i32) -> (i32)` |
| `a76i` | func | 3430 | `(i32 i32 i32) -> (i32 i32)` |
| `AE8U` | func | 3410 | `(i32 i32) -> ()` |
| `dOW4` | func | 2860 | `(i32 i32) -> ()` |
| `vG9z` | func | 2871 | `(i32 i32) -> (i32)` |
| `IU5s` | func | 1745 | `(i32 i32) -> (i32)` |
| `pK0y` | func | 2353 | `(i32 i32) -> ()` |
| `F5EL` | func | 2450 | `(i32 f64) -> (i32)` |
| `WZKH` | func | 2838 | `(i32) -> (i32)` |
| `PN3Q` | func | 3177 | `(i32) -> (i32)` |
| `rcq6` | func | 2426 | `(i32) -> (i32)` |
| `BGwi` | func | 1418 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `ewox` | func | 2377 | `(i32 i32) -> (i32)` |
| `qtcl` | func | 1473 | `(i32 i32 i32) -> ()` |
| `E0cJ` | func | 3194 | `(i32) -> (i32)` |
| `Qloj` | func | 2859 | `(i32) -> (i32)` |
| `zdAK` | func | 2731 | `(i32 i32 i32 i32) -> (i32)` |
| `H1y4` | func | 3454 | `(i32) -> (i32 i32)` |
| `qtTJ` | func | 1489 | `(i32) -> (i32)` |
| `Pfjj` | func | 2678 | `(i32 i32) -> (i32)` |
| `qEW6` | func | 1472 | `(i32 i32 i32) -> (i32)` |
| `uqiQ` | func | 1730 | `(i32 i32) -> (i32)` |
| `cHgr` | func | 1697 | `(i32 i32 i32 i32) -> ()` |
| `e4sw` | func | 3452 | `(i32) -> (i32 i32)` |
| `puDt` | func | 1059 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `MEXC` | func | 892 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SsEg` | func | 3469 | `() -> (i32 i32)` |
| `lvr8` | func | 3531 | `() -> (i32)` |
| `Y0Ur` | func | 3376 | `() -> ()` |
| `CAlY` | func | 3397 | `(i32 i32) -> (i32)` |
| `sCbA` | func | 1419 | `(i32 i32 i32 i32) -> (i32)` |
| `xBLF` | func | 887 | `(i32 i32 i32 i32) -> (i32)` |
| `B8tr` | func | 2675 | `(i32 i32) -> (i32)` |
| `vfgQ` | func | 2855 | `(i32) -> ()` |
| `T3rK` | func | 1039 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xQdw` | func | 1634 | `(i32 i32) -> (i32)` |
| `mm5U` | func | 3573 | `(i32) -> ()` |
| `M6ab` | func | 1512 | `(i32 i32) -> (i32)` |
| `Nxoi` | func | 2869 | `(i32) -> (i32)` |
| `pzmU` | func | 2946 | `(i32) -> ()` |
| `sje8` | func | 2589 | `(i32 f64) -> (i32)` |
| `DF3l` | func | 2841 | `(i32) -> (i32)` |
| `T9ap` | func | 3439 | `(i32 i32) -> (i32 i32)` |
| `OM2a` | func | 2619 | `(i32 i32) -> ()` |
| `tMa8` | func | 2248 | `(i32 i32 i32 i32) -> ()` |
| `WgxK` | func | 1451 | `(i32 i32) -> (i32)` |
| `TFXV` | func | 1425 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Ep0x` | func | 2154 | `(i32 i32) -> ()` |
| `i5Tx` | func | 2835 | `(i32) -> (i32)` |
| `PvqX` | func | 2677 | `(i32 i32) -> (i32)` |
| `CPJC` | func | 3442 | `(i32 i32) -> (i32 i32)` |
| `etwH` | func | 1851 | `(i32 f64 f64 f64) -> (i32)` |
| `s2mv` | func | 2173 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `IgfC` | func | 1540 | `(i32 i32) -> (i32)` |
| `cmbB` | func | 3437 | `(i32 i32) -> (i32 i32)` |
| `Q3Ol` | func | 3216 | `(i32) -> ()` |
| `tVQ1` | func | 3042 | `(i32 i32) -> ()` |
| `FIqo` | func | 2870 | `(i32 i32) -> (i32)` |
| `eWEV` | func | 1612 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dJxd` | func | 2929 | `(i32) -> ()` |
| `mbWJ` | func | 2785 | `(i32) -> (i32)` |
| `tE9v` | func | 2967 | `(i32 i32) -> ()` |
| `kOms` | func | 1724 | `(i32 i32 i32 i32) -> (i32)` |
| `uONG` | func | 2527 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UZPd` | func | 3404 | `(i32 i32 i32 i32) -> (i32)` |
| `E2HV` | func | 2653 | `(i32 i32 i32 i32) -> ()` |
| `dvgB` | func | 554 | `(i32 f64 i32) -> (i32)` |
| `WcMr` | func | 3440 | `(i32 i32) -> (i32 i32)` |
| `stXy` | func | 2763 | `(i32) -> (i32)` |
| `igWE` | func | 2676 | `(i32 i32) -> (i32)` |
| `Vujv` | func | 1304 | `(i32 i32) -> ()` |
| `Tr9r` | func | 3654 | `() -> (i32)` |
| `TScx` | func | 2861 | `(i32) -> (i32)` |
| `Q7fc` | func | 2930 | `() -> (i32)` |
| `wqrR` | func | 3575 | `() -> ()` |
| `xrSr` | func | 3467 | `() -> (i32 i32)` |
| `tWEb` | func | 1797 | `(i32 i32 i32 i32) -> (i32)` |
| `EX1K` | func | 3451 | `(i32) -> (i32 i32)` |
| `tQnw` | func | 3504 | `(i32 i32 i32) -> ()` |
| `YwLP` | func | 2836 | `(i32) -> (i32)` |
| `ZPsF` | func | 1664 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `iLdy` | func | 1892 | `(i32 i32 i32 i32) -> (i32)` |
| `jfTn` | func | 2230 | `(i32) -> (i32)` |
| `oNgh` | func | 1605 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `EyrW` | func | 2968 | `() -> (i32)` |
| `x98h` | func | 2839 | `(i32) -> (i32)` |
| `FT36` | func | 824 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yNbt` | global | 2 | `` |
| `DNGK` | func | 2166 | `(i32 i32) -> (i32)` |
| `BYYF` | func | 3655 | `() -> (i32)` |
| `fyqP` | func | 1537 | `(i32) -> ()` |
| `ROAu` | func | 2101 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `fGkg` | func | 2820 | `(i32 i32) -> ()` |
| `lgoO` | func | 765 | `(i32 i32) -> (i32)` |
| `kOcZ` | func | 2501 | `(i32 i32) -> (i32)` |
| `sbNU` | func | 2908 | `(i32 i32) -> ()` |
| `cNMd` | func | 2332 | `(i32 f64 f64 f64) -> (i32)` |
| `BL0A` | func | 2821 | `(i32) -> (i32)` |
| `Sdpq` | func | 1717 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gTYx` | func | 809 | `(i32 i32) -> (i32)` |
| `Ws6o` | func | 3622 | `() -> (f64)` |
| `czJx` | func | 2247 | `(i32) -> (i32)` |
| `sxAJ` | func | 2180 | `(i32) -> ()` |
| `v1H8` | func | 731 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mHaH` | func | 2834 | `(i32) -> (f64)` |
| `QFR6` | func | 2715 | `(i32 i32) -> (i32)` |
| `CcNu` | func | 2588 | `(i32 i32) -> ()` |
| `gJRk` | func | 3168 | `(i32) -> (i32)` |
| `C1GO` | func | 2854 | `(i32 i32) -> ()` |
| `CIPd` | func | 2880 | `(i32) -> (i32)` |
| `SdDz` | func | 1075 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EDEt` | func | 2858 | `(i32) -> (i32)` |
| `Sesg` | func | 3665 | `(i32) -> ()` |
| `mVBC` | func | 2878 | `(i32) -> (i32)` |
| `syOR` | func | 2084 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `IAJ2` | func | 3441 | `(i32 i32) -> (i32 i32)` |
| `FcwH` | func | 848 | `(i32) -> (i32)` |
| `ru8D` | func | 1761 | `(i32 i32) -> (i32)` |
| `mvQS` | func | 2686 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `gxm1` | func | 2147 | `(i32 i32 f64 f64 f64) -> ()` |
| `AIZw` | func | 3628 | `(i32) -> ()` |
| `aaB7` | func | 3438 | `(i32 i32) -> (i32 i32)` |
| `vE6T` | func | 1606 | `(i32 f64 f64) -> (i32)` |
| `P4dz` | func | 3563 | `(i32 i32 i32) -> ()` |
| `SUSZ` | func | 2840 | `(i32) -> (i32)` |
| `ovol` | func | 3241 | `(i32) -> (i32)` |
| `q7Um` | func | 1764 | `(i32 f64) -> (f64)` |
| `MPde` | func | 1368 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DkDJ` | func | 3430 | `(i32 i32 i32) -> (i32 i32)` |
| `Gvr6` | func | 3493 | `(i32 i32 i32 i32) -> ()` |
| `tN3q` | func | 1303 | `(i32 i32) -> (i32)` |
| `DTaj` | func | 1847 | `(i32 i32) -> ()` |
| `H37X` | func | 2013 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vCy2` | func | 1498 | `(i32) -> (i32)` |
| `gYfA` | func | 1834 | `(i32 i32) -> (i32)` |
| `dYJA` | func | 3468 | `() -> (i32 i32)` |
| `nCY0` | func | 3443 | `(i32 i32) -> (i32 i32)` |
| `WpER` | func | 3205 | `(i32) -> (i32)` |
| `HEj2` | func | 3650 | `(f64) -> (f64)` |
| `dOt5` | func | 2316 | `(i32 f64) -> (i32)` |
| `OmEl` | func | 1040 | `(i32 i32) -> (i32)` |
| `W5UW` | func | 1922 | `(i32) -> ()` |
| `T2gB` | func | 2843 | `(i32) -> (i32)` |
| `irLf` | func | 3450 | `(i32) -> (i32 i32)` |
| `u1x2` | func | 1001 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `fCm9` | func | 3430 | `(i32 i32 i32) -> (i32 i32)` |
| `vLo2` | func | 2288 | `(i32 i32) -> ()` |
| `oF51` | func | 858 | `(i32 i32) -> (i32)` |
| `nKSO` | func | 2094 | `() -> (i32)` |
| `R5eO` | func | 1775 | `(i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `TDZ9` | func | 909 | `(i32 i32 i32) -> (i32)` |
| `SkAS` | func | 2879 | `(i32) -> (i32)` |
| `djZU` | func | 1676 | `(i32) -> (i32)` |
| `wXxb` | func | 2027 | `(i32 i32) -> (i32)` |
| `xk5D` | func | 1762 | `(i32 i32) -> (i32)` |
| `U1O8` | func | 3502 | `(i32 i32 i32) -> (i32)` |
| `O1iO` | func | 3453 | `(i32) -> (i32 i32)` |
| `jC4O` | func | 2121 | `(i32 i32 i32 i32) -> (i32)` |
| `CKmK` | func | 2837 | `(i32) -> (i32)` |
| `V5GN` | func | 1554 | `(i32 i32 i32) -> (i32)` |
| `Afp8` | func | 1965 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ZzZF` | func | 3429 | `(i32 i32 i32) -> (i32 i32)` |
| `xkRq` | func | 2005 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RQnn` | func | 3455 | `(i32) -> (i32 i32)` |
| `uBeY` | func | 3430 | `(i32 i32 i32) -> (i32 i32)` |
| `TapW` | func | 2462 | `(i32 i32) -> (i32)` |
| `VCcu` | func | 1671 | `() -> (i32)` |
| `wk2I` | func | 703 | `(i32 i32 i32) -> (i32)` |
| `tzns` | func | 2842 | `(i32) -> (i32)` |
| `KlZ9` | global | 1 | `` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 871 · max 871
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2371808, `i32` = i32.const 2372724

## Functions

- 3,271 bodies · 4,572,776 code bytes · avg 1.4 KB
- instruction scan: 3,271 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 180 |
| <= 64 bytes | 116 |
| <= 128 bytes | 293 |
| <= 256 bytes | 431 |
| <= 512 bytes | 755 |
| <= 1024 bytes | 666 |
| <= 2048 bytes | 452 |
| <= 4096 bytes | 197 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,836 | 89,814 | local.get×26475, i32.const×9917, i32.load×5726, local.set×4936, local.tee×4623 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 108,483 | 52,384 | local.get×14798, i32.const×6177, i32.add×3116, local.set×2971, i32.load×2906 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 97,314 | 43,330 | local.get×13085, i32.const×5298, local.set×2363, i32.load×2028, i32.add×1996 |
| 3 | `(i32 i32 i32) -> ()` | 67 | 35,400 | 15,797 | local.get×4508, i32.const×2173, i32.load×974, i32.add×731, local.tee×705 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,993 | 19,823 | local.get×5161, i32.const×2297, local.tee×1170, i32.add×1058, local.set×1022 |
| 6 | `(i32 i32) -> ()` | 101 | 32,974 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 28,485 | 13,413 | local.get×3876, i32.const×1663, local.set×799, br_if×581, i32.load×566 |
| 8 | `(i32 i32) -> ()` | 92 | 25,553 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 13 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 121 | 23,917 | 9,002 | local.get×3320, i32.const×1069, i64.store×927, i32.store×719, i64.const×559 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 23 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 48 | `(i32 i32 i32 i32) -> (i32)` | 171 | 34,773 | 15,586 | local.get×4503, i32.const×1743, local.set×880, i32.load×758, br_if×709 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,008 | 14,584 | local.get×4175, i32.const×2090, i32.add×840, local.set×823, end×645 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 221 | `(i32 i32) -> ()` | 10 | 34,647 | 16,729 | local.get×5925, i32.load×1629, i32.const×1255, end×1058, i32.add×949 |
| 245 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 790 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1082 | `(i32 i32) -> (i32)` | 58 | 24,228 | 9,513 | local.get×2938, i32.const×1133, i64.store×653, local.set×453, i32.load×435 |
| 1769 | `(i32 i32) -> (i32)` | 181 | 54,670 | 19,724 | local.get×6592, i32.const×2538, i64.store×1970, i64.load×1094, i64.const×1091 |
| 2213 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2911 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 3213 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3235 | `(i32 i32) -> ()` | 146 | 34,377 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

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
| `local.get` | 612,092 |
| `i32.const` | 257,108 |
| `local.tee` | 111,562 |
| `local.set` | 107,691 |
| `i32.load` | 104,226 |
| `i32.add` | 97,768 |
| `end` | 89,380 |
| `br_if` | 71,999 |
| `i32.store` | 52,363 |
| `block` | 41,912 |
| `i64.store` | 37,620 |
| `i64.const` | 35,582 |
| `call` | 34,366 |
| `if` | 34,322 |
| `i64.load` | 27,793 |
| `i32.sub` | 27,235 |
| `br` | 26,155 |
| `i32.eqz` | 21,713 |
| `select` | 19,204 |
| `i32.and` | 18,613 |
| `i32.load8_u` | 18,286 |
| `i32.shl` | 17,995 |
| `i32.ne` | 17,815 |
| `i32.eq` | 15,719 |
| `i32.store8` | 15,119 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,271/3,271 (degraded: 0)
