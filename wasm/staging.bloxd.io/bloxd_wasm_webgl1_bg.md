# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `03psyh.04fd175c` · analyzed 2026-12-05T02:36:52+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.0b82340ee31831a2ebd6.wasm
> 5,090,481 bytes (4.9 MB) · sha256 `250fb336e4656071…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `0f8596fdaf0d1d65.11023` → `5100a0db0627bfe7.11023` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,008 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,212,789 (4.0 MB) |
| Total local variables | 32,385 |
| Instructions (scanable bodies) | 1,974,478 |
| Data segments / bytes | 3,896 / 829,617 |
| Element segments / entries | 1 / 750 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `5100a0db0627bfe7.11023` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,578 | 185 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,067 | 3008 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,507 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,218,321 | 3008 |
| 11 | data | 861,101 | 3896 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `GGMQ.RBaO` | memory | `[128..14648]` |
| 0 | `GGMQ.yArJ` | func | `(i32) -> (f64)` |
| 1 | `GGMQ.NEVN` | func | `() -> (i32)` |
| 2 | `GGMQ.yK9Q` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `GGMQ.IHv0` | func | `(i32) -> ()` |
| 4 | `GGMQ.VTmO` | func | `(i32 i32) -> (i32)` |
| 5 | `GGMQ.VHVo` | func | `(i32) -> (i32)` |
| 6 | `GGMQ.UQ1w` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `GGMQ.cXEU` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `GGMQ.vzDR` | func | `(i32) -> (i32)` |
| 9 | `GGMQ.W0ja` | func | `(i32 i32) -> ()` |
| 10 | `GGMQ.PmDr` | func | `(i32 i32) -> ()` |
| 11 | `GGMQ.nBcl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `GGMQ.HWf7` | func | `(i32 i32) -> (i32)` |
| 13 | `GGMQ.k9CZ` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `GGMQ.eGzQ` | func | `(i32) -> (i32)` |
| 15 | `GGMQ.v9kP` | func | `(i32 i32) -> (i32)` |
| 16 | `GGMQ.CPi9` | func | `(i32 i32) -> (i32)` |
| 17 | `GGMQ.f8eL` | func | `(i32 i32) -> ()` |
| 18 | `GGMQ.xED3` | func | `(i32) -> (i32)` |
| 19 | `GGMQ.vEyX` | func | `(i32) -> (i32)` |
| 20 | `GGMQ.nfE4` | func | `(i32) -> (i32)` |
| 21 | `GGMQ.uG2H` | func | `(i32) -> ()` |
| 22 | `GGMQ.tLKn` | func | `(i32 i32) -> ()` |
| 23 | `GGMQ.zRws` | func | `(i32 i32) -> ()` |
| 24 | `GGMQ.wLA1` | func | `(i32 i32) -> (i32)` |
| 25 | `GGMQ.ayuQ` | func | `(i32 i32) -> ()` |
| 26 | `GGMQ.Ci4I` | func | `(i32 i32) -> (i32)` |
| 27 | `GGMQ.PTOR` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `GGMQ.Iuf1` | func | `(i32) -> (i32)` |
| 29 | `GGMQ.K6Am` | func | `() -> (f64)` |
| 30 | `GGMQ.ktcV` | func | `(i32 i32) -> ()` |
| 31 | `GGMQ.vQyy` | func | `(i32) -> (i32)` |
| 32 | `GGMQ.JXan` | func | `(i32) -> (i32)` |
| 33 | `GGMQ.bKWy` | func | `(i32) -> ()` |
| 34 | `GGMQ.r58r` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `GGMQ.KO4N` | func | `(i32) -> (i32)` |
| 36 | `GGMQ.EPSA` | func | `(i32) -> (i32)` |
| 37 | `GGMQ.pbKT` | func | `(i32) -> (i32)` |
| 38 | `GGMQ.Ek7M` | func | `(i32 i32) -> (i32)` |
| 39 | `GGMQ.arsI` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `GGMQ.OttG` | func | `(i32) -> (i32)` |
| 41 | `GGMQ.viHX` | func | `(i32 i32) -> ()` |
| 42 | `GGMQ.ceGM` | func | `(i32 i32) -> (i32)` |
| 43 | `GGMQ.lbyJ` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `GGMQ.hGKJ` | func | `(i32) -> (i32)` |
| 45 | `GGMQ.ufjc` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `GGMQ.r1ii` | func | `(i32) -> (i32)` |
| 47 | `GGMQ.kcsQ` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `GGMQ.jvoh` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `GGMQ.kL2O` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 50 | `GGMQ.xgRV` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 51 | `GGMQ.QEdH` | func | `(i32 i32 i32) -> ()` |
| 52 | `GGMQ.HkZa` | func | `(i32 i32 i32) -> ()` |
| 53 | `GGMQ.N9FD` | func | `(i32 i32 i32) -> ()` |
| 54 | `GGMQ.wj2d` | func | `(i32 i32) -> ()` |
| 55 | `GGMQ.pABg` | func | `(i32 i32) -> ()` |
| 56 | `GGMQ.vqFC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `GGMQ.LQxM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `GGMQ.dk0b` | func | `(i32 f32 f32) -> ()` |
| 59 | `GGMQ.h2Y4` | func | `(i32 f32 f32) -> ()` |
| 60 | `GGMQ.UISg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `GGMQ.S65q` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `GGMQ.BSKI` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `GGMQ.ULzE` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `GGMQ.hmxE` | func | `(i32 i32 i32) -> ()` |
| 65 | `GGMQ.Lhts` | func | `(i32 i32 i32) -> ()` |
| 66 | `GGMQ.tlMF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `GGMQ.hfE5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `GGMQ.xIi1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `GGMQ.BMLi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `GGMQ.M1x4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `GGMQ.vh3d` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `GGMQ.D9KD` | func | `(i32) -> (i32)` |
| 73 | `GGMQ.b7Yz` | func | `(i32) -> ()` |
| 74 | `GGMQ.sjdY` | func | `(i32) -> (i32)` |
| 75 | `GGMQ.tjm7` | func | `(i32 i32) -> (i32)` |
| 76 | `GGMQ.aHnn` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `GGMQ.XCZB` | func | `(i32 i32 i32) -> ()` |
| 78 | `GGMQ.eHg8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `GGMQ.YckX` | func | `() -> (f64)` |
| 80 | `GGMQ.kTKw` | func | `() -> (f64)` |
| 81 | `GGMQ.nI9d` | func | `(i32 i32) -> ()` |
| 82 | `GGMQ.PTm8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `GGMQ.sMjT` | func | `(i32 i32 i32) -> ()` |
| 84 | `GGMQ.y9bI` | func | `(i32 i32 i32) -> ()` |
| 85 | `GGMQ.P1rd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `GGMQ.QW7M` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `GGMQ.AUiJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `GGMQ.EPgT` | func | `(i32 i32) -> ()` |
| 89 | `GGMQ.NTeO` | func | `(i32 i32) -> ()` |
| 90 | `GGMQ.xjFB` | func | `(i32) -> (i32)` |
| 91 | `GGMQ.HYCV` | func | `(i32 i32) -> ()` |
| 92 | `GGMQ.aLuu` | func | `(i32 i32) -> ()` |
| 93 | `GGMQ.uixO` | func | `(i32 i32 i32) -> ()` |
| 94 | `GGMQ.Ene1` | func | `(i32 i32 i32) -> ()` |
| 95 | `GGMQ.P2EM` | func | `(i32) -> (i32)` |
| 96 | `GGMQ.HYCk` | func | `(i32) -> (i32)` |
| 97 | `GGMQ.ze0b` | func | `(i32 i32) -> (i32)` |
| 98 | `GGMQ.KsLD` | func | `(i32 i32) -> (i32)` |
| 99 | `GGMQ.dW8K` | func | `(i32 i32) -> ()` |
| 100 | `GGMQ.Reoh` | func | `(i32 i32) -> ()` |
| 101 | `GGMQ.bkol` | func | `(i32 i32 i32) -> ()` |
| 102 | `GGMQ.teGc` | func | `(i32 i32 i32) -> ()` |
| 103 | `GGMQ.kDiq` | func | `(i32 i32 i32 i32) -> ()` |
| 104 | `GGMQ.VicF` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `GGMQ.Yc1C` | func | `(i32 i32 f32) -> ()` |
| 106 | `GGMQ.XwM3` | func | `(i32 i32 f32) -> ()` |
| 107 | `GGMQ.enPO` | func | `(i32 i32 i32) -> ()` |
| 108 | `GGMQ.Kale` | func | `(i32 i32 i32) -> ()` |
| 109 | `GGMQ.WLrm` | func | `(i32 i32 i32) -> ()` |
| 110 | `GGMQ.yufG` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `GGMQ.gSbU` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `GGMQ.zbCB` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 113 | `GGMQ.em1n` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `GGMQ.CoNz` | func | `(i32 i32) -> ()` |
| 115 | `GGMQ.W41R` | func | `(i32 i32) -> ()` |
| 116 | `GGMQ.Clql` | func | `(i32 i32) -> ()` |
| 117 | `GGMQ.LGvM` | func | `(i32 i32) -> ()` |
| 118 | `GGMQ.V63r` | func | `(i32) -> (i32)` |
| 119 | `GGMQ.unE9` | func | `(i32) -> (i32)` |
| 120 | `GGMQ.V4kW` | func | `(i32) -> (i32)` |
| 121 | `GGMQ.gnlO` | func | `(i32) -> (i32)` |
| 122 | `GGMQ.s3TL` | func | `(i32 i32) -> ()` |
| 123 | `GGMQ.cvV2` | func | `(i32 i32) -> ()` |
| 124 | `GGMQ.B4KQ` | func | `(i32 i32) -> ()` |
| 125 | `GGMQ.ccgZ` | func | `(i32 i32) -> ()` |
| 126 | `GGMQ.NVx4` | func | `(i32 i32) -> ()` |
| 127 | `GGMQ.hH2e` | func | `(i32 i32) -> ()` |
| 128 | `GGMQ.y76h` | func | `(i32 i32) -> (i32)` |
| 129 | `GGMQ.wxcc` | func | `(i32 i32) -> (i32)` |
| 130 | `GGMQ.AP5L` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `GGMQ.VVtV` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `GGMQ.afZR` | func | `(i32 i32) -> ()` |
| 133 | `GGMQ.vK3r` | func | `(i32 i32) -> ()` |
| 134 | `GGMQ.gU9n` | func | `(i32) -> (i32)` |
| 135 | `GGMQ.Hxj0` | func | `(i32) -> (i32)` |
| 136 | `GGMQ.Hhba` | func | `(i32) -> (i32)` |
| 137 | `GGMQ.sbaW` | func | `(i32 i32) -> ()` |
| 138 | `GGMQ.Znhk` | func | `(i32 i32) -> ()` |
| 139 | `GGMQ.bG2E` | func | `(i32 i32 i32) -> ()` |
| 140 | `GGMQ.g2jY` | func | `(i32 i32 i32) -> ()` |
| 141 | `GGMQ.oHBG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `GGMQ.JCDt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `GGMQ.N70v` | func | `(i32 i32 i32) -> ()` |
| 144 | `GGMQ.VB1n` | func | `(i32 i32 i32) -> ()` |
| 145 | `GGMQ.eeLh` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `GGMQ.zD8V` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `GGMQ.goDf` | func | `(i32 i32 i32) -> ()` |
| 148 | `GGMQ.nVSP` | func | `(i32 i32 i32) -> ()` |
| 149 | `GGMQ.sy99` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `GGMQ.t9BF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `GGMQ.BEGq` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `GGMQ.K30b` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `GGMQ.tUvJ` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `GGMQ.kis7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `GGMQ.wITF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `GGMQ.ihV9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `GGMQ.E5As` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `GGMQ.tztg` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `GGMQ.fVWW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `GGMQ.YmVD` | func | `(i32) -> (i32)` |
| 161 | `GGMQ.H7xa` | func | `(i32) -> (i32)` |
| 162 | `GGMQ.SiuP` | func | `(i32) -> (i32)` |
| 163 | `GGMQ.fBef` | func | `(i32) -> (i32)` |
| 164 | `GGMQ.MnDd` | func | `() -> (i32)` |
| 165 | `GGMQ.bcSb` | func | `() -> (i32)` |
| 166 | `GGMQ.qLrr` | func | `() -> (i32)` |
| 167 | `GGMQ.eyTd` | func | `() -> (i32)` |
| 168 | `GGMQ.Kq4Z` | func | `(i32 i32) -> (i32)` |
| 169 | `GGMQ.uH5x` | func | `(i32) -> ()` |
| 170 | `GGMQ.IJ40` | func | `(i32) -> (i32)` |
| 171 | `GGMQ.eC6Z` | func | `(i32) -> (i32)` |
| 172 | `GGMQ.gA2w` | func | `(i32 i32) -> ()` |
| 173 | `GGMQ.Dzy0` | func | `(i32) -> (i32)` |
| 174 | `GGMQ.V7kI` | func | `(i32 i32) -> ()` |
| 175 | `GGMQ.uiNn` | func | `(i32) -> (i32)` |
| 176 | `GGMQ.lKoz` | func | `(i32) -> (i32)` |
| 177 | `GGMQ.sxq3` | func | `(i32) -> ()` |
| 178 | `GGMQ.pqjp` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `GGMQ.GL7S` | func | `(i32) -> (i32)` |
| 180 | `GGMQ.ALBX` | func | `(i32) -> (i32)` |
| 181 | `GGMQ.Sx7U` | func | `(i32 i32) -> (i32)` |
| 182 | `GGMQ.vmj4` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `GGMQ.Dgq1` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `GGMQ.sr4D` | func | `(i32) -> (i32)` |
| 185 | `GGMQ.SL5s` | func | `(i32) -> (i32)` |
| 186 | `GGMQ.vHMi` | func | `(i32) -> (i32)` |
| 187 | `GGMQ.RDG9` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `GGMQ.ld3d` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `GGMQ.Nm0R` | func | `(i32 i32) -> ()` |
| 190 | `GGMQ.ezLs` | func | `(i32 i32 i32) -> ()` |
| 191 | `GGMQ.IzeR` | func | `(i32 i32) -> ()` |
| 192 | `GGMQ.Jecx` | func | `(i32 i32 i32) -> ()` |
| 193 | `GGMQ.qWzT` | func | `(i32 i32) -> ()` |
| 194 | `GGMQ.gcT2` | func | `(i32 i32) -> ()` |
| 195 | `GGMQ.ELHx` | func | `(i32) -> (i32)` |
| 196 | `GGMQ.rOtH` | func | `(i32 i32) -> (i32)` |
| 197 | `GGMQ.L7jC` | func | `(i32) -> ()` |
| 198 | `GGMQ.umqt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `GGMQ.zzof` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `GGMQ.xbOu` | func | `(i32 i32) -> ()` |
| 201 | `GGMQ.h4JO` | func | `(i32 i32) -> ()` |
| 202 | `GGMQ.LpN7` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `GGMQ.NLOm` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `GGMQ.BsDZ` | func | `(i32 f32) -> ()` |
| 205 | `GGMQ.s9wR` | func | `(i32 f32) -> ()` |
| 206 | `GGMQ.ophf` | func | `(i32 i32) -> ()` |
| 207 | `GGMQ.jT2Z` | func | `(i32 i32) -> ()` |
| 208 | `GGMQ.fljW` | func | `(i32) -> (i32)` |
| 209 | `GGMQ.o0K4` | func | `(i32) -> (i32)` |
| 210 | `GGMQ.or1C` | func | `(i32) -> (i32)` |
| 211 | `GGMQ.A03U` | func | `(i32) -> (i32)` |
| 212 | `GGMQ.rxks` | func | `(i32 i32 i32) -> ()` |
| 213 | `GGMQ.CsAi` | func | `(i32 i32 i32) -> ()` |
| 214 | `GGMQ.zW3m` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `GGMQ.qVGn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `GGMQ.Fv3h` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `GGMQ.GEN2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `GGMQ.q4IH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `GGMQ.Ajqu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `GGMQ.crSx` | func | `(i32 i32) -> ()` |
| 221 | `GGMQ.n4mb` | func | `(i32 i32) -> ()` |
| 222 | `GGMQ.xStX` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `GGMQ.bi1E` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `GGMQ.GBP9` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `GGMQ.tj29` | func | `(i32 i32) -> ()` |
| 226 | `GGMQ.Y1nJ` | func | `(i32 i32) -> ()` |
| 227 | `GGMQ.Q5CJ` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `GGMQ.JTjR` | func | `(i32) -> (i32)` |
| 229 | `GGMQ.W4ZL` | func | `(i32) -> (i32)` |
| 230 | `GGMQ.rzYN` | func | `(i32 i32) -> ()` |
| 231 | `GGMQ.cUUo` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `GGMQ.d1MJ` | func | `(i32 i32) -> ()` |
| 233 | `GGMQ.rr8t` | func | `(i32 i32) -> ()` |
| 234 | `GGMQ.Yjhv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `GGMQ.gvZh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `GGMQ.zELa` | func | `(i32 i32 i32) -> ()` |
| 237 | `GGMQ.Fa23` | func | `(i32 i32 i32) -> ()` |
| 238 | `GGMQ.Qi23` | func | `(i32 i32) -> ()` |
| 239 | `GGMQ.XoDQ` | func | `(i32 i32) -> ()` |
| 240 | `GGMQ.UD33` | func | `(i32 i32) -> ()` |
| 241 | `GGMQ.elzV` | func | `(i32 i32) -> ()` |
| 242 | `GGMQ.uTBo` | func | `(i32 i32) -> ()` |
| 243 | `GGMQ.Sqi4` | func | `(i32 i32) -> ()` |
| 244 | `GGMQ.iZwU` | func | `(i32 f32 f32) -> ()` |
| 245 | `GGMQ.aisS` | func | `(i32 f32 f32) -> ()` |
| 246 | `GGMQ.ZGtd` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `GGMQ.aCf0` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `GGMQ.kMjO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `GGMQ.YaZF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `GGMQ.PeyA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `GGMQ.XzjO` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `GGMQ.ihi7` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `GGMQ.hEWW` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `GGMQ.JZdX` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `GGMQ.BKL5` | func | `(i32) -> ()` |
| 256 | `GGMQ.i6aJ` | func | `(i32 i32) -> ()` |
| 257 | `GGMQ.q7OY` | func | `(i32 i32) -> ()` |
| 258 | `GGMQ.vtkf` | func | `(i32 i32) -> ()` |
| 259 | `GGMQ.ZlQj` | func | `(i32 i32) -> ()` |
| 260 | `GGMQ.NaVJ` | func | `(i32 i32) -> ()` |
| 261 | `GGMQ.hcgH` | func | `(i32 i32) -> ()` |
| 262 | `GGMQ.eULO` | func | `(i32 i32) -> ()` |
| 263 | `GGMQ.QeMt` | func | `(i32 i32) -> ()` |
| 264 | `GGMQ.xKYY` | func | `(i32) -> (i32)` |
| 265 | `GGMQ.ichi` | func | `(i32) -> (i32)` |
| 266 | `GGMQ.lwtC` | func | `(i32) -> (i32)` |
| 267 | `GGMQ.TlSy` | func | `(i32) -> (i32)` |
| 268 | `GGMQ.gGMj` | func | `(i32) -> ()` |
| 269 | `GGMQ.ws5K` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `GGMQ.rWZr` | func | `(i32) -> ()` |
| 271 | `GGMQ.W3m2` | func | `(i32) -> (i32)` |
| 272 | `GGMQ.UIdW` | func | `(i32) -> (i32)` |
| 273 | `GGMQ.VUNs` | func | `(i32 i32) -> ()` |
| 274 | `GGMQ.GISW` | func | `(i32) -> ()` |
| 275 | `GGMQ.ZcLF` | func | `(i32 i32) -> ()` |
| 276 | `GGMQ.IAZI` | func | `(i32) -> (i32)` |
| 277 | `GGMQ.uIk3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `GGMQ.JMNQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `GGMQ.piN7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `GGMQ.Cidb` | func | `(i32 i32) -> (i32)` |
| 281 | `GGMQ.WWMp` | func | `(i32 i32) -> (i32)` |
| 282 | `GGMQ.cXsx` | func | `(i32 i32) -> (i32)` |
| 283 | `GGMQ.T2OU` | func | `(f64) -> (i32)` |
| 284 | `GGMQ.RfQJ` | func | `(i32 i32) -> (i32)` |
| 285 | `GGMQ.hQn9` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Fa4z` | func | 725 | `(i32 i32) -> (i32)` |
| `Ercy` | func | 3260 | `(i32) -> (i32)` |
| `DAe0` | func | 2546 | `(i32) -> (f64)` |
| `S2Ve` | func | 2391 | `(i32 i32 i32 i32) -> ()` |
| `knEW` | func | 2552 | `(i32) -> (i32)` |
| `kx7P` | func | 3256 | `() -> (f64)` |
| `z9SF` | func | 1355 | `(i32) -> ()` |
| `IKZ7` | func | 3039 | `() -> ()` |
| `R4CQ` | func | 1527 | `(i32 i32) -> (i32)` |
| `gdjT` | func | 1628 | `(i32 i32) -> ()` |
| `IMoh` | func | 1277 | `(i32 i32) -> (i32)` |
| `DhFd` | func | 2207 | `(i32 f64) -> (i32)` |
| `PHT9` | func | 2555 | `(i32) -> (i32)` |
| `ZUKI` | func | 1246 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `j2Mh` | func | 935 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xrm7` | func | 3107 | `(i32) -> (i32 i32)` |
| `L52i` | func | 2532 | `(i32 i32) -> ()` |
| `UIAV` | func | 2563 | `(i32) -> ()` |
| `ZJ1o` | func | 2861 | `(i32) -> (i32)` |
| `wg1v` | func | 2458 | `(i32 i32 i32 i32) -> (i32)` |
| `qoII` | func | 1739 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `dkHS` | func | 1938 | `(i32) -> ()` |
| `NcYm` | func | 1419 | `(i32 f64 f64) -> (i32)` |
| `ojex` | func | 2568 | `(i32) -> (i32)` |
| `l28P` | func | 605 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Gtpj` | func | 1931 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `vpaf` | func | 1914 | `(i32 i32) -> ()` |
| `i8Ho` | func | 3071 | `(i32 i32) -> ()` |
| `dvgu` | func | 2084 | `(i32 f64 f64 f64) -> (i32)` |
| `gfa2` | func | 2409 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `bcBh` | func | 3106 | `(i32) -> (i32 i32)` |
| `NWBX` | func | 2895 | `(i32) -> ()` |
| `IwTa` | func | 1133 | `(i32 i32) -> ()` |
| `wJNb` | func | 2002 | `(i32 i32 i32 i32) -> ()` |
| `rJJt` | func | 1632 | `(i32 f64 f64 f64) -> (i32)` |
| `tOFb` | func | 1906 | `(i32 i32 f64 f64 f64) -> ()` |
| `pFIy` | func | 1586 | `(i32 i32 i32 i32) -> (i32)` |
| `rwFM` | func | 3096 | `(i32 i32) -> (i32 i32)` |
| `W2cD` | func | 3217 | `(i32) -> ()` |
| `Pj3N` | func | 2067 | `(i32 f64) -> (i32)` |
| `xR7u` | func | 1471 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `qVXU` | func | 2854 | `(i32) -> (i32)` |
| `mJJU` | func | 3104 | `(i32) -> (i32 i32)` |
| `hrMS` | func | 752 | `(i32 i32 i32 i32) -> (i32)` |
| `ycdF` | func | 2565 | `(i32) -> (i32)` |
| `CqLq` | func | 2250 | `(i32 i32) -> (i32)` |
| `EPNO` | func | 2547 | `(i32) -> (i32)` |
| `QQlm` | global | 1 | `` |
| `rKnI` | func | 1479 | `(i32) -> (i32)` |
| `e83x` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `uXA4` | func | 3283 | `() -> (i32)` |
| `TzF9` | func | 2128 | `(i32 i32) -> (i32)` |
| `ZiQJ` | func | 3089 | `(i32 i32 i32) -> (i32 i32)` |
| `wPcF` | global | 2 | `` |
| `E1b8` | func | 2415 | `(i32 i32) -> (i32)` |
| `G1yB` | func | 2631 | `() -> (i32)` |
| `cJjN` | func | 776 | `(i32 i32 i32) -> (i32)` |
| `smrX` | func | 1132 | `(i32 i32) -> (i32)` |
| `lZcV` | func | 3099 | `(i32 i32) -> (i32 i32)` |
| `yIe0` | func | 1669 | `(i32 i32 i32 i32) -> (i32)` |
| `V0jy` | func | 638 | `(i32 i32) -> (i32)` |
| `Tgn5` | func | 2586 | `(i32) -> (i32)` |
| `iUYs` | func | 3097 | `(i32 i32) -> (i32 i32)` |
| `ZCZJ` | func | 1247 | `(i32 i32 i32 i32) -> (i32)` |
| `kRcJ` | func | 2577 | `(i32) -> (i32)` |
| `RhjR` | func | 2181 | `(i32) -> (i32)` |
| `H9i8` | func | 1849 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `lSvp` | func | 1796 | `(i32 i32) -> (i32)` |
| `nCcF` | func | 1555 | `(i32 f64) -> (f64)` |
| `jQti` | func | 3059 | `(i32 i32) -> (i32)` |
| `UP0Z` | func | 1521 | `(i32 i32 i32 i32) -> (i32)` |
| `EiOE` | func | 2917 | `(i32) -> (i32)` |
| `ohOg` | func | 2001 | `(i32) -> (i32)` |
| `wryc` | func | 713 | `(f64) -> (f64)` |
| `YC4L` | func | 2874 | `(i32) -> (i32)` |
| `S0Gc` | func | 2414 | `(i32 i32) -> (i32)` |
| `JEmV` | func | 2747 | `(i32 i32) -> ()` |
| `sA9y` | func | 693 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `STf6` | func | 3108 | `(i32) -> (i32 i32)` |
| `YnvK` | func | 1297 | `(i32 i32 i32) -> ()` |
| `MoaT` | func | 3176 | `() -> (i32)` |
| `Y88e` | func | 1864 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `dTGq` | func | 1552 | `(i32 i32) -> (i32)` |
| `eO4a` | func | 2040 | `(i32 i32) -> ()` |
| `O29l` | func | 3261 | `(i32) -> ()` |
| `OgSN` | func | 2587 | `(i32) -> (i32)` |
| `i68w` | func | 3120 | `() -> (i32 i32)` |
| `qcsQ` | func | 2553 | `(i32) -> (i32)` |
| `qnU2` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `FtA7` | func | 1984 | `(i32) -> (i32)` |
| `poRE` | func | 2275 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nqyP` | func | 3098 | `(i32 i32) -> (i32 i32)` |
| `ZRHi` | func | 2332 | `(i32 i32) -> ()` |
| `o6Ig` | func | 2363 | `(i32 i32) -> ()` |
| `ArQ7` | func | 2549 | `(i32) -> (i32)` |
| `HRRe` | func | 716 | `(i32) -> (i32)` |
| `MMBC` | func | 681 | `(i32 i32) -> (i32)` |
| `OtfU` | func | 2667 | `(i32 i32) -> ()` |
| `B0ux` | func | 2554 | `(i32) -> (i32)` |
| `s8W7` | func | 1319 | `(i32) -> (i32)` |
| `NsOz` | func | 1252 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `EF90` | func | 2550 | `(i32) -> (i32)` |
| `N2Tu` | func | 2578 | `(i32 i32) -> (i32)` |
| `xDHa` | func | 3107 | `(i32) -> (i32 i32)` |
| `MBQl` | func | 3090 | `(i32 i32 i32) -> (i32 i32)` |
| `h4cO` | func | 3284 | `() -> (i32)` |
| `U7NU` | func | 1539 | `(i32 i32) -> (i32)` |
| `EPrt` | func | 2735 | `(i32 i32) -> ()` |
| `ur3D` | func | 1778 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `anvP` | func | 906 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `yN5C` | func | 907 | `(i32 i32) -> (i32)` |
| `FCPK` | func | 2579 | `(i32 i32) -> (i32)` |
| `a0iv` | func | 2668 | `() -> (i32)` |
| `QALT` | func | 3149 | `(i32 i32) -> ()` |
| `rmdD` | func | 1859 | `() -> (i32)` |
| `JfS7` | func | 2218 | `(i32 i32) -> (i32)` |
| `np1b` | func | 1445 | `(i32 i32) -> (i32)` |
| `EafE` | func | 926 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `PRwg` | func | 2548 | `(i32) -> (i32)` |
| `f1kY` | func | 1881 | `(i32 i32 i32 i32) -> (i32)` |
| `iGwF` | func | 3118 | `() -> (i32 i32)` |
| `K8AL` | func | 1418 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `RxX6` | func | 1566 | `(i32 i32 i32) -> (i32)` |
| `ji1H` | func | 2884 | `(i32) -> (i32)` |
| `pHDo` | func | 1196 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HLlU` | func | 1312 | `(i32) -> (i32)` |
| `pwV2` | func | 1357 | `(i32 i32) -> (i32)` |
| `Kl0K` | func | 1517 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kpAU` | func | 2485 | `(i32) -> (i32)` |
| `h1cj` | func | 1498 | `(i32 i32 i32 i32) -> ()` |
| `NsGa` | func | 2446 | `(i32 i32) -> (i32)` |
| `lLJq` | func | 3210 | `(i32) -> ()` |
| `v3kM` | func | 1551 | `(i32 i32) -> (i32)` |
| `NUHz` | func | 2504 | `(i32) -> (i32)` |
| `ugs6` | func | 574 | `(i32 i32 i32) -> (i32)` |
| `nG0Z` | func | 2562 | `(i32 i32) -> ()` |
| `MAK5` | func | 1425 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `jp64` | func | 1332 | `(i32 i32) -> (i32)` |
| `rxvf` | func | 1699 | `(i32) -> ()` |
| `TwHE` | func | 3203 | `(i32 i32 i32) -> ()` |
| `ERZi` | func | 3065 | `(i32 i32 i32 i32) -> (i32)` |
| `sbSi` | func | 3211 | `() -> ()` |
| `sDMj` | func | 1783 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `THd4` | func | 1373 | `(i32 i32 i32) -> (i32)` |
| `FYOL` | func | 2567 | `(i32 i32) -> ()` |
| `egYs` | func | 2566 | `(i32) -> (i32)` |
| `c7PS` | func | 3148 | `(i32 i32 i32) -> ()` |
| `Jvgp` | func | 2648 | `(i32) -> ()` |
| `XiCU` | func | 2416 | `(i32 i32) -> (i32)` |
| `BpdT` | func | 3095 | `(i32 i32) -> (i32 i32)` |
| `bSgp` | func | 2417 | `(i32 i32) -> (i32)` |
| `dUPZ` | func | 2333 | `(i32 f64) -> (i32)` |
| `RB2R` | func | 2588 | `(i32) -> (i32)` |
| `rAmn` | func | 2617 | `(i32 i32) -> ()` |
| `LqYU` | func | 2533 | `(i32) -> (i32)` |
| `UU0y` | func | 3140 | `(i32 i32 i32 i32) -> ()` |
| `ceOi` | func | 3094 | `(i32 i32) -> (i32 i32)` |
| `ILuI` | func | 1476 | `() -> (i32)` |
| `aeP9` | func | 1296 | `(i32 i32 i32) -> (i32)` |
| `zm9Y` | func | 1925 | `(i32 i32) -> (i32)` |
| `gpiT` | func | 2551 | `(i32) -> (i32)` |
| `u9G0` | func | 3119 | `() -> (i32 i32)` |
| `hO1r` | func | 3105 | `(i32) -> (i32 i32)` |
| `dN9F` | func | 2630 | `(i32) -> ()` |
| `XZ0D` | func | 3100 | `(i32 i32) -> (i32 i32)` |
| `Xfv6` | func | 431 | `(i32 f64 i32) -> (i32)` |
| `AOnG` | func | 1616 | `(i32 i32) -> (i32)` |
| `j2QR` | func | 2103 | `(i32 i32) -> ()` |
| `memory` | memory | 0 | `` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 751 · max 751
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2045272, `i32` = i32.const 2045908

