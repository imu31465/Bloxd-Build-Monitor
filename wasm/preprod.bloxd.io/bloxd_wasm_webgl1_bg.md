# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `li2brt.08939313` · analyzed 2026-12-14T23:24:00+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.a082eba3f2943951146a.wasm
> 5,250,657 bytes (5.0 MB) · sha256 `c9adb5b218e9303f…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,221,617 → 5,250,657 bytes (+29,040)
- defined functions 3,091 → 3,101
- code bytes 4,306,511 → 4,324,695
- data bytes 864,239 → 874,822
- name-section module id `6ace758669c18b39.11195` → `74a1f4e60d55ba56.11229`
- export signatures: +1 × `(i32) -> (f64)`
- export identifiers rotated by the obfuscator: 1/173 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `render-gpu (gl): AMD under ANGLE's Metal: a program failing `
- removed embedded strings: `                                                            `; `  !!""##$$%%&&''(())**++,,--.#/#############################`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,101 / 286 |
| Exports / imports | 173 / 287 |
| Code bytes (function bodies) | 4,324,695 (4.1 MB) |
| Total local variables | 33,071 |
| Instructions (scanable bodies) | 2,027,776 |
| Data segments / bytes | 4,227 / 874,822 |
| Element segments / entries | 1 / 779 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `74a1f4e60d55ba56.11229` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,600 | 186 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,161 | 3101 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,385 | 173 |
| 9 | element | 1,565 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,330,403 | 3101 |
| 11 | data | 908,989 | 4227 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Ucdo.SO0Z` | memory | `[128..14648]` |
| 0 | `Ucdo.WBc4` | func | `(i32) -> (f64)` |
| 1 | `Ucdo.lYp7` | func | `(i32) -> (i32)` |
| 2 | `Ucdo.SVcN` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Ucdo.XzDI` | func | `(i32) -> (i32)` |
| 4 | `Ucdo.a33B` | func | `(i32) -> ()` |
| 5 | `Ucdo.idET` | func | `(i32 i32) -> ()` |
| 6 | `Ucdo.ydvY` | func | `(i32 i32) -> ()` |
| 7 | `Ucdo.Beou` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Ucdo.t1uy` | func | `(i32 i32) -> (i32)` |
| 9 | `Ucdo.DNNu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `Ucdo.ZY77` | func | `(i32 i32) -> (i32)` |
| 11 | `Ucdo.Y5ne` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `Ucdo.Sfao` | func | `(i32) -> (i32)` |
| 13 | `Ucdo.SPFv` | func | `(i32 i32) -> (i32)` |
| 14 | `Ucdo.emm2` | func | `(i32 i32) -> (i32)` |
| 15 | `Ucdo.ENkO` | func | `(i32 i32) -> ()` |
| 16 | `Ucdo.ZDZh` | func | `(i32) -> (i32)` |
| 17 | `Ucdo.rc52` | func | `(i32) -> (i32)` |
| 18 | `Ucdo.W7Ey` | func | `(i32) -> (i32)` |
| 19 | `Ucdo.uLS1` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `Ucdo.vH5i` | func | `(i32) -> ()` |
| 21 | `Ucdo.jDM2` | func | `(i32 i32) -> ()` |
| 22 | `Ucdo.kQPP` | func | `(i32 i32) -> ()` |
| 23 | `Ucdo.Tvis` | func | `(i32 i32) -> (i32)` |
| 24 | `Ucdo.Sy1r` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `Ucdo.zivX` | func | `(i32) -> (i32)` |
| 26 | `Ucdo.pYI9` | func | `() -> (f64)` |
| 27 | `Ucdo.WRNf` | func | `(i32 i32) -> ()` |
| 28 | `Ucdo.dUDW` | func | `(i32) -> (i32)` |
| 29 | `Ucdo.AVL5` | func | `(i32) -> (i32)` |
| 30 | `Ucdo.j31o` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `Ucdo.h1Ab` | func | `(i32) -> (i32)` |
| 32 | `Ucdo.xEBo` | func | `(i32) -> (i32)` |
| 33 | `Ucdo.geTC` | func | `(i32) -> (i32)` |
| 34 | `Ucdo.j9Af` | func | `(i32 i32) -> (i32)` |
| 35 | `Ucdo.gYTr` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `Ucdo.qVhc` | func | `(i32) -> (i32)` |
| 37 | `Ucdo.AaNx` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `Ucdo.HDvG` | func | `(i32) -> (i32)` |
| 39 | `Ucdo.tfaS` | func | `(i32 i32) -> ()` |
| 40 | `Ucdo.XMZv` | func | `(i32 i32) -> (i32)` |
| 41 | `Ucdo.sTZ6` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `Ucdo.rXD1` | func | `(i32) -> (i32)` |
| 43 | `Ucdo.E0D3` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `Ucdo.DOPe` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `Ucdo.ljLS` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `Ucdo.OSrE` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `Ucdo.MLNL` | func | `() -> (i32)` |
| 48 | `Ucdo.MquA` | func | `(i32) -> ()` |
| 49 | `Ucdo.o5gG` | func | `(i32 i32 i32) -> ()` |
| 50 | `Ucdo.dGgd` | func | `(i32 i32) -> ()` |
| 51 | `Ucdo.LllW` | func | `(i32 i32) -> ()` |
| 52 | `Ucdo.Rb7W` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `Ucdo.ZiFk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `Ucdo.Evnq` | func | `(i32 f32 f32) -> ()` |
| 55 | `Ucdo.KmTF` | func | `(i32 f32 f32) -> ()` |
| 56 | `Ucdo.eQ73` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `Ucdo.aMhf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `Ucdo.BwMd` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `Ucdo.FIbR` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `Ucdo.IAXL` | func | `(i32 i32 i32) -> ()` |
| 61 | `Ucdo.E5GL` | func | `(i32 i32 i32) -> ()` |
| 62 | `Ucdo.UZ8e` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `Ucdo.nYiN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `Ucdo.ls4D` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `Ucdo.XKGC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `Ucdo.TwRK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `Ucdo.EsVV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `Ucdo.WLIR` | func | `(i32) -> (i32)` |
| 69 | `Ucdo.A6rF` | func | `(i32) -> ()` |
| 70 | `Ucdo.HdHP` | func | `(i32) -> (i32)` |
| 71 | `Ucdo.z0hb` | func | `(i32 i32) -> (i32)` |
| 72 | `Ucdo.Shuo` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `Ucdo.g3Kb` | func | `(i32 i32 i32) -> ()` |
| 74 | `Ucdo.YihW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `Ucdo.VsHX` | func | `() -> (f64)` |
| 76 | `Ucdo.M9iL` | func | `() -> (f64)` |
| 77 | `Ucdo.IlYo` | func | `(i32 i32) -> ()` |
| 78 | `Ucdo.FUB3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `Ucdo.XnJa` | func | `(i32 i32 i32) -> ()` |
| 80 | `Ucdo.cEXa` | func | `(i32 i32 i32) -> ()` |
| 81 | `Ucdo.if0V` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `Ucdo.CoaV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `Ucdo.zyfB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `Ucdo.fXnT` | func | `(i32 i32) -> ()` |
| 85 | `Ucdo.QzMN` | func | `(i32 i32) -> ()` |
| 86 | `Ucdo.A1bK` | func | `(i32 i32 i32) -> ()` |
| 87 | `Ucdo.PrJw` | func | `(i32 i32 i32) -> ()` |
| 88 | `Ucdo.P53n` | func | `(i32) -> (i32)` |
| 89 | `Ucdo.RKOI` | func | `(i32 i32) -> ()` |
| 90 | `Ucdo.NzMK` | func | `(i32 i32) -> ()` |
| 91 | `Ucdo.fz1L` | func | `(i32 i32 i32) -> ()` |
| 92 | `Ucdo.Pex0` | func | `(i32 i32 i32) -> ()` |
| 93 | `Ucdo.HblP` | func | `(i32) -> (i32)` |
| 94 | `Ucdo.QHJx` | func | `(i32) -> (i32)` |
| 95 | `Ucdo.gX8r` | func | `(i32 i32) -> (i32)` |
| 96 | `Ucdo.bNCt` | func | `(i32 i32) -> (i32)` |
| 97 | `Ucdo.zwCI` | func | `(i32 i32) -> ()` |
| 98 | `Ucdo.FGBJ` | func | `(i32 i32) -> ()` |
| 99 | `Ucdo.Z0xy` | func | `(i32 i32 i32) -> ()` |
| 100 | `Ucdo.BkxR` | func | `(i32 i32 i32) -> ()` |
| 101 | `Ucdo.Du5S` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `Ucdo.hXTN` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `Ucdo.Q5sf` | func | `(i32 i32 f32) -> ()` |
| 104 | `Ucdo.YMAE` | func | `(i32 i32 f32) -> ()` |
| 105 | `Ucdo.bsTA` | func | `(i32 i32 i32) -> ()` |
| 106 | `Ucdo.RIik` | func | `(i32 i32 i32) -> ()` |
| 107 | `Ucdo.UJlX` | func | `(i32 i32 i32) -> ()` |
| 108 | `Ucdo.aOGJ` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `Ucdo.TZu7` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `Ucdo.STX9` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `Ucdo.YIn4` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `Ucdo.wRge` | func | `(i32 i32) -> ()` |
| 113 | `Ucdo.FEtO` | func | `(i32 i32) -> ()` |
| 114 | `Ucdo.qryx` | func | `(i32 i32) -> ()` |
| 115 | `Ucdo.eyb5` | func | `(i32 i32) -> ()` |
| 116 | `Ucdo.uhc3` | func | `(i32) -> (i32)` |
| 117 | `Ucdo.Yoz8` | func | `(i32) -> (i32)` |
| 118 | `Ucdo.KK3x` | func | `(i32) -> (i32)` |
| 119 | `Ucdo.wRKh` | func | `(i32) -> (i32)` |
| 120 | `Ucdo.f1HG` | func | `(i32 i32) -> ()` |
| 121 | `Ucdo.yiek` | func | `(i32 i32) -> ()` |
| 122 | `Ucdo.iri5` | func | `(i32 i32) -> ()` |
| 123 | `Ucdo.HebJ` | func | `(i32 i32) -> ()` |
| 124 | `Ucdo.Og7s` | func | `(i32 i32) -> (i32)` |
| 125 | `Ucdo.WcLw` | func | `(i32 i32) -> (i32)` |
| 126 | `Ucdo.Q7sz` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `Ucdo.bio6` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `Ucdo.tyfH` | func | `(i32) -> (i32)` |
| 129 | `Ucdo.RAN9` | func | `(i32) -> (i32)` |
| 130 | `Ucdo.VYQw` | func | `(i32 i32) -> ()` |
| 131 | `Ucdo.MfyO` | func | `(i32 i32) -> ()` |
| 132 | `Ucdo.k2Rw` | func | `(i32) -> (i32)` |
| 133 | `Ucdo.mVTj` | func | `(i32) -> (i32)` |
| 134 | `Ucdo.xnoc` | func | `(i32) -> (i32)` |
| 135 | `Ucdo.bqzm` | func | `(i32 i32) -> ()` |
| 136 | `Ucdo.wlaM` | func | `(i32 i32) -> ()` |
| 137 | `Ucdo.aNjN` | func | `(i32 i32 i32) -> ()` |
| 138 | `Ucdo.DnnQ` | func | `(i32 i32 i32) -> ()` |
| 139 | `Ucdo.wKVo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `Ucdo.t18Z` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `Ucdo.DiVM` | func | `(i32 i32) -> ()` |
| 142 | `Ucdo.f28Y` | func | `(i32 i32 i32) -> ()` |
| 143 | `Ucdo.fLyG` | func | `(i32 i32 i32) -> ()` |
| 144 | `Ucdo.ZiqG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `Ucdo.Zi8E` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `Ucdo.uap9` | func | `(i32 i32 i32) -> ()` |
| 147 | `Ucdo.lUYa` | func | `(i32 i32 i32) -> ()` |
| 148 | `Ucdo.yrv9` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `Ucdo.SpSj` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `Ucdo.iavE` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `Ucdo.Nsmk` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `Ucdo.V0yp` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `Ucdo.p1Cm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `Ucdo.Twny` | func | `(i32) -> (i32)` |
| 155 | `Ucdo.sS25` | func | `(i32) -> (i32)` |
| 156 | `Ucdo.LvJ5` | func | `(i32) -> (i32)` |
| 157 | `Ucdo.NFeL` | func | `(i32) -> (i32)` |
| 158 | `Ucdo.ccqB` | func | `() -> (i32)` |
| 159 | `Ucdo.U8l6` | func | `() -> (i32)` |
| 160 | `Ucdo.GSB5` | func | `() -> (i32)` |
| 161 | `Ucdo.OxsI` | func | `() -> (i32)` |
| 162 | `Ucdo.XkaZ` | func | `(i32 i32) -> (i32)` |
| 163 | `Ucdo.UNO4` | func | `(i32) -> ()` |
| 164 | `Ucdo.geF9` | func | `(i32 i32) -> (i32)` |
| 165 | `Ucdo.VMJv` | func | `(i32) -> (i32)` |
| 166 | `Ucdo.I8xF` | func | `(i32) -> (i32)` |
| 167 | `Ucdo.DWwO` | func | `(i32 i32) -> ()` |
| 168 | `Ucdo.BV73` | func | `(i32) -> (i32)` |
| 169 | `Ucdo.Zgx5` | func | `(i32 i32) -> ()` |
| 170 | `Ucdo.u3Wd` | func | `(i32) -> (i32)` |
| 171 | `Ucdo.UsGR` | func | `(i32) -> (i32)` |
| 172 | `Ucdo.Ojfx` | func | `(i32) -> ()` |
| 173 | `Ucdo.gSm3` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `Ucdo.uPHS` | func | `(i32) -> (i32)` |
| 175 | `Ucdo.AEdP` | func | `(i32) -> (i32)` |
| 176 | `Ucdo.KUrs` | func | `(i32 i32) -> (i32)` |
| 177 | `Ucdo.ve8z` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `Ucdo.XMP0` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `Ucdo.AA5V` | func | `(i32) -> (i32)` |
| 180 | `Ucdo.GuDt` | func | `(i32) -> (i32)` |
| 181 | `Ucdo.gTiD` | func | `(i32) -> (i32)` |
| 182 | `Ucdo.M5iS` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `Ucdo.UtPo` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `Ucdo.pOq6` | func | `(i32 i32) -> ()` |
| 185 | `Ucdo.GgGJ` | func | `(i32 i32 i32) -> ()` |
| 186 | `Ucdo.ySZ5` | func | `(i32 i32) -> ()` |
| 187 | `Ucdo.RyRo` | func | `(i32 i32 i32) -> ()` |
| 188 | `Ucdo.LmgX` | func | `(i32) -> ()` |
| 189 | `Ucdo.gT3m` | func | `(i32 i32) -> ()` |
| 190 | `Ucdo.pV6T` | func | `(i32 i32) -> ()` |
| 191 | `Ucdo.ofmY` | func | `(i32 i32) -> ()` |
| 192 | `Ucdo.but6` | func | `(i32 i32) -> ()` |
| 193 | `Ucdo.Pntc` | func | `(i32) -> (i32)` |
| 194 | `Ucdo.LN2z` | func | `(i32 i32) -> (i32)` |
| 195 | `Ucdo.Wfni` | func | `(i32) -> ()` |
| 196 | `Ucdo.FUx5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `Ucdo.FOdK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `Ucdo.rAGH` | func | `(i32 i32) -> ()` |
| 199 | `Ucdo.YzI2` | func | `(i32 i32) -> ()` |
| 200 | `Ucdo.Nm1G` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `Ucdo.ySh2` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `Ucdo.mkYg` | func | `(i32 f32) -> ()` |
| 203 | `Ucdo.QOsH` | func | `(i32 f32) -> ()` |
| 204 | `Ucdo.f0c9` | func | `(i32 i32) -> ()` |
| 205 | `Ucdo.p3aW` | func | `(i32 i32) -> ()` |
| 206 | `Ucdo.qRUz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `Ucdo.SqeI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `Ucdo.TAc5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `Ucdo.bqFo` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `Ucdo.RBlY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `Ucdo.AOpO` | func | `(i32) -> (i32)` |
| 212 | `Ucdo.jh7T` | func | `(i32) -> (i32)` |
| 213 | `Ucdo.floU` | func | `(i32 i32 i32) -> ()` |
| 214 | `Ucdo.EFP2` | func | `(i32 i32 i32) -> ()` |
| 215 | `Ucdo.Ub1t` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `Ucdo.J7a1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `Ucdo.bYkX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `Ucdo.XleH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `Ucdo.RZqj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `Ucdo.rLWk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `Ucdo.o7Sf` | func | `(i32 i32) -> ()` |
| 222 | `Ucdo.feLG` | func | `(i32 i32) -> ()` |
| 223 | `Ucdo.eQM6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `Ucdo.yODk` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `Ucdo.mQrC` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `Ucdo.QAdm` | func | `(i32 i32) -> ()` |
| 227 | `Ucdo.N5bG` | func | `(i32 i32) -> ()` |
| 228 | `Ucdo.P1aA` | func | `(i32 i32 i32) -> (i32)` |
| 229 | `Ucdo.Ch6i` | func | `(i32) -> (i32)` |
| 230 | `Ucdo.xFvm` | func | `(i32) -> (i32)` |
| 231 | `Ucdo.PxmV` | func | `(i32 i32) -> ()` |
| 232 | `Ucdo.ZcOa` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `Ucdo.wSF4` | func | `(i32 i32) -> ()` |
| 234 | `Ucdo.wTUA` | func | `(i32 i32) -> ()` |
| 235 | `Ucdo.qesK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `Ucdo.P5kK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 237 | `Ucdo.bgUv` | func | `(i32 i32 i32) -> ()` |
| 238 | `Ucdo.YPKp` | func | `(i32 i32 i32) -> ()` |
| 239 | `Ucdo.GGJE` | func | `(i32 i32) -> ()` |
| 240 | `Ucdo.QZiF` | func | `(i32 i32) -> ()` |
| 241 | `Ucdo.lr3p` | func | `(i32 i32) -> ()` |
| 242 | `Ucdo.wcgE` | func | `(i32 i32) -> ()` |
| 243 | `Ucdo.l6M9` | func | `(i32 i32) -> ()` |
| 244 | `Ucdo.IrdB` | func | `(i32 i32) -> ()` |
| 245 | `Ucdo.Wlib` | func | `(i32 f32 f32) -> ()` |
| 246 | `Ucdo.P2vB` | func | `(i32 f32 f32) -> ()` |
| 247 | `Ucdo.Y1VE` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `Ucdo.h4vb` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `Ucdo.xEyN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `Ucdo.ZAMA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `Ucdo.vwkL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `Ucdo.t3UQ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `Ucdo.jFGC` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `Ucdo.Q2nJ` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `Ucdo.fqcj` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `Ucdo.kovX` | func | `(i32 i32) -> ()` |
| 257 | `Ucdo.G4is` | func | `(i32 i32) -> ()` |
| 258 | `Ucdo.xOHV` | func | `(i32 i32) -> ()` |
| 259 | `Ucdo.LmZ6` | func | `(i32 i32) -> ()` |
| 260 | `Ucdo.bPdZ` | func | `(i32 i32) -> ()` |
| 261 | `Ucdo.p3vL` | func | `(i32 i32) -> ()` |
| 262 | `Ucdo.iFPV` | func | `(i32 i32) -> ()` |
| 263 | `Ucdo.V5hs` | func | `(i32 i32) -> ()` |
| 264 | `Ucdo.nCjz` | func | `(i32) -> (i32)` |
| 265 | `Ucdo.gp9K` | func | `(i32) -> (i32)` |
| 266 | `Ucdo.RplO` | func | `(i32) -> (i32)` |
| 267 | `Ucdo.IttP` | func | `(i32) -> (i32)` |
| 268 | `Ucdo.krn9` | func | `(i32) -> ()` |
| 269 | `Ucdo.I7Oq` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `Ucdo.UTi6` | func | `(i32) -> ()` |
| 271 | `Ucdo.zjLO` | func | `(i32) -> (i32)` |
| 272 | `Ucdo.vdx1` | func | `(i32) -> (i32)` |
| 273 | `Ucdo.ABpw` | func | `(i32 i32) -> ()` |
| 274 | `Ucdo.OTD0` | func | `(i32) -> ()` |
| 275 | `Ucdo.X5Gp` | func | `(i32 i32) -> ()` |
| 276 | `Ucdo.ywHb` | func | `(i32) -> (i32)` |
| 277 | `Ucdo.Mm4M` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `Ucdo.C3oo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `Ucdo.NNEZ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `Ucdo.O0Ev` | func | `(i32 i32) -> (i32)` |
| 281 | `Ucdo.UkRj` | func | `(i32 i32) -> (i32)` |
| 282 | `Ucdo.DHHj` | func | `(i32 i32) -> (i32)` |
| 283 | `Ucdo.lV9R` | func | `(f64) -> (i32)` |
| 284 | `Ucdo.BL8j` | func | `(i32 i32) -> (i32)` |
| 285 | `Ucdo.UqpV` | func | `(i32 i32) -> (i32)` |

## Exports

173 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `HARH` | func | 2271 | `(i32 f64) -> (i32)` |
| `TSk9` | func | 1828 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aMMe` | func | 2482 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `mo59` | func | 2164 | `(i32 i32) -> ()` |
| `SQgT` | func | 1966 | `(i32 i32) -> ()` |
| `hoov` | func | 3191 | `(i32) -> (i32 i32)` |
| `I6fh` | func | 1661 | `(i32 i32) -> (i32)` |
| `x6vx` | func | 1322 | `(i32 i32 i32) -> (i32)` |
| `Exex` | func | 2642 | `(i32) -> (i32)` |
| `QtVn` | func | 1387 | `(i32) -> ()` |
| `gQrD` | global | 1 | `` |
| `ptez` | func | 3181 | `(i32 i32) -> (i32 i32)` |
| `qob3` | func | 1578 | `(i32 i32) -> (i32)` |
| `Vp3N` | func | 2830 | `(i32 i32 i32) -> (i32)` |
| `kgWS` | func | 3193 | `(i32) -> (i32 i32)` |
| `FURP` | func | 3205 | `() -> (i32 i32)` |
| `IrLX` | func | 2622 | `(i32) -> (i32)` |
| `XEUF` | func | 2639 | `(i32) -> (i32)` |
| `ufmj` | func | 1909 | `() -> (i32)` |
| `YZF9` | func | 2663 | `(i32 i32) -> ()` |
| `HGq3` | func | 3186 | `(i32 i32) -> (i32 i32)` |
| `lzDg` | func | 2430 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `y9lm` | func | 2434 | `(i32 i32) -> ()` |
| `Ag9h` | func | 2705 | `(i32) -> ()` |
| `sODr` | func | 1899 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ekzq` | func | 2125 | `(i32 f64) -> (i32)` |
| `qyjC` | func | 1534 | `(i32 i32 i32 i32) -> ()` |
| `LSjD` | func | 643 | `(i32 i32) -> (i32)` |
| `sKJv` | func | 1269 | `(i32 i32 i32 i32) -> (i32)` |
| `CgU1` | func | 2314 | `(i32 i32) -> (i32)` |
| `bwnf` | func | 2636 | `(i32 i32) -> ()` |
| `g0U7` | func | 3229 | `(i32 i32 i32 i32) -> ()` |
| `i2qR` | func | 1934 | `(i32 i32 i32 i32) -> (i32)` |
| `uAlZ` | func | 3353 | `(i32) -> (i32)` |
| `FHTe` | func | 1591 | `(i32 i32) -> (i32)` |
| `z6BS` | func | 3182 | `(i32 i32) -> (i32 i32)` |
| `XznT` | func | 2638 | `(i32 i32 i32) -> (i32)` |
| `mFKe` | func | 2640 | `(i32) -> (i32)` |
| `goJb` | func | 2401 | `(i32 f64) -> (i32)` |
| `URiN` | func | 589 | `(i32 i32 i32) -> (i32)` |
| `hb12` | func | 2637 | `(i32) -> ()` |
| `TdIq` | func | 1834 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `tcVB` | func | 1346 | `(i32) -> (i32)` |
| `YfA3` | func | 2628 | `(i32) -> (i32)` |
| `U7Ot` | func | 2058 | `(i32 i32 i32 i32) -> ()` |
| `Ez6A` | func | 3237 | `(i32 i32 i32) -> ()` |
| `H8u7` | func | 2142 | `(i32 f64 f64 f64) -> (i32)` |
| `brQe` | func | 2660 | `(i32) -> (i32)` |
| `pvsY` | func | 3185 | `(i32 i32) -> (i32 i32)` |
| `CUWz` | func | 3192 | `(i32) -> (i32 i32)` |
| `EEBR` | func | 700 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `c50R` | func | 2629 | `(i32) -> (i32)` |
| `eDRe` | func | 3292 | `(i32 i32 i32) -> ()` |
| `FRF5` | func | 3300 | `() -> ()` |
| `tp8O` | func | 2621 | `(i32) -> (f64)` |
| `dioQ` | func | 3377 | `() -> (i32)` |
| `dXdM` | func | 3175 | `(i32 i32 i32) -> (i32 i32)` |
| `bugm` | func | 1390 | `(i32 i32) -> (i32)` |
| `SoZm` | func | 3207 | `() -> (i32 i32)` |
| `y4uU` | func | 2706 | `() -> (i32)` |
| `aetW` | func | 940 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `D9A8` | func | 921 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `EA6z` | func | 2627 | `(i32) -> (i32)` |
| `p3eJ` | func | 1513 | `(i32) -> (i32)` |
| `IA09` | func | 2488 | `(i32 i32) -> (i32)` |
| `vZ34` | func | 2607 | `(i32 i32) -> ()` |
| `qgL2` | func | 3000 | `(i32) -> (i32)` |
| `d661` | func | 3195 | `(i32) -> (i32 i32)` |
| `ECHL` | func | 2641 | `(i32 i32) -> ()` |
| `S2en` | func | 3145 | `(i32 i32) -> (i32)` |
| `G0jT` | func | 2489 | `(i32 i32) -> (i32)` |
| `H2lp` | func | 3125 | `() -> ()` |
| `WYlS` | func | 2338 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `opNP` | func | 3187 | `(i32 i32) -> (i32 i32)` |
| `CzoW` | func | 2661 | `(i32) -> (i32)` |
| `xEqR` | func | 3376 | `() -> (i32)` |
| `qrqe` | func | 2537 | `(i32) -> (f64)` |
| `Hah2` | func | 1303 | `(i32 i32 i32) -> ()` |
| `aqSr` | func | 2057 | `(i32) -> (i32)` |
| `XXY0` | func | 3194 | `(i32) -> (i32 i32)` |
| `DNf4` | func | 2976 | `(i32) -> ()` |
| `FGNa` | func | 2691 | `(i32 i32) -> ()` |
| `L6ho` | func | 2608 | `(i32) -> (i32)` |
| `cWZh` | func | 2651 | `(i32) -> (i32)` |
| `T64U` | func | 2630 | `(i32) -> (i32)` |
| `ogJ5` | func | 2816 | `(i32 i32) -> ()` |
| `Izn2` | func | 1451 | `(i32 f64 f64) -> (i32)` |
| `etDU` | func | 2955 | `(i32) -> (i32)` |
| `olok` | global | 2 | `` |
| `cR03` | func | 3264 | `() -> (i32)` |
| `tYHY` | func | 2662 | `(i32) -> (i32)` |
| `djSZ` | func | 2725 | `(i32) -> ()` |
| `kWuT` | func | 3157 | `(i32 i32) -> ()` |
| `VIdi` | func | 1158 | `(i32 i32) -> ()` |
| `HgBL` | func | 3151 | `(i32 i32 i32 i32) -> (i32)` |
| `o6m7` | func | 1338 | `(i32) -> (i32)` |
| `vug9` | func | 2652 | `(i32 i32) -> (i32)` |
| `hVCd` | func | 2965 | `(i32) -> (i32)` |
| `aJHo` | func | 1648 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `B3gU` | func | 2935 | `(i32) -> (i32)` |
| `gcYK` | func | 2941 | `(i32) -> (i32)` |
| `SudT` | func | 1677 | `(i32 f64 f64 f64) -> (i32)` |
| `R7L0` | func | 882 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `RSX9` | func | 3206 | `() -> (i32 i32)` |
| `TB3k` | func | 1718 | `(i32 i32 i32 i32) -> (i32)` |
| `sJI9` | func | 2283 | `(i32 i32) -> (i32)` |
| `piLn` | func | 2653 | `(i32 i32) -> (i32)` |
| `s7jl` | func | 1557 | `(i32 i32 i32 i32) -> (i32)` |
| `xQXl` | func | 2626 | `(i32) -> (i32)` |
| `Ri4b` | func | 2188 | `(i32 i32) -> (i32)` |
| `Fc17` | func | 435 | `(i32 f64 i32) -> (i32)` |
| `g90r` | func | 1748 | `(i32) -> ()` |
| `Fnt8` | func | 1505 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `JT4F` | func | 1959 | `(i32 i32 f64 f64 f64) -> ()` |
| `ETp5` | func | 3238 | `(i32 i32) -> ()` |
| `td2Z` | func | 3299 | `(i32) -> ()` |
| `HR5z` | func | 2744 | `(i32 i32) -> ()` |
| `m72k` | func | 2623 | `(i32) -> (i32)` |
| `Fl0v` | func | 1552 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vWmH` | func | 1628 | `(i32 i32 i32 i32) -> (i32)` |
| `tgng` | func | 688 | `(i32 i32) -> (i32)` |
| `SxcQ` | func | 2559 | `(i32) -> (i32)` |
| `u5KO` | func | 2040 | `(i32) -> (i32)` |
| `EARc` | func | 2745 | `() -> (i32)` |
| `hxIE` | func | 1473 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `ffdE` | func | 2246 | `(i32) -> (i32)` |
| `SbyI` | func | 2400 | `(i32 i32) -> ()` |
| `DWv2` | func | 1361 | `(i32 i32) -> (i32)` |
| `lsl6` | func | 761 | `(i32 i32 i32 i32) -> (i32)` |
| `yvn2` | func | 2486 | `(i32 i32) -> (i32)` |
| `qaVU` | func | 1450 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `bQr7` | func | 3308 | `(i32) -> ()` |
| `tDtl` | func | 3176 | `(i32 i32 i32) -> (i32 i32)` |
| `Ezzg` | func | 1991 | `(i32) -> ()` |
| `lS2V` | func | 1673 | `(i32 i32) -> ()` |
| `GGAU` | func | 1788 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `WdI9` | func | 3184 | `(i32 i32) -> (i32 i32)` |
| `wPGE` | func | 1595 | `(i32 f64) -> (f64)` |
| `oZ17` | func | 922 | `(i32 i32) -> (i32)` |
| `FyaK` | func | 1157 | `(i32 i32) -> (i32)` |
| `drlJ` | func | 785 | `(i32 i32 i32) -> (i32)` |
| `Jy8B` | func | 2577 | `(i32) -> (i32)` |
| `Eckz` | func | 2464 | `(i32 i32 i32 i32) -> ()` |
| `VUfF` | func | 723 | `(f64) -> (f64)` |
| `XnLe` | func | 1592 | `(i32 i32) -> (i32)` |
| `MAZg` | func | 1456 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `MXDo` | func | 962 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `InWE` | func | 1730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `A8X5` | func | 2624 | `(i32) -> (i32)` |
| `SsZk` | func | 1509 | `() -> (i32)` |
| `xmPE` | func | 2828 | `(i32 i32) -> ()` |
| `ssLG` | func | 1916 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `NFuG` | func | 1978 | `(i32 i32) -> (i32)` |
| `We6Z` | func | 3183 | `(i32 i32) -> (i32 i32)` |
| `MdXJ` | func | 3348 | `() -> (f64)` |
| `kh6A` | func | 1606 | `(i32 i32 i32) -> (i32)` |
| `vCwz` | func | 898 | `(i32 i32) -> (i32)` |
| `quBF` | func | 2098 | `(i32 i32) -> ()` |
| `ZsWM` | func | 1268 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `kIqZ` | func | 3354 | `(i32) -> ()` |
| `Plm3` | func | 1985 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `vdRi` | func | 2518 | `(i32 i32) -> (i32)` |
| `I63Z` | func | 1476 | `(i32 i32) -> (i32)` |
| `uAUt` | func | 734 | `(i32 i32) -> (i32)` |
| `XXCv` | func | 1848 | `(i32 i32) -> (i32)` |
| `qWhG` | func | 3194 | `(i32) -> (i32 i32)` |
| `IRlZ` | func | 724 | `(i32) -> (i32)` |
| `CoHu` | func | 1406 | `(i32 i32 i32) -> (i32)` |
| `L9QS` | func | 2531 | `(i32 i32 i32 i32) -> (i32)` |
| `q4s4` | func | 2625 | `(i32) -> (i32)` |
| `wEVy` | func | 2487 | `(i32 i32) -> (i32)` |
| `rDCU` | func | 1563 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 780 · max 780
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2095144, `i32` = i32.const 2095780

