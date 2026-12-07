# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `c6caxy.bad429cd` · analyzed 2026-12-08T00:22:03+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.f98ecedce20eaa8aece8.wasm
> 5,179,712 bytes (4.9 MB) · sha256 `e26313c2422a941a…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,090,481 → 5,179,712 bytes (+89,231)
- defined functions 3,008 → 3,040
- code bytes 4,212,789 → 4,266,720
- data bytes 829,617 → 862,510
- name-section module id `511c6d7be44be7e4.11023` → `0c58b9fff2988487.11082`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: ` !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtarge`; `ES 1.00 programsthe shell's exclusiona context restored afte`; `HeadOrbHeadMesh_finsEyesPresentBottomHeadMesh_hairTailPonyta`; `line-batch-front-underwaterline-batch-instancecolour-underwa`; `mesh-000000403c2-underwatermesh-00000040801-underwatermesh-0`; `mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-0`
- removed embedded strings: `0123456789:;6789:;6789:;6789:;6789:;6789:;6789:;6789:;6789:;`; `EEEEEHHHHHHJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJ`; `HeadOrbHeadMesh_finsEyesHeadMesh_hairTailPonytailLegLeft|Att`; `attempted to take ownership of Rust value while it was borro`; `called `Option::unwrap()` on a `None` value==000102030405060`; `flip-cropOPACITY_RGBREFLECTION_OPPOSITE_ZROUGHNESSREFLECTION`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,040 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,266,720 (4.1 MB) |
| Total local variables | 32,776 |
| Instructions (scanable bodies) | 1,998,921 |
| Data segments / bytes | 4,178 / 862,510 |
| Element segments / entries | 1 / 752 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `0c58b9fff2988487.11082` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,599 | 187 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,101 | 3040 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,511 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,272,315 | 3040 |
| 11 | data | 896,279 | 4178 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `eUDF.Hjzq` | memory | `[128..14648]` |
| 0 | `eUDF.LZYr` | func | `(i32) -> (f64)` |
| 1 | `eUDF.mnLy` | func | `() -> (i32)` |
| 2 | `eUDF.TWnd` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `eUDF.tLo4` | func | `(i32) -> ()` |
| 4 | `eUDF.ERkt` | func | `(i32 i32) -> (i32)` |
| 5 | `eUDF.vh0B` | func | `(i32) -> (i32)` |
| 6 | `eUDF.FykX` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `eUDF.hXG4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `eUDF.hpZ2` | func | `(i32) -> (i32)` |
| 9 | `eUDF.ICKz` | func | `(i32 i32) -> ()` |
| 10 | `eUDF.RSpu` | func | `(i32 i32) -> ()` |
| 11 | `eUDF.vs8f` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `eUDF.Gg4I` | func | `(i32 i32) -> (i32)` |
| 13 | `eUDF.CnWU` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `eUDF.WieO` | func | `(i32) -> (i32)` |
| 15 | `eUDF.NopX` | func | `(i32 i32) -> (i32)` |
| 16 | `eUDF.X3Zh` | func | `(i32 i32) -> (i32)` |
| 17 | `eUDF.NTvS` | func | `(i32 i32) -> ()` |
| 18 | `eUDF.hCvl` | func | `(i32) -> (i32)` |
| 19 | `eUDF.nFay` | func | `(i32) -> (i32)` |
| 20 | `eUDF.oh1d` | func | `(i32) -> (i32)` |
| 21 | `eUDF.pija` | func | `(i32) -> ()` |
| 22 | `eUDF.XWDa` | func | `(i32 i32) -> ()` |
| 23 | `eUDF.gPnJ` | func | `(i32 i32) -> ()` |
| 24 | `eUDF.viz9` | func | `(i32 i32) -> (i32)` |
| 25 | `eUDF.HYiu` | func | `(i32 i32 i32) -> (i32)` |
| 26 | `eUDF.BLNB` | func | `(i32) -> (i32)` |
| 27 | `eUDF.xGTS` | func | `() -> (f64)` |
| 28 | `eUDF.YTFz` | func | `(i32 i32) -> ()` |
| 29 | `eUDF.n5p3` | func | `(i32) -> (i32)` |
| 30 | `eUDF.wnH2` | func | `(i32) -> (i32)` |
| 31 | `eUDF.Q00t` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `eUDF.ylR3` | func | `(i32) -> (i32)` |
| 33 | `eUDF.OO0R` | func | `(i32) -> (i32)` |
| 34 | `eUDF.G67P` | func | `(i32) -> (i32)` |
| 35 | `eUDF.cjqJ` | func | `(i32 i32) -> (i32)` |
| 36 | `eUDF.tKSS` | func | `(i32 i32 i32 i32) -> ()` |
| 37 | `eUDF.ogbJ` | func | `(i32) -> (i32)` |
| 38 | `eUDF.pVwl` | func | `(i32 i32) -> ()` |
| 39 | `eUDF.PBLz` | func | `(i32 i32) -> (i32)` |
| 40 | `eUDF.tpCw` | func | `(i32 i32 i32 i32) -> ()` |
| 41 | `eUDF.ueG6` | func | `(i32) -> (i32)` |
| 42 | `eUDF.U5St` | func | `(i32 i32 i32 i32) -> ()` |
| 43 | `eUDF.xjyz` | func | `(i32) -> (i32)` |
| 44 | `eUDF.QVsB` | func | `(i32 i32 i32 i32) -> ()` |
| 45 | `eUDF.EfVQ` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `eUDF.aP4X` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 47 | `eUDF.soSv` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 48 | `eUDF.ZMnx` | func | `(i32) -> ()` |
| 49 | `eUDF.WdeJ` | func | `(i32 i32 i32) -> ()` |
| 50 | `eUDF.WaaO` | func | `(i32 i32 i32) -> ()` |
| 51 | `eUDF.dSDy` | func | `(i32 i32 i32) -> ()` |
| 52 | `eUDF.RlC2` | func | `(i32 i32) -> ()` |
| 53 | `eUDF.ALTD` | func | `(i32 i32) -> ()` |
| 54 | `eUDF.VfOC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `eUDF.RJfT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `eUDF.cWTH` | func | `(i32 f32 f32) -> ()` |
| 57 | `eUDF.tKaA` | func | `(i32 f32 f32) -> ()` |
| 58 | `eUDF.KsYp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `eUDF.qMAL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `eUDF.OKiH` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `eUDF.O8wL` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `eUDF.uJQx` | func | `(i32 i32 i32) -> ()` |
| 63 | `eUDF.i3DD` | func | `(i32 i32 i32) -> ()` |
| 64 | `eUDF.Q3zz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `eUDF.o1UF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `eUDF.r9w6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `eUDF.qUSJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 68 | `eUDF.OnE6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `eUDF.a6fC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `eUDF.d6nR` | func | `(i32) -> (i32)` |
| 71 | `eUDF.g5Oo` | func | `(i32) -> ()` |
| 72 | `eUDF.YarF` | func | `(i32) -> (i32)` |
| 73 | `eUDF.iQzL` | func | `(i32 i32) -> (i32)` |
| 74 | `eUDF.aOp4` | func | `(i32 i32 i32) -> (i32)` |
| 75 | `eUDF.nOK9` | func | `(i32 i32 i32) -> ()` |
| 76 | `eUDF.Wg25` | func | `(i32 i32 i32 i32) -> (i32)` |
| 77 | `eUDF.KAFu` | func | `() -> (f64)` |
| 78 | `eUDF.yjWu` | func | `() -> (f64)` |
| 79 | `eUDF.QYYY` | func | `(i32 i32) -> ()` |
| 80 | `eUDF.kqlI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 81 | `eUDF.dF08` | func | `(i32 i32 i32) -> ()` |
| 82 | `eUDF.AyT7` | func | `(i32 i32 i32) -> ()` |
| 83 | `eUDF.KoJr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `eUDF.rR5Q` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `eUDF.E1RY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `eUDF.Uixx` | func | `(i32 i32) -> ()` |
| 87 | `eUDF.pBgj` | func | `(i32 i32) -> ()` |
| 88 | `eUDF.VAus` | func | `(i32) -> (i32)` |
| 89 | `eUDF.hWyu` | func | `(i32 i32) -> ()` |
| 90 | `eUDF.cpvH` | func | `(i32 i32) -> ()` |
| 91 | `eUDF.DY5Y` | func | `(i32 i32 i32) -> ()` |
| 92 | `eUDF.MAfS` | func | `(i32 i32 i32) -> ()` |
| 93 | `eUDF.XcRq` | func | `(i32) -> (i32)` |
| 94 | `eUDF.ZRh1` | func | `(i32) -> (i32)` |
| 95 | `eUDF.PtZZ` | func | `(i32 i32) -> (i32)` |
| 96 | `eUDF.cbce` | func | `(i32 i32) -> (i32)` |
| 97 | `eUDF.l00v` | func | `(i32 i32) -> ()` |
| 98 | `eUDF.A5Es` | func | `(i32 i32) -> ()` |
| 99 | `eUDF.MToX` | func | `(i32 i32 i32) -> ()` |
| 100 | `eUDF.UBc1` | func | `(i32 i32 i32) -> ()` |
| 101 | `eUDF.oU4H` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `eUDF.Ow0d` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `eUDF.bbAF` | func | `(i32 i32 f32) -> ()` |
| 104 | `eUDF.SMqB` | func | `(i32 i32 f32) -> ()` |
| 105 | `eUDF.ZcWm` | func | `(i32 i32 i32) -> ()` |
| 106 | `eUDF.GAmt` | func | `(i32 i32 i32) -> ()` |
| 107 | `eUDF.gfGn` | func | `(i32 i32 i32) -> ()` |
| 108 | `eUDF.aFcq` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `eUDF.WJ1S` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `eUDF.jB7z` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `eUDF.ZpQp` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `eUDF.IYXk` | func | `(i32 i32) -> ()` |
| 113 | `eUDF.muWx` | func | `(i32 i32) -> ()` |
| 114 | `eUDF.zzUO` | func | `(i32 i32) -> ()` |
| 115 | `eUDF.iAkY` | func | `(i32 i32) -> ()` |
| 116 | `eUDF.kUEZ` | func | `(i32) -> (i32)` |
| 117 | `eUDF.glRl` | func | `(i32) -> (i32)` |
| 118 | `eUDF.rWhN` | func | `(i32) -> (i32)` |
| 119 | `eUDF.lPjG` | func | `(i32) -> (i32)` |
| 120 | `eUDF.ckGG` | func | `(i32 i32) -> ()` |
| 121 | `eUDF.ANJm` | func | `(i32 i32) -> ()` |
| 122 | `eUDF.OmKQ` | func | `(i32 i32) -> ()` |
| 123 | `eUDF.eIr5` | func | `(i32 i32) -> ()` |
| 124 | `eUDF.MMNi` | func | `(i32 i32) -> ()` |
| 125 | `eUDF.fX2G` | func | `(i32 i32) -> ()` |
| 126 | `eUDF.IYVa` | func | `(i32 i32) -> (i32)` |
| 127 | `eUDF.HEhQ` | func | `(i32 i32) -> (i32)` |
| 128 | `eUDF.lLds` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `eUDF.cdBF` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `eUDF.OLr9` | func | `(i32 i32) -> ()` |
| 131 | `eUDF.rIxx` | func | `(i32 i32) -> ()` |
| 132 | `eUDF.Cio9` | func | `(i32) -> (i32)` |
| 133 | `eUDF.vR63` | func | `(i32) -> (i32)` |
| 134 | `eUDF.qVYF` | func | `(i32) -> (i32)` |
| 135 | `eUDF.pI9v` | func | `(i32 i32) -> ()` |
| 136 | `eUDF.rKUw` | func | `(i32 i32) -> ()` |
| 137 | `eUDF.cC6c` | func | `(i32 i32 i32) -> ()` |
| 138 | `eUDF.Fzsd` | func | `(i32 i32 i32) -> ()` |
| 139 | `eUDF.GDlP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `eUDF.JSEA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `eUDF.Xbxr` | func | `(i32 i32) -> ()` |
| 142 | `eUDF.a2CT` | func | `(i32 i32 i32) -> ()` |
| 143 | `eUDF.sqFd` | func | `(i32 i32 i32) -> ()` |
| 144 | `eUDF.Sgn4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `eUDF.LxBe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `eUDF.THYQ` | func | `(i32 i32 i32) -> ()` |
| 147 | `eUDF.tR7f` | func | `(i32 i32 i32) -> ()` |
| 148 | `eUDF.uz55` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `eUDF.UIZi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `eUDF.NXeD` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `eUDF.KSuA` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `eUDF.s23F` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `eUDF.zLjC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 154 | `eUDF.A7Sd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `eUDF.UsRt` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `eUDF.Hy9j` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `eUDF.p9mY` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `eUDF.ACuE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `eUDF.QWEk` | func | `(i32) -> (i32)` |
| 160 | `eUDF.Lonw` | func | `(i32) -> (i32)` |
| 161 | `eUDF.djVu` | func | `(i32) -> (i32)` |
| 162 | `eUDF.d0Ma` | func | `(i32) -> (i32)` |
| 163 | `eUDF.EnI7` | func | `() -> (i32)` |
| 164 | `eUDF.BMX9` | func | `() -> (i32)` |
| 165 | `eUDF.cT79` | func | `() -> (i32)` |
| 166 | `eUDF.GX5H` | func | `() -> (i32)` |
| 167 | `eUDF.fU9b` | func | `(i32 i32) -> (i32)` |
| 168 | `eUDF.Xdxf` | func | `(i32) -> ()` |
| 169 | `eUDF.YQaV` | func | `(i32 i32) -> (i32)` |
| 170 | `eUDF.VZlU` | func | `(i32) -> (i32)` |
| 171 | `eUDF.x7sD` | func | `(i32) -> (i32)` |
| 172 | `eUDF.w6yv` | func | `(i32 i32) -> ()` |
| 173 | `eUDF.XNnu` | func | `(i32) -> (i32)` |
| 174 | `eUDF.dnS3` | func | `(i32 i32) -> ()` |
| 175 | `eUDF.cxyy` | func | `(i32) -> (i32)` |
| 176 | `eUDF.nGQl` | func | `(i32) -> (i32)` |
| 177 | `eUDF.pF0o` | func | `(i32) -> ()` |
| 178 | `eUDF.Pvbr` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `eUDF.wqEr` | func | `(i32) -> (i32)` |
| 180 | `eUDF.Zf7n` | func | `(i32) -> (i32)` |
| 181 | `eUDF.GdJU` | func | `(i32 i32) -> (i32)` |
| 182 | `eUDF.icnB` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `eUDF.xCn0` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `eUDF.vxRM` | func | `(i32) -> (i32)` |
| 185 | `eUDF.bIOw` | func | `(i32) -> (i32)` |
| 186 | `eUDF.TRzk` | func | `(i32) -> (i32)` |
| 187 | `eUDF.rBmC` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `eUDF.IyWk` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `eUDF.KRmz` | func | `(i32 i32) -> ()` |
| 190 | `eUDF.VFXf` | func | `(i32 i32 i32) -> ()` |
| 191 | `eUDF.wE57` | func | `(i32 i32) -> ()` |
| 192 | `eUDF.djhQ` | func | `(i32 i32 i32) -> ()` |
| 193 | `eUDF.jJHP` | func | `(i32 i32) -> ()` |
| 194 | `eUDF.Asfh` | func | `(i32 i32) -> ()` |
| 195 | `eUDF.tkNw` | func | `(i32) -> (i32)` |
| 196 | `eUDF.ACZB` | func | `(i32 i32) -> (i32)` |
| 197 | `eUDF.sSsm` | func | `(i32) -> ()` |
| 198 | `eUDF.kDwv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `eUDF.Ms8x` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `eUDF.ajl4` | func | `(i32 i32) -> ()` |
| 201 | `eUDF.G9Yn` | func | `(i32 i32) -> ()` |
| 202 | `eUDF.AUuJ` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `eUDF.Rvbb` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `eUDF.wFrA` | func | `(i32 f32) -> ()` |
| 205 | `eUDF.MUvh` | func | `(i32 f32) -> ()` |
| 206 | `eUDF.JlP9` | func | `(i32 i32) -> ()` |
| 207 | `eUDF.UEE0` | func | `(i32 i32) -> ()` |
| 208 | `eUDF.WdQW` | func | `(i32) -> (i32)` |
| 209 | `eUDF.wxbV` | func | `(i32) -> (i32)` |
| 210 | `eUDF.mwFb` | func | `(i32) -> (i32)` |
| 211 | `eUDF.ZanK` | func | `(i32) -> (i32)` |
| 212 | `eUDF.l7QK` | func | `(i32 i32 i32) -> ()` |
| 213 | `eUDF.Fru9` | func | `(i32 i32 i32) -> ()` |
| 214 | `eUDF.pc4D` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `eUDF.CVKO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `eUDF.XaTG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `eUDF.pLgU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `eUDF.zsHh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `eUDF.qrni` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `eUDF.CeGx` | func | `(i32 i32) -> ()` |
| 221 | `eUDF.ZS8n` | func | `(i32 i32) -> ()` |
| 222 | `eUDF.hpAi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `eUDF.DROk` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `eUDF.x0zC` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `eUDF.IY8y` | func | `(i32 i32) -> ()` |
| 226 | `eUDF.YUOK` | func | `(i32 i32) -> ()` |
| 227 | `eUDF.AJTk` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `eUDF.zGa6` | func | `(i32) -> (i32)` |
| 229 | `eUDF.jO8N` | func | `(i32) -> (i32)` |
| 230 | `eUDF.WJHB` | func | `(i32 i32) -> ()` |
| 231 | `eUDF.VzI0` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `eUDF.eYFl` | func | `(i32 i32) -> ()` |
| 233 | `eUDF.RRNo` | func | `(i32 i32) -> ()` |
| 234 | `eUDF.y4IC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `eUDF.XzSs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `eUDF.Eq03` | func | `(i32 i32 i32) -> ()` |
| 237 | `eUDF.NkMZ` | func | `(i32 i32 i32) -> ()` |
| 238 | `eUDF.aqAK` | func | `(i32 i32) -> ()` |
| 239 | `eUDF.bakk` | func | `(i32 i32) -> ()` |
| 240 | `eUDF.B2at` | func | `(i32 i32) -> ()` |
| 241 | `eUDF.iYpC` | func | `(i32 i32) -> ()` |
| 242 | `eUDF.DtxB` | func | `(i32 i32) -> ()` |
| 243 | `eUDF.mqv3` | func | `(i32 i32) -> ()` |
| 244 | `eUDF.dw4M` | func | `(i32 f32 f32) -> ()` |
| 245 | `eUDF.U2vl` | func | `(i32 f32 f32) -> ()` |
| 246 | `eUDF.DXnR` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `eUDF.JOQD` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `eUDF.scNg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `eUDF.y4NR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `eUDF.kkVW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `eUDF.v3Ln` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `eUDF.Peea` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `eUDF.qrmJ` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `eUDF.pNGp` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `eUDF.dPWR` | func | `(i32) -> ()` |
| 256 | `eUDF.lF6C` | func | `(i32 i32) -> ()` |
| 257 | `eUDF.fiCH` | func | `(i32 i32) -> ()` |
| 258 | `eUDF.tBEo` | func | `(i32 i32) -> ()` |
| 259 | `eUDF.ZZLZ` | func | `(i32 i32) -> ()` |
| 260 | `eUDF.Umig` | func | `(i32 i32) -> ()` |
| 261 | `eUDF.owxm` | func | `(i32 i32) -> ()` |
| 262 | `eUDF.R0gf` | func | `(i32 i32) -> ()` |
| 263 | `eUDF.kgkO` | func | `(i32 i32) -> ()` |
| 264 | `eUDF.NNdB` | func | `(i32) -> (i32)` |
| 265 | `eUDF.r2QL` | func | `(i32) -> (i32)` |
| 266 | `eUDF.k4QC` | func | `(i32) -> (i32)` |
| 267 | `eUDF.tmXY` | func | `(i32) -> (i32)` |
| 268 | `eUDF.sp0p` | func | `(i32) -> ()` |
| 269 | `eUDF.mvkU` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `eUDF.KcxG` | func | `(i32) -> ()` |
| 271 | `eUDF.aokD` | func | `(i32) -> (i32)` |
| 272 | `eUDF.sCbh` | func | `(i32) -> (i32)` |
| 273 | `eUDF.LGSD` | func | `(i32 i32) -> ()` |
| 274 | `eUDF.Wcnb` | func | `(i32) -> ()` |
| 275 | `eUDF.rSF9` | func | `(i32 i32) -> ()` |
| 276 | `eUDF.Yn8Z` | func | `(i32) -> (i32)` |
| 277 | `eUDF.zIyM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `eUDF.YtOV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `eUDF.oSk1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `eUDF.eCsB` | func | `(i32 i32) -> (i32)` |
| 281 | `eUDF.qlOP` | func | `(i32 i32) -> (i32)` |
| 282 | `eUDF.E7gh` | func | `(i32 i32) -> (i32)` |
| 283 | `eUDF.UCN9` | func | `(f64) -> (i32)` |
| 284 | `eUDF.cB41` | func | `(i32 i32) -> (i32)` |
| 285 | `eUDF.W9HP` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `j8De` | func | 1535 | `(i32 i32 i32 i32) -> (i32)` |
| `gooD` | func | 3125 | `(i32 i32) -> (i32 i32)` |
| `XIuE` | func | 2577 | `(i32) -> (i32)` |
| `jb3s` | func | 1203 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zOCh` | func | 3135 | `(i32) -> (i32 i32)` |
| `wtFu` | func | 939 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bq5K` | func | 2889 | `(i32) -> (i32)` |
| `GbF7` | func | 1456 | `(i32 i32) -> (i32)` |
| `rs9S` | func | 2588 | `(i32 i32) -> ()` |
| `kgbj` | func | 1876 | `() -> (i32)` |
| `t4m1` | func | 1490 | `() -> (i32)` |
| `uNC9` | func | 2923 | `(i32) -> ()` |
| `fGts` | func | 3316 | `() -> (i32)` |
| `nQXp` | func | 1643 | `(i32 i32) -> ()` |
| `aKe4` | func | 3242 | `(i32) -> ()` |
| `DUCh` | func | 1319 | `(i32) -> (i32)` |
| `z6rI` | func | 2021 | `(i32) -> (i32)` |
| `gNTX` | func | 3096 | `(i32 i32 i32 i32) -> (i32)` |
| `aOAG` | func | 578 | `(i32 i32 i32) -> (i32)` |
| `UAop` | func | 2698 | `() -> (i32)` |
| `lJl5` | func | 2902 | `(i32) -> (i32)` |
| `JAKe` | func | 2613 | `(i32) -> (i32)` |
| `pbUw` | func | 1899 | `(i32 i32 i32 i32) -> (i32)` |
| `Fdnj` | func | 1283 | `(i32 i32) -> (i32)` |
| `FZVp` | func | 2912 | `(i32) -> (i32)` |
| `VqF8` | func | 2945 | `(i32) -> (i32)` |
| `UTDR` | func | 3150 | `() -> (i32 i32)` |
| `KRdN` | func | 3139 | `(i32) -> (i32 i32)` |
| `SMiq` | func | 2580 | `(i32) -> (i32)` |
| `IAIR` | func | 1494 | `(i32) -> (i32)` |
| `LATb` | func | 2273 | `(i32 i32) -> (i32)` |
| `Kx4F` | func | 2578 | `(i32) -> (i32)` |
| `pBly` | func | 3130 | `(i32 i32) -> (i32 i32)` |
| `URHA` | func | 1580 | `(i32 i32 i32) -> (i32)` |
| `kpI5` | func | 608 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SCuV` | func | 2882 | `(i32) -> (i32)` |
| `QHKF` | func | 1924 | `(i32 i32 f64 f64 f64) -> ()` |
| `iMvh` | func | 3243 | `() -> ()` |
| `mNC7` | func | 2614 | `(i32) -> (i32)` |
| `rQnv` | func | 2357 | `(i32 i32) -> ()` |
| `Eh7I` | func | 2574 | `(i32) -> (i32)` |
| `urqw` | func | 2440 | `(i32 i32) -> (i32)` |
| `Wiby` | func | 1438 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `tK5J` | func | 1514 | `(i32 i32 i32 i32) -> ()` |
| `k4wF` | func | 2658 | `(i32) -> ()` |
| `Q55D` | func | 2558 | `(i32 i32) -> ()` |
| `L9I5` | func | 1532 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qTfU` | func | 3128 | `(i32 i32) -> (i32 i32)` |
| `H8eq` | func | 3251 | `(i32) -> ()` |
| `jWxU` | func | 1813 | `(i32 i32) -> (i32)` |
| `OvZU` | func | 3180 | `(i32 i32) -> ()` |
| `ppu4` | func | 2589 | `(i32) -> ()` |
| `Xzj9` | func | 2483 | `(i32 i32 i32 i32) -> (i32)` |
| `hXDI` | func | 2777 | `(i32 i32) -> ()` |
| `KfNs` | func | 2573 | `(i32) -> (i32)` |
| `rjlw` | func | 2434 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qiBp` | func | 1327 | `(i32) -> (i32)` |
| `UpCs` | func | 2060 | `(i32 i32) -> ()` |
| `WYiY` | func | 3127 | `(i32 i32) -> (i32 i32)` |
| `dICI` | func | 2527 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `njPh` | func | 2204 | `(i32) -> (i32)` |
| `AYB2` | func | 912 | `(i32 i32) -> (i32)` |
| `xtGR` | func | 2581 | `(i32) -> (i32)` |
| `nsCm` | func | 3136 | `(i32) -> (i32 i32)` |
| `A3ws` | func | 1253 | `(i32 i32 i32 i32) -> (i32)` |
| `aPN1` | func | 1756 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `p2X7` | func | 2697 | `(i32 i32) -> ()` |
| `aRqe` | func | 1950 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `IjM1` | func | 2529 | `(i32) -> (i32)` |
| `wEBA` | func | 2644 | `(i32 i32) -> ()` |
| `omMQ` | func | 2022 | `(i32 i32 i32 i32) -> ()` |
| `bS2H` | func | 2612 | `(i32) -> (i32)` |
| `EKKE` | global | 1 | `` |
| `uSG9` | func | 1432 | `(i32 f64 f64) -> (i32)` |
| `UXvW` | func | 1647 | `(i32 f64 f64 f64) -> (i32)` |
| `TUFq` | func | 1866 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TSGX` | func | 2087 | `(i32 f64) -> (i32)` |
| `jRr9` | func | 1794 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XI7Y` | func | 2510 | `(i32) -> (i32)` |
| `Uo9f` | func | 1304 | `(i32 i32 i32) -> ()` |
| `vfF0` | func | 684 | `(i32 i32) -> (i32)` |
| `I2yh` | func | 2593 | `(i32 i32) -> ()` |
| `bg1U` | func | 1570 | `(i32 f64) -> (f64)` |
| `gRJV` | func | 1367 | `(i32 i32) -> (i32)` |
| `rTJr` | func | 1485 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `FNFo` | func | 3289 | `() -> (f64)` |
| `Mxiu` | func | 1383 | `(i32 i32 i32) -> (i32)` |
| `ndQq` | func | 2603 | `(i32) -> (i32)` |
| `QUpe` | global | 2 | `` |
| `vL9G` | func | 757 | `(i32 i32 i32 i32) -> (i32)` |
| `Dk9F` | func | 3149 | `() -> (i32 i32)` |
| `GF3h` | func | 434 | `(i32 f64 i32) -> (i32)` |
| `R7xu` | func | 697 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `OTQr` | func | 3121 | `(i32 i32 i32) -> (i32 i32)` |
| `NzEz` | func | 3294 | `(i32) -> ()` |
| `QdJp` | func | 1932 | `(i32 i32) -> ()` |
| `Belh` | func | 721 | `(i32) -> (i32)` |
| `afNw` | func | 2572 | `(i32) -> (f64)` |
| `XJW9` | func | 1138 | `(i32 i32) -> (i32)` |
| `DY5Z` | func | 3102 | `(i32 i32) -> ()` |
| `QDih` | func | 3235 | `(i32 i32 i32) -> ()` |
| `aHJ2` | func | 2765 | `(i32 i32) -> ()` |
| `mVKr` | func | 3138 | `(i32) -> (i32 i32)` |
| `Lszr` | func | 781 | `(i32 i32 i32) -> (i32)` |
| `ZLUi` | func | 1715 | `(i32) -> ()` |
| `bpr8` | func | 2358 | `(i32 f64) -> (i32)` |
| `ugI5` | func | 3069 | `() -> ()` |
| `jwNo` | func | 2659 | `() -> (i32)` |
| `SjXp` | func | 3315 | `() -> (i32)` |
| `tNFR` | func | 641 | `(i32 i32) -> (i32)` |
| `Fzy4` | func | 2576 | `(i32) -> (i32)` |
| `OngA` | func | 3171 | `(i32 i32 i32 i32) -> ()` |
| `fsR0` | func | 1303 | `(i32 i32 i32) -> (i32)` |
| `bGP4` | func | 2299 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c4rd` | func | 3131 | `(i32 i32) -> (i32 i32)` |
| `PT0f` | func | 2005 | `(i32) -> (i32)` |
| `Mvfi` | func | 875 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TDlZ` | func | 3129 | `(i32 i32) -> (i32 i32)` |
| `VYwv` | func | 2149 | `(i32 i32) -> (i32)` |
| `ogIp` | func | 1252 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `WvJQ` | func | 931 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `A42K` | func | 3293 | `(i32) -> (i32)` |
| `UxYP` | func | 1601 | `(i32 i32 i32 i32) -> (i32)` |
| `Ahw1` | func | 1686 | `(i32 i32 i32 i32) -> (i32)` |
| `hatm` | func | 1541 | `(i32 i32) -> (i32)` |
| `bWy8` | func | 3137 | `(i32) -> (i32 i32)` |
| `Vehx` | func | 1567 | `(i32 i32) -> (i32)` |
| `qGfy` | func | 1139 | `(i32 i32) -> ()` |
| `jdvn` | func | 3120 | `(i32 i32 i32) -> (i32 i32)` |
| `Neod` | func | 3207 | `() -> (i32)` |
| `VRhV` | func | 3090 | `(i32 i32) -> (i32)` |
| `swCC` | func | 3138 | `(i32) -> (i32 i32)` |
| `wVGP` | func | 3126 | `(i32 i32) -> (i32 i32)` |
| `OLIG` | func | 1364 | `(i32) -> ()` |
| `qcDK` | func | 1943 | `(i32 i32) -> (i32)` |
| `Y3sM` | func | 1341 | `(i32 i32) -> (i32)` |
| `fboX` | func | 1881 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `CzL5` | func | 1631 | `(i32 i32) -> (i32)` |
| `Ic84` | func | 911 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `VfcW` | func | 1799 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Q92N` | func | 2388 | `(i32 i32) -> ()` |
| `VvBx` | func | 3179 | `(i32 i32 i32) -> ()` |
| `MCb0` | func | 2677 | `(i32) -> ()` |
| `CoS5` | func | 1258 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `RRKH` | func | 1554 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `l6nu` | func | 2575 | `(i32) -> (i32)` |
| `rn5F` | func | 1958 | `(i32) -> ()` |
| `zEir` | func | 2579 | `(i32) -> (i32)` |
| `IXYg` | func | 2439 | `(i32 i32) -> (i32)` |
| `BVx6` | func | 2416 | `(i32 i32 i32 i32) -> ()` |
| `jGbk` | func | 2230 | `(i32 f64) -> (i32)` |
| `Zl0Z` | func | 2441 | `(i32 i32) -> (i32)` |
| `xuKX` | func | 2594 | `(i32) -> (i32)` |
| `rGtC` | func | 2592 | `(i32) -> (i32)` |
| `rubZ` | func | 2604 | `(i32 i32) -> (i32)` |
| `dwO0` | func | 719 | `(f64) -> (f64)` |
| `FymU` | func | 2104 | `(i32 f64 f64 f64) -> (i32)` |
| `dHKG` | func | 731 | `(i32 i32) -> (i32)` |
| `vEGD` | func | 2471 | `(i32 i32) -> (i32)` |
| `rpun` | func | 3148 | `() -> (i32 i32)` |
| `BARZ` | func | 1566 | `(i32 i32) -> (i32)` |
| `PvoZ` | func | 1431 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ZsH5` | func | 2242 | `(i32 i32) -> (i32)` |
| `pQME` | func | 2605 | `(i32 i32) -> (i32)` |
| `SZZN` | func | 2442 | `(i32 i32) -> (i32)` |
| `TlLd` | func | 2591 | `(i32) -> (i32)` |
| `lC9V` | func | 2123 | `(i32 i32) -> ()` |
| `lhmR` | func | 2559 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 753 · max 753
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2081776, `i32` = i32.const 2082420

## Functions

- 3,040 bodies · 4,266,720 code bytes · avg 1.4 KB
- instruction scan: 3,040 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 103 |
| <= 128 bytes | 261 |
| <= 256 bytes | 389 |
| <= 512 bytes | 726 |
| <= 1024 bytes | 611 |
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
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 127 | 20,003 | 8,945 | local.get×2512, i32.const×1123, local.set×437, local.tee×384, i32.load×384 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,152 | 8,967 | local.get×2799, i32.const×1004, local.set×576, i32.load×450, i32.add×439 |
| 19 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,349 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 27 | `(i32 i32 i32 i32) -> (i32)` | 59 | 23,651 | 10,988 | local.get×3007, i32.const×1424, i32.load×630, i32.add×618, local.set×589 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 213 | `(i32 i32) -> ()` | 10 | 34,011 | 16,418 | local.get×5815, i32.load×1598, i32.const×1231, end×1038, i32.add×930 |
| 235 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 750 | `(i32 i32 i32 i32) -> ()` | 73 | 31,255 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1657 | `(i32 i32) -> (i32)` | 180 | 55,659 | 20,117 | local.get×6700, i32.const×2595, i64.store×1989, i64.load×1104, i64.const×1100 |
| 2092 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2718 | `(i32 i32) -> ()` | 404 | 143,923 | 64,598 | local.get×18532, i32.const×8072, local.set×3851, i32.load×3148, end×2806 |
| 2992 | `(i32 i32 i32 i32) -> ()` | 135 | 27,242 | 12,381 | local.get×3655, i32.const×1375, local.tee×635, br_if×594, local.set×578 |
| 3011 | `(i32 i32) -> ()` | 146 | 34,551 | 15,350 | local.get×4314, i32.const×2003, local.set×815, local.tee×745, i32.add×693 |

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
| `local.get` | 570,125 |
| `i32.const` | 238,866 |
| `local.tee` | 103,884 |
| `local.set` | 100,622 |
| `i32.load` | 99,083 |
| `i32.add` | 91,638 |
| `end` | 84,183 |
| `br_if` | 68,845 |
| `i32.store` | 48,981 |
| `block` | 39,648 |
| `i64.store` | 34,163 |
| `i64.const` | 33,975 |
| `if` | 32,214 |
| `call` | 31,195 |
| `i32.sub` | 25,549 |
| `i64.load` | 25,170 |
| `br` | 24,881 |
| `i32.eqz` | 20,937 |
| `i32.and` | 17,711 |
| `select` | 17,383 |
| `i32.shl` | 17,286 |
| `i32.ne` | 16,904 |
| `i32.load8_u` | 16,681 |
| `i32.eq` | 15,159 |
| `i32.store8` | 13,493 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,040/3,040 (degraded: 0)
