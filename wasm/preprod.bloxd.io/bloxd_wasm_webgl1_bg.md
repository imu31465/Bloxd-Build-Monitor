# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `kqlyxh.90a31328` · analyzed 2026-12-17T00:52:25+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.6d19f64bdf21f6d693ec.wasm
> 5,300,701 bytes (5.1 MB) · sha256 `a5297695083b7b8b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,283,443 → 5,300,701 bytes (+17,258)
- defined functions 3,116 → 3,128
- code bytes 4,353,022 → 4,369,438
- data bytes 878,666 → 879,464
- name-section module id `523ebc7451d20f80.11279` → `1f1461ecc17c6a4d.11300`
- export identifiers rotated by the obfuscator: 1/176 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,128 / 286 |
| Exports / imports | 176 / 287 |
| Code bytes (function bodies) | 4,369,438 (4.2 MB) |
| Total local variables | 33,325 |
| Instructions (scanable bodies) | 2,047,038 |
| Data segments / bytes | 4,293 / 879,464 |
| Element segments / entries | 1 / 781 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `1f1461ecc17c6a4d.11300` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,614 | 188 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,190 | 3128 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,409 | 176 |
| 9 | element | 1,569 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,375,196 | 3128 |
| 11 | data | 914,169 | 4293 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `KNHP.zFxu` | memory | `[128..14648]` |
| 0 | `KNHP.POjR` | func | `(i32) -> (f64)` |
| 1 | `KNHP.TpvB` | func | `(i32) -> (i32)` |
| 2 | `KNHP.jn9j` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `KNHP.qdtd` | func | `(i32) -> (i32)` |
| 4 | `KNHP.Rmak` | func | `(i32) -> ()` |
| 5 | `KNHP.Yb2W` | func | `(i32 i32) -> ()` |
| 6 | `KNHP.XbOW` | func | `(i32 i32) -> ()` |
| 7 | `KNHP.q9vk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `KNHP.TOp9` | func | `(i32 i32) -> (i32)` |
| 9 | `KNHP.kPZg` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `KNHP.CyjB` | func | `(i32 i32) -> (i32)` |
| 11 | `KNHP.iJRV` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `KNHP.y0oV` | func | `(i32) -> (i32)` |
| 13 | `KNHP.vkPC` | func | `(i32 i32) -> (i32)` |
| 14 | `KNHP.UsIp` | func | `(i32 i32) -> (i32)` |
| 15 | `KNHP.EnIN` | func | `(i32 i32) -> ()` |
| 16 | `KNHP.euoZ` | func | `(i32) -> (i32)` |
| 17 | `KNHP.VyJF` | func | `(i32) -> (i32)` |
| 18 | `KNHP.Z57r` | func | `(i32) -> (i32)` |
| 19 | `KNHP.we7L` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `KNHP.B7IK` | func | `(i32) -> ()` |
| 21 | `KNHP.UCPr` | func | `(i32 i32) -> ()` |
| 22 | `KNHP.QYWV` | func | `(i32 i32) -> ()` |
| 23 | `KNHP.H28h` | func | `(i32 i32) -> (i32)` |
| 24 | `KNHP.ZEhI` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `KNHP.c7ah` | func | `(i32) -> (i32)` |
| 26 | `KNHP.bGqh` | func | `() -> (f64)` |
| 27 | `KNHP.CbpU` | func | `(i32 i32) -> ()` |
| 28 | `KNHP.mzgG` | func | `(i32) -> (i32)` |
| 29 | `KNHP.BJ1E` | func | `(i32) -> (i32)` |
| 30 | `KNHP.uRBh` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `KNHP.IGXJ` | func | `(i32) -> (i32)` |
| 32 | `KNHP.FHq5` | func | `(i32) -> (i32)` |
| 33 | `KNHP.epUO` | func | `(i32) -> (i32)` |
| 34 | `KNHP.KltW` | func | `(i32 i32) -> (i32)` |
| 35 | `KNHP.Fjli` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `KNHP.PNg5` | func | `(i32) -> (i32)` |
| 37 | `KNHP.JGX7` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `KNHP.nnWs` | func | `(i32) -> (i32)` |
| 39 | `KNHP.j6wH` | func | `(i32 i32) -> ()` |
| 40 | `KNHP.Ba7S` | func | `(i32 i32) -> (i32)` |
| 41 | `KNHP.KnUD` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `KNHP.ovSi` | func | `(i32) -> (i32)` |
| 43 | `KNHP.RRue` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `KNHP.P0ee` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `KNHP.WQ4u` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `KNHP.ifxA` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `KNHP.TOm2` | func | `() -> (i32)` |
| 48 | `KNHP.I3qM` | func | `(i32) -> ()` |
| 49 | `KNHP.vAFi` | func | `(i32 i32 i32) -> ()` |
| 50 | `KNHP.YFt9` | func | `(i32 i32) -> ()` |
| 51 | `KNHP.anTl` | func | `(i32 i32) -> ()` |
| 52 | `KNHP.wrwj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `KNHP.VyVQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `KNHP.hPFi` | func | `(i32 f32 f32) -> ()` |
| 55 | `KNHP.g6NY` | func | `(i32 f32 f32) -> ()` |
| 56 | `KNHP.FWoq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `KNHP.DDiW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `KNHP.WPyu` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `KNHP.NIBm` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `KNHP.zAZ2` | func | `(i32 i32 i32) -> ()` |
| 61 | `KNHP.s1p1` | func | `(i32 i32 i32) -> ()` |
| 62 | `KNHP.VVwg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `KNHP.Ec57` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `KNHP.Ldmi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `KNHP.my51` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `KNHP.WvWG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `KNHP.tWr2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `KNHP.Da6a` | func | `(i32) -> (i32)` |
| 69 | `KNHP.zBkr` | func | `(i32) -> ()` |
| 70 | `KNHP.X5Xp` | func | `(i32) -> (i32)` |
| 71 | `KNHP.TEt5` | func | `(i32 i32) -> (i32)` |
| 72 | `KNHP.NWMs` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `KNHP.R6sn` | func | `(i32 i32 i32) -> ()` |
| 74 | `KNHP.CPx1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `KNHP.g1MD` | func | `() -> (f64)` |
| 76 | `KNHP.aLBU` | func | `() -> (f64)` |
| 77 | `KNHP.QcIB` | func | `(i32 i32) -> ()` |
| 78 | `KNHP.Wp3Q` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `KNHP.Ybta` | func | `(i32 i32 i32) -> ()` |
| 80 | `KNHP.aTZw` | func | `(i32 i32 i32) -> ()` |
| 81 | `KNHP.grwY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `KNHP.vsed` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `KNHP.ev6w` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `KNHP.Xr7W` | func | `(i32 i32) -> ()` |
| 85 | `KNHP.O6ic` | func | `(i32 i32) -> ()` |
| 86 | `KNHP.nMic` | func | `(i32 i32 i32) -> ()` |
| 87 | `KNHP.AWH1` | func | `(i32 i32 i32) -> ()` |
| 88 | `KNHP.o3vx` | func | `(i32) -> (i32)` |
| 89 | `KNHP.jmPo` | func | `(i32 i32) -> ()` |
| 90 | `KNHP.OTCS` | func | `(i32 i32) -> ()` |
| 91 | `KNHP.c9fz` | func | `(i32 i32 i32) -> ()` |
| 92 | `KNHP.ubus` | func | `(i32 i32 i32) -> ()` |
| 93 | `KNHP.LWOJ` | func | `(i32) -> (i32)` |
| 94 | `KNHP.NypR` | func | `(i32) -> (i32)` |
| 95 | `KNHP.h5QB` | func | `(i32 i32) -> (i32)` |
| 96 | `KNHP.bLer` | func | `(i32 i32) -> (i32)` |
| 97 | `KNHP.VDWl` | func | `(i32 i32) -> ()` |
| 98 | `KNHP.ap1J` | func | `(i32 i32) -> ()` |
| 99 | `KNHP.L85j` | func | `(i32 i32 i32) -> ()` |
| 100 | `KNHP.LOjo` | func | `(i32 i32 i32) -> ()` |
| 101 | `KNHP.NwE0` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `KNHP.D33Z` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `KNHP.p21q` | func | `(i32 i32 f32) -> ()` |
| 104 | `KNHP.HCOU` | func | `(i32 i32 f32) -> ()` |
| 105 | `KNHP.RsRb` | func | `(i32 i32 i32) -> ()` |
| 106 | `KNHP.USGw` | func | `(i32 i32 i32) -> ()` |
| 107 | `KNHP.Dgu2` | func | `(i32 i32 i32) -> ()` |
| 108 | `KNHP.VtxY` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `KNHP.Gh47` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `KNHP.MXp0` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `KNHP.YSCv` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `KNHP.MbPr` | func | `(i32 i32) -> ()` |
| 113 | `KNHP.ehtu` | func | `(i32 i32) -> ()` |
| 114 | `KNHP.T3BL` | func | `(i32 i32) -> ()` |
| 115 | `KNHP.eMIW` | func | `(i32 i32) -> ()` |
| 116 | `KNHP.sJF1` | func | `(i32) -> (i32)` |
| 117 | `KNHP.SWn9` | func | `(i32) -> (i32)` |
| 118 | `KNHP.RG8x` | func | `(i32) -> (i32)` |
| 119 | `KNHP.ehp8` | func | `(i32) -> (i32)` |
| 120 | `KNHP.cIr6` | func | `(i32 i32) -> ()` |
| 121 | `KNHP.qwr0` | func | `(i32 i32) -> ()` |
| 122 | `KNHP.Ht6H` | func | `(i32 i32) -> ()` |
| 123 | `KNHP.x4w1` | func | `(i32 i32) -> ()` |
| 124 | `KNHP.tydR` | func | `(i32 i32) -> (i32)` |
| 125 | `KNHP.TvaM` | func | `(i32 i32) -> (i32)` |
| 126 | `KNHP.rcuG` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `KNHP.JktZ` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `KNHP.dziY` | func | `(i32) -> (i32)` |
| 129 | `KNHP.Srkb` | func | `(i32) -> (i32)` |
| 130 | `KNHP.b0ZK` | func | `(i32 i32) -> ()` |
| 131 | `KNHP.pitr` | func | `(i32 i32) -> ()` |
| 132 | `KNHP.Xk47` | func | `(i32) -> (i32)` |
| 133 | `KNHP.ULH7` | func | `(i32) -> (i32)` |
| 134 | `KNHP.rP96` | func | `(i32) -> (i32)` |
| 135 | `KNHP.MbEQ` | func | `(i32 i32) -> ()` |
| 136 | `KNHP.AiJn` | func | `(i32 i32) -> ()` |
| 137 | `KNHP.U8Qg` | func | `(i32 i32 i32) -> ()` |
| 138 | `KNHP.kWLA` | func | `(i32 i32 i32) -> ()` |
| 139 | `KNHP.S3bc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `KNHP.kVkr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `KNHP.yI7v` | func | `(i32 i32) -> ()` |
| 142 | `KNHP.PyJy` | func | `(i32 i32 i32) -> ()` |
| 143 | `KNHP.LGy7` | func | `(i32 i32 i32) -> ()` |
| 144 | `KNHP.iLBe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `KNHP.VGmP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `KNHP.oORY` | func | `(i32 i32 i32) -> ()` |
| 147 | `KNHP.Mqef` | func | `(i32 i32 i32) -> ()` |
| 148 | `KNHP.ue4h` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `KNHP.EZRw` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `KNHP.EAuy` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `KNHP.GXa7` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `KNHP.VIIY` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `KNHP.NN5n` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `KNHP.rDrw` | func | `(i32) -> (i32)` |
| 155 | `KNHP.oCe1` | func | `(i32) -> (i32)` |
| 156 | `KNHP.MlDv` | func | `(i32) -> (i32)` |
| 157 | `KNHP.wpO6` | func | `(i32) -> (i32)` |
| 158 | `KNHP.ARQG` | func | `() -> (i32)` |
| 159 | `KNHP.Jo6d` | func | `() -> (i32)` |
| 160 | `KNHP.x3YK` | func | `() -> (i32)` |
| 161 | `KNHP.k6FI` | func | `() -> (i32)` |
| 162 | `KNHP.e8UV` | func | `(i32 i32) -> (i32)` |
| 163 | `KNHP.EsQM` | func | `(i32) -> ()` |
| 164 | `KNHP.EprH` | func | `(i32 i32) -> (i32)` |
| 165 | `KNHP.xlB0` | func | `(i32) -> (i32)` |
| 166 | `KNHP.aWOp` | func | `(i32) -> (i32)` |
| 167 | `KNHP.Wjq7` | func | `(i32 i32) -> ()` |
| 168 | `KNHP.I8ru` | func | `(i32) -> (i32)` |
| 169 | `KNHP.J5mG` | func | `(i32 i32) -> ()` |
| 170 | `KNHP.z5YG` | func | `(i32) -> (i32)` |
| 171 | `KNHP.prFt` | func | `(i32) -> (i32)` |
| 172 | `KNHP.AzXp` | func | `(i32) -> ()` |
| 173 | `KNHP.xRz1` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `KNHP.nofo` | func | `(i32) -> (i32)` |
| 175 | `KNHP.XfqV` | func | `(i32) -> (i32)` |
| 176 | `KNHP.kxFM` | func | `(i32 i32) -> (i32)` |
| 177 | `KNHP.WiEv` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `KNHP.jtAC` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `KNHP.hmmb` | func | `(i32) -> (i32)` |
| 180 | `KNHP.TkFl` | func | `(i32) -> (i32)` |
| 181 | `KNHP.jxhC` | func | `(i32) -> (i32)` |
| 182 | `KNHP.dUAc` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `KNHP.JXg0` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `KNHP.Dxvt` | func | `(i32 i32) -> ()` |
| 185 | `KNHP.ncxq` | func | `(i32 i32 i32) -> ()` |
| 186 | `KNHP.j3aB` | func | `(i32 i32) -> ()` |
| 187 | `KNHP.ERqf` | func | `(i32 i32 i32) -> ()` |
| 188 | `KNHP.ZVg9` | func | `(i32) -> ()` |
| 189 | `KNHP.B87s` | func | `(i32 i32) -> ()` |
| 190 | `KNHP.BTXF` | func | `(i32 i32) -> ()` |
| 191 | `KNHP.fVyX` | func | `(i32 i32) -> ()` |
| 192 | `KNHP.HL7v` | func | `(i32 i32) -> ()` |
| 193 | `KNHP.ZUfu` | func | `(i32) -> (i32)` |
| 194 | `KNHP.Mm8d` | func | `(i32 i32) -> (i32)` |
| 195 | `KNHP.SWUC` | func | `(i32) -> ()` |
| 196 | `KNHP.TkaJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `KNHP.VmRu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `KNHP.j3oU` | func | `(i32 i32) -> ()` |
| 199 | `KNHP.pqXZ` | func | `(i32 i32) -> ()` |
| 200 | `KNHP.qIE9` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `KNHP.TzE7` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `KNHP.cE5w` | func | `(i32 f32) -> ()` |
| 203 | `KNHP.IVxn` | func | `(i32 f32) -> ()` |
| 204 | `KNHP.fjhF` | func | `(i32 i32) -> ()` |
| 205 | `KNHP.yZFs` | func | `(i32 i32) -> ()` |
| 206 | `KNHP.q8Ks` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `KNHP.wy3y` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `KNHP.b2dZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `KNHP.hjSk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `KNHP.DL3S` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `KNHP.Fa10` | func | `(i32) -> (i32)` |
| 212 | `KNHP.ZIEE` | func | `(i32) -> (i32)` |
| 213 | `KNHP.GfgA` | func | `(i32 i32 i32) -> ()` |
| 214 | `KNHP.GxwL` | func | `(i32 i32 i32) -> ()` |
| 215 | `KNHP.ChQv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `KNHP.dvJk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `KNHP.rUGl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `KNHP.BdK7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `KNHP.Kdr4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `KNHP.swUz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `KNHP.QTZm` | func | `(i32 i32) -> ()` |
| 222 | `KNHP.Vlip` | func | `(i32 i32) -> ()` |
| 223 | `KNHP.OM4j` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `KNHP.L2NK` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `KNHP.Fbdv` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `KNHP.qg4u` | func | `(i32 i32) -> ()` |
| 227 | `KNHP.BbHz` | func | `(i32 i32) -> ()` |
| 228 | `KNHP.QLhq` | func | `(i32 i32 i32) -> (i32)` |
| 229 | `KNHP.UIkC` | func | `(i32) -> (i32)` |
| 230 | `KNHP.iMlU` | func | `(i32) -> (i32)` |
| 231 | `KNHP.xGhd` | func | `(i32 i32) -> ()` |
| 232 | `KNHP.jpOO` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `KNHP.bCfy` | func | `(i32 i32) -> ()` |
| 234 | `KNHP.qNRU` | func | `(i32 i32) -> ()` |
| 235 | `KNHP.dep0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `KNHP.iUON` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 237 | `KNHP.JmP7` | func | `(i32 i32 i32) -> ()` |
| 238 | `KNHP.kbME` | func | `(i32 i32 i32) -> ()` |
| 239 | `KNHP.ENOK` | func | `(i32 i32) -> ()` |
| 240 | `KNHP.uupd` | func | `(i32 i32) -> ()` |
| 241 | `KNHP.iuLs` | func | `(i32 i32) -> ()` |
| 242 | `KNHP.jIVA` | func | `(i32 i32) -> ()` |
| 243 | `KNHP.kBgn` | func | `(i32 i32) -> ()` |
| 244 | `KNHP.Bt0c` | func | `(i32 i32) -> ()` |
| 245 | `KNHP.yIHu` | func | `(i32 f32 f32) -> ()` |
| 246 | `KNHP.rW3b` | func | `(i32 f32 f32) -> ()` |
| 247 | `KNHP.QHyS` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `KNHP.r7Yl` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `KNHP.gWh2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `KNHP.VyE5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `KNHP.SQvX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `KNHP.FiiI` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `KNHP.Pbr2` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `KNHP.q5yy` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `KNHP.vihp` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `KNHP.p3jv` | func | `(i32 i32) -> ()` |
| 257 | `KNHP.fMQv` | func | `(i32 i32) -> ()` |
| 258 | `KNHP.VEfL` | func | `(i32 i32) -> ()` |
| 259 | `KNHP.cqYD` | func | `(i32 i32) -> ()` |
| 260 | `KNHP.VctI` | func | `(i32 i32) -> ()` |
| 261 | `KNHP.sBcM` | func | `(i32 i32) -> ()` |
| 262 | `KNHP.V9nv` | func | `(i32 i32) -> ()` |
| 263 | `KNHP.cHNG` | func | `(i32 i32) -> ()` |
| 264 | `KNHP.M2Fz` | func | `(i32) -> (i32)` |
| 265 | `KNHP.runA` | func | `(i32) -> (i32)` |
| 266 | `KNHP.sGsf` | func | `(i32) -> (i32)` |
| 267 | `KNHP.Ne3R` | func | `(i32) -> (i32)` |
| 268 | `KNHP.X4Ld` | func | `(i32) -> ()` |
| 269 | `KNHP.bqjG` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `KNHP.pq16` | func | `(i32) -> ()` |
| 271 | `KNHP.VO2E` | func | `(i32) -> (i32)` |
| 272 | `KNHP.i2Ue` | func | `(i32) -> (i32)` |
| 273 | `KNHP.oq8E` | func | `(i32 i32) -> ()` |
| 274 | `KNHP.QE7H` | func | `(i32) -> ()` |
| 275 | `KNHP.kFgk` | func | `(i32 i32) -> ()` |
| 276 | `KNHP.eanY` | func | `(i32) -> (i32)` |
| 277 | `KNHP.I8qY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `KNHP.oMj5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `KNHP.FgVA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `KNHP.DZNR` | func | `(i32 i32) -> (i32)` |
| 281 | `KNHP.h1rp` | func | `(i32 i32) -> (i32)` |
| 282 | `KNHP.TCNx` | func | `(i32 i32) -> (i32)` |
| 283 | `KNHP.cWio` | func | `(f64) -> (i32)` |
| 284 | `KNHP.OmFl` | func | `(i32 i32) -> (i32)` |
| 285 | `KNHP.K2Tx` | func | `(i32 i32) -> (i32)` |

## Exports

176 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `tyLk` | func | 2261 | `(i32) -> (i32)` |
| `P7AG` | func | 2650 | `(i32) -> (i32)` |
| `XJng` | func | 1856 | `(i32 i32) -> (i32)` |
| `vrcV` | func | 2071 | `(i32) -> (i32)` |
| `kSPa` | func | 1669 | `(i32 i32) -> (i32)` |
| `CXaN` | func | 2656 | `(i32 i32) -> ()` |
| `VqjI` | func | 3219 | `(i32) -> (i32 i32)` |
| `abrX` | func | 2449 | `(i32 i32) -> ()` |
| `UYzp` | func | 3391 | `() -> (i32)` |
| `sBw5` | func | 3210 | `(i32 i32) -> (i32 i32)` |
| `jOls` | func | 3200 | `(i32 i32 i32) -> (i32 i32)` |
| `wUM6` | func | 1727 | `(i32 i32 i32 i32) -> (i32)` |
| `T6hM` | func | 1352 | `(i32) -> (i32)` |
| `Onl9` | func | 1571 | `(i32 i32) -> (i32)` |
| `BvRi` | func | 3229 | `() -> (i32 i32)` |
| `xUL4` | func | 2684 | `(i32 i32) -> ()` |
| `OhDO` | func | 1511 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `J4q0` | func | 3316 | `(i32 i32 i32) -> ()` |
| `IgMi` | func | 3288 | `() -> (i32)` |
| `ChNl` | func | 2643 | `(i32) -> (i32)` |
| `QlUm` | func | 1558 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GEg4` | func | 3218 | `(i32) -> (i32 i32)` |
| `SkKS` | func | 1910 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `CYdU` | func | 1308 | `(i32 i32 i32) -> ()` |
| `Airu` | func | 1587 | `(i32 i32) -> (i32)` |
| `rOXg` | func | 2646 | `(i32) -> (i32)` |
| `QEwa` | func | 1460 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `G9zq` | global | 2 | `` |
| `vMfV` | func | 3230 | `() -> (i32 i32)` |
| `CGzb` | func | 3379 | `(i32) -> ()` |
| `IJjU` | func | 1600 | `(i32 i32) -> (i32)` |
| `LrYN` | func | 3378 | `(i32) -> (i32)` |
| `pXUq` | func | 3253 | `(i32 i32 i32 i32) -> ()` |
| `c5LT` | func | 2480 | `(i32 i32 i32 i32) -> ()` |
| `ejFv` | func | 1601 | `(i32 i32) -> (i32)` |
| `JlFt` | func | 3261 | `(i32 i32 i32) -> ()` |
| `xNBn` | func | 2645 | `(i32) -> (i32)` |
| `fB8P` | func | 1515 | `() -> (i32)` |
| `tlfP` | func | 3373 | `() -> (f64)` |
| `xsW2` | func | 2053 | `(i32) -> (i32)` |
| `cfGJ` | func | 3231 | `() -> (i32 i32)` |
| `jwq7` | func | 1970 | `(i32 i32 f64 f64 f64) -> ()` |
| `DGR1` | func | 2577 | `(i32) -> (i32)` |
| `vFpf` | func | 1990 | `(i32 i32) -> (i32)` |
| `LRsx` | func | 2681 | `(i32) -> (i32)` |
| `XVow` | func | 3205 | `(i32 i32) -> (i32 i32)` |
| `DBjg` | func | 1614 | `(i32 i32 i32) -> (i32)` |
| `D0c8` | func | 2141 | `(i32 f64) -> (i32)` |
| `pS0O` | func | 2354 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `o3Gw` | func | 2648 | `(i32) -> (i32)` |
| `MTz6` | func | 789 | `(i32 i32 i32) -> (i32)` |
| `jD6p` | func | 3217 | `(i32) -> (i32 i32)` |
| `zIix` | func | 766 | `(i32 i32 i32 i32) -> (i32)` |
| `NkZV` | func | 3216 | `(i32) -> (i32 i32)` |
| `bfYp` | func | 2505 | `(i32 i32) -> (i32)` |
| `WlMq` | func | 2498 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `P9oA` | func | 3262 | `(i32 i32) -> ()` |
| `Rjwi` | func | 927 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Pf5S` | func | 1541 | `(i32 i32 i32 i32) -> ()` |
| `J9Wa` | func | 2647 | `(i32) -> (i32)` |
| `L2Wg` | func | 1728 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Eb2o` | func | 2657 | `(i32) -> ()` |
| `TyLW` | func | 3208 | `(i32 i32) -> (i32 i32)` |
| `kD9H` | func | 728 | `(i32) -> (i32)` |
| `uMgO` | func | 691 | `(i32 i32) -> (i32)` |
| `bLHz` | func | 2179 | `(i32 i32) -> ()` |
| `Wtpo` | func | 2180 | `(i32 i32) -> (i32)` |
| `bAfL` | func | 2287 | `(i32 f64) -> (i32)` |
| `yvfT` | func | 2747 | `(i32) -> ()` |
| `vhK9` | func | 1757 | `(i32) -> ()` |
| `RzZl` | func | 3332 | `(i32) -> ()` |
| `n2Uv` | global | 1 | `` |
| `UvIS` | func | 2672 | `(i32 i32) -> (i32)` |
| `TB0u` | func | 3404 | `() -> (i32)` |
| `AXuT` | func | 1363 | `(i32) -> ()` |
| `CI0f` | func | 1977 | `(i32 i32) -> ()` |
| `PS4n` | func | 2417 | `(i32 f64) -> (i32)` |
| `YrIw` | func | 2958 | `(i32) -> (i32)` |
| `I5ri` | func | 1681 | `(i32 i32) -> ()` |
| `vCSJ` | func | 1927 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `V3z0` | func | 3215 | `(i32) -> (i32 i32)` |
| `dtBf` | func | 3199 | `(i32 i32 i32) -> (i32 i32)` |
| `DL7t` | func | 2548 | `(i32 i32 i32 i32) -> (i32)` |
| `ZkOC` | func | 2682 | `(i32) -> (i32)` |
| `RwIs` | func | 1368 | `(i32 i32) -> (i32)` |
| `MkdG` | func | 1921 | `() -> (i32)` |
| `mC0P` | func | 3389 | `() -> (i32)` |
| `o6cq` | func | 2658 | `(i32 i32 i32) -> (i32)` |
| `cs4T` | func | 1519 | `(i32) -> (i32)` |
| `tHMQ` | func | 2113 | `(i32 i32) -> ()` |
| `ntTD` | func | 2661 | `(i32 i32) -> ()` |
| `Ggsa` | func | 2978 | `(i32) -> (i32)` |
| `AdQD` | func | 2534 | `(i32 i32) -> (i32)` |
| `OEdJ` | func | 3334 | `(i32) -> ()` |
| `xjdu` | func | 2445 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `G0qz` | func | 1162 | `(i32 i32) -> (i32)` |
| `HbGp` | func | 2727 | `(i32) -> ()` |
| `p4Kv` | func | 438 | `(i32 f64 i32) -> (i32)` |
| `Mx5w` | func | 2627 | `(i32) -> (i32)` |
| `jGLc` | func | 3207 | `(i32 i32) -> (i32 i32)` |
| `rqr7` | func | 968 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DsrA` | func | 2642 | `(i32) -> (i32)` |
| `hp9l` | func | 1685 | `(i32 f64 f64 f64) -> (i32)` |
| `oQE3` | func | 3403 | `() -> (i32)` |
| `cLJx` | func | 2713 | `(i32 i32) -> ()` |
| `bqda` | func | 2766 | `(i32 i32) -> ()` |
| `X1WP` | func | 647 | `(i32 i32) -> (i32)` |
| `FGMs` | func | 703 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lrkx` | func | 2964 | `(i32) -> (i32)` |
| `edTF` | func | 3209 | `(i32 i32) -> (i32 i32)` |
| `MuOw` | func | 1344 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `mwaK` | func | 2767 | `() -> (i32)` |
| `UsgV` | func | 1656 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bmns` | func | 2838 | `(i32 i32) -> ()` |
| `LtKr` | func | 1394 | `(i32 i32) -> (i32)` |
| `V1CP` | func | 2416 | `(i32 i32) -> ()` |
| `jN9W` | func | 2555 | `(i32) -> (f64)` |
| `m2XJ` | func | 3323 | `(i32) -> ()` |
| `uShn` | func | 2641 | `(i32) -> (f64)` |
| `r7XU` | func | 2852 | `(i32 i32 i32) -> (i32)` |
| `IsmD` | func | 2299 | `(i32 i32) -> (i32)` |
| `OGz5` | func | 3211 | `(i32 i32) -> (i32 i32)` |
| `B49i` | func | 1476 | `(i32 i32) -> (i32)` |
| `aA5T` | func | 1604 | `(i32 f64) -> (f64)` |
| `b22S` | func | 1273 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `yQem` | func | 2330 | `(i32 i32) -> (i32)` |
| `zJ1A` | func | 2688 | `() -> (i32)` |
| `KY7U` | func | 2072 | `(i32 i32 i32 i32) -> ()` |
| `l7Rh` | func | 2683 | `(i32) -> (i32)` |
| `s8Jv` | func | 3169 | `(i32 i32) -> (i32)` |
| `QBUl` | func | 1327 | `(i32 i32 i32) -> (i32)` |
| `qNtT` | func | 1637 | `(i32 i32 i32 i32) -> (i32)` |
| `FU5V` | func | 885 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `JNMQ` | func | 902 | `(i32 i32) -> (i32)` |
| `WvtA` | func | 2504 | `(i32 i32) -> (i32)` |
| `TXCO` | func | 2595 | `(i32) -> (i32)` |
| `JEga` | func | 727 | `(f64) -> (f64)` |
| `cBNW` | func | 590 | `(i32 i32 i32) -> (i32)` |
| `aLcQ` | func | 2999 | `(i32) -> ()` |
| `SHOK` | func | 3206 | `(i32 i32) -> (i32 i32)` |
| `Z218` | func | 2649 | `(i32) -> (i32)` |
| `gGZy` | func | 2988 | `(i32) -> (i32)` |
| `KkHn` | func | 2673 | `(i32 i32) -> (i32)` |
| `CHS4` | func | 2003 | `(i32) -> ()` |
| `xzeD` | func | 2662 | `(i32) -> (i32)` |
| `YUaw` | func | 1454 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `X6HZ` | func | 2503 | `(i32 i32) -> (i32)` |
| `DQtc` | func | 2659 | `(i32) -> (i32)` |
| `fTK4` | func | 3181 | `(i32 i32) -> ()` |
| `VRiB` | func | 1564 | `(i32 i32 i32 i32) -> (i32)` |
| `ykUr` | func | 3023 | `(i32) -> (i32)` |
| `Dyfe` | func | 3218 | `(i32) -> (i32 i32)` |
| `kThb` | func | 1797 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `QA8x` | func | 1945 | `(i32 i32 i32 i32) -> (i32)` |
| `xRl5` | func | 1163 | `(i32 i32) -> ()` |
| `eTix` | func | 1997 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `kbPl` | func | 738 | `(i32 i32) -> (i32)` |
| `AXiP` | func | 2626 | `(i32 i32) -> ()` |
| `UH6t` | func | 2660 | `(i32) -> (i32)` |
| `ElLx` | func | 2850 | `(i32 i32) -> ()` |
| `f7k4` | func | 1842 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Y8Fy` | func | 1410 | `(i32 i32 i32) -> (i32)` |
| `VF9X` | func | 1479 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `AUvs` | func | 928 | `(i32 i32) -> (i32)` |
| `HIQn` | func | 943 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Ev5T` | func | 3324 | `() -> ()` |
| `WYH6` | func | 1836 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bJ9X` | func | 3149 | `() -> ()` |
| `jRXB` | func | 2671 | `(i32) -> (i32)` |
| `Kuvh` | func | 1274 | `(i32 i32 i32 i32) -> (i32)` |
| `RbgE` | func | 3175 | `(i32 i32 i32 i32) -> (i32)` |
| `cFXY` | func | 2157 | `(i32 f64 f64 f64) -> (i32)` |
| `nmMy` | func | 2502 | `(i32 i32) -> (i32)` |
| `pGpd` | func | 1455 | `(i32 f64 f64) -> (i32)` |
| `SywV` | func | 2644 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 782 · max 782
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2100424, `i32` = i32.const 2101060

