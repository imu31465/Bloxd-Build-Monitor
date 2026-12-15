# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `bgtm8b.a4ed267c` · analyzed 2026-12-15T20:42:37+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.9c3f4a3636a4a4c48ab9.wasm
> 5,250,949 bytes (5.0 MB) · sha256 `82a12ac5223486bc…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,251,671 → 5,250,949 bytes (-722)
- code bytes 4,325,057 → 4,325,056
- data bytes 875,475 → 874,754
- name-section module id `ad0897aa41bd77da.11229` → `4d8bce883aa8f06d.11229` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/173 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,101 / 286 |
| Exports / imports | 173 / 287 |
| Code bytes (function bodies) | 4,325,056 (4.1 MB) |
| Total local variables | 33,072 |
| Instructions (scanable bodies) | 2,027,955 |
| Data segments / bytes | 4,227 / 874,754 |
| Element segments / entries | 1 / 779 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `4d8bce883aa8f06d.11229` |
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
| 10 | code | 4,330,764 | 3101 |
| 11 | data | 908,920 | 4227 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ekqY.A5VE` | memory | `[128..14648]` |
| 0 | `ekqY.p4pd` | func | `(i32) -> (f64)` |
| 1 | `ekqY.DUqN` | func | `(i32) -> (i32)` |
| 2 | `ekqY.WluM` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `ekqY.cqyb` | func | `(i32) -> (i32)` |
| 4 | `ekqY.c1ml` | func | `(i32) -> ()` |
| 5 | `ekqY.sU9k` | func | `(i32 i32) -> ()` |
| 6 | `ekqY.ooxM` | func | `(i32 i32) -> ()` |
| 7 | `ekqY.lf2q` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `ekqY.VWp4` | func | `(i32 i32) -> (i32)` |
| 9 | `ekqY.dKWW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `ekqY.apx1` | func | `(i32 i32) -> (i32)` |
| 11 | `ekqY.G2jc` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `ekqY.jDaP` | func | `(i32) -> (i32)` |
| 13 | `ekqY.fL1I` | func | `(i32 i32) -> (i32)` |
| 14 | `ekqY.yVUV` | func | `(i32 i32) -> (i32)` |
| 15 | `ekqY.dySb` | func | `(i32 i32) -> ()` |
| 16 | `ekqY.Hjef` | func | `(i32) -> (i32)` |
| 17 | `ekqY.AhJC` | func | `(i32) -> (i32)` |
| 18 | `ekqY.Vknx` | func | `(i32) -> (i32)` |
| 19 | `ekqY.ISvL` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `ekqY.zwpA` | func | `(i32) -> ()` |
| 21 | `ekqY.TG4Y` | func | `(i32 i32) -> ()` |
| 22 | `ekqY.yv8T` | func | `(i32 i32) -> ()` |
| 23 | `ekqY.Mw0v` | func | `(i32 i32) -> (i32)` |
| 24 | `ekqY.Jx3N` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `ekqY.kMPl` | func | `(i32) -> (i32)` |
| 26 | `ekqY.Fcba` | func | `() -> (f64)` |
| 27 | `ekqY.L5jw` | func | `(i32 i32) -> ()` |
| 28 | `ekqY.Ivm0` | func | `(i32) -> (i32)` |
| 29 | `ekqY.bqaf` | func | `(i32) -> (i32)` |
| 30 | `ekqY.jYDJ` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `ekqY.BQYL` | func | `(i32) -> (i32)` |
| 32 | `ekqY.ersZ` | func | `(i32) -> (i32)` |
| 33 | `ekqY.pEr2` | func | `(i32) -> (i32)` |
| 34 | `ekqY.CEIB` | func | `(i32 i32) -> (i32)` |
| 35 | `ekqY.iF9Z` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `ekqY.mvzH` | func | `(i32) -> (i32)` |
| 37 | `ekqY.mwxd` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `ekqY.bo7x` | func | `(i32) -> (i32)` |
| 39 | `ekqY.oDPy` | func | `(i32 i32) -> ()` |
| 40 | `ekqY.ixGd` | func | `(i32 i32) -> (i32)` |
| 41 | `ekqY.LQko` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `ekqY.XQMH` | func | `(i32) -> (i32)` |
| 43 | `ekqY.wEJI` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `ekqY.WDWO` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `ekqY.VpVH` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `ekqY.zklf` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `ekqY.ry9t` | func | `() -> (i32)` |
| 48 | `ekqY.fcu3` | func | `(i32) -> ()` |
| 49 | `ekqY.fhoV` | func | `(i32 i32 i32) -> ()` |
| 50 | `ekqY.wMy0` | func | `(i32 i32) -> ()` |
| 51 | `ekqY.Afcw` | func | `(i32 i32) -> ()` |
| 52 | `ekqY.ask6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `ekqY.Ig3G` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `ekqY.h4Cz` | func | `(i32 f32 f32) -> ()` |
| 55 | `ekqY.Mrzs` | func | `(i32 f32 f32) -> ()` |
| 56 | `ekqY.Zt7P` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `ekqY.InY8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `ekqY.mGyI` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `ekqY.oMHE` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `ekqY.RXrT` | func | `(i32 i32 i32) -> ()` |
| 61 | `ekqY.kyFQ` | func | `(i32 i32 i32) -> ()` |
| 62 | `ekqY.WAR2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `ekqY.N8dd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `ekqY.UoYT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `ekqY.KAO5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `ekqY.gGeZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `ekqY.qsgV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `ekqY.aKdh` | func | `(i32) -> (i32)` |
| 69 | `ekqY.uF0G` | func | `(i32) -> ()` |
| 70 | `ekqY.a2zg` | func | `(i32) -> (i32)` |
| 71 | `ekqY.wbDU` | func | `(i32 i32) -> (i32)` |
| 72 | `ekqY.w6CJ` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `ekqY.GdXH` | func | `(i32 i32 i32) -> ()` |
| 74 | `ekqY.QwBL` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `ekqY.ze8a` | func | `() -> (f64)` |
| 76 | `ekqY.b3rY` | func | `() -> (f64)` |
| 77 | `ekqY.qcwk` | func | `(i32 i32) -> ()` |
| 78 | `ekqY.UtDW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `ekqY.frfY` | func | `(i32 i32 i32) -> ()` |
| 80 | `ekqY.LRmq` | func | `(i32 i32 i32) -> ()` |
| 81 | `ekqY.oFbr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `ekqY.BtXv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `ekqY.IuKk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `ekqY.oQ5c` | func | `(i32 i32) -> ()` |
| 85 | `ekqY.FDlZ` | func | `(i32 i32) -> ()` |
| 86 | `ekqY.B9Cu` | func | `(i32 i32 i32) -> ()` |
| 87 | `ekqY.DTn7` | func | `(i32 i32 i32) -> ()` |
| 88 | `ekqY.pnb1` | func | `(i32) -> (i32)` |
| 89 | `ekqY.eOfI` | func | `(i32 i32) -> ()` |
| 90 | `ekqY.WRjr` | func | `(i32 i32) -> ()` |
| 91 | `ekqY.UhoM` | func | `(i32 i32 i32) -> ()` |
| 92 | `ekqY.EKBD` | func | `(i32 i32 i32) -> ()` |
| 93 | `ekqY.YxhX` | func | `(i32) -> (i32)` |
| 94 | `ekqY.PJCY` | func | `(i32) -> (i32)` |
| 95 | `ekqY.hOvD` | func | `(i32 i32) -> (i32)` |
| 96 | `ekqY.VAhv` | func | `(i32 i32) -> (i32)` |
| 97 | `ekqY.Nd19` | func | `(i32 i32) -> ()` |
| 98 | `ekqY.GI0j` | func | `(i32 i32) -> ()` |
| 99 | `ekqY.FUkR` | func | `(i32 i32 i32) -> ()` |
| 100 | `ekqY.w27o` | func | `(i32 i32 i32) -> ()` |
| 101 | `ekqY.pHDJ` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `ekqY.kag6` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `ekqY.Ovhn` | func | `(i32 i32 f32) -> ()` |
| 104 | `ekqY.LnLJ` | func | `(i32 i32 f32) -> ()` |
| 105 | `ekqY.q0Oa` | func | `(i32 i32 i32) -> ()` |
| 106 | `ekqY.oPsQ` | func | `(i32 i32 i32) -> ()` |
| 107 | `ekqY.oFZD` | func | `(i32 i32 i32) -> ()` |
| 108 | `ekqY.ONny` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `ekqY.BEV0` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `ekqY.x77q` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `ekqY.NAWN` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `ekqY.zKaA` | func | `(i32 i32) -> ()` |
| 113 | `ekqY.pgnP` | func | `(i32 i32) -> ()` |
| 114 | `ekqY.gywd` | func | `(i32 i32) -> ()` |
| 115 | `ekqY.kUlD` | func | `(i32 i32) -> ()` |
| 116 | `ekqY.RoIi` | func | `(i32) -> (i32)` |
| 117 | `ekqY.mMOm` | func | `(i32) -> (i32)` |
| 118 | `ekqY.Z4zP` | func | `(i32) -> (i32)` |
| 119 | `ekqY.a5W7` | func | `(i32) -> (i32)` |
| 120 | `ekqY.Jero` | func | `(i32 i32) -> ()` |
| 121 | `ekqY.TWnM` | func | `(i32 i32) -> ()` |
| 122 | `ekqY.eMlK` | func | `(i32 i32) -> ()` |
| 123 | `ekqY.Oz0H` | func | `(i32 i32) -> ()` |
| 124 | `ekqY.YUJi` | func | `(i32 i32) -> (i32)` |
| 125 | `ekqY.jgZL` | func | `(i32 i32) -> (i32)` |
| 126 | `ekqY.Tpgs` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `ekqY.nT4r` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `ekqY.SjW9` | func | `(i32) -> (i32)` |
| 129 | `ekqY.sFSx` | func | `(i32) -> (i32)` |
| 130 | `ekqY.cCO5` | func | `(i32 i32) -> ()` |
| 131 | `ekqY.whuO` | func | `(i32 i32) -> ()` |
| 132 | `ekqY.cMqe` | func | `(i32) -> (i32)` |
| 133 | `ekqY.boSz` | func | `(i32) -> (i32)` |
| 134 | `ekqY.t8Ru` | func | `(i32) -> (i32)` |
| 135 | `ekqY.OIv2` | func | `(i32 i32) -> ()` |
| 136 | `ekqY.Mf44` | func | `(i32 i32) -> ()` |
| 137 | `ekqY.il23` | func | `(i32 i32 i32) -> ()` |
| 138 | `ekqY.O4xq` | func | `(i32 i32 i32) -> ()` |
| 139 | `ekqY.sr3s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `ekqY.ZQpq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `ekqY.JNGl` | func | `(i32 i32) -> ()` |
| 142 | `ekqY.Fepa` | func | `(i32 i32 i32) -> ()` |
| 143 | `ekqY.SowU` | func | `(i32 i32 i32) -> ()` |
| 144 | `ekqY.G7q5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `ekqY.rTGT` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `ekqY.lgBp` | func | `(i32 i32 i32) -> ()` |
| 147 | `ekqY.AkNO` | func | `(i32 i32 i32) -> ()` |
| 148 | `ekqY.vFeR` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `ekqY.Exgw` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `ekqY.Fcuq` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `ekqY.Tz6C` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `ekqY.bopP` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `ekqY.xT76` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `ekqY.g6oS` | func | `(i32) -> (i32)` |
| 155 | `ekqY.tTE0` | func | `(i32) -> (i32)` |
| 156 | `ekqY.bVay` | func | `(i32) -> (i32)` |
| 157 | `ekqY.Pzf1` | func | `(i32) -> (i32)` |
| 158 | `ekqY.FJTG` | func | `() -> (i32)` |
| 159 | `ekqY.dS4C` | func | `() -> (i32)` |
| 160 | `ekqY.ZOKw` | func | `() -> (i32)` |
| 161 | `ekqY.LihT` | func | `() -> (i32)` |
| 162 | `ekqY.wIdB` | func | `(i32 i32) -> (i32)` |
| 163 | `ekqY.t4f5` | func | `(i32) -> ()` |
| 164 | `ekqY.rXlX` | func | `(i32 i32) -> (i32)` |
| 165 | `ekqY.ojpF` | func | `(i32) -> (i32)` |
| 166 | `ekqY.QENv` | func | `(i32) -> (i32)` |
| 167 | `ekqY.zHtR` | func | `(i32 i32) -> ()` |
| 168 | `ekqY.ChtZ` | func | `(i32) -> (i32)` |
| 169 | `ekqY.WXsS` | func | `(i32 i32) -> ()` |
| 170 | `ekqY.lj93` | func | `(i32) -> (i32)` |
| 171 | `ekqY.CpNc` | func | `(i32) -> (i32)` |
| 172 | `ekqY.wKGi` | func | `(i32) -> ()` |
| 173 | `ekqY.xQjF` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `ekqY.B3fa` | func | `(i32) -> (i32)` |
| 175 | `ekqY.bkgg` | func | `(i32) -> (i32)` |
| 176 | `ekqY.ZZTZ` | func | `(i32 i32) -> (i32)` |
| 177 | `ekqY.k31G` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `ekqY.kdfL` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `ekqY.OrAJ` | func | `(i32) -> (i32)` |
| 180 | `ekqY.uZHc` | func | `(i32) -> (i32)` |
| 181 | `ekqY.sZ8W` | func | `(i32) -> (i32)` |
| 182 | `ekqY.P8nQ` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `ekqY.Dxap` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `ekqY.DOaF` | func | `(i32 i32) -> ()` |
| 185 | `ekqY.MohR` | func | `(i32 i32 i32) -> ()` |
| 186 | `ekqY.rp1e` | func | `(i32 i32) -> ()` |
| 187 | `ekqY.l8Xc` | func | `(i32 i32 i32) -> ()` |
| 188 | `ekqY.XyPx` | func | `(i32) -> ()` |
| 189 | `ekqY.Gu8m` | func | `(i32 i32) -> ()` |
| 190 | `ekqY.FMIn` | func | `(i32 i32) -> ()` |
| 191 | `ekqY.W6NT` | func | `(i32 i32) -> ()` |
| 192 | `ekqY.dY0q` | func | `(i32 i32) -> ()` |
| 193 | `ekqY.ypzR` | func | `(i32) -> (i32)` |
| 194 | `ekqY.VSuX` | func | `(i32 i32) -> (i32)` |
| 195 | `ekqY.avEY` | func | `(i32) -> ()` |
| 196 | `ekqY.BVrn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `ekqY.VvsC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `ekqY.rcOx` | func | `(i32 i32) -> ()` |
| 199 | `ekqY.NJU7` | func | `(i32 i32) -> ()` |
| 200 | `ekqY.p1fk` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `ekqY.Qd3v` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `ekqY.JjlG` | func | `(i32 f32) -> ()` |
| 203 | `ekqY.ocMi` | func | `(i32 f32) -> ()` |
| 204 | `ekqY.pOWa` | func | `(i32 i32) -> ()` |
| 205 | `ekqY.cfCe` | func | `(i32 i32) -> ()` |
| 206 | `ekqY.VjBO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `ekqY.NHHX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `ekqY.Koyi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `ekqY.Ljnd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `ekqY.cdfe` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `ekqY.gADq` | func | `(i32) -> (i32)` |
| 212 | `ekqY.D3sG` | func | `(i32) -> (i32)` |
| 213 | `ekqY.vlcx` | func | `(i32 i32 i32) -> ()` |
| 214 | `ekqY.Eui8` | func | `(i32 i32 i32) -> ()` |
| 215 | `ekqY.nlv8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `ekqY.g14o` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `ekqY.U9qL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `ekqY.jfzu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `ekqY.HhS3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `ekqY.zIbc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `ekqY.mQWa` | func | `(i32 i32) -> ()` |
| 222 | `ekqY.FgWx` | func | `(i32 i32) -> ()` |
| 223 | `ekqY.pwtT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `ekqY.klF3` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `ekqY.BGaG` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `ekqY.gMHC` | func | `(i32 i32) -> ()` |
| 227 | `ekqY.PqIo` | func | `(i32 i32) -> ()` |
| 228 | `ekqY.nWj3` | func | `(i32 i32 i32) -> (i32)` |
| 229 | `ekqY.Yx2g` | func | `(i32) -> (i32)` |
| 230 | `ekqY.ZeEF` | func | `(i32) -> (i32)` |
| 231 | `ekqY.J2DP` | func | `(i32 i32) -> ()` |
| 232 | `ekqY.S472` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `ekqY.nKXk` | func | `(i32 i32) -> ()` |
| 234 | `ekqY.byN2` | func | `(i32 i32) -> ()` |
| 235 | `ekqY.ACwy` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `ekqY.UvgL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 237 | `ekqY.nneg` | func | `(i32 i32 i32) -> ()` |
| 238 | `ekqY.ITt7` | func | `(i32 i32 i32) -> ()` |
| 239 | `ekqY.zDYY` | func | `(i32 i32) -> ()` |
| 240 | `ekqY.UFrW` | func | `(i32 i32) -> ()` |
| 241 | `ekqY.gjRd` | func | `(i32 i32) -> ()` |
| 242 | `ekqY.QrzL` | func | `(i32 i32) -> ()` |
| 243 | `ekqY.LimI` | func | `(i32 i32) -> ()` |
| 244 | `ekqY.Ii58` | func | `(i32 i32) -> ()` |
| 245 | `ekqY.hI4r` | func | `(i32 f32 f32) -> ()` |
| 246 | `ekqY.oqjz` | func | `(i32 f32 f32) -> ()` |
| 247 | `ekqY.qNT8` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `ekqY.wDE4` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `ekqY.N86z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `ekqY.a4YE` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `ekqY.nZpS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `ekqY.umAD` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `ekqY.YBBy` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `ekqY.qmJl` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `ekqY.CCT4` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `ekqY.dTk6` | func | `(i32 i32) -> ()` |
| 257 | `ekqY.ZMuT` | func | `(i32 i32) -> ()` |
| 258 | `ekqY.rGFw` | func | `(i32 i32) -> ()` |
| 259 | `ekqY.GJQK` | func | `(i32 i32) -> ()` |
| 260 | `ekqY.AeA0` | func | `(i32 i32) -> ()` |
| 261 | `ekqY.VVym` | func | `(i32 i32) -> ()` |
| 262 | `ekqY.EeLV` | func | `(i32 i32) -> ()` |
| 263 | `ekqY.wsIL` | func | `(i32 i32) -> ()` |
| 264 | `ekqY.vwIz` | func | `(i32) -> (i32)` |
| 265 | `ekqY.OxqE` | func | `(i32) -> (i32)` |
| 266 | `ekqY.ZrIn` | func | `(i32) -> (i32)` |
| 267 | `ekqY.Jt3A` | func | `(i32) -> (i32)` |
| 268 | `ekqY.Dcrw` | func | `(i32) -> ()` |
| 269 | `ekqY.Pox4` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `ekqY.CUky` | func | `(i32) -> ()` |
| 271 | `ekqY.jq04` | func | `(i32) -> (i32)` |
| 272 | `ekqY.lQTG` | func | `(i32) -> (i32)` |
| 273 | `ekqY.xRya` | func | `(i32 i32) -> ()` |
| 274 | `ekqY.lLNs` | func | `(i32) -> ()` |
| 275 | `ekqY.Hgz7` | func | `(i32 i32) -> ()` |
| 276 | `ekqY.B5Kr` | func | `(i32) -> (i32)` |
| 277 | `ekqY.VbzT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `ekqY.bcVR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `ekqY.GGmJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `ekqY.AjZ4` | func | `(i32 i32) -> (i32)` |
| 281 | `ekqY.VnHH` | func | `(i32 i32) -> (i32)` |
| 282 | `ekqY.Ja2s` | func | `(i32 i32) -> (i32)` |
| 283 | `ekqY.XxSl` | func | `(f64) -> (i32)` |
| 284 | `ekqY.bLvS` | func | `(i32 i32) -> (i32)` |
| 285 | `ekqY.v7Na` | func | `(i32 i32) -> (i32)` |

