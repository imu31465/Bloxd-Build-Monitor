# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `a7xjci.ad8fa6df` · analyzed 2026-12-18T04:27:45+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.0964f1ed09d3a696edcb.wasm
> 5,305,896 bytes (5.1 MB) · sha256 `ec62be1470314d2b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `ec807c3a2a250927.11314` → `87b000338296bebf.11314` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/177 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,132 / 286 |
| Exports / imports | 177 / 287 |
| Code bytes (function bodies) | 4,371,212 (4.2 MB) |
| Total local variables | 33,352 |
| Instructions (scanable bodies) | 2,047,880 |
| Data segments / bytes | 4,356 / 882,362 |
| Element segments / entries | 1 / 782 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `87b000338296bebf.11314` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,614 | 188 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,194 | 3132 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,417 | 177 |
| 9 | element | 1,571 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,376,975 | 3132 |
| 11 | data | 917,571 | 4356 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `L1dd.A6AO` | memory | `[128..14648]` |
| 0 | `L1dd.j1qP` | func | `(i32) -> (f64)` |
| 1 | `L1dd.Hjcr` | func | `(i32) -> (i32)` |
| 2 | `L1dd.F9wE` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `L1dd.Fagl` | func | `(i32) -> (i32)` |
| 4 | `L1dd.RuXn` | func | `(i32) -> ()` |
| 5 | `L1dd.MM7i` | func | `(i32 i32) -> ()` |
| 6 | `L1dd.Q3kI` | func | `(i32 i32) -> ()` |
| 7 | `L1dd.rRbI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `L1dd.TOI9` | func | `(i32 i32) -> (i32)` |
| 9 | `L1dd.vuWN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `L1dd.d4mc` | func | `(i32 i32) -> (i32)` |
| 11 | `L1dd.eS8c` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `L1dd.roAc` | func | `(i32) -> (i32)` |
| 13 | `L1dd.ugth` | func | `(i32 i32) -> (i32)` |
| 14 | `L1dd.wAGN` | func | `(i32 i32) -> (i32)` |
| 15 | `L1dd.LOcs` | func | `(i32 i32) -> ()` |
| 16 | `L1dd.MiUw` | func | `(i32) -> (i32)` |
| 17 | `L1dd.y80T` | func | `(i32) -> (i32)` |
| 18 | `L1dd.VHvM` | func | `(i32) -> (i32)` |
| 19 | `L1dd.YYln` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `L1dd.SHRT` | func | `(i32) -> ()` |
| 21 | `L1dd.Lc65` | func | `(i32 i32) -> ()` |
| 22 | `L1dd.PYD2` | func | `(i32 i32) -> ()` |
| 23 | `L1dd.yPNb` | func | `(i32 i32) -> (i32)` |
| 24 | `L1dd.xjiY` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `L1dd.jX2o` | func | `(i32) -> (i32)` |
| 26 | `L1dd.rXb5` | func | `() -> (f64)` |
| 27 | `L1dd.pSCI` | func | `(i32 i32) -> ()` |
| 28 | `L1dd.cLjU` | func | `(i32) -> (i32)` |
| 29 | `L1dd.Lq1l` | func | `(i32) -> (i32)` |
| 30 | `L1dd.e7CP` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `L1dd.FOmx` | func | `(i32) -> (i32)` |
| 32 | `L1dd.WpAF` | func | `(i32) -> (i32)` |
| 33 | `L1dd.X0lP` | func | `(i32) -> (i32)` |
| 34 | `L1dd.aVup` | func | `(i32 i32) -> (i32)` |
| 35 | `L1dd.LqTd` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `L1dd.d4Te` | func | `(i32) -> (i32)` |
| 37 | `L1dd.TFcO` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `L1dd.XGIi` | func | `(i32) -> (i32)` |
| 39 | `L1dd.kE6d` | func | `(i32 i32) -> ()` |
| 40 | `L1dd.dycV` | func | `(i32 i32) -> (i32)` |
| 41 | `L1dd.LfZ4` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `L1dd.xqDz` | func | `(i32) -> (i32)` |
| 43 | `L1dd.yiwA` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `L1dd.c00P` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `L1dd.YG0v` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `L1dd.IvZO` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `L1dd.wdN9` | func | `() -> (i32)` |
| 48 | `L1dd.F2FF` | func | `(i32) -> ()` |
| 49 | `L1dd.qJrA` | func | `(i32 i32 i32) -> ()` |
| 50 | `L1dd.YBTa` | func | `(i32 i32) -> ()` |
| 51 | `L1dd.KrDo` | func | `(i32 i32) -> ()` |
| 52 | `L1dd.qHnc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `L1dd.WuIZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `L1dd.XQis` | func | `(i32 f32 f32) -> ()` |
| 55 | `L1dd.YBoB` | func | `(i32 f32 f32) -> ()` |
| 56 | `L1dd.NqR4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `L1dd.QaSW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `L1dd.r1gV` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `L1dd.KYak` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `L1dd.DGqW` | func | `(i32 i32 i32) -> ()` |
| 61 | `L1dd.suan` | func | `(i32 i32 i32) -> ()` |
| 62 | `L1dd.YUaX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `L1dd.TLQP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `L1dd.FRbN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `L1dd.BYdw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `L1dd.qZcJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `L1dd.OYUV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `L1dd.Q1no` | func | `(i32) -> (i32)` |
| 69 | `L1dd.WUts` | func | `(i32) -> ()` |
| 70 | `L1dd.E79s` | func | `(i32) -> (i32)` |
| 71 | `L1dd.ivHg` | func | `(i32 i32) -> (i32)` |
| 72 | `L1dd.ayui` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `L1dd.P926` | func | `(i32 i32 i32) -> ()` |
| 74 | `L1dd.PeIt` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `L1dd.c8zg` | func | `() -> (f64)` |
| 76 | `L1dd.j8nB` | func | `() -> (f64)` |
| 77 | `L1dd.F4za` | func | `(i32 i32) -> ()` |
| 78 | `L1dd.Dy6Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `L1dd.wmA3` | func | `(i32 i32 i32) -> ()` |
| 80 | `L1dd.qc56` | func | `(i32 i32 i32) -> ()` |
| 81 | `L1dd.GM18` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `L1dd.vqF4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `L1dd.PRR4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `L1dd.AtlE` | func | `(i32 i32) -> ()` |
| 85 | `L1dd.PZDo` | func | `(i32 i32) -> ()` |
| 86 | `L1dd.jFGy` | func | `(i32 i32 i32) -> ()` |
| 87 | `L1dd.bYbr` | func | `(i32 i32 i32) -> ()` |
| 88 | `L1dd.F6vF` | func | `(i32) -> (i32)` |
| 89 | `L1dd.rlvo` | func | `(i32 i32) -> ()` |
| 90 | `L1dd.XQyi` | func | `(i32 i32) -> ()` |
| 91 | `L1dd.jvDv` | func | `(i32 i32 i32) -> ()` |
| 92 | `L1dd.zlpC` | func | `(i32 i32 i32) -> ()` |
| 93 | `L1dd.Tx7U` | func | `(i32) -> (i32)` |
| 94 | `L1dd.RIvZ` | func | `(i32) -> (i32)` |
| 95 | `L1dd.OI4M` | func | `(i32 i32) -> (i32)` |
| 96 | `L1dd.vhBQ` | func | `(i32 i32) -> (i32)` |
| 97 | `L1dd.dRWu` | func | `(i32 i32) -> ()` |
| 98 | `L1dd.ku2G` | func | `(i32 i32) -> ()` |
| 99 | `L1dd.rZUi` | func | `(i32 i32 i32) -> ()` |
| 100 | `L1dd.e4kX` | func | `(i32 i32 i32) -> ()` |
| 101 | `L1dd.liaq` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `L1dd.dDOJ` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `L1dd.Ay1G` | func | `(i32 i32 f32) -> ()` |
| 104 | `L1dd.bopi` | func | `(i32 i32 f32) -> ()` |
| 105 | `L1dd.G1s2` | func | `(i32 i32 i32) -> ()` |
| 106 | `L1dd.yg7E` | func | `(i32 i32 i32) -> ()` |
| 107 | `L1dd.Bkby` | func | `(i32 i32 i32) -> ()` |
| 108 | `L1dd.EhTN` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `L1dd.bPtA` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `L1dd.Ca20` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `L1dd.SEiX` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `L1dd.bJRK` | func | `(i32 i32) -> ()` |
| 113 | `L1dd.TtOo` | func | `(i32 i32) -> ()` |
| 114 | `L1dd.aB7N` | func | `(i32 i32) -> ()` |
| 115 | `L1dd.XB2B` | func | `(i32 i32) -> ()` |
| 116 | `L1dd.hMFo` | func | `(i32) -> (i32)` |
| 117 | `L1dd.EYPG` | func | `(i32) -> (i32)` |
| 118 | `L1dd.iSkq` | func | `(i32) -> (i32)` |
| 119 | `L1dd.drrQ` | func | `(i32) -> (i32)` |
| 120 | `L1dd.sZL0` | func | `(i32 i32) -> ()` |
| 121 | `L1dd.rkNo` | func | `(i32 i32) -> ()` |
| 122 | `L1dd.X6ci` | func | `(i32 i32) -> ()` |
| 123 | `L1dd.y93O` | func | `(i32 i32) -> ()` |
| 124 | `L1dd.f6AZ` | func | `(i32 i32) -> (i32)` |
| 125 | `L1dd.wXrq` | func | `(i32 i32) -> (i32)` |
| 126 | `L1dd.aqmz` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `L1dd.Qisq` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `L1dd.RWrx` | func | `(i32) -> (i32)` |
| 129 | `L1dd.w8fz` | func | `(i32) -> (i32)` |
| 130 | `L1dd.FlX6` | func | `(i32 i32) -> ()` |
| 131 | `L1dd.jXVW` | func | `(i32 i32) -> ()` |
| 132 | `L1dd.cHp8` | func | `(i32) -> (i32)` |
| 133 | `L1dd.fmN6` | func | `(i32) -> (i32)` |
| 134 | `L1dd.DyfZ` | func | `(i32) -> (i32)` |
| 135 | `L1dd.W8o7` | func | `(i32 i32) -> ()` |
| 136 | `L1dd.GFZm` | func | `(i32 i32) -> ()` |
| 137 | `L1dd.w5f3` | func | `(i32 i32 i32) -> ()` |
| 138 | `L1dd.N7qj` | func | `(i32 i32 i32) -> ()` |
| 139 | `L1dd.Gtx7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `L1dd.YEdO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `L1dd.AuUD` | func | `(i32 i32) -> ()` |
| 142 | `L1dd.nlIJ` | func | `(i32 i32 i32) -> ()` |
| 143 | `L1dd.iGg1` | func | `(i32 i32 i32) -> ()` |
| 144 | `L1dd.UFKO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `L1dd.dOMu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `L1dd.HKZT` | func | `(i32 i32 i32) -> ()` |
| 147 | `L1dd.XfLU` | func | `(i32 i32 i32) -> ()` |
| 148 | `L1dd.McQd` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `L1dd.ZhYA` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `L1dd.s8kp` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `L1dd.Fran` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `L1dd.riD4` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `L1dd.qmnH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `L1dd.TyUT` | func | `(i32) -> (i32)` |
| 155 | `L1dd.VxPD` | func | `(i32) -> (i32)` |
| 156 | `L1dd.IZuC` | func | `(i32) -> (i32)` |
| 157 | `L1dd.tfDW` | func | `(i32) -> (i32)` |
| 158 | `L1dd.SeXd` | func | `() -> (i32)` |
| 159 | `L1dd.oNdd` | func | `() -> (i32)` |
| 160 | `L1dd.VTBS` | func | `() -> (i32)` |
| 161 | `L1dd.Be3W` | func | `() -> (i32)` |
| 162 | `L1dd.Fuh0` | func | `(i32 i32) -> (i32)` |
| 163 | `L1dd.ipiV` | func | `(i32) -> ()` |
| 164 | `L1dd.OBeU` | func | `(i32 i32) -> (i32)` |
| 165 | `L1dd.g1rZ` | func | `(i32) -> (i32)` |
| 166 | `L1dd.LK0f` | func | `(i32) -> (i32)` |
| 167 | `L1dd.QvaI` | func | `(i32 i32) -> ()` |
| 168 | `L1dd.L1qt` | func | `(i32) -> (i32)` |
| 169 | `L1dd.wWiV` | func | `(i32 i32) -> ()` |
| 170 | `L1dd.xnZm` | func | `(i32) -> (i32)` |
| 171 | `L1dd.PMSD` | func | `(i32) -> (i32)` |
| 172 | `L1dd.JjYi` | func | `(i32) -> ()` |
| 173 | `L1dd.HLML` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `L1dd.W30N` | func | `(i32) -> (i32)` |
| 175 | `L1dd.egQ3` | func | `(i32) -> (i32)` |
| 176 | `L1dd.gLxk` | func | `(i32 i32) -> (i32)` |
| 177 | `L1dd.tttm` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `L1dd.vqDY` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `L1dd.uqbm` | func | `(i32) -> (i32)` |
| 180 | `L1dd.O09I` | func | `(i32) -> (i32)` |
| 181 | `L1dd.vbY9` | func | `(i32) -> (i32)` |
| 182 | `L1dd.dsex` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `L1dd.ZuoT` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `L1dd.qtPV` | func | `(i32 i32) -> ()` |
| 185 | `L1dd.ozA0` | func | `(i32 i32 i32) -> ()` |
| 186 | `L1dd.w0bD` | func | `(i32 i32) -> ()` |
| 187 | `L1dd.mpdm` | func | `(i32 i32 i32) -> ()` |
| 188 | `L1dd.Yuzj` | func | `(i32) -> ()` |
| 189 | `L1dd.NvEu` | func | `(i32 i32) -> ()` |
| 190 | `L1dd.WwDW` | func | `(i32 i32) -> ()` |
| 191 | `L1dd.lZaN` | func | `(i32 i32) -> ()` |
| 192 | `L1dd.dqTt` | func | `(i32 i32) -> ()` |
| 193 | `L1dd.vmMQ` | func | `(i32) -> (i32)` |
| 194 | `L1dd.em0k` | func | `(i32 i32) -> (i32)` |
| 195 | `L1dd.vBaQ` | func | `(i32) -> ()` |
| 196 | `L1dd.kwIz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `L1dd.RcMV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `L1dd.zdww` | func | `(i32 i32) -> ()` |
| 199 | `L1dd.spsg` | func | `(i32 i32) -> ()` |
| 200 | `L1dd.wjlv` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `L1dd.vgx7` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `L1dd.LoSR` | func | `(i32 f32) -> ()` |
| 203 | `L1dd.nRoq` | func | `(i32 f32) -> ()` |
| 204 | `L1dd.IQL6` | func | `(i32 i32) -> ()` |
| 205 | `L1dd.Nwti` | func | `(i32 i32) -> ()` |
| 206 | `L1dd.gLXt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `L1dd.pX8S` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `L1dd.dADa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `L1dd.WN79` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `L1dd.fyi3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `L1dd.uzj5` | func | `(i32) -> (i32)` |
| 212 | `L1dd.yJJz` | func | `(i32) -> (i32)` |
| 213 | `L1dd.pTXg` | func | `(i32 i32 i32) -> ()` |
| 214 | `L1dd.RPNG` | func | `(i32 i32 i32) -> ()` |
| 215 | `L1dd.mBQT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `L1dd.KorX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `L1dd.kQeJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `L1dd.YxQl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `L1dd.WHZC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `L1dd.kqLf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `L1dd.qdJR` | func | `(i32 i32) -> ()` |
| 222 | `L1dd.MZ1W` | func | `(i32 i32) -> ()` |
| 223 | `L1dd.ukKb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `L1dd.ZgJg` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `L1dd.rJ7w` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `L1dd.sy1M` | func | `(i32 i32) -> ()` |
| 227 | `L1dd.ctAv` | func | `(i32 i32) -> ()` |
| 228 | `L1dd.SiU5` | func | `(i32 i32 i32) -> (i32)` |
| 229 | `L1dd.SCYm` | func | `(i32) -> (i32)` |
| 230 | `L1dd.h8NP` | func | `(i32) -> (i32)` |
| 231 | `L1dd.KWPz` | func | `(i32 i32) -> ()` |
| 232 | `L1dd.Y1s0` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `L1dd.nKg2` | func | `(i32 i32) -> ()` |
| 234 | `L1dd.PlUy` | func | `(i32 i32) -> ()` |
| 235 | `L1dd.g69j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `L1dd.pLnK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 237 | `L1dd.IW7k` | func | `(i32 i32 i32) -> ()` |
| 238 | `L1dd.dALI` | func | `(i32 i32 i32) -> ()` |
| 239 | `L1dd.fq0W` | func | `(i32 i32) -> ()` |
| 240 | `L1dd.HDXG` | func | `(i32 i32) -> ()` |
| 241 | `L1dd.kWPT` | func | `(i32 i32) -> ()` |
| 242 | `L1dd.g11t` | func | `(i32 i32) -> ()` |
| 243 | `L1dd.juu0` | func | `(i32 i32) -> ()` |
| 244 | `L1dd.xOYa` | func | `(i32 i32) -> ()` |
| 245 | `L1dd.Etoe` | func | `(i32 f32 f32) -> ()` |
| 246 | `L1dd.dy5i` | func | `(i32 f32 f32) -> ()` |
| 247 | `L1dd.khl6` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `L1dd.TZB7` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `L1dd.VTSQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `L1dd.WnhG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `L1dd.bJ3k` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `L1dd.pueC` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `L1dd.c7nj` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `L1dd.MkFJ` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `L1dd.ITKh` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `L1dd.AmP2` | func | `(i32 i32) -> ()` |
| 257 | `L1dd.axyM` | func | `(i32 i32) -> ()` |
| 258 | `L1dd.ZISP` | func | `(i32 i32) -> ()` |
| 259 | `L1dd.DDg8` | func | `(i32 i32) -> ()` |
| 260 | `L1dd.LYo1` | func | `(i32 i32) -> ()` |
| 261 | `L1dd.vbq5` | func | `(i32 i32) -> ()` |
| 262 | `L1dd.G0ws` | func | `(i32 i32) -> ()` |
| 263 | `L1dd.dqsh` | func | `(i32 i32) -> ()` |
| 264 | `L1dd.ZIwj` | func | `(i32) -> (i32)` |
| 265 | `L1dd.RBo7` | func | `(i32) -> (i32)` |
| 266 | `L1dd.msQW` | func | `(i32) -> (i32)` |
| 267 | `L1dd.b3xS` | func | `(i32) -> (i32)` |
| 268 | `L1dd.rHCw` | func | `(i32) -> ()` |
| 269 | `L1dd.fHfN` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `L1dd.yBoY` | func | `(i32) -> ()` |
| 271 | `L1dd.r2sb` | func | `(i32) -> (i32)` |
| 272 | `L1dd.mvph` | func | `(i32) -> (i32)` |
| 273 | `L1dd.Ebqu` | func | `(i32 i32) -> ()` |
| 274 | `L1dd.IFi7` | func | `(i32) -> ()` |
| 275 | `L1dd.PmOg` | func | `(i32 i32) -> ()` |
| 276 | `L1dd.Hjnx` | func | `(i32) -> (i32)` |
| 277 | `L1dd.um3b` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `L1dd.gRvR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `L1dd.Zrzu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `L1dd.zqDM` | func | `(i32 i32) -> (i32)` |
| 281 | `L1dd.jKZP` | func | `(i32 i32) -> (i32)` |
| 282 | `L1dd.im0f` | func | `(i32 i32) -> (i32)` |
| 283 | `L1dd.LklW` | func | `(f64) -> (i32)` |
| 284 | `L1dd.kFLT` | func | `(i32 i32) -> (i32)` |
| 285 | `L1dd.aLLM` | func | `(i32 i32) -> (i32)` |

## Exports

177 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Xy6k` | func | 2628 | `(i32 i32) -> ()` |
| `VvZu` | func | 1369 | `(i32 i32) -> (i32)` |
| `Ztzy` | func | 2579 | `(i32) -> (i32)` |
| `eoeY` | func | 2979 | `(i32) -> (i32)` |
| `NvSh` | func | 1615 | `(i32 i32 i32) -> (i32)` |
| `LSCV` | func | 1328 | `(i32 i32 i32) -> (i32)` |
| `Pu53` | func | 1163 | `(i32 i32) -> (i32)` |
| `Dlmx` | func | 2504 | `(i32 i32) -> (i32)` |
| `i5dn` | func | 3208 | `(i32 i32) -> (i32 i32)` |
| `MCu7` | func | 1758 | `(i32) -> ()` |
| `ewMX` | func | 2506 | `(i32 i32) -> (i32)` |
| `ysXw` | func | 2331 | `(i32 i32) -> (i32)` |
| `qNQy` | func | 2965 | `(i32) -> (i32)` |
| `a0je` | func | 3024 | `(i32) -> (i32)` |
| `rfL7` | func | 1837 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Q9Ab` | func | 3291 | `() -> (i32)` |
| `FQnW` | func | 3264 | `(i32 i32 i32) -> ()` |
| `Torz` | func | 3000 | `(i32) -> ()` |
| `WNWP` | func | 1309 | `(i32 i32 i32) -> ()` |
| `QOhX` | func | 2644 | `(i32) -> (f64)` |
| `KJcH` | func | 2647 | `(i32) -> (i32)` |
| `TD34` | func | 728 | `(i32) -> (i32)` |
| `BYSE` | global | 2 | `` |
| `M9uO` | func | 968 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Zo1F` | func | 2661 | `(i32 i32 i32) -> (i32)` |
| `dNBq` | func | 1798 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `KXNC` | func | 3209 | `(i32 i32) -> (i32 i32)` |
| `b7aj` | func | 2685 | `(i32) -> (i32)` |
| `AwqH` | func | 2650 | `(i32) -> (i32)` |
| `uPqg` | func | 1971 | `(i32 i32 f64 f64 f64) -> ()` |
| `b3xv` | func | 3234 | `() -> (i32 i32)` |
| `N2Gm` | func | 1991 | `(i32 i32) -> (i32)` |
| `IJdP` | func | 2114 | `(i32 i32) -> ()` |
| `OTpP` | func | 1559 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `D2Lv` | func | 3212 | `(i32 i32) -> (i32 i32)` |
| `GXs8` | func | 2262 | `(i32) -> (i32)` |
| `hP5i` | func | 2300 | `(i32 i32) -> (i32)` |
| `gsNj` | func | 2653 | `(i32) -> (i32)` |
| `huzn` | func | 2674 | `(i32) -> (i32)` |
| `dWKS` | func | 3151 | `() -> ()` |
| `IApp` | func | 2629 | `(i32) -> (i32)` |
| `uvH8` | func | 1686 | `(i32 f64 f64 f64) -> (i32)` |
| `sz6U` | func | 1601 | `(i32 i32) -> (i32)` |
| `pBlG` | func | 2535 | `(i32 i32) -> (i32)` |
| `YysS` | func | 789 | `(i32 i32 i32) -> (i32)` |
| `paNZ` | func | 2639 | `() -> (i32)` |
| `RKto` | func | 2054 | `(i32) -> (i32)` |
| `A6SP` | func | 2499 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ff7v` | func | 2687 | `(i32 i32) -> ()` |
| `k09p` | func | 3214 | `(i32 i32) -> (i32 i32)` |
| `jjXJ` | func | 2158 | `(i32 f64 f64 f64) -> (i32)` |
| `Clbx` | func | 3203 | `(i32 i32 i32) -> (i32 i32)` |
| `hmmU` | func | 2851 | `(i32 i32) -> ()` |
| `iqJL` | func | 929 | `(i32 i32) -> (i32)` |
| `EHs0` | func | 3211 | `(i32 i32) -> (i32 i32)` |
| `nPDv` | func | 3393 | `() -> (i32)` |
| `GhmK` | func | 2767 | `(i32 i32) -> ()` |
| `nfTC` | func | 1274 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Vdkk` | func | 2715 | `(i32 i32) -> ()` |
| `g5O9` | func | 3218 | `(i32) -> (i32 i32)` |
| `Okmq` | func | 2004 | `(i32) -> ()` |
| `zY2I` | func | 1729 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Hi5w` | func | 1728 | `(i32 i32 i32 i32) -> (i32)` |
| `Wgur` | func | 2446 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `QjgS` | func | 886 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `E5gF` | func | 1605 | `(i32 f64) -> (f64)` |
| `hEOJ` | func | 1572 | `(i32 i32) -> (i32)` |
| `l2Kp` | func | 1998 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `tUSA` | func | 2749 | `(i32) -> ()` |
| `WeMP` | func | 2181 | `(i32 i32) -> (i32)` |
| `MtKi` | func | 703 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VS5M` | func | 2418 | `(i32 i32) -> ()` |
| `DDQg` | func | 738 | `(i32 i32) -> (i32)` |
| `sDcC` | func | 1928 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Xqzv` | func | 2288 | `(i32 f64) -> (i32)` |
| `TSdq` | func | 3327 | `(i32) -> ()` |
| `IFr5` | func | 1520 | `(i32) -> (i32)` |
| `l8W3` | func | 1857 | `(i32 i32) -> (i32)` |
| `HrXm` | func | 2355 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VEVZ` | func | 3408 | `() -> (i32)` |
| `Ql61` | func | 3265 | `(i32 i32) -> ()` |
| `WEJP` | func | 3336 | `(i32) -> ()` |
| `yTK4` | func | 1395 | `(i32 i32) -> (i32)` |
| `EGcA` | func | 1843 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PiwC` | func | 3395 | `() -> (i32)` |
| `kkIR` | func | 2663 | `(i32) -> (i32)` |
| `GwUk` | func | 3407 | `() -> (i32)` |
| `LFri` | func | 2853 | `(i32 i32 i32) -> (i32)` |
| `tYGF` | func | 2645 | `(i32) -> (i32)` |
| `cxTd` | func | 928 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `jUqm` | func | 2768 | `() -> (i32)` |
| `ITTk` | func | 1978 | `(i32 i32) -> ()` |
| `Y38I` | func | 2959 | `(i32) -> (i32)` |
| `zkTB` | func | 1455 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `i1Fa` | func | 1922 | `() -> (i32)` |
| `isCS` | func | 1275 | `(i32 i32 i32 i32) -> (i32)` |
| `ktGK` | func | 691 | `(i32 i32) -> (i32)` |
| `Cab0` | func | 2684 | `(i32) -> (i32)` |
| `ygcv` | func | 3382 | `(i32) -> (i32)` |
| `hr1n` | func | 1602 | `(i32 i32) -> (i32)` |
| `UVgO` | func | 1638 | `(i32 i32 i32 i32) -> (i32)` |
| `apQh` | func | 2646 | `(i32) -> (i32)` |
| `o9bi` | func | 2505 | `(i32 i32) -> (i32)` |
| `HnRf` | func | 3221 | `(i32) -> (i32 i32)` |
| `mBcD` | func | 2664 | `(i32 i32) -> ()` |
| `f7n8` | func | 943 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `RIwV` | func | 1670 | `(i32 i32) -> (i32)` |
| `Q9Q8` | func | 2839 | `(i32 i32) -> ()` |
| `UuZA` | func | 3328 | `() -> ()` |
| `ChML` | func | 3043 | `(i32) -> (f64)` |
| `Szrx` | func | 2686 | `(i32) -> (i32)` |
| `Xp4U` | func | 2557 | `(i32) -> (f64)` |
| `gxGY` | func | 438 | `(i32 f64 i32) -> (i32)` |
| `mGPh` | func | 2450 | `(i32 i32) -> ()` |
| `WVbl` | func | 2675 | `(i32 i32) -> (i32)` |
| `k5hj` | func | 3220 | `(i32) -> (i32 i32)` |
| `fKCb` | func | 2142 | `(i32 f64) -> (i32)` |
| `AUeu` | func | 1911 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `j8gH` | func | 2652 | `(i32) -> (i32)` |
| `U2nj` | func | 3171 | `(i32 i32) -> (i32)` |
| `Dxkv` | func | 1353 | `(i32) -> (i32)` |
| `qWD0` | func | 2380 | `(i32 f64) -> (i32)` |
| `WPeE` | func | 1477 | `(i32 i32) -> (i32)` |
| `rq7E` | func | 1461 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KIbF` | func | 3183 | `(i32 i32) -> ()` |
| `DKj4` | func | 1565 | `(i32 i32 i32 i32) -> (i32)` |
| `t3bP` | func | 3210 | `(i32 i32) -> (i32 i32)` |
| `MwT3` | func | 1542 | `(i32 i32 i32 i32) -> ()` |
| `ve5U` | func | 1946 | `(i32 i32 i32 i32) -> (i32)` |
| `MO5w` | func | 2676 | `(i32 i32) -> (i32)` |
| `k2Xo` | func | 2503 | `(i32 i32) -> (i32)` |
| `yH4C` | func | 2662 | `(i32) -> (i32)` |
| `iR10` | func | 2660 | `(i32) -> ()` |
| `qgl7` | func | 903 | `(i32 i32) -> (i32)` |
| `g7qo` | func | 3202 | `(i32 i32 i32) -> (i32 i32)` |
| `spXS` | func | 3219 | `(i32) -> (i32 i32)` |
| `Titv` | func | 2665 | `(i32) -> (i32)` |
| `uUxS` | func | 3177 | `(i32 i32 i32 i32) -> (i32)` |
| `zui6` | func | 2597 | `(i32) -> (i32)` |
| `Tinc` | func | 3377 | `() -> (f64)` |
| `UP5I` | func | 2659 | `(i32 i32) -> ()` |
| `WXGp` | func | 727 | `(f64) -> (f64)` |
| `ChgW` | func | 1682 | `(i32 i32) -> ()` |
| `cF1f` | func | 1164 | `(i32 i32) -> ()` |
| `Zv2X` | func | 3222 | `(i32) -> (i32 i32)` |
| `xFC3` | func | 3383 | `(i32) -> ()` |
| `lJG5` | func | 3232 | `() -> (i32 i32)` |
| `aJS0` | func | 3233 | `() -> (i32 i32)` |
| `Dx7F` | func | 3256 | `(i32 i32 i32 i32) -> ()` |
| `Bu36` | func | 2651 | `(i32) -> (i32)` |
| `iiOe` | func | 766 | `(i32 i32 i32 i32) -> (i32)` |
| `lGS2` | func | 2648 | `(i32) -> (i32)` |
| `usUr` | func | 1657 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VzgQ` | func | 1364 | `(i32) -> ()` |
| `KHaf` | func | 2073 | `(i32 i32 i32 i32) -> ()` |
| `OmM6` | func | 2481 | `(i32 i32 i32 i32) -> ()` |
| `lelH` | func | 2989 | `(i32) -> (i32)` |
| `eV24` | func | 3221 | `(i32) -> (i32 i32)` |
| `DbjC` | func | 590 | `(i32 i32 i32) -> (i32)` |
| `CCOc` | func | 647 | `(i32 i32) -> (i32)` |
| `rytU` | func | 1516 | `() -> (i32)` |
| `xZvm` | func | 2180 | `(i32 i32) -> ()` |
| `elBm` | func | 1588 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `BB8C` | global | 1 | `` |
| `AbJS` | func | 2729 | `(i32) -> ()` |
| `h7Pi` | func | 3338 | `(i32) -> ()` |
| `GgAB` | func | 2072 | `(i32) -> (i32)` |
| `SRfe` | func | 3320 | `(i32 i32 i32) -> ()` |
| `S6X3` | func | 1512 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `QKoQ` | func | 1480 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Xq7c` | func | 1345 | `(i32) -> (i32)` |
| `zyaB` | func | 1411 | `(i32 i32 i32) -> (i32)` |
| `jV2r` | func | 1456 | `(i32 f64 f64) -> (i32)` |
| `LyUF` | func | 2550 | `(i32 i32 i32 i32) -> (i32)` |
| `s9aH` | func | 3213 | `(i32 i32) -> (i32 i32)` |
| `VEGR` | func | 2649 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 783 · max 783
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2103896, `i32` = i32.const 2104532

