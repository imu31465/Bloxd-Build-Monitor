# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `0b7cto.2022fe5f` · analyzed 2026-12-08T03:49:03+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.d0774158a9419a662614.wasm
> 6,198,190 bytes (5.9 MB) · sha256 `1e3f53d98d014c22…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,198,671 → 6,198,190 bytes (-481)
- defined functions 3,123 → 3,122
- code bytes 4,350,822 → 4,350,363
- data bytes 1,787,206 → 1,787,205
- name-section module id `071ed3ec5757780e.11458` → `374bb0cd0dd6d8ab.11457`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,122 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,350,363 (4.1 MB) |
| Total local variables | 33,434 |
| Instructions (scanable bodies) | 2,036,271 |
| Data segments / bytes | 5,378 / 1,787,205 |
| Element segments / entries | 1 / 773 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `374bb0cd0dd6d8ab.11457` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,631 | 190 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,186 | 3122 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,553 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,356,103 | 3122 |
| 11 | data | 1,830,594 | 5378 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `fKAt.efCq` | memory | `[128..14648]` |
| 0 | `fKAt.GImv` | func | `(i32) -> (f64)` |
| 1 | `fKAt.EEZR` | func | `() -> (i32)` |
| 2 | `fKAt.FQA6` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `fKAt.jYin` | func | `(i32) -> ()` |
| 4 | `fKAt.UwCA` | func | `(i32 i32) -> (i32)` |
| 5 | `fKAt.wa7G` | func | `(i32) -> (i32)` |
| 6 | `fKAt.QrZn` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `fKAt.TPAs` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `fKAt.sRyq` | func | `(i32) -> (i32)` |
| 9 | `fKAt.NAV5` | func | `(i32 i32) -> ()` |
| 10 | `fKAt.hk13` | func | `(i32 i32) -> ()` |
| 11 | `fKAt.A0y4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `fKAt.iz1j` | func | `(i32 i32) -> (i32)` |
| 13 | `fKAt.xaad` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `fKAt.ouRw` | func | `(i32) -> (i32)` |
| 15 | `fKAt.Xxzi` | func | `(i32 i32) -> (i32)` |
| 16 | `fKAt.rKP2` | func | `(i32 i32) -> (i32)` |
| 17 | `fKAt.BCU7` | func | `(i32 i32) -> ()` |
| 18 | `fKAt.beJv` | func | `(i32) -> (i32)` |
| 19 | `fKAt.nmWv` | func | `(i32) -> (i32)` |
| 20 | `fKAt.yY0j` | func | `(i32) -> (i32)` |
| 21 | `fKAt.KlBO` | func | `(i32) -> ()` |
| 22 | `fKAt.KvLr` | func | `(i32 i32) -> ()` |
| 23 | `fKAt.eXHv` | func | `(i32 i32) -> ()` |
| 24 | `fKAt.p7JK` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `fKAt.pDiy` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `fKAt.FJbA` | func | `(i32 i32) -> (i32)` |
| 27 | `fKAt.NIBA` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `fKAt.su4p` | func | `(i32) -> (i32)` |
| 29 | `fKAt.zym3` | func | `() -> (f64)` |
| 30 | `fKAt.P8D1` | func | `(i32 i32) -> ()` |
| 31 | `fKAt.e0dN` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `fKAt.upu3` | func | `(i32) -> (i32)` |
| 33 | `fKAt.jrRY` | func | `(i32) -> (i32)` |
| 34 | `fKAt.Xfpz` | func | `(i32) -> (i32)` |
| 35 | `fKAt.InNu` | func | `(i32 i32) -> (i32)` |
| 36 | `fKAt.toFG` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `fKAt.rYae` | func | `(i32) -> (i32)` |
| 38 | `fKAt.Ix16` | func | `(i32 i32) -> ()` |
| 39 | `fKAt.PN1L` | func | `(i32 i32) -> (i32)` |
| 40 | `fKAt.rTxR` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `fKAt.l8Xj` | func | `(i32) -> (i32)` |
| 42 | `fKAt.dDyt` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `fKAt.XdJs` | func | `(i32) -> (i32)` |
| 44 | `fKAt.DArS` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `fKAt.DXC7` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `fKAt.NQEH` | func | `(i32) -> ()` |
| 47 | `fKAt.q2JU` | func | `(i32 i32 i32) -> ()` |
| 48 | `fKAt.BU0K` | func | `(i32 i32 i32) -> ()` |
| 49 | `fKAt.ZNAD` | func | `(i32 i32 i32) -> ()` |
| 50 | `fKAt.o2RD` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `fKAt.ahOm` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `fKAt.MKOK` | func | `(i32 i32) -> ()` |
| 53 | `fKAt.gjJN` | func | `(i32 i32) -> ()` |
| 54 | `fKAt.pS0t` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `fKAt.er9o` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `fKAt.yY15` | func | `(i32 f32 f32) -> ()` |
| 57 | `fKAt.qvPH` | func | `(i32 f32 f32) -> ()` |
| 58 | `fKAt.Nbtv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `fKAt.Phdr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `fKAt.JQeM` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `fKAt.tXWM` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `fKAt.fhfY` | func | `(i32 i32 i32) -> ()` |
| 63 | `fKAt.A4ud` | func | `(i32 i32 i32) -> ()` |
| 64 | `fKAt.qYlJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `fKAt.pPmX` | func | `(i32 i32 i32) -> ()` |
| 66 | `fKAt.YDam` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `fKAt.l4SW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `fKAt.isce` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `fKAt.PA9X` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `fKAt.IBiD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `fKAt.bYwD` | func | `(i32) -> (i32)` |
| 72 | `fKAt.qPFD` | func | `(i32) -> ()` |
| 73 | `fKAt.RBtl` | func | `(i32) -> ()` |
| 74 | `fKAt.eJN8` | func | `(i32) -> ()` |
| 75 | `fKAt.OOh0` | func | `(i32) -> (i32)` |
| 76 | `fKAt.qW9k` | func | `(i32 i32) -> (i32)` |
| 77 | `fKAt.s4s7` | func | `(i32 i32 i32) -> (i32)` |
| 78 | `fKAt.PtEW` | func | `(i32 i32 i32) -> ()` |
| 79 | `fKAt.TV6U` | func | `(i32 i32 i32 i32) -> (i32)` |
| 80 | `fKAt.TFQq` | func | `() -> (f64)` |
| 81 | `fKAt.iGEy` | func | `() -> (f64)` |
| 82 | `fKAt.KRDf` | func | `(i32 i32) -> ()` |
| 83 | `fKAt.XJIQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 84 | `fKAt.bkCu` | func | `(i32 i32 i32) -> (i32)` |
| 85 | `fKAt.eM1L` | func | `(i32 i32 i32) -> ()` |
| 86 | `fKAt.OXLl` | func | `(i32 i32 i32) -> ()` |
| 87 | `fKAt.BSFp` | func | `(i32 i32) -> ()` |
| 88 | `fKAt.x6j8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `fKAt.oNZM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `fKAt.nuK5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `fKAt.dKE1` | func | `(i32 i32) -> ()` |
| 92 | `fKAt.aY4U` | func | `(i32 i32) -> ()` |
| 93 | `fKAt.MXbn` | func | `(i32) -> (i32)` |
| 94 | `fKAt.qsov` | func | `(i32 i32 i32) -> ()` |
| 95 | `fKAt.KnzH` | func | `(i32 i32 i32) -> ()` |
| 96 | `fKAt.SuWO` | func | `(i32) -> (i32)` |
| 97 | `fKAt.vSK9` | func | `(i32) -> (i32)` |
| 98 | `fKAt.TVWd` | func | `(i32 i32) -> ()` |
| 99 | `fKAt.xAb5` | func | `(i32 i32) -> ()` |
| 100 | `fKAt.Jjjb` | func | `(i32 i32) -> ()` |
| 101 | `fKAt.XwLe` | func | `(i32 i32) -> ()` |
| 102 | `fKAt.nW0h` | func | `(i32 i32 i32) -> ()` |
| 103 | `fKAt.cbrX` | func | `(i32 i32 i32) -> ()` |
| 104 | `fKAt.NgFk` | func | `(i32 i32 f32) -> ()` |
| 105 | `fKAt.SfBK` | func | `(i32 i32 f32) -> ()` |
| 106 | `fKAt.DjUe` | func | `(i32 i32 i32) -> ()` |
| 107 | `fKAt.cLoA` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `fKAt.ecz8` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `fKAt.yYzF` | func | `(i32 i32) -> ()` |
| 110 | `fKAt.fn60` | func | `(i32 i32) -> ()` |
| 111 | `fKAt.UXKW` | func | `(i32 i32) -> ()` |
| 112 | `fKAt.BabK` | func | `(i32 i32) -> ()` |
| 113 | `fKAt.LCga` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 114 | `fKAt.OeYU` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `fKAt.rYyy` | func | `(i32 i32 i32) -> ()` |
| 116 | `fKAt.Twmt` | func | `(i32 i32 i32) -> ()` |
| 117 | `fKAt.ID3f` | func | `(i32 i32 i32 i32) -> ()` |
| 118 | `fKAt.P1FO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 119 | `fKAt.OPco` | func | `(i32 i32) -> ()` |
| 120 | `fKAt.nGb8` | func | `(i32 i32) -> ()` |
| 121 | `fKAt.FGCY` | func | `(i32 i32) -> (i32)` |
| 122 | `fKAt.uQU4` | func | `(i32 i32) -> (i32)` |
| 123 | `fKAt.YzS5` | func | `(i32 i32) -> ()` |
| 124 | `fKAt.YHku` | func | `(i32 i32) -> ()` |
| 125 | `fKAt.rJhx` | func | `(i32) -> (i32)` |
| 126 | `fKAt.hYoA` | func | `(i32 i32) -> ()` |
| 127 | `fKAt.nPcN` | func | `(i32 i32) -> ()` |
| 128 | `fKAt.sMOv` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `fKAt.uDlV` | func | `(i32 i32 i32) -> ()` |
| 130 | `fKAt.enyr` | func | `(i32 i32 i32) -> ()` |
| 131 | `fKAt.xj90` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 132 | `fKAt.SNFS` | func | `(i32 i32) -> ()` |
| 133 | `fKAt.hnun` | func | `(i32 i32 i32 i32) -> (i32)` |
| 134 | `fKAt.gdXY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `fKAt.zWha` | func | `(i32 i32 i32) -> ()` |
| 136 | `fKAt.QJUZ` | func | `(i32 i32 i32) -> ()` |
| 137 | `fKAt.X8Vx` | func | `(i32) -> ()` |
| 138 | `fKAt.qley` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `fKAt.tZKX` | func | `(i32 i32 i32) -> ()` |
| 140 | `fKAt.pD2j` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `fKAt.xTTA` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `fKAt.dSzU` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `fKAt.r8NZ` | func | `(i32 i32) -> ()` |
| 144 | `fKAt.z607` | func | `(i32) -> (i32)` |
| 145 | `fKAt.LxPG` | func | `(i32 i32) -> ()` |
| 146 | `fKAt.gQxG` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `fKAt.o4C0` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `fKAt.Q2tV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `fKAt.ycZm` | func | `(i32 i32) -> ()` |
| 150 | `fKAt.QNM4` | func | `(i32 i32) -> ()` |
| 151 | `fKAt.isuu` | func | `(i32 i32) -> ()` |
| 152 | `fKAt.lwzG` | func | `(i32 i32) -> ()` |
| 153 | `fKAt.LUyQ` | func | `(i32) -> (i32)` |
| 154 | `fKAt.vRHZ` | func | `(i32) -> (i32)` |
| 155 | `fKAt.HcET` | func | `(i32) -> (i32)` |
| 156 | `fKAt.X05l` | func | `(i32) -> (i32)` |
| 157 | `fKAt.oTh2` | func | `(i32) -> (i32)` |
| 158 | `fKAt.ZmpD` | func | `(i32) -> (i32)` |
| 159 | `fKAt.fQwn` | func | `() -> (i32)` |
| 160 | `fKAt.hCpa` | func | `() -> (i32)` |
| 161 | `fKAt.f2SZ` | func | `() -> (i32)` |
| 162 | `fKAt.lXdg` | func | `() -> (i32)` |
| 163 | `fKAt.BQ3k` | func | `(i32 i32) -> (i32)` |
| 164 | `fKAt.aQO5` | func | `(i32) -> ()` |
| 165 | `fKAt.QG5A` | func | `(i32 i32) -> (i32)` |
| 166 | `fKAt.a5aR` | func | `(i32) -> (i32)` |
| 167 | `fKAt.FpFE` | func | `(i32) -> (i32)` |
| 168 | `fKAt.Zf32` | func | `(i32 i32) -> ()` |
| 169 | `fKAt.kJsW` | func | `(i32) -> (i32)` |
| 170 | `fKAt.g2Xv` | func | `(i32 i32) -> ()` |
| 171 | `fKAt.JIi7` | func | `(i32) -> (i32)` |
| 172 | `fKAt.wkrA` | func | `(i32) -> (i32)` |
| 173 | `fKAt.DDFX` | func | `(i32) -> ()` |
| 174 | `fKAt.xRxc` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `fKAt.vlIr` | func | `(i32) -> (i32)` |
| 176 | `fKAt.OPqq` | func | `(i32) -> (i32)` |
| 177 | `fKAt.B9L0` | func | `(i32 i32) -> (i32)` |
| 178 | `fKAt.suW6` | func | `(i32) -> ()` |
| 179 | `fKAt.rWr4` | func | `() -> (i32)` |
| 180 | `fKAt.LwIX` | func | `(i32 i32) -> (i32)` |
| 181 | `fKAt.VgOZ` | func | `(i32 i32) -> ()` |
| 182 | `fKAt.y01E` | func | `(i32 i32) -> ()` |
| 183 | `fKAt.zAtD` | func | `(i32) -> (i32)` |
| 184 | `fKAt.DpHP` | func | `(i32 i32) -> (i32)` |
| 185 | `fKAt.cYq1` | func | `(i32) -> ()` |
| 186 | `fKAt.Oe5H` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `fKAt.m1iv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `fKAt.Zig4` | func | `(i32 i32) -> ()` |
| 189 | `fKAt.f4BQ` | func | `(i32 i32) -> ()` |
| 190 | `fKAt.caKn` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `fKAt.zWGw` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `fKAt.upEI` | func | `(i32 f32) -> ()` |
| 193 | `fKAt.ileE` | func | `(i32 f32) -> ()` |
| 194 | `fKAt.e5Dg` | func | `(i32 i32) -> ()` |
| 195 | `fKAt.HakU` | func | `(i32 i32) -> ()` |
| 196 | `fKAt.tZ57` | func | `(i32) -> (i32)` |
| 197 | `fKAt.M78i` | func | `(i32) -> (i32)` |
| 198 | `fKAt.hPIF` | func | `(i32) -> (i32)` |
| 199 | `fKAt.Ck8H` | func | `(i32) -> (i32)` |
| 200 | `fKAt.dTUy` | func | `(i32 i32 i32) -> ()` |
| 201 | `fKAt.U86E` | func | `(i32 i32 i32) -> ()` |
| 202 | `fKAt.AzGS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `fKAt.MWSG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `fKAt.mstX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `fKAt.rIps` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `fKAt.ya9g` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `fKAt.mTDf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `fKAt.zpVV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `fKAt.eTdB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `fKAt.VZlt` | func | `(i32) -> (i32)` |
| 211 | `fKAt.xluI` | func | `(i32) -> (i32)` |
| 212 | `fKAt.AUib` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `fKAt.qy5B` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `fKAt.LnrM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `fKAt.P04L` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `fKAt.xWKy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `fKAt.Hcvb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `fKAt.KzbK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `fKAt.uZgU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `fKAt.Uh4E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `fKAt.Ia63` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `fKAt.hLJY` | func | `(i32 i32 i32) -> ()` |
| 223 | `fKAt.R44N` | func | `(i32 i32 i32) -> ()` |
| 224 | `fKAt.AjvN` | func | `(i32 i32) -> ()` |
| 225 | `fKAt.wfCX` | func | `(i32 i32) -> ()` |
| 226 | `fKAt.kQt1` | func | `(i32 i32) -> ()` |
| 227 | `fKAt.VbxG` | func | `(i32 i32) -> ()` |
| 228 | `fKAt.Uxbc` | func | `(i32 i32) -> ()` |
| 229 | `fKAt.xVZv` | func | `(i32 i32) -> ()` |
| 230 | `fKAt.rLnw` | func | `(i32 f32 f32) -> ()` |
| 231 | `fKAt.Ky0f` | func | `(i32 f32 f32) -> ()` |
| 232 | `fKAt.LDaj` | func | `(i32 i32) -> ()` |
| 233 | `fKAt.T67x` | func | `(i32 i32) -> ()` |
| 234 | `fKAt.puyZ` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `fKAt.BRhK` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `fKAt.eDxu` | func | `(i32 i32 i32) -> ()` |
| 237 | `fKAt.BNxk` | func | `(i32) -> (i32)` |
| 238 | `fKAt.WDdv` | func | `(i32) -> (i32)` |
| 239 | `fKAt.QYRP` | func | `(i32 i32) -> ()` |
| 240 | `fKAt.rFLD` | func | `(i32 i32) -> ()` |
| 241 | `fKAt.hMcU` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `fKAt.paE2` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `fKAt.y5Wz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `fKAt.mZLF` | func | `(i32 i32 i32) -> ()` |
| 245 | `fKAt.xEsa` | func | `(i32 i32 i32) -> ()` |
| 246 | `fKAt.UF0N` | func | `(i32 i32 i32) -> ()` |
| 247 | `fKAt.SKB6` | func | `(i32 i32 i32) -> ()` |
| 248 | `fKAt.aTb6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `fKAt.iAp8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `fKAt.kGzm` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `fKAt.LRaT` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `fKAt.D5Ys` | func | `(i32) -> (i32)` |
| 253 | `fKAt.OilP` | func | `(i32) -> (i32)` |
| 254 | `fKAt.TAPr` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `fKAt.lczp` | func | `(i32 i32) -> ()` |
| 256 | `fKAt.WhOY` | func | `(i32 i32) -> ()` |
| 257 | `fKAt.wMZ9` | func | `(i32 i32) -> (i32)` |
| 258 | `fKAt.IhMs` | func | `(i32 i32) -> (i32)` |
| 259 | `fKAt.G7qr` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `fKAt.Tydn` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `fKAt.l6AI` | func | `(i32 i32) -> ()` |
| 262 | `fKAt.bLrs` | func | `(i32 i32) -> ()` |
| 263 | `fKAt.Kptx` | func | `(i32) -> (i32)` |
| 264 | `fKAt.AGA6` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `fKAt.EtD8` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `fKAt.bUBx` | func | `(i32) -> ()` |
| 267 | `fKAt.MPc0` | func | `(i32 i32) -> ()` |
| 268 | `fKAt.zvf0` | func | `(i32 i32) -> ()` |
| 269 | `fKAt.OS8d` | func | `(i32 i32) -> ()` |
| 270 | `fKAt.FxAr` | func | `(i32 i32) -> ()` |
| 271 | `fKAt.UkPd` | func | `(i32 i32) -> ()` |
| 272 | `fKAt.QuGN` | func | `(i32 i32) -> ()` |
| 273 | `fKAt.PFcY` | func | `(i32 i32) -> ()` |
| 274 | `fKAt.KkIx` | func | `(i32 i32) -> ()` |
| 275 | `fKAt.rdzO` | func | `(i32) -> (i32)` |
| 276 | `fKAt.Vxj1` | func | `(i32) -> (i32)` |
| 277 | `fKAt.u9II` | func | `(i32) -> (i32)` |
| 278 | `fKAt.xKy9` | func | `(i32) -> (i32)` |
| 279 | `fKAt.FtWO` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `fKAt.dwtF` | func | `(i32) -> ()` |
| 281 | `fKAt.Wyq7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `fKAt.JZtL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `fKAt.L00W` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `fKAt.geq8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `fKAt.Ijps` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `fKAt.itYv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `fKAt.rsAF` | func | `(i32) -> (i32)` |
| 288 | `fKAt.o4Xa` | func | `(i32) -> (i32)` |
| 289 | `fKAt.EC9E` | func | `(i32 i32) -> ()` |
| 290 | `fKAt.JIh1` | func | `(i32) -> ()` |
| 291 | `fKAt.fZz2` | func | `(i32 i32) -> ()` |
| 292 | `fKAt.fWHD` | func | `(i32) -> (i32)` |
| 293 | `fKAt.lFha` | func | `(i32 i32) -> (i32)` |
| 294 | `fKAt.U40Y` | func | `(i32 i32) -> (i32)` |
| 295 | `fKAt.GeM5` | func | `(i32 i32) -> (i32)` |
| 296 | `fKAt.RETz` | func | `(f64) -> (i32)` |
| 297 | `fKAt.JsHu` | func | `(i32 i32) -> (i32)` |
| 298 | `fKAt.xW4P` | func | `(i32 i32) -> (i32)` |
| 299 | `fKAt.E9u8` | func | `(i32 i32) -> (i32)` |
| 300 | `fKAt.WSqs` | func | `(i32 i32) -> (i32)` |
| 301 | `fKAt.V08u` | func | `(i32 i32) -> (i32)` |
| 302 | `fKAt.MzCt` | func | `(i32 i32) -> (i32)` |
| 303 | `fKAt.r1Iw` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `i0Q6` | func | 3218 | `(i32 i32) -> (i32 i32)` |
| `Q4td` | func | 455 | `(i32 f64 i32) -> (i32)` |
| `HxXm` | func | 1688 | `(i32 i32) -> ()` |
| `hRxB` | func | 1978 | `(i32 i32 f64 f64 f64) -> ()` |
| `TYvX` | func | 2668 | `(i32 i32) -> ()` |
| `FGRR` | func | 3219 | `(i32 i32) -> (i32 i32)` |
| `dy9k` | func | 1646 | `(i32 i32 i32 i32) -> (i32)` |
| `uBf0` | func | 3175 | `(i32 i32) -> (i32)` |
| `mWZS` | func | 2651 | `(i32) -> (i32)` |
| `SS10` | func | 721 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pNjj` | func | 1932 | `() -> (i32)` |
| `eMIO` | func | 3220 | `(i32 i32) -> (i32 i32)` |
| `XZEf` | func | 1560 | `(i32 i32 i32 i32) -> ()` |
| `bIxd` | func | 3217 | `(i32 i32) -> (i32 i32)` |
| `DJX2` | func | 2686 | `(i32) -> (i32)` |
| `Cc0Z` | func | 1612 | `(i32 i32) -> (i32)` |
| `Y510` | func | 2266 | `(i32) -> (i32)` |
| `I5Is` | func | 2666 | `(i32) -> (i32)` |
| `GKqp` | func | 1581 | `(i32 i32 i32 i32) -> (i32)` |
| `gttw` | func | 1807 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `wBRK` | func | 2960 | `(i32) -> (i32)` |
| `R096` | func | 2005 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `VzFE` | func | 2419 | `(i32 i32) -> ()` |
| `WqIS` | func | 935 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xvTq` | func | 2209 | `(i32 i32) -> (i32)` |
| `Qn17` | func | 3003 | `(i32) -> ()` |
| `Mymm` | func | 751 | `(i32 i32) -> (i32)` |
| `dum3` | func | 2678 | `(i32 i32) -> (i32)` |
| `O3nN` | func | 1476 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `joy5` | func | 2182 | `(i32 i32) -> ()` |
| `STR5` | func | 1625 | `(i32 i32 i32) -> (i32)` |
| `qqZY` | func | 2774 | `(i32 i32) -> ()` |
| `FdfY` | func | 1284 | `(i32 i32 i32 i32) -> (i32)` |
| `xNcv` | func | 3385 | `() -> (f64)` |
| `CXP7` | func | 1615 | `(i32 f64) -> (f64)` |
| `ZgzR` | global | 2 | `` |
| `QLAr` | func | 1849 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GIbh` | func | 3277 | `(i32 i32) -> ()` |
| `RR6U` | func | 2632 | `(i32 i32) -> ()` |
| `vmLf` | func | 1337 | `(i32 i32 i32) -> (i32)` |
| `xTXS` | func | 740 | `(f64) -> (f64)` |
| `LdwE` | func | 1377 | `(i32 i32) -> (i32)` |
| `eJsm` | func | 1733 | `(i32 i32 i32 i32) -> (i32)` |
| `gRpR` | func | 3268 | `(i32 i32 i32 i32) -> ()` |
| `NCO5` | func | 2687 | `(i32) -> (i32)` |
| `Z41P` | func | 3214 | `(i32 i32) -> (i32 i32)` |
| `Y6rH` | func | 3025 | `(i32) -> (i32)` |
| `TAUV` | func | 3348 | `(i32) -> ()` |
| `pid8` | func | 3230 | `(i32) -> (i32 i32)` |
| `hiH9` | func | 2980 | `(i32) -> (i32)` |
| `oJCi` | func | 3244 | `() -> (i32 i32)` |
| `Gx6u` | func | 1986 | `(i32 i32) -> ()` |
| `J6UD` | func | 1469 | `(i32 f64 f64) -> (i32)` |
| `f91Q` | func | 1867 | `(i32 i32) -> (i32)` |
| `OYnb` | func | 804 | `(i32 i32 i32) -> (i32)` |
| `frJF` | func | 2360 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jSed` | func | 2650 | `(i32) -> (i32)` |
| `Danu` | func | 2655 | `(i32) -> (i32)` |
| `mpfQ` | func | 630 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JLa2` | func | 1692 | `(i32 f64 f64 f64) -> (i32)` |
| `DaWc` | func | 2648 | `(i32) -> (i32)` |
| `TEcx` | func | 3229 | `(i32) -> (i32 i32)` |
| `wHuC` | func | 2552 | `(i32 i32 i32 i32) -> (i32)` |
| `RUxV` | func | 1289 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `SELx` | func | 666 | `(i32 i32) -> (i32)` |
| `CJNw` | func | 2649 | `(i32) -> (i32)` |
| `TVP7` | func | 3181 | `(i32 i32 i32 i32) -> (i32)` |
| `cqo7` | func | 1997 | `(i32 i32) -> (i32)` |
| `cvxq` | func | 2721 | `(i32 i32) -> ()` |
| `hpjC` | func | 3188 | `(i32 i32) -> ()` |
| `Kblq` | func | 1234 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zrNp` | func | 1532 | `() -> (i32)` |
| `jtbl` | func | 3340 | `() -> ()` |
| `zg7e` | func | 2504 | `(i32 i32) -> (i32)` |
| `yLh7` | func | 1576 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WBpW` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `kTIi` | func | 2505 | `(i32 i32) -> (i32)` |
| `Djmk` | func | 3231 | `(i32) -> (i32 i32)` |
| `Bedf` | func | 3208 | `(i32 i32 i32) -> (i32 i32)` |
| `Cksq` | func | 3154 | `() -> ()` |
| `Gmjh` | func | 2679 | `(i32 i32) -> (i32)` |
| `wdme` | func | 2602 | `(i32) -> (i32)` |
| `GCNW` | func | 1764 | `(i32) -> ()` |
| `TCpF` | func | 3339 | `(i32) -> ()` |
| `mOgz` | func | 2633 | `(i32) -> (i32)` |
| `XPWQ` | func | 2688 | `(i32) -> (i32)` |
| `eKn5` | func | 2120 | `(i32 i32) -> ()` |
| `rtCk` | func | 2082 | `(i32 i32 i32 i32) -> ()` |
| `CBj4` | func | 1600 | `(i32 i32) -> (i32)` |
| `JYux` | func | 896 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `KzO6` | func | 2667 | `(i32) -> (i32)` |
| `IkTU` | func | 1468 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `bdLr` | func | 3414 | `() -> (i32)` |
| `y6nX` | func | 955 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `g1my` | func | 2646 | `(i32) -> (f64)` |
| `ONGx` | global | 1 | `` |
| `luwD` | func | 3215 | `(i32 i32) -> (i32 i32)` |
| `xwmA` | func | 2735 | `(i32) -> ()` |
| `BLdD` | func | 1954 | `(i32 i32 i32 i32) -> (i32)` |
| `OrBf` | func | 2063 | `(i32) -> (i32)` |
| `MgOM` | func | 1170 | `(i32 i32) -> (i32)` |
| `yOf2` | func | 2162 | `(i32 f64 f64 f64) -> (i32)` |
| `BV6b` | func | 2506 | `(i32 i32) -> (i32)` |
| `YdbX` | func | 1356 | `(i32) -> (i32)` |
| `vDL0` | func | 2854 | `(i32 i32) -> ()` |
| `dUA9` | func | 2652 | `(i32) -> (i32)` |
| `k9u1` | func | 3231 | `(i32) -> (i32 i32)` |
| `HfzU` | func | 1537 | `(i32) -> (i32)` |
| `JoT0` | func | 2335 | `(i32 i32) -> (i32)` |
| `DSQd` | func | 1587 | `(i32 i32) -> (i32)` |
| `qkzs` | func | 936 | `(i32 i32) -> (i32)` |
| `vlHz` | func | 1283 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `kQBd` | func | 2843 | `(i32 i32) -> ()` |
| `CBjX` | func | 3390 | `(i32) -> ()` |
| `hNb1` | func | 2420 | `(i32 f64) -> (i32)` |
| `Rnas` | func | 3276 | `(i32 i32 i32) -> ()` |
| `tDpL` | func | 2450 | `(i32 i32) -> ()` |
| `da17` | func | 2992 | `(i32) -> (i32)` |
| `d7q8` | func | 742 | `(i32) -> (i32)` |
| `hXpy` | func | 2736 | `() -> (i32)` |
| `BQUU` | func | 2677 | `(i32) -> (i32)` |
| `kfGj` | func | 3389 | `(i32) -> (i32)` |
| `oEgn` | func | 1338 | `(i32 i32 i32) -> ()` |
| `cXVu` | func | 3209 | `(i32 i32 i32) -> (i32 i32)` |
| `t4RW` | func | 3332 | `(i32 i32 i32) -> ()` |
| `YL2Y` | func | 2477 | `(i32 i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `gvZD` | func | 1416 | `(i32 i32 i32) -> (i32)` |
| `E7RI` | func | 1675 | `(i32 i32) -> (i32)` |
| `gALh` | func | 1315 | `(i32 i32) -> (i32)` |
| `aCsM` | func | 2081 | `(i32) -> (i32)` |
| `E6Z0` | func | 2647 | `(i32) -> (i32)` |
| `MrO9` | func | 1613 | `(i32 i32) -> (i32)` |
| `hNWM` | func | 966 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NF2G` | func | 1495 | `(i32 i32) -> (i32)` |
| `k7iy` | func | 2775 | `() -> (i32)` |
| `aNpg` | func | 2662 | `(i32 i32) -> ()` |
| `iopa` | func | 1854 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JT5h` | func | 3216 | `(i32 i32) -> (i32 i32)` |
| `DdPP` | func | 2014 | `(i32) -> ()` |
| `tQpf` | func | 1923 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ttYx` | func | 2753 | `(i32) -> ()` |
| `yenA` | func | 2968 | `(i32) -> (i32)` |
| `gGa4` | func | 2304 | `(i32 i32) -> (i32)` |
| `N7G9` | func | 1364 | `(i32) -> (i32)` |
| `b0da` | func | 2497 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `bSb5` | func | 2663 | `(i32) -> ()` |
| `P7uF` | func | 3415 | `() -> (i32)` |
| `r6Xl` | func | 3243 | `() -> (i32 i32)` |
| `gOLe` | func | 2503 | `(i32 i32) -> (i32)` |
| `kYgZ` | func | 2581 | `(i32) -> (i32)` |
| `yEPF` | func | 3304 | `() -> (i32)` |
| `b1WF` | func | 2291 | `(i32 f64) -> (i32)` |
| `aGqI` | func | 1398 | `(i32) -> ()` |
| `kGFo` | func | 2653 | `(i32) -> (i32)` |
| `xnxX` | func | 2654 | `(i32) -> (i32)` |
| `D71l` | func | 3228 | `(i32) -> (i32 i32)` |
| `TrA8` | func | 2145 | `(i32 f64) -> (i32)` |
| `tVW1` | func | 2669 | `(i32) -> (i32)` |
| `wlEU` | func | 1171 | `(i32 i32) -> ()` |
| `AJxy` | func | 603 | `(i32 i32 i32) -> (i32)` |
| `IiaL` | func | 1527 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `YP8I` | func | 709 | `(i32 i32) -> (i32)` |
| `gClZ` | func | 3245 | `() -> (i32 i32)` |
| `mKEr` | func | 1402 | `(i32 i32) -> (i32)` |
| `rQBQ` | func | 1937 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `US2l` | func | 779 | `(i32 i32 i32 i32) -> (i32)` |
| `qf5z` | func | 2541 | `(i32 i32) -> (i32)` |
| `FOsF` | func | 3232 | `(i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 774 · max 774
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3020256, `i32` = i32.const 3020916

## Functions

- 3,122 bodies · 4,350,363 code bytes · avg 1.4 KB
- instruction scan: 3,122 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 163 |
| <= 64 bytes | 117 |
| <= 128 bytes | 266 |
| <= 256 bytes | 404 |
| <= 512 bytes | 736 |
| <= 1024 bytes | 629 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 102 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,982 | 89,881 | local.get×26491, i32.const×9933, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 145 | 109,224 | 52,843 | local.get×14831, i32.const×6263, i32.add×3109, local.set×2982, i32.load×2953 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 61,319 | 27,806 | local.get×8117, i32.const×3493, local.set×1503, i32.add×1352, i32.load×1306 |
| 3 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,974 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,702 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 19,902 | 9,481 | local.get×2360, i32.load×1227, local.tee×998, i32.const×926, end×669 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 66 | 19,962 | 9,067 | local.get×2546, i32.const×1189, i32.load×537, i32.add×420, local.tee×417 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,785 | 9,208 | local.get×2882, i32.const×1010, local.set×606, i32.load×452, i32.add×409 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,892 | 8,918 | local.get×2505, i32.const×1116, local.set×435, local.tee×387, i32.load×382 |
| 19 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 20 | `(i32) -> ()` | 78 | 20,187 | 9,395 | local.get×2605, i32.const×1112, i32.add×573, local.tee×514, local.set×493 |
| 22 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32) -> (i32)` | 153 | 29,933 | 13,882 | local.get×3981, i32.const×1520, local.set×774, i32.load×743, br_if×697 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 214 | `(i32 i32) -> ()` | 10 | 34,011 | 16,418 | local.get×5815, i32.load×1598, i32.const×1231, end×1038, i32.add×930 |
| 238 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 762 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1693 | `(i32 i32) -> (i32)` | 181 | 55,553 | 20,083 | local.get×6681, i32.const×2605, i64.store×1973, i64.const×1094, i64.load×1094 |
| 2135 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2785 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 3071 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3089 | `(i32 i32) -> ()` | 146 | 34,383 | 15,292 | local.get×4289, i32.const×1997, local.set×814, local.tee×744, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatD2D2ArrayCubeD3Some..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 580,935 |
| `i32.const` | 243,230 |
| `local.tee` | 105,596 |
| `local.set` | 102,397 |
| `i32.load` | 101,175 |
| `i32.add` | 93,242 |
| `end` | 85,801 |
| `br_if` | 70,010 |
| `i32.store` | 50,165 |
| `block` | 40,356 |
| `i64.store` | 35,177 |
| `i64.const` | 34,605 |
| `if` | 32,913 |
| `call` | 32,201 |
| `i64.load` | 26,063 |
| `i32.sub` | 25,906 |
| `br` | 25,237 |
| `i32.eqz` | 21,477 |
| `i32.and` | 17,947 |
| `select` | 17,602 |
| `i32.shl` | 17,440 |
| `i32.ne` | 17,205 |
| `i32.load8_u` | 17,167 |
| `i32.eq` | 15,401 |
| `i32.store8` | 13,857 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,122/3,122 (degraded: 0)
