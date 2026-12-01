# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `1zrnn8.1a81ae0c` · analyzed 2026-12-02T00:56:55+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.6b3558a02555dd436d47.wasm
> 5,165,270 bytes (4.9 MB) · sha256 `468befb9d242d35a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,082,112 → 5,165,270 bytes (+83,158)
- defined functions 3,002 → 3,034
- imported functions 286 → 287
- code bytes 4,217,291 → 4,296,824
- data bytes 817,208 → 820,690
- name-section module id `9223cccdb0e3ecaa.11002` → `71f64d8ad716e2e1.11045`
- import signatures: +1 × `(i32 i32 i32 i32) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCER`; `bloxdFragmentBlockPositionposition: vec3f, normal: vec3fblox`; `markbytesplanedetailstartTimeABarmtextBytespeakTextBytesboar`
- removed embedded strings: `                                                            `; `MAX_VERTEX_ATTRIBSMAX_TEXTURE_SIZEMAX_TEXTURE_IMAGE_UNITSMAX`; `VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREF`; `attempted to take ownership of Rust value while it was borro`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,034 / 287 |
| Exports / imports | 169 / 288 |
| Code bytes (function bodies) | 4,296,824 (4.1 MB) |
| Total local variables | 33,082 |
| Instructions (scanable bodies) | 2,016,584 |
| Data segments / bytes | 3,846 / 820,690 |
| Element segments / entries | 1 / 752 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `71f64d8ad716e2e1.11045` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,560 | 183 |
| 2 | import | 3,462 | 288 |
| 3 | function | 3,091 | 3034 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,511 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,302,414 | 3034 |
| 11 | data | 851,775 | 3846 |
| 0 | custom:name | 30 | — |

## Types

183 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

288 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Pip7.sWta` | memory | `[128..14648]` |
| 0 | `Pip7.WVsX` | func | `(i32) -> (f64)` |
| 1 | `Pip7.lso9` | func | `() -> (i32)` |
| 2 | `Pip7.WwIe` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Pip7.u9Bz` | func | `(i32) -> ()` |
| 4 | `Pip7.nRfY` | func | `(i32 i32) -> (i32)` |
| 5 | `Pip7.eSPe` | func | `(i32) -> (i32)` |
| 6 | `Pip7.tTHE` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `Pip7.p4Ou` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Pip7.uKWR` | func | `(i32) -> (i32)` |
| 9 | `Pip7.WNfO` | func | `(i32 i32) -> ()` |
| 10 | `Pip7.UN8F` | func | `(i32 i32) -> ()` |
| 11 | `Pip7.nbZB` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `Pip7.ZuqK` | func | `(i32 i32) -> (i32)` |
| 13 | `Pip7.dL6f` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `Pip7.iY6G` | func | `(i32) -> (i32)` |
| 15 | `Pip7.x3sW` | func | `(i32 i32) -> (i32)` |
| 16 | `Pip7.lZoP` | func | `(i32 i32) -> (i32)` |
| 17 | `Pip7.iYwX` | func | `(i32 i32) -> ()` |
| 18 | `Pip7.yi70` | func | `(i32) -> (i32)` |
| 19 | `Pip7.dvWs` | func | `(i32) -> (i32)` |
| 20 | `Pip7.VMF6` | func | `(i32) -> (i32)` |
| 21 | `Pip7.mAj9` | func | `(i32) -> ()` |
| 22 | `Pip7.JwQo` | func | `(i32 i32) -> ()` |
| 23 | `Pip7.jfGy` | func | `(i32 i32) -> ()` |
| 24 | `Pip7.rfPQ` | func | `(i32 i32) -> (i32)` |
| 25 | `Pip7.uFJx` | func | `(i32 i32) -> ()` |
| 26 | `Pip7.Wvqs` | func | `(i32 i32) -> (i32)` |
| 27 | `Pip7.rtHG` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `Pip7.KCEd` | func | `(i32) -> (i32)` |
| 29 | `Pip7.ZVu5` | func | `() -> (f64)` |
| 30 | `Pip7.oQDq` | func | `(i32 i32) -> ()` |
| 31 | `Pip7.LUYQ` | func | `(i32) -> (i32)` |
| 32 | `Pip7.dnYC` | func | `(i32) -> (i32)` |
| 33 | `Pip7.QEgZ` | func | `(i32) -> ()` |
| 34 | `Pip7.KnKJ` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `Pip7.MbhZ` | func | `(i32) -> (i32)` |
| 36 | `Pip7.E9G4` | func | `(i32) -> (i32)` |
| 37 | `Pip7.NOdX` | func | `(i32) -> (i32)` |
| 38 | `Pip7.RD2q` | func | `(i32 i32) -> (i32)` |
| 39 | `Pip7.GaP8` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `Pip7.jHEk` | func | `(i32) -> (i32)` |
| 41 | `Pip7.UCFV` | func | `(i32 i32) -> ()` |
| 42 | `Pip7.VKMc` | func | `(i32 i32) -> (i32)` |
| 43 | `Pip7.hQM6` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `Pip7.akDa` | func | `(i32) -> (i32)` |
| 45 | `Pip7.SFAn` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `Pip7.OQ4K` | func | `(i32) -> (i32)` |
| 47 | `Pip7.n0Po` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `Pip7.Kh1F` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 49 | `Pip7.eyWm` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 50 | `Pip7.tH3K` | func | `(i32) -> (i32)` |
| 51 | `Pip7.R4AQ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 52 | `Pip7.gPmp` | func | `(i32 i32 i32) -> ()` |
| 53 | `Pip7.KZQU` | func | `(i32 i32 i32) -> ()` |
| 54 | `Pip7.hITi` | func | `(i32 i32 i32) -> ()` |
| 55 | `Pip7.fJuv` | func | `(i32 i32) -> ()` |
| 56 | `Pip7.qlEs` | func | `(i32 i32) -> ()` |
| 57 | `Pip7.sCsd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `Pip7.wcvk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `Pip7.cjSq` | func | `(i32 f32 f32) -> ()` |
| 60 | `Pip7.BgSU` | func | `(i32 f32 f32) -> ()` |
| 61 | `Pip7.F89W` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `Pip7.a4Zh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `Pip7.jn5S` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `Pip7.rez8` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `Pip7.dPFU` | func | `(i32 i32 i32) -> ()` |
| 66 | `Pip7.Mekt` | func | `(i32 i32 i32) -> ()` |
| 67 | `Pip7.Q5QM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `Pip7.wzDR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `Pip7.SpoN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `Pip7.eD1D` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `Pip7.Toxw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `Pip7.zIox` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `Pip7.SqFH` | func | `(i32) -> (i32)` |
| 74 | `Pip7.yqkh` | func | `(i32) -> ()` |
| 75 | `Pip7.NKcT` | func | `(i32) -> (i32)` |
| 76 | `Pip7.uGHD` | func | `(i32 i32) -> (i32)` |
| 77 | `Pip7.h8gT` | func | `(i32 i32 i32) -> (i32)` |
| 78 | `Pip7.EyWI` | func | `(i32 i32 i32) -> ()` |
| 79 | `Pip7.NiQ9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 80 | `Pip7.gtzT` | func | `() -> (f64)` |
| 81 | `Pip7.evrB` | func | `() -> (f64)` |
| 82 | `Pip7.WAVU` | func | `(i32 i32) -> ()` |
| 83 | `Pip7.h2Jw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 84 | `Pip7.GDHF` | func | `(i32 i32 i32) -> ()` |
| 85 | `Pip7.Kwbe` | func | `(i32 i32 i32) -> ()` |
| 86 | `Pip7.tvfZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `Pip7.DqL6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `Pip7.Ibs0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `Pip7.QvK7` | func | `(i32 i32) -> ()` |
| 90 | `Pip7.p3ix` | func | `(i32 i32) -> ()` |
| 91 | `Pip7.WOAv` | func | `(i32) -> (i32)` |
| 92 | `Pip7.zlTX` | func | `(i32 i32) -> ()` |
| 93 | `Pip7.abvk` | func | `(i32 i32) -> ()` |
| 94 | `Pip7.aM1D` | func | `(i32 i32 i32) -> ()` |
| 95 | `Pip7.XZqE` | func | `(i32 i32 i32) -> ()` |
| 96 | `Pip7.v5iH` | func | `(i32) -> (i32)` |
| 97 | `Pip7.ZTjo` | func | `(i32) -> (i32)` |
| 98 | `Pip7.RBrh` | func | `(i32 i32) -> (i32)` |
| 99 | `Pip7.aNT8` | func | `(i32 i32) -> (i32)` |
| 100 | `Pip7.CUtb` | func | `(i32 i32) -> ()` |
| 101 | `Pip7.lo2J` | func | `(i32 i32) -> ()` |
| 102 | `Pip7.v1QB` | func | `(i32 i32 i32) -> ()` |
| 103 | `Pip7.XTmw` | func | `(i32 i32 i32) -> ()` |
| 104 | `Pip7.WzaY` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `Pip7.rTWl` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `Pip7.pChh` | func | `(i32 i32 f32) -> ()` |
| 107 | `Pip7.zHt8` | func | `(i32 i32 f32) -> ()` |
| 108 | `Pip7.WcXA` | func | `(i32 i32 i32) -> ()` |
| 109 | `Pip7.ysVC` | func | `(i32 i32 i32) -> ()` |
| 110 | `Pip7.v4F2` | func | `(i32 i32 i32) -> ()` |
| 111 | `Pip7.d74k` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `Pip7.XHWo` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `Pip7.jwkI` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `Pip7.qjEm` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `Pip7.lFmS` | func | `(i32 i32) -> ()` |
| 116 | `Pip7.UeO6` | func | `(i32 i32) -> ()` |
| 117 | `Pip7.gyfg` | func | `(i32 i32) -> ()` |
| 118 | `Pip7.CuFv` | func | `(i32 i32) -> ()` |
| 119 | `Pip7.vj7L` | func | `(i32) -> (i32)` |
| 120 | `Pip7.oxbt` | func | `(i32) -> (i32)` |
| 121 | `Pip7.lQw6` | func | `(i32) -> (i32)` |
| 122 | `Pip7.ZAEt` | func | `(i32) -> (i32)` |
| 123 | `Pip7.ayEA` | func | `(i32 i32) -> ()` |
| 124 | `Pip7.AqFj` | func | `(i32 i32) -> ()` |
| 125 | `Pip7.mghb` | func | `(i32 i32) -> ()` |
| 126 | `Pip7.QQWH` | func | `(i32 i32) -> ()` |
| 127 | `Pip7.fpiE` | func | `(i32 i32) -> ()` |
| 128 | `Pip7.pACD` | func | `(i32 i32) -> ()` |
| 129 | `Pip7.mHcP` | func | `(i32 i32) -> (i32)` |
| 130 | `Pip7.j1Pb` | func | `(i32 i32) -> (i32)` |
| 131 | `Pip7.JBoN` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `Pip7.ktqY` | func | `(i32 i32 i32 i32) -> ()` |
| 133 | `Pip7.I9bq` | func | `(i32 i32) -> ()` |
| 134 | `Pip7.Dtqq` | func | `(i32 i32) -> ()` |
| 135 | `Pip7.h2EI` | func | `(i32) -> (i32)` |
| 136 | `Pip7.sxMS` | func | `(i32) -> (i32)` |
| 137 | `Pip7.gM2c` | func | `(i32) -> (i32)` |
| 138 | `Pip7.Hl4m` | func | `(i32 i32) -> ()` |
| 139 | `Pip7.b7Ly` | func | `(i32 i32) -> ()` |
| 140 | `Pip7.Pz7I` | func | `(i32 i32 i32) -> ()` |
| 141 | `Pip7.NHQC` | func | `(i32 i32 i32) -> ()` |
| 142 | `Pip7.vNcx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `Pip7.mdrh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 144 | `Pip7.v3HB` | func | `(i32 i32 i32) -> ()` |
| 145 | `Pip7.BOpz` | func | `(i32 i32 i32) -> ()` |
| 146 | `Pip7.Brf6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `Pip7.r2fr` | func | `(i32 i32 i32 i32) -> (i32)` |
| 148 | `Pip7.XQAE` | func | `(i32 i32 i32) -> ()` |
| 149 | `Pip7.JMyd` | func | `(i32 i32 i32) -> ()` |
| 150 | `Pip7.oVDZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `Pip7.IGIg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `Pip7.Bn0m` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `Pip7.sr9m` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `Pip7.KOri` | func | `(i32 i32 i32) -> (i32)` |
| 155 | `Pip7.O1Fd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `Pip7.CtiD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 157 | `Pip7.t09w` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `Pip7.DAKG` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `Pip7.BXUl` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `Pip7.Cg4S` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 161 | `Pip7.vnPs` | func | `(i32) -> (i32)` |
| 162 | `Pip7.w7Fa` | func | `(i32) -> (i32)` |
| 163 | `Pip7.ffBy` | func | `(i32) -> (i32)` |
| 164 | `Pip7.HDmN` | func | `() -> (i32)` |
| 165 | `Pip7.TlgO` | func | `() -> (i32)` |
| 166 | `Pip7.xz7l` | func | `() -> (i32)` |
| 167 | `Pip7.CsBo` | func | `() -> (i32)` |
| 168 | `Pip7.ipc3` | func | `(i32 i32) -> (i32)` |
| 169 | `Pip7.TPTX` | func | `(i32) -> ()` |
| 170 | `Pip7.XOXL` | func | `(i32) -> (i32)` |
| 171 | `Pip7.QiNp` | func | `(i32) -> (i32)` |
| 172 | `Pip7.P3Lh` | func | `(i32 i32) -> ()` |
| 173 | `Pip7.WHfM` | func | `(i32) -> (i32)` |
| 174 | `Pip7.Fzfz` | func | `(i32 i32) -> ()` |
| 175 | `Pip7.xEO0` | func | `(i32) -> (i32)` |
| 176 | `Pip7.GtLH` | func | `(i32) -> (i32)` |
| 177 | `Pip7.j0sb` | func | `(i32) -> ()` |
| 178 | `Pip7.hAWR` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `Pip7.ACRN` | func | `(i32) -> (i32)` |
| 180 | `Pip7.eIzP` | func | `(i32) -> (i32)` |
| 181 | `Pip7.WARc` | func | `(i32 i32) -> (i32)` |
| 182 | `Pip7.TxSd` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `Pip7.ZFBc` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `Pip7.Cwnh` | func | `(i32) -> (i32)` |
| 185 | `Pip7.bhSN` | func | `(i32) -> (i32)` |
| 186 | `Pip7.yDKG` | func | `(i32) -> (i32)` |
| 187 | `Pip7.y9ay` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `Pip7.dd26` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `Pip7.NZhk` | func | `(i32 i32) -> ()` |
| 190 | `Pip7.XiH1` | func | `(i32 i32 i32) -> ()` |
| 191 | `Pip7.v8OJ` | func | `(i32 i32) -> ()` |
| 192 | `Pip7.JhHC` | func | `(i32 i32 i32) -> ()` |
| 193 | `Pip7.BvPr` | func | `(i32 i32) -> ()` |
| 194 | `Pip7.pWvv` | func | `(i32 i32) -> ()` |
| 195 | `Pip7.Btc4` | func | `(i32) -> (i32)` |
| 196 | `Pip7.YG5S` | func | `(i32 i32) -> (i32)` |
| 197 | `Pip7.ASVm` | func | `(i32) -> ()` |
| 198 | `Pip7.tfWT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `Pip7.C3q1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `Pip7.Kml3` | func | `(i32 i32) -> ()` |
| 201 | `Pip7.Q9nk` | func | `(i32 i32) -> ()` |
| 202 | `Pip7.S7eM` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `Pip7.RQp5` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `Pip7.HkfL` | func | `(i32 f32) -> ()` |
| 205 | `Pip7.BBto` | func | `(i32 f32) -> ()` |
| 206 | `Pip7.AWAj` | func | `(i32 i32) -> ()` |
| 207 | `Pip7.X6nM` | func | `(i32 i32) -> ()` |
| 208 | `Pip7.rxBZ` | func | `(i32) -> (i32)` |
| 209 | `Pip7.Vt3m` | func | `(i32) -> (i32)` |
| 210 | `Pip7.Hhyw` | func | `(i32) -> (i32)` |
| 211 | `Pip7.QVHn` | func | `(i32) -> (i32)` |
| 212 | `Pip7.obfs` | func | `(i32 i32 i32) -> ()` |
| 213 | `Pip7.lgDt` | func | `(i32 i32 i32) -> ()` |
| 214 | `Pip7.gnrs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `Pip7.qPsE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `Pip7.kqyT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `Pip7.BK7T` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `Pip7.eNw1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `Pip7.PRIF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `Pip7.nmZG` | func | `(i32 i32) -> ()` |
| 221 | `Pip7.BlhV` | func | `(i32 i32) -> ()` |
| 222 | `Pip7.WmGO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `Pip7.WDCd` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `Pip7.GSTY` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `Pip7.CsiD` | func | `(i32 i32) -> ()` |
| 226 | `Pip7.lK1m` | func | `(i32 i32) -> ()` |
| 227 | `Pip7.KlyC` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `Pip7.sS2Z` | func | `(i32) -> (i32)` |
| 229 | `Pip7.OMbU` | func | `(i32) -> (i32)` |
| 230 | `Pip7.JC7x` | func | `(i32 i32) -> ()` |
| 231 | `Pip7.IMBt` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `Pip7.pEno` | func | `(i32 i32) -> ()` |
| 233 | `Pip7.uBAD` | func | `(i32 i32) -> ()` |
| 234 | `Pip7.Gezs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `Pip7.R0Yd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `Pip7.YuOw` | func | `(i32 i32 i32) -> ()` |
| 237 | `Pip7.UI4b` | func | `(i32 i32 i32) -> ()` |
| 238 | `Pip7.m9Ha` | func | `(i32 i32) -> ()` |
| 239 | `Pip7.eXri` | func | `(i32 i32) -> ()` |
| 240 | `Pip7.XqFo` | func | `(i32 i32) -> ()` |
| 241 | `Pip7.SsSo` | func | `(i32 i32) -> ()` |
| 242 | `Pip7.veUI` | func | `(i32 i32) -> ()` |
| 243 | `Pip7.AARx` | func | `(i32 i32) -> ()` |
| 244 | `Pip7.n4iB` | func | `(i32 f32 f32) -> ()` |
| 245 | `Pip7.TCfy` | func | `(i32 f32 f32) -> ()` |
| 246 | `Pip7.Kihm` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `Pip7.OBh3` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `Pip7.wBOF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `Pip7.mDMH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `Pip7.BxIG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `Pip7.A1XI` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `Pip7.oq4N` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `Pip7.m8i9` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `Pip7.kv3X` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `Pip7.uKb1` | func | `(i32) -> ()` |
| 256 | `Pip7.dqZE` | func | `(i32 i32) -> ()` |
| 257 | `Pip7.yhjV` | func | `(i32 i32) -> ()` |
| 258 | `Pip7.roj9` | func | `(i32 i32) -> ()` |
| 259 | `Pip7.HwKL` | func | `(i32 i32) -> ()` |
| 260 | `Pip7.t1DW` | func | `(i32 i32) -> ()` |
| 261 | `Pip7.rviv` | func | `(i32 i32) -> ()` |
| 262 | `Pip7.aKdL` | func | `(i32 i32) -> ()` |
| 263 | `Pip7.jomT` | func | `(i32 i32) -> ()` |
| 264 | `Pip7.CHbG` | func | `(i32) -> (i32)` |
| 265 | `Pip7.DleG` | func | `(i32) -> (i32)` |
| 266 | `Pip7.rMuF` | func | `(i32) -> (i32)` |
| 267 | `Pip7.GKSg` | func | `(i32) -> (i32)` |
| 268 | `Pip7.Og2L` | func | `(i32) -> ()` |
| 269 | `Pip7.Tndy` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `Pip7.mLeq` | func | `(i32) -> ()` |
| 271 | `Pip7.J8Ku` | func | `(i32) -> (i32)` |
| 272 | `Pip7.OeRz` | func | `(i32) -> (i32)` |
| 273 | `Pip7.S70n` | func | `(i32 i32) -> ()` |
| 274 | `Pip7.yrzu` | func | `(i32) -> ()` |
| 275 | `Pip7.cPmk` | func | `(i32 i32) -> ()` |
| 276 | `Pip7.tIHk` | func | `(i32) -> (i32)` |
| 277 | `Pip7.ymZH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `Pip7.LiDc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `Pip7.H1ZJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `Pip7.ZkZi` | func | `(i32 i32 i32 i32) -> ()` |
| 281 | `Pip7.KsNL` | func | `(i32 i32) -> (i32)` |
| 282 | `Pip7.JLkO` | func | `(i32 i32) -> (i32)` |
| 283 | `Pip7.sDAV` | func | `(i32 i32) -> (i32)` |
| 284 | `Pip7.g544` | func | `(f64) -> (i32)` |
| 285 | `Pip7.deSJ` | func | `(i32 i32) -> (i32)` |
| 286 | `Pip7.i3Ks` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `olIt` | func | 2299 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nJW7` | func | 3134 | `(i32) -> (i32 i32)` |
| `EgHd` | func | 1296 | `(i32 i32) -> (i32)` |
| `E3A9` | func | 1452 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `qygF` | func | 3132 | `(i32) -> (i32 i32)` |
| `rkAk` | func | 2594 | `(i32) -> (i32)` |
| `k2Mv` | func | 3144 | `() -> (i32 i32)` |
| `jvHq` | func | 2418 | `(i32 i32 i32 i32) -> ()` |
| `DhUR` | func | 2274 | `(i32 i32) -> (i32)` |
| `YvtY` | func | 3146 | `() -> (i32 i32)` |
| `yh9r` | func | 1698 | `(i32 i32 i32 i32) -> (i32)` |
| `Jife` | func | 3066 | `() -> ()` |
| `xNvo` | func | 1269 | `(i32 i32 i32 i32) -> (i32)` |
| `jxym` | func | 1473 | `(i32 i32) -> (i32)` |
| `MoES` | func | 3123 | `(i32 i32) -> (i32 i32)` |
| `KopT` | func | 1341 | `(i32) -> (i32)` |
| `Z5bc` | func | 1399 | `(i32 i32 i32) -> (i32)` |
| `LCkY` | func | 2444 | `(i32 i32) -> (i32)` |
| `STDl` | func | 2696 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `GIxl` | func | 2066 | `(i32 i32) -> ()` |
| `UoyB` | func | 2357 | `(i32 i32) -> ()` |
| `Lczo` | func | 3174 | `(i32 i32 i32) -> ()` |
| `TkYl` | func | 2591 | `(i32 i32) -> ()` |
| `qBee` | func | 635 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hiVA` | func | 3129 | `(i32) -> (i32 i32)` |
| `Y553` | func | 1645 | `(i32 i32) -> (i32)` |
| `rk2I` | func | 2010 | `(i32) -> (i32)` |
| `Ckt2` | func | 3310 | `() -> (i32)` |
| `SftK` | func | 2095 | `(i32 f64) -> (i32)` |
| `zuqx` | func | 1934 | `(i32 i32 f64 f64 f64) -> ()` |
| `F8ej` | func | 3121 | `(i32 i32) -> (i32 i32)` |
| `GE9Y` | func | 2578 | `(i32) -> (i32)` |
| `babz` | func | 2441 | `(i32 i32) -> (i32)` |
| `acio` | func | 1880 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `iuZR` | func | 1274 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `pusM` | func | 1383 | `(i32 i32) -> (i32)` |
| `vCj4` | func | 3130 | `(i32) -> (i32 i32)` |
| `iKe6` | func | 2442 | `(i32 i32) -> (i32)` |
| `HBCa` | func | 2592 | `(i32) -> ()` |
| `jqAu` | func | 2562 | `(i32 i32) -> ()` |
| `P6dn` | func | 2112 | `(i32 f64 f64 f64) -> (i32)` |
| `i1yh` | func | 771 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `STbr` | func | 3203 | `() -> (i32)` |
| `G0QL` | func | 1543 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NaGG` | func | 438 | `(i32 f64 i32) -> (i32)` |
| `kk1x` | func | 3236 | `(i32) -> ()` |
| `EG57` | func | 1155 | `(i32 i32) -> (i32)` |
| `XyEn` | func | 2596 | `(i32 i32) -> ()` |
| `rnLv` | func | 3091 | `(i32 i32 i32 i32) -> (i32)` |
| `GKaD` | func | 2243 | `(i32 i32) -> (i32)` |
| `qoM2` | func | 2563 | `(i32) -> (i32)` |
| `p3Gs` | func | 2922 | `(i32) -> ()` |
| `yV7e` | func | 2597 | `(i32) -> (i32)` |
| `PIUY` | func | 943 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `VWXs` | func | 2606 | `(i32 i32) -> (i32)` |
| `qzI2` | func | 1825 | `(i32 i32) -> (i32)` |
| `YCEw` | func | 1657 | `(i32 i32) -> ()` |
| `z6p7` | func | 2577 | `(i32) -> (i32)` |
| `hOIS` | func | 1268 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `nIjX` | func | 1315 | `(i32 i32 i32) -> (i32)` |
| `tE12` | func | 2880 | `(i32) -> (i32)` |
| `ReHR` | func | 733 | `(i32 i32) -> (i32)` |
| `jr6M` | func | 2901 | `(i32) -> (i32)` |
| `aFGR` | func | 2516 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `aHhl` | func | 2029 | `(i32 i32 i32 i32) -> ()` |
| `EXo6` | func | 2616 | `(i32) -> (i32)` |
| `o4aR` | func | 647 | `(i32 i32) -> (i32)` |
| `ZzqV` | func | 2443 | `(i32 i32) -> (i32)` |
| `PVxC` | func | 884 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `U7WT` | func | 2358 | `(i32 f64) -> (i32)` |
| `FcRl` | func | 1614 | `(i32 i32 i32 i32) -> (i32)` |
| `najs` | func | 2207 | `(i32) -> (i32)` |
| `f8j1` | func | 1953 | `(i32 i32) -> (i32)` |
| `Opvw` | func | 3131 | `(i32) -> (i32 i32)` |
| `fige` | func | 1812 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PFH5` | func | 1495 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `F5nm` | func | 2647 | `(i32 i32) -> ()` |
| `vRBp` | func | 2944 | `(i32) -> (i32)` |
| `t22C` | func | 922 | `(i32 i32) -> (i32)` |
| `P0Cv` | func | 3124 | `(i32 i32) -> (i32 i32)` |
| `C6LB` | func | 2582 | `(i32) -> (i32)` |
| `rMNa` | func | 2028 | `(i32) -> (i32)` |
| `UaFM` | func | 3311 | `() -> (i32)` |
| `K0ni` | func | 2911 | `(i32) -> (i32)` |
| `AdL4` | func | 3122 | `(i32 i32) -> (i32 i32)` |
| `Q4cf` | func | 1156 | `(i32 i32) -> ()` |
| `J0yy` | func | 1967 | `(i32) -> ()` |
| `kp5B` | func | 3120 | `(i32 i32) -> (i32 i32)` |
| `Ey70` | func | 1889 | `() -> (i32)` |
| `UvOI` | func | 2605 | `(i32) -> (i32)` |
| `wWb6` | func | 3288 | `(i32) -> ()` |
| `ljoS` | func | 1447 | `(i32 f64 f64) -> (i32)` |
| `rJz1` | func | 3175 | `(i32 i32) -> ()` |
| `rI19` | func | 2513 | `(i32) -> (i32)` |
| `BNFy` | func | 1806 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vcGc` | func | 2765 | `(i32 i32) -> ()` |
| `HAtf` | func | 3125 | `(i32 i32) -> (i32 i32)` |
| `ujVj` | func | 2579 | `(i32) -> (i32)` |
| `ka7v` | global | 2 | `` |
| `wCuH` | func | 1221 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dhTj` | func | 763 | `(i32 i32 i32 i32) -> (i32)` |
| `J7Nu` | func | 1728 | `(i32) -> ()` |
| `l86p` | func | 2678 | `(i32) -> ()` |
| `oCd5` | func | 1334 | `(i32) -> (i32)` |
| `oi2V` | func | 2614 | `(i32) -> (i32)` |
| `qNPa` | func | 3166 | `(i32 i32 i32 i32) -> ()` |
| `CXA2` | func | 2129 | `(i32 i32) -> ()` |
| `fkCS` | func | 1500 | `() -> (i32)` |
| `K9yO` | func | 3287 | `(i32) -> (i32)` |
| `YkOs` | func | 2580 | `(i32) -> (i32)` |
| `VZrW` | func | 1356 | `(i32 i32) -> (i32)` |
| `LJst` | func | 2615 | `(i32) -> (i32)` |
| `ZoTX` | func | 2888 | `(i32) -> (i32)` |
| `MNEl` | func | 2474 | `(i32 i32) -> (i32)` |
| `IqQP` | func | 693 | `(i32 i32) -> (i32)` |
| `HBbM` | func | 3237 | `() -> ()` |
| `KaCT` | func | 2581 | `(i32) -> (i32)` |
| `Y1eM` | func | 1579 | `(i32 i32) -> (i32)` |
| `cJRN` | func | 1523 | `(i32 i32 i32 i32) -> ()` |
| `d2XB` | func | 2777 | `(i32 i32) -> ()` |
| `MuMK` | func | 3133 | `(i32) -> (i32 i32)` |
| `BlVr` | func | 2583 | `(i32) -> (i32)` |
| `UPDP` | func | 1552 | `(i32 i32) -> (i32)` |
| `k0Vk` | func | 2389 | `(i32 i32) -> ()` |
| `THGa` | func | 1959 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Ooad` | func | 1766 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `SNre` | func | 1578 | `(i32 i32) -> (i32)` |
| `uf6q` | func | 704 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Hygg` | func | 921 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `lfod` | func | 3085 | `(i32 i32) -> (i32)` |
| `znQW` | func | 3119 | `(i32 i32) -> (i32 i32)` |
| `z1rS` | func | 3243 | `(i32) -> ()` |
| `fsJg` | func | 2661 | `() -> (i32)` |
| `ro2O` | func | 1370 | `(i32) -> ()` |
| `Cs2c` | func | 2607 | `(i32 i32) -> (i32)` |
| `rdRG` | func | 3114 | `(i32 i32 i32) -> (i32 i32)` |
| `Sf6x` | func | 788 | `(i32 i32 i32) -> (i32)` |
| `RJ7O` | func | 1582 | `(i32 f64) -> (f64)` |
| `rSX3` | func | 3230 | `(i32 i32 i32) -> ()` |
| `sMJU` | func | 584 | `(i32 i32 i32) -> (i32)` |
| `oziv` | func | 2697 | `() -> (i32)` |
| `cWoC` | global | 1 | `` |
| `u6BD` | func | 1894 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `m1By` | func | 2584 | `(i32) -> (i32)` |
| `XUsf` | func | 3283 | `() -> (f64)` |
| `r1c3` | func | 1565 | `(i32 i32) -> (i32)` |
| `QU14` | func | 1593 | `(i32 i32 i32) -> (i32)` |
| `PvkB` | func | 1504 | `(i32) -> (i32)` |
| `Gsst` | func | 3115 | `(i32 i32 i32) -> (i32 i32)` |
| `dee0` | func | 1911 | `(i32 i32 i32 i32) -> (i32)` |
| `NILx` | func | 2585 | `(i32) -> (i32)` |
| `pRc0` | func | 1546 | `(i32 i32 i32 i32) -> (i32)` |
| `ZEcM` | func | 1661 | `(i32 f64 f64 f64) -> (i32)` |
| `I3bj` | func | 2576 | `(i32) -> (f64)` |
| `GJJL` | func | 3145 | `() -> (i32 i32)` |
| `CO3c` | func | 767 | `(i32) -> (i32)` |
| `kLiJ` | func | 2232 | `(i32 f64) -> (i32)` |
| `gmhq` | func | 3097 | `(i32 i32) -> ()` |
| `DsKe` | func | 724 | `(f64) -> (f64)` |
| `VDWF` | func | 1942 | `(i32 i32) -> ()` |
| `UcTG` | func | 2595 | `(i32) -> (i32)` |
| `gJOG` | func | 1446 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `MWCw` | func | 2660 | `(i32) -> ()` |
| `erK0` | func | 1319 | `(i32 i32 i32) -> ()` |
| `I58i` | func | 955 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Myta` | func | 2532 | `(i32) -> (i32)` |
| `Pqeq` | func | 2155 | `(i32 i32) -> (i32)` |
| `yMnH` | func | 2486 | `(i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 753 · max 753
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2034896, `i32` = i32.const 2035556

## Functions

- 3,034 bodies · 4,296,824 code bytes · avg 1.4 KB
- instruction scan: 3,034 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 101 |
| <= 128 bytes | 257 |
| <= 256 bytes | 388 |
| <= 512 bytes | 716 |
| <= 1024 bytes | 606 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 193 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,090 | 89,519 | local.get×26371, i32.const×9958, i32.load×5653, local.set×4918, local.tee×4607 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 149 | 111,798 | 54,257 | local.get×15202, i32.const×6393, i32.add×3129, local.set×3000, i32.load×2989 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,168 | 25,572 | local.get×7508, i32.const×3326, local.set×1402, i32.add×1309, i32.load×1272 |
| 3 | `(i32 i32) -> ()` | 105 | 36,498 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,738 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32) -> (i32)` | 72 | 24,500 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32) -> ()` | 15 | 19,619 | 9,342 | local.get×2324, i32.load×1216, local.tee×980, i32.const×914, end×667 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> ()` | 66 | 18,830 | 8,563 | local.get×2426, i32.const×1127, i32.load×514, i32.add×395, local.tee×393 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,923 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 25 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,803 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 216 | `(i32 i32) -> ()` | 10 | 32,283 | 15,580 | local.get×5508, i32.load×1508, i32.const×1186, end×982, i32.add×885 |
| 238 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 768 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1666 | `(i32 i32) -> (i32)` | 179 | 53,758 | 19,435 | local.get×6476, i32.const×2531, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2092 | `(i32 i32) -> ()` | 111 | 39,745 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2715 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 2985 | `(i32 i32 i32 i32) -> ()` | 137 | 31,663 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3005 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 575,408 |
| `i32.const` | 240,458 |
| `local.tee` | 106,376 |
| `local.set` | 101,247 |
| `i32.load` | 99,535 |
| `i32.add` | 92,497 |
| `end` | 84,521 |
| `br_if` | 68,649 |
| `i32.store` | 49,031 |
| `block` | 39,523 |
| `i64.const` | 34,483 |
| `i64.store` | 34,295 |
| `if` | 32,503 |
| `call` | 31,209 |
| `i32.sub` | 26,166 |
| `i64.load` | 25,581 |
| `br` | 24,825 |
| `i32.eqz` | 20,902 |
| `select` | 18,252 |
| `i32.and` | 17,784 |
| `i32.shl` | 17,540 |
| `i32.ne` | 16,897 |
| `i32.load8_u` | 16,380 |
| `i32.eq` | 14,895 |
| `i32.store8` | 13,415 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,034/3,034 (degraded: 0)