## Functions

- 3,132 bodies · 4,371,212 code bytes · avg 1.4 KB
- instruction scan: 3,132 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 169 |
| <= 64 bytes | 108 |
| <= 128 bytes | 266 |
| <= 256 bytes | 399 |
| <= 512 bytes | 750 |
| <= 1024 bytes | 633 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 195 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 198,909 | 90,036 | local.get×26514, i32.const×9929, i32.load×5676, local.set×4930, local.tee×4653 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,355 | 53,381 | local.get×14998, i32.const×6317, i32.add×3138, local.set×3030, i32.load×2955 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 136 | 65,515 | 29,658 | local.get×8644, i32.const×3726, local.set×1631, i32.add×1443, i32.load×1375 |
| 3 | `(i32 i32) -> ()` | 104 | 35,194 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,705 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 20,807 | 9,828 | local.get×2451, i32.load×1269, local.tee×1030, i32.const×962, end×697 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,652 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 65 | 20,635 | 9,804 | local.get×2810, i32.const×1204, local.set×567, i32.add×529, i32.load×468 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 13 | `(i32 i32 i32) -> ()` | 65 | 19,615 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 20 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 22 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 71 | 32,798 | 15,041 | local.get×4101, i32.const×1855, local.set×809, i32.load×804, i32.add×757 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 209 | `(i32 i32) -> ()` | 10 | 38,822 | 18,759 | local.get×6655, i32.load×1840, i32.const×1378, end×1192, i32.add×1062 |
| 231 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 769 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1705 | `(i32 i32) -> (i32)` | 179 | 56,157 | 20,260 | local.get×6741, i32.const×2637, i64.store×1993, i64.const×1112, i64.load×1096 |
| 2152 | `(i32 i32) -> ()` | 111 | 40,448 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2797 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3078 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3100 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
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
| `local.get` | 583,886 |
| `i32.const` | 244,891 |
| `local.tee` | 106,340 |
| `local.set` | 103,193 |
| `i32.load` | 100,778 |
| `i32.add` | 93,993 |
| `end` | 86,345 |
| `br_if` | 70,615 |
| `i32.store` | 49,806 |
| `block` | 40,542 |
| `i64.store` | 35,027 |
| `i64.const` | 34,835 |
| `if` | 33,072 |
| `call` | 31,983 |
| `i32.sub` | 26,052 |
| `i64.load` | 25,864 |
| `br` | 25,461 |
| `i32.eqz` | 21,520 |
| `i32.and` | 18,238 |
| `select` | 18,219 |
| `i32.shl` | 17,693 |
| `i32.ne` | 17,439 |
| `i32.load8_u` | 17,407 |
| `i32.eq` | 15,543 |
| `i32.store8` | 13,728 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,132/3,132 (degraded: 0)
