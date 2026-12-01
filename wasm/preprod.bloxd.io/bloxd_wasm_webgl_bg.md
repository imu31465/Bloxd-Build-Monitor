# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `pvr3rl.a3e107be` · analyzed 2026-12-02T00:22:27+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.0a2106a0f7aa8bd7521e.wasm
> 5,936,049 bytes (5.7 MB) · sha256 `80ea3729d43beec0…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,845,950 → 5,936,049 bytes (+90,099)
- defined functions 3,070 → 3,104
- imported functions 304 → 305
- code bytes 4,277,678 → 4,357,048
- data bytes 1,515,840 → 1,526,411
- name-section module id `8037af48b51d7614.11359` → `4955882e10e75658.11404`
- import signatures: +1 × `(i32 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusSte`; `bloxdFragmentBlockPositionposition: vec3f, normal: vec3fblox`
- removed embedded strings: `                                                            `; `UV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_REFLECTION_L`; `opacityzIndexoverlayColourcanAttackcanSeeinteractablelockHea`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,104 / 305 |
| Exports / imports | 169 / 306 |
| Code bytes (function bodies) | 4,357,048 (4.2 MB) |
| Total local variables | 33,565 |
| Instructions (scanable bodies) | 2,043,447 |
| Data segments / bytes | 4,390 / 1,526,411 |
| Element segments / entries | 1 / 773 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `4955882e10e75658.11404` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,588 | 186 |
| 2 | import | 3,678 | 306 |
| 3 | function | 3,164 | 3104 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,553 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,362,760 | 3104 |
| 11 | data | 1,561,849 | 4390 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

306 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `EVM0.ABeR` | memory | `[128..14648]` |
| 0 | `EVM0.LXn5` | func | `(i32) -> (f64)` |
| 1 | `EVM0.aYmS` | func | `() -> (i32)` |
| 2 | `EVM0.dpQK` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `EVM0.wPyf` | func | `(i32) -> ()` |
| 4 | `EVM0.x8BJ` | func | `(i32 i32) -> (i32)` |
| 5 | `EVM0.i3DB` | func | `(i32) -> (i32)` |
| 6 | `EVM0.Ap5A` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `EVM0.dMxj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `EVM0.uZTX` | func | `(i32) -> (i32)` |
| 9 | `EVM0.DpRB` | func | `(i32 i32) -> ()` |
| 10 | `EVM0.psV6` | func | `(i32 i32) -> ()` |
| 11 | `EVM0.W3LR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `EVM0.sd7X` | func | `(i32 i32) -> (i32)` |
| 13 | `EVM0.O3SP` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `EVM0.cVt6` | func | `(i32) -> (i32)` |
| 15 | `EVM0.ipFX` | func | `(i32 i32) -> (i32)` |
| 16 | `EVM0.zQ4Z` | func | `(i32 i32) -> (i32)` |
| 17 | `EVM0.j2Tr` | func | `(i32 i32) -> ()` |
| 18 | `EVM0.IpKZ` | func | `(i32) -> (i32)` |
| 19 | `EVM0.XnZT` | func | `(i32) -> (i32)` |
| 20 | `EVM0.Pb4h` | func | `(i32) -> (i32)` |
| 21 | `EVM0.E78M` | func | `(i32) -> ()` |
| 22 | `EVM0.uJ89` | func | `(i32 i32) -> ()` |
| 23 | `EVM0.M0uO` | func | `(i32 i32) -> ()` |
| 24 | `EVM0.ymYs` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `EVM0.SXTf` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `EVM0.wF0i` | func | `(i32 i32) -> (i32)` |
| 27 | `EVM0.AVoL` | func | `(i32 i32) -> ()` |
| 28 | `EVM0.dRhr` | func | `(i32 i32) -> (i32)` |
| 29 | `EVM0.jeX1` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `EVM0.ygb9` | func | `(i32) -> (i32)` |
| 31 | `EVM0.zDqi` | func | `() -> (f64)` |
| 32 | `EVM0.YHUS` | func | `(i32 i32) -> ()` |
| 33 | `EVM0.oB8F` | func | `(i32) -> ()` |
| 34 | `EVM0.qqOK` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `EVM0.NbrL` | func | `(i32) -> (i32)` |
| 36 | `EVM0.J6q1` | func | `(i32) -> (i32)` |
| 37 | `EVM0.lUL9` | func | `(i32) -> (i32)` |
| 38 | `EVM0.nrpi` | func | `(i32 i32) -> (i32)` |
| 39 | `EVM0.r5Ir` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `EVM0.SMog` | func | `(i32) -> (i32)` |
| 41 | `EVM0.ix3R` | func | `(i32 i32) -> ()` |
| 42 | `EVM0.kf45` | func | `(i32 i32) -> (i32)` |
| 43 | `EVM0.Vb5T` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `EVM0.cUmn` | func | `(i32) -> (i32)` |
| 45 | `EVM0.vcks` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `EVM0.S2RO` | func | `(i32) -> (i32)` |
| 47 | `EVM0.G4sR` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `EVM0.oH42` | func | `(i32) -> (i32)` |
| 49 | `EVM0.eumK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 50 | `EVM0.aENp` | func | `(i32 i32 i32) -> ()` |
| 51 | `EVM0.GpEF` | func | `(i32 i32 i32) -> ()` |
| 52 | `EVM0.amr2` | func | `(i32 i32 i32) -> ()` |
| 53 | `EVM0.r6gW` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `EVM0.qKk7` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `EVM0.mIZ3` | func | `(i32 i32) -> ()` |
| 56 | `EVM0.Gidr` | func | `(i32 i32) -> ()` |
| 57 | `EVM0.mKF6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `EVM0.iYcU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `EVM0.T1dT` | func | `(i32 f32 f32) -> ()` |
| 60 | `EVM0.WGgr` | func | `(i32 f32 f32) -> ()` |
| 61 | `EVM0.DJQf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `EVM0.nvEO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `EVM0.NcMY` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `EVM0.qHme` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `EVM0.TPxN` | func | `(i32 i32 i32) -> ()` |
| 66 | `EVM0.D5gN` | func | `(i32 i32 i32) -> ()` |
| 67 | `EVM0.DcF6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `EVM0.SxW8` | func | `(i32 i32 i32) -> ()` |
| 69 | `EVM0.wX4y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `EVM0.aOQh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `EVM0.VGiN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `EVM0.u7C3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `EVM0.WrOn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `EVM0.CA8z` | func | `(i32) -> (i32)` |
| 75 | `EVM0.zk8w` | func | `(i32) -> ()` |
| 76 | `EVM0.oYev` | func | `(i32) -> ()` |
| 77 | `EVM0.cfa5` | func | `(i32) -> ()` |
| 78 | `EVM0.Xnmd` | func | `(i32) -> (i32)` |
| 79 | `EVM0.ji9g` | func | `(i32 i32) -> (i32)` |
| 80 | `EVM0.RObv` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `EVM0.zwEk` | func | `(i32 i32 i32) -> ()` |
| 82 | `EVM0.wks6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `EVM0.XiAQ` | func | `() -> (f64)` |
| 84 | `EVM0.ZLzv` | func | `() -> (f64)` |
| 85 | `EVM0.Nv8y` | func | `(i32 i32) -> ()` |
| 86 | `EVM0.OjJN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `EVM0.u39s` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `EVM0.AIPg` | func | `(i32 i32 i32) -> ()` |
| 89 | `EVM0.wuWi` | func | `(i32 i32 i32) -> ()` |
| 90 | `EVM0.aXlN` | func | `(i32 i32) -> ()` |
| 91 | `EVM0.Tlur` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `EVM0.RnAr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `EVM0.LkAW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `EVM0.eZjz` | func | `(i32 i32) -> ()` |
| 95 | `EVM0.vb0c` | func | `(i32 i32) -> ()` |
| 96 | `EVM0.R2jF` | func | `(i32) -> (i32)` |
| 97 | `EVM0.hAoi` | func | `(i32 i32 i32) -> ()` |
| 98 | `EVM0.V4i5` | func | `(i32 i32 i32) -> ()` |
| 99 | `EVM0.yvLb` | func | `(i32) -> (i32)` |
| 100 | `EVM0.rlda` | func | `(i32) -> (i32)` |
| 101 | `EVM0.dAsh` | func | `(i32 i32) -> ()` |
| 102 | `EVM0.kS0o` | func | `(i32 i32) -> ()` |
| 103 | `EVM0.bdh2` | func | `(i32 i32) -> ()` |
| 104 | `EVM0.jUxa` | func | `(i32 i32) -> ()` |
| 105 | `EVM0.uBAO` | func | `(i32 i32 i32) -> ()` |
| 106 | `EVM0.vJ0x` | func | `(i32 i32 i32) -> ()` |
| 107 | `EVM0.YbgR` | func | `(i32 i32 f32) -> ()` |
| 108 | `EVM0.Mkb7` | func | `(i32 i32 f32) -> ()` |
| 109 | `EVM0.u8M9` | func | `(i32 i32 i32) -> ()` |
| 110 | `EVM0.EXJy` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `EVM0.bt1V` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `EVM0.A523` | func | `(i32 i32) -> ()` |
| 113 | `EVM0.oVyl` | func | `(i32 i32) -> ()` |
| 114 | `EVM0.flLd` | func | `(i32 i32) -> ()` |
| 115 | `EVM0.zeJk` | func | `(i32 i32) -> ()` |
| 116 | `EVM0.ySWo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `EVM0.NpG8` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `EVM0.oh11` | func | `(i32 i32 i32) -> ()` |
| 119 | `EVM0.a1Wa` | func | `(i32 i32 i32) -> ()` |
| 120 | `EVM0.X78v` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `EVM0.KMCR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `EVM0.njF1` | func | `(i32 i32) -> ()` |
| 123 | `EVM0.OpDu` | func | `(i32 i32) -> ()` |
| 124 | `EVM0.tj00` | func | `(i32 i32) -> (i32)` |
| 125 | `EVM0.JDdk` | func | `(i32 i32) -> (i32)` |
| 126 | `EVM0.Cml1` | func | `(i32 i32) -> ()` |
| 127 | `EVM0.OQqc` | func | `(i32 i32) -> ()` |
| 128 | `EVM0.NPxX` | func | `(i32) -> (i32)` |
| 129 | `EVM0.Xq5s` | func | `(i32 i32) -> ()` |
| 130 | `EVM0.i1iX` | func | `(i32 i32) -> ()` |
| 131 | `EVM0.wf5x` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `EVM0.HUU7` | func | `(i32 i32 i32) -> ()` |
| 133 | `EVM0.Idre` | func | `(i32 i32 i32) -> ()` |
| 134 | `EVM0.oiql` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `EVM0.Frv6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `EVM0.e1M0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `EVM0.C7cz` | func | `(i32 i32 i32) -> ()` |
| 138 | `EVM0.zDY0` | func | `(i32 i32 i32) -> ()` |
| 139 | `EVM0.P6Cu` | func | `(i32) -> ()` |
| 140 | `EVM0.tmxZ` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `EVM0.UXA6` | func | `(i32 i32 i32) -> ()` |
| 142 | `EVM0.dEj5` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `EVM0.tuit` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `EVM0.fb8M` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `EVM0.ZdFL` | func | `(i32 i32) -> ()` |
| 146 | `EVM0.NStF` | func | `(i32) -> (i32)` |
| 147 | `EVM0.ADSi` | func | `(i32 i32) -> ()` |
| 148 | `EVM0.alM7` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `EVM0.qyVk` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `EVM0.B150` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `EVM0.u2r8` | func | `(i32 i32) -> ()` |
| 152 | `EVM0.e6ji` | func | `(i32 i32) -> ()` |
| 153 | `EVM0.UwzJ` | func | `(i32 i32) -> ()` |
| 154 | `EVM0.LyjM` | func | `(i32 i32) -> ()` |
| 155 | `EVM0.IBm5` | func | `(i32) -> (i32)` |
| 156 | `EVM0.fAi5` | func | `(i32) -> (i32)` |
| 157 | `EVM0.XHao` | func | `(i32) -> (i32)` |
| 158 | `EVM0.SnkS` | func | `(i32) -> (i32)` |
| 159 | `EVM0.epjW` | func | `(i32) -> (i32)` |
| 160 | `EVM0.uWM9` | func | `() -> (i32)` |
| 161 | `EVM0.cT6O` | func | `() -> (i32)` |
| 162 | `EVM0.aSdJ` | func | `() -> (i32)` |
| 163 | `EVM0.nP7W` | func | `() -> (i32)` |
| 164 | `EVM0.rJpB` | func | `(i32 i32) -> (i32)` |
| 165 | `EVM0.frok` | func | `(i32) -> ()` |
| 166 | `EVM0.X5gb` | func | `(i32) -> (i32)` |
| 167 | `EVM0.GipA` | func | `(i32) -> (i32)` |
| 168 | `EVM0.JMHv` | func | `(i32 i32) -> ()` |
| 169 | `EVM0.xFCl` | func | `(i32) -> (i32)` |
| 170 | `EVM0.CZtj` | func | `(i32 i32) -> ()` |
| 171 | `EVM0.ntM5` | func | `(i32) -> (i32)` |
| 172 | `EVM0.scIG` | func | `(i32) -> (i32)` |
| 173 | `EVM0.Iv58` | func | `(i32) -> ()` |
| 174 | `EVM0.qesO` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `EVM0.RRmW` | func | `(i32) -> (i32)` |
| 176 | `EVM0.Ngjy` | func | `(i32) -> (i32)` |
| 177 | `EVM0.N5WW` | func | `(i32 i32) -> (i32)` |
| 178 | `EVM0.odlG` | func | `(i32) -> ()` |
| 179 | `EVM0.u6LY` | func | `() -> (i32)` |
| 180 | `EVM0.LZL4` | func | `(i32 i32) -> (i32)` |
| 181 | `EVM0.OviW` | func | `(i32 i32) -> ()` |
| 182 | `EVM0.GZOH` | func | `(i32 i32) -> ()` |
| 183 | `EVM0.GIqC` | func | `(i32) -> (i32)` |
| 184 | `EVM0.dyAs` | func | `(i32 i32) -> (i32)` |
| 185 | `EVM0.DDZ1` | func | `(i32) -> ()` |
| 186 | `EVM0.CpWG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `EVM0.r4yz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `EVM0.U0mC` | func | `(i32 i32) -> ()` |
| 189 | `EVM0.dSxg` | func | `(i32 i32) -> ()` |
| 190 | `EVM0.oHyr` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `EVM0.GK9V` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `EVM0.CaZm` | func | `(i32 f32) -> ()` |
| 193 | `EVM0.idgN` | func | `(i32 f32) -> ()` |
| 194 | `EVM0.dP64` | func | `(i32 i32) -> ()` |
| 195 | `EVM0.HC1k` | func | `(i32 i32) -> ()` |
| 196 | `EVM0.GUxU` | func | `(i32) -> (i32)` |
| 197 | `EVM0.RKC8` | func | `(i32) -> (i32)` |
| 198 | `EVM0.C36h` | func | `(i32) -> (i32)` |
| 199 | `EVM0.Wsup` | func | `(i32) -> (i32)` |
| 200 | `EVM0.vvoU` | func | `(i32 i32 i32) -> ()` |
| 201 | `EVM0.gwnU` | func | `(i32 i32 i32) -> ()` |
| 202 | `EVM0.GiQK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `EVM0.yfi2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `EVM0.VmlI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `EVM0.hVY9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `EVM0.v1mC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `EVM0.X6N1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `EVM0.kcTs` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `EVM0.dIJo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `EVM0.KBjT` | func | `(i32) -> (i32)` |
| 211 | `EVM0.RimS` | func | `(i32) -> (i32)` |
| 212 | `EVM0.oUJe` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `EVM0.U5Tx` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `EVM0.G4g1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `EVM0.IeFM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `EVM0.MUaF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `EVM0.mo9Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `EVM0.vwLr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `EVM0.hBkd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `EVM0.I1hW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `EVM0.m2TE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `EVM0.yYEg` | func | `(i32 i32 i32) -> ()` |
| 223 | `EVM0.lHvd` | func | `(i32 i32 i32) -> ()` |
| 224 | `EVM0.ENR2` | func | `(i32 i32) -> ()` |
| 225 | `EVM0.fEWF` | func | `(i32 i32) -> ()` |
| 226 | `EVM0.o3bj` | func | `(i32 i32) -> ()` |
| 227 | `EVM0.lNUF` | func | `(i32 i32) -> ()` |
| 228 | `EVM0.nzMU` | func | `(i32 i32) -> ()` |
| 229 | `EVM0.JpM4` | func | `(i32 i32) -> ()` |
| 230 | `EVM0.MZof` | func | `(i32 f32 f32) -> ()` |
| 231 | `EVM0.dvQJ` | func | `(i32 f32 f32) -> ()` |
| 232 | `EVM0.HvIy` | func | `(i32 i32) -> ()` |
| 233 | `EVM0.AAaa` | func | `(i32 i32) -> ()` |
| 234 | `EVM0.UKWB` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `EVM0.Wz0m` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `EVM0.JCyT` | func | `(i32 i32 i32) -> ()` |
| 237 | `EVM0.YI0J` | func | `(i32) -> (i32)` |
| 238 | `EVM0.MENL` | func | `(i32) -> (i32)` |
| 239 | `EVM0.dqDl` | func | `(i32 i32) -> ()` |
| 240 | `EVM0.pf0n` | func | `(i32 i32) -> ()` |
| 241 | `EVM0.Vo0o` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `EVM0.VIMw` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `EVM0.LgLR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `EVM0.Ua3O` | func | `(i32 i32 i32) -> ()` |
| 245 | `EVM0.vU77` | func | `(i32 i32 i32) -> ()` |
| 246 | `EVM0.VpRv` | func | `(i32 i32 i32) -> ()` |
| 247 | `EVM0.YVmx` | func | `(i32 i32 i32) -> ()` |
| 248 | `EVM0.yKi5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `EVM0.KwTF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `EVM0.RPdy` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `EVM0.cQq0` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `EVM0.gQaR` | func | `(i32) -> (i32)` |
| 253 | `EVM0.hQ13` | func | `(i32) -> (i32)` |
| 254 | `EVM0.ok1M` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `EVM0.cxJO` | func | `(i32 i32) -> ()` |
| 256 | `EVM0.haRH` | func | `(i32 i32) -> ()` |
| 257 | `EVM0.feVi` | func | `(i32 i32) -> (i32)` |
| 258 | `EVM0.QEEo` | func | `(i32 i32) -> (i32)` |
| 259 | `EVM0.GclD` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `EVM0.LURw` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `EVM0.beeO` | func | `(i32 i32) -> ()` |
| 262 | `EVM0.G4Ox` | func | `(i32 i32) -> ()` |
| 263 | `EVM0.Lcql` | func | `(i32) -> (i32)` |
| 264 | `EVM0.NA6R` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `EVM0.Ndyb` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `EVM0.UFMm` | func | `(i32) -> ()` |
| 267 | `EVM0.HNQE` | func | `(i32 i32) -> ()` |
| 268 | `EVM0.rpHL` | func | `(i32 i32) -> ()` |
| 269 | `EVM0.flpP` | func | `(i32 i32) -> ()` |
| 270 | `EVM0.PQB5` | func | `(i32 i32) -> ()` |
| 271 | `EVM0.d7cZ` | func | `(i32 i32) -> ()` |
| 272 | `EVM0.UTGw` | func | `(i32 i32) -> ()` |
| 273 | `EVM0.Obth` | func | `(i32 i32) -> ()` |
| 274 | `EVM0.z1JJ` | func | `(i32 i32) -> ()` |
| 275 | `EVM0.m36F` | func | `(i32) -> (i32)` |
| 276 | `EVM0.ehjN` | func | `(i32) -> (i32)` |
| 277 | `EVM0.dSt2` | func | `(i32) -> (i32)` |
| 278 | `EVM0.PFuI` | func | `(i32) -> (i32)` |
| 279 | `EVM0.LOWT` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `EVM0.GUFS` | func | `(i32) -> ()` |
| 281 | `EVM0.x2nL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `EVM0.AN64` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `EVM0.taWG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `EVM0.OwdU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `EVM0.THIC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `EVM0.BEUs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `EVM0.bKlY` | func | `(i32) -> (i32)` |
| 288 | `EVM0.Aetu` | func | `(i32) -> (i32)` |
| 289 | `EVM0.OHuV` | func | `(i32 i32) -> ()` |
| 290 | `EVM0.bP9E` | func | `(i32) -> ()` |
| 291 | `EVM0.Frqi` | func | `(i32 i32) -> ()` |
| 292 | `EVM0.lxHE` | func | `(i32) -> (i32)` |
| 293 | `EVM0.HTro` | func | `(i32 i32 i32 i32) -> ()` |
| 294 | `EVM0.avHE` | func | `(i32 i32) -> (i32)` |
| 295 | `EVM0.R8mi` | func | `(i32 i32) -> (i32)` |
| 296 | `EVM0.Z2ky` | func | `(i32 i32) -> (i32)` |
| 297 | `EVM0.sCal` | func | `(f64) -> (i32)` |
| 298 | `EVM0.ypxm` | func | `(i32 i32) -> (i32)` |
| 299 | `EVM0.gZNf` | func | `(i32 i32) -> (i32)` |
| 300 | `EVM0.ZjnS` | func | `(i32 i32) -> (i32)` |
| 301 | `EVM0.zGPo` | func | `(i32 i32) -> (i32)` |
| 302 | `EVM0.dLi3` | func | `(i32 i32) -> (i32)` |
| 303 | `EVM0.QkDS` | func | `(i32 i32) -> (i32)` |
| 304 | `EVM0.VHXn` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `J0W8` | func | 1956 | `(i32 i32 i32 i32) -> (i32)` |
| `jVjd` | func | 2968 | `(i32) -> (i32)` |
| `roIS` | func | 3228 | `() -> (i32 i32)` |
| `SlMq` | func | 3204 | `(i32 i32) -> (i32 i32)` |
| `Nbes` | func | 2980 | `(i32) -> (i32)` |
| `g97R` | func | 1560 | `(i32 i32 i32 i32) -> ()` |
| `tNWO` | func | 945 | `(i32 i32) -> (i32)` |
| `GAaw` | func | 3202 | `(i32 i32) -> (i32 i32)` |
| `P1yr` | func | 3214 | `(i32) -> (i32 i32)` |
| `UL93` | func | 2646 | `(i32) -> (i32)` |
| `KSBI` | func | 757 | `(i32 i32) -> (i32)` |
| `dntC` | func | 944 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wrQ4` | func | 1694 | `(i32 f64 f64 f64) -> (i32)` |
| `xU8x` | func | 2668 | `(i32) -> (i32)` |
| `GoC8` | func | 795 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `XIRz` | func | 748 | `(f64) -> (f64)` |
| `jOXD` | func | 2644 | `(i32) -> (i32)` |
| `jedj` | func | 1997 | `(i32 i32) -> (i32)` |
| `wj6Y` | func | 1978 | `(i32 i32 f64 f64 f64) -> ()` |
| `S9fQ` | func | 3200 | `(i32 i32) -> (i32 i32)` |
| `hKtV` | func | 2543 | `(i32 i32 i32 i32) -> (i32)` |
| `ODYh` | func | 2409 | `(i32 f64) -> (i32)` |
| `z6Jt` | func | 2514 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `xl6M` | func | 2116 | `(i32 i32) -> ()` |
| `CovQ` | func | 905 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ybfN` | func | 1301 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `nYDn` | func | 3373 | `(i32) -> ()` |
| `BSXV` | func | 1180 | `(i32 i32) -> (i32)` |
| `rlaR` | func | 1295 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `I0uB` | func | 2495 | `(i32 i32) -> (i32)` |
| `SM4w` | func | 3217 | `(i32) -> (i32 i32)` |
| `AUIF` | func | 2324 | `(i32 i32) -> (i32)` |
| `HMRO` | func | 3316 | `(i32 i32 i32) -> ()` |
| `Gfb7` | func | 2654 | `(i32 i32) -> ()` |
| `Gz2U` | func | 1854 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TgTX` | func | 812 | `(i32 i32 i32) -> (i32)` |
| `bUmD` | func | 3141 | `() -> ()` |
| `CQPk` | func | 2677 | `(i32) -> (i32)` |
| `rwLv` | func | 2658 | `(i32) -> (i32)` |
| `k4Ip` | func | 1344 | `(i32 i32 i32) -> (i32)` |
| `FGob` | func | 2638 | `(i32) -> (f64)` |
| `qUUm` | func | 1588 | `(i32 i32) -> (i32)` |
| `mBkE` | func | 2204 | `(i32 i32) -> (i32)` |
| `Cxy5` | func | 1867 | `(i32 i32) -> (i32)` |
| `Dzj0` | func | 1181 | `(i32 i32) -> ()` |
| `lkQY` | func | 1579 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `l46J` | func | 790 | `(i32) -> (i32)` |
| `tBd0` | func | 1534 | `() -> (i32)` |
| `ybra` | func | 2660 | `(i32) -> (i32)` |
| `ERY7` | func | 1529 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `A3ki` | func | 1365 | `(i32) -> (i32)` |
| `VPWJ` | func | 3213 | `(i32) -> (i32 i32)` |
| `T2c4` | func | 3229 | `() -> (i32 i32)` |
| `qwpP` | func | 2670 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `cAip` | func | 1479 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `brIG` | func | 2728 | `() -> (i32)` |
| `KcHB` | func | 2669 | `(i32 i32) -> (i32)` |
| `bto1` | func | 1731 | `(i32 i32 i32 i32) -> (i32)` |
| `K0UT` | func | 2625 | `(i32) -> (i32)` |
| `bQwq` | func | 3230 | `() -> (i32 i32)` |
| `Tztz` | func | 1764 | `(i32) -> ()` |
| `uHn4` | func | 1506 | `(i32 i32) -> (i32)` |
| `H1lO` | func | 3323 | `() -> ()` |
| `CCaw` | func | 2468 | `(i32 i32 i32 i32) -> ()` |
| `LGPc` | func | 3329 | `(i32) -> ()` |
| `inUE` | func | 3216 | `(i32) -> (i32 i32)` |
| `j1Os` | func | 2177 | `(i32 i32) -> ()` |
| `Qbd9` | func | 1401 | `(i32) -> ()` |
| `mWtA` | func | 2647 | `(i32) -> (i32)` |
| `wnIz` | func | 2440 | `(i32 i32) -> ()` |
| `vlI9` | func | 3198 | `(i32 i32) -> (i32 i32)` |
| `CjXc` | func | 2765 | `() -> (i32)` |
| `Tufc` | func | 656 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RFv8` | func | 2292 | `(i32 i32) -> (i32)` |
| `aSOW` | func | 2012 | `(i32) -> ()` |
| `xSU7` | func | 1848 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nvfS` | func | 2640 | `(i32) -> (i32)` |
| `QpHM` | func | 607 | `(i32 i32 i32) -> (i32)` |
| `mSDu` | func | 3193 | `(i32 i32 i32) -> (i32 i32)` |
| `NGYr` | func | 2256 | `(i32) -> (i32)` |
| `tDtG` | func | 967 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `lqXF` | func | 713 | `(i32 i32) -> (i32)` |
| `j7zj` | func | 2573 | `(i32) -> (i32)` |
| `rDRR` | func | 3372 | `(i32) -> (i32)` |
| `Nam0` | func | 1324 | `(i32 i32) -> (i32)` |
| `eXwL` | func | 2991 | `(i32) -> ()` |
| `qKIB` | func | 2078 | `(i32 i32 i32 i32) -> ()` |
| `M7Oj` | func | 2956 | `(i32) -> (i32)` |
| `wGVU` | func | 2143 | `(i32 f64) -> (i32)` |
| `RshC` | func | 2678 | `(i32) -> (i32)` |
| `VeO7` | func | 1350 | `(i32 i32 i32) -> ()` |
| `epPd` | func | 2492 | `(i32 i32) -> (i32)` |
| `D2Xa` | func | 1628 | `(i32 i32 i32) -> (i32)` |
| `KKca` | func | 2845 | `(i32 i32) -> ()` |
| `HUcQ` | func | 2764 | `(i32 i32) -> ()` |
| `Wlqz` | func | 1413 | `(i32 i32) -> (i32)` |
| `AVtg` | global | 1 | `` |
| `Cf7T` | func | 1296 | `(i32 i32 i32 i32) -> (i32)` |
| `mEvN` | func | 724 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MRvx` | func | 3368 | `() -> (f64)` |
| `IvTp` | func | 2713 | `(i32 i32) -> ()` |
| `sFWp` | func | 3397 | `() -> (i32)` |
| `Et4B` | func | 2639 | `(i32) -> (i32)` |
| `yei9` | func | 2655 | `(i32) -> ()` |
| `S64u` | global | 2 | `` |
| `XIUg` | func | 1485 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `a5dj` | func | 1613 | `(i32 i32) -> (i32)` |
| `d4fB` | func | 2077 | `(i32) -> (i32)` |
| `sjWT` | func | 2058 | `(i32) -> (i32)` |
| `Lrdm` | func | 2727 | `(i32) -> ()` |
| `S3Qq` | func | 2641 | `(i32) -> (i32)` |
| `HDx1` | func | 458 | `(i32 f64 i32) -> (i32)` |
| `Lg9K` | func | 1372 | `(i32) -> (i32)` |
| `i6A5` | func | 1601 | `(i32 i32) -> (i32)` |
| `F9lq` | func | 2645 | `(i32) -> (i32)` |
| `l2iL` | func | 2948 | `(i32) -> (i32)` |
| `LYEq` | func | 3252 | `(i32 i32 i32 i32) -> ()` |
| `NsjW` | func | 2744 | `(i32) -> ()` |
| `BcAI` | func | 670 | `(i32 i32) -> (i32)` |
| `vI9x` | func | 3212 | `(i32) -> (i32 i32)` |
| `srsj` | func | 1690 | `(i32 i32) -> ()` |
| `eymR` | func | 3260 | `(i32 i32 i32) -> ()` |
| `AIBp` | func | 2834 | `(i32 i32) -> ()` |
| `ZS9i` | func | 2160 | `(i32 f64 f64 f64) -> (i32)` |
| `nZtt` | func | 1677 | `(i32 i32) -> (i32)` |
| `dK72` | func | 2657 | `(i32) -> (i32)` |
| `JQsN` | func | 1614 | `(i32 i32) -> (i32)` |
| `TuZL` | func | 2643 | `(i32) -> (i32)` |
| `uS7w` | func | 2659 | `(i32 i32) -> ()` |
| `moW0` | func | 3166 | `(i32 i32 i32 i32) -> (i32)` |
| `NK4v` | func | 3215 | `(i32) -> (i32 i32)` |
| `KfAM` | func | 787 | `(i32 i32 i32 i32) -> (i32)` |
| `l3Jx` | func | 1986 | `(i32 i32) -> ()` |
| `qmaE` | func | 3173 | `(i32 i32) -> ()` |
| `tjRa` | func | 3261 | `(i32 i32) -> ()` |
| `hRkq` | func | 1924 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `RUvG` | func | 2349 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pCsZ` | func | 2624 | `(i32 i32) -> ()` |
| `PpGF` | func | 3398 | `() -> (i32)` |
| `bcPU` | func | 3199 | `(i32 i32) -> (i32 i32)` |
| `j2Ge` | func | 3013 | `(i32) -> (i32)` |
| `BK5S` | func | 1939 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `gQ6X` | func | 980 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mbm5` | func | 2494 | `(i32 i32) -> (i32)` |
| `ZoAj` | func | 2004 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `IbjP` | func | 2642 | `(i32) -> (i32)` |
| `fbpo` | func | 3322 | `(i32) -> ()` |
| `DuYP` | func | 1803 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `rNSb` | func | 2493 | `(i32 i32) -> (i32)` |
| `Jp0Q` | func | 1248 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jAqM` | func | 2593 | `(i32) -> (i32)` |
| `RSYk` | func | 1582 | `(i32 i32 i32 i32) -> (i32)` |
| `yluR` | func | 1538 | `(i32) -> (i32)` |
| `Ok5W` | func | 1616 | `(i32 f64) -> (f64)` |
| `cK8l` | func | 1649 | `(i32 i32 i32 i32) -> (i32)` |
| `nsSS` | func | 1480 | `(i32 f64 f64) -> (i32)` |
| `oEd8` | func | 1934 | `() -> (i32)` |
| `mR32` | func | 1387 | `(i32 i32) -> (i32)` |
| `Rz4j` | func | 2532 | `(i32 i32) -> (i32)` |
| `m0bT` | func | 2679 | `(i32) -> (i32)` |
| `a4ua` | func | 3192 | `(i32 i32 i32) -> (i32 i32)` |
| `gOM2` | func | 1427 | `(i32 i32 i32) -> (i32)` |
| `j8pX` | func | 3289 | `() -> (i32)` |
| `PNuq` | func | 3160 | `(i32 i32) -> (i32)` |
| `WqA4` | func | 3201 | `(i32 i32) -> (i32 i32)` |
| `Vsmt` | func | 3203 | `(i32 i32) -> (i32 i32)` |
| `v0fV` | func | 2280 | `(i32 f64) -> (i32)` |
| `T4i6` | func | 2408 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 774 · max 774
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2745608, `i32` = i32.const 2746276

## Functions

- 3,104 bodies · 4,357,048 code bytes · avg 1.4 KB
- instruction scan: 3,104 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 114 |
| <= 128 bytes | 263 |
| <= 256 bytes | 404 |
| <= 512 bytes | 729 |
| <= 1024 bytes | 615 |
| <= 2048 bytes | 450 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 105 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,108 | 89,519 | local.get×26371, i32.const×9958, i32.load×5653, local.set×4918, local.tee×4607 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 111,338 | 54,016 | local.get×15144, i32.const×6356, i32.add×3142, local.set×2995, i32.load×2984 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,083 | 25,535 | local.get×7517, i32.const×3314, local.set×1403, i32.add×1309, i32.load×1259 |
| 3 | `(i32 i32) -> ()` | 105 | 36,507 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,744 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32) -> ()` | 15 | 19,092 | 9,086 | local.get×2270, i32.load×1181, local.tee×955, i32.const×877, end×650 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 66 | 19,456 | 8,831 | local.get×2502, i32.const×1166, i32.load×538, i32.add×416, local.tee×408 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 26 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32) -> (i32)` | 153 | 24,837 | 11,403 | local.get×3356, i32.const×1181, local.set×628, i32.load×600, br_if×556 |
| 32 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,804 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 219 | `(i32 i32) -> ()` | 10 | 32,283 | 15,580 | local.get×5508, i32.load×1508, i32.const×1186, end×982, i32.add×885 |
| 239 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 774 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1692 | `(i32 i32) -> (i32)` | 179 | 53,758 | 19,435 | local.get×6476, i32.const×2531, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2124 | `(i32 i32) -> ()` | 111 | 39,748 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2771 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 3053 | `(i32 i32 i32 i32) -> ()` | 137 | 31,668 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3072 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatD2D2ArrayCubeD3Some..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 583,096 |
| `i32.const` | 243,565 |
| `local.tee` | 107,639 |
| `local.set` | 102,400 |
| `i32.load` | 101,169 |
| `i32.add` | 93,764 |
| `end` | 85,659 |
| `br_if` | 69,437 |
| `i32.store` | 49,936 |
| `block` | 39,980 |
| `i64.const` | 35,090 |
| `i64.store` | 35,087 |
| `if` | 33,011 |
| `call` | 31,975 |
| `i32.sub` | 26,463 |
| `i64.load` | 26,270 |
| `br` | 25,007 |
| `i32.eqz` | 21,265 |
| `select` | 18,345 |
| `i32.and` | 17,936 |
| `i32.shl` | 17,681 |
| `i32.ne` | 17,077 |
| `i32.load8_u` | 16,653 |
| `i32.eq` | 15,036 |
| `i32.store8` | 13,607 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,104/3,104 (degraded: 0)
