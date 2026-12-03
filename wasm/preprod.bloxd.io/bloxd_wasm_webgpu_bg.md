# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `0vgmun.d6cc5321` · analyzed 2026-12-04T02:08:49+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.22342fb700e3a0ce0429.wasm
> 5,613,722 bytes (5.4 MB) · sha256 `4c291dfcf5eee5cb…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `52d6200c3a367b75.12859` → `8c81f1a04a02e587.12859` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,206 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,470,700 (4.3 MB) |
| Total local variables | 34,350 |
| Instructions (scanable bodies) | 2,091,682 |
| Data segments / bytes | 3,665 / 1,094,608 |
| Element segments / entries | 1 / 866 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `8c81f1a04a02e587.12859` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,625 | 188 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,268 | 3206 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,739 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,476,569 | 3206 |
| 11 | data | 1,124,258 | 3665 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `WY0J.tUJ7` | memory | `[128..14648]` |
| 0 | `WY0J.JDiE` | func | `(i32) -> (i32)` |
| 1 | `WY0J.k9Tg` | func | `(i32) -> (f64)` |
| 2 | `WY0J.oZ9Q` | func | `() -> (i32)` |
| 3 | `WY0J.GpuS` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `WY0J.L1Xf` | func | `(i32) -> ()` |
| 5 | `WY0J.ZVbS` | func | `(i32 i32) -> (i32)` |
| 6 | `WY0J.Pl7s` | func | `(i32) -> (i32)` |
| 7 | `WY0J.CGsM` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `WY0J.nsmM` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `WY0J.BjXS` | func | `(i32) -> (i32)` |
| 10 | `WY0J.hVDV` | func | `(i32 i32) -> ()` |
| 11 | `WY0J.pgo1` | func | `(i32 i32) -> ()` |
| 12 | `WY0J.w0uX` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `WY0J.MDCg` | func | `(i32 i32) -> (i32)` |
| 14 | `WY0J.KfZb` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `WY0J.WWrz` | func | `(i32) -> (i32)` |
| 16 | `WY0J.HKoF` | func | `(i32 i32) -> (i32)` |
| 17 | `WY0J.cfFA` | func | `(i32 i32) -> (i32)` |
| 18 | `WY0J.ZJ2N` | func | `(i32 i32) -> ()` |
| 19 | `WY0J.ffGu` | func | `(i32) -> (i32)` |
| 20 | `WY0J.HW5l` | func | `(i32) -> (i32)` |
| 21 | `WY0J.PvwA` | func | `(i32 i32 i32) -> ()` |
| 22 | `WY0J.YWVY` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `WY0J.CIfZ` | func | `(i32) -> (i32)` |
| 24 | `WY0J.Jo4z` | func | `(i32) -> (i32)` |
| 25 | `WY0J.EDCb` | func | `(i32 i32 i32 i32) -> ()` |
| 26 | `WY0J.GHy4` | func | `(i32 i32) -> (i32)` |
| 27 | `WY0J.GUyj` | func | `(i32 i32) -> ()` |
| 28 | `WY0J.Tr1S` | func | `(i32) -> (i32)` |
| 29 | `WY0J.ZF4N` | func | `(i32) -> (i32)` |
| 30 | `WY0J.Ni0E` | func | `(i32) -> (i32)` |
| 31 | `WY0J.AX9G` | func | `(i32) -> (i32)` |
| 32 | `WY0J.ZcOM` | func | `(i32) -> (i32)` |
| 33 | `WY0J.O5kp` | func | `(i32 i32 i32) -> ()` |
| 34 | `WY0J.fP2s` | func | `(i32 i32) -> (i32)` |
| 35 | `WY0J.zxNA` | func | `(i32) -> (i32)` |
| 36 | `WY0J.ViDn` | func | `(i32) -> (i32)` |
| 37 | `WY0J.jYqz` | func | `(i32) -> ()` |
| 38 | `WY0J.SakX` | func | `(i32) -> (i32)` |
| 39 | `WY0J.yhSn` | func | `(i32) -> (i32)` |
| 40 | `WY0J.jal9` | func | `(i32) -> ()` |
| 41 | `WY0J.sP7O` | func | `(i32 i32) -> (i32)` |
| 42 | `WY0J.fbNO` | func | `(i32) -> ()` |
| 43 | `WY0J.AQxq` | func | `(i32 i32) -> ()` |
| 44 | `WY0J.f0Cq` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `WY0J.pq0z` | func | `(i32) -> ()` |
| 46 | `WY0J.gecp` | func | `(i32) -> ()` |
| 47 | `WY0J.vVe5` | func | `() -> (i32)` |
| 48 | `WY0J.iCS5` | func | `(i32 i32) -> (i32)` |
| 49 | `WY0J.ox6i` | func | `(i32 i32) -> (i32)` |
| 50 | `WY0J.XnbY` | func | `(i32) -> (i32)` |
| 51 | `WY0J.LXGo` | func | `(i32) -> (i32)` |
| 52 | `WY0J.sxA4` | func | `(i32) -> (i32)` |
| 53 | `WY0J.qOvo` | func | `(i32) -> (i32)` |
| 54 | `WY0J.grKo` | func | `(i32) -> ()` |
| 55 | `WY0J.hslV` | func | `(i32 i32) -> (i32)` |
| 56 | `WY0J.pDTb` | func | `(i32) -> (i32)` |
| 57 | `WY0J.W7AK` | func | `(i32 i32) -> ()` |
| 58 | `WY0J.JlXW` | func | `(i32 i32) -> (i32)` |
| 59 | `WY0J.CTCB` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `WY0J.RkDB` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `WY0J.g3MZ` | func | `(i32 i32 i32) -> ()` |
| 62 | `WY0J.JHbf` | func | `(i32 i32) -> ()` |
| 63 | `WY0J.SUMv` | func | `(i32) -> (i32)` |
| 64 | `WY0J.Omo2` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 65 | `WY0J.cc11` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 66 | `WY0J.Qc4j` | func | `(i32) -> ()` |
| 67 | `WY0J.qod0` | func | `(i32 i32 i32) -> ()` |
| 68 | `WY0J.CcV5` | func | `(i32 i32) -> ()` |
| 69 | `WY0J.otq4` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `WY0J.L54O` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `WY0J.afS1` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 72 | `WY0J.tBL3` | func | `(i32 i32 f64) -> ()` |
| 73 | `WY0J.Oqbt` | func | `(i32) -> (i32)` |
| 74 | `WY0J.xOu7` | func | `(i32 i32) -> ()` |
| 75 | `WY0J.mWRi` | func | `(i32 i32 i32) -> ()` |
| 76 | `WY0J.IdcT` | func | `(i32 i32 i32 i32) -> ()` |
| 77 | `WY0J.ImUD` | func | `(i32 i32) -> ()` |
| 78 | `WY0J.rLSm` | func | `(i32 i32 i32) -> ()` |
| 79 | `WY0J.KFrr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 80 | `WY0J.M5er` | func | `(i32) -> ()` |
| 81 | `WY0J.lSf2` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 82 | `WY0J.tbV0` | func | `(i32 i32 i32) -> ()` |
| 83 | `WY0J.nDS6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `WY0J.Z5EV` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 85 | `WY0J.eMCK` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 86 | `WY0J.o1M3` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `WY0J.PudA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `WY0J.Mj4B` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 89 | `WY0J.fhoj` | func | `(i32 i32 i32) -> ()` |
| 90 | `WY0J.cOWL` | func | `(i32) -> (i32)` |
| 91 | `WY0J.ayUZ` | func | `(i32 i32) -> (i32)` |
| 92 | `WY0J.PufC` | func | `(i32) -> ()` |
| 93 | `WY0J.QNL0` | func | `(i32) -> (i32)` |
| 94 | `WY0J.tlOc` | func | `(i32 i32) -> (i32)` |
| 95 | `WY0J.yWlN` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `WY0J.Q925` | func | `(i32 i32 i32) -> ()` |
| 97 | `WY0J.QJEE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `WY0J.oPbC` | func | `() -> (f64)` |
| 99 | `WY0J.SXpO` | func | `() -> (f64)` |
| 100 | `WY0J.wf9B` | func | `(i32 i32) -> ()` |
| 101 | `WY0J.A0SQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `WY0J.jvBQ` | func | `(i32) -> (i32)` |
| 103 | `WY0J.F3ME` | func | `(i32) -> (i32)` |
| 104 | `WY0J.Tccm` | func | `(i32) -> (i32)` |
| 105 | `WY0J.Z3fQ` | func | `() -> (i32)` |
| 106 | `WY0J.gsB2` | func | `() -> (i32)` |
| 107 | `WY0J.xHSG` | func | `() -> (i32)` |
| 108 | `WY0J.gTkp` | func | `() -> (i32)` |
| 109 | `WY0J.y5uA` | func | `(i32 i32) -> (i32)` |
| 110 | `WY0J.QKll` | func | `(i32) -> ()` |
| 111 | `WY0J.abgW` | func | `(i32) -> (i32)` |
| 112 | `WY0J.a49o` | func | `(i32 i32) -> (i32)` |
| 113 | `WY0J.aIDD` | func | `() -> (f64)` |
| 114 | `WY0J.GEhR` | func | `(i32) -> (i32)` |
| 115 | `WY0J.FRsd` | func | `(i32 i32) -> ()` |
| 116 | `WY0J.NlSR` | func | `(i32 i32) -> ()` |
| 117 | `WY0J.KG1S` | func | `(i32 i32) -> ()` |
| 118 | `WY0J.N0BA` | func | `(i32 f32) -> ()` |
| 119 | `WY0J.ih7N` | func | `(i32 f32) -> ()` |
| 120 | `WY0J.GI3Z` | func | `(i32 i32) -> ()` |
| 121 | `WY0J.ULaI` | func | `(i32 i32) -> ()` |
| 122 | `WY0J.XR6f` | func | `(i32 i32) -> ()` |
| 123 | `WY0J.R1rl` | func | `(i32 i32) -> ()` |
| 124 | `WY0J.tQId` | func | `(i32 i32 i32) -> ()` |
| 125 | `WY0J.GeIS` | func | `(i32 i32) -> (i32)` |
| 126 | `WY0J.Xejh` | func | `(i32 i32) -> ()` |
| 127 | `WY0J.MjxM` | func | `(i32 i32) -> ()` |
| 128 | `WY0J.JxQd` | func | `(i32 i32) -> ()` |
| 129 | `WY0J.PY0e` | func | `(i32 i32) -> ()` |
| 130 | `WY0J.VZXR` | func | `(i32 f64) -> ()` |
| 131 | `WY0J.m4Wb` | func | `(i32 f64) -> ()` |
| 132 | `WY0J.c8ei` | func | `(i32 i32) -> ()` |
| 133 | `WY0J.ZKPE` | func | `(i32 i32 i32) -> ()` |
| 134 | `WY0J.WwBj` | func | `(i32 i32) -> ()` |
| 135 | `WY0J.NsOw` | func | `(i32 i32) -> (i32)` |
| 136 | `WY0J.BxXm` | func | `(i32 i32 i32) -> ()` |
| 137 | `WY0J.us6m` | func | `(i32 i32 i32) -> ()` |
| 138 | `WY0J.vrfu` | func | `(i32 i32) -> (i32)` |
| 139 | `WY0J.cpjP` | func | `(i32 i32) -> (i32)` |
| 140 | `WY0J.hYR7` | func | `(i32 i32 i32) -> ()` |
| 141 | `WY0J.Bjfe` | func | `(i32 i32 i32) -> ()` |
| 142 | `WY0J.bf2C` | func | `(i32 i32) -> (i32)` |
| 143 | `WY0J.YAOb` | func | `(i32) -> (i32)` |
| 144 | `WY0J.Ffe9` | func | `(i32) -> (i32)` |
| 145 | `WY0J.HNbP` | func | `(i32 i32) -> ()` |
| 146 | `WY0J.jBHd` | func | `(i32 i32) -> ()` |
| 147 | `WY0J.TokG` | func | `(i32 i32) -> ()` |
| 148 | `WY0J.kgnE` | func | `(i32 i32) -> ()` |
| 149 | `WY0J.bJsQ` | func | `(i32 i32) -> ()` |
| 150 | `WY0J.qTDY` | func | `(i32 i32) -> ()` |
| 151 | `WY0J.auKB` | func | `(i32 i32) -> ()` |
| 152 | `WY0J.mvOu` | func | `(i32 f64) -> ()` |
| 153 | `WY0J.iIwu` | func | `(i32 i32) -> ()` |
| 154 | `WY0J.A8kD` | func | `(i32 i32) -> ()` |
| 155 | `WY0J.Th3s` | func | `(i32 i32) -> ()` |
| 156 | `WY0J.Ra3Z` | func | `(i32 i32) -> ()` |
| 157 | `WY0J.Ak9h` | func | `(i32 i32) -> ()` |
| 158 | `WY0J.lzSE` | func | `(i32 i32) -> ()` |
| 159 | `WY0J.jQr8` | func | `(i32 i32) -> ()` |
| 160 | `WY0J.x9im` | func | `(i32 i32) -> ()` |
| 161 | `WY0J.HLFP` | func | `(i32 i32) -> ()` |
| 162 | `WY0J.aaOB` | func | `(i32 i32 i32) -> ()` |
| 163 | `WY0J.hgN5` | func | `(i32 i32 i32) -> ()` |
| 164 | `WY0J.MZMZ` | func | `(i32 i32) -> (i32)` |
| 165 | `WY0J.XhAl` | func | `(i32 i32) -> (i32)` |
| 166 | `WY0J.r5BX` | func | `(i32 i32) -> ()` |
| 167 | `WY0J.EGU7` | func | `(i32 i32) -> ()` |
| 168 | `WY0J.HUEk` | func | `(i32 f64) -> ()` |
| 169 | `WY0J.rHnq` | func | `(i32 i32) -> ()` |
| 170 | `WY0J.pjrx` | func | `(i32 i32) -> ()` |
| 171 | `WY0J.jYBJ` | func | `(i32 i32) -> ()` |
| 172 | `WY0J.kLMj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `WY0J.oBuJ` | func | `(i32 f64) -> ()` |
| 174 | `WY0J.hCnk` | func | `(i32 f64) -> ()` |
| 175 | `WY0J.LCXo` | func | `(i32 f64) -> ()` |
| 176 | `WY0J.Ahgm` | func | `(i32 f64) -> ()` |
| 177 | `WY0J.tmUw` | func | `(i32 i32) -> ()` |
| 178 | `WY0J.ZAuO` | func | `(i32 i32) -> ()` |
| 179 | `WY0J.aHNL` | func | `(i32 i32) -> ()` |
| 180 | `WY0J.EiD1` | func | `(i32 i32) -> ()` |
| 181 | `WY0J.Po4k` | func | `(i32 i32) -> ()` |
| 182 | `WY0J.LRFm` | func | `(i32 i32 i32) -> ()` |
| 183 | `WY0J.gN6J` | func | `(i32 i32) -> ()` |
| 184 | `WY0J.ai83` | func | `(i32 f32) -> ()` |
| 185 | `WY0J.LrFE` | func | `(i32 i32) -> ()` |
| 186 | `WY0J.uO2J` | func | `(i32 i32) -> ()` |
| 187 | `WY0J.DHUv` | func | `(i32 i32) -> ()` |
| 188 | `WY0J.Lx8i` | func | `(i32 i32) -> ()` |
| 189 | `WY0J.x8uN` | func | `(i32 i32) -> ()` |
| 190 | `WY0J.Rwqk` | func | `(i32 i32) -> ()` |
| 191 | `WY0J.DAQ0` | func | `(i32 i32) -> ()` |
| 192 | `WY0J.cuvA` | func | `(i32 i32) -> ()` |
| 193 | `WY0J.lGGf` | func | `(i32 i32) -> ()` |
| 194 | `WY0J.m9n4` | func | `(i32 i32) -> ()` |
| 195 | `WY0J.wr4B` | func | `(i32 i32) -> ()` |
| 196 | `WY0J.Gq1M` | func | `(i32 i32) -> ()` |
| 197 | `WY0J.zKvQ` | func | `(i32 i32) -> (i32)` |
| 198 | `WY0J.dsMT` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `WY0J.FMrx` | func | `(i32 i32) -> ()` |
| 200 | `WY0J.cmRT` | func | `(i32 i32 i32) -> ()` |
| 201 | `WY0J.X6oe` | func | `(i32 i32) -> (i32)` |
| 202 | `WY0J.KXe6` | func | `(i32) -> (i32)` |
| 203 | `WY0J.TB9G` | func | `(i32 i32) -> ()` |
| 204 | `WY0J.lZVm` | func | `(i32 i32) -> ()` |
| 205 | `WY0J.KgZU` | func | `(i32 i32) -> ()` |
| 206 | `WY0J.uKVy` | func | `(i32 i32) -> ()` |
| 207 | `WY0J.p3Aa` | func | `(i32 i32) -> ()` |
| 208 | `WY0J.pqmw` | func | `(i32 i32) -> ()` |
| 209 | `WY0J.XrZV` | func | `(i32 i32) -> ()` |
| 210 | `WY0J.gxbQ` | func | `(i32 i32) -> ()` |
| 211 | `WY0J.mKPM` | func | `(i32) -> (i32)` |
| 212 | `WY0J.fKRt` | func | `(i32 i32 i32) -> ()` |
| 213 | `WY0J.X5oo` | func | `(i32 i32) -> ()` |
| 214 | `WY0J.xu7L` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `WY0J.DWnJ` | func | `(i32 i32) -> ()` |
| 216 | `WY0J.cBvQ` | func | `(i32) -> ()` |
| 217 | `WY0J.gmzH` | func | `(i32 i32) -> ()` |
| 218 | `WY0J.M9f0` | func | `(i32) -> (i32)` |
| 219 | `WY0J.RCvB` | func | `(i32 i32 i32) -> ()` |
| 220 | `WY0J.TtPZ` | func | `(i32 i32) -> ()` |
| 221 | `WY0J.buy1` | func | `(i32 i32) -> ()` |
| 222 | `WY0J.HxsP` | func | `(i32 i32) -> ()` |
| 223 | `WY0J.N858` | func | `(i32 i32) -> ()` |
| 224 | `WY0J.i7St` | func | `(i32 i32) -> (i32)` |
| 225 | `WY0J.HPUy` | func | `(i32 i32) -> ()` |
| 226 | `WY0J.VzXy` | func | `(i32 i32) -> ()` |
| 227 | `WY0J.Grre` | func | `(i32 i32) -> ()` |
| 228 | `WY0J.u3Jo` | func | `(i32 i32) -> ()` |
| 229 | `WY0J.FVjM` | func | `(i32 i32) -> ()` |
| 230 | `WY0J.ugxM` | func | `(i32 i32) -> ()` |
| 231 | `WY0J.s4Of` | func | `(i32 i32) -> ()` |
| 232 | `WY0J.diUm` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `WY0J.qohC` | func | `(i32) -> (i32)` |
| 234 | `WY0J.L1xO` | func | `(i32) -> ()` |
| 235 | `WY0J.Xwq2` | func | `(i32 f64) -> ()` |
| 236 | `WY0J.QUsR` | func | `(i32 i32) -> ()` |
| 237 | `WY0J.rTIf` | func | `(i32 i32) -> ()` |
| 238 | `WY0J.DnRf` | func | `(i32 i32 i32) -> ()` |
| 239 | `WY0J.qWO0` | func | `(i32 i32) -> (i32)` |
| 240 | `WY0J.DM8i` | func | `(i32 i32) -> ()` |
| 241 | `WY0J.F1Hg` | func | `(i32 i32) -> ()` |
| 242 | `WY0J.jtua` | func | `(i32 i32) -> ()` |
| 243 | `WY0J.UWaK` | func | `(i32 i32 i32) -> ()` |
| 244 | `WY0J.kMwl` | func | `(i32 i32) -> ()` |
| 245 | `WY0J.xRL4` | func | `(i32 i32) -> ()` |
| 246 | `WY0J.a4Rn` | func | `(i32 i32) -> ()` |
| 247 | `WY0J.y80M` | func | `(i32 i32 i32) -> ()` |
| 248 | `WY0J.Jmxz` | func | `(i32 i32) -> ()` |
| 249 | `WY0J.tLPX` | func | `(i32 i32) -> ()` |
| 250 | `WY0J.PIZ6` | func | `(i32 i32 i32) -> ()` |
| 251 | `WY0J.oLD5` | func | `(i32 i32) -> (i32)` |
| 252 | `WY0J.ildZ` | func | `(i32 i32) -> ()` |
| 253 | `WY0J.cMeH` | func | `(i32 i32 i32) -> ()` |
| 254 | `WY0J.Prak` | func | `(i32 i32) -> ()` |
| 255 | `WY0J.ksCH` | func | `(i32 f64) -> ()` |
| 256 | `WY0J.lkgC` | func | `(i32 i32) -> ()` |
| 257 | `WY0J.r0GR` | func | `(i32 f64) -> ()` |
| 258 | `WY0J.H6lh` | func | `(i32 i32 i32) -> ()` |
| 259 | `WY0J.APW4` | func | `(i32 i32) -> ()` |
| 260 | `WY0J.eWAe` | func | `(i32 i32 i32) -> ()` |
| 261 | `WY0J.Nvec` | func | `(i32 i32) -> ()` |
| 262 | `WY0J.p4kf` | func | `(i32 i32) -> ()` |
| 263 | `WY0J.r6Fw` | func | `(i32 i32) -> ()` |
| 264 | `WY0J.mAPC` | func | `(i32 i32 i32) -> ()` |
| 265 | `WY0J.iFsR` | func | `(i32 i32) -> ()` |
| 266 | `WY0J.uFcm` | func | `(i32 i32) -> ()` |
| 267 | `WY0J.kcNh` | func | `(i32 i32) -> ()` |
| 268 | `WY0J.B76w` | func | `(i32 i32) -> ()` |
| 269 | `WY0J.INsi` | func | `(i32 f32) -> ()` |
| 270 | `WY0J.XMy8` | func | `(i32 f32) -> ()` |
| 271 | `WY0J.pxhT` | func | `(i32 i32) -> ()` |
| 272 | `WY0J.K3tU` | func | `(i32 i32) -> ()` |
| 273 | `WY0J.RDac` | func | `(i32 i32) -> ()` |
| 274 | `WY0J.NNPC` | func | `(i32 i32) -> ()` |
| 275 | `WY0J.Ofaj` | func | `(i32 i32) -> ()` |
| 276 | `WY0J.go9z` | func | `(i32 i32) -> ()` |
| 277 | `WY0J.AT8y` | func | `(i32 i32) -> ()` |
| 278 | `WY0J.Unfi` | func | `(i32 i32) -> ()` |
| 279 | `WY0J.vzOG` | func | `(i32 i32) -> ()` |
| 280 | `WY0J.USmR` | func | `(i32 i32) -> ()` |
| 281 | `WY0J.jQTU` | func | `(i32 i32) -> ()` |
| 282 | `WY0J.sgl1` | func | `(i32 i32) -> ()` |
| 283 | `WY0J.pu2j` | func | `(i32 i32) -> ()` |
| 284 | `WY0J.TwAY` | func | `(i32 i32) -> ()` |
| 285 | `WY0J.Esv4` | func | `(i32 i32) -> ()` |
| 286 | `WY0J.OfXf` | func | `(i32 i32) -> ()` |
| 287 | `WY0J.w5rY` | func | `(i32 i32) -> ()` |
| 288 | `WY0J.FG8h` | func | `(i32 i32) -> ()` |
| 289 | `WY0J.h6mN` | func | `(i32 i32 i32) -> ()` |
| 290 | `WY0J.msav` | func | `(i32 i32 i32) -> ()` |
| 291 | `WY0J.QMTv` | func | `(i32 i32) -> ()` |
| 292 | `WY0J.mtAG` | func | `(i32 i32) -> ()` |
| 293 | `WY0J.vm3V` | func | `(i32 i32) -> ()` |
| 294 | `WY0J.MdyM` | func | `(i32 i32) -> ()` |
| 295 | `WY0J.v2l0` | func | `(i32 i32) -> ()` |
| 296 | `WY0J.wFnM` | func | `(i32 i32) -> ()` |
| 297 | `WY0J.C0aA` | func | `(i32 i32) -> ()` |
| 298 | `WY0J.J1Fs` | func | `(i32 i32) -> ()` |
| 299 | `WY0J.Ww33` | func | `(i32 i32) -> ()` |
| 300 | `WY0J.sT9F` | func | `(i32 i32) -> ()` |
| 301 | `WY0J.Y3gk` | func | `(i32 i32) -> ()` |
| 302 | `WY0J.SVhr` | func | `(i32 i32) -> (i32)` |
| 303 | `WY0J.K8zB` | func | `(i32 i32) -> ()` |
| 304 | `WY0J.HrRb` | func | `(i32 i32 i32) -> ()` |
| 305 | `WY0J.oi2y` | func | `(i32 i32) -> ()` |
| 306 | `WY0J.sO6F` | func | `(i32 i32) -> ()` |
| 307 | `WY0J.hbvG` | func | `(i32 i32) -> ()` |
| 308 | `WY0J.iifG` | func | `(i32 i32 i32) -> ()` |
| 309 | `WY0J.X5R0` | func | `(i32 i32) -> (i32)` |
| 310 | `WY0J.KtaW` | func | `(i32 i32 i32) -> ()` |
| 311 | `WY0J.tXJS` | func | `(i32 i32 i32) -> ()` |
| 312 | `WY0J.wR5t` | func | `(i32 i32) -> ()` |
| 313 | `WY0J.AR7B` | func | `(i32 i32) -> ()` |
| 314 | `WY0J.UcCS` | func | `(i32 i32) -> ()` |
| 315 | `WY0J.Dvqc` | func | `(i32 i32) -> ()` |
| 316 | `WY0J.lIfu` | func | `(i32 i32) -> (i32)` |
| 317 | `WY0J.YNIK` | func | `(i32) -> (i32)` |
| 318 | `WY0J.goFL` | func | `(i32) -> (i32)` |
| 319 | `WY0J.VR24` | func | `(i32) -> (i32)` |
| 320 | `WY0J.ruWu` | func | `(i32) -> (i32)` |
| 321 | `WY0J.nCTK` | func | `(i32) -> (i32)` |
| 322 | `WY0J.TXBj` | func | `(i32) -> (i32)` |
| 323 | `WY0J.ay8i` | func | `(i32) -> (i32)` |
| 324 | `WY0J.Pd4n` | func | `(i32) -> (i32)` |
| 325 | `WY0J.w5eI` | func | `(i32) -> (i32)` |
| 326 | `WY0J.UBm2` | func | `(i32) -> (i32)` |
| 327 | `WY0J.wtgI` | func | `(i32) -> (i32)` |
| 328 | `WY0J.ZH8L` | func | `(i32) -> (i32)` |
| 329 | `WY0J.lZvg` | func | `(i32) -> (i32)` |
| 330 | `WY0J.T5fX` | func | `(i32) -> (i32)` |
| 331 | `WY0J.vrjH` | func | `(i32) -> (f64)` |
| 332 | `WY0J.bJNc` | func | `(i32) -> (f64)` |
| 333 | `WY0J.PYQo` | func | `(i32) -> (i32)` |
| 334 | `WY0J.hr5L` | func | `(i32) -> (f64)` |
| 335 | `WY0J.oSrS` | func | `(i32) -> (i32)` |
| 336 | `WY0J.p5yg` | func | `(i32) -> (i32)` |
| 337 | `WY0J.KyNN` | func | `(i32) -> (i32)` |
| 338 | `WY0J.NZr4` | func | `(i32) -> (i32)` |
| 339 | `WY0J.tN4Z` | func | `(i32) -> (i32)` |
| 340 | `WY0J.G0xO` | func | `(i32) -> (i32)` |
| 341 | `WY0J.LqE0` | func | `(i32) -> (i32)` |
| 342 | `WY0J.HS6a` | func | `(i32) -> (i32)` |
| 343 | `WY0J.Yp0B` | func | `(i32) -> (i32)` |
| 344 | `WY0J.rQ9c` | func | `(i32) -> (i32)` |
| 345 | `WY0J.xv3r` | func | `(i32) -> (i32)` |
| 346 | `WY0J.abQ5` | func | `(i32) -> (i32)` |
| 347 | `WY0J.Jjxb` | func | `(i32) -> (i32)` |
| 348 | `WY0J.UeoB` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `WY0J.ynzM` | func | `() -> (i32)` |
| 350 | `WY0J.yP8j` | func | `(i32 i32) -> ()` |
| 351 | `WY0J.tADe` | func | `(i32 i32 i32) -> ()` |
| 352 | `WY0J.WF3c` | func | `(i32 i32 i32) -> ()` |
| 353 | `WY0J.PPqA` | func | `(i32 i32) -> (i32)` |
| 354 | `WY0J.MEcX` | func | `(i32) -> (i32)` |
| 355 | `WY0J.gouf` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `WY0J.LVpn` | func | `(i32) -> ()` |
| 357 | `WY0J.knmo` | func | `(i32) -> (i32)` |
| 358 | `WY0J.Ei4c` | func | `(i32 i32) -> ()` |
| 359 | `WY0J.AV0x` | func | `(i32) -> (i32)` |
| 360 | `WY0J.NUF8` | func | `(i32) -> (i32)` |
| 361 | `WY0J.CLqG` | func | `(i32) -> (i32)` |
| 362 | `WY0J.syaY` | func | `(i32) -> (i32)` |
| 363 | `WY0J.fIqi` | func | `(i32) -> (i32)` |
| 364 | `WY0J.KUvX` | func | `(i32 i32) -> ()` |
| 365 | `WY0J.shoo` | func | `(i32 i32) -> ()` |
| 366 | `WY0J.ZMFx` | func | `(i32 i32) -> ()` |
| 367 | `WY0J.m4z3` | func | `(i32 i32) -> ()` |
| 368 | `WY0J.Zruj` | func | `(i32 i32) -> ()` |
| 369 | `WY0J.AkSt` | func | `(i32 i32) -> ()` |
| 370 | `WY0J.exYD` | func | `(i32 i32) -> ()` |
| 371 | `WY0J.cpJJ` | func | `(i32 i32 i32) -> ()` |
| 372 | `WY0J.sucN` | func | `(i32 i32) -> ()` |
| 373 | `WY0J.CP3R` | func | `(i32 i32) -> (i32)` |
| 374 | `WY0J.wQ1X` | func | `(i32) -> (i32)` |
| 375 | `WY0J.ACTb` | func | `(i32) -> (i32)` |
| 376 | `WY0J.wUTx` | func | `(i32 i32) -> ()` |
| 377 | `WY0J.YKyj` | func | `(i32) -> (i32)` |
| 378 | `WY0J.joyF` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `WY0J.iiUu` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `WY0J.Rd56` | func | `(i32 i32) -> ()` |
| 381 | `WY0J.FNqh` | func | `(i32) -> (i32)` |
| 382 | `WY0J.v0SG` | func | `(i32) -> (i32)` |
| 383 | `WY0J.tBxc` | func | `(i32) -> (i32)` |
| 384 | `WY0J.OHdp` | func | `(i32) -> (i32)` |
| 385 | `WY0J.reu8` | func | `(i32) -> (i32)` |
| 386 | `WY0J.nrxx` | func | `(i32) -> (i32)` |
| 387 | `WY0J.VR3F` | func | `(i32 i32) -> ()` |
| 388 | `WY0J.oiLd` | func | `(i32 i32) -> (i32)` |
| 389 | `WY0J.AEWH` | func | `(i32 i32) -> (i32)` |
| 390 | `WY0J.lvc1` | func | `(i32 i32) -> (i32)` |
| 391 | `WY0J.wu40` | func | `(i32 i32) -> (i32)` |
| 392 | `WY0J.ngST` | func | `(i32 i32) -> (i32)` |
| 393 | `WY0J.DnbB` | func | `(i32 i32) -> (i32)` |
| 394 | `WY0J.AsfO` | func | `(f64) -> (i32)` |
| 395 | `WY0J.jdxA` | func | `(i32 i32) -> (i32)` |
| 396 | `WY0J.zAzk` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `J81B` | func | 2783 | `(i32) -> (i32)` |
| `hFHD` | func | 1996 | `(i32 i32) -> (i32)` |
| `QOpk` | func | 1721 | `(i32 i32) -> (i32)` |
| `hwzn` | func | 3393 | `(i32) -> (i32 i32)` |
| `CFDS` | global | 2 | `` |
| `JNru` | func | 1694 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `w6KX` | func | 1473 | `(i32) -> (i32)` |
| `Q9LV` | func | 2910 | `(i32 i32) -> ()` |
| `t28X` | func | 3350 | `(i32 i32) -> ()` |
| `aeYb` | func | 1066 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZOgb` | func | 879 | `(i32 i32 i32 i32) -> (i32)` |
| `p4B7` | func | 2784 | `(i32) -> (i32)` |
| `jMW2` | func | 3370 | `(i32 i32 i32) -> (i32 i32)` |
| `XCaC` | func | 3369 | `(i32 i32 i32) -> (i32 i32)` |
| `XVVm` | func | 2782 | `(i32) -> (i32)` |
| `dzPC` | func | 1741 | `(i32 f64) -> (f64)` |
| `nzgZ` | func | 1436 | `(i32 i32) -> (i32)` |
| `DKkB` | func | 2787 | `(i32) -> (i32)` |
| `XSyF` | func | 1582 | `(i32 f64 f64) -> (i32)` |
| `SzEY` | func | 3563 | `(i32) -> ()` |
| `JgMX` | func | 2711 | `(i32) -> (i32)` |
| `EzSs` | func | 2311 | `(i32 i32) -> ()` |
| `PJGc` | func | 2801 | `(i32) -> ()` |
| `O6Yc` | func | 1862 | `(i32 i32 i32 i32) -> (i32)` |
| `pcHb` | func | 1405 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `M9u8` | func | 1824 | `(i32 f64 f64 f64) -> (i32)` |
| `cx0n` | func | 2478 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Efm9` | func | 2853 | `(i32 i32) -> ()` |
| `doRi` | func | 3558 | `() -> (f64)` |
| `DR2E` | func | 3378 | `(i32 i32) -> (i32 i32)` |
| `E8dF` | func | 1292 | `(i32 i32) -> (i32)` |
| `Gdwq` | func | 3585 | `(f64) -> (f64)` |
| `Jjwc` | func | 2069 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `XfPQ` | func | 2275 | `(i32 f64) -> (i32)` |
| `Plww` | func | 693 | `(i32 i32 i32) -> (i32)` |
| `ZCk2` | func | 2815 | `(i32) -> (i32)` |
| `tiyB` | func | 757 | `(i32 i32) -> (i32)` |
| `ijKV` | func | 2247 | `(i32 i32) -> ()` |
| `RxO6` | func | 1673 | `(i32 i32 i32 i32) -> ()` |
| `k82N` | func | 3441 | `(i32 i32 i32) -> (i32)` |
| `moxo` | func | 3390 | `(i32) -> (i32 i32)` |
| `dBFZ` | func | 2415 | `(i32 i32) -> (i32)` |
| `dK9Q` | global | 1 | `` |
| `oUME` | func | 1406 | `(i32 i32 i32 i32) -> (i32)` |
| `vmeC` | func | 3501 | `(i32 i32 i32) -> ()` |
| `ejFr` | func | 2537 | `(i32 i32) -> ()` |
| `aXgK` | func | 3394 | `(i32) -> (i32 i32)` |
| `BMbE` | func | 3407 | `() -> (i32 i32)` |
| `v8oI` | func | 3109 | `(i32) -> (i32)` |
| `clUH` | func | 840 | `(i32) -> (i32)` |
| `tINs` | func | 3337 | `(i32 i32) -> (i32)` |
| `Ayge` | func | 2682 | `(i32 i32 i32 i32) -> (i32)` |
| `eVJJ` | func | 1933 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `h9nq` | func | 1518 | `(i32 i32) -> (i32)` |
| `fIQv` | func | 1456 | `(i32 i32 i32) -> ()` |
| `hUlp` | func | 1493 | `(i32 i32) -> (i32)` |
| `L1SS` | func | 2453 | `(i32 i32) -> (i32)` |
| `gifo` | func | 549 | `(i32 f64 i32) -> (i32)` |
| `H1m2` | func | 3370 | `(i32 i32 i32) -> (i32 i32)` |
| `utr5` | func | 2785 | `(i32) -> (i32)` |
| `COz6` | func | 3118 | `(i32) -> (i32)` |
| `LHMO` | func | 2786 | `(i32) -> (i32)` |
| `QEHH` | func | 1891 | `(i32) -> ()` |
| `RCzo` | func | 2875 | `() -> (i32)` |
| `sduW` | func | 2119 | `(i32 i32) -> ()` |
| `dVnw` | func | 3391 | `(i32) -> (i32 i32)` |
| `neaK` | func | 3381 | `(i32 i32) -> (i32 i32)` |
| `oa8s` | func | 3409 | `() -> (i32 i32)` |
| `wFHj` | func | 2800 | `(i32 i32) -> ()` |
| `aKxg` | func | 1531 | `(i32 i32 i32) -> (i32)` |
| `kLkH` | func | 1412 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `jbcL` | func | 1707 | `(i32 i32) -> (i32)` |
| `bCjH` | func | 1358 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nRyC` | func | 723 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lFOs` | func | 3344 | `(i32 i32 i32 i32) -> (i32)` |
| `C8sz` | func | 2789 | `(i32) -> (i32)` |
| `iaGA` | func | 1650 | `() -> (i32)` |
| `IIyS` | func | 2807 | `(i32) -> (i32)` |
| `HzvQ` | func | 3370 | `(i32 i32 i32) -> (i32 i32)` |
| `usR6` | func | 3157 | `(i32) -> ()` |
| `JnTs` | func | 2890 | `(i32) -> ()` |
| `A4je` | func | 2982 | `(i32 i32) -> ()` |
| `sqpH` | func | 849 | `(i32 i32) -> (i32)` |
| `fdJf` | func | 1739 | `(i32 i32) -> (i32)` |
| `UMNd` | func | 3377 | `(i32 i32) -> (i32 i32)` |
| `O7Km` | func | 3513 | `() -> ()` |
| `agNV` | func | 899 | `(i32 i32 i32) -> (i32)` |
| `t2cf` | func | 2732 | `(i32) -> (i32)` |
| `ZF6b` | func | 2788 | `(i32) -> (i32)` |
| `K1na` | func | 1588 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `iP4i` | func | 3392 | `(i32) -> (i32 i32)` |
| `xLbp` | func | 2207 | `(i32 i32 i32 i32) -> ()` |
| `rcwl` | func | 1033 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `PHgm` | func | 1053 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `xBdK` | func | 1516 | `(i32) -> ()` |
| `xN9b` | func | 1700 | `(i32 i32 i32 i32) -> (i32)` |
| `rWim` | func | 2825 | `(i32) -> (i32)` |
| `GDBb` | func | 3432 | `(i32 i32 i32 i32) -> ()` |
| `wMrN` | func | 2666 | `(i32 i32) -> (i32)` |
| `tW0C` | func | 1455 | `(i32 i32 i32) -> (i32)` |
| `vlKU` | func | 2112 | `(i32 i32 f64 f64 f64) -> ()` |
| `cU0O` | func | 2767 | `(i32) -> (i32)` |
| `l1Xj` | func | 2826 | `(i32) -> (i32)` |
| `WaLM` | func | 2816 | `(i32 i32) -> (i32)` |
| `dmca` | func | 816 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xHVz` | func | 2404 | `(i32 f64) -> (i32)` |
| `KJ6D` | func | 2143 | `(i32) -> ()` |
| `AMjA` | func | 1034 | `(i32 i32) -> (i32)` |
| `sFQW` | func | 2780 | `(i32) -> (f64)` |
| `SHVv` | func | 3395 | `(i32) -> (i32 i32)` |
| `UvUP` | func | 802 | `(i32 i32) -> (i32)` |
| `wcB6` | func | 3380 | `(i32 i32) -> (i32 i32)` |
| `mT9H` | func | 2911 | `() -> (i32)` |
| `C6IN` | func | 2603 | `(i32 i32 i32 i32) -> ()` |
| `NEb8` | func | 2136 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `TJke` | func | 2652 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `Rnhu` | func | 2336 | `(i32 i32) -> (i32)` |
| `RgV4` | func | 2568 | `(i32 i32) -> ()` |
| `M21z` | func | 2292 | `(i32 f64 f64 f64) -> (i32)` |
| `BobK` | func | 3182 | `(i32) -> (i32)` |
| `A0So` | func | 1611 | `(i32 i32) -> (i32)` |
| `YfOB` | func | 2817 | `(i32 i32) -> (i32)` |
| `ksiT` | func | 2626 | `(i32 i32) -> (i32)` |
| `EY0F` | func | 1293 | `(i32 i32) -> ()` |
| `uEF7` | func | 1772 | `(i32 i32 i32 i32) -> (i32)` |
| `T5jc` | func | 1752 | `(i32 i32 i32) -> (i32)` |
| `JPeG` | func | 2188 | `(i32) -> (i32)` |
| `ZXIm` | func | 1654 | `(i32) -> (i32)` |
| `CvcD` | func | 884 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `JBBf` | func | 1642 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `gjLO` | func | 2538 | `(i32 f64) -> (i32)` |
| `G2ks` | func | 2824 | `(i32) -> (i32)` |
| `LxR5` | func | 2805 | `(i32) -> (i32)` |
| `IL6Y` | func | 1807 | `(i32 i32) -> (i32)` |
| `GMR8` | func | 2766 | `(i32 i32) -> ()` |
| `gYvN` | func | 2628 | `(i32 i32) -> (i32)` |
| `s3E4` | func | 2087 | `(i32 i32 i32 i32) -> (i32)` |
| `gfeW` | func | 2781 | `(i32) -> (i32)` |
| `Y16b` | func | 3135 | `(i32) -> (i32)` |
| `TzvV` | func | 1581 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `TDu1` | func | 3511 | `(i32) -> ()` |
| `zZzM` | func | 2206 | `(i32) -> (i32)` |
| `DLnI` | func | 1738 | `(i32 i32) -> (i32)` |
| `md81` | func | 2625 | `(i32 i32) -> (i32)` |
| `ZRVy` | func | 2062 | `() -> (i32)` |
| `Zzcw` | func | 2804 | `(i32) -> (i32)` |
| `sTn9` | func | 1982 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XCBS` | func | 2806 | `(i32 i32) -> ()` |
| `Epnc` | func | 3470 | `() -> (i32)` |
| `RCnt` | func | 3382 | `(i32 i32) -> (i32 i32)` |
| `aEjj` | func | 2997 | `(i32 i32) -> ()` |
| `EEqM` | func | 994 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `eTyc` | func | 3379 | `(i32 i32) -> (i32 i32)` |
| `jvBA` | func | 1820 | `(i32 i32) -> ()` |
| `zGS9` | func | 3316 | `() -> ()` |
| `BhoC` | func | 3443 | `(i32 i32 i32) -> ()` |
| `zHxR` | func | 1974 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `IA5T` | func | 2383 | `(i32) -> (i32)` |
| `eyLZ` | func | 2627 | `(i32 i32) -> (i32)` |
| `HeXK` | func | 3600 | `(i32) -> ()` |
| `jQRp` | func | 2052 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YDWY` | func | 3589 | `() -> (i32)` |
| `t9Wk` | func | 2874 | `(i32) -> ()` |
| `mQ6v` | func | 1481 | `(i32) -> (i32)` |
| `OsU8` | func | 2130 | `(i32 i32) -> (i32)` |
| `Vy3M` | func | 3562 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `O0uT` | func | 3146 | `(i32) -> (i32)` |
| `doN1` | func | 3383 | `(i32 i32) -> (i32 i32)` |
| `QdMo` | func | 3370 | `(i32 i32 i32) -> (i32 i32)` |
| `bhTH` | func | 3408 | `() -> (i32 i32)` |
| `cFyl` | func | 3590 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 867 · max 867
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2305464, `i32` = i32.const 2306084

