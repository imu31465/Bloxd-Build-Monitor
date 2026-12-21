# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `dgk76.0ac415f8` · analyzed 2026-12-21T13:26:07+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.e573fedbefc84bff73fd.wasm
> 6,605,639 bytes (6.3 MB) · sha256 `5cfe6f748879e889…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `fc9a4d60d81634e1.11882` → `84ce022cc5e3a2d9.11882` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/183 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,278 / 306 |
| Exports / imports | 183 / 307 |
| Code bytes (function bodies) | 4,557,972 (4.3 MB) |
| Total local variables | 34,739 |
| Instructions (scanable bodies) | 2,134,517 |
| Data segments / bytes | 7,105 / 1,972,468 |
| Element segments / entries | 1 / 812 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `84ce022cc5e3a2d9.11882` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,681 | 196 |
| 2 | import | 3,690 | 307 |
| 3 | function | 3,347 | 3278 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,465 | 183 |
| 9 | element | 1,631 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,564,003 | 3278 |
| 11 | data | 2,029,718 | 7105 |
| 0 | custom:name | 30 | — |

## Types

196 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

307 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ZPDf.zQ2t` | memory | `[128..14648]` |
| 0 | `ZPDf.B1PD` | func | `(i32) -> (f64)` |
| 1 | `ZPDf.Q9pn` | func | `(i32) -> (i32)` |
| 2 | `ZPDf.fmFa` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `ZPDf.Vufn` | func | `(i32) -> (i32)` |
| 4 | `ZPDf.y2f9` | func | `(i32) -> ()` |
| 5 | `ZPDf.tw3s` | func | `(i32 i32) -> ()` |
| 6 | `ZPDf.Jt5M` | func | `(i32 i32) -> ()` |
| 7 | `ZPDf.ITiL` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `ZPDf.Z7md` | func | `(i32 i32) -> (i32)` |
| 9 | `ZPDf.Renu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `ZPDf.vPrr` | func | `(i32 i32) -> (i32)` |
| 11 | `ZPDf.hLqX` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `ZPDf.RdZp` | func | `(i32) -> (i32)` |
| 13 | `ZPDf.SP5g` | func | `(i32 i32) -> (i32)` |
| 14 | `ZPDf.rjXy` | func | `(i32 i32) -> (i32)` |
| 15 | `ZPDf.ogVA` | func | `(i32 i32) -> ()` |
| 16 | `ZPDf.m54k` | func | `(i32) -> (i32)` |
| 17 | `ZPDf.WrKk` | func | `(i32) -> (i32)` |
| 18 | `ZPDf.O9P4` | func | `(i32) -> (i32)` |
| 19 | `ZPDf.ke6o` | func | `(i32) -> ()` |
| 20 | `ZPDf.DLog` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `ZPDf.ZZKn` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `ZPDf.bErP` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `ZPDf.qsvR` | func | `(i32) -> ()` |
| 24 | `ZPDf.pBIZ` | func | `(i32 i32) -> ()` |
| 25 | `ZPDf.x3eV` | func | `(i32 i32) -> ()` |
| 26 | `ZPDf.fOqT` | func | `(i32 i32) -> (i32)` |
| 27 | `ZPDf.TW4m` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `ZPDf.xToP` | func | `(i32) -> (i32)` |
| 29 | `ZPDf.HItg` | func | `(i32 i32) -> ()` |
| 30 | `ZPDf.qGXC` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `ZPDf.b99c` | func | `(i32) -> (i32)` |
| 32 | `ZPDf.c5sv` | func | `(i32) -> (i32)` |
| 33 | `ZPDf.GVLB` | func | `(i32) -> (i32)` |
| 34 | `ZPDf.SBhB` | func | `() -> (f64)` |
| 35 | `ZPDf.vSdr` | func | `(i32 i32) -> (i32)` |
| 36 | `ZPDf.p9b8` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `ZPDf.z5L3` | func | `(i32) -> (i32)` |
| 38 | `ZPDf.qzp7` | func | `(i32 i32 i32 i32) -> ()` |
| 39 | `ZPDf.llNj` | func | `(i32) -> (i32)` |
| 40 | `ZPDf.xjMw` | func | `(i32 i32) -> ()` |
| 41 | `ZPDf.jwXn` | func | `(i32 i32) -> (i32)` |
| 42 | `ZPDf.SwDc` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `ZPDf.tbEa` | func | `(i32) -> (i32)` |
| 44 | `ZPDf.vScI` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `ZPDf.oRSh` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `ZPDf.pGHt` | func | `() -> (i32)` |
| 47 | `ZPDf.Fb9f` | func | `(i32) -> ()` |
| 48 | `ZPDf.ztty` | func | `(i32) -> (i32)` |
| 49 | `ZPDf.caEf` | func | `(i32 i32 i32) -> ()` |
| 50 | `ZPDf.uNzr` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `ZPDf.NjeI` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `ZPDf.i74d` | func | `(i32 i32) -> ()` |
| 53 | `ZPDf.y6pv` | func | `(i32 i32) -> ()` |
| 54 | `ZPDf.hW1n` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `ZPDf.Xg3C` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `ZPDf.kJuK` | func | `(i32 f32 f32) -> ()` |
| 57 | `ZPDf.owEe` | func | `(i32 f32 f32) -> ()` |
| 58 | `ZPDf.vG03` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `ZPDf.vzHf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `ZPDf.LGQr` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `ZPDf.n7Mp` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `ZPDf.P1wn` | func | `(i32 i32 i32) -> ()` |
| 63 | `ZPDf.dNik` | func | `(i32 i32 i32) -> ()` |
| 64 | `ZPDf.mnsS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `ZPDf.eqCa` | func | `(i32 i32 i32) -> ()` |
| 66 | `ZPDf.QjxS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `ZPDf.iPCj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `ZPDf.RmPm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `ZPDf.J1JM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `ZPDf.OKVL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `ZPDf.UTmO` | func | `(i32) -> (i32)` |
| 72 | `ZPDf.sErT` | func | `(i32) -> ()` |
| 73 | `ZPDf.ET8E` | func | `(i32) -> ()` |
| 74 | `ZPDf.V3JQ` | func | `(i32) -> ()` |
| 75 | `ZPDf.C0rd` | func | `(i32 i32) -> (i32)` |
| 76 | `ZPDf.WPtb` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `ZPDf.eOo4` | func | `(i32 i32 i32) -> ()` |
| 78 | `ZPDf.clLk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `ZPDf.bGiY` | func | `() -> (f64)` |
| 80 | `ZPDf.vrb2` | func | `() -> (f64)` |
| 81 | `ZPDf.GTOO` | func | `(i32 i32) -> ()` |
| 82 | `ZPDf.TVgV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `ZPDf.mhxx` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `ZPDf.RU81` | func | `(i32 i32 i32) -> ()` |
| 85 | `ZPDf.q0OE` | func | `(i32 i32 i32) -> ()` |
| 86 | `ZPDf.oKoA` | func | `(i32 i32) -> ()` |
| 87 | `ZPDf.ncZW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `ZPDf.vxjw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `ZPDf.Fbm1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `ZPDf.M14c` | func | `(i32 i32) -> ()` |
| 91 | `ZPDf.tvv3` | func | `(i32 i32) -> ()` |
| 92 | `ZPDf.U3vn` | func | `(i32) -> (i32)` |
| 93 | `ZPDf.XOeh` | func | `(i32 i32 i32) -> ()` |
| 94 | `ZPDf.TawE` | func | `(i32 i32 i32) -> ()` |
| 95 | `ZPDf.kZBv` | func | `(i32) -> (i32)` |
| 96 | `ZPDf.xDRr` | func | `(i32) -> (i32)` |
| 97 | `ZPDf.BB2C` | func | `(i32 i32) -> ()` |
| 98 | `ZPDf.Qp0z` | func | `(i32 i32) -> ()` |
| 99 | `ZPDf.r9mA` | func | `(i32 i32) -> ()` |
| 100 | `ZPDf.oPjo` | func | `(i32 i32) -> ()` |
| 101 | `ZPDf.iuW7` | func | `(i32 i32 i32) -> ()` |
| 102 | `ZPDf.sE2y` | func | `(i32 i32 i32) -> ()` |
| 103 | `ZPDf.pVTq` | func | `(i32 i32 f32) -> ()` |
| 104 | `ZPDf.oBZV` | func | `(i32 i32 f32) -> ()` |
| 105 | `ZPDf.Bcxz` | func | `(i32 i32 i32) -> ()` |
| 106 | `ZPDf.RZwc` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `ZPDf.MsZZ` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `ZPDf.B4r3` | func | `(i32 i32) -> ()` |
| 109 | `ZPDf.ezng` | func | `(i32 i32) -> ()` |
| 110 | `ZPDf.Mi68` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `ZPDf.rc66` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `ZPDf.uEV6` | func | `(i32 i32 i32) -> ()` |
| 113 | `ZPDf.nHz1` | func | `(i32 i32 i32) -> ()` |
| 114 | `ZPDf.b75l` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `ZPDf.I2dt` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `ZPDf.mGkG` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `ZPDf.CIXN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `ZPDf.uy6L` | func | `(i32 i32) -> ()` |
| 119 | `ZPDf.hpRb` | func | `(i32 i32) -> ()` |
| 120 | `ZPDf.qGmp` | func | `(i32 i32) -> (i32)` |
| 121 | `ZPDf.ZkD5` | func | `(i32 i32) -> (i32)` |
| 122 | `ZPDf.JQpt` | func | `(i32) -> (i32)` |
| 123 | `ZPDf.SuB9` | func | `(i32) -> (i32)` |
| 124 | `ZPDf.MQk8` | func | `(i32 i32) -> ()` |
| 125 | `ZPDf.Kln9` | func | `(i32 i32) -> ()` |
| 126 | `ZPDf.uRdR` | func | `(i32) -> (i32)` |
| 127 | `ZPDf.bdgn` | func | `(i32) -> (i32)` |
| 128 | `ZPDf.BRZ3` | func | `(i32) -> (i32)` |
| 129 | `ZPDf.gJQP` | func | `(i32 i32) -> ()` |
| 130 | `ZPDf.NQFV` | func | `(i32 i32) -> ()` |
| 131 | `ZPDf.Vfu8` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `ZPDf.iVaQ` | func | `(i32 i32 i32) -> ()` |
| 133 | `ZPDf.kzMP` | func | `(i32 i32 i32) -> ()` |
| 134 | `ZPDf.cwRE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `ZPDf.JD5L` | func | `(i32 i32) -> ()` |
| 136 | `ZPDf.y02y` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `ZPDf.jNG4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `ZPDf.CzHc` | func | `(i32) -> ()` |
| 139 | `ZPDf.uYeL` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `ZPDf.gjVp` | func | `(i32 i32 i32) -> ()` |
| 141 | `ZPDf.JnAD` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `ZPDf.ZDPe` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `ZPDf.BESj` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `ZPDf.VQIv` | func | `(i32 i32) -> ()` |
| 145 | `ZPDf.US2e` | func | `(i32) -> (i32)` |
| 146 | `ZPDf.xY16` | func | `(i32 i32) -> ()` |
| 147 | `ZPDf.q2Pc` | func | `(i32 i32 i32) -> (i32)` |
| 148 | `ZPDf.SIZQ` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `ZPDf.QwTH` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `ZPDf.Navb` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `ZPDf.hSoM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `ZPDf.NztF` | func | `(i32 i32) -> ()` |
| 153 | `ZPDf.Y5Xg` | func | `(i32 i32) -> ()` |
| 154 | `ZPDf.aFCU` | func | `(i32 i32) -> ()` |
| 155 | `ZPDf.pWQC` | func | `(i32 i32) -> ()` |
| 156 | `ZPDf.xQou` | func | `(i32) -> (i32)` |
| 157 | `ZPDf.j9zq` | func | `(i32) -> (i32)` |
| 158 | `ZPDf.ilzH` | func | `(i32) -> (i32)` |
| 159 | `ZPDf.a9tt` | func | `(i32) -> (i32)` |
| 160 | `ZPDf.y3Bk` | func | `(i32) -> (i32)` |
| 161 | `ZPDf.GYjJ` | func | `(i32) -> (i32)` |
| 162 | `ZPDf.o7NP` | func | `() -> (i32)` |
| 163 | `ZPDf.auRO` | func | `() -> (i32)` |
| 164 | `ZPDf.NXGH` | func | `() -> (i32)` |
| 165 | `ZPDf.I9xi` | func | `() -> (i32)` |
| 166 | `ZPDf.bSH8` | func | `(i32 i32) -> (i32)` |
| 167 | `ZPDf.Zysj` | func | `(i32) -> ()` |
| 168 | `ZPDf.DOjD` | func | `(i32 i32) -> (i32)` |
| 169 | `ZPDf.uBIB` | func | `(i32) -> (i32)` |
| 170 | `ZPDf.E0ff` | func | `(i32) -> (i32)` |
| 171 | `ZPDf.fU8O` | func | `(i32 i32) -> ()` |
| 172 | `ZPDf.ot0r` | func | `(i32) -> (i32)` |
| 173 | `ZPDf.TfaD` | func | `(i32 i32) -> ()` |
| 174 | `ZPDf.J6WX` | func | `(i32) -> (i32)` |
| 175 | `ZPDf.U3bx` | func | `(i32) -> (i32)` |
| 176 | `ZPDf.pR1C` | func | `(i32) -> ()` |
| 177 | `ZPDf.XJXs` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `ZPDf.c66M` | func | `(i32) -> (i32)` |
| 179 | `ZPDf.wrwM` | func | `(i32) -> (i32)` |
| 180 | `ZPDf.UNQN` | func | `(i32 i32) -> (i32)` |
| 181 | `ZPDf.NDMw` | func | `(i32) -> ()` |
| 182 | `ZPDf.xGYW` | func | `(i32) -> (i32)` |
| 183 | `ZPDf.lue6` | func | `(i32 i32) -> (i32)` |
| 184 | `ZPDf.Q7wf` | func | `() -> (i32)` |
| 185 | `ZPDf.GB1O` | func | `(i32 i32) -> (i32)` |
| 186 | `ZPDf.Oiwl` | func | `(i32 i32) -> ()` |
| 187 | `ZPDf.tYbM` | func | `(i32 i32) -> ()` |
| 188 | `ZPDf.gTCq` | func | `(i32 i32) -> ()` |
| 189 | `ZPDf.XH71` | func | `(i32 i32) -> ()` |
| 190 | `ZPDf.CWk5` | func | `(i32 i32 i32) -> ()` |
| 191 | `ZPDf.TxBA` | func | `(i32 i32 i32) -> ()` |
| 192 | `ZPDf.QnGU` | func | `(i32 i32) -> ()` |
| 193 | `ZPDf.llNF` | func | `(i32 i32) -> ()` |
| 194 | `ZPDf.S7tx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 195 | `ZPDf.U2FZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `ZPDf.yHov` | func | `(i32 i32) -> ()` |
| 197 | `ZPDf.h4F7` | func | `(i32 i32) -> ()` |
| 198 | `ZPDf.vxmf` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 199 | `ZPDf.iPA2` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `ZPDf.sHQy` | func | `(i32 f32) -> ()` |
| 201 | `ZPDf.M06U` | func | `(i32 f32) -> ()` |
| 202 | `ZPDf.KRYp` | func | `(i32 i32) -> ()` |
| 203 | `ZPDf.Gr9T` | func | `(i32 i32) -> ()` |
| 204 | `ZPDf.Xbwo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `ZPDf.uQQO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `ZPDf.KlY7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `ZPDf.uoBx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `ZPDf.dbWk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `ZPDf.HKeJ` | func | `(i32) -> (i32)` |
| 210 | `ZPDf.L2th` | func | `(i32) -> (i32)` |
| 211 | `ZPDf.wJ7c` | func | `(i32 i32 i32) -> ()` |
| 212 | `ZPDf.hYTW` | func | `(i32 i32 i32) -> ()` |
| 213 | `ZPDf.YDuw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `ZPDf.C3Rk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `ZPDf.RYME` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `ZPDf.YLzS` | func | `(i32) -> (i32)` |
| 217 | `ZPDf.V05o` | func | `(i32) -> (i32)` |
| 218 | `ZPDf.Km1t` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `ZPDf.HJsY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `ZPDf.kezn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `ZPDf.wJ4a` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `ZPDf.ylnD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `ZPDf.w8NJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `ZPDf.fT5x` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 225 | `ZPDf.D1aT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 226 | `ZPDf.mIjs` | func | `(i32 i32 i32) -> ()` |
| 227 | `ZPDf.SqSe` | func | `(i32 i32 i32) -> ()` |
| 228 | `ZPDf.yKW8` | func | `(i32 i32) -> ()` |
| 229 | `ZPDf.wH0R` | func | `(i32 i32) -> ()` |
| 230 | `ZPDf.pJvK` | func | `(i32 i32) -> ()` |
| 231 | `ZPDf.SnKW` | func | `(i32 i32) -> ()` |
| 232 | `ZPDf.RdFb` | func | `(i32 i32) -> ()` |
| 233 | `ZPDf.jVeu` | func | `(i32 i32) -> ()` |
| 234 | `ZPDf.N81k` | func | `(i32 f32 f32) -> ()` |
| 235 | `ZPDf.JeSz` | func | `(i32 f32 f32) -> ()` |
| 236 | `ZPDf.BUxM` | func | `(i32 i32 i32 f32) -> ()` |
| 237 | `ZPDf.dzFg` | func | `(i32 i32 i32 f32) -> ()` |
| 238 | `ZPDf.nkPa` | func | `(i32 i32 i32) -> ()` |
| 239 | `ZPDf.Yi0b` | func | `(i32 i32) -> ()` |
| 240 | `ZPDf.Xt0i` | func | `(i32 i32) -> ()` |
| 241 | `ZPDf.j7GP` | func | `(i32 i32 i32) -> ()` |
| 242 | `ZPDf.MFbM` | func | `(i32 i32 i32) -> ()` |
| 243 | `ZPDf.cWjf` | func | `(i32 i32 i32) -> ()` |
| 244 | `ZPDf.FHqm` | func | `(i32 i32 i32) -> ()` |
| 245 | `ZPDf.IuGq` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `ZPDf.RgnR` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `ZPDf.olm8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 248 | `ZPDf.WkDd` | func | `(i32 i32 i32) -> ()` |
| 249 | `ZPDf.brxX` | func | `(i32 i32 i32) -> ()` |
| 250 | `ZPDf.oyZP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `ZPDf.qe0j` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `ZPDf.ohkX` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `ZPDf.ybLg` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `ZPDf.Y5LH` | func | `(i32) -> (i32)` |
| 255 | `ZPDf.vGwX` | func | `(i32) -> (i32)` |
| 256 | `ZPDf.BOjF` | func | `(i32 i32 i32 i32) -> ()` |
| 257 | `ZPDf.k05Y` | func | `(i32 i32) -> ()` |
| 258 | `ZPDf.qGaF` | func | `(i32 i32) -> ()` |
| 259 | `ZPDf.cI4e` | func | `(i32 i32) -> (i32)` |
| 260 | `ZPDf.LGMt` | func | `(i32 i32) -> (i32)` |
| 261 | `ZPDf.zqBh` | func | `(i32 i32 i32 i32) -> ()` |
| 262 | `ZPDf.g1CT` | func | `(i32 i32 i32 i32) -> ()` |
| 263 | `ZPDf.FXzI` | func | `(i32 i32) -> ()` |
| 264 | `ZPDf.OcF0` | func | `(i32 i32) -> ()` |
| 265 | `ZPDf.PXZq` | func | `(i32) -> (i32)` |
| 266 | `ZPDf.LtKZ` | func | `(i32 i32 i32 i32) -> ()` |
| 267 | `ZPDf.oR3h` | func | `(i32 i32 i32 f32) -> ()` |
| 268 | `ZPDf.F2hb` | func | `(i32) -> ()` |
| 269 | `ZPDf.HYKU` | func | `(i32 i32) -> ()` |
| 270 | `ZPDf.Xa6o` | func | `(i32 i32) -> ()` |
| 271 | `ZPDf.jODu` | func | `(i32 i32) -> ()` |
| 272 | `ZPDf.UARY` | func | `(i32 i32) -> ()` |
| 273 | `ZPDf.mbMY` | func | `(i32 i32) -> ()` |
| 274 | `ZPDf.PZJO` | func | `(i32 i32) -> ()` |
| 275 | `ZPDf.Zoo1` | func | `(i32 i32) -> ()` |
| 276 | `ZPDf.xLNZ` | func | `(i32 i32) -> ()` |
| 277 | `ZPDf.GoAU` | func | `(i32) -> (i32)` |
| 278 | `ZPDf.d4dF` | func | `(i32) -> (i32)` |
| 279 | `ZPDf.nCNu` | func | `(i32) -> (i32)` |
| 280 | `ZPDf.WIfj` | func | `(i32) -> (i32)` |
| 281 | `ZPDf.rs0N` | func | `(i32 i32 i32 i32) -> ()` |
| 282 | `ZPDf.e3I5` | func | `(i32) -> ()` |
| 283 | `ZPDf.d3WI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `ZPDf.FUAp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `ZPDf.E5vd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `ZPDf.yQ7Q` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `ZPDf.ptki` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 288 | `ZPDf.kXEz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 289 | `ZPDf.ixPu` | func | `(i32) -> (i32)` |
| 290 | `ZPDf.JRPi` | func | `(i32) -> (i32)` |
| 291 | `ZPDf.rfU3` | func | `(i32 i32) -> ()` |
| 292 | `ZPDf.rz7z` | func | `(i32) -> ()` |
| 293 | `ZPDf.cPSM` | func | `(i32 i32) -> ()` |
| 294 | `ZPDf.uP4d` | func | `(i32) -> (i32)` |
| 295 | `ZPDf.ZLeb` | func | `(i32 i32) -> (i32)` |
| 296 | `ZPDf.f688` | func | `(i32 i32) -> (i32)` |
| 297 | `ZPDf.dKl8` | func | `(i32 i32) -> (i32)` |
| 298 | `ZPDf.UCOR` | func | `(f64) -> (i32)` |
| 299 | `ZPDf.uwXE` | func | `(i32 i32) -> (i32)` |
| 300 | `ZPDf.OYOY` | func | `(i32 i32) -> (i32)` |
| 301 | `ZPDf.qYtw` | func | `(i32 i32) -> (i32)` |
| 302 | `ZPDf.k3G4` | func | `(i32 i32) -> (i32)` |
| 303 | `ZPDf.j1PB` | func | `(i32 i32) -> (i32)` |
| 304 | `ZPDf.z3vI` | func | `(i32 i32) -> (i32)` |
| 305 | `ZPDf.SewK` | func | `(i32 i32) -> (i32)` |

## Exports

183 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `QS00` | func | 940 | `(i32 i32) -> (i32)` |
| `Ltbw` | func | 3378 | `(i32) -> (i32 i32)` |
| `dKUG` | func | 1954 | `(i32 i32) -> (i32)` |
| `XCfD` | func | 1614 | `(i32 i32 i32 i32) -> ()` |
| `Ganf` | func | 3124 | `(i32) -> (i32)` |
| `Z856` | func | 2812 | `(i32) -> (i32)` |
| `Tf8b` | func | 3377 | `(i32) -> (i32 i32)` |
| `bcGj` | func | 2748 | `(i32) -> (i32)` |
| `YKDi` | func | 802 | `(i32 i32 i32 i32) -> (i32)` |
| `m1qx` | func | 2315 | `(i32 i32 f64) -> ()` |
| `rK0A` | func | 761 | `(f64) -> (f64)` |
| `eDpi` | func | 2101 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `ycMY` | func | 3392 | `() -> (i32 i32)` |
| `alHz` | func | 2759 | `() -> (i32)` |
| `smNv` | func | 2082 | `(i32 i32) -> ()` |
| `yV1d` | func | 1677 | `(i32 i32 i32 i32) -> ()` |
| `qbo5` | func | 2032 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `zyKv` | func | 2802 | `(i32 i32) -> (i32)` |
| `NmqM` | func | 466 | `(i32 f64 i32) -> (i32)` |
| `XvWT` | func | 771 | `(i32 i32) -> (i32)` |
| `wUDK` | func | 3395 | `() -> (i32 i32)` |
| `U9gb` | func | 2782 | `(i32 i32) -> ()` |
| `B3v2` | global | 2 | `` |
| `fnyN` | func | 2527 | `(i32 i32) -> ()` |
| `I7tn` | func | 1762 | `(i32 i32) -> ()` |
| `S3QI` | func | 2694 | `(i32) -> (i32)` |
| `Ighd` | func | 762 | `(i32) -> (i32)` |
| `NccD` | func | 1324 | `(i32 i32 i32 i32) -> (i32)` |
| `r268` | func | 2553 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `tvC1` | func | 2773 | `(i32) -> (i32)` |
| `CzkZ` | func | 1361 | `(i32 i32 i32) -> ()` |
| `KG09` | func | 1468 | `(i32 i32 i32) -> (i32)` |
| `usF8` | func | 1425 | `(i32 i32) -> (i32)` |
| `rNLz` | func | 3483 | `(i32 i32 i32) -> ()` |
| `zWH8` | func | 2488 | `(i32 f64) -> (i32)` |
| `XSuA` | func | 3366 | `(i32 i32) -> (i32 i32)` |
| `ax1w` | func | 3171 | `(i32) -> (i32)` |
| `PvyW` | func | 621 | `(i32 i32 i32) -> (i32)` |
| `I1Di` | func | 1583 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `eklo` | func | 1736 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ubnl` | func | 2463 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Fb9X` | func | 3376 | `(i32) -> (i32 i32)` |
| `E7eS` | func | 1674 | `(i32 i32) -> (i32)` |
| `v2Tz` | func | 2789 | `(i32) -> (i32)` |
| `cQrk` | func | 1420 | `(i32) -> ()` |
| `VRMF` | func | 2847 | `(i32 i32) -> ()` |
| `cZ0N` | global | 1 | `` |
| `Wnt3` | func | 1687 | `(i32 i32 i32) -> (i32)` |
| `td3N` | func | 3560 | `() -> (i32)` |
| `kD6q` | func | 3419 | `(i32 i32 i32 i32) -> ()` |
| `dsev` | func | 3300 | `() -> ()` |
| `pB8L` | func | 1644 | `(i32 i32) -> (i32)` |
| `aIdI` | func | 2766 | `(i32) -> (i32)` |
| `sR9O` | func | 1591 | `(i32) -> (i32)` |
| `ZDSF` | func | 3363 | `(i32 i32) -> (i32 i32)` |
| `PNas` | func | 1516 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `UtFt` | func | 2407 | `(i32 i32) -> (i32)` |
| `PXyB` | func | 3110 | `(i32) -> (i32)` |
| `xqzr` | func | 2291 | `(i32 i32) -> (i32)` |
| `HU71` | func | 2161 | `(i32) -> (i32)` |
| `NAdm` | func | 2903 | `() -> (i32)` |
| `o5Lg` | func | 2094 | `(i32 i32) -> (i32)` |
| `KoR2` | func | 2714 | `(i32) -> (i32)` |
| `A2xd` | func | 968 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `VEZh` | func | 923 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `USlO` | func | 2649 | `(i32 i32) -> (i32)` |
| `Dqlo` | func | 2764 | `(i32) -> (f64)` |
| `GJVv` | func | 2784 | `(i32 i32 i32) -> (i32)` |
| `dS3k` | func | 3103 | `(i32) -> (i32)` |
| `fn1E` | func | 2609 | `(i32 i32) -> (i32)` |
| `jx0m` | func | 3135 | `(i32) -> (i32)` |
| `KnA5` | func | 3427 | `(i32 i32 i32) -> ()` |
| `KpdD` | func | 2181 | `(i32) -> (i32)` |
| `YsDe` | func | 735 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NSWg` | func | 1675 | `(i32 i32) -> (i32)` |
| `ghUo` | func | 1813 | `(i32 i32 i32 i32) -> (i32)` |
| `Bc8V` | func | 2861 | `(i32) -> ()` |
| `FMPz` | func | 2790 | `(i32 i32) -> ()` |
| `pb0W` | func | 2604 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `dYu3` | func | 3326 | `(i32 i32 i32 i32) -> (i32)` |
| `wvRT` | func | 1638 | `(i32 i32 i32 i32) -> (i32)` |
| `S3F0` | func | 2787 | `(i32 i32) -> ()` |
| `cQQk` | func | 3499 | `(i32) -> ()` |
| `IpHD` | func | 2670 | `(i32) -> (f64)` |
| `yuUC` | func | 3356 | `(i32 i32 i32) -> (i32 i32)` |
| `Flpy` | func | 1766 | `(i32 f64 f64 f64) -> (i32)` |
| `HcZG` | func | 969 | `(i32 i32) -> (i32)` |
| `yqFC` | func | 3334 | `(i32) -> (i32)` |
| `Bdat` | func | 3191 | `(i32) -> (f64)` |
| `k7MB` | func | 3364 | `(i32 i32) -> (i32 i32)` |
| `RBIX` | func | 2438 | `(i32 i32) -> (i32)` |
| `p8Ke` | func | 1888 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `kBFE` | func | 1798 | `(i32) -> ()` |
| `WmuS` | func | 2075 | `(i32 i32 f64 f64 f64) -> ()` |
| `Suks` | func | 3379 | `(i32) -> (i32 i32)` |
| `J8gE` | func | 1523 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oE24` | func | 2811 | `(i32) -> (i32)` |
| `CkxK` | func | 2109 | `(i32) -> ()` |
| `uAAA` | func | 2610 | `(i32 i32) -> (i32)` |
| `tGQh` | func | 2801 | `(i32 i32) -> (i32)` |
| `FUrj` | func | 3380 | `(i32) -> (i32 i32)` |
| `W90v` | func | 2557 | `(i32 i32) -> ()` |
| `p8Gn` | func | 1538 | `(i32 i32) -> (i32)` |
| `d4TL` | func | 823 | `(i32 i32 i32) -> (i32)` |
| `OyvZ` | func | 2224 | `(i32 i32) -> ()` |
| `irlQ` | func | 3454 | `() -> (i32)` |
| `OFbB` | func | 3558 | `() -> (i32)` |
| `ySUy` | func | 3368 | `(i32 i32) -> (i32 i32)` |
| `jMWr` | func | 2810 | `(i32) -> (i32)` |
| `B1hQ` | func | 3490 | `(i32) -> ()` |
| `edcJ` | func | 3428 | `(i32 i32) -> ()` |
| `iVxU` | func | 1453 | `(i32 i32) -> (i32)` |
| `xiSJ` | func | 1409 | `(i32) -> (i32)` |
| `Rdtm` | func | 3355 | `(i32 i32 i32) -> (i32 i32)` |
| `ZdT9` | func | 2771 | `(i32) -> (i32)` |
| `TSBo` | func | 3574 | `() -> (i32)` |
| `hEy7` | func | 2182 | `(i32 i32 i32 i32) -> ()` |
| `GZvZ` | func | 3546 | `(i32) -> ()` |
| `D8OS` | func | 2767 | `(i32) -> (i32)` |
| `Ed08` | func | 1678 | `(i32 f64) -> (f64)` |
| `H2gq` | func | 2025 | `() -> (i32)` |
| `l9LT` | func | 2611 | `(i32 i32) -> (i32)` |
| `rjLX` | func | 3393 | `() -> (i32 i32)` |
| `EJdN` | func | 2765 | `(i32) -> (i32)` |
| `QahW` | func | 2786 | `(i32 i32) -> ()` |
| `XhTY` | func | 2050 | `(i32 i32 i32 i32) -> (i32)` |
| `LXQH` | func | 2663 | `(i32 i32 i32 i32) -> (i32)` |
| `Zc2v` | func | 1631 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fbDg` | func | 3342 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `ltR8` | func | 2612 | `(i32 i32) -> (i32)` |
| `N5fD` | func | 3573 | `() -> (i32)` |
| `vzYN` | func | 2772 | `(i32) -> (i32)` |
| `ZyJ8` | func | 2747 | `(i32 i32) -> ()` |
| `XydS` | func | 2290 | `(i32 i32) -> ()` |
| `TaCs` | func | 1011 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HmNZ` | func | 3333 | `(i32 i32) -> ()` |
| `xyzt` | func | 1713 | `(i32 i32 i32 i32) -> (i32)` |
| `Cmjp` | func | 1517 | `(i32 f64 f64) -> (i32)` |
| `vHu5` | func | 1939 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `I7Fg` | func | 3365 | `(i32 i32) -> (i32 i32)` |
| `bia3` | func | 2251 | `(i32 f64) -> (i32)` |
| `BBz0` | func | 2783 | `(i32) -> ()` |
| `sI05` | func | 1661 | `(i32 i32) -> (i32)` |
| `AYgy` | func | 1814 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rSVL` | func | 1587 | `() -> (i32)` |
| `orvp` | func | 3320 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `xVQk` | func | 2770 | `(i32) -> (i32)` |
| `atoj` | func | 984 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `vg0o` | func | 3367 | `(i32 i32) -> (i32 i32)` |
| `Wqj4` | func | 3540 | `() -> (f64)` |
| `Mtyt` | func | 1401 | `(i32) -> (i32)` |
| `l4ON` | func | 3146 | `(i32) -> ()` |
| `lfnX` | func | 2800 | `(i32) -> (i32)` |
| `Fy5B` | func | 3491 | `() -> ()` |
| `xGoU` | func | 2396 | `(i32 f64) -> (i32)` |
| `sGMe` | func | 1750 | `(i32 i32) -> (i32)` |
| `GSUm` | func | 637 | `(i32 i32) -> (i32)` |
| `fPOT` | func | 3501 | `(i32) -> ()` |
| `jJ4y` | func | 1212 | `(i32 i32) -> ()` |
| `l0JH` | func | 1211 | `(i32 i32) -> (i32)` |
| `lXf9` | func | 3545 | `(i32) -> (i32)` |
| `pcUf` | func | 2902 | `(i32 i32) -> ()` |
| `Gy6A` | func | 2989 | `(i32 i32 i32) -> (i32)` |
| `xL94` | func | 3394 | `() -> (i32 i32)` |
| `tM3w` | func | 1541 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `l725` | func | 2585 | `(i32 i32 i32 i32) -> ()` |
| `mZFc` | func | 1796 | `(i32 i32 i32 i32 i32) -> ()` |
| `E7sR` | func | 2880 | `(i32) -> ()` |
| `lYTn` | func | 1381 | `(i32 i32 i32) -> (i32)` |
| `ftI9` | func | 724 | `(i32 i32) -> (i32)` |
| `gUpi` | func | 2369 | `(i32) -> (i32)` |
| `YrTT` | func | 2014 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `r6Yj` | func | 2813 | `(i32 i32) -> ()` |
| `SWrk` | func | 2791 | `(i32) -> (i32)` |
| `trKu` | func | 1932 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qOgM` | func | 2788 | `(i32) -> (i32)` |
| `eJ9Z` | func | 3362 | `(i32 i32) -> (i32 i32)` |
| `fzA1` | func | 2268 | `(i32 f64 f64 f64) -> (i32)` |
| `oV6Y` | func | 3379 | `(i32) -> (i32 i32)` |
| `jqvR` | func | 2768 | `(i32) -> (i32)` |
| `BGHP` | func | 1323 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `EIPk` | func | 2769 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 813 · max 813
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3226304, `i32` = i32.const 3227076

## Functions

- 3,278 bodies · 4,557,972 code bytes · avg 1.4 KB
- instruction scan: 3,278 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 171 |
| <= 64 bytes | 121 |
| <= 128 bytes | 277 |
| <= 256 bytes | 429 |
| <= 512 bytes | 775 |
| <= 1024 bytes | 659 |
| <= 2048 bytes | 463 |
| <= 4096 bytes | 202 |
| <= 8192 bytes | 106 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 38 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 199,096 | 90,109 | local.get×26539, i32.const×9941, i32.load×5678, local.set×4931, local.tee×4654 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 108,998 | 52,669 | local.get×14847, i32.const×6206, i32.add×3103, local.set×2970, i32.load×2920 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 139 | 76,147 | 34,690 | local.get×10024, i32.const×4334, local.set×1911, i32.add×1735, i32.load×1624 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 21,113 | 9,970 | local.get×2484, i32.load×1291, local.tee×1050, i32.const×973, end×705 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,356 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32) -> (i32)` | 157 | 42,894 | 19,630 | local.get×5569, i32.const×2185, local.set×1068, br_if×1042, i32.load×968 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 25 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 88 | 19,047 | 7,146 | local.get×2422, i32.const×991, i64.store×703, i32.store×597, i64.const×561 |
| 30 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,188 | 11,134 | local.get×2692, i32.const×1729, local.set×743, end×610, block×467 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,538 | 13,883 | local.get×4076, i32.const×1807, i32.load×912, local.set×808, i32.add×698 |
| 216 | `(i32 i32) -> ()` | 10 | 39,278 | 18,981 | local.get×6736, i32.load×1864, i32.const×1390, end×1207, i32.add×1074 |
| 241 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 800 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1788 | `(i32 i32) -> (i32)` | 179 | 56,173 | 20,260 | local.get×6741, i32.const×2637, i64.store×1993, i64.const×1112, i64.load×1096 |
| 2238 | `(i32 i32) -> ()` | 112 | 41,555 | 18,413 | local.get×5364, i32.const×1762, local.set×958, local.tee×779, end×705 |
| 2927 | `(i32 i32) -> ()` | 405 | 145,072 | 65,057 | local.get×18663, i32.const×8134, local.set×3864, i32.load×3160, end×2821 |
| 3223 | `(i32 i32 i32 i32) -> ()` | 135 | 26,948 | 12,234 | local.get×3613, i32.const×1360, local.tee×612, br_if×591, local.set×579 |
| 3243 | `(i32 i32) -> ()` | 157 | 34,928 | 15,547 | local.get×4390, i32.const×2004, local.set×844, local.tee×739, i32.add×693 |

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
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCame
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
| `local.get` | 608,723 |
| `i32.const` | 256,253 |
| `local.tee` | 110,178 |
| `local.set` | 107,124 |
| `i32.load` | 104,898 |
| `i32.add` | 98,403 |
| `end` | 89,835 |
| `br_if` | 73,423 |
| `i32.store` | 52,457 |
| `block` | 42,179 |
| `i64.store` | 36,875 |
| `i64.const` | 36,128 |
| `if` | 34,430 |
| `call` | 33,858 |
| `i64.load` | 27,388 |
| `i32.sub` | 26,967 |
| `br` | 26,314 |
| `i32.eqz` | 22,566 |
| `i32.and` | 19,150 |
| `select` | 18,691 |
| `i32.load8_u` | 18,505 |
| `i32.ne` | 18,206 |
| `i32.shl` | 18,095 |
| `i32.eq` | 16,207 |
| `i32.store8` | 14,559 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,278/3,278 (degraded: 0)
