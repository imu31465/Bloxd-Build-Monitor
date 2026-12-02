# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `e4gpbt.0c8acc4d` · analyzed 2026-12-02T20:23:43+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.04bfd4a569b4492f97fd.wasm
> 5,168,484 bytes (4.9 MB) · sha256 `d1c9f38844c53a79…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,165,270 → 5,168,484 bytes (+3,214)
- code bytes 4,296,824 → 4,300,020
- data bytes 820,690 → 820,724
- name-section module id `fc20baff2cea35ec.11045` → `11ee1e1cca8453d7.11045` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `stackKeyunstackableAmmoIron Hang GliderGold Hang GliderDiamo`
- removed embedded strings: `AmmoIron Hang GliderGold Hang GliderDiamond Hang GliderArrow`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,034 / 287 |
| Exports / imports | 169 / 288 |
| Code bytes (function bodies) | 4,300,020 (4.1 MB) |
| Total local variables | 33,128 |
| Instructions (scanable bodies) | 2,018,076 |
| Data segments / bytes | 3,844 / 820,724 |
| Element segments / entries | 1 / 752 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `11ee1e1cca8453d7.11045` |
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
| 10 | code | 4,305,610 | 3034 |
| 11 | data | 851,793 | 3844 |
| 0 | custom:name | 30 | — |

## Types

183 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

288 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `TZLx.K7yJ` | memory | `[128..14648]` |
| 0 | `TZLx.D6dw` | func | `(i32) -> (f64)` |
| 1 | `TZLx.BxXg` | func | `() -> (i32)` |
| 2 | `TZLx.Eaam` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `TZLx.vNFp` | func | `(i32) -> ()` |
| 4 | `TZLx.AexI` | func | `(i32 i32) -> (i32)` |
| 5 | `TZLx.SnJw` | func | `(i32) -> (i32)` |
| 6 | `TZLx.vtvd` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `TZLx.KbJF` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `TZLx.k1h2` | func | `(i32) -> (i32)` |
| 9 | `TZLx.GZKZ` | func | `(i32 i32) -> ()` |
| 10 | `TZLx.MHpZ` | func | `(i32 i32) -> ()` |
| 11 | `TZLx.BfSJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `TZLx.TgG6` | func | `(i32 i32) -> (i32)` |
| 13 | `TZLx.PDr4` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `TZLx.C7bV` | func | `(i32) -> (i32)` |
| 15 | `TZLx.MD1f` | func | `(i32 i32) -> (i32)` |
| 16 | `TZLx.HgHy` | func | `(i32 i32) -> (i32)` |
| 17 | `TZLx.XY6i` | func | `(i32 i32) -> ()` |
| 18 | `TZLx.IYtY` | func | `(i32) -> (i32)` |
| 19 | `TZLx.DOCo` | func | `(i32) -> (i32)` |
| 20 | `TZLx.A7iw` | func | `(i32) -> (i32)` |
| 21 | `TZLx.mZMe` | func | `(i32) -> ()` |
| 22 | `TZLx.g3M1` | func | `(i32 i32) -> ()` |
| 23 | `TZLx.T5Vu` | func | `(i32 i32) -> ()` |
| 24 | `TZLx.F8fy` | func | `(i32 i32) -> (i32)` |
| 25 | `TZLx.kdqr` | func | `(i32 i32) -> ()` |
| 26 | `TZLx.Wl6R` | func | `(i32 i32) -> (i32)` |
| 27 | `TZLx.kvY7` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `TZLx.qiNm` | func | `(i32) -> (i32)` |
| 29 | `TZLx.yHx0` | func | `() -> (f64)` |
| 30 | `TZLx.v9D6` | func | `(i32 i32) -> ()` |
| 31 | `TZLx.Xsth` | func | `(i32) -> (i32)` |
| 32 | `TZLx.xR7m` | func | `(i32) -> (i32)` |
| 33 | `TZLx.m4aa` | func | `(i32) -> ()` |
| 34 | `TZLx.RWUZ` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `TZLx.SK5n` | func | `(i32) -> (i32)` |
| 36 | `TZLx.WmCm` | func | `(i32) -> (i32)` |
| 37 | `TZLx.IvmY` | func | `(i32) -> (i32)` |
| 38 | `TZLx.XQM8` | func | `(i32 i32) -> (i32)` |
| 39 | `TZLx.iT6R` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `TZLx.CaMP` | func | `(i32) -> (i32)` |
| 41 | `TZLx.RYD5` | func | `(i32 i32) -> ()` |
| 42 | `TZLx.gGFO` | func | `(i32 i32) -> (i32)` |
| 43 | `TZLx.kOXR` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `TZLx.Ib8d` | func | `(i32) -> (i32)` |
| 45 | `TZLx.W3n1` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `TZLx.LaBg` | func | `(i32) -> (i32)` |
| 47 | `TZLx.cjCb` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `TZLx.hOxj` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 49 | `TZLx.Aarp` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 50 | `TZLx.FneL` | func | `(i32) -> (i32)` |
| 51 | `TZLx.upax` | func | `(i32 i32 i32 i32) -> (i32)` |
| 52 | `TZLx.fwMI` | func | `(i32 i32 i32) -> ()` |
| 53 | `TZLx.gW2R` | func | `(i32 i32 i32) -> ()` |
| 54 | `TZLx.wamh` | func | `(i32 i32 i32) -> ()` |
| 55 | `TZLx.Fi4r` | func | `(i32 i32) -> ()` |
| 56 | `TZLx.EF1T` | func | `(i32 i32) -> ()` |
| 57 | `TZLx.WzgV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `TZLx.cfWr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `TZLx.sx7e` | func | `(i32 f32 f32) -> ()` |
| 60 | `TZLx.lztu` | func | `(i32 f32 f32) -> ()` |
| 61 | `TZLx.T90F` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `TZLx.cvVR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `TZLx.OPHq` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `TZLx.tTlU` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `TZLx.JbzO` | func | `(i32 i32 i32) -> ()` |
| 66 | `TZLx.bogY` | func | `(i32 i32 i32) -> ()` |
| 67 | `TZLx.LC6w` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `TZLx.QULg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `TZLx.kN0H` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `TZLx.o1Wb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `TZLx.DOlw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `TZLx.fHKQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `TZLx.ZY7X` | func | `(i32) -> (i32)` |
| 74 | `TZLx.SsgL` | func | `(i32) -> ()` |
| 75 | `TZLx.AGTy` | func | `(i32) -> (i32)` |
| 76 | `TZLx.gBST` | func | `(i32 i32) -> (i32)` |
| 77 | `TZLx.VI95` | func | `(i32 i32 i32) -> (i32)` |
| 78 | `TZLx.knlg` | func | `(i32 i32 i32) -> ()` |
| 79 | `TZLx.Yrw7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 80 | `TZLx.lh3q` | func | `() -> (f64)` |
| 81 | `TZLx.Gp9A` | func | `() -> (f64)` |
| 82 | `TZLx.OQqU` | func | `(i32 i32) -> ()` |
| 83 | `TZLx.GeUi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 84 | `TZLx.BlEI` | func | `(i32 i32 i32) -> ()` |
| 85 | `TZLx.pQL0` | func | `(i32 i32 i32) -> ()` |
| 86 | `TZLx.vBZo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `TZLx.Pbk4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `TZLx.rcJ4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `TZLx.x66m` | func | `(i32 i32) -> ()` |
| 90 | `TZLx.S15N` | func | `(i32 i32) -> ()` |
| 91 | `TZLx.g1W0` | func | `(i32) -> (i32)` |
| 92 | `TZLx.IBuy` | func | `(i32 i32) -> ()` |
| 93 | `TZLx.R9oQ` | func | `(i32 i32) -> ()` |
| 94 | `TZLx.fTw3` | func | `(i32 i32 i32) -> ()` |
| 95 | `TZLx.lh2b` | func | `(i32 i32 i32) -> ()` |
| 96 | `TZLx.qv6c` | func | `(i32) -> (i32)` |
| 97 | `TZLx.LO8G` | func | `(i32) -> (i32)` |
| 98 | `TZLx.NXtk` | func | `(i32 i32) -> (i32)` |
| 99 | `TZLx.ZVpd` | func | `(i32 i32) -> (i32)` |
| 100 | `TZLx.p60o` | func | `(i32 i32) -> ()` |
| 101 | `TZLx.JQbW` | func | `(i32 i32) -> ()` |
| 102 | `TZLx.x2y4` | func | `(i32 i32 i32) -> ()` |
| 103 | `TZLx.vzLq` | func | `(i32 i32 i32) -> ()` |
| 104 | `TZLx.Mg1d` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `TZLx.KuMA` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `TZLx.bTNQ` | func | `(i32 i32 f32) -> ()` |
| 107 | `TZLx.GCNO` | func | `(i32 i32 f32) -> ()` |
| 108 | `TZLx.IFZO` | func | `(i32 i32 i32) -> ()` |
| 109 | `TZLx.gbiZ` | func | `(i32 i32 i32) -> ()` |
| 110 | `TZLx.tNaN` | func | `(i32 i32 i32) -> ()` |
| 111 | `TZLx.pTHR` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `TZLx.c2Ho` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `TZLx.i1zd` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `TZLx.kBmC` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `TZLx.ZYV5` | func | `(i32 i32) -> ()` |
| 116 | `TZLx.QOhh` | func | `(i32 i32) -> ()` |
| 117 | `TZLx.IH9B` | func | `(i32 i32) -> ()` |
| 118 | `TZLx.vlmj` | func | `(i32 i32) -> ()` |
| 119 | `TZLx.NGA1` | func | `(i32) -> (i32)` |
| 120 | `TZLx.cN9r` | func | `(i32) -> (i32)` |
| 121 | `TZLx.w0rb` | func | `(i32) -> (i32)` |
| 122 | `TZLx.zm7r` | func | `(i32) -> (i32)` |
| 123 | `TZLx.gesd` | func | `(i32 i32) -> ()` |
| 124 | `TZLx.LMvv` | func | `(i32 i32) -> ()` |
| 125 | `TZLx.p3eF` | func | `(i32 i32) -> ()` |
| 126 | `TZLx.RiDH` | func | `(i32 i32) -> ()` |
| 127 | `TZLx.ZGTd` | func | `(i32 i32) -> ()` |
| 128 | `TZLx.RQLT` | func | `(i32 i32) -> ()` |
| 129 | `TZLx.Be0g` | func | `(i32 i32) -> (i32)` |
| 130 | `TZLx.dr6z` | func | `(i32 i32) -> (i32)` |
| 131 | `TZLx.FdsV` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `TZLx.OUF4` | func | `(i32 i32 i32 i32) -> ()` |
| 133 | `TZLx.MU7t` | func | `(i32 i32) -> ()` |
| 134 | `TZLx.dLYk` | func | `(i32 i32) -> ()` |
| 135 | `TZLx.Pn9X` | func | `(i32) -> (i32)` |
| 136 | `TZLx.nlCt` | func | `(i32) -> (i32)` |
| 137 | `TZLx.hODA` | func | `(i32) -> (i32)` |
| 138 | `TZLx.d2Ts` | func | `(i32 i32) -> ()` |
| 139 | `TZLx.Tw0b` | func | `(i32 i32) -> ()` |
| 140 | `TZLx.MmmE` | func | `(i32 i32 i32) -> ()` |
| 141 | `TZLx.flOY` | func | `(i32 i32 i32) -> ()` |
| 142 | `TZLx.zpPD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `TZLx.uh2r` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 144 | `TZLx.yGtQ` | func | `(i32 i32 i32) -> ()` |
| 145 | `TZLx.O91y` | func | `(i32 i32 i32) -> ()` |
| 146 | `TZLx.AZZk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `TZLx.h1Ml` | func | `(i32 i32 i32 i32) -> (i32)` |
| 148 | `TZLx.Vjyj` | func | `(i32 i32 i32) -> ()` |
| 149 | `TZLx.sY6N` | func | `(i32 i32 i32) -> ()` |
| 150 | `TZLx.FLod` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `TZLx.knCc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `TZLx.Hzs9` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `TZLx.G3Tt` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `TZLx.adOc` | func | `(i32 i32 i32) -> (i32)` |
| 155 | `TZLx.LqKI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `TZLx.ggA7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 157 | `TZLx.BRGm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `TZLx.ul7a` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `TZLx.iTpX` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `TZLx.Ajg7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 161 | `TZLx.PuFb` | func | `(i32) -> (i32)` |
| 162 | `TZLx.nNt6` | func | `(i32) -> (i32)` |
| 163 | `TZLx.XXde` | func | `(i32) -> (i32)` |
| 164 | `TZLx.w8Y2` | func | `() -> (i32)` |
| 165 | `TZLx.A8Z5` | func | `() -> (i32)` |
| 166 | `TZLx.S8ZL` | func | `() -> (i32)` |
| 167 | `TZLx.PEZS` | func | `() -> (i32)` |
| 168 | `TZLx.BLLa` | func | `(i32 i32) -> (i32)` |
| 169 | `TZLx.uzjd` | func | `(i32) -> ()` |
| 170 | `TZLx.GKNk` | func | `(i32) -> (i32)` |
| 171 | `TZLx.Ei22` | func | `(i32) -> (i32)` |
| 172 | `TZLx.dk82` | func | `(i32 i32) -> ()` |
| 173 | `TZLx.VTfv` | func | `(i32) -> (i32)` |
| 174 | `TZLx.B7I5` | func | `(i32 i32) -> ()` |
| 175 | `TZLx.e5xU` | func | `(i32) -> (i32)` |
| 176 | `TZLx.IYiv` | func | `(i32) -> (i32)` |
| 177 | `TZLx.AZnm` | func | `(i32) -> ()` |
| 178 | `TZLx.Ym6x` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `TZLx.jwU9` | func | `(i32) -> (i32)` |
| 180 | `TZLx.EC0N` | func | `(i32) -> (i32)` |
| 181 | `TZLx.bV3y` | func | `(i32 i32) -> (i32)` |
| 182 | `TZLx.XzTF` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `TZLx.C9U5` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `TZLx.cpUP` | func | `(i32) -> (i32)` |
| 185 | `TZLx.s0ZT` | func | `(i32) -> (i32)` |
| 186 | `TZLx.vzRh` | func | `(i32) -> (i32)` |
| 187 | `TZLx.NAO9` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `TZLx.WFpG` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `TZLx.kYni` | func | `(i32 i32) -> ()` |
| 190 | `TZLx.vmOt` | func | `(i32 i32 i32) -> ()` |
| 191 | `TZLx.swjs` | func | `(i32 i32) -> ()` |
| 192 | `TZLx.ZC8T` | func | `(i32 i32 i32) -> ()` |
| 193 | `TZLx.wEIz` | func | `(i32 i32) -> ()` |
| 194 | `TZLx.j3VP` | func | `(i32 i32) -> ()` |
| 195 | `TZLx.bXxx` | func | `(i32) -> (i32)` |
| 196 | `TZLx.dgpl` | func | `(i32 i32) -> (i32)` |
| 197 | `TZLx.uCkk` | func | `(i32) -> ()` |
| 198 | `TZLx.Trvq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `TZLx.iRAy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `TZLx.qHQd` | func | `(i32 i32) -> ()` |
| 201 | `TZLx.ii8m` | func | `(i32 i32) -> ()` |
| 202 | `TZLx.Cf4n` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `TZLx.hvWh` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `TZLx.QGvW` | func | `(i32 f32) -> ()` |
| 205 | `TZLx.VpTn` | func | `(i32 f32) -> ()` |
| 206 | `TZLx.l0NP` | func | `(i32 i32) -> ()` |
| 207 | `TZLx.Yp7X` | func | `(i32 i32) -> ()` |
| 208 | `TZLx.cZpX` | func | `(i32) -> (i32)` |
| 209 | `TZLx.pBPw` | func | `(i32) -> (i32)` |
| 210 | `TZLx.Mx1X` | func | `(i32) -> (i32)` |
| 211 | `TZLx.h86b` | func | `(i32) -> (i32)` |
| 212 | `TZLx.Ll4M` | func | `(i32 i32 i32) -> ()` |
| 213 | `TZLx.nqtU` | func | `(i32 i32 i32) -> ()` |
| 214 | `TZLx.f7jG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `TZLx.VwBS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `TZLx.JRkx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `TZLx.cufU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `TZLx.RXOO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `TZLx.LVvD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `TZLx.CLwj` | func | `(i32 i32) -> ()` |
| 221 | `TZLx.sg7O` | func | `(i32 i32) -> ()` |
| 222 | `TZLx.DIf6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `TZLx.noG5` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `TZLx.YjUg` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `TZLx.ATxM` | func | `(i32 i32) -> ()` |
| 226 | `TZLx.fJpk` | func | `(i32 i32) -> ()` |
| 227 | `TZLx.DPIE` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `TZLx.y2kL` | func | `(i32) -> (i32)` |
| 229 | `TZLx.Qq0j` | func | `(i32) -> (i32)` |
| 230 | `TZLx.gysh` | func | `(i32 i32) -> ()` |
| 231 | `TZLx.WpKR` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `TZLx.cSWp` | func | `(i32 i32) -> ()` |
| 233 | `TZLx.B1TD` | func | `(i32 i32) -> ()` |
| 234 | `TZLx.h6EQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `TZLx.z9zP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `TZLx.CHAN` | func | `(i32 i32 i32) -> ()` |
| 237 | `TZLx.ohbD` | func | `(i32 i32 i32) -> ()` |
| 238 | `TZLx.oULV` | func | `(i32 i32) -> ()` |
| 239 | `TZLx.qG9C` | func | `(i32 i32) -> ()` |
| 240 | `TZLx.muXI` | func | `(i32 i32) -> ()` |
| 241 | `TZLx.lMbl` | func | `(i32 i32) -> ()` |
| 242 | `TZLx.Efll` | func | `(i32 i32) -> ()` |
| 243 | `TZLx.b5j1` | func | `(i32 i32) -> ()` |
| 244 | `TZLx.ODhM` | func | `(i32 f32 f32) -> ()` |
| 245 | `TZLx.M1VN` | func | `(i32 f32 f32) -> ()` |
| 246 | `TZLx.mpB1` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `TZLx.KF3S` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `TZLx.qoBv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `TZLx.DY6z` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `TZLx.ICVD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `TZLx.Pm1q` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `TZLx.rXZA` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `TZLx.YDeB` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `TZLx.aQDd` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `TZLx.a83l` | func | `(i32) -> ()` |
| 256 | `TZLx.WY81` | func | `(i32 i32) -> ()` |
| 257 | `TZLx.odbC` | func | `(i32 i32) -> ()` |
| 258 | `TZLx.AQPC` | func | `(i32 i32) -> ()` |
| 259 | `TZLx.U0oO` | func | `(i32 i32) -> ()` |
| 260 | `TZLx.b41O` | func | `(i32 i32) -> ()` |
| 261 | `TZLx.NpCd` | func | `(i32 i32) -> ()` |
| 262 | `TZLx.Kj9y` | func | `(i32 i32) -> ()` |
| 263 | `TZLx.j35S` | func | `(i32 i32) -> ()` |
| 264 | `TZLx.wXXr` | func | `(i32) -> (i32)` |
| 265 | `TZLx.DMSk` | func | `(i32) -> (i32)` |
| 266 | `TZLx.gcJz` | func | `(i32) -> (i32)` |
| 267 | `TZLx.ot0Q` | func | `(i32) -> (i32)` |
| 268 | `TZLx.Kbnw` | func | `(i32) -> ()` |
| 269 | `TZLx.fblE` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `TZLx.CSZ4` | func | `(i32) -> ()` |
| 271 | `TZLx.Rcaf` | func | `(i32) -> (i32)` |
| 272 | `TZLx.fidD` | func | `(i32) -> (i32)` |
| 273 | `TZLx.hrW8` | func | `(i32 i32) -> ()` |
| 274 | `TZLx.XSJJ` | func | `(i32) -> ()` |
| 275 | `TZLx.ZQZT` | func | `(i32 i32) -> ()` |
| 276 | `TZLx.q8DY` | func | `(i32) -> (i32)` |
| 277 | `TZLx.REfn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `TZLx.UQ20` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `TZLx.VXBk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `TZLx.Gbdk` | func | `(i32 i32 i32 i32) -> ()` |
| 281 | `TZLx.oLh5` | func | `(i32 i32) -> (i32)` |
| 282 | `TZLx.JqBp` | func | `(i32 i32) -> (i32)` |
| 283 | `TZLx.qpFF` | func | `(i32 i32) -> (i32)` |
| 284 | `TZLx.kbaR` | func | `(f64) -> (i32)` |
| 285 | `TZLx.Db5w` | func | `(i32 i32) -> (i32)` |
| 286 | `TZLx.yCAw` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `eiEO` | func | 1552 | `(i32 i32) -> (i32)` |
| `tK1o` | func | 2944 | `(i32) -> (i32)` |
| `ulD4` | func | 2577 | `(i32) -> (i32)` |
| `mhAB` | func | 2647 | `(i32 i32) -> ()` |
| `FggD` | func | 1447 | `(i32 f64 f64) -> (i32)` |
| `qezx` | func | 2232 | `(i32 f64) -> (i32)` |
| `wGSc` | func | 437 | `(i32 f64 i32) -> (i32)` |
| `FmLy` | func | 1579 | `(i32 i32) -> (i32)` |
| `z8Id` | func | 1495 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `tb58` | func | 3236 | `(i32) -> ()` |
| `oq6o` | func | 1766 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `iiK2` | func | 3166 | `(i32 i32 i32 i32) -> ()` |
| `htWv` | func | 1500 | `() -> (i32)` |
| `Lu5Y` | func | 2596 | `(i32 i32) -> ()` |
| `Vufb` | func | 3132 | `(i32) -> (i32 i32)` |
| `RPf5` | func | 1546 | `(i32 i32 i32 i32) -> (i32)` |
| `uX8A` | global | 2 | `` |
| `iEbq` | func | 2357 | `(i32 i32) -> ()` |
| `GPpg` | func | 1298 | `(i32 i32) -> (i32)` |
| `jHvN` | func | 771 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SUgF` | func | 2614 | `(i32) -> (i32)` |
| `YYVJ` | func | 2532 | `(i32) -> (i32)` |
| `du4F` | func | 1371 | `(i32) -> ()` |
| `bJa6` | func | 764 | `(i32 i32 i32 i32) -> (i32)` |
| `NfES` | func | 2765 | `(i32 i32) -> ()` |
| `xhqw` | func | 2697 | `() -> (i32)` |
| `DKdU` | func | 2592 | `(i32) -> ()` |
| `tk9x` | func | 2661 | `() -> (i32)` |
| `GFi4` | func | 3134 | `(i32) -> (i32 i32)` |
| `VDA7` | func | 693 | `(i32 i32) -> (i32)` |
| `S8fb` | func | 3091 | `(i32 i32 i32 i32) -> (i32)` |
| `D8EQ` | func | 3115 | `(i32 i32 i32) -> (i32 i32)` |
| `JT5y` | func | 884 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `gdD2` | func | 1645 | `(i32 i32) -> (i32)` |
| `fzTv` | func | 2911 | `(i32) -> (i32)` |
| `JAJG` | func | 3097 | `(i32 i32) -> ()` |
| `ILmp` | func | 1156 | `(i32 i32) -> ()` |
| `PHzT` | func | 1383 | `(i32 i32) -> (i32)` |
| `M026` | func | 2678 | `(i32) -> ()` |
| `gtKZ` | func | 3124 | `(i32 i32) -> (i32 i32)` |
| `wDii` | func | 1812 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zMJF` | func | 2777 | `(i32 i32) -> ()` |
| `b70x` | func | 3311 | `() -> (i32)` |
| `Bxns` | func | 2155 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `TJk5` | func | 3230 | `(i32 i32 i32) -> ()` |
| `Y3FJ` | func | 3120 | `(i32 i32) -> (i32 i32)` |
| `MLQw` | func | 647 | `(i32 i32) -> (i32)` |
| `kMBO` | func | 1342 | `(i32) -> (i32)` |
| `oD54` | func | 2274 | `(i32 i32) -> (i32)` |
| `Xgxk` | func | 1825 | `(i32 i32) -> (i32)` |
| `DULr` | func | 3131 | `(i32) -> (i32 i32)` |
| `VBcn` | func | 2660 | `(i32) -> ()` |
| `x7Y6` | func | 1523 | `(i32 i32 i32 i32) -> ()` |
| `uTBH` | func | 1953 | `(i32 i32) -> (i32)` |
| `lwxW` | func | 1911 | `(i32 i32 i32 i32) -> (i32)` |
| `Him3` | func | 2389 | `(i32 i32) -> ()` |
| `zwSd` | func | 2616 | `(i32) -> (i32)` |
| `fiGD` | func | 2576 | `(i32) -> (f64)` |
| `Qlp1` | func | 2578 | `(i32) -> (i32)` |
| `kqdn` | func | 1399 | `(i32 i32 i32) -> (i32)` |
| `SmWO` | func | 2066 | `(i32 i32) -> ()` |
| `Jc6u` | func | 1335 | `(i32) -> (i32)` |
| `T4vr` | func | 922 | `(i32 i32) -> (i32)` |
| `FKjt` | func | 2563 | `(i32) -> (i32)` |
| `B3Cv` | func | 3146 | `() -> (i32 i32)` |
| `vnhm` | func | 1942 | `(i32 i32) -> ()` |
| `SJJw` | func | 921 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `nC6X` | func | 2418 | `(i32 i32 i32 i32) -> ()` |
| `Slle` | func | 1357 | `(i32 i32) -> (i32)` |
| `GiRp` | func | 1275 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `RUaV` | func | 1698 | `(i32 i32 i32 i32) -> (i32)` |
| `D33E` | func | 2442 | `(i32 i32) -> (i32)` |
| `LkCu` | func | 3085 | `(i32 i32) -> (i32)` |
| `NdAv` | func | 2299 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qMQe` | func | 2443 | `(i32 i32) -> (i32)` |
| `IhKs` | func | 3310 | `() -> (i32)` |
| `jyHn` | func | 1504 | `(i32) -> (i32)` |
| `PKPX` | func | 1967 | `(i32) -> ()` |
| `zqQl` | func | 3114 | `(i32 i32 i32) -> (i32 i32)` |
| `PKOQ` | func | 1806 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Hp3a` | func | 2579 | `(i32) -> (i32)` |
| `KnV9` | func | 2028 | `(i32) -> (i32)` |
| `ASVH` | func | 1657 | `(i32 i32) -> ()` |
| `CRch` | func | 3287 | `(i32) -> (i32)` |
| `l0KD` | func | 635 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ix3N` | func | 3119 | `(i32 i32) -> (i32 i32)` |
| `YnKS` | func | 2441 | `(i32 i32) -> (i32)` |
| `pyuO` | func | 2607 | `(i32 i32) -> (i32)` |
| `FyjV` | func | 2606 | `(i32 i32) -> (i32)` |
| `ZYMt` | func | 3175 | `(i32 i32) -> ()` |
| `EexM` | func | 2513 | `(i32) -> (i32)` |
| `eH4m` | func | 2594 | `(i32) -> (i32)` |
| `h4cA` | func | 726 | `(i32) -> (i32)` |
| `vPNI` | func | 2605 | `(i32) -> (i32)` |
| `PCbz` | func | 1593 | `(i32 i32 i32) -> (i32)` |
| `oNCU` | func | 955 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `al5D` | func | 2888 | `(i32) -> (i32)` |
| `hgYl` | func | 1452 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pLxJ` | func | 2444 | `(i32 i32) -> (i32)` |
| `bZa4` | func | 2029 | `(i32 i32 i32 i32) -> ()` |
| `zvZR` | func | 788 | `(i32 i32 i32) -> (i32)` |
| `J1Me` | func | 2583 | `(i32) -> (i32)` |
| `LSAe` | func | 1269 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `qIiY` | func | 2207 | `(i32) -> (i32)` |
| `Yfnp` | func | 2581 | `(i32) -> (i32)` |
| `xMuJ` | func | 2585 | `(i32) -> (i32)` |
| `PBpG` | func | 1582 | `(i32 f64) -> (f64)` |
| `EPbQ` | func | 584 | `(i32 i32 i32) -> (i32)` |
| `dsWM` | func | 1473 | `(i32 i32) -> (i32)` |
| `yZnu` | func | 3121 | `(i32 i32) -> (i32 i32)` |
| `xmhq` | func | 3174 | `(i32 i32 i32) -> ()` |
| `NHCi` | func | 3144 | `() -> (i32 i32)` |
| `XErq` | func | 3203 | `() -> (i32)` |
| `fjaH` | func | 2580 | `(i32) -> (i32)` |
| `BYeE` | func | 2922 | `(i32) -> ()` |
| `pFmR` | func | 2486 | `(i32 i32 i32 i32) -> (i32)` |
| `KGdT` | func | 1889 | `() -> (i32)` |
| `D4qd` | func | 1543 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MdcW` | func | 943 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `VPOi` | func | 3066 | `() -> ()` |
| `IJNk` | func | 3122 | `(i32 i32) -> (i32 i32)` |
| `BFAn` | func | 1318 | `(i32 i32 i32) -> ()` |
| `DJxi` | func | 1270 | `(i32 i32 i32 i32) -> (i32)` |
| `MLa8` | func | 3237 | `() -> ()` |
| `rmB0` | func | 2615 | `(i32) -> (i32)` |
| `T4Kn` | func | 1728 | `(i32) -> ()` |
| `K5bF` | func | 2010 | `(i32) -> (i32)` |
| `s9lW` | func | 1221 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MN6f` | func | 2584 | `(i32) -> (i32)` |
| `Cyzr` | func | 1934 | `(i32 i32 f64 f64 f64) -> ()` |
| `ooTy` | func | 1446 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `qH1M` | func | 734 | `(i32 i32) -> (i32)` |
| `pqNN` | func | 3243 | `(i32) -> ()` |
| `PYlu` | func | 1614 | `(i32 i32 i32 i32) -> (i32)` |
| `pDcW` | func | 1578 | `(i32 i32) -> (i32)` |
| `CzFd` | func | 2582 | `(i32) -> (i32)` |
| `a4Nz` | func | 3133 | `(i32) -> (i32 i32)` |
| `gSCX` | func | 3288 | `(i32) -> ()` |
| `U0R2` | func | 724 | `(f64) -> (f64)` |
| `PcEf` | func | 2597 | `(i32) -> (i32)` |
| `X8GB` | func | 3145 | `() -> (i32 i32)` |
| `vo2z` | func | 2129 | `(i32 i32) -> ()` |
| `A41O` | func | 1880 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `YdPS` | func | 2095 | `(i32 f64) -> (i32)` |
| `pT5f` | func | 2595 | `(i32) -> (i32)` |
| `UW6Q` | func | 2474 | `(i32 i32) -> (i32)` |
| `SZDH` | func | 1565 | `(i32 i32) -> (i32)` |
| `WMJq` | func | 3283 | `() -> (f64)` |
| `w6UW` | func | 2696 | `(i32 i32) -> ()` |
| `kFEX` | func | 2901 | `(i32) -> (i32)` |
| `z40i` | func | 2112 | `(i32 f64 f64 f64) -> (i32)` |
| `Lhhe` | func | 1894 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `eiG7` | func | 2880 | `(i32) -> (i32)` |
| `ayrz` | func | 1661 | `(i32 f64 f64 f64) -> (i32)` |
| `k1z3` | func | 2562 | `(i32 i32) -> ()` |
| `tbIK` | func | 3125 | `(i32 i32) -> (i32 i32)` |
| `s5oh` | func | 2358 | `(i32 f64) -> (i32)` |
| `tNQ3` | func | 1155 | `(i32 i32) -> (i32)` |
| `styA` | func | 1317 | `(i32 i32 i32) -> (i32)` |
| `nbfv` | func | 3123 | `(i32 i32) -> (i32 i32)` |
| `phGm` | func | 2243 | `(i32 i32) -> (i32)` |
| `RnKM` | func | 3130 | `(i32) -> (i32 i32)` |
| `npzN` | func | 704 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vxr4` | func | 3129 | `(i32) -> (i32 i32)` |
| `XYgR` | func | 2516 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `HtAv` | func | 2591 | `(i32 i32) -> ()` |
| `GheS` | global | 1 | `` |
| `NMpk` | func | 1959 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 753 · max 753
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2034896, `i32` = i32.const 2035556

## Functions

- 3,034 bodies · 4,300,020 code bytes · avg 1.4 KB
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
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> ()` | 66 | 18,830 | 8,563 | local.get×2426, i32.const×1127, i32.load×514, i32.add×395, local.tee×393 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,923 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 24 | `(i32 i32) -> ()` | 82 | 29,324 | 13,223 | local.get×4676, i32.const×1471, i32.store×707, i32.add×699, local.tee×656 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,803 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 214 | `(i32 i32) -> ()` | 10 | 32,339 | 15,604 | local.get×5518, i32.load×1510, i32.const×1187, end×983, i32.add×886 |
| 239 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 768 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1666 | `(i32 i32) -> (i32)` | 179 | 53,846 | 19,497 | local.get×6492, i32.const×2549, i64.store×1892, i64.load×1058, i64.const×1049 |
| 2092 | `(i32 i32) -> ()` | 111 | 40,001 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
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
| `local.get` | 575,870 |
| `i32.const` | 240,597 |
| `local.tee` | 106,487 |
| `local.set` | 101,333 |
| `i32.load` | 99,592 |
| `i32.add` | 92,547 |
| `end` | 84,557 |
| `br_if` | 68,697 |
| `i32.store` | 49,106 |
| `block` | 39,547 |
| `i64.const` | 34,496 |
| `i64.store` | 34,303 |
| `if` | 32,514 |
| `call` | 31,215 |
| `i32.sub` | 26,171 |
| `i64.load` | 25,584 |
| `br` | 24,839 |
| `i32.eqz` | 20,916 |
| `select` | 18,273 |
| `i32.and` | 17,806 |
| `i32.shl` | 17,548 |
| `i32.ne` | 16,908 |
| `i32.load8_u` | 16,400 |
| `i32.eq` | 14,903 |
| `i32.store8` | 13,423 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,034/3,034 (degraded: 0)
