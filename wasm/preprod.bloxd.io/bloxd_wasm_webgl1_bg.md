# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `kq0h7.48001e13` · analyzed 2026-12-18T01:11:05+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.21ab91d7e8dfb4193faa.wasm
> 5,305,896 bytes (5.1 MB) · sha256 `fd9a6fc279e51830…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,300,701 → 5,305,896 bytes (+5,195)
- defined functions 3,128 → 3,132
- code bytes 4,369,438 → 4,371,212
- data bytes 879,464 → 882,362
- name-section module id `1f1461ecc17c6a4d.11300` → `ec807c3a2a250927.11314`
- export signatures: +1 × `(i32) -> (f64)`
- export identifiers rotated by the obfuscator: 1/177 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `mesh-400040d000053-l7-underwatermesh-400044d000053-l3-underw`
- removed embedded strings: `BoatingObsidian BoatingGlidingFloatingRed BalloonYellow Ball`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,132 / 286 |
| Exports / imports | 177 / 287 |
| Code bytes (function bodies) | 4,371,212 (4.2 MB) |
| Total local variables | 33,352 |
| Instructions (scanable bodies) | 2,047,880 |
| Data segments / bytes | 4,356 / 882,362 |
| Element segments / entries | 1 / 782 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `ec807c3a2a250927.11314` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,614 | 188 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,194 | 3132 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,417 | 177 |
| 9 | element | 1,571 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,376,975 | 3132 |
| 11 | data | 917,571 | 4356 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `elCd.tKsk` | memory | `[128..14648]` |
| 0 | `elCd.bEWt` | func | `(i32) -> (f64)` |
| 1 | `elCd.ExVh` | func | `(i32) -> (i32)` |
| 2 | `elCd.hk01` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `elCd.Jzly` | func | `(i32) -> (i32)` |
| 4 | `elCd.C8jk` | func | `(i32) -> ()` |
| 5 | `elCd.dm1f` | func | `(i32 i32) -> ()` |
| 6 | `elCd.aKnK` | func | `(i32 i32) -> ()` |
| 7 | `elCd.BAqO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `elCd.WBgc` | func | `(i32 i32) -> (i32)` |
| 9 | `elCd.C25k` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `elCd.kPpp` | func | `(i32 i32) -> (i32)` |
| 11 | `elCd.XbLe` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `elCd.uwGm` | func | `(i32) -> (i32)` |
| 13 | `elCd.BtV5` | func | `(i32 i32) -> (i32)` |
| 14 | `elCd.FY1J` | func | `(i32 i32) -> (i32)` |
| 15 | `elCd.FOfB` | func | `(i32 i32) -> ()` |
| 16 | `elCd.msdM` | func | `(i32) -> (i32)` |
| 17 | `elCd.szdR` | func | `(i32) -> (i32)` |
| 18 | `elCd.CGvf` | func | `(i32) -> (i32)` |
| 19 | `elCd.p2pr` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `elCd.OPnh` | func | `(i32) -> ()` |
| 21 | `elCd.TYw4` | func | `(i32 i32) -> ()` |
| 22 | `elCd.Iqpq` | func | `(i32 i32) -> ()` |
| 23 | `elCd.mgI4` | func | `(i32 i32) -> (i32)` |
| 24 | `elCd.KnEH` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `elCd.QJbI` | func | `(i32) -> (i32)` |
| 26 | `elCd.H9TW` | func | `() -> (f64)` |
| 27 | `elCd.L5jG` | func | `(i32 i32) -> ()` |
| 28 | `elCd.QUfq` | func | `(i32) -> (i32)` |
| 29 | `elCd.M9KU` | func | `(i32) -> (i32)` |
| 30 | `elCd.GM1M` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `elCd.KqRf` | func | `(i32) -> (i32)` |
| 32 | `elCd.jsib` | func | `(i32) -> (i32)` |
| 33 | `elCd.yiIo` | func | `(i32) -> (i32)` |
| 34 | `elCd.VuEE` | func | `(i32 i32) -> (i32)` |
| 35 | `elCd.CVVP` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `elCd.ebEr` | func | `(i32) -> (i32)` |
| 37 | `elCd.nHsZ` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `elCd.wJTC` | func | `(i32) -> (i32)` |
| 39 | `elCd.sfrK` | func | `(i32 i32) -> ()` |
| 40 | `elCd.gMMW` | func | `(i32 i32) -> (i32)` |
| 41 | `elCd.fElp` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `elCd.QJJs` | func | `(i32) -> (i32)` |
| 43 | `elCd.KTPG` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `elCd.hPNQ` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `elCd.r0iK` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `elCd.GlJf` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `elCd.h1J7` | func | `() -> (i32)` |
| 48 | `elCd.SUY8` | func | `(i32) -> ()` |
| 49 | `elCd.ELef` | func | `(i32 i32 i32) -> ()` |
| 50 | `elCd.pRva` | func | `(i32 i32) -> ()` |
| 51 | `elCd.rOEV` | func | `(i32 i32) -> ()` |
| 52 | `elCd.bUtH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `elCd.Uvzp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `elCd.KEJS` | func | `(i32 f32 f32) -> ()` |
| 55 | `elCd.ZnaM` | func | `(i32 f32 f32) -> ()` |
| 56 | `elCd.LLSp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `elCd.mGse` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `elCd.OqvK` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `elCd.fZYp` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `elCd.IeIR` | func | `(i32 i32 i32) -> ()` |
| 61 | `elCd.AJjk` | func | `(i32 i32 i32) -> ()` |
| 62 | `elCd.BgRR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `elCd.lgrO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `elCd.qcVv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `elCd.i6CR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `elCd.jUvF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `elCd.OtAW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `elCd.N5E3` | func | `(i32) -> (i32)` |
| 69 | `elCd.oANU` | func | `(i32) -> ()` |
| 70 | `elCd.smzV` | func | `(i32) -> (i32)` |
| 71 | `elCd.tItW` | func | `(i32 i32) -> (i32)` |
| 72 | `elCd.DRUy` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `elCd.qMNJ` | func | `(i32 i32 i32) -> ()` |
| 74 | `elCd.wtFR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `elCd.aUE4` | func | `() -> (f64)` |
| 76 | `elCd.zAMt` | func | `() -> (f64)` |
| 77 | `elCd.eRQj` | func | `(i32 i32) -> ()` |
| 78 | `elCd.ImdB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `elCd.scSj` | func | `(i32 i32 i32) -> ()` |
| 80 | `elCd.uhut` | func | `(i32 i32 i32) -> ()` |
| 81 | `elCd.w3oO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `elCd.W4Lq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `elCd.dX0S` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `elCd.QtuU` | func | `(i32 i32) -> ()` |
| 85 | `elCd.xOs9` | func | `(i32 i32) -> ()` |
| 86 | `elCd.hndd` | func | `(i32 i32 i32) -> ()` |
| 87 | `elCd.VriE` | func | `(i32 i32 i32) -> ()` |
| 88 | `elCd.vOhS` | func | `(i32) -> (i32)` |
| 89 | `elCd.DoQc` | func | `(i32 i32) -> ()` |
| 90 | `elCd.h9l0` | func | `(i32 i32) -> ()` |
| 91 | `elCd.mbWD` | func | `(i32 i32 i32) -> ()` |
| 92 | `elCd.CMzU` | func | `(i32 i32 i32) -> ()` |
| 93 | `elCd.oMlt` | func | `(i32) -> (i32)` |
| 94 | `elCd.wQ8Q` | func | `(i32) -> (i32)` |
| 95 | `elCd.huet` | func | `(i32 i32) -> (i32)` |
| 96 | `elCd.EHuF` | func | `(i32 i32) -> (i32)` |
| 97 | `elCd.XN1y` | func | `(i32 i32) -> ()` |
| 98 | `elCd.mPYh` | func | `(i32 i32) -> ()` |
| 99 | `elCd.f56a` | func | `(i32 i32 i32) -> ()` |
| 100 | `elCd.Hlrp` | func | `(i32 i32 i32) -> ()` |
| 101 | `elCd.Se7W` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `elCd.Lznv` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `elCd.ElnV` | func | `(i32 i32 f32) -> ()` |
| 104 | `elCd.mcQE` | func | `(i32 i32 f32) -> ()` |
| 105 | `elCd.y0Wg` | func | `(i32 i32 i32) -> ()` |
| 106 | `elCd.nEhq` | func | `(i32 i32 i32) -> ()` |
| 107 | `elCd.ZIYw` | func | `(i32 i32 i32) -> ()` |
| 108 | `elCd.DBoO` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `elCd.L4qG` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `elCd.w2m8` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `elCd.osp8` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `elCd.w6Nt` | func | `(i32 i32) -> ()` |
| 113 | `elCd.JUJL` | func | `(i32 i32) -> ()` |
| 114 | `elCd.jBPR` | func | `(i32 i32) -> ()` |
| 115 | `elCd.tJXM` | func | `(i32 i32) -> ()` |
| 116 | `elCd.mOtZ` | func | `(i32) -> (i32)` |
| 117 | `elCd.RbMs` | func | `(i32) -> (i32)` |
| 118 | `elCd.WF6k` | func | `(i32) -> (i32)` |
| 119 | `elCd.fGQx` | func | `(i32) -> (i32)` |
| 120 | `elCd.v0Zx` | func | `(i32 i32) -> ()` |
| 121 | `elCd.WnwP` | func | `(i32 i32) -> ()` |
| 122 | `elCd.Ix1y` | func | `(i32 i32) -> ()` |
| 123 | `elCd.sWke` | func | `(i32 i32) -> ()` |
| 124 | `elCd.VSjh` | func | `(i32 i32) -> (i32)` |
| 125 | `elCd.wJeR` | func | `(i32 i32) -> (i32)` |
| 126 | `elCd.ur0Z` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `elCd.JNbY` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `elCd.yE10` | func | `(i32) -> (i32)` |
| 129 | `elCd.mrxc` | func | `(i32) -> (i32)` |
| 130 | `elCd.kJFJ` | func | `(i32 i32) -> ()` |
| 131 | `elCd.Pr2h` | func | `(i32 i32) -> ()` |
| 132 | `elCd.iBsz` | func | `(i32) -> (i32)` |
| 133 | `elCd.NNDm` | func | `(i32) -> (i32)` |
| 134 | `elCd.kueJ` | func | `(i32) -> (i32)` |
| 135 | `elCd.TLi3` | func | `(i32 i32) -> ()` |
| 136 | `elCd.Bkde` | func | `(i32 i32) -> ()` |
| 137 | `elCd.seUc` | func | `(i32 i32 i32) -> ()` |
| 138 | `elCd.kJIu` | func | `(i32 i32 i32) -> ()` |
| 139 | `elCd.ERqz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `elCd.UWff` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `elCd.LsK5` | func | `(i32 i32) -> ()` |
| 142 | `elCd.VGSn` | func | `(i32 i32 i32) -> ()` |
| 143 | `elCd.zRB2` | func | `(i32 i32 i32) -> ()` |
| 144 | `elCd.Qu3J` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `elCd.YKg9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `elCd.yHaG` | func | `(i32 i32 i32) -> ()` |
| 147 | `elCd.mlHf` | func | `(i32 i32 i32) -> ()` |
| 148 | `elCd.jXvd` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `elCd.wnSu` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `elCd.RiOe` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `elCd.nm0C` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `elCd.Crci` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `elCd.xy7p` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `elCd.DRig` | func | `(i32) -> (i32)` |
| 155 | `elCd.wk6e` | func | `(i32) -> (i32)` |
| 156 | `elCd.JiqA` | func | `(i32) -> (i32)` |
| 157 | `elCd.k1iS` | func | `(i32) -> (i32)` |
| 158 | `elCd.y1z5` | func | `() -> (i32)` |
| 159 | `elCd.ZiEe` | func | `() -> (i32)` |
| 160 | `elCd.KOhZ` | func | `() -> (i32)` |
| 161 | `elCd.KwH5` | func | `() -> (i32)` |
| 162 | `elCd.pSot` | func | `(i32 i32) -> (i32)` |
| 163 | `elCd.b0PM` | func | `(i32) -> ()` |
| 164 | `elCd.roTV` | func | `(i32 i32) -> (i32)` |
| 165 | `elCd.ef5s` | func | `(i32) -> (i32)` |
| 166 | `elCd.dgbn` | func | `(i32) -> (i32)` |
| 167 | `elCd.s38o` | func | `(i32 i32) -> ()` |
| 168 | `elCd.X8YH` | func | `(i32) -> (i32)` |
| 169 | `elCd.MWdk` | func | `(i32 i32) -> ()` |
| 170 | `elCd.ezKP` | func | `(i32) -> (i32)` |
| 171 | `elCd.G4iR` | func | `(i32) -> (i32)` |
| 172 | `elCd.DaUD` | func | `(i32) -> ()` |
| 173 | `elCd.H4s6` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `elCd.P52r` | func | `(i32) -> (i32)` |
| 175 | `elCd.uhrq` | func | `(i32) -> (i32)` |
| 176 | `elCd.Y6t7` | func | `(i32 i32) -> (i32)` |
| 177 | `elCd.w2ig` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `elCd.sfcS` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `elCd.IiSs` | func | `(i32) -> (i32)` |
| 180 | `elCd.Ohah` | func | `(i32) -> (i32)` |
| 181 | `elCd.l3jJ` | func | `(i32) -> (i32)` |
| 182 | `elCd.n5uB` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `elCd.RQDR` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `elCd.IWfn` | func | `(i32 i32) -> ()` |
| 185 | `elCd.hanc` | func | `(i32 i32 i32) -> ()` |
| 186 | `elCd.vEX6` | func | `(i32 i32) -> ()` |
| 187 | `elCd.tRyc` | func | `(i32 i32 i32) -> ()` |
| 188 | `elCd.mchA` | func | `(i32) -> ()` |
| 189 | `elCd.voyV` | func | `(i32 i32) -> ()` |
| 190 | `elCd.Ng9d` | func | `(i32 i32) -> ()` |
| 191 | `elCd.Hlpq` | func | `(i32 i32) -> ()` |
| 192 | `elCd.iq53` | func | `(i32 i32) -> ()` |
| 193 | `elCd.p5Ep` | func | `(i32) -> (i32)` |
| 194 | `elCd.zY6e` | func | `(i32 i32) -> (i32)` |
| 195 | `elCd.GF9R` | func | `(i32) -> ()` |
| 196 | `elCd.eeul` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `elCd.nERL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `elCd.nejj` | func | `(i32 i32) -> ()` |
| 199 | `elCd.ea2G` | func | `(i32 i32) -> ()` |
| 200 | `elCd.hQUi` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `elCd.uB1i` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `elCd.FVKt` | func | `(i32 f32) -> ()` |
| 203 | `elCd.fbRt` | func | `(i32 f32) -> ()` |
| 204 | `elCd.AoNU` | func | `(i32 i32) -> ()` |
| 205 | `elCd.AZc2` | func | `(i32 i32) -> ()` |
| 206 | `elCd.lh7G` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `elCd.lVNA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `elCd.rrZS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `elCd.tG99` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `elCd.tdfB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `elCd.sYA9` | func | `(i32) -> (i32)` |
| 212 | `elCd.cUxA` | func | `(i32) -> (i32)` |
| 213 | `elCd.xSeN` | func | `(i32 i32 i32) -> ()` |
| 214 | `elCd.yKz9` | func | `(i32 i32 i32) -> ()` |
| 215 | `elCd.SIcX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `elCd.o5ad` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `elCd.j6vA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `elCd.YPOA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `elCd.h4fY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `elCd.D4xr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `elCd.uh28` | func | `(i32 i32) -> ()` |
| 222 | `elCd.yt7k` | func | `(i32 i32) -> ()` |
| 223 | `elCd.Kt0g` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `elCd.rSTj` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `elCd.gRXf` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `elCd.Wym7` | func | `(i32 i32) -> ()` |
| 227 | `elCd.ZrB4` | func | `(i32 i32) -> ()` |
| 228 | `elCd.Ku1V` | func | `(i32 i32 i32) -> (i32)` |
| 229 | `elCd.W5pj` | func | `(i32) -> (i32)` |
| 230 | `elCd.NV1f` | func | `(i32) -> (i32)` |
| 231 | `elCd.z4cs` | func | `(i32 i32) -> ()` |
| 232 | `elCd.wRJX` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `elCd.KmaT` | func | `(i32 i32) -> ()` |
| 234 | `elCd.Kaha` | func | `(i32 i32) -> ()` |
| 235 | `elCd.ZwqU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `elCd.t4mN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 237 | `elCd.tu8Y` | func | `(i32 i32 i32) -> ()` |
| 238 | `elCd.JfE3` | func | `(i32 i32 i32) -> ()` |
| 239 | `elCd.Lj0h` | func | `(i32 i32) -> ()` |
| 240 | `elCd.ZRbz` | func | `(i32 i32) -> ()` |
| 241 | `elCd.qw3j` | func | `(i32 i32) -> ()` |
| 242 | `elCd.YlkE` | func | `(i32 i32) -> ()` |
| 243 | `elCd.fSix` | func | `(i32 i32) -> ()` |
| 244 | `elCd.DKLQ` | func | `(i32 i32) -> ()` |
| 245 | `elCd.ecXk` | func | `(i32 f32 f32) -> ()` |
| 246 | `elCd.ewkx` | func | `(i32 f32 f32) -> ()` |
| 247 | `elCd.gRcd` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `elCd.cXjw` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `elCd.bNmh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `elCd.qKnB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `elCd.TET6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `elCd.iaHo` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `elCd.IUoU` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `elCd.T9Ow` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `elCd.xv3Y` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `elCd.y9jC` | func | `(i32 i32) -> ()` |
| 257 | `elCd.U4JV` | func | `(i32 i32) -> ()` |
| 258 | `elCd.U8Qe` | func | `(i32 i32) -> ()` |
| 259 | `elCd.VVD9` | func | `(i32 i32) -> ()` |
| 260 | `elCd.AJ6L` | func | `(i32 i32) -> ()` |
| 261 | `elCd.ntwp` | func | `(i32 i32) -> ()` |
| 262 | `elCd.aI4W` | func | `(i32 i32) -> ()` |
| 263 | `elCd.jAIS` | func | `(i32 i32) -> ()` |
| 264 | `elCd.bbGq` | func | `(i32) -> (i32)` |
| 265 | `elCd.KUhN` | func | `(i32) -> (i32)` |
| 266 | `elCd.K6ja` | func | `(i32) -> (i32)` |
| 267 | `elCd.tqbT` | func | `(i32) -> (i32)` |
| 268 | `elCd.Gmvr` | func | `(i32) -> ()` |
| 269 | `elCd.px5Z` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `elCd.uulc` | func | `(i32) -> ()` |
| 271 | `elCd.Fe4n` | func | `(i32) -> (i32)` |
| 272 | `elCd.VosJ` | func | `(i32) -> (i32)` |
| 273 | `elCd.oNZ1` | func | `(i32 i32) -> ()` |
| 274 | `elCd.Coe6` | func | `(i32) -> ()` |
| 275 | `elCd.C7uy` | func | `(i32 i32) -> ()` |
| 276 | `elCd.OxWh` | func | `(i32) -> (i32)` |
| 277 | `elCd.JUz5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `elCd.jZAa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `elCd.YexP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `elCd.zhWy` | func | `(i32 i32) -> (i32)` |
| 281 | `elCd.yQkl` | func | `(i32 i32) -> (i32)` |
| 282 | `elCd.YCmd` | func | `(i32 i32) -> (i32)` |
| 283 | `elCd.C6je` | func | `(f64) -> (i32)` |
| 284 | `elCd.sX3r` | func | `(i32 i32) -> (i32)` |
| 285 | `elCd.pyAR` | func | `(i32 i32) -> (i32)` |

