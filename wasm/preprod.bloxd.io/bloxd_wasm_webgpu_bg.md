# WASM module: `bloxd_wasm_webgpu_bg`

> environment **preprod.bloxd.io** · build `kq0h7.48001e13` · analyzed 2026-12-18T01:11:05+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgpu_bg.c8cf0f8790b69687b239.wasm
> 6,122,630 bytes (5.8 MB) · sha256 `67f3d75cfd8aaea5…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,109,860 → 6,122,630 bytes (+12,770)
- defined functions 3,360 → 3,363
- code bytes 4,699,126 → 4,701,734
- data bytes 1,358,385 → 1,368,050
- name-section module id `c5463948ee993680.13160` → `59ca4d6e94331fe5.13173`
- export signatures: +1 × `(i32) -> (f64)`
- export identifiers rotated by the obfuscator: 1/180 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `FOGLIGHT0LIGHT1LIGHT2LIGHT3TWOSIDEDLIGHTINGNONUNIFORMSCALING`
- removed embedded strings: `fn vs_mesh_01c480b0073(@location(0) position: vec3f, @locati`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,363 / 397 |
| Exports / imports | 180 / 398 |
| Code bytes (function bodies) | 4,701,734 (4.5 MB) |
| Total local variables | 35,830 |
| Instructions (scanable bodies) | 2,199,608 |
| Data segments / bytes | 4,136 / 1,368,050 |
| Element segments / entries | 1 / 897 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `59ca4d6e94331fe5.13173` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,653 | 191 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,428 | 3363 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,441 | 180 |
| 9 | element | 1,801 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,707,904 | 3363 |
| 11 | data | 1,401,517 | 4136 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `EHL0.U8Yn` | memory | `[128..14648]` |
| 0 | `EHL0.Q7lt` | func | `(i32) -> (i32)` |
| 1 | `EHL0.IArP` | func | `(i32) -> (f64)` |
| 2 | `EHL0.epzi` | func | `(i32) -> (i32)` |
| 3 | `EHL0.wNb9` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `EHL0.Kdjl` | func | `(i32) -> (i32)` |
| 5 | `EHL0.Gjpl` | func | `(i32) -> ()` |
| 6 | `EHL0.yGTZ` | func | `(i32 i32) -> ()` |
| 7 | `EHL0.Q74Q` | func | `(i32 i32) -> ()` |
| 8 | `EHL0.a4MV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `EHL0.L5E4` | func | `(i32 i32) -> (i32)` |
| 10 | `EHL0.mPvi` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `EHL0.WkCi` | func | `(i32 i32) -> (i32)` |
| 12 | `EHL0.cfKS` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `EHL0.M28o` | func | `(i32) -> (i32)` |
| 14 | `EHL0.NINK` | func | `(i32 i32) -> (i32)` |
| 15 | `EHL0.hWAF` | func | `(i32 i32) -> (i32)` |
| 16 | `EHL0.fnW5` | func | `(i32 i32) -> ()` |
| 17 | `EHL0.upEZ` | func | `(i32) -> (i32)` |
| 18 | `EHL0.HeWi` | func | `(i32) -> (i32)` |
| 19 | `EHL0.Nv1W` | func | `(i32) -> (i32)` |
| 20 | `EHL0.rp52` | func | `(i32 i32) -> (i32)` |
| 21 | `EHL0.KidF` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `EHL0.CBDU` | func | `(i32 i32 i32) -> ()` |
| 23 | `EHL0.IPWb` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `EHL0.rW2f` | func | `(i32) -> (i32)` |
| 25 | `EHL0.t0Xo` | func | `(i32) -> (i32)` |
| 26 | `EHL0.UXcg` | func | `(i32) -> (i32)` |
| 27 | `EHL0.BSup` | func | `(i32) -> (i32)` |
| 28 | `EHL0.Xiu5` | func | `(i32) -> (i32)` |
| 29 | `EHL0.H3ui` | func | `(i32) -> (i32)` |
| 30 | `EHL0.LtXN` | func | `() -> (i32)` |
| 31 | `EHL0.nhOf` | func | `(i32 i32 i32) -> ()` |
| 32 | `EHL0.qQw4` | func | `(i32 i32) -> (i32)` |
| 33 | `EHL0.KO1v` | func | `(i32) -> (i32)` |
| 34 | `EHL0.FCzo` | func | `(i32) -> (i32)` |
| 35 | `EHL0.gwkc` | func | `(i32) -> ()` |
| 36 | `EHL0.NDEM` | func | `(i32) -> (i32)` |
| 37 | `EHL0.Cfz6` | func | `(i32) -> (i32)` |
| 38 | `EHL0.ry49` | func | `(i32) -> ()` |
| 39 | `EHL0.j0vg` | func | `(i32 i32) -> (i32)` |
| 40 | `EHL0.J77I` | func | `(i32 i32) -> ()` |
| 41 | `EHL0.pNzq` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `EHL0.ndJP` | func | `(i32) -> ()` |
| 43 | `EHL0.HaP0` | func | `(i32) -> ()` |
| 44 | `EHL0.vv09` | func | `() -> (i32)` |
| 45 | `EHL0.Drad` | func | `(i32 i32) -> (i32)` |
| 46 | `EHL0.OnAv` | func | `(i32 i32) -> (i32)` |
| 47 | `EHL0.lfjU` | func | `(i32) -> (i32)` |
| 48 | `EHL0.M9v9` | func | `(i32) -> (i32)` |
| 49 | `EHL0.JNQh` | func | `(i32) -> (i32)` |
| 50 | `EHL0.yD3t` | func | `(i32 i32) -> ()` |
| 51 | `EHL0.iUDC` | func | `(i32) -> (i32)` |
| 52 | `EHL0.CIBf` | func | `(i32) -> ()` |
| 53 | `EHL0.DNwz` | func | `(i32 i32) -> (i32)` |
| 54 | `EHL0.w06V` | func | `(i32) -> (i32)` |
| 55 | `EHL0.lniV` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `EHL0.ljlC` | func | `(i32) -> (i32)` |
| 57 | `EHL0.l7mm` | func | `(i32 i32) -> ()` |
| 58 | `EHL0.pjoY` | func | `(i32 i32) -> (i32)` |
| 59 | `EHL0.Uiqo` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `EHL0.Lp3Y` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `EHL0.Alhx` | func | `(i32) -> ()` |
| 62 | `EHL0.an3d` | func | `(i32 i32 i32) -> ()` |
| 63 | `EHL0.rhrv` | func | `(i32 i32) -> ()` |
| 64 | `EHL0.tn1R` | func | `(i32) -> (i32)` |
| 65 | `EHL0.UA35` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `EHL0.HbFv` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `EHL0.gykY` | func | `(i32) -> ()` |
| 68 | `EHL0.lmy5` | func | `(i32 i32 i32) -> ()` |
| 69 | `EHL0.jVUB` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `EHL0.ScKA` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `EHL0.s04Z` | func | `(i32 i32 f64) -> ()` |
| 72 | `EHL0.s7c8` | func | `(i32) -> (i32)` |
| 73 | `EHL0.vqqe` | func | `(i32 i32) -> ()` |
| 74 | `EHL0.oh1Q` | func | `(i32 i32 i32) -> ()` |
| 75 | `EHL0.AlcM` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `EHL0.HvU5` | func | `(i32 i32) -> ()` |
| 77 | `EHL0.nsgW` | func | `(i32 i32 i32) -> ()` |
| 78 | `EHL0.SiQl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `EHL0.aTnG` | func | `(i32) -> ()` |
| 80 | `EHL0.qUqv` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `EHL0.rvwd` | func | `(i32 i32 i32) -> ()` |
| 82 | `EHL0.K1cs` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `EHL0.Quyo` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `EHL0.ncNc` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `EHL0.VkA9` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `EHL0.gU3o` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `EHL0.e9xt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `EHL0.Hi8F` | func | `(i32 i32 i32) -> ()` |
| 89 | `EHL0.tnJ2` | func | `(i32) -> ()` |
| 90 | `EHL0.LsH6` | func | `(i32) -> (i32)` |
| 91 | `EHL0.SVgE` | func | `(i32 i32) -> (i32)` |
| 92 | `EHL0.kryt` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `EHL0.Qwef` | func | `(i32 i32 i32) -> ()` |
| 94 | `EHL0.VEJp` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `EHL0.v8HX` | func | `() -> (f64)` |
| 96 | `EHL0.ed93` | func | `() -> (f64)` |
| 97 | `EHL0.tSfh` | func | `(i32 i32) -> ()` |
| 98 | `EHL0.SEO3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `EHL0.U4q6` | func | `(i32) -> (i32)` |
| 100 | `EHL0.wXII` | func | `(i32) -> (i32)` |
| 101 | `EHL0.SJ05` | func | `(i32) -> (i32)` |
| 102 | `EHL0.weBi` | func | `() -> (i32)` |
| 103 | `EHL0.ClD8` | func | `() -> (i32)` |
| 104 | `EHL0.TDvM` | func | `() -> (i32)` |
| 105 | `EHL0.QHss` | func | `() -> (i32)` |
| 106 | `EHL0.BN6g` | func | `(i32 i32) -> (i32)` |
| 107 | `EHL0.ygB1` | func | `(i32) -> ()` |
| 108 | `EHL0.n2Qb` | func | `(i32 i32) -> (i32)` |
| 109 | `EHL0.PAlZ` | func | `(i32) -> (i32)` |
| 110 | `EHL0.dz2v` | func | `() -> (f64)` |
| 111 | `EHL0.mYdP` | func | `(i32 i32) -> (i32)` |
| 112 | `EHL0.vtsf` | func | `(i32) -> (i32)` |
| 113 | `EHL0.aniv` | func | `(i32 i32) -> ()` |
| 114 | `EHL0.k5hS` | func | `(i32 i32) -> ()` |
| 115 | `EHL0.baSp` | func | `(i32 i32) -> ()` |
| 116 | `EHL0.suBS` | func | `(i32 f32) -> ()` |
| 117 | `EHL0.OagX` | func | `(i32 f32) -> ()` |
| 118 | `EHL0.WINb` | func | `(i32 i32) -> ()` |
| 119 | `EHL0.wYU7` | func | `(i32 i32) -> ()` |
| 120 | `EHL0.L8tp` | func | `(i32 i32) -> ()` |
| 121 | `EHL0.f4lh` | func | `(i32 i32) -> ()` |
| 122 | `EHL0.NS8f` | func | `(i32 i32 i32) -> ()` |
| 123 | `EHL0.y5mp` | func | `(i32 i32) -> (i32)` |
| 124 | `EHL0.fL4W` | func | `(i32 i32) -> (i32)` |
| 125 | `EHL0.kPFO` | func | `(i32 i32) -> ()` |
| 126 | `EHL0.UTMA` | func | `(i32 i32) -> ()` |
| 127 | `EHL0.jelo` | func | `(i32 i32) -> ()` |
| 128 | `EHL0.ddPf` | func | `(i32 i32) -> ()` |
| 129 | `EHL0.UXWY` | func | `(i32 f64) -> ()` |
| 130 | `EHL0.Dxle` | func | `(i32 f64) -> ()` |
| 131 | `EHL0.PY8T` | func | `(i32 i32) -> ()` |
| 132 | `EHL0.dm39` | func | `(i32 i32 i32) -> ()` |
| 133 | `EHL0.eMM9` | func | `(i32 i32) -> ()` |
| 134 | `EHL0.V7xk` | func | `(i32 i32) -> (i32)` |
| 135 | `EHL0.lx26` | func | `(i32 i32 i32) -> ()` |
| 136 | `EHL0.jH5h` | func | `(i32 i32 i32) -> ()` |
| 137 | `EHL0.BMZr` | func | `(i32 i32) -> (i32)` |
| 138 | `EHL0.Kghb` | func | `(i32 i32) -> (i32)` |
| 139 | `EHL0.ZM76` | func | `(i32 i32 i32) -> ()` |
| 140 | `EHL0.EgD0` | func | `(i32 i32 i32) -> ()` |
| 141 | `EHL0.o6NW` | func | `(i32 i32) -> (i32)` |
| 142 | `EHL0.iB58` | func | `(i32) -> (i32)` |
| 143 | `EHL0.ooK7` | func | `(i32) -> (i32)` |
| 144 | `EHL0.WuWX` | func | `(i32 i32) -> ()` |
| 145 | `EHL0.EhWT` | func | `(i32 i32) -> ()` |
| 146 | `EHL0.OVY2` | func | `(i32 i32) -> ()` |
| 147 | `EHL0.NR0G` | func | `(i32 i32) -> ()` |
| 148 | `EHL0.k0Of` | func | `(i32 i32) -> ()` |
| 149 | `EHL0.DNif` | func | `(i32 i32) -> ()` |
| 150 | `EHL0.rrcJ` | func | `(i32 i32) -> ()` |
| 151 | `EHL0.yOCP` | func | `(i32 f64) -> ()` |
| 152 | `EHL0.ybjL` | func | `(i32 i32) -> ()` |
| 153 | `EHL0.sj1N` | func | `(i32 i32) -> ()` |
| 154 | `EHL0.tqMt` | func | `(i32 i32) -> ()` |
| 155 | `EHL0.zdQi` | func | `(i32 i32) -> ()` |
| 156 | `EHL0.j2yY` | func | `(i32 i32) -> ()` |
| 157 | `EHL0.ODTk` | func | `(i32 i32) -> ()` |
| 158 | `EHL0.sk0j` | func | `(i32 i32) -> ()` |
| 159 | `EHL0.mGQT` | func | `(i32 i32) -> ()` |
| 160 | `EHL0.ewNC` | func | `(i32 i32) -> ()` |
| 161 | `EHL0.Gq7H` | func | `(i32 i32 i32) -> ()` |
| 162 | `EHL0.C5mg` | func | `(i32 i32 i32) -> ()` |
| 163 | `EHL0.dbQB` | func | `(i32 i32) -> (i32)` |
| 164 | `EHL0.q7qF` | func | `(i32 i32) -> ()` |
| 165 | `EHL0.LHxG` | func | `(i32 i32) -> ()` |
| 166 | `EHL0.uMp9` | func | `(i32 f64) -> ()` |
| 167 | `EHL0.CQ8Q` | func | `(i32 i32) -> ()` |
| 168 | `EHL0.b6yH` | func | `(i32 i32) -> ()` |
| 169 | `EHL0.RKEB` | func | `(i32 i32) -> ()` |
| 170 | `EHL0.yWhm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `EHL0.Bfz1` | func | `(i32 i32) -> ()` |
| 172 | `EHL0.AOr2` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `EHL0.BR6o` | func | `(i32 f64) -> ()` |
| 174 | `EHL0.chAd` | func | `(i32 f64) -> ()` |
| 175 | `EHL0.ZMBS` | func | `(i32 f64) -> ()` |
| 176 | `EHL0.Q4iE` | func | `(i32 f64) -> ()` |
| 177 | `EHL0.j6nH` | func | `(i32 i32) -> ()` |
| 178 | `EHL0.jhv8` | func | `(i32 i32) -> ()` |
| 179 | `EHL0.vvmV` | func | `(i32 i32) -> ()` |
| 180 | `EHL0.kbyD` | func | `(i32 i32) -> ()` |
| 181 | `EHL0.z2Dr` | func | `(i32 i32) -> ()` |
| 182 | `EHL0.gZiN` | func | `(i32 i32 i32) -> ()` |
| 183 | `EHL0.WidQ` | func | `(i32 i32) -> ()` |
| 184 | `EHL0.sFus` | func | `(i32 f32) -> ()` |
| 185 | `EHL0.Dq40` | func | `(i32 i32) -> ()` |
| 186 | `EHL0.Vvvz` | func | `(i32 i32) -> ()` |
| 187 | `EHL0.BOTs` | func | `(i32 i32) -> ()` |
| 188 | `EHL0.nUYC` | func | `(i32 i32) -> ()` |
| 189 | `EHL0.yhbq` | func | `(i32 i32) -> ()` |
| 190 | `EHL0.FmjJ` | func | `(i32 i32) -> ()` |
| 191 | `EHL0.k21K` | func | `(i32 i32) -> ()` |
| 192 | `EHL0.Z6vr` | func | `(i32 i32) -> ()` |
| 193 | `EHL0.RwYv` | func | `(i32 i32) -> ()` |
| 194 | `EHL0.xqOY` | func | `(i32 i32) -> ()` |
| 195 | `EHL0.ymGW` | func | `(i32 i32) -> ()` |
| 196 | `EHL0.yPrv` | func | `(i32 i32) -> ()` |
| 197 | `EHL0.LWJ6` | func | `(i32 i32) -> (i32)` |
| 198 | `EHL0.QY7w` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `EHL0.RMNP` | func | `(i32 i32) -> ()` |
| 200 | `EHL0.u1Z1` | func | `(i32 i32 i32) -> ()` |
| 201 | `EHL0.x8AE` | func | `(i32 i32) -> (i32)` |
| 202 | `EHL0.AhSC` | func | `(i32) -> (i32)` |
| 203 | `EHL0.DTBb` | func | `(i32 i32) -> ()` |
| 204 | `EHL0.mGeH` | func | `(i32 i32) -> ()` |
| 205 | `EHL0.D7Et` | func | `(i32 i32) -> ()` |
| 206 | `EHL0.EIKC` | func | `(i32 i32) -> ()` |
| 207 | `EHL0.ybl8` | func | `(i32 i32) -> ()` |
| 208 | `EHL0.WHyn` | func | `(i32 i32) -> ()` |
| 209 | `EHL0.Uau2` | func | `(i32 i32) -> ()` |
| 210 | `EHL0.z4w4` | func | `(i32 i32) -> ()` |
| 211 | `EHL0.eiU4` | func | `(i32) -> (i32)` |
| 212 | `EHL0.bRg4` | func | `(i32 i32 i32) -> ()` |
| 213 | `EHL0.GeaM` | func | `(i32 i32) -> ()` |
| 214 | `EHL0.Q7wn` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `EHL0.DQ2p` | func | `(i32 i32) -> ()` |
| 216 | `EHL0.TOHa` | func | `(i32) -> ()` |
| 217 | `EHL0.H7HH` | func | `(i32 i32) -> ()` |
| 218 | `EHL0.erHc` | func | `(i32) -> (i32)` |
| 219 | `EHL0.uB9N` | func | `(i32 i32 i32) -> ()` |
| 220 | `EHL0.NFVt` | func | `(i32 i32) -> ()` |
| 221 | `EHL0.CeDz` | func | `(i32 i32) -> ()` |
| 222 | `EHL0.UWou` | func | `(i32 i32) -> ()` |
| 223 | `EHL0.jxPD` | func | `(i32 i32) -> ()` |
| 224 | `EHL0.Eu9X` | func | `(i32 i32) -> (i32)` |
| 225 | `EHL0.jIhg` | func | `(i32 i32) -> ()` |
| 226 | `EHL0.TRp3` | func | `(i32 i32) -> ()` |
| 227 | `EHL0.FO94` | func | `(i32 i32) -> ()` |
| 228 | `EHL0.gYSC` | func | `(i32 i32) -> ()` |
| 229 | `EHL0.F95Y` | func | `(i32 i32) -> ()` |
| 230 | `EHL0.FzxJ` | func | `(i32 i32) -> ()` |
| 231 | `EHL0.Fp8Y` | func | `(i32 i32) -> ()` |
| 232 | `EHL0.Ngvo` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `EHL0.m3IK` | func | `(i32) -> (i32)` |
| 234 | `EHL0.MQEX` | func | `(i32) -> ()` |
| 235 | `EHL0.eg9V` | func | `(i32 f64) -> ()` |
| 236 | `EHL0.WEza` | func | `(i32 i32) -> ()` |
| 237 | `EHL0.OR8c` | func | `(i32 i32) -> ()` |
| 238 | `EHL0.HRed` | func | `(i32 i32 i32) -> ()` |
| 239 | `EHL0.bF9r` | func | `(i32 i32) -> (i32)` |
| 240 | `EHL0.N1qx` | func | `(i32 i32) -> ()` |
| 241 | `EHL0.ffoq` | func | `(i32 i32) -> ()` |
| 242 | `EHL0.kUTJ` | func | `(i32 i32) -> ()` |
| 243 | `EHL0.c8DN` | func | `(i32 i32 i32) -> ()` |
| 244 | `EHL0.k9Zp` | func | `(i32 i32) -> ()` |
| 245 | `EHL0.DMxr` | func | `(i32 i32) -> ()` |
| 246 | `EHL0.XhSD` | func | `(i32 i32) -> ()` |
| 247 | `EHL0.YA1x` | func | `(i32 i32 i32) -> ()` |
| 248 | `EHL0.lekR` | func | `(i32 i32) -> ()` |
| 249 | `EHL0.lNsU` | func | `(i32 i32) -> ()` |
| 250 | `EHL0.nurp` | func | `(i32 i32 i32) -> ()` |
| 251 | `EHL0.lCGK` | func | `(i32 i32) -> (i32)` |
| 252 | `EHL0.PN3e` | func | `(i32 i32) -> ()` |
| 253 | `EHL0.b6wU` | func | `(i32 i32 i32) -> ()` |
| 254 | `EHL0.MF8O` | func | `(i32 i32) -> ()` |
| 255 | `EHL0.CLh1` | func | `(i32 f64) -> ()` |
| 256 | `EHL0.hMwv` | func | `(i32 i32) -> ()` |
| 257 | `EHL0.s0r8` | func | `(i32 f64) -> ()` |
| 258 | `EHL0.uLNb` | func | `(i32 i32 i32) -> ()` |
| 259 | `EHL0.RtSp` | func | `(i32 i32) -> ()` |
| 260 | `EHL0.n4h0` | func | `(i32 i32 i32) -> ()` |
| 261 | `EHL0.tAyz` | func | `(i32 i32) -> ()` |
| 262 | `EHL0.K8f8` | func | `(i32 i32) -> ()` |
| 263 | `EHL0.uZDf` | func | `(i32 i32) -> ()` |
| 264 | `EHL0.UtLn` | func | `(i32 i32 i32) -> ()` |
| 265 | `EHL0.cV3w` | func | `(i32 i32) -> ()` |
| 266 | `EHL0.WuFN` | func | `(i32 i32) -> ()` |
| 267 | `EHL0.GkHj` | func | `(i32 i32) -> ()` |
| 268 | `EHL0.aHCl` | func | `(i32 i32) -> ()` |
| 269 | `EHL0.fqD0` | func | `(i32 f32) -> ()` |
| 270 | `EHL0.tfo3` | func | `(i32 f32) -> ()` |
| 271 | `EHL0.hXUI` | func | `(i32 i32) -> ()` |
| 272 | `EHL0.cCDT` | func | `(i32 i32) -> ()` |
| 273 | `EHL0.ML3I` | func | `(i32 i32) -> ()` |
| 274 | `EHL0.aUUg` | func | `(i32 i32) -> ()` |
| 275 | `EHL0.BTL4` | func | `(i32 i32) -> ()` |
| 276 | `EHL0.QfeF` | func | `(i32 i32) -> ()` |
| 277 | `EHL0.uVSq` | func | `(i32 i32) -> ()` |
| 278 | `EHL0.Y5SZ` | func | `(i32 i32) -> ()` |
| 279 | `EHL0.kb7W` | func | `(i32 i32) -> ()` |
| 280 | `EHL0.ClkN` | func | `(i32 i32) -> ()` |
| 281 | `EHL0.dgi2` | func | `(i32 i32) -> ()` |
| 282 | `EHL0.CGQ1` | func | `(i32 i32) -> ()` |
| 283 | `EHL0.MlRr` | func | `(i32 i32) -> ()` |
| 284 | `EHL0.MIC0` | func | `(i32 i32) -> ()` |
| 285 | `EHL0.GKfW` | func | `(i32 i32) -> ()` |
| 286 | `EHL0.girT` | func | `(i32 i32) -> ()` |
| 287 | `EHL0.A7ve` | func | `(i32 i32) -> ()` |
| 288 | `EHL0.qw4Z` | func | `(i32 i32) -> ()` |
| 289 | `EHL0.jDMR` | func | `(i32 i32 i32) -> ()` |
| 290 | `EHL0.sduv` | func | `(i32 i32 i32) -> ()` |
| 291 | `EHL0.dFmP` | func | `(i32 i32) -> ()` |
| 292 | `EHL0.Blf3` | func | `(i32 i32) -> ()` |
| 293 | `EHL0.D2m2` | func | `(i32 i32) -> ()` |
| 294 | `EHL0.lvTs` | func | `(i32 i32) -> ()` |
| 295 | `EHL0.v9MI` | func | `(i32 i32) -> ()` |
| 296 | `EHL0.zOMO` | func | `(i32 i32) -> ()` |
| 297 | `EHL0.c0Qe` | func | `(i32 i32) -> ()` |
| 298 | `EHL0.osCm` | func | `(i32 i32) -> ()` |
| 299 | `EHL0.ypr4` | func | `(i32 i32) -> ()` |
| 300 | `EHL0.fIwb` | func | `(i32 i32) -> ()` |
| 301 | `EHL0.yyQ7` | func | `(i32 i32) -> ()` |
| 302 | `EHL0.PQ0c` | func | `(i32 i32) -> (i32)` |
| 303 | `EHL0.LLr6` | func | `(i32 i32) -> ()` |
| 304 | `EHL0.BsTC` | func | `(i32 i32 i32) -> ()` |
| 305 | `EHL0.QVhH` | func | `(i32 i32) -> ()` |
| 306 | `EHL0.ND3V` | func | `(i32 i32) -> ()` |
| 307 | `EHL0.Muo1` | func | `(i32 i32) -> ()` |
| 308 | `EHL0.abA5` | func | `(i32 i32 i32) -> ()` |
| 309 | `EHL0.rSnS` | func | `(i32 i32) -> (i32)` |
| 310 | `EHL0.ONLS` | func | `(i32 i32 i32) -> ()` |
| 311 | `EHL0.A5xY` | func | `(i32 i32 i32) -> ()` |
| 312 | `EHL0.xfu0` | func | `(i32 i32) -> ()` |
| 313 | `EHL0.NHHy` | func | `(i32 i32) -> ()` |
| 314 | `EHL0.yGI3` | func | `(i32 i32) -> ()` |
| 315 | `EHL0.xPtV` | func | `(i32 i32) -> ()` |
| 316 | `EHL0.cCkY` | func | `(i32 i32) -> (i32)` |
| 317 | `EHL0.gyo8` | func | `(i32) -> (i32)` |
| 318 | `EHL0.pqbR` | func | `(i32) -> (i32)` |
| 319 | `EHL0.BVUe` | func | `(i32) -> (i32)` |
| 320 | `EHL0.oZjo` | func | `(i32) -> (i32)` |
| 321 | `EHL0.YQ1B` | func | `(i32) -> (i32)` |
| 322 | `EHL0.DVIu` | func | `(i32) -> (i32)` |
| 323 | `EHL0.vI88` | func | `(i32) -> (i32)` |
| 324 | `EHL0.Pt2B` | func | `(i32) -> (i32)` |
| 325 | `EHL0.NBrK` | func | `(i32) -> (i32)` |
| 326 | `EHL0.al4w` | func | `(i32) -> (i32)` |
| 327 | `EHL0.jZ1o` | func | `(i32) -> (i32)` |
| 328 | `EHL0.cQC7` | func | `(i32) -> (i32)` |
| 329 | `EHL0.Ls1E` | func | `(i32) -> (i32)` |
| 330 | `EHL0.SckM` | func | `(i32) -> (i32)` |
| 331 | `EHL0.f9ZJ` | func | `(i32) -> (f64)` |
| 332 | `EHL0.JhRt` | func | `(i32) -> (f64)` |
| 333 | `EHL0.F81L` | func | `(i32) -> (i32)` |
| 334 | `EHL0.gIoG` | func | `(i32) -> (f64)` |
| 335 | `EHL0.reUm` | func | `(i32) -> (i32)` |
| 336 | `EHL0.s0s8` | func | `(i32) -> (i32)` |
| 337 | `EHL0.Uh7E` | func | `(i32) -> (i32)` |
| 338 | `EHL0.kEVy` | func | `(i32) -> (i32)` |
| 339 | `EHL0.e7PI` | func | `(i32) -> (i32)` |
| 340 | `EHL0.l05L` | func | `(i32) -> (i32)` |
| 341 | `EHL0.nHsF` | func | `(i32) -> (i32)` |
| 342 | `EHL0.KWjB` | func | `(i32) -> (i32)` |
| 343 | `EHL0.BPws` | func | `(i32) -> (i32)` |
| 344 | `EHL0.DWKB` | func | `(i32) -> (i32)` |
| 345 | `EHL0.v2JT` | func | `(i32) -> (i32)` |
| 346 | `EHL0.Xipi` | func | `(i32) -> (i32)` |
| 347 | `EHL0.YDYt` | func | `(i32) -> (i32)` |
| 348 | `EHL0.FasD` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `EHL0.SA2v` | func | `() -> (i32)` |
| 350 | `EHL0.mEcV` | func | `(i32 i32) -> ()` |
| 351 | `EHL0.nl2Y` | func | `(i32 i32 i32) -> ()` |
| 352 | `EHL0.xjz3` | func | `(i32 i32 i32) -> ()` |
| 353 | `EHL0.i3bm` | func | `(i32 i32) -> (i32)` |
| 354 | `EHL0.tBaZ` | func | `(i32) -> (i32)` |
| 355 | `EHL0.V0nX` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `EHL0.VMlW` | func | `(i32) -> ()` |
| 357 | `EHL0.w9c8` | func | `(i32) -> (i32)` |
| 358 | `EHL0.xKmF` | func | `(i32 i32) -> ()` |
| 359 | `EHL0.bd1O` | func | `(i32) -> (i32)` |
| 360 | `EHL0.ilB4` | func | `(i32) -> (i32)` |
| 361 | `EHL0.l2bd` | func | `(i32) -> (i32)` |
| 362 | `EHL0.IKOn` | func | `(i32) -> (i32)` |
| 363 | `EHL0.SuZ7` | func | `(i32) -> (i32)` |
| 364 | `EHL0.ss2l` | func | `(i32 i32) -> ()` |
| 365 | `EHL0.WBRl` | func | `(i32 i32) -> ()` |
| 366 | `EHL0.rhh9` | func | `(i32 i32) -> ()` |
| 367 | `EHL0.WQeL` | func | `(i32 i32) -> ()` |
| 368 | `EHL0.d8qJ` | func | `(i32 i32) -> ()` |
| 369 | `EHL0.dKz9` | func | `(i32 i32) -> ()` |
| 370 | `EHL0.LkIx` | func | `(i32 i32) -> ()` |
| 371 | `EHL0.RWSA` | func | `(i32 i32 i32) -> ()` |
| 372 | `EHL0.yVJC` | func | `(i32 i32) -> ()` |
| 373 | `EHL0.K9m4` | func | `(i32 i32) -> (i32)` |
| 374 | `EHL0.eyKC` | func | `(i32) -> (i32)` |
| 375 | `EHL0.H1bo` | func | `(i32) -> (i32)` |
| 376 | `EHL0.e9Gj` | func | `(i32 i32) -> ()` |
| 377 | `EHL0.I1X9` | func | `(i32) -> (i32)` |
| 378 | `EHL0.sEdb` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `EHL0.E5UK` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `EHL0.ZT5a` | func | `(i32 i32) -> ()` |
| 381 | `EHL0.lSmc` | func | `(i32) -> (i32)` |
| 382 | `EHL0.ZVmx` | func | `(i32) -> (i32)` |
| 383 | `EHL0.vG89` | func | `(i32) -> (i32)` |
| 384 | `EHL0.CXkR` | func | `(i32) -> (i32)` |
| 385 | `EHL0.JtFQ` | func | `(i32) -> (i32)` |
| 386 | `EHL0.tyAH` | func | `(i32) -> (i32)` |
| 387 | `EHL0.mvf9` | func | `(i32 i32) -> ()` |
| 388 | `EHL0.jalZ` | func | `(i32 i32) -> (i32)` |
| 389 | `EHL0.C1Kh` | func | `(i32 i32) -> (i32)` |
| 390 | `EHL0.YmPL` | func | `(i32 i32) -> (i32)` |
| 391 | `EHL0.NPKV` | func | `(i32 i32) -> (i32)` |
| 392 | `EHL0.lxud` | func | `(i32 i32) -> (i32)` |
| 393 | `EHL0.BpjP` | func | `(i32 i32) -> (i32)` |
| 394 | `EHL0.FnGz` | func | `(f64) -> (i32)` |
| 395 | `EHL0.gPVM` | func | `(i32 i32) -> (i32)` |
| 396 | `EHL0.PZF9` | func | `(i32 i32) -> (i32)` |

## Exports

180 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `xlV5` | func | 2920 | `(i32) -> (i32)` |
| `MrXm` | func | 1643 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `YAaf` | func | 2918 | `(i32) -> (i32)` |
| `x5ko` | func | 2151 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `RJqw` | func | 1888 | `(i32 i32) -> (i32)` |
| `Ca5e` | func | 1766 | `(i32 i32 i32 i32) -> (i32)` |
| `DRet` | func | 1871 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wERc` | func | 818 | `(i32 i32) -> (i32)` |
| `UosZ` | func | 3741 | `() -> (i32)` |
| `aAlK` | func | 2758 | `(i32 i32) -> (i32)` |
| `Nc8P` | func | 2427 | `(i32 i32) -> (i32)` |
| `aJO8` | func | 3524 | `(i32 i32) -> (i32 i32)` |
| `UgBJ` | func | 3553 | `() -> (i32 i32)` |
| `eRqB` | func | 1905 | `(i32 f64 f64 f64) -> (i32)` |
| `Jug7` | func | 2170 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `ULzN` | func | 1580 | `(i32 i32) -> (i32)` |
| `cYmA` | func | 1650 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ZZRn` | func | 3535 | `(i32) -> (i32 i32)` |
| `NVAq` | func | 2898 | `(i32 i32) -> ()` |
| `HClY` | func | 1450 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `a68J` | func | 1594 | `(i32 i32 i32) -> (i32)` |
| `mUh9` | func | 1335 | `(i32 i32) -> (i32)` |
| `PhBU` | func | 3661 | `() -> ()` |
| `NqT4` | func | 3523 | `(i32 i32) -> (i32 i32)` |
| `kND6` | func | 3616 | `() -> (i32)` |
| `X7Vc` | func | 2535 | `(i32 i32) -> (i32)` |
| `Xpws` | func | 3254 | `(i32) -> (i32)` |
| `MQHl` | func | 2665 | `(i32 i32) -> ()` |
| `BRnq` | func | 3526 | `(i32 i32) -> (i32 i32)` |
| `QtuP` | func | 2756 | `(i32 i32) -> (i32)` |
| `vhvH` | func | 2923 | `(i32) -> (i32)` |
| `o4mw` | func | 3537 | `(i32) -> (i32 i32)` |
| `bXaO` | func | 1082 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `YCsi` | func | 1708 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `osFB` | func | 859 | `(i32) -> (i32)` |
| `NiLU` | func | 3528 | `(i32 i32) -> (i32 i32)` |
| `x7gR` | func | 1451 | `(i32 i32 i32 i32) -> (i32)` |
| `YgWp` | func | 1983 | `(i32) -> ()` |
| `lgzT` | func | 2961 | `(i32) -> (i32)` |
| `Jiy8` | func | 1949 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `LXS1` | func | 3659 | `(i32) -> ()` |
| `YN7j` | func | 1064 | `(i32 i32) -> (i32)` |
| `Jagc` | func | 3514 | `(i32 i32 i32) -> (i32 i32)` |
| `J8yX` | func | 2960 | `(i32) -> (i32)` |
| `Osot` | func | 556 | `(i32 f64 i32) -> (i32)` |
| `GWQ0` | func | 1810 | `(i32 f64) -> (f64)` |
| `zyKq` | func | 2026 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `fcjK` | func | 3538 | `(i32) -> (i32 i32)` |
| `YT3c` | func | 2319 | `(i32) -> (i32)` |
| `qmZf` | func | 3288 | `(i32) -> (i32)` |
| `BLEg` | func | 3757 | `(i32) -> ()` |
| `BNIM` | func | 1336 | `(i32 i32) -> ()` |
| `fbY6` | func | 1549 | `(i32 i32) -> (i32)` |
| `pFU0` | func | 3144 | `(i32 i32 i32) -> (i32)` |
| `O26y` | func | 3048 | `() -> (i32)` |
| `AWOB` | func | 3514 | `(i32 i32 i32) -> (i32 i32)` |
| `E5fo` | func | 2696 | `(i32 i32) -> ()` |
| `bdOk` | func | 2959 | `(i32) -> (i32)` |
| `mUBx` | func | 2935 | `(i32 i32 i32) -> (i32)` |
| `nzhB` | func | 2937 | `(i32) -> (i32)` |
| `k9L6` | func | 2934 | `(i32) -> ()` |
| `Uvel` | func | 2940 | `(i32) -> (i32)` |
| `gVO9` | func | 904 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `hjT4` | func | 2499 | `(i32) -> (i32)` |
| `qYnU` | func | 2163 | `() -> (i32)` |
| `fbs1` | func | 3346 | `(i32) -> (f64)` |
| `KIzY` | func | 3299 | `(i32) -> ()` |
| `xlLy` | func | 2426 | `(i32 i32) -> ()` |
| `Fja4` | func | 2933 | `(i32 i32) -> ()` |
| `poDb` | func | 2755 | `(i32 i32) -> (i32)` |
| `uw0O` | func | 2816 | `(i32) -> (f64)` |
| `Wjqp` | func | 3514 | `(i32 i32 i32) -> (i32 i32)` |
| `btyE` | func | 715 | `(i32 i32 i32) -> (i32)` |
| `iGv8` | func | 2862 | `(i32) -> (i32)` |
| `zf6L` | func | 2915 | `(i32) -> (i32)` |
| `QNxN` | func | 2757 | `(i32 i32) -> (i32)` |
| `h1tM` | func | 2909 | `() -> (i32)` |
| `wKXH` | func | 2989 | `(i32 i32) -> ()` |
| `soal` | func | 1644 | `(i32 f64 f64) -> (i32)` |
| `BsZY` | func | 1037 | `(i32 i32) -> (i32)` |
| `YRR7` | func | 918 | `(i32 i32 i32) -> (i32)` |
| `GKt7` | func | 1820 | `(i32 i32 i32) -> (i32)` |
| `G5Gc` | func | 2571 | `(i32 i32) -> (i32)` |
| `zcnh` | func | 1020 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Cufv` | func | 2922 | `(i32) -> (i32)` |
| `q7Ac` | func | 3487 | `(i32 i32 i32 i32) -> (i32)` |
| `oM0Q` | func | 3672 | `(i32) -> ()` |
| `alL0` | func | 3479 | `(i32 i32) -> (i32)` |
| `JTPJ` | func | 2914 | `(i32) -> (f64)` |
| `Rnmd` | func | 1806 | `(i32 i32) -> (i32)` |
| `yNCu` | func | 2598 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MSq6` | func | 3742 | `(f64) -> (f64)` |
| `ZN39` | func | 1739 | `(i32 i32 i32 i32) -> ()` |
| `td2P` | func | 2950 | `(i32 i32) -> (i32)` |
| `eki7` | func | 1063 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `USpv` | func | 2300 | `(i32) -> (i32)` |
| `wAEk` | func | 1714 | `() -> (i32)` |
| `Rcxb` | global | 2 | `` |
| `memory` | memory | 0 | `` |
| `GskJ` | func | 3554 | `() -> (i32 i32)` |
| `zF5T` | func | 3732 | `() -> (i32)` |
| `EjTl` | func | 3527 | `(i32 i32) -> (i32 i32)` |
| `vgiO` | func | 3522 | `(i32 i32) -> (i32 i32)` |
| `Xw7w` | func | 2092 | `(i32 i32) -> (i32)` |
| `dszC` | func | 1948 | `(i32 i32 i32 i32) -> (i32)` |
| `ny6Z` | func | 2733 | `(i32 i32 i32 i32) -> ()` |
| `P41g` | func | 2626 | `(i32 f64) -> (i32)` |
| `WBpV` | func | 1115 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zlJy` | func | 772 | `(i32 i32) -> (i32)` |
| `HSim` | func | 3579 | `(i32 i32 i32 i32) -> ()` |
| `L25L` | func | 870 | `(i32 i32) -> (i32)` |
| `Bam1` | func | 2951 | `(i32 i32) -> (i32)` |
| `swzk` | func | 2939 | `(i32 i32) -> ()` |
| `BKnu` | func | 2841 | `(i32) -> (i32)` |
| `Va38` | func | 2919 | `(i32) -> (i32)` |
| `n4sf` | func | 3540 | `(i32) -> (i32 i32)` |
| `c6sW` | func | 3493 | `(i32 i32) -> ()` |
| `VA8K` | func | 3513 | `(i32 i32 i32) -> (i32 i32)` |
| `EFhI` | func | 1665 | `(i32 i32) -> (i32)` |
| `REb4` | func | 2221 | `(i32 i32) -> ()` |
| `ATZN` | func | 3261 | `(i32) -> (i32)` |
| `LCbX` | func | 3141 | `(i32 i32) -> ()` |
| `LiQ6` | func | 2938 | `(i32) -> (i32)` |
| `WcgA` | func | 1505 | `(i32 i32 i32) -> (i32)` |
| `iVuv` | func | 2362 | `(i32 i32) -> ()` |
| `qaw7` | func | 3588 | `(i32 i32 i32) -> (i32)` |
| `rDr2` | func | 2235 | `(i32 i32) -> (i32)` |
| `d8Vr` | func | 2790 | `(i32 i32) -> (i32)` |
| `ekON` | func | 2320 | `(i32 i32 i32 i32) -> ()` |
| `luGK` | func | 830 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HUDV` | func | 3552 | `() -> (i32 i32)` |
| `ICYN` | func | 2899 | `(i32) -> (i32)` |
| `QBZm` | func | 2962 | `(i32 i32) -> ()` |
| `Lucc` | func | 2916 | `(i32) -> (i32)` |
| `bOOp` | func | 2523 | `(i32 f64) -> (i32)` |
| `XCMZ` | func | 1534 | `(i32) -> (i32)` |
| `vWux` | func | 3716 | `(i32) -> ()` |
| `BT6V` | func | 3539 | `(i32) -> (i32 i32)` |
| `hB1D` | func | 1901 | `(i32 i32) -> ()` |
| `J8so` | func | 3536 | `(i32) -> (i32 i32)` |
| `MSaS` | func | 3746 | `() -> (i32)` |
| `i3n4` | func | 1485 | `(i32 i32 i32) -> ()` |
| `ehCd` | func | 2726 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `j0EE` | func | 1545 | `(i32) -> ()` |
| `fJjU` | func | 3007 | `(i32) -> ()` |
| `e5iD` | func | 3458 | `() -> ()` |
| `WPb2` | func | 2807 | `(i32 i32 i32 i32) -> (i32)` |
| `H5BS` | func | 2067 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NED1` | func | 2242 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `hFEs` | func | 899 | `(i32 i32 i32 i32) -> (i32)` |
| `azRK` | func | 2215 | `(i32 i32 f64 f64 f64) -> ()` |
| `Qvor` | func | 3277 | `(i32) -> (i32)` |
| `DVS4` | func | 3710 | `() -> (f64)` |
| `Vgbr` | func | 2949 | `(i32) -> (i32)` |
| `SIan` | func | 2389 | `(i32 f64) -> (i32)` |
| `CrAm` | func | 2077 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pIs9` | func | 3525 | `(i32 i32) -> (i32 i32)` |
| `d0gX` | func | 1807 | `(i32 i32) -> (i32)` |
| `lBmk` | func | 1719 | `(i32) -> (i32)` |
| `oH3H` | func | 3126 | `(i32 i32) -> ()` |
| `oold` | func | 3025 | `(i32) -> ()` |
| `LT2C` | global | 1 | `` |
| `tJZD` | func | 1844 | `(i32 i32 i32 i32) -> (i32)` |
| `kkae` | func | 3047 | `(i32 i32) -> ()` |
| `acV3` | func | 1668 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `RIfl` | func | 2247 | `(i32) -> ()` |
| `YCRm` | func | 1525 | `(i32) -> (i32)` |
| `VxJF` | func | 1772 | `(i32 i32) -> (i32)` |
| `M02D` | func | 1790 | `(i32 i32) -> (i32)` |
| `ipyp` | func | 3649 | `(i32 i32 i32) -> ()` |
| `Bi2r` | func | 2921 | `(i32) -> (i32)` |
| `jRMm` | func | 3326 | `(i32) -> (i32)` |
| `tfFG` | func | 3590 | `(i32 i32 i32) -> ()` |
| `gXMc` | func | 2406 | `(i32 f64 f64 f64) -> (i32)` |
| `KOkT` | func | 3747 | `() -> (i32)` |
| `Ilsr` | func | 2917 | `(i32) -> (i32)` |
| `jC8f` | func | 1758 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iyZ1` | func | 3715 | `(i32) -> (i32)` |
| `jZnW` | func | 2189 | `(i32 i32 i32 i32) -> (i32)` |
| `psFn` | func | 3514 | `(i32 i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 898 · max 898
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2584984, `i32` = i32.const 2585972

## Functions

- 3,363 bodies · 4,701,734 code bytes · avg 1.4 KB
- instruction scan: 3,363 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 187 |
| <= 64 bytes | 120 |
| <= 128 bytes | 293 |
| <= 256 bytes | 437 |
| <= 512 bytes | 777 |
| <= 1024 bytes | 688 |
| <= 2048 bytes | 476 |
| <= 4096 bytes | 201 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 39 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 205 | 198,871 | 90,016 | local.get×26510, i32.const×9921, i32.load×5676, local.set×4930, local.tee×4652 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 109,672 | 52,929 | local.get×14945, i32.const×6246, i32.add×3137, local.set×2995, i32.load×2924 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 104,312 | 46,446 | local.get×14002, i32.const×5660, local.set×2541, i32.load×2173, i32.add×2124 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1527, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 5 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,104 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 75 | 29,603 | 14,235 | local.get×3820, i32.const×1919, local.set×726, br_if×647, i32.load×600 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 22,287 | 10,563 | local.get×2556, i32.load×1241, i32.const×1125, local.tee×1053, end×791 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 13 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,883 | 9,342 | local.get×3467, i32.const×1110, i64.store×977, i32.store×748, i64.const×569 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,394 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 24 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 32 | `(i32 i32 i32 i32) -> (i32)` | 173 | 41,498 | 18,612 | local.get×5277, i32.const×2102, local.set×1024, i32.load×942, br_if×921 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 219 | `(i32 i32) -> ()` | 10 | 38,822 | 18,759 | local.get×6655, i32.load×1840, i32.const×1378, end×1192, i32.add×1062 |
| 248 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 820 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1047 | `(i32 i32) -> (i32)` | 68 | 25,058 | 9,916 | local.get×3012, i32.const×1260, i64.store×622, local.set×494, i32.load×440 |
| 1838 | `(i32 i32) -> (i32)` | 179 | 55,225 | 19,896 | local.get×6651, i32.const×2569, i64.store×1989, i64.const×1108, i64.load×1096 |
| 2289 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2995 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3300 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3323 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDista
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 629,140 |
| `i32.const` | 265,058 |
| `local.tee` | 114,751 |
| `local.set` | 110,813 |
| `i32.load` | 106,483 |
| `i32.add` | 100,724 |
| `end` | 91,945 |
| `br_if` | 74,408 |
| `i32.store` | 53,378 |
| `block` | 43,007 |
| `i64.store` | 38,522 |
| `i64.const` | 36,623 |
| `call` | 35,371 |
| `if` | 35,321 |
| `i64.load` | 28,470 |
| `i32.sub` | 28,082 |
| `br` | 26,865 |
| `i32.eqz` | 22,486 |
| `select` | 20,162 |
| `i32.load8_u` | 19,295 |
| `i32.and` | 19,264 |
| `i32.ne` | 18,546 |
| `i32.shl` | 18,486 |
| `i32.eq` | 16,252 |
| `i32.store8` | 15,392 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,363/3,363 (degraded: 0)
