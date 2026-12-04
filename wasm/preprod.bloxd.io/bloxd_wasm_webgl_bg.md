# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `tjvbl.ddc90569` · analyzed 2026-12-05T01:40:29+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.6394f0109f28464a56f7.wasm
> 5,870,844 bytes (5.6 MB) · sha256 `7d0a81ac3c6904bb…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,865,658 → 5,870,844 bytes (+5,186)
- defined functions 3,083 → 3,084
- code bytes 4,281,389 → 4,283,329
- data bytes 1,531,360 → 1,534,586
- name-section module id `4aea159207b98487.11390` → `2b0554e0b2954f32.11391`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `HeadOrbHeadMesh_finsEyesHeadMesh_hairTailPonytailLegLeft|Att`; `animation.cosmetic.bubbles_eyesanimation.cosmetic.bubbles_ta`
- removed embedded strings: `    MeshIo_mesh_007c8000053_x input_x = MeshIo_mesh_007c8000`; `    MeshIo_mesh_007c8020073_x input_x = MeshIo_mesh_007c8020`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,084 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,283,329 (4.1 MB) |
| Total local variables | 32,982 |
| Instructions (scanable bodies) | 2,005,767 |
| Data segments / bytes | 4,440 / 1,534,586 |
| Element segments / entries | 1 / 771 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `2b0554e0b2954f32.11391` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,609 | 188 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,146 | 3084 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,549 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,288,994 | 3084 |
| 11 | data | 1,570,423 | 4440 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `WwuO.mkdB` | memory | `[128..14648]` |
| 0 | `WwuO.fuRh` | func | `(i32) -> (f64)` |
| 1 | `WwuO.Tr0K` | func | `() -> (i32)` |
| 2 | `WwuO.pF99` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `WwuO.tNh2` | func | `(i32) -> ()` |
| 4 | `WwuO.Yuh3` | func | `(i32 i32) -> (i32)` |
| 5 | `WwuO.RgOu` | func | `(i32) -> (i32)` |
| 6 | `WwuO.wDZ9` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `WwuO.nbUU` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `WwuO.PkBP` | func | `(i32) -> (i32)` |
| 9 | `WwuO.lEEn` | func | `(i32 i32) -> ()` |
| 10 | `WwuO.H45g` | func | `(i32 i32) -> ()` |
| 11 | `WwuO.on9H` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `WwuO.rCnI` | func | `(i32 i32) -> (i32)` |
| 13 | `WwuO.OIKu` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `WwuO.ei0Y` | func | `(i32) -> (i32)` |
| 15 | `WwuO.ZcpV` | func | `(i32 i32) -> (i32)` |
| 16 | `WwuO.ts4S` | func | `(i32 i32) -> (i32)` |
| 17 | `WwuO.gK49` | func | `(i32 i32) -> ()` |
| 18 | `WwuO.kJCa` | func | `(i32) -> (i32)` |
| 19 | `WwuO.MENu` | func | `(i32) -> (i32)` |
| 20 | `WwuO.Yi6a` | func | `(i32) -> (i32)` |
| 21 | `WwuO.d4US` | func | `(i32) -> ()` |
| 22 | `WwuO.mWjb` | func | `(i32 i32) -> ()` |
| 23 | `WwuO.SreZ` | func | `(i32 i32) -> ()` |
| 24 | `WwuO.da5V` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `WwuO.IEyZ` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `WwuO.JGjF` | func | `(i32 i32) -> (i32)` |
| 27 | `WwuO.URLn` | func | `(i32 i32) -> ()` |
| 28 | `WwuO.nxHZ` | func | `(i32 i32) -> (i32)` |
| 29 | `WwuO.jjZY` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `WwuO.cWQF` | func | `(i32) -> (i32)` |
| 31 | `WwuO.DKpo` | func | `() -> (f64)` |
| 32 | `WwuO.scLV` | func | `(i32 i32) -> ()` |
| 33 | `WwuO.tiY7` | func | `(i32) -> ()` |
| 34 | `WwuO.JLPK` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `WwuO.GCnK` | func | `(i32) -> (i32)` |
| 36 | `WwuO.IJeV` | func | `(i32) -> (i32)` |
| 37 | `WwuO.ZhlG` | func | `(i32) -> (i32)` |
| 38 | `WwuO.kZN1` | func | `(i32 i32) -> (i32)` |
| 39 | `WwuO.rArO` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `WwuO.Ho9o` | func | `(i32) -> (i32)` |
| 41 | `WwuO.U3ac` | func | `(i32 i32) -> ()` |
| 42 | `WwuO.DA0w` | func | `(i32 i32) -> (i32)` |
| 43 | `WwuO.NgVK` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `WwuO.oBs7` | func | `(i32) -> (i32)` |
| 45 | `WwuO.JkvR` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `WwuO.wjWL` | func | `(i32) -> (i32)` |
| 47 | `WwuO.zXy8` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `WwuO.dRhu` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `WwuO.LuFq` | func | `(i32 i32 i32) -> ()` |
| 50 | `WwuO.e4jp` | func | `(i32 i32 i32) -> ()` |
| 51 | `WwuO.BmOk` | func | `(i32 i32 i32) -> ()` |
| 52 | `WwuO.cuz9` | func | `(i32 i32 i32 i32) -> ()` |
| 53 | `WwuO.h44X` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `WwuO.klgK` | func | `(i32 i32) -> ()` |
| 55 | `WwuO.luQn` | func | `(i32 i32) -> ()` |
| 56 | `WwuO.BHvQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `WwuO.WddG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `WwuO.yRHL` | func | `(i32 f32 f32) -> ()` |
| 59 | `WwuO.l7xz` | func | `(i32 f32 f32) -> ()` |
| 60 | `WwuO.qHZe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `WwuO.GAhO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `WwuO.YwrZ` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `WwuO.vTmb` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `WwuO.Ms8t` | func | `(i32 i32 i32) -> ()` |
| 65 | `WwuO.mvLu` | func | `(i32 i32 i32) -> ()` |
| 66 | `WwuO.bAjb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `WwuO.lC6k` | func | `(i32 i32 i32) -> ()` |
| 68 | `WwuO.Kjen` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `WwuO.HR5y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `WwuO.e8AZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `WwuO.TWth` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `WwuO.ZqdK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `WwuO.Qq8C` | func | `(i32) -> (i32)` |
| 74 | `WwuO.y2oR` | func | `(i32) -> ()` |
| 75 | `WwuO.jvMl` | func | `(i32) -> ()` |
| 76 | `WwuO.plBK` | func | `(i32) -> ()` |
| 77 | `WwuO.eRBi` | func | `(i32) -> (i32)` |
| 78 | `WwuO.OLud` | func | `(i32 i32) -> (i32)` |
| 79 | `WwuO.antn` | func | `(i32 i32 i32) -> (i32)` |
| 80 | `WwuO.jhCh` | func | `(i32 i32 i32) -> ()` |
| 81 | `WwuO.BPAZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 82 | `WwuO.SEBh` | func | `() -> (f64)` |
| 83 | `WwuO.ptDj` | func | `() -> (f64)` |
| 84 | `WwuO.F9Oj` | func | `(i32 i32) -> ()` |
| 85 | `WwuO.qFBk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 86 | `WwuO.ENVp` | func | `(i32 i32 i32) -> (i32)` |
| 87 | `WwuO.If6a` | func | `(i32 i32 i32) -> ()` |
| 88 | `WwuO.c6Kb` | func | `(i32 i32 i32) -> ()` |
| 89 | `WwuO.WEmE` | func | `(i32 i32) -> ()` |
| 90 | `WwuO.mWMG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `WwuO.zAxl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `WwuO.t6rS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `WwuO.Xb23` | func | `(i32 i32) -> ()` |
| 94 | `WwuO.ddmx` | func | `(i32 i32) -> ()` |
| 95 | `WwuO.IY3I` | func | `(i32) -> (i32)` |
| 96 | `WwuO.yMzE` | func | `(i32 i32 i32) -> ()` |
| 97 | `WwuO.e7Rw` | func | `(i32 i32 i32) -> ()` |
| 98 | `WwuO.XvQj` | func | `(i32) -> (i32)` |
| 99 | `WwuO.KMhD` | func | `(i32) -> (i32)` |
| 100 | `WwuO.udDu` | func | `(i32 i32) -> ()` |
| 101 | `WwuO.uL1A` | func | `(i32 i32) -> ()` |
| 102 | `WwuO.HXlG` | func | `(i32 i32) -> ()` |
| 103 | `WwuO.GvJ9` | func | `(i32 i32) -> ()` |
| 104 | `WwuO.RlXD` | func | `(i32 i32 i32) -> ()` |
| 105 | `WwuO.pfAo` | func | `(i32 i32 i32) -> ()` |
| 106 | `WwuO.igRb` | func | `(i32 i32 f32) -> ()` |
| 107 | `WwuO.Nxhk` | func | `(i32 i32 f32) -> ()` |
| 108 | `WwuO.N3Uv` | func | `(i32 i32 i32) -> ()` |
| 109 | `WwuO.fG1N` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `WwuO.mZXB` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `WwuO.myEb` | func | `(i32 i32) -> ()` |
| 112 | `WwuO.ZE9V` | func | `(i32 i32) -> ()` |
| 113 | `WwuO.b2Uv` | func | `(i32 i32) -> ()` |
| 114 | `WwuO.kP4V` | func | `(i32 i32) -> ()` |
| 115 | `WwuO.tgCk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `WwuO.fMYC` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `WwuO.ccCe` | func | `(i32 i32 i32) -> ()` |
| 118 | `WwuO.RvgZ` | func | `(i32 i32 i32) -> ()` |
| 119 | `WwuO.e1Y4` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `WwuO.BkiU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 121 | `WwuO.TiUr` | func | `(i32 i32) -> ()` |
| 122 | `WwuO.EQXB` | func | `(i32 i32) -> ()` |
| 123 | `WwuO.U86u` | func | `(i32 i32) -> (i32)` |
| 124 | `WwuO.QbHe` | func | `(i32 i32) -> (i32)` |
| 125 | `WwuO.ynt5` | func | `(i32 i32) -> ()` |
| 126 | `WwuO.uAQA` | func | `(i32 i32) -> ()` |
| 127 | `WwuO.sY21` | func | `(i32) -> (i32)` |
| 128 | `WwuO.AJgz` | func | `(i32 i32) -> ()` |
| 129 | `WwuO.u9tw` | func | `(i32 i32) -> ()` |
| 130 | `WwuO.wByH` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `WwuO.dHkN` | func | `(i32 i32 i32) -> ()` |
| 132 | `WwuO.xSE1` | func | `(i32 i32 i32) -> ()` |
| 133 | `WwuO.rM8y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 134 | `WwuO.eJbH` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `WwuO.EVOJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `WwuO.lD95` | func | `(i32 i32 i32) -> ()` |
| 137 | `WwuO.PrGn` | func | `(i32 i32 i32) -> ()` |
| 138 | `WwuO.FOLM` | func | `(i32) -> ()` |
| 139 | `WwuO.yl5X` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `WwuO.k0sC` | func | `(i32 i32 i32) -> ()` |
| 141 | `WwuO.o3Sx` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `WwuO.HvKY` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `WwuO.MEAk` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `WwuO.x3nh` | func | `(i32 i32) -> ()` |
| 145 | `WwuO.d0a0` | func | `(i32) -> (i32)` |
| 146 | `WwuO.URYc` | func | `(i32 i32) -> ()` |
| 147 | `WwuO.V5AI` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `WwuO.eGu7` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `WwuO.vy7s` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `WwuO.kdpv` | func | `(i32 i32) -> ()` |
| 151 | `WwuO.uuJE` | func | `(i32 i32) -> ()` |
| 152 | `WwuO.H8Ha` | func | `(i32 i32) -> ()` |
| 153 | `WwuO.zGoW` | func | `(i32 i32) -> ()` |
| 154 | `WwuO.Gta5` | func | `(i32) -> (i32)` |
| 155 | `WwuO.BUFt` | func | `(i32) -> (i32)` |
| 156 | `WwuO.HHTL` | func | `(i32) -> (i32)` |
| 157 | `WwuO.IvQF` | func | `(i32) -> (i32)` |
| 158 | `WwuO.B3FY` | func | `(i32) -> (i32)` |
| 159 | `WwuO.XBlE` | func | `(i32) -> (i32)` |
| 160 | `WwuO.HA1D` | func | `() -> (i32)` |
| 161 | `WwuO.ezeE` | func | `() -> (i32)` |
| 162 | `WwuO.sYQC` | func | `() -> (i32)` |
| 163 | `WwuO.F8TK` | func | `() -> (i32)` |
| 164 | `WwuO.vvhR` | func | `(i32 i32) -> (i32)` |
| 165 | `WwuO.WbAX` | func | `(i32) -> ()` |
| 166 | `WwuO.gxPB` | func | `(i32) -> (i32)` |
| 167 | `WwuO.eSte` | func | `(i32) -> (i32)` |
| 168 | `WwuO.qRhd` | func | `(i32 i32) -> ()` |
| 169 | `WwuO.l3yx` | func | `(i32) -> (i32)` |
| 170 | `WwuO.NBuH` | func | `(i32 i32) -> ()` |
| 171 | `WwuO.eNuY` | func | `(i32) -> (i32)` |
| 172 | `WwuO.O0mk` | func | `(i32) -> (i32)` |
| 173 | `WwuO.BqZ2` | func | `(i32) -> ()` |
| 174 | `WwuO.DdC3` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `WwuO.mAxX` | func | `(i32) -> (i32)` |
| 176 | `WwuO.zpeD` | func | `(i32) -> (i32)` |
| 177 | `WwuO.KOc7` | func | `(i32 i32) -> (i32)` |
| 178 | `WwuO.n3UC` | func | `(i32) -> ()` |
| 179 | `WwuO.mLYP` | func | `() -> (i32)` |
| 180 | `WwuO.kvdq` | func | `(i32 i32) -> (i32)` |
| 181 | `WwuO.DiX7` | func | `(i32 i32) -> ()` |
| 182 | `WwuO.Ryj1` | func | `(i32 i32) -> ()` |
| 183 | `WwuO.voxn` | func | `(i32) -> (i32)` |
| 184 | `WwuO.Qlqy` | func | `(i32 i32) -> (i32)` |
| 185 | `WwuO.uPWe` | func | `(i32) -> ()` |
| 186 | `WwuO.PHVX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `WwuO.ZCla` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `WwuO.XqV0` | func | `(i32 i32) -> ()` |
| 189 | `WwuO.quSI` | func | `(i32 i32) -> ()` |
| 190 | `WwuO.oasR` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `WwuO.E5Cb` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `WwuO.moK3` | func | `(i32 f32) -> ()` |
| 193 | `WwuO.hnG1` | func | `(i32 f32) -> ()` |
| 194 | `WwuO.UpJ4` | func | `(i32 i32) -> ()` |
| 195 | `WwuO.hR9W` | func | `(i32 i32) -> ()` |
| 196 | `WwuO.FYnp` | func | `(i32) -> (i32)` |
| 197 | `WwuO.ger4` | func | `(i32) -> (i32)` |
| 198 | `WwuO.LCFR` | func | `(i32) -> (i32)` |
| 199 | `WwuO.AmJ1` | func | `(i32) -> (i32)` |
| 200 | `WwuO.OIsf` | func | `(i32 i32 i32) -> ()` |
| 201 | `WwuO.Tkzv` | func | `(i32 i32 i32) -> ()` |
| 202 | `WwuO.naDk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `WwuO.Y2sO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `WwuO.nFPg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `WwuO.Oqys` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `WwuO.cdEa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `WwuO.wTOG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `WwuO.Rq52` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `WwuO.kIfw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `WwuO.UZp2` | func | `(i32) -> (i32)` |
| 211 | `WwuO.oxkr` | func | `(i32) -> (i32)` |
| 212 | `WwuO.Wd95` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `WwuO.Vlrp` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `WwuO.gXAe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `WwuO.YtzY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `WwuO.lqTj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `WwuO.Cjen` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `WwuO.MK7n` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `WwuO.gHqE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `WwuO.EY00` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `WwuO.ZHlR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `WwuO.bxGk` | func | `(i32 i32 i32) -> ()` |
| 223 | `WwuO.Zg7c` | func | `(i32 i32 i32) -> ()` |
| 224 | `WwuO.BtdT` | func | `(i32 i32) -> ()` |
| 225 | `WwuO.w2Il` | func | `(i32 i32) -> ()` |
| 226 | `WwuO.t3pM` | func | `(i32 i32) -> ()` |
| 227 | `WwuO.XhXX` | func | `(i32 i32) -> ()` |
| 228 | `WwuO.Qt8n` | func | `(i32 i32) -> ()` |
| 229 | `WwuO.XBjv` | func | `(i32 i32) -> ()` |
| 230 | `WwuO.W1Z0` | func | `(i32 f32 f32) -> ()` |
| 231 | `WwuO.R6lb` | func | `(i32 f32 f32) -> ()` |
| 232 | `WwuO.rYCL` | func | `(i32 i32) -> ()` |
| 233 | `WwuO.BPhm` | func | `(i32 i32) -> ()` |
| 234 | `WwuO.WaRR` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `WwuO.rULy` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `WwuO.bDaD` | func | `(i32 i32 i32) -> ()` |
| 237 | `WwuO.Gy0Y` | func | `(i32) -> (i32)` |
| 238 | `WwuO.UVWh` | func | `(i32) -> (i32)` |
| 239 | `WwuO.QRPN` | func | `(i32 i32) -> ()` |
| 240 | `WwuO.UVjz` | func | `(i32 i32) -> ()` |
| 241 | `WwuO.VzZn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `WwuO.HU0N` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `WwuO.HZsn` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `WwuO.At3d` | func | `(i32 i32 i32) -> ()` |
| 245 | `WwuO.bO4E` | func | `(i32 i32 i32) -> ()` |
| 246 | `WwuO.Dqnz` | func | `(i32 i32 i32) -> ()` |
| 247 | `WwuO.cVrM` | func | `(i32 i32 i32) -> ()` |
| 248 | `WwuO.gJNR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `WwuO.KDf0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `WwuO.TTCk` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `WwuO.vMUc` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `WwuO.r4Ix` | func | `(i32) -> (i32)` |
| 253 | `WwuO.ZlN4` | func | `(i32) -> (i32)` |
| 254 | `WwuO.UjRB` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `WwuO.JZIY` | func | `(i32 i32) -> ()` |
| 256 | `WwuO.giUL` | func | `(i32 i32) -> ()` |
| 257 | `WwuO.S11Q` | func | `(i32 i32) -> (i32)` |
| 258 | `WwuO.jf0p` | func | `(i32 i32) -> (i32)` |
| 259 | `WwuO.xRPr` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `WwuO.HyaZ` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `WwuO.aZR6` | func | `(i32 i32) -> ()` |
| 262 | `WwuO.UJL2` | func | `(i32 i32) -> ()` |
| 263 | `WwuO.wugD` | func | `(i32) -> (i32)` |
| 264 | `WwuO.tx2D` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `WwuO.t8PZ` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `WwuO.f2gV` | func | `(i32) -> ()` |
| 267 | `WwuO.s2OE` | func | `(i32 i32) -> ()` |
| 268 | `WwuO.Bsba` | func | `(i32 i32) -> ()` |
| 269 | `WwuO.UB1c` | func | `(i32 i32) -> ()` |
| 270 | `WwuO.acse` | func | `(i32 i32) -> ()` |
| 271 | `WwuO.RqWT` | func | `(i32 i32) -> ()` |
| 272 | `WwuO.vxKU` | func | `(i32 i32) -> ()` |
| 273 | `WwuO.YSKo` | func | `(i32 i32) -> ()` |
| 274 | `WwuO.rX37` | func | `(i32 i32) -> ()` |
| 275 | `WwuO.eVGw` | func | `(i32) -> (i32)` |
| 276 | `WwuO.Tk85` | func | `(i32) -> (i32)` |
| 277 | `WwuO.E9oX` | func | `(i32) -> (i32)` |
| 278 | `WwuO.Njs2` | func | `(i32) -> (i32)` |
| 279 | `WwuO.y2Rl` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `WwuO.uHWk` | func | `(i32) -> ()` |
| 281 | `WwuO.jzzy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `WwuO.lhw9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `WwuO.atk2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `WwuO.NQxW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `WwuO.Xzjm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `WwuO.bHeU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `WwuO.E1lg` | func | `(i32) -> (i32)` |
| 288 | `WwuO.xkKf` | func | `(i32) -> (i32)` |
| 289 | `WwuO.RTK4` | func | `(i32 i32) -> ()` |
| 290 | `WwuO.BCJQ` | func | `(i32) -> ()` |
| 291 | `WwuO.z8cX` | func | `(i32 i32) -> ()` |
| 292 | `WwuO.Epd1` | func | `(i32) -> (i32)` |
| 293 | `WwuO.jE6U` | func | `(i32 i32) -> (i32)` |
| 294 | `WwuO.QMe3` | func | `(i32 i32) -> (i32)` |
| 295 | `WwuO.kOVu` | func | `(i32 i32) -> (i32)` |
| 296 | `WwuO.w2AY` | func | `(f64) -> (i32)` |
| 297 | `WwuO.xXSi` | func | `(i32 i32) -> (i32)` |
| 298 | `WwuO.MzRk` | func | `(i32 i32) -> (i32)` |
| 299 | `WwuO.idEg` | func | `(i32 i32) -> (i32)` |
| 300 | `WwuO.r1sa` | func | `(i32 i32) -> (i32)` |
| 301 | `WwuO.M0YD` | func | `(i32 i32) -> (i32)` |
| 302 | `WwuO.yjfB` | func | `(i32 i32) -> (i32)` |
| 303 | `WwuO.XWao` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `uyGM` | func | 2629 | `(i32 i32) -> ()` |
| `mi3X` | func | 3209 | `() -> (i32 i32)` |
| `Bhrj` | func | 451 | `(i32 f64 i32) -> (i32)` |
| `QAzl` | func | 1540 | `(i32 i32 i32 i32) -> ()` |
| `yURU` | func | 3241 | `(i32 i32) -> ()` |
| `GzEG` | func | 2645 | `(i32 i32) -> (i32)` |
| `AENt` | func | 2464 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `NQSy` | func | 2991 | `(i32) -> (i32)` |
| `BgQ9` | func | 1908 | `() -> (i32)` |
| `B3t9` | func | 3173 | `(i32 i32 i32) -> (i32 i32)` |
| `K58t` | func | 3195 | `(i32) -> (i32 i32)` |
| `lQbP` | func | 1327 | `(i32 i32 i32) -> (i32)` |
| `jVpO` | func | 1306 | `(i32 i32) -> (i32)` |
| `wt3e` | func | 2740 | `() -> (i32)` |
| `zshU` | func | 716 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mtAj` | func | 2233 | `(i32) -> (i32)` |
| `w8Y8` | func | 2619 | `(i32) -> (i32)` |
| `jxFi` | func | 2617 | `(i32) -> (i32)` |
| `NebB` | func | 1962 | `(i32 i32) -> ()` |
| `TaVL` | func | 1460 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `cgrn` | func | 1562 | `(i32 i32 i32 i32) -> (i32)` |
| `a7q3` | func | 1980 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `M0c8` | func | 3193 | `(i32) -> (i32 i32)` |
| `XLJR` | func | 3376 | `() -> (i32)` |
| `kKUA` | func | 1223 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `c5e7` | func | 2655 | `(i32) -> (i32)` |
| `YPuN` | func | 3119 | `() -> ()` |
| `EHM5` | func | 2303 | `(i32 i32) -> (i32)` |
| `t56e` | func | 2718 | `(i32) -> ()` |
| `AhJE` | func | 2035 | `(i32) -> (i32)` |
| `LO3d` | func | 1595 | `(i32 f64) -> (f64)` |
| `E32g` | func | 1606 | `(i32 i32 i32) -> (i32)` |
| `ogm0` | func | 929 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `z1EY` | func | 3146 | `(i32 i32 i32 i32) -> (i32)` |
| `idVy` | func | 2118 | `(i32 f64) -> (i32)` |
| `f6jh` | func | 3197 | `(i32) -> (i32 i32)` |
| `JHFL` | func | 1898 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xLfK` | func | 2946 | `(i32) -> (i32)` |
| `HpDT` | func | 2328 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kijv` | func | 2135 | `(i32 f64 f64 f64) -> (i32)` |
| `Ubk1` | func | 1159 | `(i32 i32) -> (i32)` |
| `FQIc` | func | 1843 | `(i32 i32) -> (i32)` |
| `PCkC` | func | 1830 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ToVC` | func | 2739 | `(i32 i32) -> ()` |
| `ve0k` | func | 800 | `(i32 i32 i32) -> (i32)` |
| `HYzC` | func | 2614 | `(i32) -> (i32)` |
| `ymlI` | func | 3183 | `(i32 i32) -> (i32 i32)` |
| `CIWR` | func | 2180 | `(i32 i32) -> (i32)` |
| `W2mW` | func | 1973 | `(i32 i32) -> (i32)` |
| `rp97` | func | 2471 | `(i32 i32) -> (i32)` |
| `jB8G` | func | 1328 | `(i32 i32 i32) -> ()` |
| `plRP` | func | 2470 | `(i32 i32) -> (i32)` |
| `LDb5` | func | 3347 | `() -> (f64)` |
| `yIhD` | func | 1930 | `(i32 i32 i32 i32) -> (i32)` |
| `NqS2` | func | 2632 | `(i32) -> (i32)` |
| `MDsY` | func | 663 | `(i32 i32) -> (i32)` |
| `IOJ1` | func | 3303 | `() -> ()` |
| `BGhg` | func | 2620 | `(i32) -> (i32)` |
| `CAa5` | func | 2417 | `(i32 i32) -> ()` |
| `VOPk` | func | 1568 | `(i32 i32) -> (i32)` |
| `ougl` | func | 3268 | `() -> (i32)` |
| `GnR6` | func | 1453 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `kMPu` | func | 1580 | `(i32 i32) -> (i32)` |
| `RwWl` | func | 1273 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `AGTB` | func | 2701 | `(i32) -> ()` |
| `ho92` | func | 3352 | `(i32) -> ()` |
| `iwfH` | func | 1352 | `(i32) -> (i32)` |
| `ckD2` | func | 2444 | `(i32 i32 i32 i32) -> ()` |
| `PLwb` | func | 2154 | `(i32 i32) -> ()` |
| `Shmn` | func | 2569 | `(i32) -> (i32)` |
| `H6xx` | func | 597 | `(i32 i32 i32) -> (i32)` |
| `WdYa` | func | 2387 | `(i32 f64) -> (i32)` |
| `Qekz` | func | 1345 | `(i32) -> (i32)` |
| `UwVV` | func | 2969 | `(i32) -> ()` |
| `fn50` | func | 2634 | `(i32 i32) -> ()` |
| `VVaL` | func | 890 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `TaGi` | func | 3174 | `(i32 i32 i32) -> (i32 i32)` |
| `mMKN` | func | 3302 | `(i32) -> ()` |
| `CvC7` | func | 1913 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `Zujk` | func | 625 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Z57M` | func | 950 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Tbuu` | func | 1365 | `(i32 i32) -> (i32)` |
| `XfHm` | global | 1 | `` |
| `okho` | func | 2687 | `(i32 i32) -> ()` |
| `lD8g` | func | 2386 | `(i32 i32) -> ()` |
| `gbrw` | func | 3196 | `(i32) -> (i32 i32)` |
| `ZfuT` | func | 2621 | `(i32) -> (i32)` |
| `S3zT` | func | 3295 | `(i32 i32 i32) -> ()` |
| `TglG` | func | 961 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QU83` | func | 2808 | `(i32 i32) -> ()` |
| `KLEE` | func | 3351 | `(i32) -> (i32)` |
| `tN1L` | func | 2702 | `() -> (i32)` |
| `BpFI` | global | 2 | `` |
| `OEHG` | func | 2613 | `(i32) -> (i32)` |
| `js6f` | func | 2460 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)` |
| `pct6` | func | 1480 | `(i32 i32) -> (i32)` |
| `vEvy` | func | 776 | `(i32 i32 i32 i32) -> (i32)` |
| `MuRy` | func | 2598 | `(i32 i32) -> ()` |
| `BNs5` | func | 2616 | `(i32) -> (i32)` |
| `ZNLx` | func | 2055 | `(i32 i32 i32 i32) -> ()` |
| `utJC` | func | 2618 | `(i32) -> (i32)` |
| `Izt2` | func | 3180 | `(i32 i32) -> (i32 i32)` |
| `Udtv` | func | 1558 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Jtbc` | func | 2508 | `(i32 i32) -> (i32)` |
| `p67w` | func | 740 | `(i32) -> (i32)` |
| `DbhK` | func | 1654 | `(i32 i32) -> (i32)` |
| `ANSp` | func | 1389 | `(i32 i32) -> (i32)` |
| `gAMJ` | func | 2519 | `(i32 i32 i32 i32) -> (i32)` |
| `AIa9` | func | 2612 | `(i32) -> (f64)` |
| `o7dc` | func | 1279 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `FfvY` | func | 2615 | `(i32) -> (i32)` |
| `cg0n` | func | 2258 | `(i32 f64) -> (i32)` |
| `SDoC` | func | 1514 | `() -> (i32)` |
| `Urvo` | func | 2958 | `(i32) -> (i32)` |
| `uwdW` | func | 2633 | `(i32) -> (i32)` |
| `IfOe` | func | 1671 | `(i32 f64 f64 f64) -> (i32)` |
| `r3ym` | func | 2653 | `(i32) -> (i32)` |
| `UmEJ` | func | 2654 | `(i32) -> (i32)` |
| `Skk0` | func | 3185 | `(i32 i32) -> (i32 i32)` |
| `s2xv` | func | 3181 | `(i32 i32) -> (i32 i32)` |
| `JHYL` | func | 3240 | `(i32 i32 i32) -> ()` |
| `U4Y5` | func | 1742 | `(i32) -> ()` |
| `ztFP` | func | 1825 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ajWD` | func | 2630 | `(i32) -> ()` |
| `M3cw` | func | 2473 | `(i32 i32) -> (i32)` |
| `gUyc` | func | 2926 | `(i32) -> (i32)` |
| `kBYr` | func | 738 | `(f64) -> (f64)` |
| `CjKx` | func | 1160 | `(i32 i32) -> ()` |
| `IjVG` | func | 2644 | `(i32) -> (i32)` |
| `YdLB` | func | 2819 | `(i32 i32) -> ()` |
| `GxfM` | func | 1593 | `(i32 i32) -> (i32)` |
| `hjsZ` | func | 3309 | `(i32) -> ()` |
| `q3vN` | func | 3208 | `() -> (i32 i32)` |
| `kZ5a` | func | 2472 | `(i32 i32) -> (i32)` |
| `toLZ` | func | 3194 | `(i32) -> (i32 i32)` |
| `sIKE` | func | 3184 | `(i32 i32) -> (i32 i32)` |
| `lzHr` | func | 930 | `(i32 i32) -> (i32)` |
| `WNRv` | func | 1454 | `(i32 f64 f64) -> (i32)` |
| `jISc` | func | 2054 | `(i32) -> (i32)` |
| `gvxK` | func | 3210 | `() -> (i32 i32)` |
| `K9qw` | func | 3179 | `(i32 i32) -> (i32 i32)` |
| `feVy` | func | 2599 | `(i32) -> (i32)` |
| `WK54` | func | 1509 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `EE6J` | func | 1987 | `(i32) -> ()` |
| `IfKS` | func | 1667 | `(i32 i32) -> ()` |
| `jTVU` | func | 1626 | `(i32 i32 i32 i32) -> (i32)` |
| `GXJZ` | func | 1403 | `(i32 i32 i32) -> (i32)` |
| `HNdD` | func | 3139 | `(i32 i32) -> (i32)` |
| `vtf9` | func | 1782 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `DtXH` | func | 2093 | `(i32 i32) -> ()` |
| `XWAm` | func | 1386 | `(i32) -> ()` |
| `KTNz` | func | 1709 | `(i32 i32 i32 i32) -> (i32)` |
| `MF0u` | func | 3182 | `(i32 i32) -> (i32 i32)` |
| `rudZ` | func | 1954 | `(i32 i32 f64 f64 f64) -> ()` |
| `memory` | memory | 0 | `` |
| `y9p9` | func | 3196 | `(i32) -> (i32 i32)` |
| `hRMZ` | func | 2934 | `(i32) -> (i32)` |
| `QYZX` | func | 2549 | `(i32) -> (i32)` |
| `Arkg` | func | 749 | `(i32 i32) -> (i32)` |
| `vmC6` | func | 3377 | `() -> (i32)` |
| `I0Uj` | func | 1517 | `(i32) -> (i32)` |
| `wwIw` | func | 2646 | `(i32 i32) -> (i32)` |
| `PccR` | func | 704 | `(i32 i32) -> (i32)` |
| `wIuI` | func | 3153 | `(i32 i32) -> ()` |
| `kH0i` | func | 1592 | `(i32 i32) -> (i32)` |
| `nVlw` | func | 2635 | `(i32) -> (i32)` |
| `P30d` | func | 3232 | `(i32 i32 i32 i32) -> ()` |
| `V6wQ` | func | 2271 | `(i32 i32) -> (i32)` |
| `rmcW` | func | 1274 | `(i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 772 · max 772
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2755256, `i32` = i32.const 2755908

## Functions

- 3,084 bodies · 4,283,329 code bytes · avg 1.4 KB
- instruction scan: 3,084 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 116 |
| <= 128 bytes | 266 |
| <= 256 bytes | 402 |
| <= 512 bytes | 728 |
| <= 1024 bytes | 613 |
| <= 2048 bytes | 437 |
| <= 4096 bytes | 189 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,651 | 88,862 | local.get×26190, i32.const×9893, i32.load×5647, local.set×4876, local.tee×4580 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 109,292 | 52,854 | local.get×14838, i32.const×6268, i32.add×3112, local.set×2997, i32.load×2952 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,984 | 25,930 | local.get×7613, i32.const×3363, local.set×1421, i32.add×1326, i32.load×1283 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 9 | `(i32) -> ()` | 15 | 19,183 | 9,142 | local.get×2275, i32.load×1181, local.tee×961, i32.const×892, end×648 |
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
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,599 | 13,059 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×672 |
| 210 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 234 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 755 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1669 | `(i32 i32) -> (i32)` | 180 | 54,721 | 19,871 | local.get×6589, i32.const×2602, i64.store×1921, i64.const×1076, i64.load×1060 |
| 2102 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2750 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 3033 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3051 | `(i32 i32) -> ()` | 146 | 34,395 | 15,285 | local.get×4287, i32.const×1996, local.set×814, local.tee×744, i32.add×689 |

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
| `local.get` | 572,219 |
| `i32.const` | 239,860 |
| `local.tee` | 104,059 |
| `local.set` | 100,860 |
| `i32.load` | 99,776 |
| `i32.add` | 92,181 |
| `end` | 84,530 |
| `br_if` | 68,717 |
| `i32.store` | 49,625 |
| `block` | 39,662 |
| `i64.store` | 34,585 |
| `i64.const` | 34,138 |
| `if` | 32,488 |
| `call` | 31,676 |
| `i64.load` | 25,744 |
| `i32.sub` | 25,648 |
| `br` | 24,866 |
| `i32.eqz` | 21,013 |
| `i32.and` | 17,672 |
| `i32.shl` | 17,218 |
| `select` | 17,108 |
| `i32.ne` | 16,929 |
| `i32.load8_u` | 16,794 |
| `i32.eq` | 15,086 |
| `i32.store8` | 13,603 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,084/3,084 (degraded: 0)
