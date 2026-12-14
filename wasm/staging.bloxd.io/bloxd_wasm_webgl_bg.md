# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `v5qzeo.0542a4bb` · analyzed 2026-12-15T07:40:51+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.a0746433628d297d4cba.wasm
> 6,407,309 bytes (6.1 MB) · sha256 `5d7fb9495aa4c428…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,406,588 → 6,407,309 bytes (+721)
- code bytes 4,423,653 → 4,423,652
- data bytes 1,917,887 → 1,918,609
- name-section module id `71a962cb664f811d.11613` → `3e0c95ef12f4f120.11613` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/174 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,186 / 304 |
| Exports / imports | 174 / 305 |
| Code bytes (function bodies) | 4,423,652 (4.2 MB) |
| Total local variables | 33,829 |
| Instructions (scanable bodies) | 2,072,099 |
| Data segments / bytes | 5,895 / 1,918,609 |
| Element segments / entries | 1 / 797 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3e0c95ef12f4f120.11613` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,635 | 190 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,250 | 3186 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,393 | 174 |
| 9 | element | 1,601 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,429,516 | 3186 |
| 11 | data | 1,966,144 | 5895 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `L2UX.MBkM` | memory | `[128..14648]` |
| 0 | `L2UX.Wouu` | func | `(i32) -> (f64)` |
| 1 | `L2UX.jEK3` | func | `(i32) -> (i32)` |
| 2 | `L2UX.kpck` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `L2UX.vO9T` | func | `(i32) -> (i32)` |
| 4 | `L2UX.UH8N` | func | `(i32) -> ()` |
| 5 | `L2UX.VJ4i` | func | `(i32 i32) -> ()` |
| 6 | `L2UX.PTYp` | func | `(i32 i32) -> ()` |
| 7 | `L2UX.wJsB` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `L2UX.aNlT` | func | `(i32 i32) -> (i32)` |
| 9 | `L2UX.rkTd` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `L2UX.uojm` | func | `(i32 i32) -> (i32)` |
| 11 | `L2UX.iAvE` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `L2UX.FnVk` | func | `(i32) -> (i32)` |
| 13 | `L2UX.YeVc` | func | `(i32 i32) -> (i32)` |
| 14 | `L2UX.SuXY` | func | `(i32 i32) -> (i32)` |
| 15 | `L2UX.MiHy` | func | `(i32 i32) -> ()` |
| 16 | `L2UX.a6HF` | func | `(i32) -> (i32)` |
| 17 | `L2UX.Zfco` | func | `(i32) -> (i32)` |
| 18 | `L2UX.bb5V` | func | `(i32) -> (i32)` |
| 19 | `L2UX.enSK` | func | `(i32) -> ()` |
| 20 | `L2UX.Abfq` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `L2UX.CfKU` | func | `(i32) -> ()` |
| 22 | `L2UX.ztlJ` | func | `(i32 i32) -> ()` |
| 23 | `L2UX.Xsxe` | func | `(i32 i32) -> ()` |
| 24 | `L2UX.dy2D` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `L2UX.ygxJ` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `L2UX.iYiQ` | func | `(i32 i32) -> (i32)` |
| 27 | `L2UX.Ug19` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `L2UX.AVuC` | func | `(i32) -> (i32)` |
| 29 | `L2UX.OPn9` | func | `(i32 i32) -> ()` |
| 30 | `L2UX.vNV0` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `L2UX.ofJe` | func | `(i32) -> (i32)` |
| 32 | `L2UX.VP9u` | func | `(i32) -> (i32)` |
| 33 | `L2UX.WpRt` | func | `(i32) -> (i32)` |
| 34 | `L2UX.CsC2` | func | `(i32 i32) -> (i32)` |
| 35 | `L2UX.UQGy` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `L2UX.PJYW` | func | `(i32) -> (i32)` |
| 37 | `L2UX.UgOR` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `L2UX.o2Bz` | func | `(i32) -> (i32)` |
| 39 | `L2UX.TzZW` | func | `(i32 i32) -> ()` |
| 40 | `L2UX.yw66` | func | `(i32 i32) -> (i32)` |
| 41 | `L2UX.jtmC` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `L2UX.mys2` | func | `(i32) -> (i32)` |
| 43 | `L2UX.gMY0` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `L2UX.rwv2` | func | `() -> (f64)` |
| 45 | `L2UX.tFQ1` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `L2UX.HUJa` | func | `() -> (i32)` |
| 47 | `L2UX.fguA` | func | `(i32) -> ()` |
| 48 | `L2UX.jCje` | func | `(i32) -> (i32)` |
| 49 | `L2UX.X0JO` | func | `(i32 i32 i32) -> ()` |
| 50 | `L2UX.VUce` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `L2UX.FUUV` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `L2UX.q4rx` | func | `(i32 i32) -> ()` |
| 53 | `L2UX.As4U` | func | `(i32 i32) -> ()` |
| 54 | `L2UX.sJVL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `L2UX.BKcm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `L2UX.orGD` | func | `(i32 f32 f32) -> ()` |
| 57 | `L2UX.OAK1` | func | `(i32 f32 f32) -> ()` |
| 58 | `L2UX.NahX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `L2UX.MyjQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `L2UX.Rqkn` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `L2UX.tCwL` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `L2UX.Nvwr` | func | `(i32 i32 i32) -> ()` |
| 63 | `L2UX.PbRh` | func | `(i32 i32 i32) -> ()` |
| 64 | `L2UX.g504` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `L2UX.fC8q` | func | `(i32 i32 i32) -> ()` |
| 66 | `L2UX.U9nG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `L2UX.Mk8K` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `L2UX.fYnT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `L2UX.KveE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `L2UX.GXgn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `L2UX.mX0E` | func | `(i32) -> (i32)` |
| 72 | `L2UX.h7O1` | func | `(i32) -> ()` |
| 73 | `L2UX.PkHc` | func | `(i32) -> ()` |
| 74 | `L2UX.niVn` | func | `(i32) -> ()` |
| 75 | `L2UX.gqC3` | func | `(i32 i32) -> (i32)` |
| 76 | `L2UX.uo8H` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `L2UX.yshY` | func | `(i32 i32 i32) -> ()` |
| 78 | `L2UX.vKWo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `L2UX.jm6B` | func | `() -> (f64)` |
| 80 | `L2UX.KQjc` | func | `() -> (f64)` |
| 81 | `L2UX.SMW0` | func | `(i32 i32) -> ()` |
| 82 | `L2UX.N3Zg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `L2UX.yxTi` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `L2UX.CY6Z` | func | `(i32 i32 i32) -> ()` |
| 85 | `L2UX.KEwy` | func | `(i32 i32 i32) -> ()` |
| 86 | `L2UX.Sw88` | func | `(i32 i32) -> ()` |
| 87 | `L2UX.yws7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `L2UX.zilb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `L2UX.vC5g` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `L2UX.oc9I` | func | `(i32 i32) -> ()` |
| 91 | `L2UX.A5Ga` | func | `(i32 i32) -> ()` |
| 92 | `L2UX.ZDFs` | func | `(i32) -> (i32)` |
| 93 | `L2UX.LeGk` | func | `(i32 i32 i32) -> ()` |
| 94 | `L2UX.RPb1` | func | `(i32 i32 i32) -> ()` |
| 95 | `L2UX.La1o` | func | `(i32) -> (i32)` |
| 96 | `L2UX.kftn` | func | `(i32) -> (i32)` |
| 97 | `L2UX.e0PX` | func | `(i32 i32) -> ()` |
| 98 | `L2UX.BVsc` | func | `(i32 i32) -> ()` |
| 99 | `L2UX.koNY` | func | `(i32 i32) -> ()` |
| 100 | `L2UX.ubxX` | func | `(i32 i32) -> ()` |
| 101 | `L2UX.Vrx2` | func | `(i32 i32 i32) -> ()` |
| 102 | `L2UX.Xo7f` | func | `(i32 i32 i32) -> ()` |
| 103 | `L2UX.NVck` | func | `(i32 i32 f32) -> ()` |
| 104 | `L2UX.jztb` | func | `(i32 i32 f32) -> ()` |
| 105 | `L2UX.FhNQ` | func | `(i32 i32 i32) -> ()` |
| 106 | `L2UX.DtCK` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `L2UX.zHuU` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `L2UX.U2OM` | func | `(i32 i32) -> ()` |
| 109 | `L2UX.lwly` | func | `(i32 i32) -> ()` |
| 110 | `L2UX.pJBt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `L2UX.XRUT` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `L2UX.KWCe` | func | `(i32 i32 i32) -> ()` |
| 113 | `L2UX.TAkP` | func | `(i32 i32 i32) -> ()` |
| 114 | `L2UX.jxYe` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `L2UX.NQ6R` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `L2UX.ReDM` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `L2UX.vHYY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `L2UX.etQT` | func | `(i32 i32) -> ()` |
| 119 | `L2UX.I4Br` | func | `(i32 i32) -> ()` |
| 120 | `L2UX.lo0L` | func | `(i32 i32) -> (i32)` |
| 121 | `L2UX.h08v` | func | `(i32 i32) -> (i32)` |
| 122 | `L2UX.uB9s` | func | `(i32) -> (i32)` |
| 123 | `L2UX.Qpco` | func | `(i32) -> (i32)` |
| 124 | `L2UX.NMKJ` | func | `(i32 i32) -> ()` |
| 125 | `L2UX.QgZI` | func | `(i32 i32) -> ()` |
| 126 | `L2UX.eB9J` | func | `(i32) -> (i32)` |
| 127 | `L2UX.ZqqM` | func | `(i32) -> (i32)` |
| 128 | `L2UX.GM7v` | func | `(i32) -> (i32)` |
| 129 | `L2UX.g6r9` | func | `(i32 i32) -> ()` |
| 130 | `L2UX.OnMG` | func | `(i32 i32) -> ()` |
| 131 | `L2UX.iCv6` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `L2UX.WRuM` | func | `(i32 i32 i32) -> ()` |
| 133 | `L2UX.WScf` | func | `(i32 i32 i32) -> ()` |
| 134 | `L2UX.vmj5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `L2UX.Aiqs` | func | `(i32 i32) -> ()` |
| 136 | `L2UX.MvB7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `L2UX.FREh` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `L2UX.ATGy` | func | `(i32) -> ()` |
| 139 | `L2UX.H0e0` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `L2UX.KrbZ` | func | `(i32 i32 i32) -> ()` |
| 141 | `L2UX.uJvu` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `L2UX.twdo` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `L2UX.RWop` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `L2UX.Zc1R` | func | `(i32 i32) -> ()` |
| 145 | `L2UX.JsTZ` | func | `(i32) -> (i32)` |
| 146 | `L2UX.MWZe` | func | `(i32 i32) -> ()` |
| 147 | `L2UX.m3tM` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `L2UX.p42A` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `L2UX.pUEi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `L2UX.gk5o` | func | `(i32 i32) -> ()` |
| 151 | `L2UX.YI97` | func | `(i32 i32) -> ()` |
| 152 | `L2UX.JnOF` | func | `(i32 i32) -> ()` |
| 153 | `L2UX.hVo7` | func | `(i32 i32) -> ()` |
| 154 | `L2UX.FxiQ` | func | `(i32) -> (i32)` |
| 155 | `L2UX.Uff0` | func | `(i32) -> (i32)` |
| 156 | `L2UX.WBso` | func | `(i32) -> (i32)` |
| 157 | `L2UX.WjWX` | func | `(i32) -> (i32)` |
| 158 | `L2UX.GISj` | func | `(i32) -> (i32)` |
| 159 | `L2UX.K7ZV` | func | `(i32) -> (i32)` |
| 160 | `L2UX.GKqO` | func | `() -> (i32)` |
| 161 | `L2UX.LQcX` | func | `() -> (i32)` |
| 162 | `L2UX.BUn2` | func | `() -> (i32)` |
| 163 | `L2UX.Rbmg` | func | `() -> (i32)` |
| 164 | `L2UX.YCtn` | func | `(i32 i32) -> (i32)` |
| 165 | `L2UX.nvou` | func | `(i32) -> ()` |
| 166 | `L2UX.PJ1I` | func | `(i32 i32) -> (i32)` |
| 167 | `L2UX.k7HL` | func | `(i32) -> (i32)` |
| 168 | `L2UX.gYS5` | func | `(i32) -> (i32)` |
| 169 | `L2UX.gNoq` | func | `(i32 i32) -> ()` |
| 170 | `L2UX.nLNA` | func | `(i32) -> (i32)` |
| 171 | `L2UX.uJ4s` | func | `(i32 i32) -> ()` |
| 172 | `L2UX.gP1Z` | func | `(i32) -> (i32)` |
| 173 | `L2UX.OShD` | func | `(i32) -> (i32)` |
| 174 | `L2UX.r34W` | func | `(i32) -> ()` |
| 175 | `L2UX.CPqn` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `L2UX.O12m` | func | `(i32) -> (i32)` |
| 177 | `L2UX.VCz9` | func | `(i32) -> (i32)` |
| 178 | `L2UX.qvdQ` | func | `(i32 i32) -> (i32)` |
| 179 | `L2UX.gxqj` | func | `(i32) -> ()` |
| 180 | `L2UX.LPKx` | func | `(i32) -> (i32)` |
| 181 | `L2UX.RFjZ` | func | `(i32 i32) -> (i32)` |
| 182 | `L2UX.U0Cn` | func | `() -> (i32)` |
| 183 | `L2UX.lTXv` | func | `(i32 i32) -> (i32)` |
| 184 | `L2UX.BAXE` | func | `(i32 i32) -> ()` |
| 185 | `L2UX.F3FU` | func | `(i32 i32) -> ()` |
| 186 | `L2UX.JzOn` | func | `(i32 i32) -> ()` |
| 187 | `L2UX.uwvU` | func | `(i32 i32) -> ()` |
| 188 | `L2UX.sfOl` | func | `(i32 i32 i32) -> ()` |
| 189 | `L2UX.B14q` | func | `(i32 i32 i32) -> ()` |
| 190 | `L2UX.Ph2I` | func | `(i32 i32) -> ()` |
| 191 | `L2UX.IMFF` | func | `(i32 i32) -> ()` |
| 192 | `L2UX.PlKx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `L2UX.Qxxd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `L2UX.lXdB` | func | `(i32 i32) -> ()` |
| 195 | `L2UX.iAMC` | func | `(i32 i32) -> ()` |
| 196 | `L2UX.QWjK` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `L2UX.QupI` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `L2UX.qPaI` | func | `(i32 f32) -> ()` |
| 199 | `L2UX.EjqH` | func | `(i32 f32) -> ()` |
| 200 | `L2UX.zvS3` | func | `(i32 i32) -> ()` |
| 201 | `L2UX.boJS` | func | `(i32 i32) -> ()` |
| 202 | `L2UX.lfxA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `L2UX.yaR6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `L2UX.QxyB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `L2UX.uLt7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `L2UX.G5vK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `L2UX.jkDs` | func | `(i32) -> (i32)` |
| 208 | `L2UX.IBkf` | func | `(i32) -> (i32)` |
| 209 | `L2UX.kCkU` | func | `(i32 i32 i32) -> ()` |
| 210 | `L2UX.maV6` | func | `(i32 i32 i32) -> ()` |
| 211 | `L2UX.DPZM` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `L2UX.sMV0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `L2UX.wY7B` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `L2UX.Qotn` | func | `(i32) -> (i32)` |
| 215 | `L2UX.qbnf` | func | `(i32) -> (i32)` |
| 216 | `L2UX.rSUf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `L2UX.kwpn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `L2UX.KuhX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `L2UX.zYkw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `L2UX.Q0Uv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `L2UX.fACG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `L2UX.OFuK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `L2UX.dyC6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `L2UX.tzbU` | func | `(i32 i32 i32) -> ()` |
| 225 | `L2UX.AT58` | func | `(i32 i32 i32) -> ()` |
| 226 | `L2UX.ebAf` | func | `(i32 i32) -> ()` |
| 227 | `L2UX.zB0l` | func | `(i32 i32) -> ()` |
| 228 | `L2UX.I4g3` | func | `(i32 i32) -> ()` |
| 229 | `L2UX.mcIX` | func | `(i32 i32) -> ()` |
| 230 | `L2UX.LGIe` | func | `(i32 i32) -> ()` |
| 231 | `L2UX.Npan` | func | `(i32 i32) -> ()` |
| 232 | `L2UX.hXFx` | func | `(i32 f32 f32) -> ()` |
| 233 | `L2UX.RspO` | func | `(i32 f32 f32) -> ()` |
| 234 | `L2UX.Uupd` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `L2UX.ZVEx` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `L2UX.NSF1` | func | `(i32 i32 i32) -> ()` |
| 237 | `L2UX.d9fw` | func | `(i32 i32) -> ()` |
| 238 | `L2UX.Xg7B` | func | `(i32 i32) -> ()` |
| 239 | `L2UX.ZouC` | func | `(i32 i32 i32) -> ()` |
| 240 | `L2UX.e9df` | func | `(i32 i32 i32) -> ()` |
| 241 | `L2UX.uyHX` | func | `(i32 i32 i32) -> ()` |
| 242 | `L2UX.BlHz` | func | `(i32 i32 i32) -> ()` |
| 243 | `L2UX.Ggiy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `L2UX.IcLs` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `L2UX.qZ4y` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `L2UX.uuwg` | func | `(i32 i32 i32) -> ()` |
| 247 | `L2UX.xXTE` | func | `(i32 i32 i32) -> ()` |
| 248 | `L2UX.eqK4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `L2UX.Sj8y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `L2UX.ygoA` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `L2UX.TDe3` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `L2UX.D8J8` | func | `(i32) -> (i32)` |
| 253 | `L2UX.mOR2` | func | `(i32) -> (i32)` |
| 254 | `L2UX.T0Zm` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `L2UX.MGIu` | func | `(i32 i32) -> ()` |
| 256 | `L2UX.BIXX` | func | `(i32 i32) -> ()` |
| 257 | `L2UX.z8cv` | func | `(i32 i32) -> (i32)` |
| 258 | `L2UX.z3KP` | func | `(i32 i32) -> (i32)` |
| 259 | `L2UX.VDkN` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `L2UX.Biuo` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `L2UX.RXNQ` | func | `(i32 i32) -> ()` |
| 262 | `L2UX.QIA6` | func | `(i32 i32) -> ()` |
| 263 | `L2UX.maCU` | func | `(i32) -> (i32)` |
| 264 | `L2UX.n7ly` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `L2UX.Hxsp` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `L2UX.TiBC` | func | `(i32) -> ()` |
| 267 | `L2UX.aQjo` | func | `(i32 i32) -> ()` |
| 268 | `L2UX.IWoz` | func | `(i32 i32) -> ()` |
| 269 | `L2UX.pVP1` | func | `(i32 i32) -> ()` |
| 270 | `L2UX.daQU` | func | `(i32 i32) -> ()` |
| 271 | `L2UX.aAgp` | func | `(i32 i32) -> ()` |
| 272 | `L2UX.Rtks` | func | `(i32 i32) -> ()` |
| 273 | `L2UX.Lu5F` | func | `(i32 i32) -> ()` |
| 274 | `L2UX.T3Xj` | func | `(i32 i32) -> ()` |
| 275 | `L2UX.vd1Z` | func | `(i32) -> (i32)` |
| 276 | `L2UX.BOPp` | func | `(i32) -> (i32)` |
| 277 | `L2UX.eHKs` | func | `(i32) -> (i32)` |
| 278 | `L2UX.x4Hh` | func | `(i32) -> (i32)` |
| 279 | `L2UX.ZtpW` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `L2UX.BdxT` | func | `(i32) -> ()` |
| 281 | `L2UX.lbsn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `L2UX.oXgi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `L2UX.kWaw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `L2UX.NAQ8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `L2UX.TfW2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `L2UX.i28Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `L2UX.PxAf` | func | `(i32) -> (i32)` |
| 288 | `L2UX.BNmJ` | func | `(i32) -> (i32)` |
| 289 | `L2UX.bFvh` | func | `(i32 i32) -> ()` |
| 290 | `L2UX.AVEE` | func | `(i32) -> ()` |
| 291 | `L2UX.aMG3` | func | `(i32 i32) -> ()` |
| 292 | `L2UX.UtYl` | func | `(i32) -> (i32)` |
| 293 | `L2UX.VhUx` | func | `(i32 i32) -> (i32)` |
| 294 | `L2UX.GKhp` | func | `(i32 i32) -> (i32)` |
| 295 | `L2UX.OoG7` | func | `(i32 i32) -> (i32)` |
| 296 | `L2UX.s1x0` | func | `(f64) -> (i32)` |
| 297 | `L2UX.JuHg` | func | `(i32 i32) -> (i32)` |
| 298 | `L2UX.OU7v` | func | `(i32 i32) -> (i32)` |
| 299 | `L2UX.XuqX` | func | `(i32 i32) -> (i32)` |
| 300 | `L2UX.RxKR` | func | `(i32 i32) -> (i32)` |
| 301 | `L2UX.ekki` | func | `(i32 i32) -> (i32)` |
| 302 | `L2UX.SdDU` | func | `(i32 i32) -> (i32)` |
| 303 | `L2UX.Ax7M` | func | `(i32 i32) -> (i32)` |