## Functions

- 3,128 bodies · 4,369,438 code bytes · avg 1.4 KB
- instruction scan: 3,128 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 168 |
| <= 64 bytes | 107 |
| <= 128 bytes | 265 |
| <= 256 bytes | 399 |
| <= 512 bytes | 750 |
| <= 1024 bytes | 633 |
| <= 2048 bytes | 440 |
| <= 4096 bytes | 195 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 198,964 | 90,058 | local.get×26522, i32.const×9932, i32.load×5675, local.set×4936, local.tee×4652 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 140 | 110,760 | 53,654 | local.get×15016, i32.const×6388, i32.add×3159, local.set×3028, i32.load×2945 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 136 | 65,493 | 29,648 | local.get×8643, i32.const×3723, local.set×1631, i32.add×1443, i32.load×1375 |
| 3 | `(i32 i32) -> ()` | 104 | 35,194 | 16,112 | local.get×4502, i32.const×1528, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,705 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 20,807 | 9,828 | local.get×2451, i32.load×1269, local.tee×1030, i32.const×962, end×697 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,652 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32 i32 i32) -> ()` | 64 | 20,323 | 9,632 | local.get×2772, i32.const×1174, local.set×558, i32.add×523, i32.load×463 |
| 13 | `(i32 i32 i32) -> ()` | 65 | 19,615 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 20 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 22 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 70 | 32,641 | 15,009 | local.get×4084, i32.const×1861, local.set×808, i32.load×801, i32.add×762 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 212 | `(i32 i32) -> ()` | 10 | 38,908 | 18,804 | local.get×6670, i32.load×1846, i32.const×1382, end×1197, i32.add×1065 |
| 231 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 768 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1704 | `(i32 i32) -> (i32)` | 178 | 56,264 | 20,268 | local.get×6754, i32.const×2621, i64.store×2010, i64.const×1117, i64.load×1108 |
| 2151 | `(i32 i32) -> ()` | 111 | 40,448 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2795 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3074 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3096 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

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
| `local.get` | 583,617 |
| `i32.const` | 244,817 |
| `local.tee` | 106,316 |
| `local.set` | 103,095 |
| `i32.load` | 100,709 |
| `i32.add` | 93,966 |
| `end` | 86,296 |
| `br_if` | 70,589 |
| `i32.store` | 49,773 |
| `block` | 40,521 |
| `i64.store` | 35,044 |
| `i64.const` | 34,821 |
| `if` | 33,048 |
| `call` | 31,957 |
| `i32.sub` | 26,047 |
| `i64.load` | 25,885 |
| `br` | 25,444 |
| `i32.eqz` | 21,506 |
| `i32.and` | 18,238 |
| `select` | 18,212 |
| `i32.shl` | 17,681 |
| `i32.ne` | 17,436 |
| `i32.load8_u` | 17,402 |
| `i32.eq` | 15,541 |
| `i32.store8` | 13,728 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,128/3,128 (degraded: 0)
