# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `c6caxy.bad429cd` · analyzed 2026-12-08T00:22:03+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.77c7bfa1903be6930051.wasm
> 5,769,098 bytes (5.5 MB) · sha256 `224f6e6d345698fe…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,634,151 → 5,769,098 bytes (+134,947)
- defined functions 3,215 → 3,263
- code bytes 4,486,903 → 4,562,086
- data bytes 1,098,804 → 1,156,102
- name-section module id `2ec3c1971aa690e4.12862` → `8cb0f467411c3093.12937`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtarge`; `fn vs_mesh_general_atlasn(@location(0) position: vec3f, @loc`; `fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040`; `line-batch-front-underwaterline-batch-instancecolour-underwa`; `mesh-000000403c2-underwatermesh-00000040801-underwatermesh-0`; `mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-0`
- removed embedded strings: `FOGLIGHT0LIGHT1LIGHT2LIGHT3TWOSIDEDLIGHTINGNONUNIFORMSCALING`; `^_`abcdefghijklmnopqrstu^_`abcdefghijklmnopqrstu^_`abcdefghi`; `bloxdFragmentBlockPositionposition: vec3f, normal: vec3fblox`; `fn vs_mesh_0044d000053_l7(@location(0) position: vec3f, @loc`; `fn vs_mesh_0044d040073_l7(@location(0) position: vec3f, @loc`; `fn vs_mesh_01c08040073(@location(0) position: vec3f, @locati`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,263 / 397 |
| Exports / imports | 172 / 398 |
| Code bytes (function bodies) | 4,562,086 (4.4 MB) |
| Total local variables | 34,999 |
| Instructions (scanable bodies) | 2,133,199 |
| Data segments / bytes | 3,949 / 1,156,102 |
| Element segments / entries | 1 / 868 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `8cb0f467411c3093.12937` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,641 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,326 | 3263 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,743 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,568,069 | 3263 |
| 11 | data | 1,188,056 | 3949 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `DidW.NNAa` | memory | `[128..14648]` |
| 0 | `DidW.pcHb` | func | `(i32) -> (i32)` |
| 1 | `DidW.X325` | func | `(i32) -> (f64)` |
| 2 | `DidW.BO4Q` | func | `() -> (i32)` |
| 3 | `DidW.TVs1` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `DidW.qUlH` | func | `(i32) -> ()` |
| 5 | `DidW.fJXI` | func | `(i32 i32) -> (i32)` |
| 6 | `DidW.zelR` | func | `(i32) -> (i32)` |
| 7 | `DidW.yoYw` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `DidW.jBtZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `DidW.CRB7` | func | `(i32) -> (i32)` |
| 10 | `DidW.EREA` | func | `(i32 i32) -> ()` |
| 11 | `DidW.QCAa` | func | `(i32 i32) -> ()` |
| 12 | `DidW.kwEj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `DidW.a7c9` | func | `(i32 i32) -> (i32)` |
| 14 | `DidW.SbCr` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `DidW.XiiO` | func | `(i32) -> (i32)` |
| 16 | `DidW.XItY` | func | `(i32 i32) -> (i32)` |
| 17 | `DidW.JNhK` | func | `(i32 i32) -> (i32)` |
| 18 | `DidW.EO4Z` | func | `(i32 i32) -> ()` |
| 19 | `DidW.eVPy` | func | `(i32) -> (i32)` |
| 20 | `DidW.E63g` | func | `(i32) -> (i32)` |
| 21 | `DidW.kj3V` | func | `(i32) -> (i32)` |
| 22 | `DidW.Z7a2` | func | `(i32 i32) -> (i32)` |
| 23 | `DidW.EDdu` | func | `(i32 i32 i32) -> ()` |
| 24 | `DidW.gTQL` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `DidW.ejzB` | func | `(i32) -> (i32)` |
| 26 | `DidW.eKkv` | func | `(i32) -> (i32)` |
| 27 | `DidW.AMmo` | func | `(i32) -> (i32)` |
| 28 | `DidW.htm6` | func | `(i32) -> (i32)` |
| 29 | `DidW.jakE` | func | `(i32) -> (i32)` |
| 30 | `DidW.z2gJ` | func | `(i32) -> (i32)` |
| 31 | `DidW.qdaB` | func | `(i32 i32 i32) -> ()` |
| 32 | `DidW.sV9B` | func | `(i32 i32) -> (i32)` |
| 33 | `DidW.PSPw` | func | `(i32) -> (i32)` |
| 34 | `DidW.GFnC` | func | `(i32) -> (i32)` |
| 35 | `DidW.yyzK` | func | `(i32) -> ()` |
| 36 | `DidW.vprs` | func | `(i32) -> (i32)` |
| 37 | `DidW.SGTo` | func | `(i32) -> (i32)` |
| 38 | `DidW.l80Q` | func | `(i32) -> ()` |
| 39 | `DidW.CTyU` | func | `(i32 i32) -> (i32)` |
| 40 | `DidW.t57q` | func | `(i32 i32) -> ()` |
| 41 | `DidW.UDgH` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `DidW.pLyQ` | func | `(i32) -> ()` |
| 43 | `DidW.tful` | func | `(i32) -> ()` |
| 44 | `DidW.JOpp` | func | `() -> (i32)` |
| 45 | `DidW.Ho8l` | func | `(i32 i32) -> (i32)` |
| 46 | `DidW.Zrqv` | func | `(i32 i32) -> (i32)` |
| 47 | `DidW.gc5H` | func | `(i32) -> (i32)` |
| 48 | `DidW.f7ze` | func | `(i32) -> (i32)` |
| 49 | `DidW.v3bH` | func | `(i32) -> (i32)` |
| 50 | `DidW.bxKK` | func | `(i32 i32) -> ()` |
| 51 | `DidW.kBEv` | func | `(i32) -> (i32)` |
| 52 | `DidW.auDO` | func | `(i32) -> ()` |
| 53 | `DidW.AEc4` | func | `(i32 i32) -> (i32)` |
| 54 | `DidW.yCTl` | func | `(i32) -> (i32)` |
| 55 | `DidW.lr0o` | func | `(i32 i32) -> ()` |
| 56 | `DidW.mXrS` | func | `(i32 i32) -> (i32)` |
| 57 | `DidW.qaOp` | func | `(i32 i32 i32 i32) -> ()` |
| 58 | `DidW.CuRH` | func | `(i32) -> (i32)` |
| 59 | `DidW.Zi5b` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `DidW.kMen` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `DidW.xOUW` | func | `(i32) -> ()` |
| 62 | `DidW.Mm1L` | func | `(i32 i32 i32) -> ()` |
| 63 | `DidW.hOKN` | func | `(i32 i32) -> ()` |
| 64 | `DidW.KFX9` | func | `(i32) -> (i32)` |
| 65 | `DidW.WTsq` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `DidW.vSTB` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `DidW.PBlb` | func | `(i32) -> ()` |
| 68 | `DidW.MatF` | func | `(i32 i32 i32) -> ()` |
| 69 | `DidW.DHmn` | func | `(i32 i32) -> ()` |
| 70 | `DidW.YCq8` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 71 | `DidW.PxXj` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 72 | `DidW.UC54` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `DidW.tgcq` | func | `(i32 i32 f64) -> ()` |
| 74 | `DidW.Gpl9` | func | `(i32) -> (i32)` |
| 75 | `DidW.CAa4` | func | `(i32 i32) -> ()` |
| 76 | `DidW.szZh` | func | `(i32 i32 i32) -> ()` |
| 77 | `DidW.Wnb0` | func | `(i32 i32 i32 i32) -> ()` |
| 78 | `DidW.uNU7` | func | `(i32 i32) -> ()` |
| 79 | `DidW.nyL9` | func | `(i32 i32 i32) -> ()` |
| 80 | `DidW.Uai4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 81 | `DidW.K9cT` | func | `(i32) -> ()` |
| 82 | `DidW.O4Fm` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 83 | `DidW.athW` | func | `(i32 i32 i32) -> ()` |
| 84 | `DidW.S8h8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `DidW.P4yk` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `DidW.ZqLp` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 87 | `DidW.Qaes` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 88 | `DidW.noLd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `DidW.TIq9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 90 | `DidW.Umas` | func | `(i32 i32 i32) -> ()` |
| 91 | `DidW.bmLv` | func | `(i32) -> ()` |
| 92 | `DidW.nsEb` | func | `(i32) -> (i32)` |
| 93 | `DidW.WgQO` | func | `(i32 i32) -> (i32)` |
| 94 | `DidW.HtD0` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `DidW.H2hT` | func | `(i32 i32 i32) -> ()` |
| 96 | `DidW.tbRx` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `DidW.MkFY` | func | `() -> (f64)` |
| 98 | `DidW.sXRP` | func | `() -> (f64)` |
| 99 | `DidW.sVuK` | func | `(i32 i32) -> ()` |
| 100 | `DidW.FqVf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `DidW.Wen2` | func | `(i32) -> (i32)` |
| 102 | `DidW.FhAI` | func | `(i32) -> (i32)` |
| 103 | `DidW.ct7R` | func | `(i32) -> (i32)` |
| 104 | `DidW.IGTB` | func | `() -> (i32)` |
| 105 | `DidW.ZvEg` | func | `() -> (i32)` |
| 106 | `DidW.RV1e` | func | `() -> (i32)` |
| 107 | `DidW.vOBY` | func | `() -> (i32)` |
| 108 | `DidW.JA4G` | func | `(i32 i32) -> (i32)` |
| 109 | `DidW.pLG9` | func | `(i32) -> ()` |
| 110 | `DidW.wLsJ` | func | `(i32 i32) -> (i32)` |
| 111 | `DidW.vedx` | func | `(i32) -> (i32)` |
| 112 | `DidW.EC3I` | func | `() -> (f64)` |
| 113 | `DidW.yaxv` | func | `(i32 i32) -> (i32)` |
| 114 | `DidW.hKNa` | func | `(i32) -> (i32)` |
| 115 | `DidW.PH88` | func | `(i32 i32) -> ()` |
| 116 | `DidW.OiQt` | func | `(i32 i32) -> ()` |
| 117 | `DidW.hkOt` | func | `(i32 i32) -> ()` |
| 118 | `DidW.sbU3` | func | `(i32 f32) -> ()` |
| 119 | `DidW.eLHH` | func | `(i32 f32) -> ()` |
| 120 | `DidW.xt66` | func | `(i32 i32) -> ()` |
| 121 | `DidW.kjUH` | func | `(i32 i32) -> ()` |
| 122 | `DidW.sakQ` | func | `(i32 i32) -> ()` |
| 123 | `DidW.Wzk4` | func | `(i32 i32) -> ()` |
| 124 | `DidW.UENN` | func | `(i32 i32 i32) -> ()` |
| 125 | `DidW.u6WD` | func | `(i32 i32) -> (i32)` |
| 126 | `DidW.DsGd` | func | `(i32 i32) -> (i32)` |
| 127 | `DidW.QLi9` | func | `(i32 i32) -> ()` |
| 128 | `DidW.cs14` | func | `(i32 i32) -> ()` |
| 129 | `DidW.ekb9` | func | `(i32 i32) -> ()` |
| 130 | `DidW.XgK8` | func | `(i32 i32) -> ()` |
| 131 | `DidW.jEiO` | func | `(i32 f64) -> ()` |
| 132 | `DidW.NV95` | func | `(i32 f64) -> ()` |
| 133 | `DidW.U0y8` | func | `(i32 i32) -> ()` |
| 134 | `DidW.TJg8` | func | `(i32 i32 i32) -> ()` |
| 135 | `DidW.zhoX` | func | `(i32 i32) -> ()` |
| 136 | `DidW.swsq` | func | `(i32 i32) -> (i32)` |
| 137 | `DidW.U6xA` | func | `(i32 i32 i32) -> ()` |
| 138 | `DidW.P7zw` | func | `(i32 i32 i32) -> ()` |
| 139 | `DidW.IQrR` | func | `(i32 i32) -> (i32)` |
| 140 | `DidW.aLfD` | func | `(i32 i32) -> (i32)` |
| 141 | `DidW.HRRu` | func | `(i32 i32 i32) -> ()` |
| 142 | `DidW.Kz9N` | func | `(i32 i32 i32) -> ()` |
| 143 | `DidW.AHLn` | func | `(i32 i32) -> (i32)` |
| 144 | `DidW.krK0` | func | `(i32) -> (i32)` |
| 145 | `DidW.BVtl` | func | `(i32) -> (i32)` |
| 146 | `DidW.rEnY` | func | `(i32 i32) -> ()` |
| 147 | `DidW.zSR2` | func | `(i32 i32) -> ()` |
| 148 | `DidW.VuvL` | func | `(i32 i32) -> ()` |
| 149 | `DidW.Chxa` | func | `(i32 i32) -> ()` |
| 150 | `DidW.P3nB` | func | `(i32 i32) -> ()` |
| 151 | `DidW.Fe5f` | func | `(i32 i32) -> ()` |
| 152 | `DidW.Ktsi` | func | `(i32 i32) -> ()` |
| 153 | `DidW.JyGF` | func | `(i32 f64) -> ()` |
| 154 | `DidW.hzOo` | func | `(i32 i32) -> ()` |
| 155 | `DidW.HuBE` | func | `(i32 i32) -> ()` |
| 156 | `DidW.gAEh` | func | `(i32 i32) -> ()` |
| 157 | `DidW.pSld` | func | `(i32 i32) -> ()` |
| 158 | `DidW.lkJi` | func | `(i32 i32) -> ()` |
| 159 | `DidW.zKGF` | func | `(i32 i32) -> ()` |
| 160 | `DidW.vG8M` | func | `(i32 i32) -> ()` |
| 161 | `DidW.cVTr` | func | `(i32 i32) -> ()` |
| 162 | `DidW.W5pu` | func | `(i32 i32) -> ()` |
| 163 | `DidW.qPzg` | func | `(i32 i32 i32) -> ()` |
| 164 | `DidW.Lase` | func | `(i32 i32 i32) -> ()` |
| 165 | `DidW.S55j` | func | `(i32 i32) -> (i32)` |
| 166 | `DidW.Ktbm` | func | `(i32 i32) -> ()` |
| 167 | `DidW.WRYk` | func | `(i32 i32) -> ()` |
| 168 | `DidW.B7hp` | func | `(i32 f64) -> ()` |
| 169 | `DidW.hQxg` | func | `(i32 i32) -> ()` |
| 170 | `DidW.DSPj` | func | `(i32 i32) -> ()` |
| 171 | `DidW.gYpW` | func | `(i32 i32) -> ()` |
| 172 | `DidW.mUCj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 173 | `DidW.ABR6` | func | `(i32 f64) -> ()` |
| 174 | `DidW.JIeW` | func | `(i32 f64) -> ()` |
| 175 | `DidW.HLA5` | func | `(i32 f64) -> ()` |
| 176 | `DidW.tTBw` | func | `(i32 f64) -> ()` |
| 177 | `DidW.wVPt` | func | `(i32 i32) -> ()` |
| 178 | `DidW.qm6E` | func | `(i32 i32) -> ()` |
| 179 | `DidW.WNJy` | func | `(i32 i32) -> ()` |
| 180 | `DidW.xdyl` | func | `(i32 i32) -> ()` |
| 181 | `DidW.QaAi` | func | `(i32 i32) -> ()` |
| 182 | `DidW.Va9F` | func | `(i32 i32 i32) -> ()` |
| 183 | `DidW.DXGa` | func | `(i32 i32) -> ()` |
| 184 | `DidW.td2t` | func | `(i32 f32) -> ()` |
| 185 | `DidW.t7zm` | func | `(i32 i32) -> ()` |
| 186 | `DidW.Qrfg` | func | `(i32 i32) -> ()` |
| 187 | `DidW.rmlO` | func | `(i32 i32) -> ()` |
| 188 | `DidW.FfPy` | func | `(i32 i32) -> ()` |
| 189 | `DidW.JXL9` | func | `(i32 i32) -> ()` |
| 190 | `DidW.QJYh` | func | `(i32 i32) -> ()` |
| 191 | `DidW.XjUY` | func | `(i32 i32) -> ()` |
| 192 | `DidW.crlw` | func | `(i32 i32) -> ()` |
| 193 | `DidW.j45z` | func | `(i32 i32) -> ()` |
| 194 | `DidW.h1tS` | func | `(i32 i32) -> ()` |
| 195 | `DidW.hHW7` | func | `(i32 i32) -> ()` |
| 196 | `DidW.LbOW` | func | `(i32 i32) -> ()` |
| 197 | `DidW.QI6i` | func | `(i32 i32) -> (i32)` |
| 198 | `DidW.uRJ5` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `DidW.LOhx` | func | `(i32 i32) -> ()` |
| 200 | `DidW.SJm7` | func | `(i32 i32 i32) -> ()` |
| 201 | `DidW.n7Rz` | func | `(i32 i32) -> (i32)` |
| 202 | `DidW.SGfr` | func | `(i32) -> (i32)` |
| 203 | `DidW.Sdkm` | func | `(i32 i32) -> ()` |
| 204 | `DidW.nhzG` | func | `(i32 i32) -> ()` |
| 205 | `DidW.QZ5Y` | func | `(i32 i32) -> ()` |
| 206 | `DidW.gIpF` | func | `(i32 i32) -> ()` |
| 207 | `DidW.orND` | func | `(i32 i32) -> ()` |
| 208 | `DidW.qgyp` | func | `(i32 i32) -> ()` |
| 209 | `DidW.OxNm` | func | `(i32 i32) -> ()` |
| 210 | `DidW.LxwI` | func | `(i32 i32) -> ()` |
| 211 | `DidW.gIzN` | func | `(i32) -> (i32)` |
| 212 | `DidW.vpsq` | func | `(i32 i32 i32) -> ()` |
| 213 | `DidW.ZGqa` | func | `(i32 i32) -> ()` |
| 214 | `DidW.TKCs` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `DidW.aZts` | func | `(i32 i32) -> ()` |
| 216 | `DidW.AKqv` | func | `(i32) -> ()` |
| 217 | `DidW.P1aI` | func | `(i32 i32) -> ()` |
| 218 | `DidW.kM5y` | func | `(i32) -> (i32)` |
| 219 | `DidW.pcta` | func | `(i32 i32 i32) -> ()` |
| 220 | `DidW.xcnb` | func | `(i32 i32) -> ()` |
| 221 | `DidW.Khor` | func | `(i32 i32) -> ()` |
| 222 | `DidW.ydXT` | func | `(i32 i32) -> ()` |
| 223 | `DidW.JP24` | func | `(i32 i32) -> ()` |
| 224 | `DidW.BolR` | func | `(i32 i32) -> (i32)` |
| 225 | `DidW.jmAf` | func | `(i32 i32) -> ()` |
| 226 | `DidW.ewJU` | func | `(i32 i32) -> ()` |
| 227 | `DidW.xRYs` | func | `(i32 i32) -> ()` |
| 228 | `DidW.lL4f` | func | `(i32 i32) -> ()` |
| 229 | `DidW.eSo5` | func | `(i32 i32) -> ()` |
| 230 | `DidW.EXQg` | func | `(i32 i32) -> ()` |
| 231 | `DidW.WX01` | func | `(i32 i32) -> ()` |
| 232 | `DidW.xo5u` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `DidW.xF6w` | func | `(i32) -> (i32)` |
| 234 | `DidW.cGBO` | func | `(i32) -> ()` |
| 235 | `DidW.xDrW` | func | `(i32 f64) -> ()` |
| 236 | `DidW.TBRL` | func | `(i32 i32) -> ()` |
| 237 | `DidW.MrJq` | func | `(i32 i32) -> ()` |
| 238 | `DidW.vL0G` | func | `(i32 i32 i32) -> ()` |
| 239 | `DidW.CIf0` | func | `(i32 i32) -> (i32)` |
| 240 | `DidW.nzxT` | func | `(i32 i32) -> ()` |
| 241 | `DidW.ZXzz` | func | `(i32 i32) -> ()` |
| 242 | `DidW.Qb0A` | func | `(i32 i32) -> ()` |
| 243 | `DidW.CsoG` | func | `(i32 i32 i32) -> ()` |
| 244 | `DidW.t5Y0` | func | `(i32 i32) -> ()` |
| 245 | `DidW.YePt` | func | `(i32 i32) -> ()` |
| 246 | `DidW.Pvz4` | func | `(i32 i32) -> ()` |
| 247 | `DidW.vtJj` | func | `(i32 i32 i32) -> ()` |
| 248 | `DidW.mfDQ` | func | `(i32 i32) -> ()` |
| 249 | `DidW.IYEa` | func | `(i32 i32) -> ()` |
| 250 | `DidW.V6iY` | func | `(i32 i32 i32) -> ()` |
| 251 | `DidW.a6mK` | func | `(i32 i32) -> (i32)` |
| 252 | `DidW.sxPc` | func | `(i32 i32) -> ()` |
| 253 | `DidW.xXLP` | func | `(i32 i32 i32) -> ()` |
| 254 | `DidW.eyWk` | func | `(i32 i32) -> ()` |
| 255 | `DidW.O641` | func | `(i32 f64) -> ()` |
| 256 | `DidW.LbGF` | func | `(i32 i32) -> ()` |
| 257 | `DidW.nFru` | func | `(i32 f64) -> ()` |
| 258 | `DidW.W0re` | func | `(i32 i32 i32) -> ()` |
| 259 | `DidW.ZE5T` | func | `(i32 i32) -> ()` |
| 260 | `DidW.d3px` | func | `(i32 i32 i32) -> ()` |
| 261 | `DidW.PAby` | func | `(i32 i32) -> ()` |
| 262 | `DidW.txUy` | func | `(i32 i32) -> ()` |
| 263 | `DidW.sqz0` | func | `(i32 i32) -> ()` |
| 264 | `DidW.x1Id` | func | `(i32 i32 i32) -> ()` |
| 265 | `DidW.F3WY` | func | `(i32 i32) -> ()` |
| 266 | `DidW.H2Cb` | func | `(i32 i32) -> ()` |
| 267 | `DidW.Wout` | func | `(i32 i32) -> ()` |
| 268 | `DidW.qAXK` | func | `(i32 i32) -> ()` |
| 269 | `DidW.tes7` | func | `(i32 f32) -> ()` |
| 270 | `DidW.Lig1` | func | `(i32 f32) -> ()` |
| 271 | `DidW.Vjdg` | func | `(i32 i32) -> ()` |
| 272 | `DidW.NCD7` | func | `(i32 i32) -> ()` |
| 273 | `DidW.YCHa` | func | `(i32 i32) -> ()` |
| 274 | `DidW.Tdpq` | func | `(i32 i32) -> ()` |
| 275 | `DidW.PZc4` | func | `(i32 i32) -> ()` |
| 276 | `DidW.dJPJ` | func | `(i32 i32) -> ()` |
| 277 | `DidW.nRAW` | func | `(i32 i32) -> ()` |
| 278 | `DidW.Ddyq` | func | `(i32 i32) -> ()` |
| 279 | `DidW.lygy` | func | `(i32 i32) -> ()` |
| 280 | `DidW.bwSO` | func | `(i32 i32) -> ()` |
| 281 | `DidW.zBkw` | func | `(i32 i32) -> ()` |
| 282 | `DidW.ZcMS` | func | `(i32 i32) -> ()` |
| 283 | `DidW.zrKj` | func | `(i32 i32) -> ()` |
| 284 | `DidW.FPZk` | func | `(i32 i32) -> ()` |
| 285 | `DidW.dTor` | func | `(i32 i32) -> ()` |
| 286 | `DidW.O9B6` | func | `(i32 i32) -> ()` |
| 287 | `DidW.ZScu` | func | `(i32 i32) -> ()` |
| 288 | `DidW.rhJe` | func | `(i32 i32) -> ()` |
| 289 | `DidW.M3Zu` | func | `(i32 i32 i32) -> ()` |
| 290 | `DidW.OzNz` | func | `(i32 i32 i32) -> ()` |
| 291 | `DidW.dllM` | func | `(i32 i32) -> ()` |
| 292 | `DidW.MnFK` | func | `(i32 i32) -> ()` |
| 293 | `DidW.DNnH` | func | `(i32 i32) -> ()` |
| 294 | `DidW.srIA` | func | `(i32 i32) -> ()` |
| 295 | `DidW.UnOm` | func | `(i32 i32) -> ()` |
| 296 | `DidW.S8VI` | func | `(i32 i32) -> ()` |
| 297 | `DidW.oeXX` | func | `(i32 i32) -> ()` |
| 298 | `DidW.Whvy` | func | `(i32 i32) -> ()` |
| 299 | `DidW.VlT5` | func | `(i32 i32) -> ()` |
| 300 | `DidW.KLZy` | func | `(i32 i32) -> ()` |
| 301 | `DidW.Cvqc` | func | `(i32 i32) -> ()` |
| 302 | `DidW.STqw` | func | `(i32 i32) -> (i32)` |
| 303 | `DidW.TQAF` | func | `(i32 i32) -> ()` |
| 304 | `DidW.jwta` | func | `(i32 i32 i32) -> ()` |
| 305 | `DidW.SMJo` | func | `(i32 i32) -> ()` |
| 306 | `DidW.V8CT` | func | `(i32 i32) -> ()` |
| 307 | `DidW.Xife` | func | `(i32 i32) -> ()` |
| 308 | `DidW.bgjs` | func | `(i32 i32 i32) -> ()` |
| 309 | `DidW.wh4G` | func | `(i32 i32) -> (i32)` |
| 310 | `DidW.KWyH` | func | `(i32 i32 i32) -> ()` |
| 311 | `DidW.sVWh` | func | `(i32 i32 i32) -> ()` |
| 312 | `DidW.f9YS` | func | `(i32 i32) -> ()` |
| 313 | `DidW.qp1Z` | func | `(i32 i32) -> ()` |
| 314 | `DidW.yS9M` | func | `(i32 i32) -> ()` |
| 315 | `DidW.dfFN` | func | `(i32 i32) -> ()` |
| 316 | `DidW.yKMe` | func | `(i32 i32) -> (i32)` |
| 317 | `DidW.c1nS` | func | `(i32) -> (i32)` |
| 318 | `DidW.sG7C` | func | `(i32) -> (i32)` |
| 319 | `DidW.x4CW` | func | `(i32) -> (i32)` |
| 320 | `DidW.FiR3` | func | `(i32) -> (i32)` |
| 321 | `DidW.kixT` | func | `(i32) -> (i32)` |
| 322 | `DidW.Lvzg` | func | `(i32) -> (i32)` |
| 323 | `DidW.Kjjr` | func | `(i32) -> (i32)` |
| 324 | `DidW.i0rS` | func | `(i32) -> (i32)` |
| 325 | `DidW.f55z` | func | `(i32) -> (i32)` |
| 326 | `DidW.LHJ6` | func | `(i32) -> (i32)` |
| 327 | `DidW.lFEM` | func | `(i32) -> (i32)` |
| 328 | `DidW.ZSXv` | func | `(i32) -> (i32)` |
| 329 | `DidW.d7g4` | func | `(i32) -> (i32)` |
| 330 | `DidW.wD5n` | func | `(i32) -> (i32)` |
| 331 | `DidW.QS9I` | func | `(i32) -> (f64)` |
| 332 | `DidW.herb` | func | `(i32) -> (f64)` |
| 333 | `DidW.oLOk` | func | `(i32) -> (i32)` |
| 334 | `DidW.Dn84` | func | `(i32) -> (f64)` |
| 335 | `DidW.N32u` | func | `(i32) -> (i32)` |
| 336 | `DidW.EEYh` | func | `(i32) -> (i32)` |
| 337 | `DidW.UMEQ` | func | `(i32) -> (i32)` |
| 338 | `DidW.YnlS` | func | `(i32) -> (i32)` |
| 339 | `DidW.uITM` | func | `(i32) -> (i32)` |
| 340 | `DidW.vIUJ` | func | `(i32) -> (i32)` |
| 341 | `DidW.AJ7J` | func | `(i32) -> (i32)` |
| 342 | `DidW.CykR` | func | `(i32) -> (i32)` |
| 343 | `DidW.puAq` | func | `(i32) -> (i32)` |
| 344 | `DidW.eWlw` | func | `(i32) -> (i32)` |
| 345 | `DidW.yGae` | func | `(i32) -> (i32)` |
| 346 | `DidW.tnOV` | func | `(i32) -> (i32)` |
| 347 | `DidW.aYtm` | func | `(i32) -> (i32)` |
| 348 | `DidW.UxXY` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `DidW.ymuP` | func | `() -> (i32)` |
| 350 | `DidW.Zcuu` | func | `(i32 i32) -> ()` |
| 351 | `DidW.pXjj` | func | `(i32 i32 i32) -> ()` |
| 352 | `DidW.NXUp` | func | `(i32 i32 i32) -> ()` |
| 353 | `DidW.aFGZ` | func | `(i32 i32) -> (i32)` |
| 354 | `DidW.ui2o` | func | `(i32) -> (i32)` |
| 355 | `DidW.UIg5` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `DidW.nwGv` | func | `(i32) -> ()` |
| 357 | `DidW.dWoq` | func | `(i32) -> (i32)` |
| 358 | `DidW.PfQA` | func | `(i32 i32) -> ()` |
| 359 | `DidW.qezY` | func | `(i32) -> (i32)` |
| 360 | `DidW.ti17` | func | `(i32) -> (i32)` |
| 361 | `DidW.Nwjx` | func | `(i32) -> (i32)` |
| 362 | `DidW.LaDw` | func | `(i32) -> (i32)` |
| 363 | `DidW.aZBN` | func | `(i32) -> (i32)` |
| 364 | `DidW.ViQ8` | func | `(i32 i32) -> ()` |
| 365 | `DidW.pZeo` | func | `(i32 i32) -> ()` |
| 366 | `DidW.b264` | func | `(i32 i32) -> ()` |
| 367 | `DidW.rq1y` | func | `(i32 i32) -> ()` |
| 368 | `DidW.uVvE` | func | `(i32 i32) -> ()` |
| 369 | `DidW.cwMt` | func | `(i32 i32) -> ()` |
| 370 | `DidW.rxao` | func | `(i32 i32) -> ()` |
| 371 | `DidW.ZE7j` | func | `(i32 i32 i32) -> ()` |
| 372 | `DidW.RzdO` | func | `(i32 i32) -> ()` |
| 373 | `DidW.ZAiQ` | func | `(i32 i32) -> (i32)` |
| 374 | `DidW.DtVJ` | func | `(i32) -> (i32)` |
| 375 | `DidW.tV5j` | func | `(i32) -> (i32)` |
| 376 | `DidW.mSMD` | func | `(i32 i32) -> ()` |
| 377 | `DidW.OpBN` | func | `(i32) -> (i32)` |
| 378 | `DidW.vQLB` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `DidW.VOCt` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `DidW.el6G` | func | `(i32 i32) -> ()` |
| 381 | `DidW.hY3c` | func | `(i32) -> (i32)` |
| 382 | `DidW.PqJ1` | func | `(i32) -> (i32)` |
| 383 | `DidW.XsWN` | func | `(i32) -> (i32)` |
| 384 | `DidW.lw0e` | func | `(i32) -> (i32)` |
| 385 | `DidW.v8Cx` | func | `(i32) -> (i32)` |
| 386 | `DidW.siCO` | func | `(i32) -> (i32)` |
| 387 | `DidW.DY2r` | func | `(i32 i32) -> ()` |
| 388 | `DidW.ggJI` | func | `(i32 i32) -> (i32)` |
| 389 | `DidW.UnWd` | func | `(i32 i32) -> (i32)` |
| 390 | `DidW.adt5` | func | `(i32 i32) -> (i32)` |
| 391 | `DidW.Z5xp` | func | `(i32 i32) -> (i32)` |
| 392 | `DidW.l6R3` | func | `(i32 i32) -> (i32)` |
| 393 | `DidW.aXqG` | func | `(i32 i32) -> (i32)` |
| 394 | `DidW.evhE` | func | `(f64) -> (i32)` |
| 395 | `DidW.mT5x` | func | `(i32 i32) -> (i32)` |
| 396 | `DidW.JSWW` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Vaed` | func | 703 | `(i32 i32 i32) -> (i32)` |
| `ABLy` | func | 1041 | `(i32 i32) -> (i32)` |
| `jSr8` | func | 1759 | `(i32 i32) -> (i32)` |
| `P4UY` | func | 2649 | `(i32 i32 i32 i32) -> ()` |
| `gzwP` | func | 3212 | `(i32) -> ()` |
| `Zh9R` | func | 2585 | `(i32 f64) -> (i32)` |
| `WmDa` | func | 1722 | `(i32 i32 i32 i32) -> (i32)` |
| `kjUy` | func | 1302 | `(i32 i32) -> (i32)` |
| `emlx` | func | 2178 | `(i32) -> ()` |
| `bvfv` | func | 808 | `(i32 i32) -> (i32)` |
| `dtj0` | func | 2849 | `(i32 i32) -> ()` |
| `VlFv` | func | 3433 | `(i32 i32) -> (i32 i32)` |
| `P0dc` | func | 2119 | `(i32 i32 i32 i32) -> (i32)` |
| `WLtm` | func | 1510 | `(i32 i32) -> (i32)` |
| `DQ7w` | func | 1832 | `(i32 i32) -> (i32)` |
| `NN2r` | func | 1472 | `(i32 i32 i32) -> ()` |
| `hUJr` | func | 2855 | `(i32 i32) -> ()` |
| `h2E3` | func | 2330 | `(i32 f64 f64 f64) -> (i32)` |
| `TRDp` | func | 2286 | `(i32 i32) -> ()` |
| `IG2y` | func | 3436 | `(i32 i32) -> (i32 i32)` |
| `pOWH` | func | 2584 | `(i32 i32) -> ()` |
| `krhY` | func | 1040 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hoaK` | func | 2099 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `KYcd` | func | 3426 | `(i32 i32 i32) -> (i32 i32)` |
| `A6FL` | func | 2830 | `(i32) -> (i32)` |
| `EX4C` | func | 1772 | `(i32 i32 i32) -> (i32)` |
| `jVXB` | func | 2925 | `(i32) -> ()` |
| `WZ8n` | func | 1367 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pUp5` | func | 1303 | `(i32 i32) -> ()` |
| `wpbP` | func | 2867 | `(i32 i32) -> (i32)` |
| `q0nY` | func | 2246 | `(i32 i32 i32 i32) -> ()` |
| `hAmy` | func | 3434 | `(i32 i32) -> (i32 i32)` |
| `Yoa3` | func | 1716 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TGxZ` | global | 2 | `` |
| `gIWE` | func | 1849 | `(i32 f64 f64 f64) -> (i32)` |
| `vDXe` | func | 2672 | `(i32 i32) -> (i32)` |
| `Jw5b` | func | 3437 | `(i32 i32) -> (i32 i32)` |
| `PkIC` | func | 2314 | `(i32 f64) -> (i32)` |
| `DXJH` | func | 1471 | `(i32 i32 i32) -> (i32)` |
| `G0tz` | func | 3616 | `() -> (f64)` |
| `mzpl` | func | 2171 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Jxr0` | func | 2711 | `(i32 i32) -> (i32)` |
| `wukg` | func | 2092 | `() -> (i32)` |
| `RA77` | func | 3620 | `(i32) -> (i32)` |
| `haLJ` | func | 3499 | `(i32 i32 i32) -> ()` |
| `czxq` | func | 3464 | `() -> (i32 i32)` |
| `GdS0` | func | 3497 | `(i32 i32 i32) -> (i32)` |
| `fIIJ` | func | 850 | `(i32) -> (i32)` |
| `t5qD` | func | 2866 | `(i32 i32) -> (i32)` |
| `pS4z` | func | 3621 | `(i32) -> ()` |
| `Npl4` | func | 2838 | `(i32) -> (i32)` |
| `lFWj` | func | 3173 | `(i32) -> (i32)` |
| `XjMJ` | func | 765 | `(i32 i32) -> (i32)` |
| `pdp6` | func | 892 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `KLNC` | func | 3237 | `(i32) -> (i32)` |
| `ER44` | func | 1670 | `() -> (i32)` |
| `b66C` | func | 1890 | `(i32 i32 i32 i32) -> (i32)` |
| `Du24` | func | 2876 | `(i32) -> (i32)` |
| `oQNf` | func | 1743 | `(i32 i32) -> (i32)` |
| `XQaP` | func | 2245 | `(i32) -> (i32)` |
| `Ob3h` | func | 3448 | `(i32) -> (i32 i32)` |
| `uXqe` | func | 3657 | `(i32) -> ()` |
| `bG50` | func | 2831 | `(i32) -> (i32)` |
| `E5uq` | func | 2904 | `(i32 i32) -> ()` |
| `k9QM` | func | 3646 | `() -> (i32)` |
| `wfH3` | func | 2781 | `(i32) -> (i32)` |
| `rcdb` | func | 2497 | `(i32 i32) -> (i32)` |
| `rpWu` | func | 1603 | `(i32 f64 f64) -> (i32)` |
| `RAW6` | func | 3568 | `(i32) -> ()` |
| `YZLH` | func | 2836 | `(i32) -> (i32)` |
| `OUyk` | func | 2865 | `(i32) -> (i32)` |
| `KJ7Q` | func | 3451 | `(i32) -> (i32 i32)` |
| `Gnfp` | func | 1728 | `(i32 i32) -> (i32)` |
| `fmpP` | func | 3400 | `(i32 i32 i32 i32) -> (i32)` |
| `BGHT` | func | 1075 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cb8L` | func | 554 | `(i32 f64 i32) -> (i32)` |
| `iIBl` | func | 1419 | `(i32 i32 i32 i32) -> (i32)` |
| `TUG8` | func | 1762 | `(i32 f64) -> (f64)` |
| `MPzQ` | func | 2228 | `(i32) -> (i32)` |
| `RaO8` | func | 2850 | `(i32) -> ()` |
| `ItfD` | func | 3372 | `() -> ()` |
| `ydtT` | func | 2874 | `(i32) -> (i32)` |
| `XfDg` | func | 2856 | `(i32) -> (i32)` |
| `LeoC` | func | 3438 | `(i32 i32) -> (i32 i32)` |
| `xflV` | func | 1002 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `KbjK` | func | 1552 | `(i32 i32 i32) -> (i32)` |
| `JZ8q` | func | 2671 | `(i32 i32) -> (i32)` |
| `eLv8` | func | 1497 | `(i32) -> (i32)` |
| `RSHY` | func | 1488 | `(i32) -> (i32)` |
| `sSkg` | func | 2829 | `(i32) -> (f64)` |
| `XQTM` | func | 3038 | `(i32 i32) -> ()` |
| `AMJY` | func | 2875 | `(i32) -> (i32)` |
| `ZIc5` | func | 3426 | `(i32 i32 i32) -> (i32 i32)` |
| `EGVo` | func | 1760 | `(i32 i32) -> (i32)` |
| `FocW` | func | 1632 | `(i32 i32) -> (i32)` |
| `VDnm` | func | 2350 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `y6ZJ` | func | 3201 | `(i32) -> (i32)` |
| `e0Qk` | func | 1061 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `EzvI` | func | 2423 | `(i32) -> (i32)` |
| `Ywwt` | func | 2458 | `(i32 i32) -> (i32)` |
| `epDS` | func | 1696 | `(i32 i32 i32 i32) -> ()` |
| `OWer` | func | 823 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XsVL` | func | 1675 | `(i32) -> (i32)` |
| `Qiy9` | func | 3435 | `(i32 i32) -> (i32 i32)` |
| `d3jv` | func | 2832 | `(i32) -> (i32)` |
| `lYu6` | func | 3462 | `() -> (i32 i32)` |
| `p7oZ` | func | 1794 | `(i32 i32 i32 i32) -> (i32)` |
| `JGX0` | func | 2446 | `(i32 f64) -> (i32)` |
| `kCsm` | func | 2835 | `(i32) -> (i32)` |
| `mNHX` | func | 3425 | `(i32 i32 i32) -> (i32 i32)` |
| `o0Xb` | func | 2833 | `(i32) -> (i32)` |
| `zyVN` | func | 3190 | `(i32) -> (i32)` |
| `FfwI` | func | 3449 | `(i32) -> (i32 i32)` |
| `cXvb` | func | 3426 | `(i32 i32 i32) -> (i32 i32)` |
| `kaG9` | func | 3450 | `(i32) -> (i32 i32)` |
| `s8aT` | func | 3647 | `() -> (i32)` |
| `fguG` | func | 2965 | `() -> (i32)` |
| `JioQ` | global | 1 | `` |
| `iug4` | func | 2152 | `(i32 i32) -> ()` |
| `mEcF` | func | 1609 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `eJzP` | func | 2727 | `(i32 i32 i32 i32) -> (i32)` |
| `nld6` | func | 2854 | `(i32) -> (i32)` |
| `XIZN` | func | 3488 | `(i32 i32 i32 i32) -> ()` |
| `oCSM` | func | 909 | `(i32 i32 i32) -> (i32)` |
| `wG1J` | func | 3439 | `(i32 i32) -> (i32 i32)` |
| `ivum` | func | 2374 | `(i32 i32) -> (i32)` |
| `KgmI` | func | 3558 | `(i32 i32 i32) -> ()` |
| `YKC8` | func | 3393 | `(i32 i32) -> (i32)` |
| `vw8X` | func | 1963 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `aDw2` | func | 2964 | `(i32 i32) -> ()` |
| `wXjD` | func | 1920 | `(i32) -> ()` |
| `nF3u` | func | 1418 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `ByOH` | func | 2815 | `(i32 i32) -> ()` |
| `lpXC` | func | 2003 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZzcV` | func | 2523 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `l9qp` | func | 1538 | `(i32 i32) -> (i32)` |
| `Symp` | func | 3570 | `() -> ()` |
| `wfXL` | func | 860 | `(i32 i32) -> (i32)` |
| `agd5` | func | 1602 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `NdNy` | func | 2011 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YCSE` | func | 1425 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `LyZG` | func | 2834 | `(i32) -> (i32)` |
| `NuV5` | func | 2025 | `(i32 i32) -> (i32)` |
| `N7U0` | func | 2145 | `(i32 i32 f64 f64 f64) -> ()` |
| `t3aQ` | func | 2942 | `(i32) -> ()` |
| `XIXU` | func | 3406 | `(i32 i32) -> ()` |
| `IM95` | func | 2082 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SrKp` | func | 2759 | `(i32) -> (i32)` |
| `Lrqm` | func | 2164 | `(i32 i32) -> (i32)` |
| `e2VO` | func | 3164 | `(i32) -> (i32)` |
| `cLAP` | func | 2674 | `(i32 i32) -> (i32)` |
| `OfvO` | func | 3446 | `(i32) -> (i32 i32)` |
| `S8Xj` | func | 3447 | `(i32) -> (i32 i32)` |
| `Ya4C` | func | 2615 | `(i32 i32) -> ()` |
| `yA5c` | func | 2837 | `(i32) -> (i32)` |
| `ABLi` | func | 2682 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `LZce` | func | 3642 | `(f64) -> (f64)` |
| `G003` | func | 1845 | `(i32 i32) -> ()` |
| `eUBq` | func | 1663 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `jSuL` | func | 730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pFy9` | func | 2816 | `(i32) -> (i32)` |
| `OX4Y` | func | 3053 | `(i32 i32) -> ()` |
| `yavb` | func | 2853 | `(i32) -> (i32)` |
| `EnlX` | func | 1450 | `(i32 i32) -> (i32)` |
| `UFrc` | func | 2673 | `(i32 i32) -> (i32)` |
| `hjiS` | func | 2926 | `() -> (i32)` |
| `CxyQ` | func | 3426 | `(i32 i32 i32) -> (i32 i32)` |
| `Yddo` | func | 887 | `(i32 i32 i32 i32) -> (i32)` |
| `MfnT` | func | 3526 | `() -> (i32)` |
| `JdjF` | func | 1535 | `(i32) -> ()` |
| `kRFb` | func | 3463 | `() -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 869 · max 869
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2370584, `i32` = i32.const 2371508

## Functions

- 3,263 bodies · 4,562,086 code bytes · avg 1.4 KB
- instruction scan: 3,263 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 177 |
| <= 64 bytes | 115 |
| <= 128 bytes | 293 |
| <= 256 bytes | 431 |
| <= 512 bytes | 753 |
| <= 1024 bytes | 665 |
| <= 2048 bytes | 452 |
| <= 4096 bytes | 196 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,828 | 89,811 | local.get×26474, i32.const×9916, i32.load×5726, local.set×4936, local.tee×4623 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 146 | 108,526 | 52,395 | local.get×14789, i32.const×6188, i32.add×3114, local.set×2964, i32.load×2903 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 97,314 | 43,330 | local.get×13085, i32.const×5298, local.set×2363, i32.load×2028, i32.add×1996 |
| 3 | `(i32 i32 i32) -> ()` | 67 | 35,400 | 15,797 | local.get×4508, i32.const×2173, i32.load×974, i32.add×731, local.tee×705 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,993 | 19,823 | local.get×5161, i32.const×2297, local.tee×1170, i32.add×1058, local.set×1022 |
| 6 | `(i32 i32) -> ()` | 101 | 32,974 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 27,779 | 13,068 | local.get×3798, i32.const×1608, local.set×784, br_if×563, i32.load×554 |
| 8 | `(i32 i32) -> ()` | 92 | 25,553 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 13 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 121 | 23,882 | 8,993 | local.get×3317, i32.const×1069, i64.store×924, i32.store×717, i64.const×556 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 23 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,355 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,865 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 49 | `(i32 i32 i32 i32) -> (i32)` | 175 | 29,583 | 13,261 | local.get×3902, i32.const×1430, local.set×757, i32.load×664, br_if×636 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 30,918 | 14,540 | local.get×4162, i32.const×2085, i32.add×838, local.set×822, end×642 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 220 | `(i32 i32) -> ()` | 10 | 34,011 | 16,418 | local.get×5815, i32.load×1598, i32.const×1231, end×1038, i32.add×930 |
| 245 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 789 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1081 | `(i32 i32) -> (i32)` | 60 | 24,217 | 9,514 | local.get×2931, i32.const×1137, i64.store×642, local.set×454, i32.load×439 |
| 1767 | `(i32 i32) -> (i32)` | 180 | 54,767 | 19,753 | local.get×6610, i32.const×2527, i64.store×1985, i64.load×1104, i64.const×1096 |
| 2209 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2907 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 3208 | `(i32 i32 i32 i32) -> ()` | 135 | 27,247 | 12,381 | local.get×3655, i32.const×1375, local.tee×635, br_if×594, local.set×578 |
| 3228 | `(i32 i32) -> ()` | 146 | 34,551 | 15,350 | local.get×4314, i32.const×2003, local.set×815, local.tee×745, i32.add×693 |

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
| `local.get` | 610,767 |
| `i32.const` | 256,506 |
| `local.tee` | 111,422 |
| `local.set` | 107,443 |
| `i32.load` | 104,008 |
| `i32.add` | 97,625 |
| `end` | 89,153 |
| `br_if` | 71,842 |
| `i32.store` | 52,307 |
| `block` | 41,797 |
| `i64.store` | 37,477 |
| `i64.const` | 35,456 |
| `call` | 34,251 |
| `if` | 34,232 |
| `i64.load` | 27,676 |
| `i32.sub` | 27,168 |
| `br` | 26,103 |
| `i32.eqz` | 21,679 |
| `select` | 19,187 |
| `i32.and` | 18,563 |
| `i32.load8_u` | 18,174 |
| `i32.shl` | 17,977 |
| `i32.ne` | 17,755 |
| `i32.eq` | 15,683 |
| `i32.store8` | 15,083 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,263/3,263 (degraded: 0)
