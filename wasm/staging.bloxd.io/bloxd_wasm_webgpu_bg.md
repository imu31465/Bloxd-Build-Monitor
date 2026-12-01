# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `31brog.767ccb17` · analyzed 2026-12-02T03:48:32+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.310960b55dd73d3aa0f4.wasm
> 5,569,701 bytes (5.3 MB) · sha256 `6ed04059fc460db3…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `1e968298eefba643.12782` → `e264e7309f0a4963.12782` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,178 / 396 |
| Exports / imports | 172 / 397 |
| Code bytes (function bodies) | 4,433,064 (4.2 MB) |
| Total local variables | 33,958 |
| Instructions (scanable bodies) | 2,072,614 |
| Data segments / bytes | 3,616 / 1,088,741 |
| Element segments / entries | 1 / 862 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `e264e7309f0a4963.12782` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,599 | 185 |
| 2 | import | 4,770 | 397 |
| 3 | function | 3,237 | 3178 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,731 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,438,885 | 3178 |
| 11 | data | 1,117,998 | 3616 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

397 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Av4c.kfcM` | memory | `[128..14648]` |
| 0 | `Av4c.bibC` | func | `(i32) -> (i32)` |
| 1 | `Av4c.gDh2` | func | `(i32) -> (f64)` |
| 2 | `Av4c.o8QU` | func | `() -> (i32)` |
| 3 | `Av4c.ZgnJ` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `Av4c.K5id` | func | `(i32) -> ()` |
| 5 | `Av4c.vlY5` | func | `(i32 i32) -> (i32)` |
| 6 | `Av4c.nQk8` | func | `(i32) -> (i32)` |
| 7 | `Av4c.PidM` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `Av4c.Llf1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `Av4c.ij7p` | func | `(i32) -> (i32)` |
| 10 | `Av4c.AzfC` | func | `(i32 i32) -> ()` |
| 11 | `Av4c.CI1w` | func | `(i32 i32) -> ()` |
| 12 | `Av4c.aZcc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `Av4c.nHhA` | func | `(i32 i32) -> (i32)` |
| 14 | `Av4c.QeWp` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `Av4c.BZiK` | func | `(i32) -> (i32)` |
| 16 | `Av4c.H8vE` | func | `(i32 i32) -> (i32)` |
| 17 | `Av4c.XyBL` | func | `(i32 i32) -> (i32)` |
| 18 | `Av4c.U12G` | func | `(i32 i32) -> ()` |
| 19 | `Av4c.YnGI` | func | `(i32) -> (i32)` |
| 20 | `Av4c.BC08` | func | `(i32) -> (i32)` |
| 21 | `Av4c.wETr` | func | `(i32) -> (i32)` |
| 22 | `Av4c.fJHm` | func | `(i32 i32) -> (i32)` |
| 23 | `Av4c.igvK` | func | `(i32 i32 i32) -> ()` |
| 24 | `Av4c.pOXX` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `Av4c.if9z` | func | `(i32) -> (i32)` |
| 26 | `Av4c.fI7L` | func | `(i32 i32) -> (i32)` |
| 27 | `Av4c.BOjZ` | func | `(i32 i32) -> ()` |
| 28 | `Av4c.kbDB` | func | `(i32) -> (i32)` |
| 29 | `Av4c.HAQr` | func | `(i32) -> (i32)` |
| 30 | `Av4c.CQ4S` | func | `(i32) -> (i32)` |
| 31 | `Av4c.SYVN` | func | `(i32) -> (i32)` |
| 32 | `Av4c.t7jK` | func | `(i32) -> (i32)` |
| 33 | `Av4c.X0QC` | func | `(i32 i32 i32) -> ()` |
| 34 | `Av4c.LXZH` | func | `(i32 i32) -> (i32)` |
| 35 | `Av4c.wGyw` | func | `(i32) -> (i32)` |
| 36 | `Av4c.Zg4U` | func | `(i32) -> (i32)` |
| 37 | `Av4c.MDuh` | func | `(i32) -> ()` |
| 38 | `Av4c.WOgD` | func | `(i32) -> (i32)` |
| 39 | `Av4c.VQkp` | func | `(i32) -> (i32)` |
| 40 | `Av4c.omLQ` | func | `(i32) -> ()` |
| 41 | `Av4c.oqtc` | func | `(i32 i32) -> (i32)` |
| 42 | `Av4c.gpuJ` | func | `(i32) -> ()` |
| 43 | `Av4c.kore` | func | `(i32 i32) -> ()` |
| 44 | `Av4c.wiyO` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `Av4c.FPP0` | func | `(i32) -> ()` |
| 46 | `Av4c.GExw` | func | `(i32) -> ()` |
| 47 | `Av4c.o8em` | func | `() -> (i32)` |
| 48 | `Av4c.XreE` | func | `(i32 i32) -> (i32)` |
| 49 | `Av4c.uMiq` | func | `(i32 i32) -> (i32)` |
| 50 | `Av4c.FJvH` | func | `(i32) -> (i32)` |
| 51 | `Av4c.nr01` | func | `(i32) -> (i32)` |
| 52 | `Av4c.OWip` | func | `(i32) -> (i32)` |
| 53 | `Av4c.rxT8` | func | `(i32) -> (i32)` |
| 54 | `Av4c.gkNC` | func | `(i32) -> ()` |
| 55 | `Av4c.Mm5D` | func | `(i32 i32) -> (i32)` |
| 56 | `Av4c.PSkg` | func | `(i32) -> (i32)` |
| 57 | `Av4c.eyOr` | func | `(i32 i32) -> ()` |
| 58 | `Av4c.vyNQ` | func | `(i32 i32) -> (i32)` |
| 59 | `Av4c.kRbv` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `Av4c.A95Z` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `Av4c.RpTB` | func | `(i32) -> (i32)` |
| 62 | `Av4c.C5W4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 63 | `Av4c.mHro` | func | `(i32 i32 i32) -> ()` |
| 64 | `Av4c.EoN6` | func | `(i32 i32) -> ()` |
| 65 | `Av4c.LuZh` | func | `(i32) -> (i32)` |
| 66 | `Av4c.xcQg` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 67 | `Av4c.tq4c` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 68 | `Av4c.XUI8` | func | `(i32) -> ()` |
| 69 | `Av4c.zK6b` | func | `(i32 i32 i32) -> ()` |
| 70 | `Av4c.xxDF` | func | `(i32 i32) -> ()` |
| 71 | `Av4c.qL50` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 72 | `Av4c.HzDj` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `Av4c.EaR9` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 74 | `Av4c.WwBT` | func | `(i32 i32 f64) -> ()` |
| 75 | `Av4c.WYx6` | func | `(i32) -> (i32)` |
| 76 | `Av4c.Vglu` | func | `(i32 i32) -> ()` |
| 77 | `Av4c.aSH3` | func | `(i32 i32 i32) -> ()` |
| 78 | `Av4c.Kuoi` | func | `(i32 i32 i32 i32) -> ()` |
| 79 | `Av4c.JNpg` | func | `(i32 i32) -> ()` |
| 80 | `Av4c.T22u` | func | `(i32 i32 i32) -> ()` |
| 81 | `Av4c.zAkd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 82 | `Av4c.cX1H` | func | `(i32) -> ()` |
| 83 | `Av4c.pLID` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 84 | `Av4c.vOm7` | func | `(i32 i32 i32) -> ()` |
| 85 | `Av4c.OvLG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `Av4c.k36k` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `Av4c.d1jl` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 88 | `Av4c.TNIq` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 89 | `Av4c.pT4x` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `Av4c.eDG0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 91 | `Av4c.gB2L` | func | `(i32 i32 i32) -> ()` |
| 92 | `Av4c.RpTx` | func | `(i32) -> ()` |
| 93 | `Av4c.IKm7` | func | `(i32) -> (i32)` |
| 94 | `Av4c.Y0xG` | func | `(i32 i32) -> (i32)` |
| 95 | `Av4c.BAwL` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `Av4c.Sztd` | func | `(i32 i32 i32) -> ()` |
| 97 | `Av4c.oqo1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `Av4c.cJT2` | func | `() -> (f64)` |
| 99 | `Av4c.GplV` | func | `() -> (f64)` |
| 100 | `Av4c.CFcM` | func | `(i32 i32) -> ()` |
| 101 | `Av4c.k46k` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `Av4c.yQCx` | func | `(i32) -> (i32)` |
| 103 | `Av4c.EZoS` | func | `(i32) -> (i32)` |
| 104 | `Av4c.q7Vi` | func | `() -> (i32)` |
| 105 | `Av4c.qdLz` | func | `() -> (i32)` |
| 106 | `Av4c.psY7` | func | `() -> (i32)` |
| 107 | `Av4c.le9I` | func | `() -> (i32)` |
| 108 | `Av4c.I4Oe` | func | `(i32 i32) -> (i32)` |
| 109 | `Av4c.YnHu` | func | `(i32) -> ()` |
| 110 | `Av4c.uzMb` | func | `(i32) -> (i32)` |
| 111 | `Av4c.YGBW` | func | `(i32 i32) -> (i32)` |
| 112 | `Av4c.tyjm` | func | `() -> (f64)` |
| 113 | `Av4c.yesd` | func | `(i32) -> (i32)` |
| 114 | `Av4c.y02N` | func | `(i32 i32) -> ()` |
| 115 | `Av4c.Fxsp` | func | `(i32 i32) -> ()` |
| 116 | `Av4c.jb61` | func | `(i32 i32) -> ()` |
| 117 | `Av4c.kYLx` | func | `(i32 f32) -> ()` |
| 118 | `Av4c.dcT0` | func | `(i32 f32) -> ()` |
| 119 | `Av4c.dqgs` | func | `(i32 i32) -> ()` |
| 120 | `Av4c.lTdR` | func | `(i32 i32) -> ()` |
| 121 | `Av4c.d6LW` | func | `(i32 i32) -> ()` |
| 122 | `Av4c.BL5q` | func | `(i32 i32) -> ()` |
| 123 | `Av4c.aUNN` | func | `(i32 i32 i32) -> ()` |
| 124 | `Av4c.GJnc` | func | `(i32 i32) -> (i32)` |
| 125 | `Av4c.MxTB` | func | `(i32 i32) -> ()` |
| 126 | `Av4c.vUhu` | func | `(i32 i32) -> ()` |
| 127 | `Av4c.yybp` | func | `(i32 i32) -> ()` |
| 128 | `Av4c.FuYl` | func | `(i32 i32) -> ()` |
| 129 | `Av4c.PiEQ` | func | `(i32 f64) -> ()` |
| 130 | `Av4c.FkQI` | func | `(i32 f64) -> ()` |
| 131 | `Av4c.C9hJ` | func | `(i32 i32) -> ()` |
| 132 | `Av4c.vmRX` | func | `(i32 i32 i32) -> ()` |
| 133 | `Av4c.M2Xw` | func | `(i32 i32) -> ()` |
| 134 | `Av4c.lGTc` | func | `(i32 i32) -> (i32)` |
| 135 | `Av4c.H7wI` | func | `(i32 i32 i32) -> ()` |
| 136 | `Av4c.lwoi` | func | `(i32 i32 i32) -> ()` |
| 137 | `Av4c.xdA0` | func | `(i32 i32) -> (i32)` |
| 138 | `Av4c.vhph` | func | `(i32 i32) -> (i32)` |
| 139 | `Av4c.hwx9` | func | `(i32 i32 i32) -> ()` |
| 140 | `Av4c.huTW` | func | `(i32 i32 i32) -> ()` |
| 141 | `Av4c.C6ZG` | func | `(i32 i32) -> (i32)` |
| 142 | `Av4c.jcEz` | func | `(i32) -> (i32)` |
| 143 | `Av4c.OHbM` | func | `(i32) -> (i32)` |
| 144 | `Av4c.z9w7` | func | `(i32 i32) -> ()` |
| 145 | `Av4c.jDaO` | func | `(i32 i32) -> ()` |
| 146 | `Av4c.ciyF` | func | `(i32 i32) -> ()` |
| 147 | `Av4c.aMSp` | func | `(i32 i32) -> ()` |
| 148 | `Av4c.Y7BM` | func | `(i32 i32) -> ()` |
| 149 | `Av4c.vFDg` | func | `(i32 i32) -> ()` |
| 150 | `Av4c.pGel` | func | `(i32 i32) -> ()` |
| 151 | `Av4c.FUA8` | func | `(i32 f64) -> ()` |
| 152 | `Av4c.KoEx` | func | `(i32 i32) -> ()` |
| 153 | `Av4c.DvXL` | func | `(i32 i32) -> ()` |
| 154 | `Av4c.x6pJ` | func | `(i32 i32) -> ()` |
| 155 | `Av4c.h5Lx` | func | `(i32 i32) -> ()` |
| 156 | `Av4c.B5t4` | func | `(i32 i32) -> ()` |
| 157 | `Av4c.yAJX` | func | `(i32 i32) -> ()` |
| 158 | `Av4c.MLMk` | func | `(i32 i32) -> ()` |
| 159 | `Av4c.fGuK` | func | `(i32 i32) -> ()` |
| 160 | `Av4c.Z4sH` | func | `(i32 i32) -> ()` |
| 161 | `Av4c.s23W` | func | `(i32 i32 i32) -> ()` |
| 162 | `Av4c.oKYu` | func | `(i32 i32 i32) -> ()` |
| 163 | `Av4c.wGSL` | func | `(i32 i32) -> (i32)` |
| 164 | `Av4c.vs3U` | func | `(i32 i32) -> (i32)` |
| 165 | `Av4c.jttd` | func | `(i32 i32) -> ()` |
| 166 | `Av4c.EXF4` | func | `(i32 i32) -> ()` |
| 167 | `Av4c.S2sx` | func | `(i32 f64) -> ()` |
| 168 | `Av4c.Sq2m` | func | `(i32 i32) -> ()` |
| 169 | `Av4c.iVii` | func | `(i32 i32) -> ()` |
| 170 | `Av4c.DfIW` | func | `(i32 i32) -> ()` |
| 171 | `Av4c.XW0s` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 172 | `Av4c.aL1l` | func | `(i32 f64) -> ()` |
| 173 | `Av4c.gTVv` | func | `(i32 f64) -> ()` |
| 174 | `Av4c.jHPx` | func | `(i32 f64) -> ()` |
| 175 | `Av4c.XVxw` | func | `(i32 f64) -> ()` |
| 176 | `Av4c.cfqZ` | func | `(i32 i32) -> ()` |
| 177 | `Av4c.DnEs` | func | `(i32 i32) -> ()` |
| 178 | `Av4c.Uewt` | func | `(i32 i32) -> ()` |
| 179 | `Av4c.wUan` | func | `(i32 i32) -> ()` |
| 180 | `Av4c.vleV` | func | `(i32 i32) -> ()` |
| 181 | `Av4c.XxQY` | func | `(i32 i32 i32) -> ()` |
| 182 | `Av4c.HJN3` | func | `(i32 i32) -> ()` |
| 183 | `Av4c.LT3p` | func | `(i32 f32) -> ()` |
| 184 | `Av4c.FsOI` | func | `(i32 i32) -> ()` |
| 185 | `Av4c.cAGv` | func | `(i32 i32) -> ()` |
| 186 | `Av4c.L7CC` | func | `(i32 i32) -> ()` |
| 187 | `Av4c.sjjr` | func | `(i32 i32) -> ()` |
| 188 | `Av4c.AbhQ` | func | `(i32 i32) -> ()` |
| 189 | `Av4c.IQtU` | func | `(i32 i32) -> ()` |
| 190 | `Av4c.pRha` | func | `(i32 i32) -> ()` |
| 191 | `Av4c.OYaM` | func | `(i32 i32) -> ()` |
| 192 | `Av4c.Ayjr` | func | `(i32 i32) -> ()` |
| 193 | `Av4c.grRW` | func | `(i32 i32) -> ()` |
| 194 | `Av4c.APY7` | func | `(i32 i32) -> ()` |
| 195 | `Av4c.YVDN` | func | `(i32 i32) -> ()` |
| 196 | `Av4c.wfpE` | func | `(i32 i32) -> (i32)` |
| 197 | `Av4c.NrRi` | func | `(i32 i32 i32 i32) -> ()` |
| 198 | `Av4c.nemi` | func | `(i32 i32) -> ()` |
| 199 | `Av4c.vbMb` | func | `(i32 i32 i32) -> ()` |
| 200 | `Av4c.UFON` | func | `(i32 i32) -> (i32)` |
| 201 | `Av4c.BLeZ` | func | `(i32) -> (i32)` |
| 202 | `Av4c.svHC` | func | `(i32 i32) -> ()` |
| 203 | `Av4c.hu0f` | func | `(i32 i32) -> ()` |
| 204 | `Av4c.a0Ow` | func | `(i32 i32) -> ()` |
| 205 | `Av4c.Gz9j` | func | `(i32 i32) -> ()` |
| 206 | `Av4c.i4T8` | func | `(i32 i32) -> ()` |
| 207 | `Av4c.EFwa` | func | `(i32 i32) -> ()` |
| 208 | `Av4c.bm8J` | func | `(i32 i32) -> ()` |
| 209 | `Av4c.RawG` | func | `(i32 i32) -> ()` |
| 210 | `Av4c.WVq0` | func | `(i32) -> (i32)` |
| 211 | `Av4c.yAmX` | func | `(i32 i32 i32) -> ()` |
| 212 | `Av4c.ZcLC` | func | `(i32 i32) -> ()` |
| 213 | `Av4c.GZHK` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `Av4c.Y0qg` | func | `(i32 i32) -> ()` |
| 215 | `Av4c.Jzqt` | func | `(i32) -> ()` |
| 216 | `Av4c.x4qH` | func | `(i32 i32) -> ()` |
| 217 | `Av4c.EiVl` | func | `(i32) -> (i32)` |
| 218 | `Av4c.h6nb` | func | `(i32 i32 i32) -> ()` |
| 219 | `Av4c.EF8n` | func | `(i32 i32) -> ()` |
| 220 | `Av4c.KfN7` | func | `(i32 i32) -> ()` |
| 221 | `Av4c.qEAM` | func | `(i32 i32) -> ()` |
| 222 | `Av4c.HKfI` | func | `(i32 i32) -> ()` |
| 223 | `Av4c.SKzj` | func | `(i32 i32) -> (i32)` |
| 224 | `Av4c.i8W2` | func | `(i32 i32) -> ()` |
| 225 | `Av4c.Npm4` | func | `(i32 i32) -> ()` |
| 226 | `Av4c.cawZ` | func | `(i32 i32) -> ()` |
| 227 | `Av4c.Mu58` | func | `(i32 i32) -> ()` |
| 228 | `Av4c.UrB6` | func | `(i32 i32) -> ()` |
| 229 | `Av4c.REQC` | func | `(i32 i32) -> ()` |
| 230 | `Av4c.yRBx` | func | `(i32 i32) -> ()` |
| 231 | `Av4c.PmaR` | func | `(i32 i32 f64 f64) -> (i32)` |
| 232 | `Av4c.Vzqd` | func | `(i32) -> (i32)` |
| 233 | `Av4c.a4tE` | func | `(i32) -> ()` |
| 234 | `Av4c.rlJt` | func | `(i32 f64) -> ()` |
| 235 | `Av4c.IJdC` | func | `(i32 i32) -> ()` |
| 236 | `Av4c.dZ7K` | func | `(i32 i32) -> ()` |
| 237 | `Av4c.dcAb` | func | `(i32 i32 i32) -> ()` |
| 238 | `Av4c.VRFY` | func | `(i32 i32) -> (i32)` |
| 239 | `Av4c.ktrh` | func | `(i32 i32) -> ()` |
| 240 | `Av4c.WAIS` | func | `(i32 i32) -> ()` |
| 241 | `Av4c.Xg8S` | func | `(i32 i32) -> ()` |
| 242 | `Av4c.pErd` | func | `(i32 i32 i32) -> ()` |
| 243 | `Av4c.aM2M` | func | `(i32 i32) -> ()` |
| 244 | `Av4c.UvT6` | func | `(i32 i32) -> ()` |
| 245 | `Av4c.sqmo` | func | `(i32 i32) -> ()` |
| 246 | `Av4c.Rh0T` | func | `(i32 i32 i32) -> ()` |
| 247 | `Av4c.uLrM` | func | `(i32 i32) -> ()` |
| 248 | `Av4c.d4OK` | func | `(i32 i32) -> ()` |
| 249 | `Av4c.bjXv` | func | `(i32 i32 i32) -> ()` |
| 250 | `Av4c.JCTK` | func | `(i32 i32) -> (i32)` |
| 251 | `Av4c.Moqr` | func | `(i32 i32) -> ()` |
| 252 | `Av4c.QxOw` | func | `(i32 i32 i32) -> ()` |
| 253 | `Av4c.xZIp` | func | `(i32 i32) -> ()` |
| 254 | `Av4c.JzYV` | func | `(i32 f64) -> ()` |
| 255 | `Av4c.bLUh` | func | `(i32 i32) -> ()` |
| 256 | `Av4c.NnFL` | func | `(i32 f64) -> ()` |
| 257 | `Av4c.PwFL` | func | `(i32 i32 i32) -> ()` |
| 258 | `Av4c.jBAN` | func | `(i32 i32) -> ()` |
| 259 | `Av4c.ssEH` | func | `(i32 i32 i32) -> ()` |
| 260 | `Av4c.WNoI` | func | `(i32 i32) -> ()` |
| 261 | `Av4c.GI1p` | func | `(i32 i32) -> ()` |
| 262 | `Av4c.G6CU` | func | `(i32 i32) -> ()` |
| 263 | `Av4c.bGXQ` | func | `(i32 i32 i32) -> ()` |
| 264 | `Av4c.zzhb` | func | `(i32 i32) -> ()` |
| 265 | `Av4c.IwZg` | func | `(i32 i32) -> ()` |
| 266 | `Av4c.Axfk` | func | `(i32 i32) -> ()` |
| 267 | `Av4c.NwBB` | func | `(i32 i32) -> ()` |
| 268 | `Av4c.VRsq` | func | `(i32 f32) -> ()` |
| 269 | `Av4c.tXI9` | func | `(i32 f32) -> ()` |
| 270 | `Av4c.RZus` | func | `(i32 i32) -> ()` |
| 271 | `Av4c.v1rM` | func | `(i32 i32) -> ()` |
| 272 | `Av4c.Uvyq` | func | `(i32 i32) -> ()` |
| 273 | `Av4c.nRQU` | func | `(i32 i32) -> ()` |
| 274 | `Av4c.Qzy2` | func | `(i32 i32) -> ()` |
| 275 | `Av4c.ieIR` | func | `(i32 i32) -> ()` |
| 276 | `Av4c.aNhe` | func | `(i32 i32) -> ()` |
| 277 | `Av4c.YRP6` | func | `(i32 i32) -> ()` |
| 278 | `Av4c.TvF8` | func | `(i32 i32) -> ()` |
| 279 | `Av4c.nARm` | func | `(i32 i32) -> ()` |
| 280 | `Av4c.aioi` | func | `(i32 i32) -> ()` |
| 281 | `Av4c.EQCm` | func | `(i32 i32) -> ()` |
| 282 | `Av4c.HYDR` | func | `(i32 i32) -> ()` |
| 283 | `Av4c.vh9K` | func | `(i32 i32) -> ()` |
| 284 | `Av4c.R1qt` | func | `(i32 i32) -> ()` |
| 285 | `Av4c.Hxxn` | func | `(i32 i32) -> ()` |
| 286 | `Av4c.kkE2` | func | `(i32 i32) -> ()` |
| 287 | `Av4c.Caqi` | func | `(i32 i32) -> ()` |
| 288 | `Av4c.uWNp` | func | `(i32 i32 i32) -> ()` |
| 289 | `Av4c.fwdO` | func | `(i32 i32 i32) -> ()` |
| 290 | `Av4c.DQDY` | func | `(i32 i32) -> ()` |
| 291 | `Av4c.JjsD` | func | `(i32 i32) -> ()` |
| 292 | `Av4c.oCIf` | func | `(i32 i32) -> ()` |
| 293 | `Av4c.Cepp` | func | `(i32 i32) -> ()` |
| 294 | `Av4c.LwQ1` | func | `(i32 i32) -> ()` |
| 295 | `Av4c.nF0j` | func | `(i32 i32) -> ()` |
| 296 | `Av4c.UHll` | func | `(i32 i32) -> ()` |
| 297 | `Av4c.oa9m` | func | `(i32 i32) -> ()` |
| 298 | `Av4c.jeRS` | func | `(i32 i32) -> ()` |
| 299 | `Av4c.x9cf` | func | `(i32 i32) -> ()` |
| 300 | `Av4c.mX6N` | func | `(i32 i32) -> ()` |
| 301 | `Av4c.nqH2` | func | `(i32 i32) -> (i32)` |
| 302 | `Av4c.AzOZ` | func | `(i32 i32) -> ()` |
| 303 | `Av4c.HKSl` | func | `(i32 i32 i32) -> ()` |
| 304 | `Av4c.vmzv` | func | `(i32 i32) -> ()` |
| 305 | `Av4c.JbaA` | func | `(i32 i32) -> ()` |
| 306 | `Av4c.ffL6` | func | `(i32 i32) -> ()` |
| 307 | `Av4c.k3m8` | func | `(i32 i32 i32) -> ()` |
| 308 | `Av4c.uR7d` | func | `(i32 i32) -> (i32)` |
| 309 | `Av4c.WCwQ` | func | `(i32 i32 i32) -> ()` |
| 310 | `Av4c.o3mj` | func | `(i32 i32 i32) -> ()` |
| 311 | `Av4c.zGMc` | func | `(i32 i32) -> ()` |
| 312 | `Av4c.wdFl` | func | `(i32 i32) -> ()` |
| 313 | `Av4c.IK3K` | func | `(i32 i32) -> ()` |
| 314 | `Av4c.Y1at` | func | `(i32 i32) -> ()` |
| 315 | `Av4c.KdBM` | func | `(i32 i32) -> (i32)` |
| 316 | `Av4c.ok6q` | func | `(i32) -> (i32)` |
| 317 | `Av4c.RUgG` | func | `(i32) -> (i32)` |
| 318 | `Av4c.Ov4U` | func | `(i32) -> (i32)` |
| 319 | `Av4c.Sy6R` | func | `(i32) -> (i32)` |
| 320 | `Av4c.f5Av` | func | `(i32) -> (i32)` |
| 321 | `Av4c.JJlc` | func | `(i32) -> (i32)` |
| 322 | `Av4c.Z5Hb` | func | `(i32) -> (i32)` |
| 323 | `Av4c.t0tZ` | func | `(i32) -> (i32)` |
| 324 | `Av4c.DdWW` | func | `(i32) -> (i32)` |
| 325 | `Av4c.Z0Fo` | func | `(i32) -> (i32)` |
| 326 | `Av4c.O0v3` | func | `(i32) -> (i32)` |
| 327 | `Av4c.GwUh` | func | `(i32) -> (i32)` |
| 328 | `Av4c.Lyu6` | func | `(i32) -> (i32)` |
| 329 | `Av4c.XEBv` | func | `(i32) -> (i32)` |
| 330 | `Av4c.iJEe` | func | `(i32) -> (f64)` |
| 331 | `Av4c.UyJC` | func | `(i32) -> (f64)` |
| 332 | `Av4c.g0R0` | func | `(i32) -> (i32)` |
| 333 | `Av4c.ZQE4` | func | `(i32) -> (f64)` |
| 334 | `Av4c.XB5a` | func | `(i32) -> (i32)` |
| 335 | `Av4c.V1L4` | func | `(i32) -> (i32)` |
| 336 | `Av4c.xRZa` | func | `(i32) -> (i32)` |
| 337 | `Av4c.F44i` | func | `(i32) -> (i32)` |
| 338 | `Av4c.P5Ln` | func | `(i32) -> (i32)` |
| 339 | `Av4c.Qpvk` | func | `(i32) -> (i32)` |
| 340 | `Av4c.i8Qr` | func | `(i32) -> (i32)` |
| 341 | `Av4c.V0z5` | func | `(i32) -> (i32)` |
| 342 | `Av4c.M5mN` | func | `(i32) -> (i32)` |
| 343 | `Av4c.GuPQ` | func | `(i32) -> (i32)` |
| 344 | `Av4c.aIPm` | func | `(i32) -> (i32)` |
| 345 | `Av4c.aB3I` | func | `(i32) -> (i32)` |
| 346 | `Av4c.iyEn` | func | `(i32) -> (i32)` |
| 347 | `Av4c.m7tS` | func | `(i32 i32 i32) -> (i32)` |
| 348 | `Av4c.nyWL` | func | `() -> (i32)` |
| 349 | `Av4c.poHJ` | func | `(i32 i32) -> ()` |
| 350 | `Av4c.D9PK` | func | `(i32 i32 i32) -> ()` |
| 351 | `Av4c.Vl54` | func | `(i32 i32 i32) -> ()` |
| 352 | `Av4c.bcVi` | func | `(i32 i32) -> (i32)` |
| 353 | `Av4c.tUsv` | func | `(i32) -> (i32)` |
| 354 | `Av4c.Ie60` | func | `(i32 i32 i32) -> (i32)` |
| 355 | `Av4c.JpSe` | func | `(i32) -> ()` |
| 356 | `Av4c.Vz8z` | func | `(i32) -> (i32)` |
| 357 | `Av4c.Bmth` | func | `(i32 i32) -> ()` |
| 358 | `Av4c.D9bj` | func | `(i32) -> (i32)` |
| 359 | `Av4c.mtLd` | func | `(i32) -> (i32)` |
| 360 | `Av4c.mmb7` | func | `(i32) -> (i32)` |
| 361 | `Av4c.OvDs` | func | `(i32) -> (i32)` |
| 362 | `Av4c.IIhS` | func | `(i32) -> (i32)` |
| 363 | `Av4c.to5E` | func | `(i32 i32) -> ()` |
| 364 | `Av4c.gGCQ` | func | `(i32 i32) -> ()` |
| 365 | `Av4c.owFD` | func | `(i32 i32) -> ()` |
| 366 | `Av4c.XsNo` | func | `(i32 i32) -> ()` |
| 367 | `Av4c.TSsx` | func | `(i32 i32) -> ()` |
| 368 | `Av4c.HtPD` | func | `(i32 i32) -> ()` |
| 369 | `Av4c.XjK2` | func | `(i32 i32) -> ()` |
| 370 | `Av4c.xZ43` | func | `(i32 i32 i32) -> ()` |
| 371 | `Av4c.bvwl` | func | `(i32 i32) -> ()` |
| 372 | `Av4c.VI3I` | func | `(i32 i32) -> (i32)` |
| 373 | `Av4c.nRSK` | func | `(i32) -> (i32)` |
| 374 | `Av4c.fnjL` | func | `(i32) -> (i32)` |
| 375 | `Av4c.MTNC` | func | `(i32 i32) -> ()` |
| 376 | `Av4c.bobr` | func | `(i32) -> (i32)` |
| 377 | `Av4c.JbjP` | func | `(i32 f64 f64) -> (i32)` |
| 378 | `Av4c.uLhR` | func | `(i32 i32 i32) -> (i32)` |
| 379 | `Av4c.XEv9` | func | `(i32 i32) -> ()` |
| 380 | `Av4c.THsz` | func | `(i32) -> (i32)` |
| 381 | `Av4c.ommA` | func | `(i32) -> (i32)` |
| 382 | `Av4c.UTIv` | func | `(i32) -> (i32)` |
| 383 | `Av4c.obe8` | func | `(i32) -> (i32)` |
| 384 | `Av4c.bUQV` | func | `(i32) -> (i32)` |
| 385 | `Av4c.Gz21` | func | `(i32) -> (i32)` |
| 386 | `Av4c.tREQ` | func | `(i32 i32) -> ()` |
| 387 | `Av4c.oSii` | func | `(i32 i32) -> (i32)` |
| 388 | `Av4c.fOd5` | func | `(i32 i32) -> (i32)` |
| 389 | `Av4c.XbvS` | func | `(i32 i32) -> (i32)` |
| 390 | `Av4c.OHZe` | func | `(i32 i32) -> (i32)` |
| 391 | `Av4c.t29z` | func | `(i32 i32) -> (i32)` |
| 392 | `Av4c.tCsc` | func | `(i32 i32) -> (i32)` |
| 393 | `Av4c.sZS4` | func | `(f64) -> (i32)` |
| 394 | `Av4c.ikxr` | func | `(i32 i32) -> (i32)` |
| 395 | `Av4c.AeBA` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `qj4d` | func | 2770 | `(i32) -> (i32)` |
| `io9u` | func | 2803 | `(i32) -> (i32)` |
| `AhSI` | func | 2049 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `iWSn` | func | 3290 | `() -> ()` |
| `Bq5J` | func | 2364 | `(i32) -> (i32)` |
| `DCxD` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `WQVY` | func | 1683 | `(i32 i32 i32 i32) -> (i32)` |
| `C434` | func | 2385 | `(i32 f64) -> (i32)` |
| `tSw2` | func | 3323 | `(i32 i32) -> ()` |
| `YosJ` | func | 3482 | `(i32) -> ()` |
| `ZOFA` | func | 2258 | `(i32 f64) -> (i32)` |
| `Ca8w` | func | 3442 | `() -> (i32)` |
| `BmJE` | func | 2764 | `(i32) -> (i32)` |
| `sPOq` | func | 3353 | `(i32 i32) -> (i32 i32)` |
| `EyZn` | func | 3473 | `(i32 i32 i32) -> ()` |
| `OcQY` | func | 873 | `(i32 i32 i32 i32) -> (i32)` |
| `AHxk` | func | 3092 | `(i32) -> (i32)` |
| `edx3` | func | 809 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dLw9` | func | 2712 | `(i32) -> (i32)` |
| `YiRo` | func | 2853 | `() -> (i32)` |
| `hPu7` | func | 3534 | `(i32) -> (i32)` |
| `IjiB` | func | 3404 | `(i32 i32 i32 i32) -> ()` |
| `N2D8` | func | 1030 | `(i32 i32) -> (i32)` |
| `SOSO` | func | 876 | `(i32) -> (i32)` |
| `tIgN` | func | 2868 | `(i32) -> ()` |
| `IdJ2` | func | 1912 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Ev7x` | func | 2190 | `(i32) -> (i32)` |
| `EcvS` | func | 2763 | `(i32) -> (i32)` |
| `QL4Z` | func | 3363 | `(i32) -> (i32 i32)` |
| `aKoL` | func | 1284 | `(i32 i32) -> (i32)` |
| `uzzn` | func | 2124 | `(i32) -> ()` |
| `m4UI` | func | 3380 | `() -> (i32 i32)` |
| `XaG1` | func | 3131 | `(i32) -> ()` |
| `LQlD` | func | 3365 | `(i32) -> (i32 i32)` |
| `uPTt` | func | 840 | `(i32 i32) -> (i32)` |
| `X1fk` | func | 2607 | `(i32 i32) -> (i32)` |
| `ECM0` | func | 2520 | `(i32 f64) -> (i32)` |
| `AEzZ` | func | 2762 | `(i32) -> (i32)` |
| `rySh` | func | 2832 | `(i32 i32) -> ()` |
| `BoVu` | func | 2975 | `(i32 i32) -> ()` |
| `gDNX` | func | 3109 | `(i32) -> (i32)` |
| `JNRK` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `Dm0Z` | func | 2318 | `(i32 i32) -> (i32)` |
| `vxvn` | func | 2784 | `(i32) -> (i32)` |
| `qGD6` | func | 3120 | `(i32) -> (i32)` |
| `J7pZ` | func | 3352 | `(i32 i32) -> (i32 i32)` |
| `X0qM` | func | 3366 | `(i32) -> (i32 i32)` |
| `kqOx` | func | 2519 | `(i32 i32) -> ()` |
| `OQrh` | func | 2461 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CUzw` | func | 2747 | `(i32 i32) -> ()` |
| `g1iy` | func | 3413 | `(i32 i32 i32) -> (i32)` |
| `fyZ9` | func | 3364 | `(i32) -> (i32 i32)` |
| `ukxm` | func | 3349 | `(i32 i32) -> (i32 i32)` |
| `dbTw` | func | 2691 | `(i32) -> (i32)` |
| `ni4p` | func | 2117 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `s0mG` | func | 3560 | `() -> (i32)` |
| `v4SI` | func | 1350 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `x5fZ` | func | 2293 | `(i32 i32) -> ()` |
| `pU34` | func | 2229 | `(i32 i32) -> ()` |
| `yHQz` | global | 1 | `` |
| `ONZZ` | func | 1395 | `(i32 i32 i32 i32) -> (i32)` |
| `zK6t` | func | 1461 | `(i32) -> (i32)` |
| `AlCv` | func | 1788 | `(i32 i32) -> (i32)` |
| `Equw` | func | 1521 | `(i32 i32 i32) -> (i32)` |
| `Y0tb` | func | 736 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GNrN` | func | 1574 | `(i32 f64 f64) -> (i32)` |
| `UsdM` | func | 2960 | `(i32 i32) -> ()` |
| `NnCw` | func | 2779 | `(i32 i32) -> ()` |
| `K7UO` | func | 3156 | `(i32) -> (i32)` |
| `raKn` | func | 2396 | `(i32 i32) -> (i32)` |
| `rtTN` | func | 2662 | `(i32 i32 i32 i32) -> (i32)` |
| `zYuJ` | func | 1690 | `(i32 i32) -> (i32)` |
| `E8gH` | func | 2765 | `(i32) -> (i32)` |
| `IQUJ` | func | 1633 | `() -> (i32)` |
| `EEaK` | func | 3381 | `() -> (i32 i32)` |
| `gowB` | func | 3535 | `(i32) -> ()` |
| `zzCj` | func | 3083 | `(i32) -> (i32)` |
| `vyus` | func | 1481 | `(i32 i32) -> (i32)` |
| `fDGR` | func | 2609 | `(i32 i32) -> (i32)` |
| `NZrM` | func | 2092 | `(i32 i32 f64 f64 f64) -> ()` |
| `npXH` | func | 2766 | `(i32) -> (i32)` |
| `YnYI` | func | 2768 | `(i32) -> (i32)` |
| `iUii` | func | 2610 | `(i32 i32) -> (i32)` |
| `AHDB` | func | 3310 | `(i32 i32) -> (i32)` |
| `nGEW` | func | 1962 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KYbx` | func | 2550 | `(i32 i32) -> ()` |
| `OT4c` | func | 2634 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `u4oE` | func | 1285 | `(i32 i32) -> ()` |
| `sOPJ` | func | 2761 | `(i32) -> (f64)` |
| `upsU` | func | 2769 | `(i32) -> (i32)` |
| `cQ0p` | func | 3355 | `(i32 i32) -> (i32 i32)` |
| `UHpr` | func | 750 | `(i32 i32) -> (i32)` |
| `okt4` | func | 1804 | `(i32 f64 f64 f64) -> (i32)` |
| `a3tA` | func | 3571 | `(i32) -> ()` |
| `DKnt` | func | 2889 | `() -> (i32)` |
| `HgcW` | func | 1871 | `(i32) -> ()` |
| `NoUn` | func | 1736 | `(i32 i32 i32) -> (i32)` |
| `kEz5` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `yok8` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `O730` | func | 2275 | `(i32 f64 f64 f64) -> (i32)` |
| `M3Zc` | func | 1394 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `QK0J` | func | 1657 | `(i32 i32 i32 i32) -> ()` |
| `VPgM` | func | 2767 | `(i32) -> (i32)` |
| `VePo` | func | 2888 | `(i32 i32) -> ()` |
| `Z9eM` | func | 989 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `BhuT` | func | 3362 | `(i32) -> (i32 i32)` |
| `LWgz` | func | 2783 | `(i32) -> (i32)` |
| `S4TX` | func | 3530 | `() -> (f64)` |
| `VPNd` | func | 796 | `(i32 i32) -> (i32)` |
| `m9w2` | func | 2648 | `(i32 i32) -> (i32)` |
| `GqS7` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `Mxf3` | func | 1441 | `(i32 i32 i32) -> (i32)` |
| `Z4Hu` | func | 3484 | `() -> ()` |
| `cMpg` | func | 1496 | `(i32) -> ()` |
| `R2YB` | func | 2191 | `(i32 i32 i32 i32) -> ()` |
| `oEAO` | func | 2111 | `(i32 i32) -> (i32)` |
| `Gwl1` | func | 2436 | `(i32 i32) -> (i32)` |
| `apyh` | func | 2852 | `(i32) -> ()` |
| `rRKd` | func | 2067 | `(i32 i32 i32 i32) -> (i32)` |
| `IKre` | func | 879 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `a3Ex` | func | 1573 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Wqq2` | func | 3379 | `() -> (i32 i32)` |
| `F3vN` | func | 1579 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pbg3` | func | 2099 | `(i32 i32) -> ()` |
| `ljXz` | func | 1051 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `hwq7` | func | 1029 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `vXT2` | func | 2042 | `() -> (i32)` |
| `HxRr` | func | 2748 | `(i32) -> (i32)` |
| `nCC9` | func | 3367 | `(i32) -> (i32 i32)` |
| `x4yA` | func | 1725 | `(i32 f64) -> (f64)` |
| `SSFB` | func | 2170 | `(i32) -> (i32)` |
| `OoR4` | func | 2804 | `(i32) -> (i32)` |
| `k5NU` | func | 3351 | `(i32 i32) -> (i32 i32)` |
| `oil6` | func | 3350 | `(i32 i32) -> (i32 i32)` |
| `XIJh` | func | 1422 | `(i32 i32) -> (i32)` |
| `V8jn` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `hWZg` | func | 2802 | `(i32) -> (i32)` |
| `fXee` | func | 2032 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Owee` | func | 2780 | `(i32) -> ()` |
| `GBd9` | func | 1976 | `(i32 i32) -> (i32)` |
| `uX0Y` | func | 3354 | `(i32 i32) -> (i32 i32)` |
| `eJMV` | func | 2608 | `(i32 i32) -> (i32)` |
| `xlrj` | global | 2 | `` |
| `KDpF` | func | 2794 | `(i32 i32) -> (i32)` |
| `XLME` | func | 1954 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `G3xy` | func | 3556 | `(f64) -> (f64)` |
| `pSYU` | func | 1841 | `(i32 i32 i32 i32) -> (i32)` |
| `f4oU` | func | 3415 | `(i32 i32 i32) -> ()` |
| `ImrL` | func | 1800 | `(i32 i32) -> ()` |
| `ghSQ` | func | 1064 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NlJW` | func | 2793 | `(i32) -> (i32)` |
| `Wx51` | func | 1678 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `s7xC` | func | 1637 | `(i32) -> (i32)` |
| `e5Yf` | func | 1722 | `(i32 i32) -> (i32)` |
| `JJc0` | func | 1625 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `IiH2` | func | 1445 | `(i32 i32 i32) -> ()` |
| `qBTt` | func | 1508 | `(i32 i32) -> (i32)` |
| `mnuR` | func | 1723 | `(i32 i32) -> (i32)` |
| `tURK` | func | 2785 | `(i32 i32) -> ()` |
| `nlAe` | func | 692 | `(i32 i32 i32) -> (i32)` |
| `oXWR` | func | 546 | `(i32 f64 i32) -> (i32)` |
| `QpQV` | func | 2786 | `(i32) -> (i32)` |
| `D39n` | func | 893 | `(i32 i32 i32) -> (i32)` |
| `jxuU` | func | 1400 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `GU2o` | func | 3317 | `(i32 i32 i32 i32) -> (i32)` |
| `uThP` | func | 1601 | `(i32 i32) -> (i32)` |
| `Ej6b` | func | 2585 | `(i32 i32 i32 i32) -> ()` |
| `S0EX` | func | 1469 | `(i32) -> (i32)` |
| `Prkv` | func | 2795 | `(i32 i32) -> (i32)` |
| `oVOl` | func | 3561 | `() -> (i32)` |
| `Nog7` | func | 1705 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 863 · max 863
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2298144, `i32` = i32.const 2298772

