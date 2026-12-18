# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `wnn0nb.b9159c50` · analyzed 2026-12-19T01:31:24+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.b370305783a42ddd6165.wasm
> 6,132,461 bytes (5.8 MB) · sha256 `57b2d91ff87d1aff…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,122,630 → 6,132,461 bytes (+9,831)
- defined functions 3,363 → 3,367
- code bytes 4,701,734 → 4,710,599
- data bytes 1,368,050 → 1,369,016
- name-section module id `8ae5b885dc2f3630.13173` → `76589eadb9e0b6cd.13190`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)`; +1 × `(i32 i32 f64) -> ()`; +1 × `(i32 i32 i32 i32 i32) -> ()`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/182 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtarg`
- removed embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtarge`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,367 / 397 |
| Exports / imports | 182 / 398 |
| Code bytes (function bodies) | 4,710,599 (4.5 MB) |
| Total local variables | 35,912 |
| Instructions (scanable bodies) | 2,203,747 |
| Data segments / bytes | 4,133 / 1,369,016 |
| Element segments / entries | 1 / 899 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `76589eadb9e0b6cd.13190` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,647 | 190 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,431 | 3367 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,457 | 182 |
| 9 | element | 1,805 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,716,777 | 3367 |
| 11 | data | 1,402,458 | 4133 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `IFLW.QAxi` | memory | `[128..14648]` |
| 0 | `IFLW.KFCb` | func | `(i32) -> (i32)` |
| 1 | `IFLW.z8N7` | func | `(i32) -> (f64)` |
| 2 | `IFLW.oMpK` | func | `(i32) -> (i32)` |
| 3 | `IFLW.DuuK` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `IFLW.XK2z` | func | `(i32) -> (i32)` |
| 5 | `IFLW.X4vA` | func | `(i32) -> ()` |
| 6 | `IFLW.TKXH` | func | `(i32 i32) -> ()` |
| 7 | `IFLW.vlig` | func | `(i32 i32) -> ()` |
| 8 | `IFLW.LoRT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `IFLW.aBCC` | func | `(i32 i32) -> (i32)` |
| 10 | `IFLW.gsnY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `IFLW.L27Q` | func | `(i32 i32) -> (i32)` |
| 12 | `IFLW.qYlH` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `IFLW.go21` | func | `(i32) -> (i32)` |
| 14 | `IFLW.PzoB` | func | `(i32 i32) -> (i32)` |
| 15 | `IFLW.uIE9` | func | `(i32 i32) -> (i32)` |
| 16 | `IFLW.zM1v` | func | `(i32 i32) -> ()` |
| 17 | `IFLW.HYcz` | func | `(i32) -> (i32)` |
| 18 | `IFLW.VMXW` | func | `(i32) -> (i32)` |
| 19 | `IFLW.dRJA` | func | `(i32) -> (i32)` |
| 20 | `IFLW.ZxKF` | func | `(i32 i32) -> (i32)` |
| 21 | `IFLW.nuNJ` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `IFLW.pPw0` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `IFLW.Uu1v` | func | `(i32) -> (i32)` |
| 24 | `IFLW.xaTZ` | func | `(i32) -> (i32)` |
| 25 | `IFLW.vXd4` | func | `(i32) -> (i32)` |
| 26 | `IFLW.jmqp` | func | `(i32) -> (i32)` |
| 27 | `IFLW.WPM4` | func | `(i32) -> (i32)` |
| 28 | `IFLW.hV1m` | func | `(i32) -> (i32)` |
| 29 | `IFLW.DPR6` | func | `() -> (i32)` |
| 30 | `IFLW.NKOg` | func | `(i32 i32 i32) -> ()` |
| 31 | `IFLW.irm6` | func | `(i32 i32) -> (i32)` |
| 32 | `IFLW.AGN3` | func | `(i32) -> (i32)` |
| 33 | `IFLW.ADyw` | func | `(i32) -> (i32)` |
| 34 | `IFLW.UkxG` | func | `(i32) -> ()` |
| 35 | `IFLW.ySSJ` | func | `(i32) -> (i32)` |
| 36 | `IFLW.CwpM` | func | `(i32) -> (i32)` |
| 37 | `IFLW.BzgI` | func | `(i32) -> ()` |
| 38 | `IFLW.ql1a` | func | `(i32 i32) -> (i32)` |
| 39 | `IFLW.asZs` | func | `(i32 i32) -> ()` |
| 40 | `IFLW.SfRz` | func | `(i32 i32 i32) -> (i32)` |
| 41 | `IFLW.psqu` | func | `(i32) -> ()` |
| 42 | `IFLW.AUhe` | func | `(i32) -> ()` |
| 43 | `IFLW.TS1A` | func | `() -> (i32)` |
| 44 | `IFLW.yvTM` | func | `(i32 i32) -> (i32)` |
| 45 | `IFLW.hZoI` | func | `(i32 i32) -> (i32)` |
| 46 | `IFLW.E1sf` | func | `(i32) -> (i32)` |
| 47 | `IFLW.zlW3` | func | `(i32) -> (i32)` |
| 48 | `IFLW.eitm` | func | `(i32) -> (i32)` |
| 49 | `IFLW.zUdJ` | func | `(i32 i32) -> ()` |
| 50 | `IFLW.At6A` | func | `(i32) -> (i32)` |
| 51 | `IFLW.S6r5` | func | `(i32) -> ()` |
| 52 | `IFLW.Vsy5` | func | `(i32 i32) -> (i32)` |
| 53 | `IFLW.CreG` | func | `(i32) -> (i32)` |
| 54 | `IFLW.A0hV` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `IFLW.Jr2L` | func | `(i32) -> (i32)` |
| 56 | `IFLW.QoAH` | func | `(i32 i32) -> ()` |
| 57 | `IFLW.kBnc` | func | `(i32 i32) -> (i32)` |
| 58 | `IFLW.UCLQ` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `IFLW.LNNA` | func | `(i32 i32 i32) -> (i32)` |
| 60 | `IFLW.c81v` | func | `(i32) -> ()` |
| 61 | `IFLW.xNMH` | func | `(i32 i32 i32) -> ()` |
| 62 | `IFLW.aPh3` | func | `(i32 i32) -> ()` |
| 63 | `IFLW.WfDj` | func | `(i32) -> (i32)` |
| 64 | `IFLW.nOQe` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 65 | `IFLW.lNxQ` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 66 | `IFLW.ZQ35` | func | `(i32 i32 i32) -> ()` |
| 67 | `IFLW.QBfU` | func | `(i32) -> ()` |
| 68 | `IFLW.mlrH` | func | `(i32 i32 i32) -> ()` |
| 69 | `IFLW.ZPes` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `IFLW.d65D` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `IFLW.OnHA` | func | `(i32 i32 f64) -> ()` |
| 72 | `IFLW.DJhN` | func | `(i32) -> (i32)` |
| 73 | `IFLW.WkND` | func | `(i32 i32) -> ()` |
| 74 | `IFLW.DOLO` | func | `(i32 i32 i32) -> ()` |
| 75 | `IFLW.AVXS` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `IFLW.v4vn` | func | `(i32 i32) -> ()` |
| 77 | `IFLW.HaFD` | func | `(i32 i32 i32) -> ()` |
| 78 | `IFLW.ch6h` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `IFLW.F1yi` | func | `(i32) -> ()` |
| 80 | `IFLW.fHFl` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `IFLW.bfvt` | func | `(i32 i32 i32) -> ()` |
| 82 | `IFLW.dWCt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `IFLW.HREj` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `IFLW.dvOI` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `IFLW.RBKr` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `IFLW.QBVx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `IFLW.zmd0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `IFLW.iaqy` | func | `(i32 i32 i32) -> ()` |
| 89 | `IFLW.HaDA` | func | `(i32) -> ()` |
| 90 | `IFLW.sSdc` | func | `(i32) -> (i32)` |
| 91 | `IFLW.yj7g` | func | `(i32 i32) -> (i32)` |
| 92 | `IFLW.n6D1` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `IFLW.m5uJ` | func | `(i32 i32 i32) -> ()` |
| 94 | `IFLW.XPyC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `IFLW.Odvw` | func | `() -> (f64)` |
| 96 | `IFLW.l57B` | func | `() -> (f64)` |
| 97 | `IFLW.INnx` | func | `(i32 i32) -> ()` |
| 98 | `IFLW.W8kh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `IFLW.bX07` | func | `(i32) -> (i32)` |
| 100 | `IFLW.mh6v` | func | `(i32) -> (i32)` |
| 101 | `IFLW.VvPz` | func | `(i32) -> (i32)` |
| 102 | `IFLW.bQZ8` | func | `() -> (i32)` |
| 103 | `IFLW.Uy7H` | func | `() -> (i32)` |
| 104 | `IFLW.ePlL` | func | `() -> (i32)` |
| 105 | `IFLW.efpH` | func | `() -> (i32)` |
| 106 | `IFLW.A0X1` | func | `(i32 i32) -> (i32)` |
| 107 | `IFLW.Wkv2` | func | `(i32) -> ()` |
| 108 | `IFLW.M73n` | func | `(i32 i32) -> (i32)` |
| 109 | `IFLW.Tduw` | func | `(i32) -> (i32)` |
| 110 | `IFLW.hNBh` | func | `() -> (f64)` |
| 111 | `IFLW.nYmY` | func | `(i32 i32) -> (i32)` |
| 112 | `IFLW.czgK` | func | `(i32) -> (i32)` |
| 113 | `IFLW.iSYJ` | func | `(i32 i32) -> ()` |
| 114 | `IFLW.LMeV` | func | `(i32 i32) -> ()` |
| 115 | `IFLW.DCp2` | func | `(i32 i32) -> ()` |
| 116 | `IFLW.pAn7` | func | `(i32 f32) -> ()` |
| 117 | `IFLW.zD4c` | func | `(i32 f32) -> ()` |
| 118 | `IFLW.jUsW` | func | `(i32 i32) -> ()` |
| 119 | `IFLW.OlyD` | func | `(i32 i32) -> ()` |
| 120 | `IFLW.c8ev` | func | `(i32 i32) -> ()` |
| 121 | `IFLW.I53Y` | func | `(i32 i32) -> ()` |
| 122 | `IFLW.B5hC` | func | `(i32 i32 i32) -> ()` |
| 123 | `IFLW.Mg3p` | func | `(i32 i32) -> (i32)` |
| 124 | `IFLW.qt4h` | func | `(i32 i32) -> (i32)` |
| 125 | `IFLW.xE2w` | func | `(i32 i32) -> ()` |
| 126 | `IFLW.t7Ae` | func | `(i32 i32) -> ()` |
| 127 | `IFLW.buFS` | func | `(i32 i32) -> ()` |
| 128 | `IFLW.G3uV` | func | `(i32 i32) -> ()` |
| 129 | `IFLW.pwm8` | func | `(i32 f64) -> ()` |
| 130 | `IFLW.nSSg` | func | `(i32 f64) -> ()` |
| 131 | `IFLW.OBCF` | func | `(i32 i32) -> ()` |
| 132 | `IFLW.WL7n` | func | `(i32 i32 i32) -> ()` |
| 133 | `IFLW.TZ2v` | func | `(i32 i32) -> ()` |
| 134 | `IFLW.csh2` | func | `(i32 i32) -> (i32)` |
| 135 | `IFLW.zdGF` | func | `(i32 i32 i32) -> ()` |
| 136 | `IFLW.UqxU` | func | `(i32 i32 i32) -> ()` |
| 137 | `IFLW.Sdkk` | func | `(i32 i32) -> (i32)` |
| 138 | `IFLW.MeDK` | func | `(i32 i32) -> (i32)` |
| 139 | `IFLW.ZKsL` | func | `(i32 i32 i32) -> ()` |
| 140 | `IFLW.y0ux` | func | `(i32 i32 i32) -> ()` |
| 141 | `IFLW.XmR4` | func | `(i32 i32) -> (i32)` |
| 142 | `IFLW.k7J6` | func | `(i32) -> (i32)` |
| 143 | `IFLW.y2SJ` | func | `(i32) -> (i32)` |
| 144 | `IFLW.iqOo` | func | `(i32 i32) -> ()` |
| 145 | `IFLW.PgAK` | func | `(i32 i32) -> ()` |
| 146 | `IFLW.bLHe` | func | `(i32 i32) -> ()` |
| 147 | `IFLW.Xrpp` | func | `(i32 i32) -> ()` |
| 148 | `IFLW.qvz6` | func | `(i32 i32) -> ()` |
| 149 | `IFLW.qvo0` | func | `(i32 i32) -> ()` |
| 150 | `IFLW.eztx` | func | `(i32 i32) -> ()` |
| 151 | `IFLW.GwIN` | func | `(i32 f64) -> ()` |
| 152 | `IFLW.dmmZ` | func | `(i32 i32) -> ()` |
| 153 | `IFLW.uNrt` | func | `(i32 i32) -> ()` |
| 154 | `IFLW.nsWy` | func | `(i32 i32) -> ()` |
| 155 | `IFLW.xRxi` | func | `(i32 i32) -> ()` |
| 156 | `IFLW.PDsP` | func | `(i32 i32) -> ()` |
| 157 | `IFLW.s1fA` | func | `(i32 i32) -> ()` |
| 158 | `IFLW.h2iV` | func | `(i32 i32) -> ()` |
| 159 | `IFLW.BNUH` | func | `(i32 i32) -> ()` |
| 160 | `IFLW.zSJc` | func | `(i32 i32) -> ()` |
| 161 | `IFLW.XYWy` | func | `(i32 i32 i32) -> ()` |
| 162 | `IFLW.SEKb` | func | `(i32 i32 i32) -> ()` |
| 163 | `IFLW.KEa7` | func | `(i32 i32) -> (i32)` |
| 164 | `IFLW.dRky` | func | `(i32 i32) -> ()` |
| 165 | `IFLW.oXoL` | func | `(i32 i32) -> ()` |
| 166 | `IFLW.oI66` | func | `(i32 f64) -> ()` |
| 167 | `IFLW.TajU` | func | `(i32 i32) -> ()` |
| 168 | `IFLW.UqsF` | func | `(i32 i32) -> ()` |
| 169 | `IFLW.B1P0` | func | `(i32 i32) -> ()` |
| 170 | `IFLW.ZLNT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `IFLW.RbEJ` | func | `(i32 i32) -> ()` |
| 172 | `IFLW.IlXL` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `IFLW.VchM` | func | `(i32 f64) -> ()` |
| 174 | `IFLW.SZUn` | func | `(i32 f64) -> ()` |
| 175 | `IFLW.oWJj` | func | `(i32 f64) -> ()` |
| 176 | `IFLW.amuY` | func | `(i32 f64) -> ()` |
| 177 | `IFLW.H3le` | func | `(i32 i32) -> ()` |
| 178 | `IFLW.KrMs` | func | `(i32 i32) -> ()` |
| 179 | `IFLW.suxl` | func | `(i32 i32) -> ()` |
| 180 | `IFLW.b66y` | func | `(i32 i32) -> ()` |
| 181 | `IFLW.ucr8` | func | `(i32 i32) -> ()` |
| 182 | `IFLW.bz4X` | func | `(i32 i32 i32) -> ()` |
| 183 | `IFLW.VkDJ` | func | `(i32 i32) -> ()` |
| 184 | `IFLW.ng1m` | func | `(i32 f32) -> ()` |
| 185 | `IFLW.Yvcg` | func | `(i32 i32) -> ()` |
| 186 | `IFLW.mrGC` | func | `(i32 i32) -> ()` |
| 187 | `IFLW.jzcF` | func | `(i32 i32) -> ()` |
| 188 | `IFLW.tS32` | func | `(i32 i32) -> ()` |
| 189 | `IFLW.O9dV` | func | `(i32 i32) -> ()` |
| 190 | `IFLW.QVSb` | func | `(i32 i32) -> ()` |
| 191 | `IFLW.sfQk` | func | `(i32 i32) -> ()` |
| 192 | `IFLW.Yt9T` | func | `(i32 i32) -> ()` |
| 193 | `IFLW.Iuz9` | func | `(i32 i32) -> ()` |
| 194 | `IFLW.uGuu` | func | `(i32 i32) -> ()` |
| 195 | `IFLW.dBcA` | func | `(i32 i32) -> ()` |
| 196 | `IFLW.FKyV` | func | `(i32 i32) -> ()` |
| 197 | `IFLW.NzHA` | func | `(i32 i32) -> (i32)` |
| 198 | `IFLW.vifp` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `IFLW.qaq6` | func | `(i32 i32) -> ()` |
| 200 | `IFLW.BcJs` | func | `(i32 i32 i32) -> ()` |
| 201 | `IFLW.WiWR` | func | `(i32 i32) -> (i32)` |
| 202 | `IFLW.JA10` | func | `(i32) -> (i32)` |
| 203 | `IFLW.OSoU` | func | `(i32 i32) -> ()` |
| 204 | `IFLW.AadW` | func | `(i32 i32) -> ()` |
| 205 | `IFLW.lZmR` | func | `(i32 i32) -> ()` |
| 206 | `IFLW.U7WK` | func | `(i32 i32) -> ()` |
| 207 | `IFLW.C69e` | func | `(i32 i32) -> ()` |
| 208 | `IFLW.o6J0` | func | `(i32 i32) -> ()` |
| 209 | `IFLW.sxs8` | func | `(i32 i32) -> ()` |
| 210 | `IFLW.ivVC` | func | `(i32 i32) -> ()` |
| 211 | `IFLW.qsSb` | func | `(i32) -> (i32)` |
| 212 | `IFLW.klBS` | func | `(i32 i32 i32) -> ()` |
| 213 | `IFLW.tYeJ` | func | `(i32 i32) -> ()` |
| 214 | `IFLW.CGXc` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `IFLW.OgkU` | func | `(i32 i32) -> ()` |
| 216 | `IFLW.yelk` | func | `(i32) -> ()` |
| 217 | `IFLW.MqlU` | func | `(i32 i32) -> ()` |
| 218 | `IFLW.cJyl` | func | `(i32) -> (i32)` |
| 219 | `IFLW.bCOq` | func | `(i32 i32 i32) -> ()` |
| 220 | `IFLW.YL55` | func | `(i32 i32) -> ()` |
| 221 | `IFLW.yzRC` | func | `(i32 i32) -> ()` |
| 222 | `IFLW.UvO9` | func | `(i32 i32) -> ()` |
| 223 | `IFLW.cC2L` | func | `(i32 i32) -> ()` |
| 224 | `IFLW.nXXg` | func | `(i32 i32) -> (i32)` |
| 225 | `IFLW.tWru` | func | `(i32 i32) -> ()` |
| 226 | `IFLW.tywB` | func | `(i32 i32) -> ()` |
| 227 | `IFLW.vYk6` | func | `(i32 i32) -> ()` |
| 228 | `IFLW.PdDs` | func | `(i32 i32) -> ()` |
| 229 | `IFLW.mZTt` | func | `(i32 i32) -> ()` |
| 230 | `IFLW.Nxna` | func | `(i32 i32) -> ()` |
| 231 | `IFLW.wqWd` | func | `(i32 i32) -> ()` |
| 232 | `IFLW.Rlr2` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `IFLW.bBFj` | func | `(i32) -> (i32)` |
| 234 | `IFLW.L1ab` | func | `(i32) -> ()` |
| 235 | `IFLW.Rtut` | func | `(i32 f64) -> ()` |
| 236 | `IFLW.xU2J` | func | `(i32 i32) -> ()` |
| 237 | `IFLW.fqaZ` | func | `(i32 i32) -> ()` |
| 238 | `IFLW.UMvj` | func | `(i32 i32 i32) -> ()` |
| 239 | `IFLW.Q0HR` | func | `(i32 i32) -> (i32)` |
| 240 | `IFLW.AnCx` | func | `(i32 i32) -> ()` |
| 241 | `IFLW.RjWe` | func | `(i32 i32) -> ()` |
| 242 | `IFLW.Bg0B` | func | `(i32 i32) -> ()` |
| 243 | `IFLW.tAPE` | func | `(i32 i32 i32) -> ()` |
| 244 | `IFLW.VE8G` | func | `(i32 i32) -> ()` |
| 245 | `IFLW.tEsh` | func | `(i32 i32) -> ()` |
| 246 | `IFLW.Xdy7` | func | `(i32 i32) -> ()` |
| 247 | `IFLW.MFYt` | func | `(i32 i32 i32) -> ()` |
| 248 | `IFLW.zuqp` | func | `(i32 i32) -> ()` |
| 249 | `IFLW.Q6Cn` | func | `(i32 i32) -> ()` |
| 250 | `IFLW.x4M0` | func | `(i32 i32 i32) -> ()` |
| 251 | `IFLW.IesK` | func | `(i32 i32) -> (i32)` |
| 252 | `IFLW.zQis` | func | `(i32 i32) -> ()` |
| 253 | `IFLW.emso` | func | `(i32 i32 i32) -> ()` |
| 254 | `IFLW.Eo9Y` | func | `(i32 i32) -> ()` |
| 255 | `IFLW.O0JQ` | func | `(i32 f64) -> ()` |
| 256 | `IFLW.dBAa` | func | `(i32 i32) -> ()` |
| 257 | `IFLW.bQyQ` | func | `(i32 f64) -> ()` |
| 258 | `IFLW.Dahp` | func | `(i32 i32 i32) -> ()` |
| 259 | `IFLW.Hvhq` | func | `(i32 i32) -> ()` |
| 260 | `IFLW.dvjJ` | func | `(i32 i32 i32) -> ()` |
| 261 | `IFLW.ULYG` | func | `(i32 i32) -> ()` |
| 262 | `IFLW.u7JL` | func | `(i32 i32) -> ()` |
| 263 | `IFLW.VVWp` | func | `(i32 i32) -> ()` |
| 264 | `IFLW.Yqid` | func | `(i32 i32 i32) -> ()` |
| 265 | `IFLW.doXd` | func | `(i32 i32) -> ()` |
| 266 | `IFLW.tIOv` | func | `(i32 i32) -> ()` |
| 267 | `IFLW.BIJk` | func | `(i32 i32) -> ()` |
| 268 | `IFLW.DzXg` | func | `(i32 i32) -> ()` |
| 269 | `IFLW.b2C3` | func | `(i32 f32) -> ()` |
| 270 | `IFLW.YdY5` | func | `(i32 f32) -> ()` |
| 271 | `IFLW.ne7h` | func | `(i32 i32) -> ()` |
| 272 | `IFLW.nJk6` | func | `(i32 i32) -> ()` |
| 273 | `IFLW.DBbS` | func | `(i32 i32) -> ()` |
| 274 | `IFLW.iQjz` | func | `(i32 i32) -> ()` |
| 275 | `IFLW.EJ57` | func | `(i32 i32) -> ()` |
| 276 | `IFLW.X0nD` | func | `(i32 i32) -> ()` |
| 277 | `IFLW.r6VO` | func | `(i32 i32) -> ()` |
| 278 | `IFLW.ad7q` | func | `(i32 i32) -> ()` |
| 279 | `IFLW.LI0w` | func | `(i32 i32) -> ()` |
| 280 | `IFLW.d8WH` | func | `(i32 i32) -> ()` |
| 281 | `IFLW.DxUV` | func | `(i32 i32) -> ()` |
| 282 | `IFLW.UBjw` | func | `(i32 i32) -> ()` |
| 283 | `IFLW.OQOT` | func | `(i32 i32) -> ()` |
| 284 | `IFLW.Z7ly` | func | `(i32 i32) -> ()` |
| 285 | `IFLW.gLj1` | func | `(i32 i32) -> ()` |
| 286 | `IFLW.klry` | func | `(i32 i32) -> ()` |
| 287 | `IFLW.CPmv` | func | `(i32 i32) -> ()` |
| 288 | `IFLW.o7XJ` | func | `(i32 i32) -> ()` |
| 289 | `IFLW.oVmS` | func | `(i32 i32 i32) -> ()` |
| 290 | `IFLW.nfS0` | func | `(i32 i32 i32) -> ()` |
| 291 | `IFLW.FvpN` | func | `(i32 i32) -> ()` |
| 292 | `IFLW.CIru` | func | `(i32 i32) -> ()` |
| 293 | `IFLW.fI3x` | func | `(i32 i32) -> ()` |
| 294 | `IFLW.MxHr` | func | `(i32 i32) -> ()` |
| 295 | `IFLW.TZ4S` | func | `(i32 i32) -> ()` |
| 296 | `IFLW.h2iU` | func | `(i32 i32) -> ()` |
| 297 | `IFLW.IPEu` | func | `(i32 i32) -> ()` |
| 298 | `IFLW.sf9C` | func | `(i32 i32) -> ()` |
| 299 | `IFLW.sHbl` | func | `(i32 i32) -> ()` |
| 300 | `IFLW.jV7n` | func | `(i32 i32) -> ()` |
| 301 | `IFLW.OPiE` | func | `(i32 i32) -> ()` |
| 302 | `IFLW.WXgx` | func | `(i32 i32) -> (i32)` |
| 303 | `IFLW.ksFr` | func | `(i32 i32) -> ()` |
| 304 | `IFLW.YPgo` | func | `(i32 i32 i32) -> ()` |
| 305 | `IFLW.LZPM` | func | `(i32 i32) -> ()` |
| 306 | `IFLW.kBW4` | func | `(i32 i32) -> ()` |
| 307 | `IFLW.bneR` | func | `(i32 i32) -> ()` |
| 308 | `IFLW.KlmV` | func | `(i32 i32 i32) -> ()` |
| 309 | `IFLW.KIo0` | func | `(i32 i32) -> (i32)` |
| 310 | `IFLW.Bt6u` | func | `(i32 i32 i32) -> ()` |
| 311 | `IFLW.POhl` | func | `(i32 i32 i32) -> ()` |
| 312 | `IFLW.JwWI` | func | `(i32 i32) -> ()` |
| 313 | `IFLW.fmvK` | func | `(i32 i32) -> ()` |
| 314 | `IFLW.CsMY` | func | `(i32 i32) -> ()` |
| 315 | `IFLW.LHFU` | func | `(i32 i32) -> ()` |
| 316 | `IFLW.N6O8` | func | `(i32 i32) -> (i32)` |
| 317 | `IFLW.JoaD` | func | `(i32) -> (i32)` |
| 318 | `IFLW.RWgE` | func | `(i32) -> (i32)` |
| 319 | `IFLW.PeXy` | func | `(i32) -> (i32)` |
| 320 | `IFLW.s5ev` | func | `(i32) -> (i32)` |
| 321 | `IFLW.e3rg` | func | `(i32) -> (i32)` |
| 322 | `IFLW.WffY` | func | `(i32) -> (i32)` |
| 323 | `IFLW.bgtB` | func | `(i32) -> (i32)` |
| 324 | `IFLW.IX3D` | func | `(i32) -> (i32)` |
| 325 | `IFLW.Bfdn` | func | `(i32) -> (i32)` |
| 326 | `IFLW.Pbsw` | func | `(i32) -> (i32)` |
| 327 | `IFLW.AYDt` | func | `(i32) -> (i32)` |
| 328 | `IFLW.fEXK` | func | `(i32) -> (i32)` |
| 329 | `IFLW.w700` | func | `(i32) -> (i32)` |
| 330 | `IFLW.GRzt` | func | `(i32) -> (i32)` |
| 331 | `IFLW.QCxx` | func | `(i32) -> (f64)` |
| 332 | `IFLW.lErF` | func | `(i32) -> (f64)` |
| 333 | `IFLW.ISJj` | func | `(i32) -> (i32)` |
| 334 | `IFLW.nqPM` | func | `(i32) -> (f64)` |
| 335 | `IFLW.Bq9m` | func | `(i32) -> (i32)` |
| 336 | `IFLW.gqjx` | func | `(i32) -> (i32)` |
| 337 | `IFLW.RP2R` | func | `(i32) -> (i32)` |
| 338 | `IFLW.FoQ3` | func | `(i32) -> (i32)` |
| 339 | `IFLW.FlY5` | func | `(i32) -> (i32)` |
| 340 | `IFLW.K39y` | func | `(i32) -> (i32)` |
| 341 | `IFLW.N6Jk` | func | `(i32) -> (i32)` |
| 342 | `IFLW.Cpiz` | func | `(i32) -> (i32)` |
| 343 | `IFLW.s0Zo` | func | `(i32) -> (i32)` |
| 344 | `IFLW.vd98` | func | `(i32) -> (i32)` |
| 345 | `IFLW.G74Q` | func | `(i32) -> (i32)` |
| 346 | `IFLW.L3AX` | func | `(i32) -> (i32)` |
| 347 | `IFLW.RTm2` | func | `(i32) -> (i32)` |
| 348 | `IFLW.oe1V` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `IFLW.J6NY` | func | `() -> (i32)` |
| 350 | `IFLW.UE1J` | func | `(i32 i32) -> ()` |
| 351 | `IFLW.TQE9` | func | `(i32 i32 i32) -> ()` |
| 352 | `IFLW.zCmX` | func | `(i32 i32 i32) -> ()` |
| 353 | `IFLW.MpQK` | func | `(i32 i32) -> (i32)` |
| 354 | `IFLW.uSTv` | func | `(i32) -> (i32)` |
| 355 | `IFLW.vg8v` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `IFLW.IBMj` | func | `(i32) -> ()` |
| 357 | `IFLW.mVcz` | func | `(i32) -> (i32)` |
| 358 | `IFLW.fH3Q` | func | `(i32 i32) -> ()` |
| 359 | `IFLW.dKIh` | func | `(i32) -> (i32)` |
| 360 | `IFLW.jcPv` | func | `(i32) -> (i32)` |
| 361 | `IFLW.cvuj` | func | `(i32) -> (i32)` |
| 362 | `IFLW.CQuW` | func | `(i32) -> (i32)` |
| 363 | `IFLW.W0r8` | func | `(i32) -> (i32)` |
| 364 | `IFLW.eKcJ` | func | `(i32 i32) -> ()` |
| 365 | `IFLW.kKxC` | func | `(i32 i32) -> ()` |
| 366 | `IFLW.yJE5` | func | `(i32 i32) -> ()` |
| 367 | `IFLW.MvNh` | func | `(i32 i32) -> ()` |
| 368 | `IFLW.MpOg` | func | `(i32 i32) -> ()` |
| 369 | `IFLW.BLAC` | func | `(i32 i32) -> ()` |
| 370 | `IFLW.nY26` | func | `(i32 i32) -> ()` |
| 371 | `IFLW.efka` | func | `(i32 i32 i32) -> ()` |
| 372 | `IFLW.r0Hf` | func | `(i32 i32) -> ()` |
| 373 | `IFLW.ruML` | func | `(i32 i32) -> (i32)` |
| 374 | `IFLW.Gh8x` | func | `(i32) -> (i32)` |
| 375 | `IFLW.qLDL` | func | `(i32) -> (i32)` |
| 376 | `IFLW.bgne` | func | `(i32 i32) -> ()` |
| 377 | `IFLW.NxHS` | func | `(i32) -> (i32)` |
| 378 | `IFLW.Znsc` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `IFLW.RAtW` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `IFLW.R3Sc` | func | `(i32 i32) -> ()` |
| 381 | `IFLW.phcx` | func | `(i32) -> (i32)` |
| 382 | `IFLW.LMRc` | func | `(i32) -> (i32)` |
| 383 | `IFLW.IAZc` | func | `(i32) -> (i32)` |
| 384 | `IFLW.LbYm` | func | `(i32) -> (i32)` |
| 385 | `IFLW.Yo5y` | func | `(i32) -> (i32)` |
| 386 | `IFLW.mz7W` | func | `(i32) -> (i32)` |
| 387 | `IFLW.LR7D` | func | `(i32 i32) -> ()` |
| 388 | `IFLW.I6Z6` | func | `(i32 i32) -> (i32)` |
| 389 | `IFLW.Av0x` | func | `(i32 i32) -> (i32)` |
| 390 | `IFLW.PdCy` | func | `(i32 i32) -> (i32)` |
| 391 | `IFLW.a9GN` | func | `(i32 i32) -> (i32)` |
| 392 | `IFLW.c69O` | func | `(i32 i32) -> (i32)` |
| 393 | `IFLW.N6Gp` | func | `(i32 i32) -> (i32)` |
| 394 | `IFLW.U7rX` | func | `(f64) -> (i32)` |
| 395 | `IFLW.d5Ir` | func | `(i32 i32) -> (i32)` |
| 396 | `IFLW.AeOz` | func | `(i32 i32) -> (i32)` |