## Exports

174 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `aM1S` | func | 3282 | `(i32 i32) -> (i32 i32)` |
| `KiJD` | func | 2501 | `(i32 i32) -> ()` |
| `QnnX` | func | 2604 | `(i32 i32 i32 i32) -> (i32)` |
| `qZKi` | func | 2724 | `(i32 i32) -> ()` |
| `zZWS` | func | 923 | `(i32 i32) -> (i32)` |
| `kIOs` | func | 2705 | `(i32) -> (i32)` |
| `iOLZ` | func | 1192 | `(i32 i32) -> (i32)` |
| `xRvf` | func | 3449 | `() -> (f64)` |
| `vsZ9` | func | 3290 | `(i32) -> (i32 i32)` |
| `Lcer` | func | 709 | `(i32 i32) -> (i32)` |
| `AQsX` | func | 1979 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `y22E` | func | 1780 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ERLm` | func | 3054 | `(i32) -> (i32)` |
| `Jr76` | func | 2210 | `(i32 f64 f64 f64) -> (i32)` |
| `Ai5W` | func | 2735 | `(i32 i32) -> (i32)` |
| `o6Gj` | func | 3455 | `(i32) -> ()` |
| `pCop` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `LODe` | func | 2592 | `(i32 i32) -> (i32)` |
| `tX1m` | func | 2685 | `(i32 i32) -> ()` |
| `yXWf` | func | 3401 | `(i32) -> ()` |
| `YaYS` | func | 3270 | `(i32 i32 i32) -> (i32 i32)` |
| `zT0H` | func | 457 | `(i32 f64 i32) -> (i32)` |
| `hMHS` | func | 2701 | `(i32) -> (i32)` |
| `s2v6` | func | 1972 | `() -> (i32)` |
| `b29g` | func | 1304 | `(i32 i32 i32 i32) -> (i32)` |
| `fdhX` | func | 2654 | `(i32) -> (i32)` |
| `wWrv` | func | 2028 | `(i32 i32) -> ()` |
| `CGFj` | func | 2793 | `(i32) -> ()` |
| `C8fL` | func | 757 | `(i32 i32) -> (i32)` |
| `urCk` | func | 3023 | `(i32) -> (i32)` |
| `h6uE` | func | 2743 | `(i32) -> (i32)` |
| `GDT3` | func | 2350 | `(i32 i32) -> (i32)` |
| `RSTB` | func | 3340 | `(i32 i32) -> ()` |
| `Iv9F` | func | 2554 | `(i32 i32) -> (i32)` |
| `O4Ir` | func | 1627 | `(i32 i32) -> (i32)` |
| `O0wD` | func | 2717 | `(i32) -> ()` |
| `vZkS` | func | 1385 | `(i32) -> (i32)` |
| `PXKC` | func | 2233 | `(i32 i32) -> ()` |
| `hmWd` | func | 1518 | `(i32 i32) -> (i32)` |
| `j5eQ` | func | 2555 | `(i32 i32) -> (i32)` |
| `NlEd` | func | 3043 | `(i32) -> (i32)` |
| `HaPh` | func | 786 | `(i32 i32 i32 i32) -> (i32)` |
| `EJPB` | func | 2708 | `(i32) -> (i32)` |
| `iXUj` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `udi2` | func | 2702 | `(i32) -> (i32)` |
| `nqD8` | func | 2915 | `(i32 i32 i32) -> (i32)` |
| `j8m1` | func | 1722 | `(i32 i32) -> ()` |
| `vJaW` | func | 2746 | `(i32 i32) -> ()` |
| `su8T` | func | 2126 | `(i32) -> (i32)` |
| `AXmW` | func | 3292 | `(i32) -> (i32 i32)` |
| `UVTo` | func | 1496 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `vfHz` | func | 1769 | `(i32 i32 i32 i32) -> (i32)` |
| `PEG4` | func | 1754 | `(i32) -> ()` |
| `xggd` | func | 1303 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `N10U` | func | 1601 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RnTA` | func | 810 | `(i32 i32 i32) -> (i32)` |
| `COoa` | func | 2549 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `b5vh` | func | 745 | `(f64) -> (f64)` |
| `LzCV` | func | 1613 | `(i32 i32) -> (i32)` |
| `uR5S` | func | 3410 | `(i32) -> ()` |
| `ba0P` | func | 2794 | `() -> (i32)` |
| `oeKN` | func | 2704 | `(i32) -> (i32)` |
| `I5xI` | func | 2706 | `(i32) -> (i32)` |
| `FSAB` | func | 1907 | `(i32 i32) -> (i32)` |
| `ypwe` | func | 1585 | `(i32 i32 i32 i32) -> ()` |
| `uvtv` | func | 1640 | `(i32 i32) -> (i32)` |
| `omkS` | func | 1490 | `(i32 f64 f64) -> (i32)` |
| `KDBA` | func | 1726 | `(i32 f64 f64 f64) -> (i32)` |
| `NhFK` | func | 2258 | `(i32 i32) -> (i32)` |
| `DDoV` | func | 3331 | `(i32 i32 i32 i32) -> ()` |
| `cpqe` | func | 2468 | `(i32 i32) -> ()` |
| `OiYn` | func | 1562 | `(i32) -> (i32)` |
| `Omhb` | func | 1513 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `UATS` | func | 2127 | `(i32 i32 i32 i32) -> ()` |
| `lTIX` | func | 1892 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fY8V` | func | 666 | `(i32 i32) -> (i32)` |
| `O6PC` | func | 2040 | `(i32 i32) -> (i32)` |
| `Nfd9` | func | 2048 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Otsd` | func | 2469 | `(i32 f64) -> (i32)` |
| `z90z` | func | 1399 | `(i32 i32) -> (i32)` |
| `hFYe` | func | 611 | `(i32 i32 i32) -> (i32)` |
| `CHwm` | func | 1425 | `(i32 i32) -> (i32)` |
| `OW9S` | func | 2703 | `(i32) -> (i32)` |
| `Ic6q` | func | 3307 | `() -> (i32 i32)` |
| `C75u` | func | 1643 | `(i32 i32 i32 i32) -> ()` |
| `gtHh` | global | 2 | `` |
| `fU3Z` | func | 1843 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `YPWX` | func | 3402 | `() -> ()` |
| `b3BL` | func | 2812 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `oIu1` | func | 3065 | `(i32) -> ()` |
| `PYhC` | func | 1339 | `(i32 i32 i32) -> ()` |
| `uhEY` | func | 746 | `(i32) -> (i32)` |
| `SSEH` | func | 2707 | `(i32) -> (i32)` |
| `TXk6` | func | 3454 | `(i32) -> (i32)` |
| `Df8f` | func | 3366 | `() -> (i32)` |
| `aFIk` | func | 1422 | `(i32) -> ()` |
| `M1De` | func | 3293 | `(i32) -> (i32 i32)` |
| `jjyt` | func | 3217 | `() -> ()` |
| `iSji` | func | 2339 | `(i32 f64) -> (i32)` |
| `qV4X` | func | 2779 | `(i32 i32) -> ()` |
| `v7dU` | func | 1558 | `() -> (i32)` |
| `Xiu6` | func | 2107 | `(i32) -> (i32)` |
| `B6Oz` | func | 2722 | `(i32) -> (i32)` |
| `anN1` | func | 992 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZEAp` | func | 3305 | `() -> (i32 i32)` |
| `pGIp` | func | 3480 | `() -> (i32)` |
| `WJUR` | func | 3306 | `() -> (i32 i32)` |
| `qe85` | func | 2556 | `(i32 i32) -> (i32)` |
| `NboS` | func | 2497 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `uWKB` | func | 2686 | `(i32) -> (i32)` |
| `F4ze` | func | 1886 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bZFY` | func | 3237 | `(i32 i32) -> (i32)` |
| `cyru` | func | 2379 | `(i32 i32) -> (i32)` |
| `ryDs` | func | 1554 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `o548` | func | 2700 | `(i32) -> (f64)` |
| `wvSC` | global | 1 | `` |
| `xisa` | func | 2610 | `(i32) -> (f64)` |
| `ZSyH` | func | 2723 | `(i32) -> (i32)` |
| `sthi` | func | 1489 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ds9e` | func | 2709 | `(i32) -> (i32)` |
| `NxvL` | func | 1359 | `(i32 i32 i32) -> (i32)` |
| `sD5y` | func | 1963 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `lqXK` | func | 1677 | `(i32 i32 i32 i32) -> (i32)` |
| `B2Px` | func | 3293 | `(i32) -> (i32 i32)` |
| `AFIX` | func | 2734 | `(i32) -> (i32)` |
| `qukk` | func | 3276 | `(i32 i32) -> (i32 i32)` |
| `UGUt` | func | 2169 | `(i32 i32) -> ()` |
| `dBTa` | func | 2745 | `(i32) -> (i32)` |
| `Rxhy` | func | 2744 | `(i32) -> (i32)` |
| `Gxok` | func | 3030 | `(i32) -> (i32)` |
| `I00h` | func | 3269 | `(i32 i32 i32) -> (i32 i32)` |
| `icA6` | func | 906 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `XCnd` | func | 2718 | `(i32 i32 i32) -> (i32)` |
| `O4jl` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `EwbF` | func | 3291 | `(i32) -> (i32 i32)` |
| `eddt` | func | 1996 | `(i32 i32 i32 i32) -> (i32)` |
| `UVt7` | func | 720 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VgWc` | func | 2056 | `(i32) -> ()` |
| `NE3P` | func | 2833 | `() -> (i32)` |
| `OgRd` | func | 950 | `(i32 i32) -> (i32)` |
| `ufgu` | func | 966 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `MXkm` | func | 1440 | `(i32 i32 i32) -> (i32)` |
| `AsA8` | func | 2530 | `(i32 i32 i32 i32) -> ()` |
| `VGUr` | func | 2832 | `(i32 i32) -> ()` |
| `vjAZ` | func | 2721 | `(i32 i32) -> ()` |
| `RDeO` | func | 2716 | `(i32 i32) -> ()` |
| `Uvtg` | func | 2313 | `(i32) -> (i32)` |
| `VNpp` | func | 1193 | `(i32 i32) -> ()` |
| `Ew2K` | func | 2021 | `(i32 i32 f64 f64 f64) -> ()` |
| `SwNK` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `gB6y` | func | 949 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `PruM` | func | 2557 | `(i32 i32) -> (i32)` |
| `aJIb` | func | 1641 | `(i32 i32) -> (i32)` |
| `SJJi` | func | 3250 | `(i32 i32) -> ()` |
| `oCRM` | func | 1698 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `w0dD` | func | 2720 | `(i32 i32) -> ()` |
| `t8AV` | func | 1654 | `(i32 i32 i32) -> (i32)` |
| `kC6D` | func | 3394 | `(i32 i32 i32) -> ()` |
| `raag` | func | 1644 | `(i32 f64) -> (f64)` |
| `jmgi` | func | 2634 | `(i32) -> (i32)` |
| `OfHj` | func | 1710 | `(i32 i32) -> (i32)` |
| `bgut` | func | 2193 | `(i32 f64) -> (i32)` |
| `XD0A` | func | 2404 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tkJc` | func | 3294 | `(i32) -> (i32 i32)` |
| `daBZ` | func | 3479 | `() -> (i32)` |
| `z7h8` | func | 3281 | `(i32 i32) -> (i32 i32)` |
| `F2eM` | func | 1377 | `(i32) -> (i32)` |
| `Y4Kt` | func | 3243 | `(i32 i32 i32 i32) -> (i32)` |
| `CeS2` | func | 3089 | `(i32) -> (i32)` |
| `KyJa` | func | 2736 | `(i32 i32) -> (i32)` |
| `KK0o` | func | 1607 | `(i32 i32 i32 i32) -> (i32)` |
| `DSdW` | func | 3339 | `(i32 i32 i32) -> ()` |
| `oH8C` | func | 2725 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 798 · max 798
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3157168, `i32` = i32.const 3157828

## Functions

- 3,186 bodies · 4,423,652 code bytes · avg 1.4 KB
- instruction scan: 3,186 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 117 |
| <= 128 bytes | 268 |
| <= 256 bytes | 413 |
| <= 512 bytes | 752 |
| <= 1024 bytes | 647 |
| <= 2048 bytes | 454 |
| <= 4096 bytes | 194 |
| <= 8192 bytes | 103 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,395 | 90,226 | local.get×26570, i32.const×9946, i32.load×5687, local.set×4939, local.tee×4660 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 109,346 | 52,868 | local.get×14850, i32.const×6253, i32.add×3112, local.set×2988, i32.load×2960 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 137 | 64,844 | 29,414 | local.get×8555, i32.const×3701, local.set×1620, i32.add×1431, i32.load×1344 |
| 3 | `(i32 i32) -> ()` | 104 | 34,286 | 15,796 | local.get×4386, i32.const×1522, local.set×936, local.tee×840, i32.load×793 |
| 4 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,693 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,590 | 9,733 | local.get×2427, i32.load×1261, local.tee×1024, i32.const×947, end×688 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,353 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32 i32) -> ()` | 65 | 20,609 | 9,300 | local.get×2595, i32.const×1232, i32.load×535, local.tee×435, i32.add×428 |
| 11 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 21 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 23 | `(i32 i32 i32 i32) -> (i32)` | 157 | 40,565 | 18,645 | local.get×5291, i32.const×2082, local.set×1026, br_if×987, i32.load×978 |
| 24 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 212 | `(i32 i32) -> ()` | 10 | 36,927 | 17,839 | local.get×6330, i32.load×1749, i32.const×1315, end×1133, i32.add×1009 |
| 235 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 779 | `(i32 i32 i32 i32) -> ()` | 73 | 31,282 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1736 | `(i32 i32) -> (i32)` | 178 | 55,538 | 20,109 | local.get×6694, i32.const×2601, i64.store×1982, i64.const×1101, i64.load×1096 |
| 2184 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2847 | `(i32 i32) -> ()` | 404 | 144,253 | 64,823 | local.get×18594, i32.const×8104, local.set×3861, i32.load×3157, end×2814 |
| 3133 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3154 | `(i32 i32) -> ()` | 146 | 34,254 | 15,274 | local.get×4288, i32.const×1994, local.set×811, local.tee×743, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020289f0052-underwatermesh-020381f0042-underwatermesh-020389f0042-underwatermesh-020489f0053-underwatermesh-020581
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatSomeD2D2ArrayCubeD3..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 590,685 |
| `i32.const` | 248,186 |
| `local.tee` | 107,367 |
| `local.set` | 104,390 |
| `i32.load` | 102,317 |
| `i32.add` | 95,063 |
| `end` | 87,420 |
| `br_if` | 71,391 |
| `i32.store` | 50,699 |
| `block` | 41,034 |
| `i64.store` | 35,834 |
| `i64.const` | 35,143 |
| `if` | 33,513 |
| `call` | 32,824 |
| `i64.load` | 26,635 |
| `i32.sub` | 26,305 |
| `br` | 25,665 |
| `i32.eqz` | 21,915 |
| `i32.and` | 18,365 |
| `select` | 18,282 |
| `i32.shl` | 17,729 |
| `i32.load8_u` | 17,724 |
| `i32.ne` | 17,661 |
| `i32.eq` | 15,735 |
| `i32.store8` | 14,107 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,186/3,186 (degraded: 0)