## Functions

- 3,178 bodies · 4,433,064 code bytes · avg 1.4 KB
- instruction scan: 3,178 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 113 |
| <= 128 bytes | 289 |
| <= 256 bytes | 415 |
| <= 512 bytes | 735 |
| <= 1024 bytes | 631 |
| <= 2048 bytes | 453 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 105 |
| <= 16384 bytes | 33 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32) -> ()` | 162 | 122,731 | 58,968 | local.get×16784, i32.const×6990, i32.add×3397, local.set×3352, i32.load×3127 |
| 1 | `(i32 i32 i32 i32) -> ()` | 207 | 197,054 | 89,499 | local.get×26367, i32.const×9950, i32.load×5653, local.set×4918, local.tee×4606 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 176 | 88,001 | 39,123 | local.get×11907, i32.const×4935, local.set×2150, i32.load×1868, i32.add×1828 |
| 3 | `(i32 i32) -> ()` | 105 | 36,507 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,744 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32 i32) -> ()` | 66 | 33,386 | 14,825 | local.get×4286, i32.const×2023, i32.load×927, i32.add×674, local.tee×655 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 9 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 23,743 | 11,209 | local.get×3269, i32.const×1368, local.set×656, br_if×494, i32.load×486 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,468 | 8,478 | local.get×3151, i32.const×1021, i64.store×881, i32.store×704, i64.const×516 |
| 21 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 24 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,804 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 48 | `(i32 i32 i32 i32 i32) -> ()` | 80 | 27,920 | 13,103 | local.get×3731, i32.const×1900, i32.add×766, local.set×728, end×584 |
| 54 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,353 | 10,826 | local.get×3280, i32.const×1098, local.set×617, i32.load×541, br_if×489 |
| 73 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 217 | `(i32 i32) -> ()` | 10 | 32,283 | 15,580 | local.get×5508, i32.load×1508, i32.const×1186, end×982, i32.add×885 |
| 239 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 778 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1055 | `(i32 i32) -> (i32)` | 43 | 22,263 | 8,531 | local.get×2719, i32.const×970, i64.store×647, i32.load×411, local.set×391 |
| 1715 | `(i32 i32) -> (i32)` | 179 | 53,758 | 19,435 | local.get×6476, i32.const×2531, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2145 | `(i32 i32) -> ()` | 111 | 39,748 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2826 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 3123 | `(i32 i32 i32 i32) -> ()` | 137 | 31,668 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3143 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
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
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 593,336 |
| `i32.const` | 249,316 |
| `local.tee` | 108,430 |
| `local.set` | 104,239 |
| `i32.load` | 100,902 |
| `i32.add` | 94,768 |
| `end` | 86,523 |
| `br_if` | 69,388 |
| `i32.store` | 50,966 |
| `block` | 40,416 |
| `i64.store` | 36,769 |
| `i64.const` | 34,885 |
| `if` | 33,374 |
| `call` | 33,357 |
| `i64.load` | 27,290 |
| `i32.sub` | 26,298 |
| `br` | 25,358 |
| `i32.eqz` | 20,913 |
| `select` | 18,482 |
| `i32.and` | 17,976 |
| `i32.shl` | 17,576 |
| `i32.load8_u` | 17,336 |
| `i32.ne` | 17,099 |
| `i32.eq` | 15,025 |
| `i32.store8` | 14,600 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,178/3,178 (degraded: 0)