## Functions

- 3,206 bodies · 4,470,700 code bytes · avg 1.4 KB
- instruction scan: 3,206 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 176 |
| <= 64 bytes | 115 |
| <= 128 bytes | 294 |
| <= 256 bytes | 419 |
| <= 512 bytes | 734 |
| <= 1024 bytes | 646 |
| <= 2048 bytes | 452 |
| <= 4096 bytes | 194 |
| <= 8192 bytes | 102 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 195,503 | 88,803 | local.get×26172, i32.const×9881, i32.load×5643, local.set×4871, local.tee×4576 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 152 | 108,586 | 52,402 | local.get×14796, i32.const×6193, i32.add×3117, local.set×2979, i32.load×2902 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 177 | 91,588 | 40,817 | local.get×12392, i32.const×5135, local.set×2249, i32.load×1975, i32.add×1921 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32 i32) -> ()` | 66 | 33,906 | 15,086 | local.get×4340, i32.const×2064, i32.load×944, i32.add×684, local.tee×671 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 41,623 | 19,707 | local.get×5136, i32.const×2290, local.tee×1175, i32.add×1056, local.set×993 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 24,520 | 11,581 | local.get×3372, i32.const×1412, local.set×676, i32.load×513, br_if×510 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,348 | 8,426 | local.get×3131, i32.const×985, i64.store×902, i32.store×668, i64.const×539 |
| 21 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 22 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 51 | `(i32 i32 i32 i32 i32) -> ()` | 78 | 29,915 | 14,021 | local.get×4016, i32.const×2032, i32.add×814, local.set×776, end×612 |
| 57 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,404 | 10,851 | local.get×3289, i32.const×1101, local.set×619, i32.load×543, br_if×489 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 213 | `(i32 i32) -> ()` | 10 | 32,795 | 15,826 | local.get×5599, i32.load×1534, i32.const×1199, end×998, i32.add×898 |
| 236 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 782 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1066 | `(i32 i32) -> (i32)` | 45 | 21,478 | 8,417 | local.get×2618, i32.const×1005, i64.store×545, i32.load×424, local.set×396 |
| 1733 | `(i32 i32) -> (i32)` | 180 | 53,817 | 19,475 | local.get×6486, i32.const×2535, i64.store×1908, i64.const×1063, i64.load×1060 |
| 2162 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2851 | `(i32 i32) -> ()` | 401 | 143,258 | 64,493 | local.get×18498, i32.const×8066, local.set×3848, i32.load×3148, end×2806 |
| 3150 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3170 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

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
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
ue:keydownkeyupmousedownmouseuptouchstarttouchendotherMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyA
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
targetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(transparentaliceblueantiquewhitea
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
R8UnormR8SnormR8UintR8SintR16UintR16SintR16UnormR16SnormR16FloatRg8UnormRg8SnormRg8UintRg8SintR32UintR32SintR32FloatRg16UintRg16SintRg16UnormRg16SnormRg16FloatRgba8UnormRgba8UnormSrgbRgba8SnormRgba8Ui
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 598,838 |
| `i32.const` | 251,711 |
| `local.tee` | 109,330 |
| `local.set` | 105,479 |
| `i32.load` | 102,242 |
| `i32.add` | 95,974 |
| `end` | 87,430 |
| `br_if` | 70,243 |
| `i32.store` | 51,552 |
| `block` | 40,922 |
| `i64.store` | 36,770 |
| `i64.const` | 34,851 |
| `if` | 33,626 |
| `call` | 33,567 |
| `i64.load` | 27,258 |
| `i32.sub` | 26,673 |
| `br` | 25,675 |
| `i32.eqz` | 21,144 |
| `select` | 18,606 |
| `i32.and` | 18,189 |
| `i32.shl` | 17,631 |
| `i32.load8_u` | 17,505 |
| `i32.ne` | 17,375 |
| `i32.eq` | 15,337 |
| `i32.store8` | 14,728 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,206/3,206 (degraded: 0)
