# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `u1vbvt.471173eb` · analyzed 2026-12-01T00:58:04+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.f3ed51e708d2adcac595.wasm
> 5,845,950 bytes (5.6 MB) · sha256 `654a653724856e91…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,662,882 → 5,845,950 bytes (+183,068)
- defined functions 2,979 → 3,070
- imported functions 300 → 304
- code bytes 4,121,034 → 4,277,678
- data bytes 1,490,580 → 1,515,840
- name-section module id `5f59106221b511ed.11124` → `8037af48b51d7614.11359`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)`; +1 × `(i32 f64) -> (i32)`; +1 × `(i32 f64 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)`
- import signatures: +2 × `(i32) -> ()`; +2 × `(i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `  !!""##$$%%&&''(())**++,,--.#/#############################`; `UV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_REFLECTION_L`; `terrain-single-lit-packed-instterrain-single-test-packed-tex`
- removed embedded strings: `DDDDDDEEEEEEEEEEEEHHHHHHHHEHHHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEE`; `R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusSte`; `textureminLifeTimemaxLifeTimeminEmitPowermaxEmitPowerminSize`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,070 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,277,678 (4.1 MB) |
| Total local variables | 33,138 |
| Instructions (scanable bodies) | 2,007,716 |
| Data segments / bytes | 4,384 / 1,515,840 |
| Element segments / entries | 1 / 768 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `8037af48b51d7614.11359` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,598 | 187 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,131 | 3070 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,543 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,283,326 | 3070 |
| 11 | data | 1,551,229 | 4384 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `zwG6.Fuvi` | memory | `[128..14648]` |
| 0 | `zwG6.w5GQ` | func | `(i32) -> (f64)` |
| 1 | `zwG6.JVa4` | func | `() -> (i32)` |
| 2 | `zwG6.CSWh` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `zwG6.rCxW` | func | `(i32) -> ()` |
| 4 | `zwG6.fQsz` | func | `(i32 i32) -> (i32)` |
| 5 | `zwG6.yqib` | func | `(i32) -> (i32)` |
| 6 | `zwG6.tgiT` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `zwG6.szgU` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `zwG6.EYjV` | func | `(i32) -> (i32)` |
| 9 | `zwG6.WEwI` | func | `(i32 i32) -> ()` |
| 10 | `zwG6.PAx6` | func | `(i32 i32) -> ()` |
| 11 | `zwG6.UCw6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `zwG6.YNca` | func | `(i32 i32) -> (i32)` |
| 13 | `zwG6.T5rL` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `zwG6.bf2D` | func | `(i32) -> (i32)` |
| 15 | `zwG6.kDTC` | func | `(i32 i32) -> (i32)` |
| 16 | `zwG6.NIKR` | func | `(i32 i32) -> (i32)` |
| 17 | `zwG6.bDUk` | func | `(i32 i32) -> ()` |
| 18 | `zwG6.R9kF` | func | `(i32) -> (i32)` |
| 19 | `zwG6.Ns3B` | func | `(i32) -> (i32)` |
| 20 | `zwG6.Cdrb` | func | `(i32) -> (i32)` |
| 21 | `zwG6.T1ua` | func | `(i32) -> ()` |
| 22 | `zwG6.Gvb8` | func | `(i32 i32) -> ()` |
| 23 | `zwG6.F7bH` | func | `(i32 i32) -> ()` |
| 24 | `zwG6.AILe` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `zwG6.wIUR` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `zwG6.Gtgv` | func | `(i32 i32) -> (i32)` |
| 27 | `zwG6.DAQC` | func | `(i32 i32) -> ()` |
| 28 | `zwG6.Taiz` | func | `(i32 i32) -> (i32)` |
| 29 | `zwG6.Eahp` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `zwG6.U5kj` | func | `(i32) -> (i32)` |
| 31 | `zwG6.cou4` | func | `() -> (f64)` |
| 32 | `zwG6.Yrve` | func | `(i32 i32) -> ()` |
| 33 | `zwG6.TVKG` | func | `(i32) -> ()` |
| 34 | `zwG6.JA74` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `zwG6.Sf5x` | func | `(i32) -> (i32)` |
| 36 | `zwG6.TqpQ` | func | `(i32) -> (i32)` |
| 37 | `zwG6.TO70` | func | `(i32) -> (i32)` |
| 38 | `zwG6.tCAi` | func | `(i32 i32) -> (i32)` |
| 39 | `zwG6.SShv` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `zwG6.uZfK` | func | `(i32) -> (i32)` |
| 41 | `zwG6.I9Zx` | func | `(i32 i32) -> ()` |
| 42 | `zwG6.WG9M` | func | `(i32 i32) -> (i32)` |
| 43 | `zwG6.SZkG` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `zwG6.fdpH` | func | `(i32) -> (i32)` |
| 45 | `zwG6.IVj0` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `zwG6.z4r5` | func | `(i32) -> (i32)` |
| 47 | `zwG6.dtH4` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `zwG6.FEDD` | func | `(i32 i32 i32) -> ()` |
| 49 | `zwG6.SMf2` | func | `(i32 i32 i32) -> ()` |
| 50 | `zwG6.wDr5` | func | `(i32 i32 i32) -> ()` |
| 51 | `zwG6.SlLS` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `zwG6.iYcj` | func | `(i32 i32 i32 i32) -> ()` |
| 53 | `zwG6.r7af` | func | `(i32 i32) -> ()` |
| 54 | `zwG6.TyBk` | func | `(i32 i32) -> ()` |
| 55 | `zwG6.sdMS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `zwG6.iKvH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `zwG6.C111` | func | `(i32 f32 f32) -> ()` |
| 58 | `zwG6.cjUT` | func | `(i32 f32 f32) -> ()` |
| 59 | `zwG6.rteB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `zwG6.SSzJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `zwG6.iCpi` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `zwG6.AOxL` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `zwG6.GIhM` | func | `(i32 i32 i32) -> ()` |
| 64 | `zwG6.QWvB` | func | `(i32 i32 i32) -> ()` |
| 65 | `zwG6.eo9k` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `zwG6.H2k8` | func | `(i32 i32 i32) -> ()` |
| 67 | `zwG6.GbyJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `zwG6.d1HP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `zwG6.aty8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `zwG6.rMmS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `zwG6.kR3x` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `zwG6.Q9as` | func | `(i32) -> (i32)` |
| 73 | `zwG6.bnY4` | func | `(i32) -> ()` |
| 74 | `zwG6.f5WB` | func | `(i32) -> ()` |
| 75 | `zwG6.XA67` | func | `(i32) -> ()` |
| 76 | `zwG6.oUI9` | func | `(i32) -> (i32)` |
| 77 | `zwG6.eyjX` | func | `(i32 i32) -> (i32)` |
| 78 | `zwG6.DhyF` | func | `(i32 i32 i32) -> (i32)` |
| 79 | `zwG6.QTUg` | func | `(i32 i32 i32) -> ()` |
| 80 | `zwG6.g8yN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 81 | `zwG6.kPSt` | func | `() -> (f64)` |
| 82 | `zwG6.EOEu` | func | `() -> (f64)` |
| 83 | `zwG6.db8S` | func | `(i32 i32) -> ()` |
| 84 | `zwG6.SoFo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 85 | `zwG6.jfg9` | func | `(i32 i32 i32) -> (i32)` |
| 86 | `zwG6.EzlP` | func | `(i32 i32 i32) -> ()` |
| 87 | `zwG6.cKGW` | func | `(i32 i32 i32) -> ()` |
| 88 | `zwG6.SXY0` | func | `(i32 i32) -> ()` |
| 89 | `zwG6.QRAS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `zwG6.BTqS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `zwG6.oqRk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `zwG6.KXhH` | func | `(i32 i32) -> ()` |
| 93 | `zwG6.eF68` | func | `(i32 i32) -> ()` |
| 94 | `zwG6.Y412` | func | `(i32) -> (i32)` |
| 95 | `zwG6.cWuN` | func | `(i32 i32 i32) -> ()` |
| 96 | `zwG6.eDdT` | func | `(i32 i32 i32) -> ()` |
| 97 | `zwG6.QEwL` | func | `(i32) -> (i32)` |
| 98 | `zwG6.ulXy` | func | `(i32) -> (i32)` |
| 99 | `zwG6.IuUD` | func | `(i32 i32) -> ()` |
| 100 | `zwG6.rnpo` | func | `(i32 i32) -> ()` |
| 101 | `zwG6.EIUN` | func | `(i32 i32) -> ()` |
| 102 | `zwG6.Hqpl` | func | `(i32 i32) -> ()` |
| 103 | `zwG6.jzbw` | func | `(i32 i32 i32) -> ()` |
| 104 | `zwG6.dgfq` | func | `(i32 i32 i32) -> ()` |
| 105 | `zwG6.l2kW` | func | `(i32 i32 f32) -> ()` |
| 106 | `zwG6.ydAu` | func | `(i32 i32 f32) -> ()` |
| 107 | `zwG6.j6sH` | func | `(i32 i32 i32) -> ()` |
| 108 | `zwG6.xrwH` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `zwG6.h18q` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `zwG6.dbC9` | func | `(i32 i32) -> ()` |
| 111 | `zwG6.pHDU` | func | `(i32 i32) -> ()` |
| 112 | `zwG6.jyTW` | func | `(i32 i32) -> ()` |
| 113 | `zwG6.l9BA` | func | `(i32 i32) -> ()` |
| 114 | `zwG6.K20Y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `zwG6.fw3k` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `zwG6.T9us` | func | `(i32 i32 i32) -> ()` |
| 117 | `zwG6.gYPO` | func | `(i32 i32 i32) -> ()` |
| 118 | `zwG6.ws2c` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `zwG6.LsbL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 120 | `zwG6.qgxH` | func | `(i32 i32) -> ()` |
| 121 | `zwG6.eIU1` | func | `(i32 i32) -> ()` |
| 122 | `zwG6.uFDn` | func | `(i32 i32) -> (i32)` |
| 123 | `zwG6.cBuW` | func | `(i32 i32) -> (i32)` |
| 124 | `zwG6.FNyX` | func | `(i32 i32) -> ()` |
| 125 | `zwG6.Ashc` | func | `(i32 i32) -> ()` |
| 126 | `zwG6.n4Wm` | func | `(i32) -> (i32)` |
| 127 | `zwG6.S3S4` | func | `(i32 i32) -> ()` |
| 128 | `zwG6.axfY` | func | `(i32 i32) -> ()` |
| 129 | `zwG6.CJEp` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `zwG6.VSdS` | func | `(i32 i32 i32) -> ()` |
| 131 | `zwG6.Eiom` | func | `(i32 i32 i32) -> ()` |
| 132 | `zwG6.NZe3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 133 | `zwG6.Xjv8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 134 | `zwG6.gRKH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `zwG6.dhIZ` | func | `(i32 i32 i32) -> ()` |
| 136 | `zwG6.iIQd` | func | `(i32 i32 i32) -> ()` |
| 137 | `zwG6.xAOJ` | func | `(i32) -> ()` |
| 138 | `zwG6.QNOo` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `zwG6.hRRE` | func | `(i32 i32 i32) -> ()` |
| 140 | `zwG6.fuCE` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `zwG6.ftIF` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `zwG6.Q4sG` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `zwG6.IdWb` | func | `(i32 i32) -> ()` |
| 144 | `zwG6.sbVM` | func | `(i32) -> (i32)` |
| 145 | `zwG6.kqyr` | func | `(i32 i32) -> ()` |
| 146 | `zwG6.Wz84` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `zwG6.PpmF` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `zwG6.Q0a6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `zwG6.EKhX` | func | `(i32 i32) -> ()` |
| 150 | `zwG6.reNn` | func | `(i32 i32) -> ()` |
| 151 | `zwG6.zdhe` | func | `(i32 i32) -> ()` |
| 152 | `zwG6.ng3s` | func | `(i32 i32) -> ()` |
| 153 | `zwG6.Wo7r` | func | `(i32) -> (i32)` |
| 154 | `zwG6.osbW` | func | `(i32) -> (i32)` |
| 155 | `zwG6.sTh2` | func | `(i32) -> (i32)` |
| 156 | `zwG6.qEXu` | func | `(i32) -> (i32)` |
| 157 | `zwG6.hT2f` | func | `(i32) -> (i32)` |
| 158 | `zwG6.Df5Y` | func | `(i32) -> (i32)` |
| 159 | `zwG6.gmkk` | func | `() -> (i32)` |
| 160 | `zwG6.juBr` | func | `() -> (i32)` |
| 161 | `zwG6.tPoH` | func | `() -> (i32)` |
| 162 | `zwG6.ROf0` | func | `() -> (i32)` |
| 163 | `zwG6.Q2aE` | func | `(i32 i32) -> (i32)` |
| 164 | `zwG6.zFRz` | func | `(i32) -> ()` |
| 165 | `zwG6.SiRJ` | func | `(i32) -> (i32)` |
| 166 | `zwG6.GafY` | func | `(i32) -> (i32)` |
| 167 | `zwG6.tdXS` | func | `(i32 i32) -> ()` |
| 168 | `zwG6.Zfvb` | func | `(i32) -> (i32)` |
| 169 | `zwG6.hQJq` | func | `(i32 i32) -> ()` |
| 170 | `zwG6.fbtG` | func | `(i32) -> (i32)` |
| 171 | `zwG6.GrIE` | func | `(i32) -> (i32)` |
| 172 | `zwG6.qKiu` | func | `(i32) -> ()` |
| 173 | `zwG6.ZznX` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `zwG6.IHW4` | func | `(i32) -> (i32)` |
| 175 | `zwG6.WZbz` | func | `(i32) -> (i32)` |
| 176 | `zwG6.bNHu` | func | `(i32 i32) -> (i32)` |
| 177 | `zwG6.GYRH` | func | `(i32) -> ()` |
| 178 | `zwG6.g5sO` | func | `() -> (i32)` |
| 179 | `zwG6.SKn2` | func | `(i32 i32) -> (i32)` |
| 180 | `zwG6.ynjF` | func | `(i32 i32) -> ()` |
| 181 | `zwG6.pQR7` | func | `(i32 i32) -> ()` |
| 182 | `zwG6.nABM` | func | `(i32) -> (i32)` |
| 183 | `zwG6.g7T9` | func | `(i32 i32) -> (i32)` |
| 184 | `zwG6.VTDn` | func | `(i32) -> ()` |
| 185 | `zwG6.ptUo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 186 | `zwG6.AcfD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `zwG6.JTnP` | func | `(i32 i32) -> ()` |
| 188 | `zwG6.LhYK` | func | `(i32 i32) -> ()` |
| 189 | `zwG6.nKl7` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 190 | `zwG6.PH2S` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `zwG6.XcrH` | func | `(i32 f32) -> ()` |
| 192 | `zwG6.wKZn` | func | `(i32 f32) -> ()` |
| 193 | `zwG6.iDg4` | func | `(i32 i32) -> ()` |
| 194 | `zwG6.bLaF` | func | `(i32 i32) -> ()` |
| 195 | `zwG6.fWho` | func | `(i32) -> (i32)` |
| 196 | `zwG6.Z2Ki` | func | `(i32) -> (i32)` |
| 197 | `zwG6.w0ef` | func | `(i32) -> (i32)` |
| 198 | `zwG6.IYn2` | func | `(i32) -> (i32)` |
| 199 | `zwG6.eeTa` | func | `(i32 i32 i32) -> ()` |
| 200 | `zwG6.SCmO` | func | `(i32 i32 i32) -> ()` |
| 201 | `zwG6.j06Y` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 202 | `zwG6.NRxM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `zwG6.Sq3Y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 204 | `zwG6.qKnv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `zwG6.rEzT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `zwG6.q4QE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `zwG6.UD6o` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `zwG6.BchD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `zwG6.CWks` | func | `(i32) -> (i32)` |
| 210 | `zwG6.S47n` | func | `(i32) -> (i32)` |
| 211 | `zwG6.BAu6` | func | `(i32 i32 i32 i32) -> ()` |
| 212 | `zwG6.J6GU` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `zwG6.n2zO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `zwG6.JyHm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 215 | `zwG6.ES74` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `zwG6.NfYU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `zwG6.H2DF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `zwG6.ML3Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `zwG6.aRcY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `zwG6.Eu5J` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `zwG6.ahBA` | func | `(i32 i32 i32) -> ()` |
| 222 | `zwG6.pXrD` | func | `(i32 i32 i32) -> ()` |
| 223 | `zwG6.QfLG` | func | `(i32 i32) -> ()` |
| 224 | `zwG6.gRcM` | func | `(i32 i32) -> ()` |
| 225 | `zwG6.XwNR` | func | `(i32 i32) -> ()` |
| 226 | `zwG6.Ovls` | func | `(i32 i32) -> ()` |
| 227 | `zwG6.m8sp` | func | `(i32 i32) -> ()` |
| 228 | `zwG6.e5fO` | func | `(i32 i32) -> ()` |
| 229 | `zwG6.GrW4` | func | `(i32 f32 f32) -> ()` |
| 230 | `zwG6.mO3F` | func | `(i32 f32 f32) -> ()` |
| 231 | `zwG6.GBlY` | func | `(i32 i32) -> ()` |
| 232 | `zwG6.XJX7` | func | `(i32 i32) -> ()` |
| 233 | `zwG6.kqYj` | func | `(i32 i32 i32 f32) -> ()` |
| 234 | `zwG6.GusM` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `zwG6.C23g` | func | `(i32 i32 i32) -> ()` |
| 236 | `zwG6.KGAR` | func | `(i32) -> (i32)` |
| 237 | `zwG6.QeDY` | func | `(i32) -> (i32)` |
| 238 | `zwG6.DExH` | func | `(i32 i32) -> ()` |
| 239 | `zwG6.Sirv` | func | `(i32 i32) -> ()` |
| 240 | `zwG6.cwGE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 241 | `zwG6.v3MI` | func | `(i32 i32 i32 i32) -> ()` |
| 242 | `zwG6.BTVm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 243 | `zwG6.QZcJ` | func | `(i32 i32 i32) -> ()` |
| 244 | `zwG6.FKc3` | func | `(i32 i32 i32) -> ()` |
| 245 | `zwG6.PrVF` | func | `(i32 i32 i32) -> ()` |
| 246 | `zwG6.J3bI` | func | `(i32 i32 i32) -> ()` |
| 247 | `zwG6.QwgY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 248 | `zwG6.NkuA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `zwG6.v2GS` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 250 | `zwG6.GXJN` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `zwG6.Gt7Z` | func | `(i32) -> (i32)` |
| 252 | `zwG6.JORa` | func | `(i32) -> (i32)` |
| 253 | `zwG6.J9Kr` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `zwG6.vBAu` | func | `(i32 i32) -> ()` |
| 255 | `zwG6.P3Pr` | func | `(i32 i32) -> ()` |
| 256 | `zwG6.ovZP` | func | `(i32 i32) -> (i32)` |
| 257 | `zwG6.N63n` | func | `(i32 i32) -> (i32)` |
| 258 | `zwG6.bjJa` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `zwG6.RGjU` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `zwG6.utuA` | func | `(i32 i32) -> ()` |
| 261 | `zwG6.IzCI` | func | `(i32 i32) -> ()` |
| 262 | `zwG6.srHD` | func | `(i32) -> (i32)` |
| 263 | `zwG6.fgq2` | func | `(i32 i32 i32 i32) -> ()` |
| 264 | `zwG6.Osxl` | func | `(i32 i32 i32 f32) -> ()` |
| 265 | `zwG6.dZ7e` | func | `(i32) -> ()` |
| 266 | `zwG6.TepO` | func | `(i32 i32) -> ()` |
| 267 | `zwG6.Gj19` | func | `(i32 i32) -> ()` |
| 268 | `zwG6.cY3H` | func | `(i32 i32) -> ()` |
| 269 | `zwG6.Q8xC` | func | `(i32 i32) -> ()` |
| 270 | `zwG6.x54l` | func | `(i32 i32) -> ()` |
| 271 | `zwG6.xE18` | func | `(i32 i32) -> ()` |
| 272 | `zwG6.v6Vb` | func | `(i32 i32) -> ()` |
| 273 | `zwG6.EXHy` | func | `(i32 i32) -> ()` |
| 274 | `zwG6.YQyU` | func | `(i32) -> (i32)` |
| 275 | `zwG6.PYGk` | func | `(i32) -> (i32)` |
| 276 | `zwG6.RC7q` | func | `(i32) -> (i32)` |
| 277 | `zwG6.hl7X` | func | `(i32) -> (i32)` |
| 278 | `zwG6.iZSj` | func | `(i32 i32 i32 i32) -> ()` |
| 279 | `zwG6.FLUf` | func | `(i32) -> ()` |
| 280 | `zwG6.LIb2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `zwG6.OAGt` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `zwG6.BihP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `zwG6.Hu7I` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `zwG6.aCUp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `zwG6.eyQy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `zwG6.rrwp` | func | `(i32) -> (i32)` |
| 287 | `zwG6.Yvl7` | func | `(i32) -> (i32)` |
| 288 | `zwG6.pVL5` | func | `(i32 i32) -> ()` |
| 289 | `zwG6.Edfs` | func | `(i32) -> ()` |
| 290 | `zwG6.sllh` | func | `(i32 i32) -> ()` |
| 291 | `zwG6.Bp9D` | func | `(i32) -> (i32)` |
| 292 | `zwG6.ZckC` | func | `(i32 i32 i32 i32) -> ()` |
| 293 | `zwG6.s6U0` | func | `(i32 i32) -> (i32)` |
| 294 | `zwG6.VfeD` | func | `(i32 i32) -> (i32)` |
| 295 | `zwG6.e7ZU` | func | `(i32 i32) -> (i32)` |
| 296 | `zwG6.D1DP` | func | `(f64) -> (i32)` |
| 297 | `zwG6.ERUQ` | func | `(i32 i32) -> (i32)` |
| 298 | `zwG6.QNcK` | func | `(i32 i32) -> (i32)` |
| 299 | `zwG6.Zip8` | func | `(i32 i32) -> (i32)` |
| 300 | `zwG6.leyX` | func | `(i32 i32) -> (i32)` |
| 301 | `zwG6.kKpG` | func | `(i32 i32) -> (i32)` |
| 302 | `zwG6.Zyst` | func | `(i32 i32) -> (i32)` |
| 303 | `zwG6.uQhE` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `brqs` | func | 1522 | `() -> (i32)` |
| `tIzc` | func | 3283 | `(i32 i32 i32) -> ()` |
| `i5P7` | func | 1169 | `(i32 i32) -> ()` |
| `HI4O` | func | 2516 | `(i32 i32 i32 i32) -> (i32)` |
| `HnjJ` | func | 2468 | `(i32 i32) -> (i32)` |
| `ZaaY` | func | 1471 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Uopn` | func | 3169 | `(i32 i32) -> (i32 i32)` |
| `XNWF` | func | 2926 | `(i32) -> (i32)` |
| `D9Zw` | func | 3183 | `(i32) -> (i32 i32)` |
| `K1Nw` | func | 2612 | `(i32) -> (i32)` |
| `xtnd` | func | 2982 | `(i32) -> (i32)` |
| `zfj8` | func | 3181 | `(i32) -> (i32 i32)` |
| `eL39` | func | 1811 | `(i32) -> (i32)` |
| `hFto` | func | 3140 | `(i32 i32) -> ()` |
| `ubcO` | func | 970 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c3ql` | func | 935 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `H4xJ` | func | 1576 | `(i32 i32) -> (i32)` |
| `X0sh` | func | 958 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `s2p1` | func | 3227 | `(i32 i32 i32) -> ()` |
| `kHAH` | func | 2093 | `(i32 i32) -> ()` |
| `CkRh` | global | 2 | `` |
| `SeTZ` | func | 3289 | `(i32) -> ()` |
| `DxcN` | func | 3159 | `(i32 i32 i32) -> (i32 i32)` |
| `M3Bd` | func | 2650 | `(i32) -> (i32)` |
| `plce` | func | 743 | `(f64) -> (f64)` |
| `Cv1t` | func | 2633 | `(i32) -> (i32)` |
| `F1Xh` | func | 1676 | `(i32 i32) -> ()` |
| `BqeQ` | func | 2414 | `(i32 i32) -> ()` |
| `Dt9h` | func | 2938 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `VtpO` | func | 2686 | `(i32 i32) -> ()` |
| `M0Nd` | func | 805 | `(i32 i32 i32) -> (i32)` |
| `g40m` | func | 1351 | `(i32) -> (i32)` |
| `IB03` | func | 1984 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `sQlG` | func | 752 | `(i32 i32) -> (i32)` |
| `WIVG` | func | 2627 | `(i32 i32) -> ()` |
| `P69N` | func | 1491 | `(i32 i32) -> (i32)` |
| `wewK` | func | 3363 | `() -> (i32)` |
| `lWZa` | func | 1588 | `(i32 i32) -> (i32)` |
| `mbBv` | func | 2617 | `(i32) -> (i32)` |
| `Hs41` | func | 1281 | `(i32 i32 i32 i32) -> (i32)` |
| `y6vF` | func | 2642 | `(i32 i32) -> (i32)` |
| `cyXj` | func | 2442 | `(i32 i32 i32 i32) -> ()` |
| `aCbD` | func | 2487 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `GqI9` | func | 2700 | `() -> (i32)` |
| `yWjw` | func | 1851 | `(i32 i32) -> (i32)` |
| `qvbF` | func | 2699 | `(i32) -> ()` |
| `UQs5` | func | 1838 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JB7n` | func | 706 | `(i32 i32) -> (i32)` |
| `SwUx` | func | 1748 | `(i32) -> ()` |
| `qlmJ` | func | 2613 | `(i32) -> (i32)` |
| `hyoa` | func | 652 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `A0Vc` | func | 2628 | `(i32) -> ()` |
| `bW1B` | func | 3228 | `(i32 i32) -> ()` |
| `bsK4` | func | 3180 | `(i32) -> (i32 i32)` |
| `zybe` | func | 2257 | `(i32 f64) -> (i32)` |
| `z0ym` | func | 1338 | `(i32 i32 i32) -> ()` |
| `OxUP` | func | 2156 | `(i32 i32) -> ()` |
| `bIUH` | func | 2037 | `(i32) -> (i32)` |
| `G69N` | func | 2055 | `(i32 i32 i32 i32) -> ()` |
| `MO3m` | func | 3196 | `() -> (i32 i32)` |
| `rPRY` | func | 1992 | `(i32) -> ()` |
| `GcFu` | func | 2268 | `(i32 i32) -> (i32)` |
| `ksla` | func | 1548 | `(i32 i32 i32 i32) -> ()` |
| `TAgs` | func | 3166 | `(i32 i32) -> (i32 i32)` |
| `zktz` | func | 2950 | `(i32) -> (i32)` |
| `FCCr` | func | 1398 | `(i32 i32) -> (i32)` |
| `rpYy` | func | 2641 | `(i32) -> (i32)` |
| `o5Ao` | func | 785 | `(i32) -> (i32)` |
| `XbEV` | func | 2383 | `(i32 i32) -> ()` |
| `nbTo` | func | 3171 | `(i32 i32) -> (i32 i32)` |
| `llgI` | func | 2467 | `(i32 i32) -> (i32)` |
| `HT0M` | global | 1 | `` |
| `BHgd` | func | 1412 | `(i32 i32 i32) -> (i32)` |
| `ZAfD` | func | 2652 | `(i32) -> (i32)` |
| `OJQY` | func | 1907 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vuG1` | func | 722 | `(i32 i32) -> (i32)` |
| `kudZ` | func | 782 | `(i32 i32 i32 i32) -> (i32)` |
| `slj6` | func | 3219 | `(i32 i32 i32 i32) -> ()` |
| `gJQa` | func | 717 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uaNo` | func | 1634 | `(i32 i32 i32 i32) -> (i32)` |
| `AZsN` | func | 1680 | `(i32 f64 f64 f64) -> (i32)` |
| `FAFB` | func | 3184 | `(i32) -> (i32 i32)` |
| `qtLF` | func | 1566 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Mwo0` | func | 1234 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Is4w` | func | 3195 | `() -> (i32 i32)` |
| `Pioe` | func | 3362 | `() -> (i32)` |
| `cYWP` | func | 1394 | `(i32) -> ()` |
| `P18W` | func | 2466 | `(i32 i32) -> (i32)` |
| `VYGm` | func | 2616 | `(i32) -> (i32)` |
| `Xzp1` | func | 2651 | `(i32) -> (i32)` |
| `VzQh` | func | 1570 | `(i32 i32 i32 i32) -> (i32)` |
| `sBqz` | func | 1372 | `(i32 i32) -> (i32)` |
| `qdwe` | func | 2620 | `(i32) -> (i32)` |
| `xIMn` | func | 2618 | `(i32) -> (i32)` |
| `wdc9` | func | 1600 | `(i32 i32) -> (i32)` |
| `iRLA` | func | 2183 | `(i32 i32) -> (i32)` |
| `G3oC` | func | 2736 | `(i32 i32) -> ()` |
| `jR5P` | func | 2615 | `(i32) -> (i32)` |
| `Frgc` | func | 3170 | `(i32 i32) -> (i32 i32)` |
| `Q4dL` | func | 1280 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `avfp` | func | 2301 | `(i32 i32) -> (i32)` |
| `Cz0q` | func | 3197 | `() -> (i32 i32)` |
| `WGXv` | func | 2598 | `(i32) -> (i32)` |
| `cSXZ` | func | 454 | `(i32 f64 i32) -> (i32)` |
| `FJUA` | func | 789 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `dMMq` | func | 2054 | `(i32) -> (i32)` |
| `QvB1` | func | 2716 | `(i32) -> ()` |
| `bO3A` | func | 1917 | `() -> (i32)` |
| `BNux` | func | 2121 | `(i32 f64) -> (i32)` |
| `gKJc` | func | 2619 | `(i32) -> (i32)` |
| `IBqT` | func | 1966 | `(i32 i32) -> ()` |
| `DBPK` | func | 1976 | `(i32 i32) -> (i32)` |
| `HDaN` | func | 936 | `(i32 i32) -> (i32)` |
| `RQKw` | func | 3160 | `(i32 i32 i32) -> (i32 i32)` |
| `ZX56` | func | 3296 | `(i32) -> ()` |
| `tdG3` | func | 1287 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Da9z` | func | 2960 | `(i32) -> ()` |
| `w8f4` | func | 2325 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CRzz` | func | 2597 | `(i32 i32) -> ()` |
| `xzl0` | func | 3333 | `() -> (f64)` |
| `pfC7` | func | 2546 | `(i32) -> (i32)` |
| `L3NB` | func | 3168 | `(i32 i32) -> (i32 i32)` |
| `yMUO` | func | 2632 | `(i32 i32) -> ()` |
| `jiou` | func | 602 | `(i32 i32 i32) -> (i32)` |
| `IkhH` | func | 1959 | `(i32 i32 f64 f64 f64) -> ()` |
| `etxt` | func | 1358 | `(i32) -> (i32)` |
| `fwLE` | func | 3179 | `(i32) -> (i32 i32)` |
| `ltYv` | func | 3256 | `() -> (i32)` |
| `uVMn` | func | 1614 | `(i32 i32 i32) -> (i32)` |
| `QOMo` | func | 2816 | `(i32 i32) -> ()` |
| `SpRN` | func | 1938 | `(i32 i32 i32 i32) -> (i32)` |
| `DuQv` | func | 3167 | `(i32 i32) -> (i32 i32)` |
| `GJFm` | func | 1331 | `(i32 i32 i32) -> (i32)` |
| `NmB4` | func | 2567 | `(i32) -> (i32)` |
| `QBCL` | func | 1664 | `(i32 i32) -> (i32)` |
| `Xmxi` | func | 1715 | `(i32 i32 i32 i32) -> (i32)` |
| `Qiin` | func | 3182 | `(i32) -> (i32 i32)` |
| `h7bc` | func | 2631 | `(i32) -> (i32)` |
| `pjC8` | func | 2643 | `(i32 i32) -> (i32)` |
| `jJiF` | func | 1168 | `(i32 i32) -> (i32)` |
| `g3Mr` | func | 3290 | `() -> ()` |
| `tnWT` | func | 2737 | `() -> (i32)` |
| `Vb4h` | func | 2918 | `(i32) -> (i32)` |
| `nYgY` | func | 2505 | `(i32 i32) -> (i32)` |
| `JyIH` | func | 3337 | `(i32) -> (i32)` |
| `Onqf` | func | 2465 | `(i32 i32) -> (i32)` |
| `elKx` | func | 897 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TX25` | func | 1526 | `(i32) -> (i32)` |
| `tHts` | func | 1922 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `olLJ` | func | 1602 | `(i32 f64) -> (f64)` |
| `V0qT` | func | 1466 | `(i32 f64 f64) -> (i32)` |
| `iugC` | func | 2138 | `(i32 f64 f64 f64) -> (i32)` |
| `zIgh` | func | 1599 | `(i32 i32) -> (i32)` |
| `UGq4` | func | 1517 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `WAe4` | func | 2805 | `(i32 i32) -> ()` |
| `m1JI` | func | 3108 | `() -> ()` |
| `a28c` | func | 1311 | `(i32 i32) -> (i32)` |
| `DzWt` | func | 1465 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ewex` | func | 1832 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZkJF` | func | 2630 | `(i32) -> (i32)` |
| `thc9` | func | 2384 | `(i32 f64) -> (i32)` |
| `vLoV` | func | 3338 | `(i32) -> ()` |
| `NAWc` | func | 3133 | `(i32 i32 i32 i32) -> (i32)` |
| `Mqr3` | func | 2614 | `(i32) -> (i32)` |
| `lopd` | func | 3127 | `(i32 i32) -> (i32)` |
| `MBsO` | func | 1787 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `SUGR` | func | 2611 | `(i32) -> (f64)` |
| `Ymyx` | func | 3165 | `(i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 769 · max 769
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2734936, `i32` = i32.const 2735580

## Functions

- 3,070 bodies · 4,277,678 code bytes · avg 1.4 KB
- instruction scan: 3,070 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 159 |
| <= 64 bytes | 115 |
| <= 128 bytes | 259 |
| <= 256 bytes | 401 |
| <= 512 bytes | 717 |
| <= 1024 bytes | 610 |
| <= 2048 bytes | 448 |
| <= 4096 bytes | 191 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 194,748 | 88,452 | local.get×26050, i32.const×9849, i32.load×5607, local.set×4855, local.tee×4552 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 150 | 107,309 | 52,026 | local.get×14559, i32.const×6190, i32.add×3041, local.set×2946, i32.load×2858 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,466 | 21,356 | local.get×6228, i32.const×2821, local.set×1224, i32.add×1130, i32.load×1006 |
| 3 | `(i32 i32) -> ()` | 105 | 36,577 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,745 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1045 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,834 | 19,823 | local.get×5158, i32.const×2316, local.tee×1177, i32.add×1064, local.set×999 |
| 6 | `(i32 i32) -> ()` | 92 | 25,549 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> (i32)` | 77 | 18,924 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 26 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32) -> (i32)` | 151 | 24,592 | 11,335 | local.get×3331, i32.const×1188, local.set×634, i32.load×599, br_if×552 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 110 | 27,569 | 13,050 | local.get×3796, i32.const×1688, i32.load×857, local.set×787, i32.add×673 |
| 218 | `(i32 i32) -> ()` | 10 | 31,958 | 15,423 | local.get×5451, i32.load×1490, i32.const×1178, end×971, i32.add×877 |
| 235 | `(i32) -> ()` | 19 | 22,512 | 10,554 | local.get×2642, i32.load×1431, i32.const×1155, local.tee×969, end×828 |
| 765 | `(i32 i32 i32 i32) -> ()` | 73 | 31,251 | 14,677 | local.get×4321, i32.const×1833, i32.load×1038, i32.add×858, local.set×828 |
| 1672 | `(i32 i32) -> (i32)` | 180 | 53,454 | 19,331 | local.get×6422, i32.const×2532, i64.store×1860, i64.const×1049, i64.load×1026 |
| 2100 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2739 | `(i32 i32) -> ()` | 401 | 142,573 | 64,254 | local.get×18439, i32.const×8018, local.set×3832, i32.load×3146, end×2806 |
| 3019 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 3038 | `(i32 i32) -> ()` | 146 | 34,377 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
UV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZROUGHNESSREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLY
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 572,545 |
| `i32.const` | 239,738 |
| `local.tee` | 105,698 |
| `local.set` | 100,955 |
| `i32.load` | 99,767 |
| `i32.add` | 92,331 |
| `end` | 84,226 |
| `br_if` | 68,287 |
| `i32.store` | 49,260 |
| `block` | 39,305 |
| `i64.const` | 34,375 |
| `i64.store` | 33,902 |
| `if` | 32,412 |
| `call` | 31,328 |
| `i32.sub` | 26,077 |
| `i64.load` | 25,365 |
| `br` | 24,652 |
| `i32.eqz` | 20,766 |
| `select` | 18,010 |
| `i32.and` | 17,759 |
| `i32.shl` | 17,473 |
| `i32.ne` | 16,857 |
| `i32.load8_u` | 16,248 |
| `i32.eq` | 14,843 |
| `i32.store8` | 13,264 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,070/3,070 (degraded: 0)
