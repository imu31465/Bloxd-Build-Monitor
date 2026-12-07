# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `0b7cto.2022fe5f` · analyzed 2026-12-08T03:49:03+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.85a4745175d0ed56c2fc.wasm
> 5,179,240 bytes (4.9 MB) · sha256 `74a81381f5e78f44…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,179,712 → 5,179,240 bytes (-472)
- defined functions 3,040 → 3,039
- code bytes 4,266,720 → 4,266,261
- data bytes 862,510 → 862,518
- name-section module id `0c58b9fff2988487.11082` → `127b56159496cb30.11081`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,039 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,266,261 (4.1 MB) |
| Total local variables | 32,752 |
| Instructions (scanable bodies) | 1,998,724 |
| Data segments / bytes | 4,176 / 862,518 |
| Element segments / entries | 1 / 752 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `127b56159496cb30.11081` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,599 | 187 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,100 | 3039 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,511 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,271,852 | 3039 |
| 11 | data | 896,271 | 4176 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `pHFw.Fd4L` | memory | `[128..14648]` |
| 0 | `pHFw.PODW` | func | `(i32) -> (f64)` |
| 1 | `pHFw.aSsH` | func | `() -> (i32)` |
| 2 | `pHFw.m3JH` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `pHFw.wkkX` | func | `(i32) -> ()` |
| 4 | `pHFw.UU3A` | func | `(i32 i32) -> (i32)` |
| 5 | `pHFw.jYlk` | func | `(i32) -> (i32)` |
| 6 | `pHFw.bpa8` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `pHFw.iHBm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `pHFw.hsPt` | func | `(i32) -> (i32)` |
| 9 | `pHFw.f76z` | func | `(i32 i32) -> ()` |
| 10 | `pHFw.ODek` | func | `(i32 i32) -> ()` |
| 11 | `pHFw.x5de` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `pHFw.fdzC` | func | `(i32 i32) -> (i32)` |
| 13 | `pHFw.dCoI` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `pHFw.hxxP` | func | `(i32) -> (i32)` |
| 15 | `pHFw.vsEP` | func | `(i32 i32) -> (i32)` |
| 16 | `pHFw.jTBn` | func | `(i32 i32) -> (i32)` |
| 17 | `pHFw.xSCY` | func | `(i32 i32) -> ()` |
| 18 | `pHFw.s6jN` | func | `(i32) -> (i32)` |
| 19 | `pHFw.qUBp` | func | `(i32) -> (i32)` |
| 20 | `pHFw.ILGY` | func | `(i32) -> (i32)` |
| 21 | `pHFw.ry1B` | func | `(i32) -> ()` |
| 22 | `pHFw.aYl1` | func | `(i32 i32) -> ()` |
| 23 | `pHFw.j3tP` | func | `(i32 i32) -> ()` |
| 24 | `pHFw.Ogej` | func | `(i32 i32) -> (i32)` |
| 25 | `pHFw.pATW` | func | `(i32 i32 i32) -> (i32)` |
| 26 | `pHFw.vBEh` | func | `(i32) -> (i32)` |
| 27 | `pHFw.dgpM` | func | `() -> (f64)` |
| 28 | `pHFw.ubR4` | func | `(i32 i32) -> ()` |
| 29 | `pHFw.IVBN` | func | `(i32) -> (i32)` |
| 30 | `pHFw.nuDP` | func | `(i32) -> (i32)` |
| 31 | `pHFw.AplM` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `pHFw.ZwrJ` | func | `(i32) -> (i32)` |
| 33 | `pHFw.hx3K` | func | `(i32) -> (i32)` |
| 34 | `pHFw.T9XX` | func | `(i32) -> (i32)` |
| 35 | `pHFw.c1xr` | func | `(i32 i32) -> (i32)` |
| 36 | `pHFw.qeD9` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `pHFw.F5gi` | func | `(i32) -> (i32)` |
| 38 | `pHFw.og0R` | func | `(i32 i32) -> ()` |
| 39 | `pHFw.HCkW` | func | `(i32 i32) -> (i32)` |
| 40 | `pHFw.I9Nt` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `pHFw.fCI9` | func | `(i32) -> (i32)` |
| 42 | `pHFw.Daf0` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `pHFw.iwcv` | func | `(i32) -> (i32)` |
| 44 | `pHFw.Ey4f` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `pHFw.Sn9W` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `pHFw.EgAr` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 47 | `pHFw.F7Oj` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 48 | `pHFw.UCvs` | func | `(i32) -> ()` |
| 49 | `pHFw.GLTg` | func | `(i32 i32 i32) -> ()` |
| 50 | `pHFw.NwHQ` | func | `(i32 i32 i32) -> ()` |
| 51 | `pHFw.H3dC` | func | `(i32 i32 i32) -> ()` |
| 52 | `pHFw.oAI8` | func | `(i32 i32) -> ()` |
| 53 | `pHFw.Ev83` | func | `(i32 i32) -> ()` |
| 54 | `pHFw.WS3o` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `pHFw.juoO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `pHFw.H5eH` | func | `(i32 f32 f32) -> ()` |
| 57 | `pHFw.KMuy` | func | `(i32 f32 f32) -> ()` |
| 58 | `pHFw.Vba1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `pHFw.Ao6K` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `pHFw.bFEk` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `pHFw.W14e` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `pHFw.G2qC` | func | `(i32 i32 i32) -> ()` |
| 63 | `pHFw.M42n` | func | `(i32 i32 i32) -> ()` |
| 64 | `pHFw.lmEu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `pHFw.CRtl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `pHFw.Ihks` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `pHFw.sXkY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 68 | `pHFw.D4cY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `pHFw.yr1L` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `pHFw.sq4L` | func | `(i32) -> (i32)` |
| 71 | `pHFw.R9EI` | func | `(i32) -> ()` |
| 72 | `pHFw.lem5` | func | `(i32) -> (i32)` |
| 73 | `pHFw.PAGO` | func | `(i32 i32) -> (i32)` |
| 74 | `pHFw.Ee1E` | func | `(i32 i32 i32) -> (i32)` |
| 75 | `pHFw.in4g` | func | `(i32 i32 i32) -> ()` |
| 76 | `pHFw.VfH0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 77 | `pHFw.t2I4` | func | `() -> (f64)` |
| 78 | `pHFw.UZ01` | func | `() -> (f64)` |
| 79 | `pHFw.S6RL` | func | `(i32 i32) -> ()` |
| 80 | `pHFw.HqQh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 81 | `pHFw.NvBP` | func | `(i32 i32 i32) -> ()` |
| 82 | `pHFw.AjNs` | func | `(i32 i32 i32) -> ()` |
| 83 | `pHFw.q1K6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `pHFw.W23n` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `pHFw.Hyvw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `pHFw.yFN8` | func | `(i32 i32) -> ()` |
| 87 | `pHFw.FphH` | func | `(i32 i32) -> ()` |
| 88 | `pHFw.z8m6` | func | `(i32) -> (i32)` |
| 89 | `pHFw.cN2o` | func | `(i32 i32) -> ()` |
| 90 | `pHFw.ZwzZ` | func | `(i32 i32) -> ()` |
| 91 | `pHFw.rJ4T` | func | `(i32 i32 i32) -> ()` |
| 92 | `pHFw.noRr` | func | `(i32 i32 i32) -> ()` |
| 93 | `pHFw.QvPJ` | func | `(i32) -> (i32)` |
| 94 | `pHFw.JP3E` | func | `(i32) -> (i32)` |
| 95 | `pHFw.I04u` | func | `(i32 i32) -> (i32)` |
| 96 | `pHFw.sHfN` | func | `(i32 i32) -> (i32)` |
| 97 | `pHFw.K4A8` | func | `(i32 i32) -> ()` |
| 98 | `pHFw.xT2c` | func | `(i32 i32) -> ()` |
| 99 | `pHFw.y9NY` | func | `(i32 i32 i32) -> ()` |
| 100 | `pHFw.MzLj` | func | `(i32 i32 i32) -> ()` |
| 101 | `pHFw.E3rb` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `pHFw.LOdj` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `pHFw.cbCy` | func | `(i32 i32 f32) -> ()` |
| 104 | `pHFw.PoB0` | func | `(i32 i32 f32) -> ()` |
| 105 | `pHFw.bawg` | func | `(i32 i32 i32) -> ()` |
| 106 | `pHFw.zagC` | func | `(i32 i32 i32) -> ()` |
| 107 | `pHFw.YAdA` | func | `(i32 i32 i32) -> ()` |
| 108 | `pHFw.ORx0` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `pHFw.u2Rp` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `pHFw.wJxx` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `pHFw.XDa7` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `pHFw.OEBo` | func | `(i32 i32) -> ()` |
| 113 | `pHFw.ZEV9` | func | `(i32 i32) -> ()` |
| 114 | `pHFw.KG68` | func | `(i32 i32) -> ()` |
| 115 | `pHFw.nF5J` | func | `(i32 i32) -> ()` |
| 116 | `pHFw.Ti8e` | func | `(i32) -> (i32)` |
| 117 | `pHFw.wwRP` | func | `(i32) -> (i32)` |
| 118 | `pHFw.ZE3m` | func | `(i32) -> (i32)` |
| 119 | `pHFw.EMfb` | func | `(i32) -> (i32)` |
| 120 | `pHFw.Wx7R` | func | `(i32 i32) -> ()` |
| 121 | `pHFw.G1rY` | func | `(i32 i32) -> ()` |
| 122 | `pHFw.ZNmf` | func | `(i32 i32) -> ()` |
| 123 | `pHFw.tuwj` | func | `(i32 i32) -> ()` |
| 124 | `pHFw.nc0t` | func | `(i32 i32) -> ()` |
| 125 | `pHFw.SNto` | func | `(i32 i32) -> ()` |
| 126 | `pHFw.LYrB` | func | `(i32 i32) -> (i32)` |
| 127 | `pHFw.mYwZ` | func | `(i32 i32) -> (i32)` |
| 128 | `pHFw.VsaP` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `pHFw.IZ4m` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `pHFw.Qoqv` | func | `(i32 i32) -> ()` |
| 131 | `pHFw.tCob` | func | `(i32 i32) -> ()` |
| 132 | `pHFw.VR5l` | func | `(i32) -> (i32)` |
| 133 | `pHFw.ZEQC` | func | `(i32) -> (i32)` |
| 134 | `pHFw.rHTc` | func | `(i32) -> (i32)` |
| 135 | `pHFw.YatK` | func | `(i32 i32) -> ()` |
| 136 | `pHFw.ObN9` | func | `(i32 i32) -> ()` |
| 137 | `pHFw.kum9` | func | `(i32 i32 i32) -> ()` |
| 138 | `pHFw.p1x4` | func | `(i32 i32 i32) -> ()` |
| 139 | `pHFw.BgkR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `pHFw.NpRH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `pHFw.grPs` | func | `(i32 i32) -> ()` |
| 142 | `pHFw.axOX` | func | `(i32 i32 i32) -> ()` |
| 143 | `pHFw.wUyj` | func | `(i32 i32 i32) -> ()` |
| 144 | `pHFw.tMmb` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `pHFw.pcOO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `pHFw.j0aB` | func | `(i32 i32 i32) -> ()` |
| 147 | `pHFw.BEAw` | func | `(i32 i32 i32) -> ()` |
| 148 | `pHFw.VbGM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `pHFw.P8aJ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `pHFw.KHVX` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `pHFw.DDS0` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `pHFw.LtRZ` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `pHFw.zIJA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 154 | `pHFw.AKsQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `pHFw.OBRH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `pHFw.q31f` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `pHFw.wr0s` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `pHFw.W4hG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `pHFw.HxzM` | func | `(i32) -> (i32)` |
| 160 | `pHFw.caSE` | func | `(i32) -> (i32)` |
| 161 | `pHFw.oDls` | func | `(i32) -> (i32)` |
| 162 | `pHFw.fRbG` | func | `(i32) -> (i32)` |
| 163 | `pHFw.lLLb` | func | `() -> (i32)` |
| 164 | `pHFw.j8Jw` | func | `() -> (i32)` |
| 165 | `pHFw.yjgy` | func | `() -> (i32)` |
| 166 | `pHFw.WwDa` | func | `() -> (i32)` |
| 167 | `pHFw.COgy` | func | `(i32 i32) -> (i32)` |
| 168 | `pHFw.XGyP` | func | `(i32) -> ()` |
| 169 | `pHFw.K6Fo` | func | `(i32 i32) -> (i32)` |
| 170 | `pHFw.Ea54` | func | `(i32) -> (i32)` |
| 171 | `pHFw.BBke` | func | `(i32) -> (i32)` |
| 172 | `pHFw.owEE` | func | `(i32 i32) -> ()` |
| 173 | `pHFw.XTet` | func | `(i32) -> (i32)` |
| 174 | `pHFw.BeIb` | func | `(i32 i32) -> ()` |
| 175 | `pHFw.mvZD` | func | `(i32) -> (i32)` |
| 176 | `pHFw.PDI7` | func | `(i32) -> (i32)` |
| 177 | `pHFw.kp77` | func | `(i32) -> ()` |
| 178 | `pHFw.OUqB` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `pHFw.qbly` | func | `(i32) -> (i32)` |
| 180 | `pHFw.YAuf` | func | `(i32) -> (i32)` |
| 181 | `pHFw.fAVX` | func | `(i32 i32) -> (i32)` |
| 182 | `pHFw.jULX` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `pHFw.rqj0` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `pHFw.NTGJ` | func | `(i32) -> (i32)` |
| 185 | `pHFw.xsSA` | func | `(i32) -> (i32)` |
| 186 | `pHFw.cuym` | func | `(i32) -> (i32)` |
| 187 | `pHFw.zb3G` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `pHFw.XHkb` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `pHFw.CHiq` | func | `(i32 i32) -> ()` |
| 190 | `pHFw.xvHM` | func | `(i32 i32 i32) -> ()` |
| 191 | `pHFw.ZoWQ` | func | `(i32 i32) -> ()` |
| 192 | `pHFw.Thab` | func | `(i32 i32 i32) -> ()` |
| 193 | `pHFw.r1Za` | func | `(i32 i32) -> ()` |
| 194 | `pHFw.OnJP` | func | `(i32 i32) -> ()` |
| 195 | `pHFw.ay5x` | func | `(i32) -> (i32)` |
| 196 | `pHFw.a35H` | func | `(i32 i32) -> (i32)` |
| 197 | `pHFw.JqGc` | func | `(i32) -> ()` |
| 198 | `pHFw.ME2e` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `pHFw.m5mH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `pHFw.plbf` | func | `(i32 i32) -> ()` |
| 201 | `pHFw.W7dF` | func | `(i32 i32) -> ()` |
| 202 | `pHFw.iem9` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `pHFw.EneE` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `pHFw.Nzzz` | func | `(i32 f32) -> ()` |
| 205 | `pHFw.dozi` | func | `(i32 f32) -> ()` |
| 206 | `pHFw.KffK` | func | `(i32 i32) -> ()` |
| 207 | `pHFw.TC97` | func | `(i32 i32) -> ()` |
| 208 | `pHFw.ega1` | func | `(i32) -> (i32)` |
| 209 | `pHFw.luUP` | func | `(i32) -> (i32)` |
| 210 | `pHFw.qJAM` | func | `(i32) -> (i32)` |
| 211 | `pHFw.PaEC` | func | `(i32) -> (i32)` |
| 212 | `pHFw.NxmX` | func | `(i32 i32 i32) -> ()` |
| 213 | `pHFw.Bvb6` | func | `(i32 i32 i32) -> ()` |
| 214 | `pHFw.eK8l` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `pHFw.aibP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `pHFw.oQwS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `pHFw.ur7n` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `pHFw.hki5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `pHFw.IFT4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `pHFw.WwhT` | func | `(i32 i32) -> ()` |
| 221 | `pHFw.CkkU` | func | `(i32 i32) -> ()` |
| 222 | `pHFw.L8hh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `pHFw.PZgU` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `pHFw.dw3L` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `pHFw.DsoT` | func | `(i32 i32) -> ()` |
| 226 | `pHFw.vVi8` | func | `(i32 i32) -> ()` |
| 227 | `pHFw.ssRS` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `pHFw.ntSf` | func | `(i32) -> (i32)` |
| 229 | `pHFw.WrmB` | func | `(i32) -> (i32)` |
| 230 | `pHFw.D0mn` | func | `(i32 i32) -> ()` |
| 231 | `pHFw.xiLZ` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `pHFw.DHET` | func | `(i32 i32) -> ()` |
| 233 | `pHFw.KNiX` | func | `(i32 i32) -> ()` |
| 234 | `pHFw.k07s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `pHFw.rQRs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `pHFw.daYc` | func | `(i32 i32 i32) -> ()` |
| 237 | `pHFw.Z63G` | func | `(i32 i32 i32) -> ()` |
| 238 | `pHFw.LgBl` | func | `(i32 i32) -> ()` |
| 239 | `pHFw.DQP9` | func | `(i32 i32) -> ()` |
| 240 | `pHFw.w0Qb` | func | `(i32 i32) -> ()` |
| 241 | `pHFw.IBKQ` | func | `(i32 i32) -> ()` |
| 242 | `pHFw.d3OW` | func | `(i32 i32) -> ()` |
| 243 | `pHFw.AV4q` | func | `(i32 i32) -> ()` |
| 244 | `pHFw.sA3q` | func | `(i32 f32 f32) -> ()` |
| 245 | `pHFw.prBL` | func | `(i32 f32 f32) -> ()` |
| 246 | `pHFw.L8b6` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `pHFw.wIai` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `pHFw.qV16` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `pHFw.keJX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `pHFw.ekMn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `pHFw.em5R` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `pHFw.r29k` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `pHFw.n6mS` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `pHFw.ONgG` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `pHFw.ov2Q` | func | `(i32) -> ()` |
| 256 | `pHFw.hsUH` | func | `(i32 i32) -> ()` |
| 257 | `pHFw.PHfQ` | func | `(i32 i32) -> ()` |
| 258 | `pHFw.EraW` | func | `(i32 i32) -> ()` |
| 259 | `pHFw.Yb7m` | func | `(i32 i32) -> ()` |
| 260 | `pHFw.TCP3` | func | `(i32 i32) -> ()` |
| 261 | `pHFw.AN82` | func | `(i32 i32) -> ()` |
| 262 | `pHFw.KLMV` | func | `(i32 i32) -> ()` |
| 263 | `pHFw.UOA0` | func | `(i32 i32) -> ()` |
| 264 | `pHFw.ZRkj` | func | `(i32) -> (i32)` |
| 265 | `pHFw.CyhF` | func | `(i32) -> (i32)` |
| 266 | `pHFw.BwwW` | func | `(i32) -> (i32)` |
| 267 | `pHFw.dGs0` | func | `(i32) -> (i32)` |
| 268 | `pHFw.O9Mw` | func | `(i32) -> ()` |
| 269 | `pHFw.CLX3` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `pHFw.Gquz` | func | `(i32) -> ()` |
| 271 | `pHFw.Lyul` | func | `(i32) -> (i32)` |
| 272 | `pHFw.QvvR` | func | `(i32) -> (i32)` |
| 273 | `pHFw.fBRm` | func | `(i32 i32) -> ()` |
| 274 | `pHFw.BM3L` | func | `(i32) -> ()` |
| 275 | `pHFw.EhaA` | func | `(i32 i32) -> ()` |
| 276 | `pHFw.bDLV` | func | `(i32) -> (i32)` |
| 277 | `pHFw.rDHw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `pHFw.KcVP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `pHFw.m7qX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `pHFw.hn3t` | func | `(i32 i32) -> (i32)` |
| 281 | `pHFw.gQeQ` | func | `(i32 i32) -> (i32)` |
| 282 | `pHFw.evAX` | func | `(i32 i32) -> (i32)` |
| 283 | `pHFw.BecD` | func | `(f64) -> (i32)` |
| 284 | `pHFw.M1Ak` | func | `(i32 i32) -> (i32)` |
| 285 | `pHFw.NmD5` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `V753` | func | 1534 | `(i32 i32 i32 i32) -> (i32)` |
| `Mmkl` | func | 2762 | `(i32 i32) -> ()` |
| `QD3q` | func | 3118 | `(i32 i32 i32) -> (i32 i32)` |
| `Bx34` | func | 1302 | `(i32 i32 i32) -> (i32)` |
| `Q9rs` | func | 2122 | `(i32 i32) -> ()` |
| `XAh8` | func | 1580 | `(i32 i32 i32) -> (i32)` |
| `UKCs` | func | 1251 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `jO97` | func | 2601 | `(i32) -> (i32)` |
| `C58R` | func | 3169 | `(i32 i32 i32 i32) -> ()` |
| `FSuc` | func | 2574 | `(i32) -> (i32)` |
| `k8Kg` | func | 1642 | `(i32 i32) -> ()` |
| `owIm` | func | 1646 | `(i32 f64 f64 f64) -> (i32)` |
| `MAFj` | func | 2610 | `(i32) -> (i32)` |
| `Fjit` | func | 2528 | `(i32) -> (i32)` |
| `Lt4W` | func | 3135 | `(i32) -> (i32 i32)` |
| `OQqI` | func | 3249 | `(i32) -> ()` |
| `BhO2` | func | 2580 | `(i32) -> (i32)` |
| `i7RL` | func | 2942 | `(i32) -> (i32)` |
| `fEPJ` | func | 2575 | `(i32) -> (i32)` |
| `rdxE` | func | 2438 | `(i32 i32) -> (i32)` |
| `uc1Q` | func | 717 | `(f64) -> (f64)` |
| `LbH5` | func | 1430 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wgNk` | func | 2593 | `(i32) -> (i32)` |
| `FTkE` | func | 434 | `(i32 f64 i32) -> (i32)` |
| `IWO6` | func | 2611 | `(i32) -> (i32)` |
| `SMMG` | func | 3292 | `(i32) -> ()` |
| `VBX5` | func | 2557 | `(i32 i32) -> ()` |
| `pBQC` | func | 2004 | `(i32) -> (i32)` |
| `RFQV` | func | 2021 | `(i32 i32 i32 i32) -> ()` |
| `hkIJ` | func | 1949 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `h27m` | func | 2387 | `(i32 i32) -> ()` |
| `Bqbm` | func | 2612 | `(i32) -> (i32)` |
| `OTL5` | func | 3135 | `(i32) -> (i32 i32)` |
| `v8sj` | func | 1488 | `() -> (i32)` |
| `QNYN` | func | 2415 | `(i32 i32 i32 i32) -> ()` |
| `HKid` | func | 729 | `(i32 i32) -> (i32)` |
| `ePJw` | func | 3066 | `() -> ()` |
| `EBwi` | func | 1318 | `(i32) -> (i32)` |
| `qV5A` | func | 875 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `F6a7` | func | 2229 | `(i32 f64) -> (i32)` |
| `F6f4` | func | 2203 | `(i32) -> (i32)` |
| `FJXO` | func | 1931 | `(i32 i32) -> ()` |
| `qIYE` | func | 1138 | `(i32 i32) -> ()` |
| `lKyN` | func | 757 | `(i32 i32 i32 i32) -> (i32)` |
| `hrhj` | func | 1798 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sdhf` | func | 3087 | `(i32 i32) -> (i32)` |
| `p4wI` | func | 1431 | `(i32 f64 f64) -> (i32)` |
| `o2Kk` | func | 1566 | `(i32 i32) -> (i32)` |
| `O8lU` | func | 3147 | `() -> (i32 i32)` |
| `vzok` | func | 1303 | `(i32 i32 i32) -> ()` |
| `NxvM` | func | 3240 | `(i32) -> ()` |
| `OjX3` | func | 641 | `(i32 i32) -> (i32)` |
| `zWXY` | func | 1202 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UkoR` | func | 3093 | `(i32 i32 i32 i32) -> (i32)` |
| `NmRq` | func | 2509 | `(i32) -> (i32)` |
| `avPR` | func | 2899 | `(i32) -> (i32)` |
| `Uf8p` | func | 1530 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `BSmc` | func | 2298 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sTgL` | func | 2059 | `(i32 i32) -> ()` |
| `OE7g` | func | 1898 | `(i32 i32 i32 i32) -> (i32)` |
| `eWIu` | func | 3133 | `(i32) -> (i32 i32)` |
| `I8iu` | func | 1326 | `(i32) -> (i32)` |
| `Em3L` | func | 2909 | `(i32) -> (i32)` |
| `SQGK` | func | 1865 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Kxh2` | func | 2020 | `(i32) -> (i32)` |
| `y9or` | func | 1569 | `(i32 f64) -> (f64)` |
| `IU04` | func | 3125 | `(i32 i32) -> (i32 i32)` |
| `JMPM` | func | 1382 | `(i32 i32 i32) -> (i32)` |
| `dtKK` | func | 2482 | `(i32 i32 i32 i32) -> (i32)` |
| `B8Tz` | func | 2558 | `(i32) -> (i32)` |
| `Rj3j` | global | 2 | `` |
| `Mq13` | func | 2694 | `(i32 i32) -> ()` |
| `dwRH` | func | 2642 | `(i32 i32) -> ()` |
| `ZPhD` | func | 3177 | `(i32 i32 i32) -> ()` |
| `xtHM` | func | 2356 | `(i32 i32) -> ()` |
| `Rpde` | func | 3134 | `(i32) -> (i32 i32)` |
| `zccz` | func | 1553 | `(i32 i32) -> (i32)` |
| `rLr0` | func | 2573 | `(i32) -> (i32)` |
| `sooO` | func | 2579 | `(i32) -> (i32)` |
| `Lrft` | func | 1483 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `fU00` | func | 3148 | `() -> (i32 i32)` |
| `Rxh0` | func | 3146 | `() -> (i32 i32)` |
| `gcfP` | func | 3124 | `(i32 i32) -> (i32 i32)` |
| `EFpW` | func | 3099 | `(i32 i32) -> ()` |
| `MVGV` | func | 1282 | `(i32 i32) -> (i32)` |
| `BnTy` | func | 3128 | `(i32 i32) -> (i32 i32)` |
| `P7R4` | func | 1880 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `b7FT` | func | 3314 | `() -> (i32)` |
| `VYg5` | func | 2675 | `(i32) -> ()` |
| `EcUn` | func | 3315 | `() -> (i32)` |
| `a8Y7` | func | 1252 | `(i32 i32 i32 i32) -> (i32)` |
| `w1qO` | func | 2774 | `(i32 i32) -> ()` |
| `OntE` | func | 2470 | `(i32 i32) -> (i32)` |
| `rr7q` | func | 3132 | `(i32) -> (i32 i32)` |
| `EVvn` | func | 2591 | `(i32) -> (i32)` |
| `gClf` | func | 3122 | `(i32 i32) -> (i32 i32)` |
| `NEue` | func | 1630 | `(i32 i32) -> (i32)` |
| `m8YO` | func | 2571 | `(i32) -> (f64)` |
| `KkoW` | func | 2433 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `bNUZ` | func | 2441 | `(i32 i32) -> (i32)` |
| `fwtg` | func | 2357 | `(i32 f64) -> (i32)` |
| `ogSZ` | func | 1455 | `(i32 i32) -> (i32)` |
| `ecfD` | global | 1 | `` |
| `z4Bk` | func | 939 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sI2Y` | func | 1437 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `VCfH` | func | 1714 | `(i32) -> ()` |
| `zZt3` | func | 2526 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `wVY3` | func | 2879 | `(i32) -> (i32)` |
| `d88j` | func | 3291 | `(i32) -> (i32)` |
| `fcJP` | func | 1685 | `(i32 i32 i32 i32) -> (i32)` |
| `XO7I` | func | 1540 | `(i32 i32) -> (i32)` |
| `oASQ` | func | 1793 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kcYT` | func | 719 | `(i32) -> (i32)` |
| `QfqM` | func | 1923 | `(i32 i32 f64 f64 f64) -> ()` |
| `Ikv5` | func | 2241 | `(i32 i32) -> (i32)` |
| `Od6I` | func | 1812 | `(i32 i32) -> (i32)` |
| `dNW0` | func | 1565 | `(i32 i32) -> (i32)` |
| `oDNi` | func | 1942 | `(i32 i32) -> (i32)` |
| `PkR4` | func | 2603 | `(i32 i32) -> (i32)` |
| `iNL5` | func | 2587 | `(i32 i32) -> ()` |
| `QV2h` | func | 3178 | `(i32 i32) -> ()` |
| `ZPdU` | func | 1257 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `r9gp` | func | 2439 | `(i32 i32) -> (i32)` |
| `uSBe` | func | 930 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `oSHb` | func | 2920 | `(i32) -> ()` |
| `FxNw` | func | 3205 | `() -> (i32)` |
| `E6gR` | func | 2272 | `(i32 i32) -> (i32)` |
| `g25o` | func | 3287 | `() -> (f64)` |
| `UWNe` | func | 2657 | `() -> (i32)` |
| `eLq2` | func | 3233 | `(i32 i32 i32) -> ()` |
| `hKFM` | func | 1755 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `XvPO` | func | 3241 | `() -> ()` |
| `EkJ3` | func | 698 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bts3` | func | 912 | `(i32 i32) -> (i32)` |
| `hKQC` | func | 2576 | `(i32) -> (i32)` |
| `q9Y6` | func | 2148 | `(i32 i32) -> (i32)` |
| `mtav` | func | 3117 | `(i32 i32 i32) -> (i32 i32)` |
| `L3Tf` | func | 3126 | `(i32 i32) -> (i32 i32)` |
| `TSgs` | func | 2886 | `(i32) -> (i32)` |
| `k8FG` | func | 2577 | `(i32) -> (i32)` |
| `jHtD` | func | 1492 | `(i32) -> (i32)` |
| `Pcvs` | func | 685 | `(i32 i32) -> (i32)` |
| `t3RV` | func | 2656 | `(i32) -> ()` |
| `ITe4` | func | 2695 | `() -> (i32)` |
| `Bfir` | func | 2440 | `(i32 i32) -> (i32)` |
| `XCcJ` | func | 3123 | `(i32 i32) -> (i32 i32)` |
| `h8yj` | func | 608 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `fpP0` | func | 3136 | `(i32) -> (i32 i32)` |
| `NbS7` | func | 578 | `(i32 i32 i32) -> (i32)` |
| `nLla` | func | 2588 | `(i32) -> ()` |
| `tpHU` | func | 911 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `NPh0` | func | 2572 | `(i32) -> (i32)` |
| `NyKq` | func | 2590 | `(i32) -> (i32)` |
| `HGIp` | func | 1601 | `(i32 i32 i32 i32) -> (i32)` |
| `ou5h` | func | 1340 | `(i32 i32) -> (i32)` |
| `ewsI` | func | 781 | `(i32 i32 i32) -> (i32)` |
| `LPZX` | func | 1957 | `(i32) -> ()` |
| `dQzm` | func | 1875 | `() -> (i32)` |
| `NhdN` | func | 1363 | `(i32) -> ()` |
| `ecUy` | func | 1366 | `(i32 i32) -> (i32)` |
| `NOEy` | func | 2103 | `(i32 f64 f64 f64) -> (i32)` |
| `lNTi` | func | 2602 | `(i32 i32) -> (i32)` |
| `d8P0` | func | 2592 | `(i32 i32) -> ()` |
| `qte3` | func | 3127 | `(i32 i32) -> (i32 i32)` |
| `QqZA` | func | 2578 | `(i32) -> (i32)` |
| `wu3C` | func | 1512 | `(i32 i32 i32 i32) -> ()` |
| `ZlIu` | func | 2086 | `(i32 f64) -> (i32)` |
| `Vxt4` | func | 1137 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 753 · max 753
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2081760, `i32` = i32.const 2082404

