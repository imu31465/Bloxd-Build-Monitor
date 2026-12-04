# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `d74n7s.47e0d8cb` · analyzed 2026-12-05T00:11:58+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.4d4cb490f23a69385f8d.wasm
> 5,085,286 bytes (4.8 MB) · sha256 `ecc4a601de096b3a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,073,756 → 5,085,286 bytes (+11,530)
- defined functions 3,001 → 3,007
- code bytes 4,199,996 → 4,210,847
- data bytes 825,704 → 826,384
- name-section module id `fd7f0ef1e9e3b694.11016` → `24af4298cd0efee2.11022`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `HeadMesh_hairTailLegLeft|AttachableLegRight|AttachableArmLef`; `animation.cosmetic.furry_kitsune_tail_singleanimation.cosmet`
- removed embedded strings: `ANGLE_instanced_arraysOES_vertex_array_objectOES_element_ind`; `HeadMesh_hairLegLeft|AttachableLegRight|AttachableArmLeft|At`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,007 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,210,847 (4.0 MB) |
| Total local variables | 32,357 |
| Instructions (scanable bodies) | 1,973,585 |
| Data segments / bytes | 3,894 / 826,384 |
| Element segments / entries | 1 / 750 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `24af4298cd0efee2.11022` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,578 | 185 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,066 | 3007 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,507 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,216,377 | 3007 |
| 11 | data | 857,851 | 3894 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `LsLR.Wlq1` | memory | `[128..14648]` |
| 0 | `LsLR.xEAO` | func | `(i32) -> (f64)` |
| 1 | `LsLR.vYcr` | func | `() -> (i32)` |
| 2 | `LsLR.snX6` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `LsLR.Bn1h` | func | `(i32) -> ()` |
| 4 | `LsLR.bWAm` | func | `(i32 i32) -> (i32)` |
| 5 | `LsLR.jVVL` | func | `(i32) -> (i32)` |
| 6 | `LsLR.ODpS` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `LsLR.og3Z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `LsLR.cSgF` | func | `(i32) -> (i32)` |
| 9 | `LsLR.OOXE` | func | `(i32 i32) -> ()` |
| 10 | `LsLR.NPpK` | func | `(i32 i32) -> ()` |
| 11 | `LsLR.ZMbu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `LsLR.xpD6` | func | `(i32 i32) -> (i32)` |
| 13 | `LsLR.Qa3a` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `LsLR.wwws` | func | `(i32) -> (i32)` |
| 15 | `LsLR.mxtr` | func | `(i32 i32) -> (i32)` |
| 16 | `LsLR.Vgj5` | func | `(i32 i32) -> (i32)` |
| 17 | `LsLR.PxLf` | func | `(i32 i32) -> ()` |
| 18 | `LsLR.Z77Q` | func | `(i32) -> (i32)` |
| 19 | `LsLR.PRYA` | func | `(i32) -> (i32)` |
| 20 | `LsLR.c61l` | func | `(i32) -> (i32)` |
| 21 | `LsLR.DbX1` | func | `(i32) -> ()` |
| 22 | `LsLR.tjUk` | func | `(i32 i32) -> ()` |
| 23 | `LsLR.ssNj` | func | `(i32 i32) -> ()` |
| 24 | `LsLR.OLvh` | func | `(i32 i32) -> (i32)` |
| 25 | `LsLR.PYZX` | func | `(i32 i32) -> ()` |
| 26 | `LsLR.LQKT` | func | `(i32 i32) -> (i32)` |
| 27 | `LsLR.HOQ2` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `LsLR.ynX4` | func | `(i32) -> (i32)` |
| 29 | `LsLR.MPhA` | func | `() -> (f64)` |
| 30 | `LsLR.zT6n` | func | `(i32 i32) -> ()` |
| 31 | `LsLR.DhRv` | func | `(i32) -> (i32)` |
| 32 | `LsLR.wR0Y` | func | `(i32) -> (i32)` |
| 33 | `LsLR.Xvq9` | func | `(i32) -> ()` |
| 34 | `LsLR.dUrH` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `LsLR.J4UP` | func | `(i32) -> (i32)` |
| 36 | `LsLR.xk4A` | func | `(i32) -> (i32)` |
| 37 | `LsLR.JAlS` | func | `(i32) -> (i32)` |
| 38 | `LsLR.MNMM` | func | `(i32 i32) -> (i32)` |
| 39 | `LsLR.JM2E` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `LsLR.nEzr` | func | `(i32) -> (i32)` |
| 41 | `LsLR.NUWc` | func | `(i32 i32) -> ()` |
| 42 | `LsLR.rtyU` | func | `(i32 i32) -> (i32)` |
| 43 | `LsLR.tR2V` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `LsLR.TevQ` | func | `(i32) -> (i32)` |
| 45 | `LsLR.UccU` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `LsLR.T7Lc` | func | `(i32) -> (i32)` |
| 47 | `LsLR.cc5t` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `LsLR.gv2W` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `LsLR.ANTZ` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 50 | `LsLR.KXpW` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 51 | `LsLR.iIau` | func | `(i32 i32 i32) -> ()` |
| 52 | `LsLR.Q92n` | func | `(i32 i32 i32) -> ()` |
| 53 | `LsLR.SEIS` | func | `(i32 i32 i32) -> ()` |
| 54 | `LsLR.oinv` | func | `(i32 i32) -> ()` |
| 55 | `LsLR.OMHo` | func | `(i32 i32) -> ()` |
| 56 | `LsLR.tSXD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `LsLR.ZL7T` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `LsLR.og7P` | func | `(i32 f32 f32) -> ()` |
| 59 | `LsLR.XFJi` | func | `(i32 f32 f32) -> ()` |
| 60 | `LsLR.vAkz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `LsLR.fcOh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `LsLR.dHvo` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `LsLR.dEou` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `LsLR.GWxr` | func | `(i32 i32 i32) -> ()` |
| 65 | `LsLR.gkX1` | func | `(i32 i32 i32) -> ()` |
| 66 | `LsLR.hwEF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `LsLR.VoUa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `LsLR.GSjS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `LsLR.M3p7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `LsLR.PMiF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `LsLR.pmwI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `LsLR.UElr` | func | `(i32) -> (i32)` |
| 73 | `LsLR.OY4L` | func | `(i32) -> ()` |
| 74 | `LsLR.Eg0A` | func | `(i32) -> (i32)` |
| 75 | `LsLR.uP0o` | func | `(i32 i32) -> (i32)` |
| 76 | `LsLR.hOeL` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `LsLR.Qxgh` | func | `(i32 i32 i32) -> ()` |
| 78 | `LsLR.oPWj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `LsLR.Ws2q` | func | `() -> (f64)` |
| 80 | `LsLR.MILt` | func | `() -> (f64)` |
| 81 | `LsLR.kg1K` | func | `(i32 i32) -> ()` |
| 82 | `LsLR.oBIT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `LsLR.h5oz` | func | `(i32 i32 i32) -> ()` |
| 84 | `LsLR.C1YD` | func | `(i32 i32 i32) -> ()` |
| 85 | `LsLR.uLIs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `LsLR.h81d` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `LsLR.HMPz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `LsLR.Ge5o` | func | `(i32 i32) -> ()` |
| 89 | `LsLR.bs1y` | func | `(i32 i32) -> ()` |
| 90 | `LsLR.xgAP` | func | `(i32) -> (i32)` |
| 91 | `LsLR.Zsyi` | func | `(i32 i32) -> ()` |
| 92 | `LsLR.expz` | func | `(i32 i32) -> ()` |
| 93 | `LsLR.oA4m` | func | `(i32 i32 i32) -> ()` |
| 94 | `LsLR.ud8E` | func | `(i32 i32 i32) -> ()` |
| 95 | `LsLR.hKLO` | func | `(i32) -> (i32)` |
| 96 | `LsLR.uIZd` | func | `(i32) -> (i32)` |
| 97 | `LsLR.BQ6o` | func | `(i32 i32) -> (i32)` |
| 98 | `LsLR.p0or` | func | `(i32 i32) -> (i32)` |
| 99 | `LsLR.qjH5` | func | `(i32 i32) -> ()` |
| 100 | `LsLR.P9iz` | func | `(i32 i32) -> ()` |
| 101 | `LsLR.aGZp` | func | `(i32 i32 i32) -> ()` |
| 102 | `LsLR.ottC` | func | `(i32 i32 i32) -> ()` |
| 103 | `LsLR.chCg` | func | `(i32 i32 i32 i32) -> ()` |
| 104 | `LsLR.byVN` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `LsLR.td1K` | func | `(i32 i32 f32) -> ()` |
| 106 | `LsLR.rve9` | func | `(i32 i32 f32) -> ()` |
| 107 | `LsLR.yMBx` | func | `(i32 i32 i32) -> ()` |
| 108 | `LsLR.PVu1` | func | `(i32 i32 i32) -> ()` |
| 109 | `LsLR.EJfq` | func | `(i32 i32 i32) -> ()` |
| 110 | `LsLR.kSgq` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `LsLR.laz2` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `LsLR.IuZW` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 113 | `LsLR.vmam` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `LsLR.vVw4` | func | `(i32 i32) -> ()` |
| 115 | `LsLR.jlzo` | func | `(i32 i32) -> ()` |
| 116 | `LsLR.iOTO` | func | `(i32 i32) -> ()` |
| 117 | `LsLR.B7Jv` | func | `(i32 i32) -> ()` |
| 118 | `LsLR.NpKz` | func | `(i32) -> (i32)` |
| 119 | `LsLR.E1xl` | func | `(i32) -> (i32)` |
| 120 | `LsLR.Fatv` | func | `(i32) -> (i32)` |
| 121 | `LsLR.y7PR` | func | `(i32) -> (i32)` |
| 122 | `LsLR.Ipel` | func | `(i32 i32) -> ()` |
| 123 | `LsLR.DL0k` | func | `(i32 i32) -> ()` |
| 124 | `LsLR.YoJF` | func | `(i32 i32) -> ()` |
| 125 | `LsLR.PEg2` | func | `(i32 i32) -> ()` |
| 126 | `LsLR.MREx` | func | `(i32 i32) -> ()` |
| 127 | `LsLR.Mtby` | func | `(i32 i32) -> ()` |
| 128 | `LsLR.sC1M` | func | `(i32 i32) -> (i32)` |
| 129 | `LsLR.jxdX` | func | `(i32 i32) -> (i32)` |
| 130 | `LsLR.mIZG` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `LsLR.Q1uA` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `LsLR.CS8y` | func | `(i32 i32) -> ()` |
| 133 | `LsLR.Hkj8` | func | `(i32 i32) -> ()` |
| 134 | `LsLR.s9rb` | func | `(i32) -> (i32)` |
| 135 | `LsLR.SJpH` | func | `(i32) -> (i32)` |
| 136 | `LsLR.jQFP` | func | `(i32) -> (i32)` |
| 137 | `LsLR.yjzk` | func | `(i32 i32) -> ()` |
| 138 | `LsLR.hbGl` | func | `(i32 i32) -> ()` |
| 139 | `LsLR.E2WB` | func | `(i32 i32 i32) -> ()` |
| 140 | `LsLR.sgFi` | func | `(i32 i32 i32) -> ()` |
| 141 | `LsLR.rNVG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `LsLR.x756` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `LsLR.p9pB` | func | `(i32 i32 i32) -> ()` |
| 144 | `LsLR.J70S` | func | `(i32 i32 i32) -> ()` |
| 145 | `LsLR.puVl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `LsLR.WRmd` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `LsLR.lAhH` | func | `(i32 i32 i32) -> ()` |
| 148 | `LsLR.jFrN` | func | `(i32 i32 i32) -> ()` |
| 149 | `LsLR.r10k` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `LsLR.EEZY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `LsLR.YgDW` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `LsLR.oilF` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `LsLR.QGjv` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `LsLR.MS2F` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `LsLR.BVKs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `LsLR.FLAr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `LsLR.e8jL` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `LsLR.HEHp` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `LsLR.DNVm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `LsLR.B89W` | func | `(i32) -> (i32)` |
| 161 | `LsLR.AE2o` | func | `(i32) -> (i32)` |
| 162 | `LsLR.yldz` | func | `(i32) -> (i32)` |
| 163 | `LsLR.MWow` | func | `(i32) -> (i32)` |
| 164 | `LsLR.Om6C` | func | `() -> (i32)` |
| 165 | `LsLR.Iy09` | func | `() -> (i32)` |
| 166 | `LsLR.FvO1` | func | `() -> (i32)` |
| 167 | `LsLR.WSwR` | func | `() -> (i32)` |
| 168 | `LsLR.orlT` | func | `(i32 i32) -> (i32)` |
| 169 | `LsLR.Wo5t` | func | `(i32) -> ()` |
| 170 | `LsLR.meqL` | func | `(i32) -> (i32)` |
| 171 | `LsLR.R1R0` | func | `(i32) -> (i32)` |
| 172 | `LsLR.jsrr` | func | `(i32 i32) -> ()` |
| 173 | `LsLR.lr7i` | func | `(i32) -> (i32)` |
| 174 | `LsLR.Awh6` | func | `(i32 i32) -> ()` |
| 175 | `LsLR.OtLv` | func | `(i32) -> (i32)` |
| 176 | `LsLR.U4p1` | func | `(i32) -> (i32)` |
| 177 | `LsLR.dw0O` | func | `(i32) -> ()` |
| 178 | `LsLR.hkHu` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `LsLR.LHdL` | func | `(i32) -> (i32)` |
| 180 | `LsLR.hxbJ` | func | `(i32) -> (i32)` |
| 181 | `LsLR.lniR` | func | `(i32 i32) -> (i32)` |
| 182 | `LsLR.rqv4` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `LsLR.mTIv` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `LsLR.wtoy` | func | `(i32) -> (i32)` |
| 185 | `LsLR.Cre3` | func | `(i32) -> (i32)` |
| 186 | `LsLR.rqYn` | func | `(i32) -> (i32)` |
| 187 | `LsLR.HoPa` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `LsLR.stIe` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `LsLR.mkf3` | func | `(i32 i32) -> ()` |
| 190 | `LsLR.R8zD` | func | `(i32 i32 i32) -> ()` |
| 191 | `LsLR.wszT` | func | `(i32 i32) -> ()` |
| 192 | `LsLR.CeKk` | func | `(i32 i32 i32) -> ()` |
| 193 | `LsLR.ve2u` | func | `(i32 i32) -> ()` |
| 194 | `LsLR.wQGD` | func | `(i32 i32) -> ()` |
| 195 | `LsLR.w7sT` | func | `(i32) -> (i32)` |
| 196 | `LsLR.sFfG` | func | `(i32 i32) -> (i32)` |
| 197 | `LsLR.fFPP` | func | `(i32) -> ()` |
| 198 | `LsLR.Q0jz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `LsLR.twmW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `LsLR.LKI1` | func | `(i32 i32) -> ()` |
| 201 | `LsLR.ruqq` | func | `(i32 i32) -> ()` |
| 202 | `LsLR.NToD` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `LsLR.UbnM` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `LsLR.hXe1` | func | `(i32 f32) -> ()` |
| 205 | `LsLR.P2XS` | func | `(i32 f32) -> ()` |
| 206 | `LsLR.Az0V` | func | `(i32 i32) -> ()` |
| 207 | `LsLR.Flp5` | func | `(i32 i32) -> ()` |
| 208 | `LsLR.O9pC` | func | `(i32) -> (i32)` |
| 209 | `LsLR.vRhU` | func | `(i32) -> (i32)` |
| 210 | `LsLR.Mlds` | func | `(i32) -> (i32)` |
| 211 | `LsLR.JdOD` | func | `(i32) -> (i32)` |
| 212 | `LsLR.z7IX` | func | `(i32 i32 i32) -> ()` |
| 213 | `LsLR.WCk4` | func | `(i32 i32 i32) -> ()` |
| 214 | `LsLR.uHGC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `LsLR.Sql9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `LsLR.wSJC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `LsLR.FDrr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `LsLR.cazU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `LsLR.whCb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `LsLR.t7dL` | func | `(i32 i32) -> ()` |
| 221 | `LsLR.KBrF` | func | `(i32 i32) -> ()` |
| 222 | `LsLR.wzFi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `LsLR.ysUL` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `LsLR.Qiv2` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `LsLR.jkAG` | func | `(i32 i32) -> ()` |
| 226 | `LsLR.Niuw` | func | `(i32 i32) -> ()` |
| 227 | `LsLR.tyaf` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `LsLR.pAKA` | func | `(i32) -> (i32)` |
| 229 | `LsLR.nbTl` | func | `(i32) -> (i32)` |
| 230 | `LsLR.NbBY` | func | `(i32 i32) -> ()` |
| 231 | `LsLR.mRLH` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `LsLR.GfQk` | func | `(i32 i32) -> ()` |
| 233 | `LsLR.TZel` | func | `(i32 i32) -> ()` |
| 234 | `LsLR.gGbn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `LsLR.txP7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `LsLR.osRv` | func | `(i32 i32 i32) -> ()` |
| 237 | `LsLR.DwNE` | func | `(i32 i32 i32) -> ()` |
| 238 | `LsLR.BrRu` | func | `(i32 i32) -> ()` |
| 239 | `LsLR.GWDq` | func | `(i32 i32) -> ()` |
| 240 | `LsLR.aa9O` | func | `(i32 i32) -> ()` |
| 241 | `LsLR.jXh9` | func | `(i32 i32) -> ()` |
| 242 | `LsLR.QAiI` | func | `(i32 i32) -> ()` |
| 243 | `LsLR.V7sx` | func | `(i32 i32) -> ()` |
| 244 | `LsLR.Kr8N` | func | `(i32 f32 f32) -> ()` |
| 245 | `LsLR.pdak` | func | `(i32 f32 f32) -> ()` |
| 246 | `LsLR.mOfP` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `LsLR.VV3J` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `LsLR.mfBj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `LsLR.VP1A` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `LsLR.bdS5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `LsLR.Nine` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `LsLR.N3M3` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `LsLR.Ndg9` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `LsLR.Bk9D` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `LsLR.eRs6` | func | `(i32) -> ()` |
| 256 | `LsLR.wRB3` | func | `(i32 i32) -> ()` |
| 257 | `LsLR.FodU` | func | `(i32 i32) -> ()` |
| 258 | `LsLR.p0pC` | func | `(i32 i32) -> ()` |
| 259 | `LsLR.W0eC` | func | `(i32 i32) -> ()` |
| 260 | `LsLR.arr9` | func | `(i32 i32) -> ()` |
| 261 | `LsLR.QCSz` | func | `(i32 i32) -> ()` |
| 262 | `LsLR.HFSo` | func | `(i32 i32) -> ()` |
| 263 | `LsLR.NpNV` | func | `(i32 i32) -> ()` |
| 264 | `LsLR.I9VD` | func | `(i32) -> (i32)` |
| 265 | `LsLR.oyEG` | func | `(i32) -> (i32)` |
| 266 | `LsLR.mOhD` | func | `(i32) -> (i32)` |
| 267 | `LsLR.ZR1E` | func | `(i32) -> (i32)` |
| 268 | `LsLR.ETOO` | func | `(i32) -> ()` |
| 269 | `LsLR.Qcux` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `LsLR.Z56b` | func | `(i32) -> ()` |
| 271 | `LsLR.dFBQ` | func | `(i32) -> (i32)` |
| 272 | `LsLR.kQGp` | func | `(i32) -> (i32)` |
| 273 | `LsLR.kFud` | func | `(i32 i32) -> ()` |
| 274 | `LsLR.nGhx` | func | `(i32) -> ()` |
| 275 | `LsLR.HAD1` | func | `(i32 i32) -> ()` |
| 276 | `LsLR.MpcQ` | func | `(i32) -> (i32)` |
| 277 | `LsLR.JzVN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `LsLR.uR32` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `LsLR.knIT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `LsLR.IYKV` | func | `(i32 i32) -> (i32)` |
| 281 | `LsLR.s24L` | func | `(i32 i32) -> (i32)` |
| 282 | `LsLR.Kexe` | func | `(i32 i32) -> (i32)` |
| 283 | `LsLR.G2iw` | func | `(f64) -> (i32)` |
| 284 | `LsLR.TUxJ` | func | `(i32 i32) -> (i32)` |
| 285 | `LsLR.geCO` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `jXiD` | func | 2545 | `(i32) -> (f64)` |
| `wdQa` | func | 1419 | `(i32 f64 f64) -> (i32)` |
| `V2Ao` | func | 3038 | `() -> ()` |
| `klXt` | func | 1554 | `(i32 f64) -> (f64)` |
| `jKqK` | func | 1782 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aM5u` | func | 1777 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `K3tD` | func | 2578 | `(i32 i32) -> (i32)` |
| `oK72` | func | 1332 | `(i32 i32) -> (i32)` |
| `EfqM` | func | 1668 | `(i32 i32 i32 i32) -> (i32)` |
| `K2J4` | func | 2894 | `(i32) -> ()` |
| `LNJe` | func | 3088 | `(i32 i32 i32) -> (i32 i32)` |
| `P03u` | func | 2667 | `() -> (i32)` |
| `hloQ` | func | 3283 | `() -> (i32)` |
| `cHgt` | func | 1880 | `(i32 i32 i32 i32) -> (i32)` |
| `WdM3` | func | 753 | `(i32 i32 i32 i32) -> (i32)` |
| `OvmP` | func | 2566 | `(i32 i32) -> ()` |
| `Voru` | func | 1698 | `(i32) -> ()` |
| `DK1d` | func | 2546 | `(i32) -> (i32)` |
| `bpjX` | func | 3175 | `() -> (i32)` |
| `OtYP` | func | 3094 | `(i32 i32) -> (i32 i32)` |
| `U8Uz` | func | 2549 | `(i32) -> (i32)` |
| `xHUs` | func | 907 | `(i32 i32) -> (i32)` |
| `KzCu` | func | 1520 | `(i32 i32 i32 i32) -> (i32)` |
| `i6Ci` | func | 2616 | `(i32 i32) -> ()` |
| `jzes` | func | 1497 | `(i32 i32 i32 i32) -> ()` |
| `sXVL` | func | 717 | `(i32) -> (i32)` |
| `ctYo` | func | 3119 | `() -> (i32 i32)` |
| `JCll` | func | 2883 | `(i32) -> (i32)` |
| `AeYM` | func | 2445 | `(i32 i32) -> (i32)` |
| `JPwW` | func | 2577 | `(i32 i32) -> (i32)` |
| `amQz` | func | 574 | `(i32 i32 i32) -> (i32)` |
| `Cogw` | func | 2503 | `(i32) -> (i32)` |
| `UOxL` | func | 2217 | `(i32 i32) -> (i32)` |
| `csa6` | func | 2000 | `(i32) -> (i32)` |
| `A7pz` | func | 2746 | `(i32 i32) -> ()` |
| `FaaS` | func | 1627 | `(i32 i32) -> ()` |
| `bDmO` | func | 2414 | `(i32 i32) -> (i32)` |
| `HlDU` | func | 1319 | `(i32) -> (i32)` |
| `S9Ek` | func | 1858 | `() -> (i32)` |
| `kyCe` | global | 2 | `` |
| `OSJB` | func | 605 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uVVf` | func | 2001 | `(i32 i32 i32 i32) -> ()` |
| `JTwH` | func | 3255 | `() -> (f64)` |
| `XAHt` | global | 1 | `` |
| `memory` | memory | 0 | `` |
| `M2oo` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `cNRd` | func | 1585 | `(i32 i32 i32 i32) -> (i32)` |
| `FEND` | func | 926 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `NUYV` | func | 1276 | `(i32 i32) -> (i32)` |
| `Ggqg` | func | 1133 | `(i32 i32) -> ()` |
| `nm2l` | func | 682 | `(i32 i32) -> (i32)` |
| `ksyA` | func | 3089 | `(i32 i32 i32) -> (i32 i32)` |
| `Irfg` | func | 3107 | `(i32) -> (i32 i32)` |
| `muj2` | func | 1615 | `(i32 i32) -> (i32)` |
| `f1dA` | func | 2576 | `(i32) -> (i32)` |
| `RJzq` | func | 1251 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `GZIu` | func | 2331 | `(i32 i32) -> ()` |
| `mD1y` | func | 1516 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KmXe` | func | 2567 | `(i32) -> (i32)` |
| `v6Fo` | func | 2585 | `(i32) -> (i32)` |
| `FSx8` | func | 3148 | `(i32 i32) -> ()` |
| `BN7Q` | func | 1905 | `(i32 i32 f64 f64 f64) -> ()` |
| `GaO9` | func | 3095 | `(i32 i32) -> (i32 i32)` |
| `hXEz` | func | 1311 | `(i32) -> (i32)` |
| `DWWX` | func | 1479 | `(i32) -> (i32)` |
| `dGdj` | func | 3118 | `() -> (i32 i32)` |
| `SXQB` | func | 2552 | `(i32) -> (i32)` |
| `dQxW` | func | 2415 | `(i32 i32) -> (i32)` |
| `dhvg` | func | 3098 | `(i32 i32) -> (i32 i32)` |
| `ue5J` | func | 1357 | `(i32 i32) -> (i32)` |
| `TpNR` | func | 2416 | `(i32 i32) -> (i32)` |
| `ti6B` | func | 1550 | `(i32 i32) -> (i32)` |
| `dtkh` | func | 2066 | `(i32 f64) -> (i32)` |
| `rFUl` | func | 3282 | `() -> (i32)` |
| `kNyj` | func | 2487 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `wGZu` | func | 1565 | `(i32 i32 i32) -> (i32)` |
| `o8Jq` | func | 3202 | `(i32 i32 i32) -> ()` |
| `yV7N` | func | 714 | `(f64) -> (f64)` |
| `pUGx` | func | 1245 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `xRwi` | func | 3117 | `() -> (i32 i32)` |
| `gYaU` | func | 2561 | `(i32 i32) -> ()` |
| `GnuB` | func | 1425 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Y4KY` | func | 2083 | `(i32 f64 f64 f64) -> (i32)` |
| `fUsu` | func | 3064 | `(i32 i32 i32 i32) -> (i32)` |
| `MuJ3` | func | 2565 | `(i32) -> (i32)` |
| `q9lp` | func | 906 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `EOd9` | func | 1246 | `(i32 i32 i32 i32) -> (i32)` |
| `bhSe` | func | 2362 | `(i32 i32) -> ()` |
| `ij2I` | func | 1445 | `(i32 i32) -> (i32)` |
| `sgBM` | func | 2647 | `(i32) -> ()` |
| `uKkz` | func | 3104 | `(i32) -> (i32 i32)` |
| `pvJ3` | func | 2553 | `(i32) -> (i32)` |
| `s4Al` | func | 3106 | `(i32) -> (i32 i32)` |
| `L7NH` | func | 2413 | `(i32 i32) -> (i32)` |
| `Fx9O` | func | 1848 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `NlaB` | func | 3103 | `(i32) -> (i32 i32)` |
| `ouWt` | func | 2181 | `(i32) -> (i32)` |
| `b81j` | func | 3070 | `(i32 i32) -> ()` |
| `hadi` | func | 2562 | `(i32) -> ()` |
| `guSE` | func | 2666 | `(i32 i32) -> ()` |
| `g49k` | func | 1913 | `(i32 i32) -> ()` |
| `jUva` | func | 431 | `(i32 f64 i32) -> (i32)` |
| `oRlL` | func | 638 | `(i32 i32) -> (i32)` |
| `rxpZ` | func | 3093 | `(i32 i32) -> (i32 i32)` |
| `iUUQ` | func | 2564 | `(i32) -> (i32)` |
| `wqiz` | func | 1373 | `(i32 i32 i32) -> (i32)` |
| `BV0u` | func | 2531 | `(i32 i32) -> ()` |
| `Nsl8` | func | 726 | `(i32 i32) -> (i32)` |
| `jbLN` | func | 2249 | `(i32 i32) -> (i32)` |
| `NFlo` | func | 1538 | `(i32 i32) -> (i32)` |
| `htss` | func | 2587 | `(i32) -> (i32)` |
| `nWPi` | func | 2039 | `(i32 i32) -> ()` |
| `GdAa` | func | 2408 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `R1Qi` | func | 3210 | `() -> ()` |
| `uTc4` | func | 2127 | `(i32 i32) -> (i32)` |
| `gHfM` | func | 2548 | `(i32) -> (i32)` |
| `eMC0` | func | 2551 | `(i32) -> (i32)` |
| `fg3d` | func | 1296 | `(i32 i32 i32) -> ()` |
| `peM1` | func | 2916 | `(i32) -> (i32)` |
| `EMZX` | func | 2873 | `(i32) -> (i32)` |
| `I47p` | func | 2734 | `(i32 i32) -> ()` |
| `ZqUa` | func | 2630 | `() -> (i32)` |
| `MTJd` | func | 3139 | `(i32 i32 i32 i32) -> ()` |
| `WuQ0` | func | 1295 | `(i32 i32 i32) -> (i32)` |
| `q9o1` | func | 3106 | `(i32) -> (i32 i32)` |
| `Xlvo` | func | 2554 | `(i32) -> (i32)` |
| `efNe` | func | 1863 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `ARxw` | func | 2206 | `(i32 f64) -> (i32)` |
| `r3m3` | func | 1924 | `(i32 i32) -> (i32)` |
| `AJOz` | func | 935 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c1Mk` | func | 3105 | `(i32) -> (i32 i32)` |
| `PPtL` | func | 1631 | `(i32 f64 f64 f64) -> (i32)` |
| `j6CL` | func | 2332 | `(i32 f64) -> (i32)` |
| `Vujj` | func | 1196 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cmhZ` | func | 1937 | `(i32) -> ()` |
| `Hwrc` | func | 2629 | `(i32) -> ()` |
| `cPlU` | func | 2550 | `(i32) -> (i32)` |
| `EBG5` | func | 2457 | `(i32 i32 i32 i32) -> (i32)` |
| `TUny` | func | 3058 | `(i32 i32) -> (i32)` |
| `PIQK` | func | 1476 | `() -> (i32)` |
| `B6jt` | func | 3260 | `(i32) -> ()` |
| `MWuj` | func | 1551 | `(i32 i32) -> (i32)` |
| `ziH9` | func | 2860 | `(i32) -> (i32)` |
| `mMMU` | func | 3099 | `(i32 i32) -> (i32 i32)` |
| `olvo` | func | 3096 | `(i32 i32) -> (i32 i32)` |
| `usrG` | func | 3259 | `(i32) -> (i32)` |
| `YRkz` | func | 2274 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NruM` | func | 2586 | `(i32) -> (i32)` |
| `g7Qr` | func | 2484 | `(i32) -> (i32)` |
| `Qsw0` | func | 1355 | `(i32) -> ()` |
| `errs` | func | 1471 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `JXhE` | func | 2390 | `(i32 i32 i32 i32) -> ()` |
| `Xrhw` | func | 1132 | `(i32 i32) -> (i32)` |
| `Xbzc` | func | 2853 | `(i32) -> (i32)` |
| `wEjO` | func | 1930 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `sndB` | func | 1738 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `OCWe` | func | 3097 | `(i32 i32) -> (i32 i32)` |
| `DVWN` | func | 3209 | `(i32) -> ()` |
| `bPE8` | func | 776 | `(i32 i32 i32) -> (i32)` |
| `HtsV` | func | 2102 | `(i32 i32) -> ()` |
| `eL2n` | func | 2547 | `(i32) -> (i32)` |
| `ARja` | func | 694 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zicz` | func | 2532 | `(i32) -> (i32)` |
| `ihL5` | func | 1795 | `(i32 i32) -> (i32)` |
| `wvFq` | func | 1418 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `PiLM` | func | 3216 | `(i32) -> ()` |
| `kQdd` | func | 1983 | `(i32) -> (i32)` |
| `EXPf` | func | 1526 | `(i32 i32) -> (i32)` |
| `t5dZ` | func | 3147 | `(i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 751 · max 751
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2042008, `i32` = i32.const 2042644

## Functions

- 3,007 bodies · 4,210,847 code bytes · avg 1.4 KB
- instruction scan: 3,007 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 102 |
| <= 128 bytes | 260 |
| <= 256 bytes | 384 |
| <= 512 bytes | 717 |
| <= 1024 bytes | 599 |
| <= 2048 bytes | 428 |
| <= 4096 bytes | 190 |
| <= 8192 bytes | 97 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 33 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 195,616 | 88,884 | local.get×26197, i32.const×9899, i32.load×5647, local.set×4870, local.tee×4578 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 110,592 | 53,600 | local.get×14997, i32.const×6406, i32.add×3145, local.set×3043, i32.load×2963 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 57,079 | 25,967 | local.get×7604, i32.const×3375, local.set×1420, i32.add×1326, i32.load×1296 |
| 3 | `(i32 i32) -> ()` | 105 | 36,497 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,740 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32) -> ()` | 15 | 19,041 | 9,074 | local.get×2257, i32.load×1171, local.tee×951, i32.const×889, end×645 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,783 | 8,539 | local.get×2421, i32.const×1119, i32.load×508, i32.add×391, local.tee×390 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 20 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,863 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 58 | 18,714 | 8,619 | local.get×2429, i32.const×1098, i32.add×490, i32.load×484, local.set×442 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 208 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 231 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 748 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1638 | `(i32 i32) -> (i32)` | 180 | 54,723 | 19,871 | local.get×6589, i32.const×2602, i64.store×1921, i64.const×1076, i64.load×1060 |
| 2066 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2688 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 2958 | `(i32 i32 i32 i32) -> ()` | 135 | 27,279 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 2977 | `(i32 i32) -> ()` | 146 | 34,411 | 15,292 | local.get×4289, i32.const×1997, local.set×814, local.tee×744, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 562,703 |
| `i32.const` | 236,274 |
| `local.tee` | 102,552 |
| `local.set` | 99,393 |
| `i32.load` | 97,821 |
| `i32.add` | 90,690 |
| `end` | 83,184 |
| `br_if` | 67,836 |
| `i32.store` | 48,555 |
| `block` | 39,122 |
| `i64.store` | 33,662 |
| `i64.const` | 33,512 |
| `if` | 31,878 |
| `call` | 30,825 |
| `i32.sub` | 25,322 |
| `i64.load` | 24,939 |
| `br` | 24,635 |
| `i32.eqz` | 20,596 |
| `i32.and` | 17,503 |
| `i32.shl` | 17,074 |
| `select` | 16,948 |
| `i32.ne` | 16,703 |
| `i32.load8_u` | 16,426 |
| `i32.eq` | 14,904 |
| `i32.store8` | 13,307 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,007/3,007 (degraded: 0)