## Functions

- 3,008 bodies · 4,212,789 code bytes · avg 1.4 KB
- instruction scan: 3,008 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 102 |
| <= 128 bytes | 260 |
| <= 256 bytes | 384 |
| <= 512 bytes | 717 |
| <= 1024 bytes | 600 |
| <= 2048 bytes | 428 |
| <= 4096 bytes | 189 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 33 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,633 | 88,862 | local.get×26190, i32.const×9893, i32.load×5647, local.set×4876, local.tee×4580 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 110,592 | 53,600 | local.get×14997, i32.const×6406, i32.add×3145, local.set×3043, i32.load×2963 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 57,079 | 25,967 | local.get×7604, i32.const×3375, local.set×1420, i32.add×1326, i32.load×1296 |
| 3 | `(i32 i32) -> ()` | 105 | 36,497 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,740 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32) -> ()` | 15 | 19,041 | 9,074 | local.get×2257, i32.load×1171, local.tee×951, i32.const×889, end×645 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,783 | 8,539 | local.get×2421, i32.const×1119, i32.load×508, i32.add×391, local.tee×390 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 20 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,863 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 58 | 18,714 | 8,619 | local.get×2429, i32.const×1098, i32.add×490, i32.load×484, local.set×442 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,599 | 13,059 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×672 |
| 208 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 231 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 748 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1639 | `(i32 i32) -> (i32)` | 180 | 54,721 | 19,871 | local.get×6589, i32.const×2602, i64.store×1921, i64.const×1076, i64.load×1060 |
| 2067 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2689 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 2959 | `(i32 i32 i32 i32) -> ()` | 135 | 27,279 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 2978 | `(i32 i32) -> ()` | 146 | 34,395 | 15,285 | local.get×4287, i32.const×1996, local.set×814, local.tee×744, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 563,006 |
| `i32.const` | 236,311 |
| `local.tee` | 102,636 |
| `local.set` | 99,442 |
| `i32.load` | 97,853 |
| `i32.add` | 90,712 |
| `end` | 83,210 |
| `br_if` | 67,865 |
| `i32.store` | 48,555 |
| `block` | 39,129 |
| `i64.store` | 33,663 |
| `i64.const` | 33,522 |
| `if` | 31,891 |
| `call` | 30,833 |
| `i32.sub` | 25,322 |
| `i64.load` | 24,940 |
| `br` | 24,642 |
| `i32.eqz` | 20,607 |
| `i32.and` | 17,507 |
| `i32.shl` | 17,081 |
| `select` | 16,981 |
| `i32.ne` | 16,712 |
| `i32.load8_u` | 16,431 |
| `i32.eq` | 14,903 |
| `i32.store8` | 13,308 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,008/3,008 (degraded: 0)