## Exports

182 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `kL1c` | func | 2658 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `OSEr` | func | 2913 | `() -> (i32)` |
| `N5AY` | func | 2922 | `(i32) -> (i32)` |
| `bJ4F` | func | 2757 | `(i32 i32) -> (i32)` |
| `AeoW` | global | 1 | `` |
| `xSOT` | func | 1038 | `(i32 i32) -> (i32)` |
| `FJex` | func | 1809 | `(i32 i32) -> (i32)` |
| `M5ME` | func | 2941 | `(i32) -> (i32)` |
| `hZFw` | func | 2963 | `(i32) -> (i32)` |
| `aAYj` | func | 2540 | `(i32 i32) -> (i32)` |
| `alwc` | func | 3746 | `(f64) -> (f64)` |
| `ShH4` | func | 2921 | `(i32) -> (i32)` |
| `EqRd` | func | 3529 | `(i32 i32) -> (i32 i32)` |
| `dbS7` | func | 1551 | `(i32 i32) -> (i32)` |
| `NYHp` | func | 832 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Bm7k` | func | 3750 | `() -> (i32)` |
| `ti7h` | func | 3462 | `() -> ()` |
| `CWLG` | func | 1873 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PJtZ` | func | 3544 | `(i32) -> (i32 i32)` |
| `v8NU` | func | 2528 | `(i32 f64) -> (i32)` |
| `mDBS` | func | 2943 | `(i32 i32) -> ()` |
| `Shd4` | func | 3281 | `(i32) -> (i32)` |
| `wVcZ` | func | 3526 | `(i32 i32) -> (i32 i32)` |
| `lQ6V` | func | 3592 | `(i32 i32 i32) -> (i32)` |
| `fxkX` | func | 3518 | `(i32 i32 i32) -> (i32 i32)` |
| `LYGX` | func | 3751 | `() -> (i32)` |
| `IZFI` | func | 1582 | `(i32 i32) -> (i32)` |
| `a5LQ` | func | 820 | `(i32 i32) -> (i32)` |
| `IpIC` | func | 2964 | `(i32) -> (i32)` |
| `Is5s` | func | 2927 | `(i32) -> (i32)` |
| `eqmv` | func | 2919 | `(i32) -> (i32)` |
| `P8fV` | func | 1986 | `(i32) -> ()` |
| `znhA` | func | 1083 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `RkDW` | func | 3542 | `(i32) -> (i32 i32)` |
| `D0eA` | func | 3148 | `(i32 i32 i32) -> (i32)` |
| `zWwS` | func | 3145 | `(i32 i32) -> ()` |
| `ZCVz` | func | 3303 | `(i32) -> ()` |
| `pDPc` | func | 2735 | `(i32 i32 i32 i32) -> ()` |
| `mKPs` | func | 3517 | `(i32 i32 i32) -> (i32 i32)` |
| `mrUq` | func | 3557 | `() -> (i32 i32)` |
| `u6iS` | func | 2323 | `(i32) -> (i32)` |
| `kbub` | func | 3528 | `(i32 i32) -> (i32 i32)` |
| `PIut` | func | 1452 | `(i32 i32 i32 i32) -> (i32)` |
| `zIwU` | func | 1710 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `sbvK` | func | 2504 | `(i32) -> (i32)` |
| `cHhV` | func | 1645 | `(i32 f64 f64) -> (i32)` |
| `RHbp` | func | 1021 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `obY6` | func | 3531 | `(i32 i32) -> (i32 i32)` |
| `ofyM` | func | 2918 | `(i32) -> (f64)` |
| `XbSf` | func | 2239 | `(i32 i32) -> (i32)` |
| `gAt0` | func | 1812 | `(i32 f64) -> (f64)` |
| `VUSx` | func | 2938 | `(i32) -> ()` |
| `Yu4E` | func | 2454 | `(i32 i32 f64) -> ()` |
| `U92p` | func | 1064 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `r4vs` | func | 1808 | `(i32 i32) -> (i32)` |
| `I3Vr` | func | 2903 | `(i32) -> (i32)` |
| `rxUg` | func | 3761 | `(i32) -> ()` |
| `FNW3` | func | 2194 | `(i32 i32 i32 i32) -> (i32)` |
| `EbU4` | func | 3527 | `(i32 i32) -> (i32 i32)` |
| `pmeD` | func | 2953 | `(i32) -> (i32)` |
| `GBB9` | func | 3556 | `() -> (i32 i32)` |
| `BIKw` | func | 2937 | `(i32 i32) -> ()` |
| `WwjE` | func | 3130 | `(i32 i32) -> ()` |
| `QIt7` | func | 3653 | `(i32 i32 i32) -> ()` |
| `ywSw` | func | 3745 | `() -> (i32)` |
| `AYPq` | func | 2324 | `(i32 i32 i32 i32) -> ()` |
| `eD8i` | func | 1596 | `(i32 i32 i32) -> (i32)` |
| `eSHi` | func | 3620 | `() -> (i32)` |
| `LRw4` | func | 2167 | `() -> (i32)` |
| `aWup` | func | 2939 | `(i32 i32 i32) -> (i32)` |
| `iY0i` | func | 1952 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TFM0` | func | 2920 | `(i32) -> (i32)` |
| `G7CI` | func | 3292 | `(i32) -> (i32)` |
| `RIOi` | func | 2942 | `(i32) -> (i32)` |
| `bkF2` | func | 1338 | `(i32 i32) -> ()` |
| `Ii0V` | func | 2993 | `(i32 i32) -> ()` |
| `ozkx` | func | 862 | `(i32) -> (i32)` |
| `DYeQ` | func | 1774 | `(i32 i32) -> (i32)` |
| `YpaI` | func | 1907 | `(i32 f64 f64 f64) -> (i32)` |
| `OMsk` | func | 2700 | `(i32 i32) -> ()` |
| `hzGd` | func | 3258 | `(i32) -> (i32)` |
| `mjQy` | func | 2576 | `(i32 i32) -> (i32)` |
| `PDMV` | func | 2431 | `(i32 i32) -> (i32)` |
| `yRKw` | func | 3497 | `(i32 i32) -> ()` |
| `IJnT` | func | 1760 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jRns` | func | 2954 | `(i32 i32) -> (i32)` |
| `chKn` | func | 1935 | `(i32 i32 i32 i32 i32) -> ()` |
| `HcGf` | func | 3583 | `(i32 i32 i32 i32) -> ()` |
| `dica` | func | 2924 | `(i32) -> (i32)` |
| `zMnz` | func | 3532 | `(i32 i32) -> (i32 i32)` |
| `y8nW` | func | 3558 | `() -> (i32 i32)` |
| `B2a0` | func | 2758 | `(i32 i32) -> (i32)` |
| `k79J` | func | 1666 | `(i32 i32) -> (i32)` |
| `cEbA` | func | 2925 | `(i32) -> (i32)` |
| `qUMS` | func | 2226 | `(i32 i32) -> ()` |
| `MlhN` | func | 3540 | `(i32) -> (i32 i32)` |
| `Uq2Q` | func | 1644 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `yk5C` | func | 2902 | `(i32 i32) -> ()` |
| `OfSJ` | func | 1651 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `aUj3` | func | 1721 | `(i32) -> (i32)` |
| `Su3w` | func | 1527 | `(i32) -> (i32)` |
| `hX2c` | func | 2923 | `(i32) -> (i32)` |
| `UhDE` | func | 901 | `(i32 i32 i32 i32) -> (i32)` |
| `wbQ2` | func | 2845 | `(i32) -> (i32)` |
| `tj3O` | func | 1903 | `(i32 i32) -> ()` |
| `TMpR` | func | 2630 | `(i32 f64) -> (i32)` |
| `Q0qV` | func | 1669 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `lrJ9` | func | 1547 | `(i32) -> ()` |
| `KGI8` | func | 3483 | `(i32 i32) -> (i32)` |
| `MobU` | func | 906 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `iYGn` | func | 2602 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gYdv` | func | 2965 | `(i32) -> (i32)` |
| `oeze` | func | 1741 | `(i32 i32 i32 i32) -> ()` |
| `mc18` | func | 2811 | `(i32 i32 i32 i32) -> (i32)` |
| `PUql` | func | 3051 | `(i32 i32) -> ()` |
| `hWqq` | func | 3052 | `() -> (i32)` |
| `x1qe` | func | 3676 | `(i32) -> ()` |
| `JJb8` | func | 2411 | `(i32 f64 f64 f64) -> (i32)` |
| `txCl` | global | 2 | `` |
| `oLga` | func | 2070 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iK69` | func | 730 | `(i32 i32) -> (i32)` |
| `lQ96` | func | 2820 | `(i32) -> (f64)` |
| `BVPt` | func | 3543 | `(i32) -> (i32 i32)` |
| `fDTd` | func | 1792 | `(i32 i32) -> (i32)` |
| `pUoy` | func | 1065 | `(i32 i32) -> (i32)` |
| `g0fc` | func | 716 | `(i32 i32 i32) -> (i32)` |
| `Cj2L` | func | 3539 | `(i32) -> (i32 i32)` |
| `fCxj` | func | 1768 | `(i32 i32 i32 i32) -> (i32)` |
| `V1Vg` | func | 3594 | `(i32 i32 i32) -> ()` |
| `xmXX` | func | 2154 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `PJDr` | func | 2080 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XTwv` | func | 2670 | `(i32 i32) -> ()` |
| `LW7Q` | func | 3330 | `(i32) -> (i32)` |
| `YnOI` | func | 3029 | `(i32) -> ()` |
| `QdhB` | func | 3720 | `(i32) -> ()` |
| `zG3w` | func | 872 | `(i32 i32) -> (i32)` |
| `oK3P` | func | 1716 | `() -> (i32)` |
| `xRxh` | func | 1337 | `(i32 i32) -> (i32)` |
| `Uyih` | func | 3714 | `() -> (f64)` |
| `RcWe` | func | 2760 | `(i32 i32) -> (i32)` |
| `hj3I` | func | 3491 | `(i32 i32 i32 i32) -> (i32)` |
| `ktTO` | func | 2759 | `(i32 i32) -> (i32)` |
| `Zloa` | func | 2095 | `(i32 i32) -> (i32)` |
| `c2rm` | func | 3719 | `(i32) -> (i32)` |
| `nVbz` | func | 556 | `(i32 f64 i32) -> (i32)` |
| `zSlL` | func | 3011 | `(i32) -> ()` |
| `Z0UX` | func | 1487 | `(i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `S1qi` | func | 2793 | `(i32 i32) -> (i32)` |
| `rY4p` | func | 3665 | `() -> ()` |
| `l4T5` | func | 1822 | `(i32 i32 i32) -> (i32)` |
| `m6IK` | func | 2246 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `sqeQ` | func | 1507 | `(i32 i32 i32) -> (i32)` |
| `UNsV` | func | 1536 | `(i32) -> (i32)` |
| `C81z` | func | 1846 | `(i32 i32 i32 i32) -> (i32)` |
| `hZu1` | func | 3350 | `(i32) -> (f64)` |
| `t9et` | func | 2174 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `BkZL` | func | 1116 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mRhm` | func | 3736 | `() -> (i32)` |
| `irKw` | func | 3518 | `(i32 i32 i32) -> (i32 i32)` |
| `ALHS` | func | 2304 | `(i32) -> (i32)` |
| `Airh` | func | 2029 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `JZAy` | func | 2944 | `(i32) -> (i32)` |
| `lvfc` | func | 2866 | `(i32) -> (i32)` |
| `m0Xh` | func | 3265 | `(i32) -> (i32)` |
| `CGFC` | func | 2926 | `(i32) -> (i32)` |
| `Yxk0` | func | 1890 | `(i32 i32) -> (i32)` |
| `oOxW` | func | 2966 | `(i32 i32) -> ()` |
| `VGqk` | func | 2366 | `(i32 i32) -> ()` |
| `eSr3` | func | 919 | `(i32 i32 i32) -> (i32)` |
| `SxeK` | func | 2955 | `(i32 i32) -> (i32)` |
| `aovX` | func | 1951 | `(i32 i32 i32 i32) -> (i32)` |
| `AI00` | func | 3518 | `(i32 i32 i32) -> (i32 i32)` |
| `nVRl` | func | 1451 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `X0in` | func | 3541 | `(i32) -> (i32 i32)` |
| `YzWB` | func | 3530 | `(i32 i32) -> (i32 i32)` |
| `OS4A` | func | 2430 | `(i32 i32) -> ()` |
| `ruST` | func | 3663 | `(i32) -> ()` |
| `WpYH` | func | 3518 | `(i32 i32 i32) -> (i32 i32)` |
| `VG5C` | func | 2220 | `(i32 i32 f64 f64 f64) -> ()` |
| `PVkC` | func | 2250 | `(i32) -> ()` |
| `Qi3S` | func | 2394 | `(i32 f64) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 900 · max 900
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2585896, `i32` = i32.const 2586884

## Functions

- 3,367 bodies · 4,710,599 code bytes · avg 1.4 KB
- instruction scan: 3,367 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 187 |
| <= 64 bytes | 120 |
| <= 128 bytes | 293 |
| <= 256 bytes | 438 |
| <= 512 bytes | 777 |
| <= 1024 bytes | 689 |
| <= 2048 bytes | 476 |
| <= 4096 bytes | 204 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 39 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 199,042 | 90,089 | local.get×26535, i32.const×9933, i32.load×5678, local.set×4931, local.tee×4653 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 109,672 | 52,929 | local.get×14945, i32.const×6246, i32.add×3137, local.set×2995, i32.load×2924 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 104,760 | 46,673 | local.get×14054, i32.const×5704, local.set×2564, i32.load×2181, i32.add×2135 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 5 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,104 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 75 | 29,603 | 14,235 | local.get×3820, i32.const×1919, local.set×726, br_if×647, i32.load×600 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 22,312 | 10,574 | local.get×2559, i32.load×1243, i32.const×1126, local.tee×1054, end×792 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 12 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 123 | 25,236 | 9,484 | local.get×3503, i32.const×1137, i64.store×981, i32.store×751, i64.const×571 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,394 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 24 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,188 | 11,134 | local.get×2692, i32.const×1729, local.set×743, end×610, block×467 |
| 32 | `(i32 i32 i32 i32) -> (i32)` | 173 | 41,584 | 18,656 | local.get×5288, i32.const×2111, local.set×1027, i32.load×942, br_if×922 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 219 | `(i32 i32) -> ()` | 10 | 39,278 | 18,981 | local.get×6736, i32.load×1864, i32.const×1390, end×1207, i32.add×1074 |
| 247 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 822 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 915 | `(i32 i32) -> (i32)` | 73 | 25,508 | 10,149 | local.get×3100, i32.const×1287, i64.store×640, local.set×526, i32.load×446 |
| 1842 | `(i32 i32) -> (i32)` | 179 | 55,241 | 19,896 | local.get×6651, i32.const×2569, i64.store×1989, i64.const×1108, i64.load×1096 |
| 2293 | `(i32 i32) -> ()` | 112 | 41,555 | 18,413 | local.get×5364, i32.const×1762, local.set×958, local.tee×779, end×705 |
| 2999 | `(i32 i32) -> ()` | 405 | 145,072 | 65,057 | local.get×18663, i32.const×8134, local.set×3864, i32.load×3160, end×2821 |
| 3304 | `(i32 i32 i32 i32) -> ()` | 135 | 26,948 | 12,234 | local.get×3613, i32.const×1360, local.tee×612, br_if×591, local.set×579 |
| 3327 | `(i32 i32) -> ()` | 157 | 35,027 | 15,597 | local.get×4403, i32.const×2007, local.set×848, local.tee×743, i32.add×693 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDist
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 630,398 |
| `i32.const` | 265,557 |
| `local.tee` | 114,918 |
| `local.set` | 110,975 |
| `i32.load` | 106,630 |
| `i32.add` | 100,919 |
| `end` | 92,052 |
| `br_if` | 74,634 |
| `i32.store` | 53,453 |
| `block` | 43,091 |
| `i64.store` | 38,600 |
| `i64.const` | 36,671 |
| `call` | 35,428 |
| `if` | 35,318 |
| `i64.load` | 28,526 |
| `i32.sub` | 28,110 |
| `br` | 26,845 |
| `i32.eqz` | 22,541 |
| `select` | 20,206 |
| `i32.load8_u` | 19,310 |
| `i32.and` | 19,301 |
| `i32.ne` | 18,581 |
| `i32.shl` | 18,543 |
| `i32.eq` | 16,294 |
| `i32.store8` | 15,411 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,367/3,367 (degraded: 0)
