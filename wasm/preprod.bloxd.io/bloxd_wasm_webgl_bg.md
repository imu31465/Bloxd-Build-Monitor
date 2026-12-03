# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `gn1nl.b9ab5dee` · analyzed 2026-12-04T01:06:34+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.fa8bd1a04319b567aba3.wasm
> 5,853,866 bytes (5.6 MB) · sha256 `d59b89598f16915d…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,841,858 → 5,853,866 bytes (+12,008)
- defined functions 3,066 → 3,077
- imported functions 305 → 304
- code bytes 4,257,989 → 4,270,283
- data bytes 1,531,023 → 1,530,682
- name-section module id `518b6766f337726b.11370` → `a43d1332fd86cb75.11384`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,077 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,270,283 (4.1 MB) |
| Total local variables | 32,836 |
| Instructions (scanable bodies) | 1,999,393 |
| Data segments / bytes | 4,439 / 1,530,682 |
| Element segments / entries | 1 / 771 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `a43d1332fd86cb75.11384` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,609 | 188 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,139 | 3077 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,549 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,275,934 | 3077 |
| 11 | data | 1,566,512 | 4439 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `BVVZ.MLGf` | memory | `[128..14648]` |
| 0 | `BVVZ.oAXX` | func | `(i32) -> (f64)` |
| 1 | `BVVZ.sjA1` | func | `() -> (i32)` |
| 2 | `BVVZ.yiZY` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `BVVZ.t3T7` | func | `(i32) -> ()` |
| 4 | `BVVZ.NSQT` | func | `(i32 i32) -> (i32)` |
| 5 | `BVVZ.JC1S` | func | `(i32) -> (i32)` |
| 6 | `BVVZ.I6N6` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `BVVZ.ExTu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `BVVZ.orWq` | func | `(i32) -> (i32)` |
| 9 | `BVVZ.DzdD` | func | `(i32 i32) -> ()` |
| 10 | `BVVZ.HSHV` | func | `(i32 i32) -> ()` |
| 11 | `BVVZ.rQFm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `BVVZ.uLhN` | func | `(i32 i32) -> (i32)` |
| 13 | `BVVZ.IAMr` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `BVVZ.yQ5q` | func | `(i32) -> (i32)` |
| 15 | `BVVZ.Zqk1` | func | `(i32 i32) -> (i32)` |
| 16 | `BVVZ.t4j3` | func | `(i32 i32) -> (i32)` |
| 17 | `BVVZ.VzHg` | func | `(i32 i32) -> ()` |
| 18 | `BVVZ.QA3L` | func | `(i32) -> (i32)` |
| 19 | `BVVZ.UpH1` | func | `(i32) -> (i32)` |
| 20 | `BVVZ.cZCK` | func | `(i32) -> (i32)` |
| 21 | `BVVZ.zdbt` | func | `(i32) -> ()` |
| 22 | `BVVZ.nRTy` | func | `(i32 i32) -> ()` |
| 23 | `BVVZ.oMs4` | func | `(i32 i32) -> ()` |
| 24 | `BVVZ.YtQV` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `BVVZ.gWAR` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `BVVZ.nV6A` | func | `(i32 i32) -> (i32)` |
| 27 | `BVVZ.G0sf` | func | `(i32 i32) -> ()` |
| 28 | `BVVZ.Lr3U` | func | `(i32 i32) -> (i32)` |
| 29 | `BVVZ.dnc2` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `BVVZ.gnMV` | func | `(i32) -> (i32)` |
| 31 | `BVVZ.x0jN` | func | `() -> (f64)` |
| 32 | `BVVZ.rvuC` | func | `(i32 i32) -> ()` |
| 33 | `BVVZ.DqVP` | func | `(i32) -> ()` |
| 34 | `BVVZ.LddH` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `BVVZ.r6oD` | func | `(i32) -> (i32)` |
| 36 | `BVVZ.zA8H` | func | `(i32) -> (i32)` |
| 37 | `BVVZ.GfTA` | func | `(i32) -> (i32)` |
| 38 | `BVVZ.tOnd` | func | `(i32 i32) -> (i32)` |
| 39 | `BVVZ.zs4A` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `BVVZ.C6vY` | func | `(i32) -> (i32)` |
| 41 | `BVVZ.qXjU` | func | `(i32 i32) -> ()` |
| 42 | `BVVZ.zMhh` | func | `(i32 i32) -> (i32)` |
| 43 | `BVVZ.CwQZ` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `BVVZ.RZvC` | func | `(i32) -> (i32)` |
| 45 | `BVVZ.hgys` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `BVVZ.Tlai` | func | `(i32) -> (i32)` |
| 47 | `BVVZ.pp9o` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `BVVZ.iisI` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `BVVZ.GXf9` | func | `(i32 i32 i32) -> ()` |
| 50 | `BVVZ.N4Xz` | func | `(i32 i32 i32) -> ()` |
| 51 | `BVVZ.VgRd` | func | `(i32 i32 i32) -> ()` |
| 52 | `BVVZ.UQb2` | func | `(i32 i32 i32 i32) -> ()` |
| 53 | `BVVZ.aE3L` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `BVVZ.ZG77` | func | `(i32 i32) -> ()` |
| 55 | `BVVZ.UByb` | func | `(i32 i32) -> ()` |
| 56 | `BVVZ.UPpl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `BVVZ.E9ny` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `BVVZ.AEDc` | func | `(i32 f32 f32) -> ()` |
| 59 | `BVVZ.iA9q` | func | `(i32 f32 f32) -> ()` |
| 60 | `BVVZ.MtG0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `BVVZ.Cjxa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `BVVZ.ogvb` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `BVVZ.KwUX` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `BVVZ.DuNR` | func | `(i32 i32 i32) -> ()` |
| 65 | `BVVZ.VBS7` | func | `(i32 i32 i32) -> ()` |
| 66 | `BVVZ.zAsk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `BVVZ.FbyL` | func | `(i32 i32 i32) -> ()` |
| 68 | `BVVZ.npTI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `BVVZ.dMub` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `BVVZ.daDq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `BVVZ.MyR6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `BVVZ.JSR5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `BVVZ.R4YG` | func | `(i32) -> (i32)` |
| 74 | `BVVZ.fhSM` | func | `(i32) -> ()` |
| 75 | `BVVZ.qEI4` | func | `(i32) -> ()` |
| 76 | `BVVZ.Pc2u` | func | `(i32) -> ()` |
| 77 | `BVVZ.He0B` | func | `(i32) -> (i32)` |
| 78 | `BVVZ.iLHb` | func | `(i32 i32) -> (i32)` |
| 79 | `BVVZ.pZ6l` | func | `(i32 i32 i32) -> (i32)` |
| 80 | `BVVZ.x40d` | func | `(i32 i32 i32) -> ()` |
| 81 | `BVVZ.G3tp` | func | `(i32 i32 i32 i32) -> (i32)` |
| 82 | `BVVZ.bXTy` | func | `() -> (f64)` |
| 83 | `BVVZ.YeFI` | func | `() -> (f64)` |
| 84 | `BVVZ.R7ol` | func | `(i32 i32) -> ()` |
| 85 | `BVVZ.fN0y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 86 | `BVVZ.UO5H` | func | `(i32 i32 i32) -> (i32)` |
| 87 | `BVVZ.h6RJ` | func | `(i32 i32 i32) -> ()` |
| 88 | `BVVZ.PT3V` | func | `(i32 i32 i32) -> ()` |
| 89 | `BVVZ.NK9j` | func | `(i32 i32) -> ()` |
| 90 | `BVVZ.eqs7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `BVVZ.H8xR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `BVVZ.wK7T` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `BVVZ.yxKd` | func | `(i32 i32) -> ()` |
| 94 | `BVVZ.waJw` | func | `(i32 i32) -> ()` |
| 95 | `BVVZ.s6sl` | func | `(i32) -> (i32)` |
| 96 | `BVVZ.WM4z` | func | `(i32 i32 i32) -> ()` |
| 97 | `BVVZ.XhQo` | func | `(i32 i32 i32) -> ()` |
| 98 | `BVVZ.ERr3` | func | `(i32) -> (i32)` |
| 99 | `BVVZ.PdF9` | func | `(i32) -> (i32)` |
| 100 | `BVVZ.P9l0` | func | `(i32 i32) -> ()` |
| 101 | `BVVZ.MRlz` | func | `(i32 i32) -> ()` |
| 102 | `BVVZ.tfwi` | func | `(i32 i32) -> ()` |
| 103 | `BVVZ.PjsR` | func | `(i32 i32) -> ()` |
| 104 | `BVVZ.aQQP` | func | `(i32 i32 i32) -> ()` |
| 105 | `BVVZ.bHOa` | func | `(i32 i32 i32) -> ()` |
| 106 | `BVVZ.amgI` | func | `(i32 i32 f32) -> ()` |
| 107 | `BVVZ.fbfL` | func | `(i32 i32 f32) -> ()` |
| 108 | `BVVZ.aNhE` | func | `(i32 i32 i32) -> ()` |
| 109 | `BVVZ.fiMF` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `BVVZ.t1yz` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `BVVZ.w5Bb` | func | `(i32 i32) -> ()` |
| 112 | `BVVZ.mCox` | func | `(i32 i32) -> ()` |
| 113 | `BVVZ.AaqS` | func | `(i32 i32) -> ()` |
| 114 | `BVVZ.nOz3` | func | `(i32 i32) -> ()` |
| 115 | `BVVZ.tkQT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `BVVZ.Yfdm` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `BVVZ.RgXT` | func | `(i32 i32 i32) -> ()` |
| 118 | `BVVZ.nkwx` | func | `(i32 i32 i32) -> ()` |
| 119 | `BVVZ.mAeK` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `BVVZ.IdCj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 121 | `BVVZ.IWzP` | func | `(i32 i32) -> ()` |
| 122 | `BVVZ.K36J` | func | `(i32 i32) -> ()` |
| 123 | `BVVZ.Tt7d` | func | `(i32 i32) -> (i32)` |
| 124 | `BVVZ.Hk7w` | func | `(i32 i32) -> (i32)` |
| 125 | `BVVZ.IRRn` | func | `(i32 i32) -> ()` |
| 126 | `BVVZ.FWHk` | func | `(i32 i32) -> ()` |
| 127 | `BVVZ.HSqt` | func | `(i32) -> (i32)` |
| 128 | `BVVZ.gx8e` | func | `(i32 i32) -> ()` |
| 129 | `BVVZ.Hct8` | func | `(i32 i32) -> ()` |
| 130 | `BVVZ.ZHO1` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `BVVZ.vVbb` | func | `(i32 i32 i32) -> ()` |
| 132 | `BVVZ.RkW9` | func | `(i32 i32 i32) -> ()` |
| 133 | `BVVZ.IM5f` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 134 | `BVVZ.AyyE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `BVVZ.yfOi` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `BVVZ.lNrc` | func | `(i32 i32 i32) -> ()` |
| 137 | `BVVZ.ZF6Z` | func | `(i32 i32 i32) -> ()` |
| 138 | `BVVZ.Kc3v` | func | `(i32) -> ()` |
| 139 | `BVVZ.awFw` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `BVVZ.ST8t` | func | `(i32 i32 i32) -> ()` |
| 141 | `BVVZ.cgyn` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `BVVZ.TZjj` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `BVVZ.rORW` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `BVVZ.pCon` | func | `(i32 i32) -> ()` |
| 145 | `BVVZ.mm8O` | func | `(i32) -> (i32)` |
| 146 | `BVVZ.XJFD` | func | `(i32 i32) -> ()` |
| 147 | `BVVZ.qObB` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `BVVZ.mYpk` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `BVVZ.aAj8` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `BVVZ.b93B` | func | `(i32 i32) -> ()` |
| 151 | `BVVZ.NZrI` | func | `(i32 i32) -> ()` |
| 152 | `BVVZ.Ca0h` | func | `(i32 i32) -> ()` |
| 153 | `BVVZ.ZPzy` | func | `(i32 i32) -> ()` |
| 154 | `BVVZ.jBp5` | func | `(i32) -> (i32)` |
| 155 | `BVVZ.gkvX` | func | `(i32) -> (i32)` |
| 156 | `BVVZ.b1yq` | func | `(i32) -> (i32)` |
| 157 | `BVVZ.l473` | func | `(i32) -> (i32)` |
| 158 | `BVVZ.EOZJ` | func | `(i32) -> (i32)` |
| 159 | `BVVZ.LOj5` | func | `(i32) -> (i32)` |
| 160 | `BVVZ.JZp2` | func | `() -> (i32)` |
| 161 | `BVVZ.vo7Y` | func | `() -> (i32)` |
| 162 | `BVVZ.AkPR` | func | `() -> (i32)` |
| 163 | `BVVZ.fW6R` | func | `() -> (i32)` |
| 164 | `BVVZ.UHEU` | func | `(i32 i32) -> (i32)` |
| 165 | `BVVZ.U2re` | func | `(i32) -> ()` |
| 166 | `BVVZ.MDHW` | func | `(i32) -> (i32)` |
| 167 | `BVVZ.KcIl` | func | `(i32) -> (i32)` |
| 168 | `BVVZ.cylX` | func | `(i32 i32) -> ()` |
| 169 | `BVVZ.aMM1` | func | `(i32) -> (i32)` |
| 170 | `BVVZ.XcGD` | func | `(i32 i32) -> ()` |
| 171 | `BVVZ.aVx8` | func | `(i32) -> (i32)` |
| 172 | `BVVZ.XRRy` | func | `(i32) -> (i32)` |
| 173 | `BVVZ.Hc5e` | func | `(i32) -> ()` |
| 174 | `BVVZ.DdQy` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `BVVZ.QmHj` | func | `(i32) -> (i32)` |
| 176 | `BVVZ.nTKD` | func | `(i32) -> (i32)` |
| 177 | `BVVZ.QZcU` | func | `(i32 i32) -> (i32)` |
| 178 | `BVVZ.SFQ3` | func | `(i32) -> ()` |
| 179 | `BVVZ.Il7g` | func | `() -> (i32)` |
| 180 | `BVVZ.BruN` | func | `(i32 i32) -> (i32)` |
| 181 | `BVVZ.SSxL` | func | `(i32 i32) -> ()` |
| 182 | `BVVZ.CRFo` | func | `(i32 i32) -> ()` |
| 183 | `BVVZ.oAzb` | func | `(i32) -> (i32)` |
| 184 | `BVVZ.hcbh` | func | `(i32 i32) -> (i32)` |
| 185 | `BVVZ.oGdS` | func | `(i32) -> ()` |
| 186 | `BVVZ.rCuT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `BVVZ.rA3a` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `BVVZ.TkEF` | func | `(i32 i32) -> ()` |
| 189 | `BVVZ.Nuic` | func | `(i32 i32) -> ()` |
| 190 | `BVVZ.eWpM` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `BVVZ.cEfZ` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `BVVZ.gcTI` | func | `(i32 f32) -> ()` |
| 193 | `BVVZ.Spc0` | func | `(i32 f32) -> ()` |
| 194 | `BVVZ.lFG5` | func | `(i32 i32) -> ()` |
| 195 | `BVVZ.iAws` | func | `(i32 i32) -> ()` |
| 196 | `BVVZ.G6yd` | func | `(i32) -> (i32)` |
| 197 | `BVVZ.TsOu` | func | `(i32) -> (i32)` |
| 198 | `BVVZ.HAnv` | func | `(i32) -> (i32)` |
| 199 | `BVVZ.aMZR` | func | `(i32) -> (i32)` |
| 200 | `BVVZ.VUih` | func | `(i32 i32 i32) -> ()` |
| 201 | `BVVZ.SiFF` | func | `(i32 i32 i32) -> ()` |
| 202 | `BVVZ.lOiA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `BVVZ.inMn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `BVVZ.aKua` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `BVVZ.nuKI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `BVVZ.EX6o` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `BVVZ.qPDN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `BVVZ.BFDN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `BVVZ.xKvW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `BVVZ.j0Nr` | func | `(i32) -> (i32)` |
| 211 | `BVVZ.aWwr` | func | `(i32) -> (i32)` |
| 212 | `BVVZ.WH2s` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `BVVZ.DZgF` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `BVVZ.ZK3p` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `BVVZ.YdoJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `BVVZ.AkMX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `BVVZ.temq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `BVVZ.lAHj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `BVVZ.gbdQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `BVVZ.dMAv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `BVVZ.eSYd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `BVVZ.KrMt` | func | `(i32 i32 i32) -> ()` |
| 223 | `BVVZ.A0aK` | func | `(i32 i32 i32) -> ()` |
| 224 | `BVVZ.FQL0` | func | `(i32 i32) -> ()` |
| 225 | `BVVZ.Kw2l` | func | `(i32 i32) -> ()` |
| 226 | `BVVZ.x8T8` | func | `(i32 i32) -> ()` |
| 227 | `BVVZ.ak6e` | func | `(i32 i32) -> ()` |
| 228 | `BVVZ.U64w` | func | `(i32 i32) -> ()` |
| 229 | `BVVZ.bUaT` | func | `(i32 i32) -> ()` |
| 230 | `BVVZ.mFaZ` | func | `(i32 f32 f32) -> ()` |
| 231 | `BVVZ.ySbP` | func | `(i32 f32 f32) -> ()` |
| 232 | `BVVZ.WtKo` | func | `(i32 i32) -> ()` |
| 233 | `BVVZ.DYbH` | func | `(i32 i32) -> ()` |
| 234 | `BVVZ.bj5B` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `BVVZ.ALVa` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `BVVZ.e9O7` | func | `(i32 i32 i32) -> ()` |
| 237 | `BVVZ.jTVy` | func | `(i32) -> (i32)` |
| 238 | `BVVZ.MPMo` | func | `(i32) -> (i32)` |
| 239 | `BVVZ.WEPg` | func | `(i32 i32) -> ()` |
| 240 | `BVVZ.tEMD` | func | `(i32 i32) -> ()` |
| 241 | `BVVZ.YwkP` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `BVVZ.JNjj` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `BVVZ.Onoe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `BVVZ.weOx` | func | `(i32 i32 i32) -> ()` |
| 245 | `BVVZ.HzQD` | func | `(i32 i32 i32) -> ()` |
| 246 | `BVVZ.kMnz` | func | `(i32 i32 i32) -> ()` |
| 247 | `BVVZ.WoUb` | func | `(i32 i32 i32) -> ()` |
| 248 | `BVVZ.XgQU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `BVVZ.zrQg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `BVVZ.CkfS` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `BVVZ.bfet` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `BVVZ.nU0e` | func | `(i32) -> (i32)` |
| 253 | `BVVZ.Ukex` | func | `(i32) -> (i32)` |
| 254 | `BVVZ.O0Ff` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `BVVZ.mLvZ` | func | `(i32 i32) -> ()` |
| 256 | `BVVZ.pHSc` | func | `(i32 i32) -> ()` |
| 257 | `BVVZ.mR21` | func | `(i32 i32) -> (i32)` |
| 258 | `BVVZ.eNCo` | func | `(i32 i32) -> (i32)` |
| 259 | `BVVZ.gRaL` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `BVVZ.bwOy` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `BVVZ.rugS` | func | `(i32 i32) -> ()` |
| 262 | `BVVZ.fkUn` | func | `(i32 i32) -> ()` |
| 263 | `BVVZ.RWN2` | func | `(i32) -> (i32)` |
| 264 | `BVVZ.pmwx` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `BVVZ.vVmK` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `BVVZ.PRiw` | func | `(i32) -> ()` |
| 267 | `BVVZ.Tc3e` | func | `(i32 i32) -> ()` |
| 268 | `BVVZ.AGrq` | func | `(i32 i32) -> ()` |
| 269 | `BVVZ.o3Rs` | func | `(i32 i32) -> ()` |
| 270 | `BVVZ.kcsX` | func | `(i32 i32) -> ()` |
| 271 | `BVVZ.r4fz` | func | `(i32 i32) -> ()` |
| 272 | `BVVZ.R1fJ` | func | `(i32 i32) -> ()` |
| 273 | `BVVZ.XB1l` | func | `(i32 i32) -> ()` |
| 274 | `BVVZ.Ggii` | func | `(i32 i32) -> ()` |
| 275 | `BVVZ.P4p1` | func | `(i32) -> (i32)` |
| 276 | `BVVZ.WlZC` | func | `(i32) -> (i32)` |
| 277 | `BVVZ.pGI0` | func | `(i32) -> (i32)` |
| 278 | `BVVZ.og1d` | func | `(i32) -> (i32)` |
| 279 | `BVVZ.l5Zf` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `BVVZ.T24Q` | func | `(i32) -> ()` |
| 281 | `BVVZ.jQnv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `BVVZ.OlPJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `BVVZ.BW66` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `BVVZ.eQx7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `BVVZ.asxJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `BVVZ.eMTK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `BVVZ.BK88` | func | `(i32) -> (i32)` |
| 288 | `BVVZ.emEu` | func | `(i32) -> (i32)` |
| 289 | `BVVZ.Ju3r` | func | `(i32 i32) -> ()` |
| 290 | `BVVZ.hWDD` | func | `(i32) -> ()` |
| 291 | `BVVZ.tkbs` | func | `(i32 i32) -> ()` |
| 292 | `BVVZ.mhgn` | func | `(i32) -> (i32)` |
| 293 | `BVVZ.XGfp` | func | `(i32 i32) -> (i32)` |
| 294 | `BVVZ.KEiH` | func | `(i32 i32) -> (i32)` |
| 295 | `BVVZ.mm7e` | func | `(i32 i32) -> (i32)` |
| 296 | `BVVZ.bqbZ` | func | `(f64) -> (i32)` |
| 297 | `BVVZ.aFzH` | func | `(i32 i32) -> (i32)` |
| 298 | `BVVZ.JSYG` | func | `(i32 i32) -> (i32)` |
| 299 | `BVVZ.kirx` | func | `(i32 i32) -> (i32)` |
| 300 | `BVVZ.Z4Ce` | func | `(i32 i32) -> (i32)` |
| 301 | `BVVZ.mdQc` | func | `(i32 i32) -> (i32)` |
| 302 | `BVVZ.zHBR` | func | `(i32 i32) -> (i32)` |
| 303 | `BVVZ.r40G` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `dpUA` | func | 3173 | `(i32 i32) -> (i32 i32)` |
| `dlTH` | func | 2647 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `DTzF` | func | 1323 | `(i32 i32 i32) -> ()` |
| `YkI6` | func | 1838 | `(i32 i32) -> (i32)` |
| `ePib` | func | 2455 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `aGjh` | func | 798 | `(i32 i32 i32) -> (i32)` |
| `RHS6` | func | 2640 | `(i32 i32) -> (i32)` |
| `hrUF` | func | 2628 | `(i32 i32) -> ()` |
| `MBw6` | func | 1301 | `(i32 i32) -> (i32)` |
| `yNud` | func | 927 | `(i32 i32) -> (i32)` |
| `QFJz` | func | 2681 | `(i32 i32) -> ()` |
| `mF2A` | func | 2695 | `(i32) -> ()` |
| `FyZe` | func | 2451 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)` |
| `pTEg` | func | 1269 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `II7O` | func | 623 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `C4uU` | func | 2984 | `(i32) -> (i32)` |
| `Hbe9` | func | 1974 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `E24q` | func | 3344 | `(i32) -> (i32)` |
| `No9P` | func | 2377 | `(i32 i32) -> ()` |
| `Zr2b` | func | 2648 | `(i32) -> (i32)` |
| `GABa` | func | 3172 | `(i32 i32) -> (i32 i32)` |
| `qRNA` | func | 1455 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `BGHB` | func | 1981 | `(i32) -> ()` |
| `s30d` | func | 3132 | `(i32 i32) -> (i32)` |
| `cKDB` | global | 2 | `` |
| `j20g` | func | 595 | `(i32 i32 i32) -> (i32)` |
| `kFoV` | func | 2226 | `(i32) -> (i32)` |
| `e4NA` | func | 2939 | `(i32) -> (i32)` |
| `HxA2` | func | 1398 | `(i32 i32 i32) -> (i32)` |
| `hitt` | func | 1600 | `(i32 i32 i32) -> (i32)` |
| `je66` | func | 2028 | `(i32) -> (i32)` |
| `rgsD` | func | 2463 | `(i32 i32) -> (i32)` |
| `r2SQ` | func | 1562 | `(i32 i32) -> (i32)` |
| `OOxp` | func | 2627 | `(i32) -> (i32)` |
| `vKzF` | func | 2592 | `(i32 i32) -> ()` |
| `rhYo` | func | 1926 | `(i32 i32 i32 i32) -> (i32)` |
| `RteT` | func | 3189 | `(i32) -> (i32 i32)` |
| `qAj7` | func | 947 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `ENFc` | func | 3190 | `(i32) -> (i32 i32)` |
| `QKvs` | func | 2048 | `(i32 i32 i32 i32) -> ()` |
| `Lq1v` | func | 714 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Mlmr` | func | 1360 | `(i32 i32) -> (i32)` |
| `AM0i` | func | 1448 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `bI3r` | func | 1894 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `hlMa` | func | 2378 | `(i32 f64) -> (i32)` |
| `yiuP` | func | 1820 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `h56R` | func | 3188 | `(i32) -> (i32 i32)` |
| `kqMJ` | func | 2614 | `(i32) -> (i32)` |
| `FLI9` | func | 3345 | `(i32) -> ()` |
| `Di8u` | func | 1156 | `(i32 i32) -> ()` |
| `gQfc` | func | 748 | `(i32 i32) -> (i32)` |
| `vH0O` | func | 1513 | `(i32) -> (i32)` |
| `bF4k` | func | 2250 | `(i32 f64) -> (i32)` |
| `AVbf` | func | 1777 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `EkEp` | func | 2623 | `(i32 i32) -> ()` |
| `kd4W` | func | 2435 | `(i32 i32 i32 i32) -> ()` |
| `XGYO` | func | 2128 | `(i32 f64 f64 f64) -> (i32)` |
| `BgpG` | func | 1509 | `() -> (i32)` |
| `MwHV` | func | 2732 | `(i32 i32) -> ()` |
| `YCsW` | func | 1220 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `J2z3` | func | 2919 | `(i32) -> (i32)` |
| `iry3` | func | 1666 | `(i32 f64 f64 f64) -> (i32)` |
| `vmEF` | func | 1556 | `(i32 i32 i32 i32) -> (i32)` |
| `ilkY` | func | 3112 | `() -> ()` |
| `kpYv` | func | 926 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `T7jW` | func | 2712 | `(i32) -> ()` |
| `vy6v` | func | 1909 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `z2Zg` | func | 3189 | `(i32) -> (i32 i32)` |
| `tOAh` | func | 1956 | `(i32 i32) -> ()` |
| `lIRG` | func | 1534 | `(i32 i32 i32 i32) -> ()` |
| `Cn02` | func | 3166 | `(i32 i32 i32) -> (i32 i32)` |
| `chWr` | func | 3202 | `() -> (i32 i32)` |
| `Ycvm` | func | 1504 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `ylpr` | func | 1449 | `(i32 f64 f64) -> (i32)` |
| `joBH` | func | 2613 | `(i32) -> (i32)` |
| `ymAh` | func | 1825 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ciid` | func | 2611 | `(i32) -> (i32)` |
| `G1gb` | func | 2500 | `(i32 i32) -> (i32)` |
| `xhxd` | func | 3186 | `(i32) -> (i32 i32)` |
| `yDoD` | func | 2612 | `(i32) -> (i32)` |
| `mVpn` | func | 2047 | `(i32) -> (i32)` |
| `kSRP` | func | 2173 | `(i32 i32) -> (i32)` |
| `i8cc` | func | 958 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tCGV` | func | 3234 | `(i32 i32) -> ()` |
| `euRR` | func | 3295 | `(i32) -> ()` |
| `wGKF` | func | 2111 | `(i32 f64) -> (i32)` |
| `pKUl` | func | 2639 | `(i32 i32) -> (i32)` |
| `kLC5` | func | 1589 | `(i32 f64) -> (f64)` |
| `WN0d` | func | 2606 | `(i32) -> (f64)` |
| `H0b1` | func | 2608 | `(i32) -> (i32)` |
| `EWXB` | func | 3174 | `(i32 i32) -> (i32 i32)` |
| `wugY` | func | 3187 | `(i32) -> (i32 i32)` |
| `lN2k` | func | 775 | `(i32 i32 i32 i32) -> (i32)` |
| `Ywht` | func | 1662 | `(i32 i32) -> ()` |
| `EU0f` | func | 3225 | `(i32 i32 i32 i32) -> ()` |
| `SmdI` | func | 2408 | `(i32 i32) -> ()` |
| `nTKZ` | func | 2609 | `(i32) -> (i32)` |
| `D7Pe` | func | 1347 | `(i32) -> (i32)` |
| `qLn3` | func | 1270 | `(i32 i32 i32 i32) -> (i32)` |
| `kTQ0` | func | 3177 | `(i32 i32) -> (i32 i32)` |
| `L9Tq` | func | 2146 | `(i32 i32) -> ()` |
| `XgSM` | func | 2610 | `(i32) -> (i32)` |
| `jos4` | func | 2629 | `(i32) -> (i32)` |
| `YIeD` | func | 2615 | `(i32) -> (i32)` |
| `bCQ5` | func | 1967 | `(i32 i32) -> (i32)` |
| `KYQC` | func | 1340 | `(i32) -> (i32)` |
| `OKwN` | func | 2638 | `(i32) -> (i32)` |
| `hqc6` | func | 1649 | `(i32 i32) -> (i32)` |
| `QikN` | func | 3176 | `(i32 i32) -> (i32 i32)` |
| `xDu0` | func | 2562 | `(i32) -> (i32)` |
| `BW53` | func | 739 | `(i32) -> (i32)` |
| `dL1H` | func | 2607 | `(i32) -> (i32)` |
| `KHkB` | func | 451 | `(i32 f64 i32) -> (i32)` |
| `E9Zs` | func | 2294 | `(i32 i32) -> (i32)` |
| `HW3X` | func | 3175 | `(i32 i32) -> (i32 i32)` |
| `bpwq` | func | 2512 | `(i32 i32 i32 i32) -> (i32)` |
| `DAWD` | func | 3233 | `(i32 i32 i32) -> ()` |
| `xgOY` | func | 2464 | `(i32 i32) -> (i32)` |
| `Tl7s` | func | 1384 | `(i32 i32) -> (i32)` |
| `z1V1` | func | 2927 | `(i32) -> (i32)` |
| `sxzX` | func | 2951 | `(i32) -> (i32)` |
| `ymDL` | func | 3261 | `() -> (i32)` |
| `diNv` | func | 3288 | `(i32 i32 i32) -> ()` |
| `QlBA` | func | 3178 | `(i32 i32) -> (i32 i32)` |
| `AbUb` | func | 1381 | `(i32) -> ()` |
| `DAce` | func | 1587 | `(i32 i32) -> (i32)` |
| `EOKi` | func | 2319 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OFdW` | func | 703 | `(i32 i32) -> (i32)` |
| `eTli` | func | 3296 | `() -> ()` |
| `u2Fa` | func | 3203 | `() -> (i32 i32)` |
| `Vd1V` | func | 1475 | `(i32 i32) -> (i32)` |
| `jZ0E` | global | 1 | `` |
| `PcJ4` | func | 3201 | `() -> (i32 i32)` |
| `sJrn` | func | 1737 | `(i32) -> ()` |
| `Wtpj` | func | 1586 | `(i32 i32) -> (i32)` |
| `U9LH` | func | 2696 | `() -> (i32)` |
| `GOCe` | func | 2801 | `(i32 i32) -> ()` |
| `VKOS` | func | 2962 | `(i32) -> ()` |
| `Tn72` | func | 662 | `(i32 i32) -> (i32)` |
| `v7tK` | func | 1574 | `(i32 i32) -> (i32)` |
| `JwQf` | func | 2086 | `(i32 i32) -> ()` |
| `nIEI` | func | 3139 | `(i32 i32 i32 i32) -> (i32)` |
| `rEyx` | func | 2626 | `(i32) -> (i32)` |
| `hK0w` | func | 737 | `(f64) -> (f64)` |
| `bUa9` | func | 888 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wHFM` | func | 1704 | `(i32 i32 i32 i32) -> (i32)` |
| `fY0L` | func | 2624 | `(i32) -> ()` |
| `UkZY` | func | 2462 | `(i32 i32) -> (i32)` |
| `B6fG` | func | 2812 | `(i32 i32) -> ()` |
| `kpNO` | func | 1275 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `b31J` | func | 2263 | `(i32 i32) -> (i32)` |
| `Wujm` | func | 3302 | `(i32) -> ()` |
| `UxCk` | func | 3370 | `() -> (i32)` |
| `Cmqn` | func | 3167 | `(i32 i32 i32) -> (i32 i32)` |
| `fjfV` | func | 3369 | `() -> (i32)` |
| `hRQB` | func | 1948 | `(i32 i32 f64 f64 f64) -> ()` |
| `SFE6` | func | 2542 | `(i32) -> (i32)` |
| `bSMx` | func | 2649 | `(i32) -> (i32)` |
| `oi8f` | func | 1155 | `(i32 i32) -> (i32)` |
| `fiEZ` | func | 1552 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Q6yC` | func | 1322 | `(i32 i32 i32) -> (i32)` |
| `NMDd` | func | 2733 | `() -> (i32)` |
| `YBtg` | func | 3146 | `(i32 i32) -> ()` |
| `vOTu` | func | 2593 | `(i32) -> (i32)` |
| `Mrlt` | func | 1904 | `() -> (i32)` |
| `mtPp` | func | 2461 | `(i32 i32) -> (i32)` |
| `ERK8` | func | 1621 | `(i32 i32 i32 i32) -> (i32)` |
| `IqqT` | func | 3340 | `() -> (f64)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 772 · max 772
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2751336, `i32` = i32.const 2751988

## Functions

- 3,077 bodies · 4,270,283 code bytes · avg 1.4 KB
- instruction scan: 3,077 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 116 |
| <= 128 bytes | 266 |
| <= 256 bytes | 403 |
| <= 512 bytes | 726 |
| <= 1024 bytes | 610 |
| <= 2048 bytes | 435 |
| <= 4096 bytes | 189 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,586 | 88,861 | local.get×26185, i32.const×9896, i32.load×5647, local.set×4874, local.tee×4580 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 109,292 | 52,854 | local.get×14838, i32.const×6268, i32.add×3112, local.set×2997, i32.load×2952 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,984 | 25,930 | local.get×7613, i32.const×3363, local.set×1421, i32.add×1326, i32.load×1283 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 9 | `(i32) -> ()` | 15 | 19,131 | 9,114 | local.get×2269, i32.load×1179, local.tee×958, i32.const×888, end×647 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 66 | 19,410 | 8,807 | local.get×2497, i32.const×1158, i32.load×532, i32.add×412, local.tee×405 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 21 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32) -> (i32)` | 153 | 24,878 | 11,420 | local.get×3361, i32.const×1183, local.set×627, i32.load×601, br_if×556 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 209 | `(i32 i32) -> ()` | 10 | 32,795 | 15,826 | local.get×5599, i32.load×1534, i32.const×1199, end×998, i32.add×898 |
| 232 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 751 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1663 | `(i32 i32) -> (i32)` | 180 | 54,699 | 19,834 | local.get×6575, i32.const×2602, i64.store×1912, i64.const×1067, i64.load×1060 |
| 2093 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2743 | `(i32 i32) -> ()` | 401 | 143,258 | 64,493 | local.get×18498, i32.const×8066, local.set×3848, i32.load×3148, end×2806 |
| 3026 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3044 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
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
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 570,346 |
| `i32.const` | 239,160 |
| `local.tee` | 103,633 |
| `local.set` | 100,572 |
| `i32.load` | 99,626 |
| `i32.add` | 91,804 |
| `end` | 84,288 |
| `br_if` | 68,540 |
| `i32.store` | 49,588 |
| `block` | 39,560 |
| `i64.store` | 34,445 |
| `i64.const` | 33,996 |
| `if` | 32,391 |
| `call` | 31,581 |
| `i64.load` | 25,673 |
| `i32.sub` | 25,566 |
| `br` | 24,811 |
| `i32.eqz` | 20,949 |
| `i32.and` | 17,621 |
| `i32.shl` | 17,110 |
| `select` | 16,973 |
| `i32.ne` | 16,899 |
| `i32.load8_u` | 16,671 |
| `i32.eq` | 15,066 |
| `i32.store8` | 13,576 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,077/3,077 (degraded: 0)