## Functions

- 3,039 bodies · 4,266,261 code bytes · avg 1.4 KB
- instruction scan: 3,039 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 162 |
| <= 64 bytes | 104 |
| <= 128 bytes | 261 |
| <= 256 bytes | 387 |
| <= 512 bytes | 726 |
| <= 1024 bytes | 610 |
| <= 2048 bytes | 428 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 99 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,964 | 89,881 | local.get×26491, i32.const×9933, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 141 | 110,453 | 53,561 | local.get×14986, i32.const×6396, i32.add×3142, local.set×3026, i32.load×2962 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 133 | 60,096 | 27,232 | local.get×7949, i32.const×3455, local.set×1478, i32.add×1346, i32.load×1312 |
| 3 | `(i32 i32) -> ()` | 69 | 36,740 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,967 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,702 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 19,760 | 9,413 | local.get×2342, i32.load×1217, local.tee×988, i32.const×923, end×666 |
| 8 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,966 | 8,628 | local.get×2441, i32.const×1133, i32.load×509, local.tee×395, i32.add×393 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,892 | 8,918 | local.get×2505, i32.const×1116, local.set×435, local.tee×387, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,152 | 8,967 | local.get×2799, i32.const×1004, local.set×576, i32.load×450, i32.add×439 |
| 19 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,349 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 27 | `(i32 i32 i32 i32) -> (i32)` | 59 | 23,651 | 10,988 | local.get×3007, i32.const×1424, i32.load×630, i32.add×618, local.set×589 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,863 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 213 | `(i32 i32) -> ()` | 10 | 34,011 | 16,418 | local.get×5815, i32.load×1598, i32.const×1231, end×1038, i32.add×930 |
| 235 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 750 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1656 | `(i32 i32) -> (i32)` | 181 | 55,553 | 20,083 | local.get×6681, i32.const×2605, i64.store×1973, i64.const×1094, i64.load×1094 |
| 2091 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2715 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 2990 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3009 | `(i32 i32) -> ()` | 146 | 34,383 | 15,292 | local.get×4289, i32.const×1997, local.set×814, local.tee×744, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020489f0053-underwatermesh-020581f0043-underwatermesh-020589f0043-underwatermesh-04408040052-underwatermesh-044480
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 570,053 |
| `i32.const` | 238,840 |
| `local.tee` | 103,878 |
| `local.set` | 100,640 |
| `i32.load` | 99,066 |
| `i32.add` | 91,617 |
| `end` | 84,180 |
| `br_if` | 68,837 |
| `i32.store` | 48,980 |
| `block` | 39,646 |
| `i64.store` | 34,153 |
| `i64.const` | 33,969 |
| `if` | 32,214 |
| `call` | 31,192 |
| `i32.sub` | 25,548 |
| `i64.load` | 25,163 |
| `br` | 24,880 |
| `i32.eqz` | 20,933 |
| `i32.and` | 17,707 |
| `select` | 17,387 |
| `i32.shl` | 17,286 |
| `i32.ne` | 16,907 |
| `i32.load8_u` | 16,684 |
| `i32.eq` | 15,154 |
| `i32.store8` | 13,490 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,039/3,039 (degraded: 0)
