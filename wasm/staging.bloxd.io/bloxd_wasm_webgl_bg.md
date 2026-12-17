# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `a7xjci.ad8fa6df` · analyzed 2026-12-18T04:27:45+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.98451426165f8bc5efdc.wasm
> 6,594,386 bytes (6.3 MB) · sha256 `325e49b05ce886ec…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `290eeb98afa466ce.11841` → `92194cc224f84e6b.11841` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/181 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,273 / 304 |
| Exports / imports | 181 / 305 |
| Code bytes (function bodies) | 4,547,746 (4.3 MB) |
| Total local variables | 34,656 |
| Instructions (scanable bodies) | 2,129,812 |
| Data segments / bytes | 7,108 / 1,971,467 |
| Element segments / entries | 1 / 809 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `92194cc224f84e6b.11841` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,690 | 197 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,343 | 3273 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,449 | 181 |
| 9 | element | 1,625 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,553,767 | 3273 |
| 11 | data | 2,028,742 | 7108 |
| 0 | custom:name | 30 | — |

## Types

197 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `zOov.yhB5` | memory | `[128..14648]` |
| 0 | `zOov.H9w0` | func | `(i32) -> (f64)` |
| 1 | `zOov.bvWn` | func | `(i32) -> (i32)` |
| 2 | `zOov.C2mx` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `zOov.IOBh` | func | `(i32) -> (i32)` |
| 4 | `zOov.HiRu` | func | `(i32) -> ()` |
| 5 | `zOov.j62G` | func | `(i32 i32) -> ()` |
| 6 | `zOov.Xbf9` | func | `(i32 i32) -> ()` |
| 7 | `zOov.cXet` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `zOov.ocP4` | func | `(i32 i32) -> (i32)` |
| 9 | `zOov.CHHt` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `zOov.uVPj` | func | `(i32 i32) -> (i32)` |
| 11 | `zOov.SazF` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `zOov.FBTV` | func | `(i32) -> (i32)` |
| 13 | `zOov.zvCW` | func | `(i32 i32) -> (i32)` |
| 14 | `zOov.vzUY` | func | `(i32 i32) -> (i32)` |
| 15 | `zOov.rHxD` | func | `(i32 i32) -> ()` |
| 16 | `zOov.t6Fc` | func | `(i32) -> (i32)` |
| 17 | `zOov.XR4o` | func | `(i32) -> (i32)` |
| 18 | `zOov.pfJZ` | func | `(i32) -> (i32)` |
| 19 | `zOov.W4go` | func | `(i32) -> ()` |
| 20 | `zOov.BFtm` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `zOov.p0XU` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `zOov.KwpP` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `zOov.ct7H` | func | `(i32) -> ()` |
| 24 | `zOov.qxY9` | func | `(i32 i32) -> ()` |
| 25 | `zOov.F6wB` | func | `(i32 i32) -> ()` |
| 26 | `zOov.mO7K` | func | `(i32 i32) -> (i32)` |
| 27 | `zOov.Jakc` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `zOov.Roul` | func | `(i32) -> (i32)` |
| 29 | `zOov.K5gJ` | func | `(i32 i32) -> ()` |
| 30 | `zOov.rq99` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `zOov.Q0jk` | func | `(i32) -> (i32)` |
| 32 | `zOov.NDCJ` | func | `(i32) -> (i32)` |
| 33 | `zOov.CxT6` | func | `(i32) -> (i32)` |
| 34 | `zOov.AYYz` | func | `(i32 i32) -> (i32)` |
| 35 | `zOov.zt1k` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `zOov.p3Hs` | func | `(i32) -> (i32)` |
| 37 | `zOov.Ycp3` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `zOov.YIHP` | func | `(i32) -> (i32)` |
| 39 | `zOov.kDx0` | func | `(i32 i32) -> ()` |
| 40 | `zOov.fyqS` | func | `(i32 i32) -> (i32)` |
| 41 | `zOov.dcop` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `zOov.z5NA` | func | `(i32) -> (i32)` |
| 43 | `zOov.gPBT` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `zOov.TFLd` | func | `() -> (f64)` |
| 45 | `zOov.y2Sp` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `zOov.sHpK` | func | `() -> (i32)` |
| 47 | `zOov.iQSa` | func | `(i32) -> ()` |
| 48 | `zOov.sGMh` | func | `(i32) -> (i32)` |
| 49 | `zOov.V1ro` | func | `(i32 i32 i32) -> ()` |
| 50 | `zOov.h5Ee` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `zOov.FiMI` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `zOov.Cxhq` | func | `(i32 i32) -> ()` |
| 53 | `zOov.vdGW` | func | `(i32 i32) -> ()` |
| 54 | `zOov.qq23` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `zOov.M7f8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `zOov.Auxh` | func | `(i32 f32 f32) -> ()` |
| 57 | `zOov.zgFv` | func | `(i32 f32 f32) -> ()` |
| 58 | `zOov.UQhQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `zOov.SzKe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `zOov.WU3x` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `zOov.QN9T` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `zOov.REOe` | func | `(i32 i32 i32) -> ()` |
| 63 | `zOov.TAXb` | func | `(i32 i32 i32) -> ()` |
| 64 | `zOov.sB9X` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `zOov.Skr9` | func | `(i32 i32 i32) -> ()` |
| 66 | `zOov.qhkX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `zOov.xmvk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `zOov.Uwmq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `zOov.N1CW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `zOov.cY04` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `zOov.jN9p` | func | `(i32) -> (i32)` |
| 72 | `zOov.YGgG` | func | `(i32) -> ()` |
| 73 | `zOov.E7Lr` | func | `(i32) -> ()` |
| 74 | `zOov.bYrS` | func | `(i32) -> ()` |
| 75 | `zOov.zASu` | func | `(i32 i32) -> (i32)` |
| 76 | `zOov.tQQE` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `zOov.I2Up` | func | `(i32 i32 i32) -> ()` |
| 78 | `zOov.EqfP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `zOov.wsOe` | func | `() -> (f64)` |
| 80 | `zOov.rF2g` | func | `() -> (f64)` |
| 81 | `zOov.UJ7q` | func | `(i32 i32) -> ()` |
| 82 | `zOov.XUhq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `zOov.yiGM` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `zOov.JaZn` | func | `(i32 i32 i32) -> ()` |
| 85 | `zOov.ewYk` | func | `(i32 i32 i32) -> ()` |
| 86 | `zOov.Cei7` | func | `(i32 i32) -> ()` |
| 87 | `zOov.rInD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `zOov.AEXK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `zOov.bzk4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `zOov.vrbu` | func | `(i32 i32) -> ()` |
| 91 | `zOov.gzkR` | func | `(i32 i32) -> ()` |
| 92 | `zOov.lsU6` | func | `(i32) -> (i32)` |
| 93 | `zOov.DZHi` | func | `(i32 i32 i32) -> ()` |
| 94 | `zOov.RTxw` | func | `(i32 i32 i32) -> ()` |
| 95 | `zOov.C7hB` | func | `(i32) -> (i32)` |
| 96 | `zOov.clgb` | func | `(i32) -> (i32)` |
| 97 | `zOov.tgTU` | func | `(i32 i32) -> ()` |
| 98 | `zOov.S6qo` | func | `(i32 i32) -> ()` |
| 99 | `zOov.ts2Z` | func | `(i32 i32) -> ()` |
| 100 | `zOov.cHCt` | func | `(i32 i32) -> ()` |
| 101 | `zOov.Vf6c` | func | `(i32 i32 i32) -> ()` |
| 102 | `zOov.MMuH` | func | `(i32 i32 i32) -> ()` |
| 103 | `zOov.UV9t` | func | `(i32 i32 f32) -> ()` |
| 104 | `zOov.FbHV` | func | `(i32 i32 f32) -> ()` |
| 105 | `zOov.gqbA` | func | `(i32 i32 i32) -> ()` |
| 106 | `zOov.ZVBL` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `zOov.RCzl` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `zOov.yneD` | func | `(i32 i32) -> ()` |
| 109 | `zOov.me2X` | func | `(i32 i32) -> ()` |
| 110 | `zOov.cLfN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `zOov.Ytlk` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `zOov.XxWW` | func | `(i32 i32 i32) -> ()` |
| 113 | `zOov.nViM` | func | `(i32 i32 i32) -> ()` |
| 114 | `zOov.FSG2` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `zOov.aXe9` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `zOov.M5CI` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `zOov.fmSw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `zOov.AWJ9` | func | `(i32 i32) -> ()` |
| 119 | `zOov.kudw` | func | `(i32 i32) -> ()` |
| 120 | `zOov.wpYf` | func | `(i32 i32) -> (i32)` |
| 121 | `zOov.V1HO` | func | `(i32 i32) -> (i32)` |
| 122 | `zOov.J3ml` | func | `(i32) -> (i32)` |
| 123 | `zOov.DMoO` | func | `(i32) -> (i32)` |
| 124 | `zOov.eOd8` | func | `(i32 i32) -> ()` |
| 125 | `zOov.sBYk` | func | `(i32 i32) -> ()` |
| 126 | `zOov.Wurr` | func | `(i32) -> (i32)` |
| 127 | `zOov.Cmd6` | func | `(i32) -> (i32)` |
| 128 | `zOov.qj7y` | func | `(i32) -> (i32)` |
| 129 | `zOov.YM0Q` | func | `(i32 i32) -> ()` |
| 130 | `zOov.ajXU` | func | `(i32 i32) -> ()` |
| 131 | `zOov.X7Wc` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `zOov.GCB7` | func | `(i32 i32 i32) -> ()` |
| 133 | `zOov.YoQM` | func | `(i32 i32 i32) -> ()` |
| 134 | `zOov.B6Be` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `zOov.Fjf1` | func | `(i32 i32) -> ()` |
| 136 | `zOov.ZEta` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `zOov.VnDy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `zOov.fEjT` | func | `(i32) -> ()` |
| 139 | `zOov.kR5w` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `zOov.MToo` | func | `(i32 i32 i32) -> ()` |
| 141 | `zOov.RK3i` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `zOov.maoy` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `zOov.IPZW` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `zOov.KGNM` | func | `(i32 i32) -> ()` |
| 145 | `zOov.FcWn` | func | `(i32) -> (i32)` |
| 146 | `zOov.x33F` | func | `(i32 i32) -> ()` |
| 147 | `zOov.gXo3` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `zOov.jLlE` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `zOov.qXjb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `zOov.ZDB5` | func | `(i32 i32) -> ()` |
| 151 | `zOov.aUKZ` | func | `(i32 i32) -> ()` |
| 152 | `zOov.vjw7` | func | `(i32 i32) -> ()` |
| 153 | `zOov.SWJl` | func | `(i32 i32) -> ()` |
| 154 | `zOov.kHVn` | func | `(i32) -> (i32)` |
| 155 | `zOov.hUHA` | func | `(i32) -> (i32)` |
| 156 | `zOov.TdmU` | func | `(i32) -> (i32)` |
| 157 | `zOov.ZAoO` | func | `(i32) -> (i32)` |
| 158 | `zOov.jMkg` | func | `(i32) -> (i32)` |
| 159 | `zOov.zSsQ` | func | `(i32) -> (i32)` |
| 160 | `zOov.kJTq` | func | `() -> (i32)` |
| 161 | `zOov.kjuT` | func | `() -> (i32)` |
| 162 | `zOov.eDuX` | func | `() -> (i32)` |
| 163 | `zOov.kWtC` | func | `() -> (i32)` |
| 164 | `zOov.DHgF` | func | `(i32 i32) -> (i32)` |
| 165 | `zOov.OTvO` | func | `(i32) -> ()` |
| 166 | `zOov.GUHG` | func | `(i32 i32) -> (i32)` |
| 167 | `zOov.vG7g` | func | `(i32) -> (i32)` |
| 168 | `zOov.OJJT` | func | `(i32) -> (i32)` |
| 169 | `zOov.vIKN` | func | `(i32 i32) -> ()` |
| 170 | `zOov.XlPA` | func | `(i32) -> (i32)` |
| 171 | `zOov.K6Rf` | func | `(i32 i32) -> ()` |
| 172 | `zOov.vR1p` | func | `(i32) -> (i32)` |
| 173 | `zOov.Sb2M` | func | `(i32) -> (i32)` |
| 174 | `zOov.EoH0` | func | `(i32) -> ()` |
| 175 | `zOov.Hq5c` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `zOov.Pl1z` | func | `(i32) -> (i32)` |
| 177 | `zOov.u29U` | func | `(i32) -> (i32)` |
| 178 | `zOov.gzd3` | func | `(i32 i32) -> (i32)` |
| 179 | `zOov.lCfC` | func | `(i32) -> ()` |
| 180 | `zOov.yq75` | func | `(i32) -> (i32)` |
| 181 | `zOov.nuRD` | func | `(i32 i32) -> (i32)` |
| 182 | `zOov.lpWD` | func | `() -> (i32)` |
| 183 | `zOov.SarQ` | func | `(i32 i32) -> (i32)` |
| 184 | `zOov.umip` | func | `(i32 i32) -> ()` |
| 185 | `zOov.I85h` | func | `(i32 i32) -> ()` |
| 186 | `zOov.lFOY` | func | `(i32 i32) -> ()` |
| 187 | `zOov.DrjM` | func | `(i32 i32) -> ()` |
| 188 | `zOov.cDEH` | func | `(i32 i32 i32) -> ()` |
| 189 | `zOov.AH9r` | func | `(i32 i32 i32) -> ()` |
| 190 | `zOov.jCrq` | func | `(i32 i32) -> ()` |
| 191 | `zOov.sRx6` | func | `(i32 i32) -> ()` |
| 192 | `zOov.PaiT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `zOov.HkSi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `zOov.MII2` | func | `(i32 i32) -> ()` |
| 195 | `zOov.lIlD` | func | `(i32 i32) -> ()` |
| 196 | `zOov.XdLO` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `zOov.ZZ2k` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `zOov.YKWK` | func | `(i32 f32) -> ()` |
| 199 | `zOov.iTXS` | func | `(i32 f32) -> ()` |
| 200 | `zOov.bnoE` | func | `(i32 i32) -> ()` |
| 201 | `zOov.ipa2` | func | `(i32 i32) -> ()` |
| 202 | `zOov.hClW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `zOov.lOnE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `zOov.Wqlz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `zOov.xBWe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `zOov.Q8YU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `zOov.dGRT` | func | `(i32) -> (i32)` |
| 208 | `zOov.WivU` | func | `(i32) -> (i32)` |
| 209 | `zOov.Lux8` | func | `(i32 i32 i32) -> ()` |
| 210 | `zOov.mgyi` | func | `(i32 i32 i32) -> ()` |
| 211 | `zOov.Ok0V` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `zOov.IB9z` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `zOov.CZMk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `zOov.hfJS` | func | `(i32) -> (i32)` |
| 215 | `zOov.ebXw` | func | `(i32) -> (i32)` |
| 216 | `zOov.KQaB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `zOov.rvaw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `zOov.fCEl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `zOov.xbCk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `zOov.DwEI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `zOov.pWDt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `zOov.o6W8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `zOov.V9q6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `zOov.HTMx` | func | `(i32 i32 i32) -> ()` |
| 225 | `zOov.Or9m` | func | `(i32 i32 i32) -> ()` |
| 226 | `zOov.tdmZ` | func | `(i32 i32) -> ()` |
| 227 | `zOov.zaU3` | func | `(i32 i32) -> ()` |
| 228 | `zOov.KA90` | func | `(i32 i32) -> ()` |
| 229 | `zOov.ktvM` | func | `(i32 i32) -> ()` |
| 230 | `zOov.XWUS` | func | `(i32 i32) -> ()` |
| 231 | `zOov.UFhl` | func | `(i32 i32) -> ()` |
| 232 | `zOov.iQeD` | func | `(i32 f32 f32) -> ()` |
| 233 | `zOov.XeiM` | func | `(i32 f32 f32) -> ()` |
| 234 | `zOov.uOlq` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `zOov.hRJf` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `zOov.oZjF` | func | `(i32 i32 i32) -> ()` |
| 237 | `zOov.nP4R` | func | `(i32 i32) -> ()` |
| 238 | `zOov.Mmdd` | func | `(i32 i32) -> ()` |
| 239 | `zOov.JbUE` | func | `(i32 i32 i32) -> ()` |
| 240 | `zOov.ekXs` | func | `(i32 i32 i32) -> ()` |
| 241 | `zOov.N87B` | func | `(i32 i32 i32) -> ()` |
| 242 | `zOov.GjL3` | func | `(i32 i32 i32) -> ()` |
| 243 | `zOov.SxJP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `zOov.I0Bt` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `zOov.gfOj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `zOov.RiWc` | func | `(i32 i32 i32) -> ()` |
| 247 | `zOov.Dtlv` | func | `(i32 i32 i32) -> ()` |
| 248 | `zOov.Ykmy` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `zOov.JynW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `zOov.rHfp` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `zOov.BT1R` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `zOov.mqGd` | func | `(i32) -> (i32)` |
| 253 | `zOov.mAIL` | func | `(i32) -> (i32)` |
| 254 | `zOov.JUop` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `zOov.oiAI` | func | `(i32 i32) -> ()` |
| 256 | `zOov.tTrJ` | func | `(i32 i32) -> ()` |
| 257 | `zOov.SSF1` | func | `(i32 i32) -> (i32)` |
| 258 | `zOov.DSIe` | func | `(i32 i32) -> (i32)` |
| 259 | `zOov.XwYi` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `zOov.P9Ku` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `zOov.dhM4` | func | `(i32 i32) -> ()` |
| 262 | `zOov.Mg3c` | func | `(i32 i32) -> ()` |
| 263 | `zOov.JIWR` | func | `(i32) -> (i32)` |
| 264 | `zOov.FcJQ` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `zOov.lN1s` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `zOov.r046` | func | `(i32) -> ()` |
| 267 | `zOov.pEoR` | func | `(i32 i32) -> ()` |
| 268 | `zOov.mIDM` | func | `(i32 i32) -> ()` |
| 269 | `zOov.oM4X` | func | `(i32 i32) -> ()` |
| 270 | `zOov.wOUU` | func | `(i32 i32) -> ()` |
| 271 | `zOov.Sv1r` | func | `(i32 i32) -> ()` |
| 272 | `zOov.Rfn9` | func | `(i32 i32) -> ()` |
| 273 | `zOov.D9JD` | func | `(i32 i32) -> ()` |
| 274 | `zOov.d91Q` | func | `(i32 i32) -> ()` |
| 275 | `zOov.BkRc` | func | `(i32) -> (i32)` |
| 276 | `zOov.tRnA` | func | `(i32) -> (i32)` |
| 277 | `zOov.Swhj` | func | `(i32) -> (i32)` |
| 278 | `zOov.JZB7` | func | `(i32) -> (i32)` |
| 279 | `zOov.ry5v` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `zOov.QU8w` | func | `(i32) -> ()` |
| 281 | `zOov.PwnW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `zOov.naN5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `zOov.eRkk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `zOov.FDyw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `zOov.TkkA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `zOov.yf6Q` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `zOov.co1E` | func | `(i32) -> (i32)` |
| 288 | `zOov.Imte` | func | `(i32) -> (i32)` |
| 289 | `zOov.bFFA` | func | `(i32 i32) -> ()` |
| 290 | `zOov.SLrg` | func | `(i32) -> ()` |
| 291 | `zOov.AK78` | func | `(i32 i32) -> ()` |
| 292 | `zOov.TjfK` | func | `(i32) -> (i32)` |
| 293 | `zOov.CarE` | func | `(i32 i32) -> (i32)` |
| 294 | `zOov.UfEq` | func | `(i32 i32) -> (i32)` |
| 295 | `zOov.iaKg` | func | `(i32 i32) -> (i32)` |
| 296 | `zOov.LxWw` | func | `(f64) -> (i32)` |
| 297 | `zOov.zWJ1` | func | `(i32 i32) -> (i32)` |
| 298 | `zOov.rt1Z` | func | `(i32 i32) -> (i32)` |
| 299 | `zOov.re94` | func | `(i32 i32) -> (i32)` |
| 300 | `zOov.GYlS` | func | `(i32 i32) -> (i32)` |
| 301 | `zOov.lhcn` | func | `(i32 i32) -> (i32)` |
| 302 | `zOov.oPVq` | func | `(i32 i32) -> (i32)` |
| 303 | `zOov.Pqsb` | func | `(i32 i32) -> (i32)` |

## Exports

181 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `TaTW` | func | 2043 | `(i32 i32 i32 i32) -> (i32)` |
| `TYjL` | global | 2 | `` |
| `llJW` | func | 2897 | `() -> (i32)` |
| `Qemi` | func | 2481 | `(i32 f64) -> (i32)` |
| `ulfW` | func | 2218 | `(i32 i32) -> ()` |
| `xEWn` | func | 1586 | `(i32) -> (i32)` |
| `DXDN` | func | 1633 | `(i32 i32 i32 i32) -> (i32)` |
| `MfWn` | func | 2456 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KqZD` | func | 3164 | `(i32) -> (i32)` |
| `jIgd` | func | 2019 | `() -> (i32)` |
| `eXg9` | func | 1793 | `(i32) -> ()` |
| `WhfI` | func | 3356 | `(i32 i32) -> (i32 i32)` |
| `plPq` | func | 2767 | `(i32) -> (i32)` |
| `muqP` | func | 2855 | `(i32) -> ()` |
| `YGYZ` | func | 3447 | `() -> (i32)` |
| `D0Q6` | func | 731 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `F6be` | func | 2806 | `(i32) -> (i32)` |
| `slFj` | func | 2009 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `bnX4` | func | 3293 | `() -> ()` |
| `ZXY4` | func | 1639 | `(i32 i32) -> (i32)` |
| `LWGg` | func | 2795 | `(i32 i32) -> (i32)` |
| `plqO` | func | 3103 | `(i32) -> (i32)` |
| `dsIK` | func | 2777 | `(i32) -> ()` |
| `OC3x` | func | 3372 | `(i32) -> (i32 i32)` |
| `PQpz` | func | 2176 | `(i32 i32 i32 i32) -> ()` |
| `Ps6A` | func | 2760 | `(i32) -> (i32)` |
| `U7li` | func | 1626 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WGE4` | func | 2782 | `(i32) -> (i32)` |
| `FncH` | func | 966 | `(i32 i32) -> (i32)` |
| `XdKX` | func | 3313 | `(i32 i32) -> (i32)` |
| `Fhii` | func | 2796 | `(i32 i32) -> (i32)` |
| `jgW9` | func | 1405 | `(i32) -> (i32)` |
| `Oy05` | func | 2765 | `(i32) -> (i32)` |
| `WwVI` | func | 2708 | `(i32) -> (i32)` |
| `nUIE` | func | 1746 | `(i32 i32) -> (i32)` |
| `EprD` | func | 3360 | `(i32 i32) -> (i32 i32)` |
| `OOw3` | func | 767 | `(i32 i32) -> (i32)` |
| `oLS4` | func | 3117 | `(i32) -> (i32)` |
| `xcPk` | func | 1656 | `(i32 i32) -> (i32)` |
| `CFFi` | func | 1578 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `KmCa` | func | 2175 | `(i32) -> (i32)` |
| `HGHq` | func | 2026 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `nRpZ` | func | 3372 | `(i32) -> (i32 i32)` |
| `ZYRx` | func | 3484 | `() -> ()` |
| `ttmJ` | func | 1709 | `(i32 i32 i32 i32) -> (i32)` |
| `eOOb` | func | 2608 | `(i32 i32) -> (i32)` |
| `KqyW` | func | 1672 | `(i32 i32 i32 i32) -> ()` |
| `m1Um` | func | 1357 | `(i32 i32 i32) -> ()` |
| `VkV4` | func | 1320 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `YL9P` | func | 1758 | `(i32 i32) -> ()` |
| `J1oI` | func | 3335 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `chBA` | func | 2763 | `(i32) -> (i32)` |
| `h9qi` | func | 2103 | `(i32) -> ()` |
| `jCA8` | func | 1008 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sfWN` | func | 2362 | `(i32) -> (i32)` |
| `vDIk` | func | 3539 | `(i32) -> ()` |
| `JwlP` | func | 2778 | `(i32 i32 i32) -> (i32)` |
| `bHR5` | func | 1934 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Y7Fc` | func | 1416 | `(i32) -> ()` |
| `zfOK` | func | 2758 | `(i32) -> (f64)` |
| `Zp7u` | func | 3476 | `(i32 i32 i32) -> ()` |
| `eMUk` | func | 3420 | `(i32 i32 i32) -> ()` |
| `AYd7` | func | 2155 | `(i32) -> (i32)` |
| `Ey6s` | func | 2761 | `(i32) -> (i32)` |
| `qvIm` | func | 2764 | `(i32) -> (i32)` |
| `jTC3` | func | 2244 | `(i32 f64) -> (i32)` |
| `aex1` | func | 3096 | `(i32) -> (i32)` |
| `jUpN` | func | 3139 | `(i32) -> ()` |
| `PmF6` | func | 3533 | `() -> (f64)` |
| `VuJA` | func | 2606 | `(i32 i32) -> (i32)` |
| `J1Kl` | func | 2600 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Ptxm` | func | 757 | `(i32) -> (i32)` |
| `fH08` | func | 1762 | `(i32 f64 f64 f64) -> (i32)` |
| `N4RO` | func | 2896 | `(i32 i32) -> ()` |
| `Vtqt` | func | 3355 | `(i32 i32) -> (i32 i32)` |
| `B3XD` | func | 2547 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `zAxR` | func | 2430 | `(i32 i32) -> (i32)` |
| `AttE` | func | 2874 | `(i32) -> ()` |
| `XyZH` | func | 1582 | `() -> (i32)` |
| `ohJe` | func | 3538 | `(i32) -> (i32)` |
| `GU1u` | func | 3566 | `() -> (i32)` |
| `GRqS` | func | 3412 | `(i32 i32 i32 i32) -> ()` |
| `lpvl` | func | 1421 | `(i32 i32) -> (i32)` |
| `knmr` | func | 1733 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `urVy` | func | 3359 | `(i32 i32) -> (i32 i32)` |
| `GVBA` | func | 756 | `(f64) -> (f64)` |
| `eZT0` | func | 3348 | `(i32 i32 i32) -> (i32 i32)` |
| `o8mk` | func | 3319 | `(i32 i32 i32 i32) -> (i32)` |
| `vNpA` | func | 965 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tYJx` | func | 1464 | `(i32 i32 i32) -> (i32)` |
| `bscd` | func | 2399 | `(i32 i32) -> (i32)` |
| `OM7p` | func | 3128 | `(i32) -> (i32)` |
| `cl4a` | func | 1513 | `(i32 f64 f64) -> (i32)` |
| `ZSuL` | func | 2068 | `(i32 i32 f64 f64 f64) -> ()` |
| `wW8E` | func | 1377 | `(i32 i32 i32) -> (i32)` |
| `WEU7` | func | 2762 | `(i32) -> (i32)` |
| `Yk57` | func | 2780 | `(i32 i32) -> ()` |
| `Rviz` | func | 464 | `(i32 f64 i32) -> (i32)` |
| `cffB` | func | 3361 | `(i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `afWq` | func | 2664 | `(i32) -> (f64)` |
| `Fhx6` | func | 3373 | `(i32) -> (i32 i32)` |
| `wwha` | func | 2805 | `(i32) -> (i32)` |
| `S41B` | func | 2784 | `(i32 i32) -> ()` |
| `ytnw` | func | 2785 | `(i32) -> (i32)` |
| `ZMqq` | func | 2742 | `(i32) -> (i32)` |
| `ppdw` | func | 1534 | `(i32 i32) -> (i32)` |
| `iZ4g` | func | 2759 | `(i32) -> (i32)` |
| `UAA6` | func | 618 | `(i32 i32 i32) -> (i32)` |
| `j26Y` | func | 1682 | `(i32 i32 i32) -> (i32)` |
| `fQiv` | func | 1609 | `(i32 i32 i32 i32) -> ()` |
| `LQkL` | func | 1927 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `seII` | func | 1397 | `(i32) -> (i32)` |
| `ngXQ` | func | 1209 | `(i32 i32) -> ()` |
| `pfqK` | func | 798 | `(i32 i32 i32 i32) -> (i32)` |
| `oFBc` | func | 1670 | `(i32 i32) -> (i32)` |
| `INbS` | func | 2095 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `R0hJ` | func | 2741 | `(i32 i32) -> ()` |
| `JZir` | func | 3385 | `() -> (i32 i32)` |
| `bQ0b` | func | 1449 | `(i32 i32) -> (i32)` |
| `d9fu` | func | 3551 | `() -> (i32)` |
| `IeZz` | func | 2794 | `(i32) -> (i32)` |
| `XrVu` | func | 2285 | `(i32 i32) -> (i32)` |
| `cVJW` | func | 2776 | `(i32 i32) -> ()` |
| `OdkB` | func | 720 | `(i32 i32) -> (i32)` |
| `FDjQ` | func | 3370 | `(i32) -> (i32 i32)` |
| `YXfo` | func | 3327 | `(i32) -> (i32)` |
| `W97U` | func | 1669 | `(i32 i32) -> (i32)` |
| `UCk1` | func | 3326 | `(i32 i32) -> ()` |
| `vsWS` | func | 2807 | `(i32 i32) -> ()` |
| `SX9k` | func | 3357 | `(i32 i32) -> (i32 i32)` |
| `V2uE` | func | 1512 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wTJ3` | func | 2766 | `(i32) -> (i32)` |
| `BbiL` | func | 3483 | `(i32) -> ()` |
| `E94Z` | func | 3553 | `() -> (i32)` |
| `ci9C` | func | 2520 | `(i32 i32) -> ()` |
| `VGv0` | func | 2644 | `(i32 i32) -> (i32)` |
| `Chsr` | func | 1537 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `jVoZ` | func | 3567 | `() -> (i32)` |
| `g4bo` | func | 3369 | `(i32) -> (i32 i32)` |
| `RgOI` | func | 676 | `(i32 i32) -> (i32)` |
| `xlqe` | func | 2551 | `(i32 i32) -> ()` |
| `a9DL` | func | 3388 | `() -> (i32 i32)` |
| `fuJ8` | func | 1673 | `(i32 f64) -> (f64)` |
| `V8gd` | func | 920 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TafR` | func | 2284 | `(i32 i32) -> ()` |
| `HcMo` | func | 2753 | `() -> (i32)` |
| `w20k` | func | 2781 | `(i32 i32) -> ()` |
| `ujGI` | func | 3349 | `(i32 i32 i32) -> (i32 i32)` |
| `BhuG` | func | 3387 | `() -> (i32 i32)` |
| `Aqrh` | func | 2075 | `(i32 i32) -> ()` |
| `kc8i` | func | 3421 | `(i32 i32) -> ()` |
| `B7EM` | func | 1808 | `(i32 i32 i32 i32) -> (i32)` |
| `sRob` | func | 1809 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UyuC` | global | 1 | `` |
| `xc5x` | func | 1949 | `(i32 i32) -> (i32)` |
| `xUyz` | func | 2088 | `(i32 i32) -> (i32)` |
| `eQj3` | func | 2688 | `(i32) -> (i32)` |
| `j4OO` | func | 2657 | `(i32 i32 i32 i32) -> (i32)` |
| `yO60` | func | 2982 | `(i32 i32 i32) -> (i32)` |
| `EMtV` | func | 2261 | `(i32 f64 f64 f64) -> (i32)` |
| `ZDDV` | func | 1208 | `(i32 i32) -> (i32)` |
| `raoI` | func | 981 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `fWN2` | func | 2607 | `(i32 i32) -> (i32)` |
| `Me6L` | func | 2804 | `(i32) -> (i32)` |
| `qosD` | func | 3494 | `(i32) -> ()` |
| `CiaO` | func | 3358 | `(i32 i32) -> (i32 i32)` |
| `oi6z` | func | 3386 | `() -> (i32 i32)` |
| `fMmy` | func | 1883 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `J5eM` | func | 2581 | `(i32 i32 i32 i32) -> ()` |
| `nus6` | func | 2605 | `(i32 i32) -> (i32)` |
| `bM7l` | func | 3492 | `(i32) -> ()` |
| `um1K` | func | 820 | `(i32 i32 i32) -> (i32)` |
| `D1Gd` | func | 1519 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `xkTd` | func | 2841 | `(i32 i32) -> ()` |
| `z01p` | func | 1321 | `(i32 i32 i32 i32) -> (i32)` |
| `tFZ1` | func | 937 | `(i32 i32) -> (i32)` |
| `LgkB` | func | 2388 | `(i32 f64) -> (i32)` |
| `BjLx` | func | 3371 | `(i32) -> (i32 i32)` |
| `GVOM` | func | 2783 | `(i32) -> (i32)` |
| `b3c2` | func | 3184 | `(i32) -> (f64)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 810 · max 810
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3225360, `i32` = i32.const 3226132

## Functions

- 3,273 bodies · 4,547,746 code bytes · avg 1.4 KB
- instruction scan: 3,273 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 171 |
| <= 64 bytes | 121 |
| <= 128 bytes | 277 |
| <= 256 bytes | 427 |
| <= 512 bytes | 775 |
| <= 1024 bytes | 658 |
| <= 2048 bytes | 463 |
| <= 4096 bytes | 199 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 38 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 198,925 | 90,036 | local.get×26514, i32.const×9929, i32.load×5676, local.set×4930, local.tee×4653 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 108,998 | 52,669 | local.get×14847, i32.const×6206, i32.add×3103, local.set×2970, i32.load×2920 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 139 | 75,771 | 34,509 | local.get×9970, i32.const×4305, local.set×1900, i32.add×1728, i32.load×1616 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 21,088 | 9,959 | local.get×2481, i32.load×1289, local.tee×1049, i32.const×972, end×704 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,356 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32) -> (i32)` | 157 | 42,439 | 19,408 | local.get×5511, i32.const×2161, local.set×1046, br_if×1039, i32.load×966 |
| 20 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 25 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 87 | 18,736 | 7,016 | local.get×2390, i32.const×966, i64.store×700, i32.store×594, i64.const×559 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,538 | 13,883 | local.get×4076, i32.const×1807, i32.load×912, local.set×808, i32.add×698 |
| 216 | `(i32 i32) -> ()` | 10 | 38,822 | 18,759 | local.get×6655, i32.load×1840, i32.const×1378, end×1192, i32.add×1062 |
| 242 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 797 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1784 | `(i32 i32) -> (i32)` | 179 | 56,157 | 20,260 | local.get×6741, i32.const×2637, i64.store×1993, i64.const×1112, i64.load×1096 |
| 2234 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2922 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3218 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3238 | `(i32 i32) -> ()` | 157 | 34,761 | 15,470 | local.get×4371, i32.const×1994, local.set×838, local.tee×738, i32.add×688 |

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
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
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
| `local.get` | 607,307 |
| `i32.const` | 255,704 |
| `local.tee` | 109,980 |
| `local.set` | 106,935 |
| `i32.load` | 104,707 |
| `i32.add` | 98,173 |
| `end` | 89,696 |
| `br_if` | 73,191 |
| `i32.store` | 52,365 |
| `block` | 42,098 |
| `i64.store` | 36,800 |
| `i64.const` | 36,069 |
| `if` | 34,402 |
| `call` | 33,774 |
| `i64.load` | 27,333 |
| `i32.sub` | 26,940 |
| `br` | 26,331 |
| `i32.eqz` | 22,491 |
| `i32.and` | 19,118 |
| `select` | 18,638 |
| `i32.load8_u` | 18,452 |
| `i32.ne` | 18,170 |
| `i32.shl` | 18,041 |
| `i32.eq` | 16,163 |
| `i32.store8` | 14,518 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,273/3,273 (degraded: 0)