## Functions

- 3,101 bodies · 4,324,695 code bytes · avg 1.4 KB
- instruction scan: 3,101 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 106 |
| <= 128 bytes | 264 |
| <= 256 bytes | 393 |
| <= 512 bytes | 742 |
| <= 1024 bytes | 628 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 99 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,439 | 90,256 | local.get×26577, i32.const×9951, i32.load×5687, local.set×4940, local.tee×4660 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 143 | 110,531 | 53,524 | local.get×14984, i32.const×6382, i32.add×3165, local.set×3020, i32.load×2965 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 136 | 63,629 | 28,851 | local.get×8387, i32.const×3668, local.set×1601, i32.add×1425, i32.load×1350 |
| 3 | `(i32 i32) -> ()` | 104 | 34,279 | 15,796 | local.get×4386, i32.const×1522, local.set×936, local.tee×840, i32.load×793 |
| 4 | `(i32 i32) -> ()` | 69 | 36,710 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,693 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,444 | 9,665 | local.get×2409, i32.load×1251, local.tee×1014, i32.const×944, end×685 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,650 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 65 | 19,589 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 20 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 70 | 30,134 | 13,804 | local.get×3805, i32.const×1701, i32.load×767, local.set×739, i32.add×692 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 39 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 212 | `(i32 i32) -> ()` | 10 | 36,471 | 17,617 | local.get×6249, i32.load×1725, i32.const×1303, end×1118, i32.add×997 |
| 231 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 764 | `(i32 i32 i32 i32) -> ()` | 73 | 31,282 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1692 | `(i32 i32) -> (i32)` | 178 | 55,539 | 20,109 | local.get×6694, i32.const×2601, i64.store×1982, i64.const×1101, i64.load×1096 |
| 2136 | `(i32 i32) -> ()` | 111 | 40,318 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2772 | `(i32 i32) -> ()` | 404 | 144,253 | 64,823 | local.get×18594, i32.const×8104, local.set×3861, i32.load×3157, end×2814 |
| 3049 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3071 | `(i32 i32) -> ()` | 146 | 34,286 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4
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
| `local.get` | 577,846 |
| `i32.const` | 242,904 |
| `local.tee` | 105,455 |
| `local.set` | 102,172 |
| `i32.load` | 99,914 |
| `i32.add` | 93,237 |
| `end` | 85,504 |
| `br_if` | 69,922 |
| `i32.store` | 49,350 |
| `block` | 40,155 |
| `i64.store` | 34,635 |
| `i64.const` | 34,430 |
| `if` | 32,724 |
| `call` | 31,666 |
| `i32.sub` | 25,856 |
| `i64.load` | 25,562 |
| `br` | 25,221 |
| `i32.eqz` | 21,279 |
| `i32.and` | 18,053 |
| `select` | 18,042 |
| `i32.shl` | 17,571 |
| `i32.ne` | 17,246 |
| `i32.load8_u` | 17,087 |
| `i32.eq` | 15,402 |
| `i32.store8` | 13,607 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,101/3,101 (degraded: 0)
