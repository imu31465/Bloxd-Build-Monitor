# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `li2brt.08939313` · analyzed 2026-12-14T23:24:00+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.7313d16ac91f2730cd3c.wasm
> 6,037,640 bytes (5.8 MB) · sha256 `052bced11ac425cf…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,978,854 → 6,037,640 bytes (+58,786)
- defined functions 3,307 → 3,328
- code bytes 4,606,113 → 4,644,415
- data bytes 1,321,436 → 1,341,625
- name-section module id `3c2197f25b51e8e1.13049` → `58b2b0d2bdb841ab.13088`
- export signatures: +1 × `(i32) -> (f64)`
- export identifiers rotated by the obfuscator: 1/176 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `fn vs_mesh_01c480b0073(@location(0) position: vec3f, @locati`
- removed embedded strings: `                                                            `; `  !!""##$$%%&&''(())**++,,--.#/#############################`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,328 / 397 |
| Exports / imports | 176 / 398 |
| Code bytes (function bodies) | 4,644,415 (4.4 MB) |
| Total local variables | 35,472 |
| Instructions (scanable bodies) | 2,173,858 |
| Data segments / bytes | 4,000 / 1,341,625 |
| Element segments / entries | 1 / 894 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `58b2b0d2bdb841ab.13088` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,643 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,391 | 3328 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,409 | 176 |
| 9 | element | 1,795 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,650,521 | 3328 |
| 11 | data | 1,373,995 | 4000 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `dynR.nCTj` | memory | `[128..14648]` |
| 0 | `dynR.cNPk` | func | `(i32) -> (i32)` |
| 1 | `dynR.QL6Y` | func | `(i32) -> (f64)` |
| 2 | `dynR.t1Oa` | func | `(i32) -> (i32)` |
| 3 | `dynR.AD7V` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `dynR.HXEZ` | func | `(i32) -> (i32)` |
| 5 | `dynR.r6Wx` | func | `(i32) -> ()` |
| 6 | `dynR.SDef` | func | `(i32 i32) -> ()` |
| 7 | `dynR.Mpax` | func | `(i32 i32) -> ()` |
| 8 | `dynR.C8lz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `dynR.JVR0` | func | `(i32 i32) -> (i32)` |
| 10 | `dynR.HMHZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `dynR.vMSl` | func | `(i32 i32) -> (i32)` |
| 12 | `dynR.uexx` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `dynR.QzHF` | func | `(i32) -> (i32)` |
| 14 | `dynR.rTTw` | func | `(i32 i32) -> (i32)` |
| 15 | `dynR.daan` | func | `(i32 i32) -> (i32)` |
| 16 | `dynR.M3OF` | func | `(i32 i32) -> ()` |
| 17 | `dynR.cBSd` | func | `(i32) -> (i32)` |
| 18 | `dynR.bqh3` | func | `(i32) -> (i32)` |
| 19 | `dynR.yux9` | func | `(i32) -> (i32)` |
| 20 | `dynR.vG6r` | func | `(i32 i32) -> (i32)` |
| 21 | `dynR.EMc0` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `dynR.SvUB` | func | `(i32 i32 i32) -> ()` |
| 23 | `dynR.CFJF` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `dynR.DSQ3` | func | `(i32) -> (i32)` |
| 25 | `dynR.lT3k` | func | `(i32) -> (i32)` |
| 26 | `dynR.fHVL` | func | `(i32) -> (i32)` |
| 27 | `dynR.gBbc` | func | `(i32) -> (i32)` |
| 28 | `dynR.DVU0` | func | `(i32) -> (i32)` |
| 29 | `dynR.rtvM` | func | `(i32) -> (i32)` |
| 30 | `dynR.xpjK` | func | `() -> (i32)` |
| 31 | `dynR.qIOO` | func | `(i32 i32 i32) -> ()` |
| 32 | `dynR.eD31` | func | `(i32 i32) -> (i32)` |
| 33 | `dynR.J2ey` | func | `(i32) -> (i32)` |
| 34 | `dynR.nT01` | func | `(i32) -> (i32)` |
| 35 | `dynR.uyJM` | func | `(i32) -> ()` |
| 36 | `dynR.xv1v` | func | `(i32) -> (i32)` |
| 37 | `dynR.Jr64` | func | `(i32) -> (i32)` |
| 38 | `dynR.nb5B` | func | `(i32) -> ()` |
| 39 | `dynR.VZtv` | func | `(i32 i32) -> (i32)` |
| 40 | `dynR.gg9G` | func | `(i32 i32) -> ()` |
| 41 | `dynR.tsAr` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `dynR.A7Yd` | func | `(i32) -> ()` |
| 43 | `dynR.LAGr` | func | `(i32) -> ()` |
| 44 | `dynR.f0px` | func | `() -> (i32)` |
| 45 | `dynR.EOfc` | func | `(i32 i32) -> (i32)` |
| 46 | `dynR.fLnV` | func | `(i32 i32) -> (i32)` |
| 47 | `dynR.ObfI` | func | `(i32) -> (i32)` |
| 48 | `dynR.LR60` | func | `(i32) -> (i32)` |
| 49 | `dynR.UImy` | func | `(i32) -> (i32)` |
| 50 | `dynR.piin` | func | `(i32 i32) -> ()` |
| 51 | `dynR.iOcw` | func | `(i32) -> (i32)` |
| 52 | `dynR.ONXk` | func | `(i32) -> ()` |
| 53 | `dynR.RoZ3` | func | `(i32 i32) -> (i32)` |
| 54 | `dynR.HoZ4` | func | `(i32) -> (i32)` |
| 55 | `dynR.kEuH` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `dynR.zkw5` | func | `(i32) -> (i32)` |
| 57 | `dynR.CgSw` | func | `(i32 i32) -> ()` |
| 58 | `dynR.JiX5` | func | `(i32 i32) -> (i32)` |
| 59 | `dynR.D03p` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `dynR.WtL9` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `dynR.Kby5` | func | `(i32) -> ()` |
| 62 | `dynR.LV0I` | func | `(i32 i32 i32) -> ()` |
| 63 | `dynR.X5uq` | func | `(i32 i32) -> ()` |
| 64 | `dynR.jD4V` | func | `(i32) -> (i32)` |
| 65 | `dynR.CjaP` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `dynR.lTKZ` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `dynR.UXja` | func | `(i32) -> ()` |
| 68 | `dynR.Htyi` | func | `(i32 i32 i32) -> ()` |
| 69 | `dynR.SK89` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `dynR.Zyl7` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `dynR.lVFJ` | func | `(i32 i32 f64) -> ()` |
| 72 | `dynR.bVy9` | func | `(i32) -> (i32)` |
| 73 | `dynR.g8tX` | func | `(i32 i32) -> ()` |
| 74 | `dynR.mK2P` | func | `(i32 i32 i32) -> ()` |
| 75 | `dynR.Mthw` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `dynR.Sjew` | func | `(i32 i32) -> ()` |
| 77 | `dynR.bnIo` | func | `(i32 i32 i32) -> ()` |
| 78 | `dynR.PPpt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `dynR.e9ID` | func | `(i32) -> ()` |
| 80 | `dynR.PwHc` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `dynR.VWVp` | func | `(i32 i32 i32) -> ()` |
| 82 | `dynR.WFdH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `dynR.KCD4` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `dynR.iEL9` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `dynR.zEeT` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `dynR.xU3g` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `dynR.W8Bs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `dynR.JVnZ` | func | `(i32 i32 i32) -> ()` |
| 89 | `dynR.Gw45` | func | `(i32) -> ()` |
| 90 | `dynR.mgsy` | func | `(i32) -> (i32)` |
| 91 | `dynR.wwib` | func | `(i32 i32) -> (i32)` |
| 92 | `dynR.lyG2` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `dynR.JaGF` | func | `(i32 i32 i32) -> ()` |
| 94 | `dynR.pBfc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `dynR.TwSo` | func | `() -> (f64)` |
| 96 | `dynR.Q6Sm` | func | `() -> (f64)` |
| 97 | `dynR.jm73` | func | `(i32 i32) -> ()` |
| 98 | `dynR.rJwf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `dynR.mz08` | func | `(i32) -> (i32)` |
| 100 | `dynR.v4ec` | func | `(i32) -> (i32)` |
| 101 | `dynR.twnR` | func | `(i32) -> (i32)` |
| 102 | `dynR.YPfl` | func | `() -> (i32)` |
| 103 | `dynR.qyUZ` | func | `() -> (i32)` |
| 104 | `dynR.FI0R` | func | `() -> (i32)` |
| 105 | `dynR.U35Z` | func | `() -> (i32)` |
| 106 | `dynR.GmrN` | func | `(i32 i32) -> (i32)` |
| 107 | `dynR.RS6y` | func | `(i32) -> ()` |
| 108 | `dynR.kUvM` | func | `(i32 i32) -> (i32)` |
| 109 | `dynR.zes7` | func | `(i32) -> (i32)` |
| 110 | `dynR.pbuh` | func | `() -> (f64)` |
| 111 | `dynR.lG4F` | func | `(i32 i32) -> (i32)` |
| 112 | `dynR.PvyN` | func | `(i32) -> (i32)` |
| 113 | `dynR.vlQu` | func | `(i32 i32) -> ()` |
| 114 | `dynR.HdNr` | func | `(i32 i32) -> ()` |
| 115 | `dynR.sDMR` | func | `(i32 i32) -> ()` |
| 116 | `dynR.SoYc` | func | `(i32 f32) -> ()` |
| 117 | `dynR.Trc8` | func | `(i32 f32) -> ()` |
| 118 | `dynR.pmav` | func | `(i32 i32) -> ()` |
| 119 | `dynR.oDof` | func | `(i32 i32) -> ()` |
| 120 | `dynR.osNf` | func | `(i32 i32) -> ()` |
| 121 | `dynR.lFc3` | func | `(i32 i32) -> ()` |
| 122 | `dynR.gvrg` | func | `(i32 i32 i32) -> ()` |
| 123 | `dynR.qQN7` | func | `(i32 i32) -> (i32)` |
| 124 | `dynR.C45Z` | func | `(i32 i32) -> (i32)` |
| 125 | `dynR.F2vX` | func | `(i32 i32) -> ()` |
| 126 | `dynR.wbcb` | func | `(i32 i32) -> ()` |
| 127 | `dynR.UAmA` | func | `(i32 i32) -> ()` |
| 128 | `dynR.JlAT` | func | `(i32 i32) -> ()` |
| 129 | `dynR.gwz1` | func | `(i32 f64) -> ()` |
| 130 | `dynR.PIoZ` | func | `(i32 f64) -> ()` |
| 131 | `dynR.xRbp` | func | `(i32 i32) -> ()` |
| 132 | `dynR.pb43` | func | `(i32 i32 i32) -> ()` |
| 133 | `dynR.vXsP` | func | `(i32 i32) -> ()` |
| 134 | `dynR.Re4f` | func | `(i32 i32) -> (i32)` |
| 135 | `dynR.ofOM` | func | `(i32 i32 i32) -> ()` |
| 136 | `dynR.oPV1` | func | `(i32 i32 i32) -> ()` |
| 137 | `dynR.uuw1` | func | `(i32 i32) -> (i32)` |
| 138 | `dynR.AgLO` | func | `(i32 i32) -> (i32)` |
| 139 | `dynR.z595` | func | `(i32 i32 i32) -> ()` |
| 140 | `dynR.uJXz` | func | `(i32 i32 i32) -> ()` |
| 141 | `dynR.JAfA` | func | `(i32 i32) -> (i32)` |
| 142 | `dynR.ptkd` | func | `(i32) -> (i32)` |
| 143 | `dynR.AdrB` | func | `(i32) -> (i32)` |
| 144 | `dynR.pCha` | func | `(i32 i32) -> ()` |
| 145 | `dynR.lVqg` | func | `(i32 i32) -> ()` |
| 146 | `dynR.BqTr` | func | `(i32 i32) -> ()` |
| 147 | `dynR.Sw3L` | func | `(i32 i32) -> ()` |
| 148 | `dynR.NGj1` | func | `(i32 i32) -> ()` |
| 149 | `dynR.Yveh` | func | `(i32 i32) -> ()` |
| 150 | `dynR.Re9s` | func | `(i32 i32) -> ()` |
| 151 | `dynR.mQet` | func | `(i32 f64) -> ()` |
| 152 | `dynR.nsqb` | func | `(i32 i32) -> ()` |
| 153 | `dynR.Biw4` | func | `(i32 i32) -> ()` |
| 154 | `dynR.mkFV` | func | `(i32 i32) -> ()` |
| 155 | `dynR.AMpZ` | func | `(i32 i32) -> ()` |
| 156 | `dynR.pvVl` | func | `(i32 i32) -> ()` |
| 157 | `dynR.OlVi` | func | `(i32 i32) -> ()` |
| 158 | `dynR.yPJu` | func | `(i32 i32) -> ()` |
| 159 | `dynR.YBL4` | func | `(i32 i32) -> ()` |
| 160 | `dynR.dWcW` | func | `(i32 i32) -> ()` |
| 161 | `dynR.PKjY` | func | `(i32 i32 i32) -> ()` |
| 162 | `dynR.t6Rb` | func | `(i32 i32 i32) -> ()` |
| 163 | `dynR.UsiG` | func | `(i32 i32) -> (i32)` |
| 164 | `dynR.naeE` | func | `(i32 i32) -> ()` |
| 165 | `dynR.eAjC` | func | `(i32 i32) -> ()` |
| 166 | `dynR.sgnm` | func | `(i32 f64) -> ()` |
| 167 | `dynR.Wr2s` | func | `(i32 i32) -> ()` |
| 168 | `dynR.gpn9` | func | `(i32 i32) -> ()` |
| 169 | `dynR.nURH` | func | `(i32 i32) -> ()` |
| 170 | `dynR.Guhf` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `dynR.RXEl` | func | `(i32 i32) -> ()` |
| 172 | `dynR.mCIL` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `dynR.nids` | func | `(i32 f64) -> ()` |
| 174 | `dynR.i46a` | func | `(i32 f64) -> ()` |
| 175 | `dynR.ever` | func | `(i32 f64) -> ()` |
| 176 | `dynR.nTe2` | func | `(i32 f64) -> ()` |
| 177 | `dynR.iktj` | func | `(i32 i32) -> ()` |
| 178 | `dynR.vomt` | func | `(i32 i32) -> ()` |
| 179 | `dynR.T85d` | func | `(i32 i32) -> ()` |
| 180 | `dynR.cU12` | func | `(i32 i32) -> ()` |
| 181 | `dynR.M8rj` | func | `(i32 i32) -> ()` |
| 182 | `dynR.bjIJ` | func | `(i32 i32 i32) -> ()` |
| 183 | `dynR.rIjH` | func | `(i32 i32) -> ()` |
| 184 | `dynR.G5H9` | func | `(i32 f32) -> ()` |
| 185 | `dynR.O55d` | func | `(i32 i32) -> ()` |
| 186 | `dynR.YWCv` | func | `(i32 i32) -> ()` |
| 187 | `dynR.R03u` | func | `(i32 i32) -> ()` |
| 188 | `dynR.yzWE` | func | `(i32 i32) -> ()` |
| 189 | `dynR.JV6k` | func | `(i32 i32) -> ()` |
| 190 | `dynR.tOyF` | func | `(i32 i32) -> ()` |
| 191 | `dynR.w94j` | func | `(i32 i32) -> ()` |
| 192 | `dynR.UwAu` | func | `(i32 i32) -> ()` |
| 193 | `dynR.OQGp` | func | `(i32 i32) -> ()` |
| 194 | `dynR.LtB3` | func | `(i32 i32) -> ()` |
| 195 | `dynR.C0bf` | func | `(i32 i32) -> ()` |
| 196 | `dynR.YkWB` | func | `(i32 i32) -> ()` |
| 197 | `dynR.Ylol` | func | `(i32 i32) -> (i32)` |
| 198 | `dynR.ctSj` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `dynR.KUSX` | func | `(i32 i32) -> ()` |
| 200 | `dynR.IXvG` | func | `(i32 i32 i32) -> ()` |
| 201 | `dynR.QT1Q` | func | `(i32 i32) -> (i32)` |
| 202 | `dynR.k0xX` | func | `(i32) -> (i32)` |
| 203 | `dynR.rJu1` | func | `(i32 i32) -> ()` |
| 204 | `dynR.Wmob` | func | `(i32 i32) -> ()` |
| 205 | `dynR.RBfY` | func | `(i32 i32) -> ()` |
| 206 | `dynR.wRbj` | func | `(i32 i32) -> ()` |
| 207 | `dynR.t0Mi` | func | `(i32 i32) -> ()` |
| 208 | `dynR.ToS8` | func | `(i32 i32) -> ()` |
| 209 | `dynR.DpNS` | func | `(i32 i32) -> ()` |
| 210 | `dynR.SUAx` | func | `(i32 i32) -> ()` |
| 211 | `dynR.wj4s` | func | `(i32) -> (i32)` |
| 212 | `dynR.Vk3R` | func | `(i32 i32 i32) -> ()` |
| 213 | `dynR.fymz` | func | `(i32 i32) -> ()` |
| 214 | `dynR.DfLq` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `dynR.tATW` | func | `(i32 i32) -> ()` |
| 216 | `dynR.Vrg2` | func | `(i32) -> ()` |
| 217 | `dynR.tbYK` | func | `(i32 i32) -> ()` |
| 218 | `dynR.Wwvx` | func | `(i32) -> (i32)` |
| 219 | `dynR.fHjN` | func | `(i32 i32 i32) -> ()` |
| 220 | `dynR.cafw` | func | `(i32 i32) -> ()` |
| 221 | `dynR.XdSl` | func | `(i32 i32) -> ()` |
| 222 | `dynR.dJCd` | func | `(i32 i32) -> ()` |
| 223 | `dynR.bVD4` | func | `(i32 i32) -> ()` |
| 224 | `dynR.Ux2J` | func | `(i32 i32) -> (i32)` |
| 225 | `dynR.nY7G` | func | `(i32 i32) -> ()` |
| 226 | `dynR.lh1l` | func | `(i32 i32) -> ()` |
| 227 | `dynR.YsqN` | func | `(i32 i32) -> ()` |
| 228 | `dynR.FUdS` | func | `(i32 i32) -> ()` |
| 229 | `dynR.DTTT` | func | `(i32 i32) -> ()` |
| 230 | `dynR.sEFV` | func | `(i32 i32) -> ()` |
| 231 | `dynR.vTC0` | func | `(i32 i32) -> ()` |
| 232 | `dynR.DtJN` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `dynR.MUvE` | func | `(i32) -> (i32)` |
| 234 | `dynR.eGpo` | func | `(i32) -> ()` |
| 235 | `dynR.DCq6` | func | `(i32 f64) -> ()` |
| 236 | `dynR.PsQe` | func | `(i32 i32) -> ()` |
| 237 | `dynR.Jonk` | func | `(i32 i32) -> ()` |
| 238 | `dynR.JSa3` | func | `(i32 i32 i32) -> ()` |
| 239 | `dynR.QrET` | func | `(i32 i32) -> (i32)` |
| 240 | `dynR.rQtv` | func | `(i32 i32) -> ()` |
| 241 | `dynR.Vka3` | func | `(i32 i32) -> ()` |
| 242 | `dynR.rscz` | func | `(i32 i32) -> ()` |
| 243 | `dynR.NRm9` | func | `(i32 i32 i32) -> ()` |
| 244 | `dynR.DRSG` | func | `(i32 i32) -> ()` |
| 245 | `dynR.Pvrv` | func | `(i32 i32) -> ()` |
| 246 | `dynR.K1rP` | func | `(i32 i32) -> ()` |
| 247 | `dynR.RBYT` | func | `(i32 i32 i32) -> ()` |
| 248 | `dynR.jUPS` | func | `(i32 i32) -> ()` |
| 249 | `dynR.GSeb` | func | `(i32 i32) -> ()` |
| 250 | `dynR.Vbts` | func | `(i32 i32 i32) -> ()` |
| 251 | `dynR.yoIL` | func | `(i32 i32) -> (i32)` |
| 252 | `dynR.jbua` | func | `(i32 i32) -> ()` |
| 253 | `dynR.Do6c` | func | `(i32 i32 i32) -> ()` |
| 254 | `dynR.oIKi` | func | `(i32 i32) -> ()` |
| 255 | `dynR.io59` | func | `(i32 f64) -> ()` |
| 256 | `dynR.SHyz` | func | `(i32 i32) -> ()` |
| 257 | `dynR.F0lC` | func | `(i32 f64) -> ()` |
| 258 | `dynR.PoGs` | func | `(i32 i32 i32) -> ()` |
| 259 | `dynR.rcTR` | func | `(i32 i32) -> ()` |
| 260 | `dynR.TDWo` | func | `(i32 i32 i32) -> ()` |
| 261 | `dynR.GXko` | func | `(i32 i32) -> ()` |
| 262 | `dynR.FFwA` | func | `(i32 i32) -> ()` |
| 263 | `dynR.eFOT` | func | `(i32 i32) -> ()` |
| 264 | `dynR.iZSV` | func | `(i32 i32 i32) -> ()` |
| 265 | `dynR.Ldz9` | func | `(i32 i32) -> ()` |
| 266 | `dynR.ZOQa` | func | `(i32 i32) -> ()` |
| 267 | `dynR.Sv8a` | func | `(i32 i32) -> ()` |
| 268 | `dynR.YTcb` | func | `(i32 i32) -> ()` |
| 269 | `dynR.V93L` | func | `(i32 f32) -> ()` |
| 270 | `dynR.cgyG` | func | `(i32 f32) -> ()` |
| 271 | `dynR.Vt4Q` | func | `(i32 i32) -> ()` |
| 272 | `dynR.gyUU` | func | `(i32 i32) -> ()` |
| 273 | `dynR.bH4U` | func | `(i32 i32) -> ()` |
| 274 | `dynR.T1Ke` | func | `(i32 i32) -> ()` |
| 275 | `dynR.GuxT` | func | `(i32 i32) -> ()` |
| 276 | `dynR.zFiW` | func | `(i32 i32) -> ()` |
| 277 | `dynR.cyoG` | func | `(i32 i32) -> ()` |
| 278 | `dynR.CRno` | func | `(i32 i32) -> ()` |
| 279 | `dynR.C4QI` | func | `(i32 i32) -> ()` |
| 280 | `dynR.FYG5` | func | `(i32 i32) -> ()` |
| 281 | `dynR.a3wK` | func | `(i32 i32) -> ()` |
| 282 | `dynR.LY30` | func | `(i32 i32) -> ()` |
| 283 | `dynR.fYYW` | func | `(i32 i32) -> ()` |
| 284 | `dynR.WISN` | func | `(i32 i32) -> ()` |
| 285 | `dynR.CCif` | func | `(i32 i32) -> ()` |
| 286 | `dynR.ou2m` | func | `(i32 i32) -> ()` |
| 287 | `dynR.cvc7` | func | `(i32 i32) -> ()` |
| 288 | `dynR.qkAY` | func | `(i32 i32) -> ()` |
| 289 | `dynR.VkNb` | func | `(i32 i32 i32) -> ()` |
| 290 | `dynR.ccF4` | func | `(i32 i32 i32) -> ()` |
| 291 | `dynR.GcO7` | func | `(i32 i32) -> ()` |
| 292 | `dynR.RGP3` | func | `(i32 i32) -> ()` |
| 293 | `dynR.MwA9` | func | `(i32 i32) -> ()` |
| 294 | `dynR.CmBX` | func | `(i32 i32) -> ()` |
| 295 | `dynR.Mgjg` | func | `(i32 i32) -> ()` |
| 296 | `dynR.EuMa` | func | `(i32 i32) -> ()` |
| 297 | `dynR.rWFQ` | func | `(i32 i32) -> ()` |
| 298 | `dynR.Aa9b` | func | `(i32 i32) -> ()` |
| 299 | `dynR.qavY` | func | `(i32 i32) -> ()` |
| 300 | `dynR.QGFD` | func | `(i32 i32) -> ()` |
| 301 | `dynR.C7p2` | func | `(i32 i32) -> ()` |
| 302 | `dynR.EUBL` | func | `(i32 i32) -> (i32)` |
| 303 | `dynR.y1uJ` | func | `(i32 i32) -> ()` |
| 304 | `dynR.ujFJ` | func | `(i32 i32 i32) -> ()` |
| 305 | `dynR.rdMB` | func | `(i32 i32) -> ()` |
| 306 | `dynR.xBbl` | func | `(i32 i32) -> ()` |
| 307 | `dynR.y2uV` | func | `(i32 i32) -> ()` |
| 308 | `dynR.oOx3` | func | `(i32 i32 i32) -> ()` |
| 309 | `dynR.ck9k` | func | `(i32 i32) -> (i32)` |
| 310 | `dynR.Q1Ea` | func | `(i32 i32 i32) -> ()` |
| 311 | `dynR.oO5G` | func | `(i32 i32 i32) -> ()` |
| 312 | `dynR.YRiC` | func | `(i32 i32) -> ()` |
| 313 | `dynR.Q5aD` | func | `(i32 i32) -> ()` |
| 314 | `dynR.ibRz` | func | `(i32 i32) -> ()` |
| 315 | `dynR.D6ei` | func | `(i32 i32) -> ()` |
| 316 | `dynR.DFXt` | func | `(i32 i32) -> (i32)` |
| 317 | `dynR.AGie` | func | `(i32) -> (i32)` |
| 318 | `dynR.qOb3` | func | `(i32) -> (i32)` |
| 319 | `dynR.n9gp` | func | `(i32) -> (i32)` |
| 320 | `dynR.oPAT` | func | `(i32) -> (i32)` |
| 321 | `dynR.CuYd` | func | `(i32) -> (i32)` |
| 322 | `dynR.Z14k` | func | `(i32) -> (i32)` |
| 323 | `dynR.yaH8` | func | `(i32) -> (i32)` |
| 324 | `dynR.A154` | func | `(i32) -> (i32)` |
| 325 | `dynR.x1Xp` | func | `(i32) -> (i32)` |
| 326 | `dynR.hisM` | func | `(i32) -> (i32)` |
| 327 | `dynR.Fjrd` | func | `(i32) -> (i32)` |
| 328 | `dynR.UvRS` | func | `(i32) -> (i32)` |
| 329 | `dynR.ti4x` | func | `(i32) -> (i32)` |
| 330 | `dynR.v88u` | func | `(i32) -> (i32)` |
| 331 | `dynR.DoDP` | func | `(i32) -> (f64)` |
| 332 | `dynR.Sakq` | func | `(i32) -> (f64)` |
| 333 | `dynR.iK1Y` | func | `(i32) -> (i32)` |
| 334 | `dynR.X4hT` | func | `(i32) -> (f64)` |
| 335 | `dynR.G4Hu` | func | `(i32) -> (i32)` |
| 336 | `dynR.mmyF` | func | `(i32) -> (i32)` |
| 337 | `dynR.btLn` | func | `(i32) -> (i32)` |
| 338 | `dynR.BrNV` | func | `(i32) -> (i32)` |
| 339 | `dynR.iPQm` | func | `(i32) -> (i32)` |
| 340 | `dynR.tBBe` | func | `(i32) -> (i32)` |
| 341 | `dynR.yYO8` | func | `(i32) -> (i32)` |
| 342 | `dynR.Fh1z` | func | `(i32) -> (i32)` |
| 343 | `dynR.V4s0` | func | `(i32) -> (i32)` |
| 344 | `dynR.X87H` | func | `(i32) -> (i32)` |
| 345 | `dynR.kSYt` | func | `(i32) -> (i32)` |
| 346 | `dynR.KQq1` | func | `(i32) -> (i32)` |
| 347 | `dynR.KiiE` | func | `(i32) -> (i32)` |
| 348 | `dynR.SwLT` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `dynR.osts` | func | `() -> (i32)` |
| 350 | `dynR.FAUj` | func | `(i32 i32) -> ()` |
| 351 | `dynR.Z2NT` | func | `(i32 i32 i32) -> ()` |
| 352 | `dynR.YxyK` | func | `(i32 i32 i32) -> ()` |
| 353 | `dynR.i3Xo` | func | `(i32 i32) -> (i32)` |
| 354 | `dynR.yZjO` | func | `(i32) -> (i32)` |
| 355 | `dynR.mE72` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `dynR.Xke6` | func | `(i32) -> ()` |
| 357 | `dynR.tFun` | func | `(i32) -> (i32)` |
| 358 | `dynR.B46k` | func | `(i32 i32) -> ()` |
| 359 | `dynR.yD0p` | func | `(i32) -> (i32)` |
| 360 | `dynR.BtXj` | func | `(i32) -> (i32)` |
| 361 | `dynR.FJaP` | func | `(i32) -> (i32)` |
| 362 | `dynR.ws1L` | func | `(i32) -> (i32)` |
| 363 | `dynR.m50K` | func | `(i32) -> (i32)` |
| 364 | `dynR.iOx4` | func | `(i32 i32) -> ()` |
| 365 | `dynR.GHfy` | func | `(i32 i32) -> ()` |
| 366 | `dynR.Iz6m` | func | `(i32 i32) -> ()` |
| 367 | `dynR.Ku5Q` | func | `(i32 i32) -> ()` |
| 368 | `dynR.UUA7` | func | `(i32 i32) -> ()` |
| 369 | `dynR.tjuP` | func | `(i32 i32) -> ()` |
| 370 | `dynR.tSiK` | func | `(i32 i32) -> ()` |
| 371 | `dynR.rHwU` | func | `(i32 i32 i32) -> ()` |
| 372 | `dynR.Vhf3` | func | `(i32 i32) -> ()` |
| 373 | `dynR.UpT5` | func | `(i32 i32) -> (i32)` |
| 374 | `dynR.l1gK` | func | `(i32) -> (i32)` |
| 375 | `dynR.sNXl` | func | `(i32) -> (i32)` |
| 376 | `dynR.lQBx` | func | `(i32 i32) -> ()` |
| 377 | `dynR.sSHD` | func | `(i32) -> (i32)` |
| 378 | `dynR.yqDP` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `dynR.DLEH` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `dynR.qAQJ` | func | `(i32 i32) -> ()` |
| 381 | `dynR.pknz` | func | `(i32) -> (i32)` |
| 382 | `dynR.XE84` | func | `(i32) -> (i32)` |
| 383 | `dynR.NkPt` | func | `(i32) -> (i32)` |
| 384 | `dynR.iNKr` | func | `(i32) -> (i32)` |
| 385 | `dynR.wpYy` | func | `(i32) -> (i32)` |
| 386 | `dynR.Cri5` | func | `(i32) -> (i32)` |
| 387 | `dynR.OROl` | func | `(i32 i32) -> ()` |
| 388 | `dynR.zb7i` | func | `(i32 i32) -> (i32)` |
| 389 | `dynR.ZWhL` | func | `(i32 i32) -> (i32)` |
| 390 | `dynR.Acjg` | func | `(i32 i32) -> (i32)` |
| 391 | `dynR.sYMs` | func | `(i32 i32) -> (i32)` |
| 392 | `dynR.UvNJ` | func | `(i32 i32) -> (i32)` |
| 393 | `dynR.Axo3` | func | `(i32 i32) -> (i32)` |
| 394 | `dynR.cMIG` | func | `(f64) -> (i32)` |
| 395 | `dynR.cwZi` | func | `(i32 i32) -> (i32)` |
| 396 | `dynR.arTI` | func | `(i32 i32) -> (i32)` |

## Exports

176 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `GPxe` | func | 1013 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Z3B8` | func | 2794 | `(i32) -> (f64)` |
| `nx0O` | func | 3232 | `(i32) -> (i32)` |
| `tS33` | func | 1441 | `(i32 i32 i32 i32) -> (i32)` |
| `W5ga` | func | 3019 | `(i32 i32) -> ()` |
| `r55a` | func | 2062 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `STzX` | func | 1754 | `(i32 i32 i32 i32) -> (i32)` |
| `XNhL` | func | 713 | `(i32 i32 i32) -> (i32)` |
| `Yued` | func | 1056 | `(i32 i32) -> (i32)` |
| `esYq` | func | 3522 | `() -> (i32 i32)` |
| `Ba7e` | func | 2982 | `() -> (i32)` |
| `Ny7h` | func | 2297 | `(i32 i32 i32 i32) -> ()` |
| `cQfo` | func | 3429 | `() -> ()` |
| `idJK` | func | 2734 | `(i32 i32) -> (i32)` |
| `t75e` | func | 1944 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `beDW` | func | 2896 | `(i32) -> (i32)` |
| `zPmJ` | func | 3484 | `(i32 i32 i32) -> (i32 i32)` |
| `IfLe` | func | 3493 | `(i32 i32) -> (i32 i32)` |
| `H3yq` | func | 1874 | `(i32 i32) -> (i32)` |
| `suTo` | func | 1887 | `(i32 i32) -> ()` |
| `jAup` | func | 1030 | `(i32 i32) -> (i32)` |
| `wbMV` | func | 3496 | `(i32 i32) -> (i32 i32)` |
| `WDD6` | func | 1891 | `(i32 f64 f64 f64) -> (i32)` |
| `Cu3I` | func | 3618 | `(i32 i32 i32) -> ()` |
| `tbih` | func | 2933 | `(i32) -> (i32)` |
| `ZwU6` | func | 3297 | `(i32) -> (i32)` |
| `ZBGE` | func | 3505 | `(i32) -> (i32 i32)` |
| `i03L` | func | 2052 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hXkE` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `D1TQ` | func | 1055 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `D9Ji` | func | 2222 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `ulY2` | func | 3495 | `(i32 i32) -> (i32 i32)` |
| `Rrbe` | func | 2925 | `(i32 i32) -> (i32)` |
| `NoUu` | func | 2892 | `(i32) -> (i32)` |
| `m3Vn` | func | 2405 | `(i32 i32) -> ()` |
| `M9F9` | func | 2889 | `(i32) -> (i32)` |
| `paus` | func | 2911 | `(i32) -> (i32)` |
| `t6HE` | func | 1967 | `(i32) -> ()` |
| `dRpu` | func | 2894 | `(i32) -> (i32)` |
| `xCiS` | func | 2202 | `(i32 i32) -> ()` |
| `fvjM` | func | 3114 | `(i32 i32 i32) -> (i32)` |
| `HjR7` | func | 2575 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `v8G9` | func | 3507 | `(i32) -> (i32 i32)` |
| `cI0v` | func | 2131 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `P1LU` | func | 2999 | `(i32) -> ()` |
| `Q48r` | func | 2711 | `(i32 i32 i32 i32) -> ()` |
| `SYsQ` | func | 1829 | `(i32 i32 i32 i32) -> (i32)` |
| `dkjJ` | func | 2674 | `(i32 i32) -> ()` |
| `CGw0` | func | 1857 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RT87` | func | 3683 | `(i32) -> (i32)` |
| `a9Wq` | func | 1523 | `(i32) -> (i32)` |
| `olXq` | func | 3494 | `(i32 i32) -> (i32 i32)` |
| `WCZO` | func | 2909 | `(i32 i32 i32) -> (i32)` |
| `exCN` | func | 3096 | `(i32 i32) -> ()` |
| `btTq` | func | 3707 | `(f64) -> (f64)` |
| `SSzy` | func | 1564 | `(i32) -> ()` |
| `fxbX` | func | 3492 | `(i32 i32) -> (i32 i32)` |
| `EMWP` | func | 2366 | `(i32 f64) -> (i32)` |
| `NriP` | func | 2923 | `(i32) -> (i32)` |
| `zqmm` | func | 1107 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Jt6f` | func | 1655 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `jBgO` | func | 3450 | `(i32 i32) -> (i32)` |
| `w96G` | func | 3722 | `(i32) -> ()` |
| `f97k` | func | 2893 | `(i32) -> (i32)` |
| `q6AF` | func | 2769 | `(i32 i32) -> (i32)` |
| `PUBm` | func | 3508 | `(i32) -> (i32 i32)` |
| `zN7U` | func | 2215 | `(i32 i32) -> (i32)` |
| `viUB` | func | 2141 | `() -> (i32)` |
| `ycCb` | func | 3523 | `() -> (i32 i32)` |
| `javU` | func | 1796 | `(i32 f64) -> (f64)` |
| `RQu3` | func | 867 | `(i32 i32) -> (i32)` |
| `XmAr` | func | 1806 | `(i32 i32 i32) -> (i32)` |
| `yzJP` | func | 2981 | `(i32) -> ()` |
| `IpM3` | func | 3020 | `() -> (i32)` |
| `Ky8R` | func | 2428 | `(i32 i32) -> (i32)` |
| `uhQ9` | func | 1638 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `D3O5` | func | 1440 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `wrpl` | func | 3558 | `(i32 i32 i32) -> (i32)` |
| `Nz28` | func | 2891 | `(i32) -> (i32)` |
| `Oklq` | func | 827 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wmND` | func | 2874 | `(i32 i32) -> ()` |
| `yR5k` | func | 1707 | `(i32) -> (i32)` |
| `PnFu` | func | 3483 | `(i32 i32 i32) -> (i32 i32)` |
| `Xidv` | func | 2935 | `(i32 i32) -> ()` |
| `rPg1` | func | 1760 | `(i32 i32) -> (i32)` |
| `kQll` | func | 1632 | `(i32 f64 f64) -> (i32)` |
| `gZUy` | func | 3628 | `(i32) -> ()` |
| `aY2M` | func | 3249 | `(i32) -> (i32)` |
| `dWuO` | func | 3630 | `() -> ()` |
| `pAqH` | func | 2478 | `(i32) -> (i32)` |
| `GSyD` | func | 2170 | `(i32 i32 i32 i32) -> (i32)` |
| `KQXE` | func | 2011 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `ah6f` | func | 856 | `(i32) -> (i32)` |
| `pMqD` | func | 3586 | `() -> (i32)` |
| `eIFz` | func | 3458 | `(i32 i32 i32 i32) -> (i32)` |
| `fXqs` | func | 3484 | `(i32 i32 i32) -> (i32 i32)` |
| `X5Jo` | func | 1696 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `AXhU` | func | 1567 | `(i32 i32) -> (i32)` |
| `vsUT` | func | 2912 | `(i32) -> (i32)` |
| `o4Ha` | func | 3464 | `(i32 i32) -> ()` |
| `ItGN` | func | 2888 | `(i32) -> (f64)` |
| `ScYF` | func | 3510 | `(i32) -> (i32 i32)` |
| `tmqj` | func | 2735 | `(i32 i32) -> (i32)` |
| `qTGd` | func | 2786 | `(i32 i32 i32 i32) -> (i32)` |
| `o1Zu` | func | 3270 | `(i32) -> ()` |
| `lqcj` | func | 3549 | `(i32 i32 i32 i32) -> ()` |
| `R8FX` | func | 2914 | `(i32) -> (i32)` |
| `wWwH` | func | 3684 | `(i32) -> ()` |
| `xp32` | func | 1933 | `(i32 i32 i32 i32) -> (i32)` |
| `K41R` | func | 2736 | `(i32 i32) -> (i32)` |
| `JbLx` | func | 3484 | `(i32 i32 i32) -> (i32 i32)` |
| `XV4u` | func | 3711 | `() -> (i32)` |
| `QODW` | func | 3678 | `() -> (f64)` |
| `Q3bU` | func | 2077 | `(i32 i32) -> (i32)` |
| `Amem` | func | 2962 | `(i32 i32) -> ()` |
| `grnS` | func | 2339 | `(i32 i32) -> ()` |
| `RdYK` | func | 2932 | `(i32) -> (i32)` |
| `FoGu` | func | 2196 | `(i32 i32 f64 f64 f64) -> ()` |
| `RHjw` | func | 2733 | `(i32 i32) -> (i32)` |
| `Ulf6` | func | 1495 | `(i32 i32 i32) -> (i32)` |
| `lBEa` | func | 1777 | `(i32 i32) -> (i32)` |
| `TfFZ` | func | 3509 | `(i32) -> (i32 i32)` |
| `ynXW` | func | 2875 | `(i32) -> (i32)` |
| `I3bS` | func | 2818 | `(i32) -> (i32)` |
| `IQL8` | func | 2549 | `(i32 i32) -> (i32)` |
| `w6Zs` | func | 1631 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tPsc` | func | 3506 | `(i32) -> (i32 i32)` |
| `F3YB` | func | 3498 | `(i32 i32) -> (i32 i32)` |
| `U86o` | func | 1537 | `(i32 i32) -> (i32)` |
| `a0F4` | func | 3111 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `hDo2` | func | 2513 | `(i32 i32) -> (i32)` |
| `Ps7r` | func | 2278 | `(i32) -> (i32)` |
| `ratS` | func | 816 | `(i32 i32) -> (i32)` |
| `UQ3f` | func | 3225 | `(i32) -> (i32)` |
| `Zosm` | func | 2895 | `(i32) -> (i32)` |
| `rddC` | func | 1475 | `(i32 i32 i32) -> ()` |
| `jMvw` | func | 3260 | `(i32) -> (i32)` |
| `qkcb` | func | 1793 | `(i32 i32) -> (i32)` |
| `FsB8` | func | 1324 | `(i32 i32) -> (i32)` |
| `iUm0` | func | 2924 | `(i32 i32) -> (i32)` |
| `aQ74` | func | 1514 | `(i32) -> (i32)` |
| `BGRy` | global | 2 | `` |
| `SaCL` | func | 916 | `(i32 i32 i32) -> (i32)` |
| `ZwO6` | func | 1077 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Uh9S` | func | 2149 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Dwip` | func | 2908 | `(i32) -> ()` |
| `gvsM` | func | 3712 | `() -> (i32)` |
| `cYjo` | func | 1581 | `(i32 i32 i32) -> (i32)` |
| `irzO` | func | 2227 | `(i32) -> ()` |
| `EhL3` | func | 2890 | `(i32) -> (i32)` |
| `moJf` | func | 2641 | `(i32 i32) -> ()` |
| `EIqW` | func | 3497 | `(i32 i32) -> (i32 i32)` |
| `gRHm` | func | 3484 | `(i32 i32 i32) -> (i32 i32)` |
| `wpmm` | func | 2501 | `(i32 f64) -> (i32)` |
| `NpFk` | func | 2934 | `(i32) -> (i32)` |
| `cFpN` | func | 2839 | `(i32) -> (i32)` |
| `bEzl` | global | 1 | `` |
| `pitI` | func | 2897 | `(i32) -> (i32)` |
| `sJgM` | func | 1325 | `(i32 i32) -> ()` |
| `pK4x` | func | 2383 | `(i32 f64 f64 f64) -> (i32)` |
| `M5MM` | func | 2704 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `u4Kc` | func | 1727 | `(i32 i32 i32 i32) -> ()` |
| `bg9Q` | func | 1660 | `(i32 i32) -> (i32)` |
| `kJpa` | func | 2913 | `(i32 i32) -> ()` |
| `H5ng` | func | 770 | `(i32 i32) -> (i32)` |
| `Miup` | func | 3524 | `() -> (i32 i32)` |
| `Vvq7` | func | 1702 | `() -> (i32)` |
| `ASGf` | func | 896 | `(i32 i32 i32 i32) -> (i32)` |
| `v0rJ` | func | 555 | `(i32 f64 i32) -> (i32)` |
| `f10o` | func | 1794 | `(i32 i32) -> (i32)` |
| `EpHi` | func | 2296 | `(i32) -> (i32)` |
| `vI0e` | func | 2642 | `(i32 f64) -> (i32)` |
| `eiq6` | func | 1746 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Hz64` | func | 2907 | `(i32 i32) -> ()` |
| `Sqpm` | func | 3560 | `(i32 i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 895 · max 895
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2557184, `i32` = i32.const 2558148

## Functions

- 3,328 bodies · 4,644,415 code bytes · avg 1.4 KB
- instruction scan: 3,328 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 182 |
| <= 64 bytes | 118 |
| <= 128 bytes | 292 |
| <= 256 bytes | 433 |
| <= 512 bytes | 768 |
| <= 1024 bytes | 683 |
| <= 2048 bytes | 471 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 109 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,303 | 90,186 | local.get×26560, i32.const×9934, i32.load×5681, local.set×4939, local.tee×4655 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 108,559 | 52,415 | local.get×14813, i32.const×6178, i32.add×3116, local.set×2977, i32.load×2908 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 181 | 102,223 | 45,463 | local.get×13706, i32.const×5597, local.set×2488, i32.load×2122, i32.add×2077 |
| 3 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 4 | `(i32 i32) -> ()` | 104 | 34,286 | 15,796 | local.get×4386, i32.const×1522, local.set×936, local.tee×840, i32.load×793 |
| 5 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,078 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 72 | 28,289 | 13,644 | local.get×3641, i32.const×1869, local.set×702, br_if×625, i32.load×578 |
| 8 | `(i32 i32) -> ()` | 92 | 25,544 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 21,806 | 10,327 | local.get×2500, i32.load×1212, i32.const×1098, local.tee×1028, end×775 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 13 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,529 | 9,202 | local.get×3411, i32.const×1069, i64.store×976, i32.store×710, i64.const×578 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 38 | `(i32 i32 i32 i32) -> (i32)` | 176 | 36,637 | 16,348 | local.get×4657, i32.const×1815, local.set×896, br_if×808, i32.load×789 |
| 55 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,515 | 14,819 | local.get×4256, i32.const×2105, local.set×850, i32.add×849, i32.load×662 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 222 | `(i32 i32) -> ()` | 10 | 36,471 | 17,617 | local.get×6249, i32.load×1725, i32.const×1303, end×1118, i32.add×997 |
| 245 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 812 | `(i32 i32 i32 i32) -> ()` | 73 | 31,282 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1037 | `(i32 i32) -> (i32)` | 70 | 24,971 | 9,925 | local.get×3031, i32.const×1246, i64.store×633, local.set×492, i32.load×441 |
| 1818 | `(i32 i32) -> (i32)` | 178 | 54,647 | 19,745 | local.get×6604, i32.const×2533, i64.store×1978, i64.const×1097, i64.load×1096 |
| 2267 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2965 | `(i32 i32) -> ()` | 404 | 144,253 | 64,823 | local.get×18594, i32.const×8104, local.set×3861, i32.load×3157, end×2814 |
| 3268 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3291 | `(i32 i32) -> ()` | 146 | 34,286 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4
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
| `local.get` | 621,591 |
| `i32.const` | 262,277 |
| `local.tee` | 113,474 |
| `local.set` | 109,544 |
| `i32.load` | 105,361 |
| `i32.add` | 99,506 |
| `end` | 90,876 |
| `br_if` | 73,489 |
| `i32.store` | 52,897 |
| `block` | 42,507 |
| `i64.store` | 38,121 |
| `i64.const` | 36,112 |
| `call` | 34,974 |
| `if` | 34,907 |
| `i64.load` | 28,168 |
| `i32.sub` | 27,757 |
| `br` | 26,555 |
| `i32.eqz` | 22,179 |
| `select` | 19,885 |
| `i32.and` | 19,035 |
| `i32.load8_u` | 18,920 |
| `i32.ne` | 18,294 |
| `i32.shl` | 18,248 |
| `i32.eq` | 16,064 |
| `i32.store8` | 15,230 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,328/3,328 (degraded: 0)