## Exports

177 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `qQEZ` | global | 2 | `` |
| `G3fn` | func | 1682 | `(i32 i32) -> ()` |
| `jhr5` | func | 2675 | `(i32 i32) -> (i32)` |
| `C4Q0` | func | 1605 | `(i32 f64) -> (f64)` |
| `UkZw` | func | 2664 | `(i32 i32) -> ()` |
| `uSdw` | func | 2715 | `(i32 i32) -> ()` |
| `oVce` | func | 3177 | `(i32 i32 i32 i32) -> (i32)` |
| `Z4RN` | func | 1638 | `(i32 i32 i32 i32) -> (i32)` |
| `SDzN` | func | 1729 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UjP0` | func | 2557 | `(i32) -> (f64)` |
| `HAEK` | func | 1456 | `(i32 f64 f64) -> (i32)` |
| `mGD3` | func | 1843 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `o8mg` | func | 3024 | `(i32) -> (i32)` |
| `v3Xi` | func | 3212 | `(i32 i32) -> (i32 i32)` |
| `BjAg` | func | 738 | `(i32 i32) -> (i32)` |
| `JuED` | func | 903 | `(i32 i32) -> (i32)` |
| `IxvP` | func | 3043 | `(i32) -> (f64)` |
| `kxKm` | func | 2676 | `(i32 i32) -> (i32)` |
| `rrXE` | func | 3234 | `() -> (i32 i32)` |
| `tCFx` | func | 1461 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `lIXF` | func | 2749 | `(i32) -> ()` |
| `QYZc` | func | 3213 | `(i32 i32) -> (i32 i32)` |
| `ZEoQ` | func | 3256 | `(i32 i32 i32 i32) -> ()` |
| `ksPj` | func | 2662 | `(i32) -> (i32)` |
| `IVSm` | func | 2639 | `() -> (i32)` |
| `B81h` | func | 3151 | `() -> ()` |
| `yyHi` | func | 1395 | `(i32 i32) -> (i32)` |
| `R2jE` | func | 1565 | `(i32 i32 i32 i32) -> (i32)` |
| `vvAg` | func | 1758 | `(i32) -> ()` |
| `VfCA` | func | 2158 | `(i32 f64 f64 f64) -> (i32)` |
| `HAnh` | func | 1516 | `() -> (i32)` |
| `XYcE` | func | 3208 | `(i32 i32) -> (i32 i32)` |
| `zvLU` | func | 3395 | `() -> (i32)` |
| `F7qP` | func | 3232 | `() -> (i32 i32)` |
| `Xj42` | func | 1163 | `(i32 i32) -> (i32)` |
| `V6aD` | func | 3408 | `() -> (i32)` |
| `JTVx` | func | 2649 | `(i32) -> (i32)` |
| `ApqT` | func | 2648 | `(i32) -> (i32)` |
| `GDU2` | func | 886 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `mEZt` | func | 3211 | `(i32 i32) -> (i32 i32)` |
| `T5UM` | func | 2647 | `(i32) -> (i32)` |
| `HbuO` | func | 2646 | `(i32) -> (i32)` |
| `hSsX` | func | 1328 | `(i32 i32 i32) -> (i32)` |
| `alRB` | func | 2072 | `(i32) -> (i32)` |
| `DA9w` | func | 647 | `(i32 i32) -> (i32)` |
| `YmZt` | func | 3338 | `(i32) -> ()` |
| `waQT` | func | 691 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `CbFi` | func | 1353 | `(i32) -> (i32)` |
| `zxym` | func | 2767 | `(i32 i32) -> ()` |
| `fjsw` | func | 2597 | `(i32) -> (i32)` |
| `DYHt` | func | 2054 | `(i32) -> (i32)` |
| `OBZV` | func | 1309 | `(i32 i32 i32) -> ()` |
| `XI6A` | func | 3202 | `(i32 i32 i32) -> (i32 i32)` |
| `LiGM` | func | 728 | `(i32) -> (i32)` |
| `Ypt0` | func | 2839 | `(i32 i32) -> ()` |
| `XyVo` | func | 3393 | `() -> (i32)` |
| `UyWh` | func | 2650 | `(i32) -> (i32)` |
| `mF0R` | func | 3203 | `(i32 i32 i32) -> (i32 i32)` |
| `Lju1` | func | 1922 | `() -> (i32)` |
| `GVIj` | func | 2262 | `(i32) -> (i32)` |
| `WROr` | func | 1542 | `(i32 i32 i32 i32) -> ()` |
| `OLyS` | func | 2628 | `(i32 i32) -> ()` |
| `TGbw` | func | 2550 | `(i32 i32 i32 i32) -> (i32)` |
| `W21b` | func | 3407 | `() -> (i32)` |
| `sy2M` | func | 3291 | `() -> (i32)` |
| `acIr` | func | 3221 | `(i32) -> (i32 i32)` |
| `h1bs` | func | 2331 | `(i32 i32) -> (i32)` |
| `qGkW` | func | 2979 | `(i32) -> (i32)` |
| `MiDG` | func | 3219 | `(i32) -> (i32 i32)` |
| `ViGH` | func | 1480 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `NwBM` | func | 2300 | `(i32 i32) -> (i32)` |
| `mIk8` | func | 3171 | `(i32 i32) -> (i32)` |
| `L05Q` | func | 3222 | `(i32) -> (i32 i32)` |
| `EQwT` | func | 1601 | `(i32 i32) -> (i32)` |
| `qNab` | func | 3377 | `() -> (f64)` |
| `gRKw` | func | 928 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dfSy` | func | 2355 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UUQo` | func | 2729 | `(i32) -> ()` |
| `IZ5K` | func | 2114 | `(i32 i32) -> ()` |
| `Bt4a` | func | 1670 | `(i32 i32) -> (i32)` |
| `d8Ww` | func | 1520 | `(i32) -> (i32)` |
| `f7Mv` | func | 2663 | `(i32) -> (i32)` |
| `k79a` | func | 2851 | `(i32 i32) -> ()` |
| `JJLE` | func | 1572 | `(i32 i32) -> (i32)` |
| `wPKY` | func | 789 | `(i32 i32 i32) -> (i32)` |
| `asHN` | func | 2768 | `() -> (i32)` |
| `I6i2` | func | 2685 | `(i32) -> (i32)` |
| `asjO` | func | 2989 | `(i32) -> (i32)` |
| `N0wZ` | func | 2965 | `(i32) -> (i32)` |
| `QTQO` | func | 3320 | `(i32 i32 i32) -> ()` |
| `JOxs` | func | 1978 | `(i32 i32) -> ()` |
| `qFWu` | func | 2645 | `(i32) -> (i32)` |
| `kRgY` | func | 3209 | `(i32 i32) -> (i32 i32)` |
| `iOvw` | func | 3183 | `(i32 i32) -> ()` |
| `KiLk` | func | 1971 | `(i32 i32 f64 f64 f64) -> ()` |
| `SoX2` | func | 2450 | `(i32 i32) -> ()` |
| `o7nH` | func | 2481 | `(i32 i32 i32 i32) -> ()` |
| `wgnK` | func | 1991 | `(i32 i32) -> (i32)` |
| `RCmK` | func | 2629 | `(i32) -> (i32)` |
| `Bl2X` | func | 1998 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `EAgr` | func | 943 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `PuNw` | func | 1164 | `(i32 i32) -> ()` |
| `Z6uE` | func | 2181 | `(i32 i32) -> (i32)` |
| `D52H` | func | 2505 | `(i32 i32) -> (i32)` |
| `BoJd` | func | 703 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SD0i` | func | 2686 | `(i32) -> (i32)` |
| `tYxj` | func | 727 | `(f64) -> (f64)` |
| `d0gp` | func | 3336 | `(i32) -> ()` |
| `GL3K` | global | 1 | `` |
| `cA0O` | func | 2535 | `(i32 i32) -> (i32)` |
| `RqbN` | func | 2653 | `(i32) -> (i32)` |
| `qRS2` | func | 1911 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `JWz3` | func | 3221 | `(i32) -> (i32 i32)` |
| `ZjVB` | func | 2499 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `FM1X` | func | 2687 | `(i32 i32) -> ()` |
| `R08r` | func | 2660 | `(i32) -> ()` |
| `vqUm` | func | 766 | `(i32 i32 i32 i32) -> (i32)` |
| `M3pP` | func | 1588 | `(i32 i32) -> (i32)` |
| `fPoE` | func | 2142 | `(i32 f64) -> (i32)` |
| `M8hp` | func | 1369 | `(i32 i32) -> (i32)` |
| `buzX` | func | 3210 | `(i32 i32) -> (i32 i32)` |
| `MWsK` | func | 1728 | `(i32 i32 i32 i32) -> (i32)` |
| `ckCL` | func | 2684 | `(i32) -> (i32)` |
| `bUQj` | func | 2652 | `(i32) -> (i32)` |
| `b0AT` | func | 3000 | `(i32) -> ()` |
| `mkkb` | func | 2661 | `(i32 i32 i32) -> (i32)` |
| `wFZt` | func | 3233 | `() -> (i32 i32)` |
| `EPtc` | func | 3382 | `(i32) -> (i32)` |
| `eoqP` | func | 2506 | `(i32 i32) -> (i32)` |
| `xNxg` | func | 1512 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `JxRO` | func | 2579 | `(i32) -> (i32)` |
| `ixWJ` | func | 1686 | `(i32 f64 f64 f64) -> (i32)` |
| `IuAZ` | func | 2288 | `(i32 f64) -> (i32)` |
| `scX1` | func | 3327 | `(i32) -> ()` |
| `JhsG` | func | 2665 | `(i32) -> (i32)` |
| `EZJO` | func | 1559 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WnMk` | func | 1602 | `(i32 i32) -> (i32)` |
| `TmWn` | func | 2180 | `(i32 i32) -> ()` |
| `mEV7` | func | 2004 | `(i32) -> ()` |
| `ADet` | func | 3264 | `(i32 i32 i32) -> ()` |
| `LrL3` | func | 1615 | `(i32 i32 i32) -> (i32)` |
| `RXjm` | func | 2651 | `(i32) -> (i32)` |
| `Y987` | func | 1345 | `(i32) -> (i32)` |
| `eosf` | func | 3383 | `(i32) -> ()` |
| `rwZs` | func | 1275 | `(i32 i32 i32 i32) -> (i32)` |
| `zPpY` | func | 590 | `(i32 i32 i32) -> (i32)` |
| `nG4X` | func | 2674 | `(i32) -> (i32)` |
| `RTtJ` | func | 2659 | `(i32 i32) -> ()` |
| `wlkk` | func | 2418 | `(i32 i32) -> ()` |
| `BhFJ` | func | 1411 | `(i32 i32 i32) -> (i32)` |
| `bb0p` | func | 1946 | `(i32 i32 i32 i32) -> (i32)` |
| `NA3y` | func | 3328 | `() -> ()` |
| `MksK` | func | 1657 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZzDp` | func | 3265 | `(i32 i32) -> ()` |
| `Sz2j` | func | 2853 | `(i32 i32 i32) -> (i32)` |
| `paaw` | func | 968 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Rrb1` | func | 3214 | `(i32 i32) -> (i32 i32)` |
| `lNJG` | func | 2644 | `(i32) -> (f64)` |
| `hFfb` | func | 1798 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `oJvy` | func | 3218 | `(i32) -> (i32 i32)` |
| `KjNb` | func | 1364 | `(i32) -> ()` |
| `MtND` | func | 1477 | `(i32 i32) -> (i32)` |
| `GQRu` | func | 1455 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `n3Xw` | func | 1837 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NoFm` | func | 438 | `(i32 f64 i32) -> (i32)` |
| `uwIy` | func | 1928 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `SNC0` | func | 2504 | `(i32 i32) -> (i32)` |
| `jcDz` | func | 2503 | `(i32 i32) -> (i32)` |
| `geyE` | func | 1274 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `p6av` | func | 1857 | `(i32 i32) -> (i32)` |
| `DkoR` | func | 2959 | `(i32) -> (i32)` |
| `BlNz` | func | 929 | `(i32 i32) -> (i32)` |
| `gbl9` | func | 2380 | `(i32 f64) -> (i32)` |
| `emb9` | func | 3220 | `(i32) -> (i32 i32)` |
| `JTAb` | func | 2073 | `(i32 i32 i32 i32) -> ()` |
| `Qdfe` | func | 2446 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 783 · max 783
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2103896, `i32` = i32.const 2104532