## Exports

173 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `AGMm` | func | 1557 | `(i32 i32 i32 i32) -> (i32)` |
| `kaIv` | func | 3300 | `() -> ()` |
| `YDNK` | func | 3207 | `() -> (i32 i32)` |
| `BGnP` | func | 1451 | `(i32 f64 f64) -> (i32)` |
| `laQ0` | func | 940 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Nzii` | func | 1595 | `(i32 f64) -> (f64)` |
| `xxFQ` | func | 435 | `(i32 f64 i32) -> (i32)` |
| `NDDi` | func | 1934 | `(i32 i32 i32 i32) -> (i32)` |
| `CCpI` | func | 2401 | `(i32 f64) -> (i32)` |
| `AvqX` | func | 1788 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Qdiz` | func | 2058 | `(i32 i32 i32 i32) -> ()` |
| `JDHQ` | func | 3145 | `(i32 i32) -> (i32)` |
| `Cmld` | func | 1591 | `(i32 i32) -> (i32)` |
| `Q8Nc` | func | 1509 | `() -> (i32)` |
| `PzF0` | func | 3308 | `(i32) -> ()` |
| `laCF` | func | 2482 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `RH00` | func | 2705 | `(i32) -> ()` |
| `aHZi` | func | 761 | `(i32 i32 i32 i32) -> (i32)` |
| `BjkA` | func | 2621 | `(i32) -> (f64)` |
| `PAyO` | func | 2622 | `(i32) -> (i32)` |
| `KhhM` | func | 3237 | `(i32 i32 i32) -> ()` |
| `FWG3` | func | 3192 | `(i32) -> (i32 i32)` |
| `J4vS` | func | 2283 | `(i32 i32) -> (i32)` |
| `ttgL` | func | 2651 | `(i32) -> (i32)` |
| `rEDc` | func | 3193 | `(i32) -> (i32 i32)` |
| `KX0b` | func | 2040 | `(i32) -> (i32)` |
| `H1JD` | func | 2955 | `(i32) -> (i32)` |
| `LxtX` | func | 3238 | `(i32 i32) -> ()` |
| `V5ei` | func | 2624 | `(i32) -> (i32)` |
| `JwZo` | func | 3264 | `() -> (i32)` |
| `bUCd` | func | 3191 | `(i32) -> (i32 i32)` |
| `ep4w` | func | 2608 | `(i32) -> (i32)` |
| `Lpq1` | func | 2630 | `(i32) -> (i32)` |
| `ERYn` | func | 643 | `(i32 i32) -> (i32)` |
| `l6pR` | func | 1978 | `(i32 i32) -> (i32)` |
| `cZDm` | func | 724 | `(i32) -> (i32)` |
| `bbS1` | func | 3176 | `(i32 i32 i32) -> (i32 i32)` |
| `ikLx` | func | 2639 | `(i32) -> (i32)` |
| `HS0x` | func | 2691 | `(i32 i32) -> ()` |
| `W4Jv` | func | 2976 | `(i32) -> ()` |
| `qvlU` | func | 2628 | `(i32) -> (i32)` |
| `I8WG` | func | 734 | `(i32 i32) -> (i32)` |
| `PSVl` | func | 1473 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `C8aE` | func | 2314 | `(i32 i32) -> (i32)` |
| `dUXQ` | func | 1158 | `(i32 i32) -> ()` |
| `BTLU` | func | 2623 | `(i32) -> (i32)` |
| `QwrE` | func | 2663 | `(i32 i32) -> ()` |
| `LANj` | func | 2941 | `(i32) -> (i32)` |
| `yRaa` | func | 2487 | `(i32 i32) -> (i32)` |
| `w4mU` | func | 3194 | `(i32) -> (i32 i32)` |
| `TZaF` | func | 1456 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `q8id` | func | 2745 | `() -> (i32)` |
| `SEj5` | func | 2271 | `(i32 f64) -> (i32)` |
| `jlPx` | func | 688 | `(i32 i32) -> (i32)` |
| `WVOv` | func | 2125 | `(i32 f64) -> (i32)` |
| `oqRy` | func | 3292 | `(i32 i32 i32) -> ()` |
| `rMcz` | func | 3186 | `(i32 i32) -> (i32 i32)` |
| `RP2v` | func | 1966 | `(i32 i32) -> ()` |
| `jsXM` | func | 1303 | `(i32 i32 i32) -> ()` |
| `v1iv` | func | 2636 | `(i32 i32) -> ()` |
| `nrkh` | func | 2627 | `(i32) -> (i32)` |
| `owsa` | func | 2640 | `(i32) -> (i32)` |
| `dT7T` | func | 1628 | `(i32 i32 i32 i32) -> (i32)` |
| `F7Je` | func | 2559 | `(i32) -> (i32)` |
| `a9XG` | func | 1387 | `(i32) -> ()` |
| `ENIj` | func | 1270 | `(i32 i32 i32 i32) -> (i32)` |
| `Kkzs` | global | 1 | `` |
| `sQzA` | func | 1916 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `thCn` | func | 3157 | `(i32 i32) -> ()` |
| `mkNu` | func | 2638 | `(i32 i32 i32) -> (i32)` |
| `MfTR` | func | 882 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ylLO` | func | 3205 | `() -> (i32 i32)` |
| `N6qI` | func | 1361 | `(i32 i32) -> (i32)` |
| `fBgC` | func | 3195 | `(i32) -> (i32 i32)` |
| `RYFQ` | func | 3185 | `(i32 i32) -> (i32 i32)` |
| `a5fS` | func | 1899 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `vwws` | func | 1648 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `J6b9` | func | 1505 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `D4G4` | func | 2531 | `(i32 i32 i32 i32) -> (i32)` |
| `h2OZ` | func | 2642 | `(i32) -> (i32)` |
| `pbDh` | func | 1661 | `(i32 i32) -> (i32)` |
| `AJcf` | func | 3354 | `(i32) -> ()` |
| `HajO` | func | 1390 | `(i32 i32) -> (i32)` |
| `OSQb` | func | 2662 | `(i32) -> (i32)` |
| `Irb4` | func | 3182 | `(i32 i32) -> (i32 i32)` |
| `QEQ5` | func | 2338 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `T8sO` | func | 1848 | `(i32 i32) -> (i32)` |
| `JIwz` | func | 2935 | `(i32) -> (i32)` |
| `Q25K` | func | 2626 | `(i32) -> (i32)` |
| `t5bt` | func | 1552 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lQw6` | func | 3194 | `(i32) -> (i32 i32)` |
| `WqaW` | func | 2607 | `(i32 i32) -> ()` |
| `N16g` | func | 785 | `(i32 i32 i32) -> (i32)` |
| `Fn9X` | func | 2625 | `(i32) -> (i32)` |
| `Lr2Y` | func | 1677 | `(i32 f64 f64 f64) -> (i32)` |
| `JcQc` | func | 2486 | `(i32 i32) -> (i32)` |
| `jJxw` | func | 3187 | `(i32 i32) -> (i32 i32)` |
| `SkJQ` | func | 2641 | `(i32 i32) -> ()` |
| `wCll` | func | 2488 | `(i32 i32) -> (i32)` |
| `rZfJ` | func | 1450 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hVKz` | func | 2142 | `(i32 f64 f64 f64) -> (i32)` |
| `TjCC` | func | 2706 | `() -> (i32)` |
| `LnXg` | func | 723 | `(f64) -> (f64)` |
| `CDs8` | func | 3151 | `(i32 i32 i32 i32) -> (i32)` |
| `a4tc` | func | 3183 | `(i32 i32) -> (i32 i32)` |
| `xqxY` | func | 1269 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `BWwQ` | func | 2652 | `(i32 i32) -> (i32)` |
| `T0x0` | func | 2816 | `(i32 i32) -> ()` |
| `Rqdg` | func | 2464 | `(i32 i32 i32 i32) -> ()` |
| `E5xg` | func | 2098 | `(i32 i32) -> ()` |
| `M2iQ` | func | 2660 | `(i32) -> (i32)` |
| `FOl4` | func | 2653 | `(i32 i32) -> (i32)` |
| `JTzQ` | func | 2965 | `(i32) -> (i32)` |
| `YMgB` | func | 2434 | `(i32 i32) -> ()` |
| `iuXB` | func | 1157 | `(i32 i32) -> (i32)` |
| `yGvG` | func | 1718 | `(i32 i32 i32 i32) -> (i32)` |
| `Y8n0` | func | 1748 | `(i32) -> ()` |
| `VpjN` | func | 921 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ofQ6` | func | 1673 | `(i32 i32) -> ()` |
| `mR1S` | func | 1834 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lU5M` | func | 1346 | `(i32) -> (i32)` |
| `j7Fp` | func | 2577 | `(i32) -> (i32)` |
| `oW6B` | func | 2637 | `(i32) -> ()` |
| `OMlJ` | func | 1991 | `(i32) -> ()` |
| `ImNk` | func | 3348 | `() -> (f64)` |
| `D4iS` | func | 3000 | `(i32) -> (i32)` |
| `Lwvz` | func | 1592 | `(i32 i32) -> (i32)` |
| `fhGh` | func | 3353 | `(i32) -> (i32)` |
| `Pz41` | func | 1476 | `(i32 i32) -> (i32)` |
| `yMt5` | func | 3206 | `() -> (i32 i32)` |
| `kpEp` | func | 1606 | `(i32 i32 i32) -> (i32)` |
| `p6Lp` | func | 1338 | `(i32) -> (i32)` |
| `soMz` | func | 3125 | `() -> ()` |
| `rgi4` | func | 1513 | `(i32) -> (i32)` |
| `Hh2Z` | func | 1985 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `nRqN` | func | 1730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Wrkh` | func | 2057 | `(i32) -> (i32)` |
| `UTj7` | func | 2828 | `(i32 i32) -> ()` |
| `uWFW` | func | 700 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JdBV` | func | 3377 | `() -> (i32)` |
| `xmUZ` | func | 2537 | `(i32) -> (f64)` |
| `SHhW` | func | 3229 | `(i32 i32 i32 i32) -> ()` |
| `gbt2` | func | 2725 | `(i32) -> ()` |
| `BH0Z` | func | 1828 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `p82X` | func | 898 | `(i32 i32) -> (i32)` |
| `JReP` | func | 1578 | `(i32 i32) -> (i32)` |
| `Zu3z` | func | 2188 | `(i32 i32) -> (i32)` |
| `oXWL` | func | 2245 | `(i32) -> (i32)` |
| `YyLj` | func | 3184 | `(i32 i32) -> (i32 i32)` |
| `fc1Z` | func | 962 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `njbL` | func | 1322 | `(i32 i32 i32) -> (i32)` |
| `AqLx` | func | 3181 | `(i32 i32) -> (i32 i32)` |
| `DgiD` | global | 2 | `` |
| `F2NO` | func | 1534 | `(i32 i32 i32 i32) -> ()` |
| `cM6f` | func | 2661 | `(i32) -> (i32)` |
| `IbAj` | func | 589 | `(i32 i32 i32) -> (i32)` |
| `Wbge` | func | 1909 | `() -> (i32)` |
| `qpyJ` | func | 1563 | `(i32 i32) -> (i32)` |
| `TrgK` | func | 2400 | `(i32 i32) -> ()` |
| `rRYr` | func | 2629 | `(i32) -> (i32)` |
| `x53K` | func | 2489 | `(i32 i32) -> (i32)` |
| `KCZV` | func | 2744 | `(i32 i32) -> ()` |
| `Cd1h` | func | 1406 | `(i32 i32 i32) -> (i32)` |
| `IZyB` | func | 3299 | `(i32) -> ()` |
| `OrJj` | func | 922 | `(i32 i32) -> (i32)` |
| `tALF` | func | 2518 | `(i32 i32) -> (i32)` |
| `g2Z3` | func | 3175 | `(i32 i32 i32) -> (i32 i32)` |
| `D993` | func | 2830 | `(i32 i32 i32) -> (i32)` |
| `VE4z` | func | 2164 | `(i32 i32) -> ()` |
| `os9R` | func | 1959 | `(i32 i32 f64 f64 f64) -> ()` |
| `cI6e` | func | 2430 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `SB9G` | func | 3376 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 780 · max 780
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2095072, `i32` = i32.const 2095716

## Functions

- 3,101 bodies · 4,325,056 code bytes · avg 1.4 KB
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
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,377 | 90,226 | local.get×26570, i32.const×9946, i32.load×5687, local.set×4939, local.tee×4660 |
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
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 65 | 19,589 | 8,854 | local.get×2489, i32.const×1176, i32.load×507, local.tee×412, i32.add×401 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 20 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32) -> (i32)` | 70 | 30,133 | 13,806 | local.get×3805, i32.const×1702, i32.load×767, local.set×740, i32.add×694 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,433 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 39 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 212 | `(i32 i32) -> ()` | 10 | 36,927 | 17,839 | local.get×6330, i32.load×1749, i32.const×1315, end×1133, i32.add×1009 |
| 231 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 764 | `(i32 i32 i32 i32) -> ()` | 73 | 31,282 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1692 | `(i32 i32) -> (i32)` | 178 | 55,538 | 20,109 | local.get×6694, i32.const×2601, i64.store×1982, i64.const×1101, i64.load×1096 |
| 2136 | `(i32 i32) -> ()` | 111 | 40,318 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2772 | `(i32 i32) -> ()` | 404 | 144,253 | 64,823 | local.get×18594, i32.const×8104, local.set×3861, i32.load×3157, end×2814 |
| 3049 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3071 | `(i32 i32) -> ()` | 146 | 34,254 | 15,274 | local.get×4288, i32.const×1994, local.set×811, local.tee×743, i32.add×688 |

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
| `local.get` | 577,919 |
| `i32.const` | 242,906 |
| `local.tee` | 105,474 |
| `local.set` | 102,183 |
| `i32.load` | 99,945 |
| `i32.add` | 93,237 |
| `end` | 85,517 |
| `br_if` | 69,916 |
| `i32.store` | 49,357 |
| `block` | 40,156 |
| `i64.store` | 34,635 |
| `i64.const` | 34,430 |
| `if` | 32,736 |
| `call` | 31,678 |
| `i32.sub` | 25,857 |
| `i64.load` | 25,562 |
| `br` | 25,219 |
| `i32.eqz` | 21,283 |
| `i32.and` | 18,052 |
| `select` | 18,043 |
| `i32.shl` | 17,571 |
| `i32.ne` | 17,246 |
| `i32.load8_u` | 17,086 |
| `i32.eq` | 15,397 |
| `i32.store8` | 13,610 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,101/3,101 (degraded: 0)