## Functions

- 3,132 bodies · 4,371,212 code bytes · avg 1.4 KB
- instruction scan: 3,132 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 169 |
| <= 64 bytes | 108 |
| <= 128 bytes | 266 |
| <= 256 bytes | 399 |
| <= 512 bytes | 750 |
| <= 1024 bytes | 633 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 195 |
| <= 8192 bytes | 100 |
| <= 16384 bytes | 35 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 198,909 | 90,036 | local.get×26514, i32.const×9929, i32.load×5676, local.set×4930, local.tee×4653 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,355 | 53,381 | local.get×14998, i32.const×6317, i32.add×3138, local.set×3030, i32.load×2955 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 136 | 65,515 | 29,658 | local.get×8644, i32.const×3726, local.set×1631, i32.add×1443, i32.load×1375 |
| 3 | `(i32 i32) -> ()` | 104 | 35,194 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,705 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 20,807 | 9,828 | local.get×2451, i32.load×1269, local.tee×1030, i32.const×962, end×697 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,652 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 65 | 20,635 | 9,804 | local.get×2810, i32.const×1204, local.set×567, i32.add×529, i32.load×468 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,491 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 13 | `(i32 i32 i32) -> ()` | 65 | 19,615 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 16 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 20 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 22 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 71 | 32,798 | 15,041 | local.get×4101, i32.const×1855, local.set×809, i32.load×804, i32.add×757 |
| 28 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 209 | `(i32 i32) -> ()` | 10 | 38,822 | 18,759 | local.get×6655, i32.load×1840, i32.const×1378, end×1192, i32.add×1062 |
| 231 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 769 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1705 | `(i32 i32) -> (i32)` | 179 | 56,157 | 20,260 | local.get×6741, i32.const×2637, i64.store×1993, i64.const×1112, i64.load×1096 |
| 2152 | `(i32 i32) -> ()` | 111 | 40,448 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2797 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3078 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3100 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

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
| `local.get` | 583,886 |
| `i32.const` | 244,891 |
| `local.tee` | 106,340 |
| `local.set` | 103,193 |
| `i32.load` | 100,778 |
| `i32.add` | 93,993 |
| `end` | 86,345 |
| `br_if` | 70,615 |
| `i32.store` | 49,806 |
| `block` | 40,542 |
| `i64.store` | 35,027 |
| `i64.const` | 34,835 |
| `if` | 33,072 |
| `call` | 31,983 |
| `i32.sub` | 26,052 |
| `i64.load` | 25,864 |
| `br` | 25,461 |
| `i32.eqz` | 21,520 |
| `i32.and` | 18,238 |
| `select` | 18,219 |
| `i32.shl` | 17,693 |
| `i32.ne` | 17,439 |
| `i32.load8_u` | 17,407 |
| `i32.eq` | 15,543 |
| `i32.store8` | 13,728 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,132/3,132 (degraded: 0)
