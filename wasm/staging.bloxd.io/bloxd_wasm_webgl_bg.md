# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `rnibpp.06cc369f` · analyzed 2026-12-03T00:40:07+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.05fc10d2c597a65f3cb4.wasm
> 5,841,858 bytes (5.6 MB) · sha256 `7409625b4f379e5c…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,936,049 → 5,841,858 bytes (-94,191)
- defined functions 3,104 → 3,066
- code bytes 4,357,048 → 4,257,989
- data bytes 1,526,411 → 1,531,023
- name-section module id `ce41fb89d2276cbc.11404` → `518b6766f337726b.11370`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `HovercraftYellow KartWhite KartRed KartPurple KartPink KartO`; `stackKeyunstackableAmmoIron Hang GliderGold Hang GliderDiamo`
- removed embedded strings: `                                                            `; `?durationturnRatecorneringSpeedDampinggripStrengthgripInFlui`; `AmmoIron Hang GliderGold Hang GliderDiamond Hang GliderArrow`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,066 / 305 |
| Exports / imports | 169 / 306 |
| Code bytes (function bodies) | 4,257,989 (4.1 MB) |
| Total local variables | 32,734 |
| Instructions (scanable bodies) | 1,993,875 |
| Data segments / bytes | 4,436 / 1,531,023 |
| Element segments / entries | 1 / 768 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `518b6766f337726b.11370` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,601 | 187 |
| 2 | import | 3,678 | 306 |
| 3 | function | 3,127 | 3066 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,543 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,263,624 | 3066 |
| 11 | data | 1,566,828 | 4436 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

306 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `nXO8.yD5p` | memory | `[128..14648]` |
| 0 | `nXO8.cIWS` | func | `(i32) -> (f64)` |
| 1 | `nXO8.vmZX` | func | `() -> (i32)` |
| 2 | `nXO8.oJiv` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `nXO8.cdYP` | func | `(i32) -> ()` |
| 4 | `nXO8.Xpma` | func | `(i32 i32) -> (i32)` |
| 5 | `nXO8.mvhG` | func | `(i32) -> (i32)` |
| 6 | `nXO8.kqyA` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `nXO8.fe5Z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `nXO8.XGIJ` | func | `(i32) -> (i32)` |
| 9 | `nXO8.R2oQ` | func | `(i32 i32) -> ()` |
| 10 | `nXO8.uhtc` | func | `(i32 i32) -> ()` |
| 11 | `nXO8.Ikka` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `nXO8.IXiM` | func | `(i32 i32) -> (i32)` |
| 13 | `nXO8.qrn6` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `nXO8.GxZn` | func | `(i32) -> (i32)` |
| 15 | `nXO8.urdn` | func | `(i32 i32) -> (i32)` |
| 16 | `nXO8.De0O` | func | `(i32 i32) -> (i32)` |
| 17 | `nXO8.M9va` | func | `(i32 i32) -> ()` |
| 18 | `nXO8.p4r9` | func | `(i32) -> (i32)` |
| 19 | `nXO8.Cpmr` | func | `(i32) -> (i32)` |
| 20 | `nXO8.dO2g` | func | `(i32) -> (i32)` |
| 21 | `nXO8.zWwK` | func | `(i32) -> ()` |
| 22 | `nXO8.GQIl` | func | `(i32 i32) -> ()` |
| 23 | `nXO8.UEOx` | func | `(i32 i32) -> ()` |
| 24 | `nXO8.Gw8p` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `nXO8.jIY5` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `nXO8.iQRh` | func | `(i32 i32) -> (i32)` |
| 27 | `nXO8.CJzc` | func | `(i32 i32) -> ()` |
| 28 | `nXO8.sZuA` | func | `(i32 i32) -> (i32)` |
| 29 | `nXO8.QRWu` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `nXO8.Mi7n` | func | `(i32) -> (i32)` |
| 31 | `nXO8.oeBA` | func | `() -> (f64)` |
| 32 | `nXO8.zdNA` | func | `(i32 i32) -> ()` |
| 33 | `nXO8.IZGI` | func | `(i32) -> ()` |
| 34 | `nXO8.UV3m` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `nXO8.vP3B` | func | `(i32) -> (i32)` |
| 36 | `nXO8.LZ8Z` | func | `(i32) -> (i32)` |
| 37 | `nXO8.fmld` | func | `(i32) -> (i32)` |
| 38 | `nXO8.hPwU` | func | `(i32 i32) -> (i32)` |
| 39 | `nXO8.exKy` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `nXO8.uzbG` | func | `(i32) -> (i32)` |
| 41 | `nXO8.pYfr` | func | `(i32 i32) -> ()` |
| 42 | `nXO8.CF45` | func | `(i32 i32) -> (i32)` |
| 43 | `nXO8.E4O8` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `nXO8.SivI` | func | `(i32) -> (i32)` |
| 45 | `nXO8.ARL8` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `nXO8.HbAc` | func | `(i32) -> (i32)` |
| 47 | `nXO8.xWie` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `nXO8.qaNP` | func | `(i32) -> (i32)` |
| 49 | `nXO8.PyUo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 50 | `nXO8.XhFx` | func | `(i32 i32 i32) -> ()` |
| 51 | `nXO8.tefG` | func | `(i32 i32 i32) -> ()` |
| 52 | `nXO8.qMhL` | func | `(i32 i32 i32) -> ()` |
| 53 | `nXO8.CGdY` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `nXO8.hJ5d` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `nXO8.AzIc` | func | `(i32 i32) -> ()` |
| 56 | `nXO8.pL7R` | func | `(i32 i32) -> ()` |
| 57 | `nXO8.DHNf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `nXO8.YtEA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `nXO8.zxdj` | func | `(i32 f32 f32) -> ()` |
| 60 | `nXO8.QZPm` | func | `(i32 f32 f32) -> ()` |
| 61 | `nXO8.wWmd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `nXO8.T20X` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `nXO8.Flfz` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `nXO8.Uksc` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `nXO8.qmZo` | func | `(i32 i32 i32) -> ()` |
| 66 | `nXO8.rGbY` | func | `(i32 i32 i32) -> ()` |
| 67 | `nXO8.EKB8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `nXO8.K2Qa` | func | `(i32 i32 i32) -> ()` |
| 69 | `nXO8.MUkT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `nXO8.Faex` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `nXO8.mRXY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `nXO8.FBiw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `nXO8.XcSA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `nXO8.k0Ae` | func | `(i32) -> (i32)` |
| 75 | `nXO8.UbLn` | func | `(i32) -> ()` |
| 76 | `nXO8.bCVM` | func | `(i32) -> ()` |
| 77 | `nXO8.ElTx` | func | `(i32) -> ()` |
| 78 | `nXO8.jLqU` | func | `(i32) -> (i32)` |
| 79 | `nXO8.D9XY` | func | `(i32 i32) -> (i32)` |
| 80 | `nXO8.Oi8J` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `nXO8.e8Ja` | func | `(i32 i32 i32) -> ()` |
| 82 | `nXO8.Fyl9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `nXO8.ALze` | func | `() -> (f64)` |
| 84 | `nXO8.U6h8` | func | `() -> (f64)` |
| 85 | `nXO8.CHY5` | func | `(i32 i32) -> ()` |
| 86 | `nXO8.YOGr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `nXO8.UYyD` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `nXO8.CYl3` | func | `(i32 i32 i32) -> ()` |
| 89 | `nXO8.PVMG` | func | `(i32 i32 i32) -> ()` |
| 90 | `nXO8.Z0eJ` | func | `(i32 i32) -> ()` |
| 91 | `nXO8.j6W8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `nXO8.szH0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `nXO8.WuPg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `nXO8.RhHo` | func | `(i32 i32) -> ()` |
| 95 | `nXO8.uCxy` | func | `(i32 i32) -> ()` |
| 96 | `nXO8.PGY7` | func | `(i32) -> (i32)` |
| 97 | `nXO8.A7Ns` | func | `(i32 i32 i32) -> ()` |
| 98 | `nXO8.mlX8` | func | `(i32 i32 i32) -> ()` |
| 99 | `nXO8.diyk` | func | `(i32) -> (i32)` |
| 100 | `nXO8.XjPk` | func | `(i32) -> (i32)` |
| 101 | `nXO8.RQgF` | func | `(i32 i32) -> ()` |
| 102 | `nXO8.tNUN` | func | `(i32 i32) -> ()` |
| 103 | `nXO8.LZdR` | func | `(i32 i32) -> ()` |
| 104 | `nXO8.U6pV` | func | `(i32 i32) -> ()` |
| 105 | `nXO8.Dn4r` | func | `(i32 i32 i32) -> ()` |
| 106 | `nXO8.rSXc` | func | `(i32 i32 i32) -> ()` |
| 107 | `nXO8.wy65` | func | `(i32 i32 f32) -> ()` |
| 108 | `nXO8.SOnK` | func | `(i32 i32 f32) -> ()` |
| 109 | `nXO8.RSOJ` | func | `(i32 i32 i32) -> ()` |
| 110 | `nXO8.rRyt` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `nXO8.BEGV` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `nXO8.yQ4f` | func | `(i32 i32) -> ()` |
| 113 | `nXO8.DwBm` | func | `(i32 i32) -> ()` |
| 114 | `nXO8.bL58` | func | `(i32 i32) -> ()` |
| 115 | `nXO8.n34H` | func | `(i32 i32) -> ()` |
| 116 | `nXO8.pcfG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `nXO8.Y9hp` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `nXO8.j9VE` | func | `(i32 i32 i32) -> ()` |
| 119 | `nXO8.sxrY` | func | `(i32 i32 i32) -> ()` |
| 120 | `nXO8.TIK4` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `nXO8.djHB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `nXO8.KScF` | func | `(i32 i32) -> ()` |
| 123 | `nXO8.ibz2` | func | `(i32 i32) -> ()` |
| 124 | `nXO8.Qkv1` | func | `(i32 i32) -> (i32)` |
| 125 | `nXO8.szHs` | func | `(i32 i32) -> (i32)` |
| 126 | `nXO8.filw` | func | `(i32 i32) -> ()` |
| 127 | `nXO8.aCdr` | func | `(i32 i32) -> ()` |
| 128 | `nXO8.y0i1` | func | `(i32) -> (i32)` |
| 129 | `nXO8.VmXU` | func | `(i32 i32) -> ()` |
| 130 | `nXO8.FMKc` | func | `(i32 i32) -> ()` |
| 131 | `nXO8.mZZp` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `nXO8.OTCF` | func | `(i32 i32 i32) -> ()` |
| 133 | `nXO8.Nikq` | func | `(i32 i32 i32) -> ()` |
| 134 | `nXO8.X08V` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `nXO8.r8Wd` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `nXO8.lnDl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `nXO8.SpWf` | func | `(i32 i32 i32) -> ()` |
| 138 | `nXO8.zf7A` | func | `(i32 i32 i32) -> ()` |
| 139 | `nXO8.JAAl` | func | `(i32) -> ()` |
| 140 | `nXO8.MckO` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `nXO8.CAdO` | func | `(i32 i32 i32) -> ()` |
| 142 | `nXO8.rfZ4` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `nXO8.GY5Y` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `nXO8.SJNQ` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `nXO8.rhBa` | func | `(i32 i32) -> ()` |
| 146 | `nXO8.GwzC` | func | `(i32) -> (i32)` |
| 147 | `nXO8.HCgS` | func | `(i32 i32) -> ()` |
| 148 | `nXO8.HdU9` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `nXO8.Irae` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `nXO8.oY6E` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `nXO8.jfOr` | func | `(i32 i32) -> ()` |
| 152 | `nXO8.WuEa` | func | `(i32 i32) -> ()` |
| 153 | `nXO8.DFxc` | func | `(i32 i32) -> ()` |
| 154 | `nXO8.S8Oa` | func | `(i32 i32) -> ()` |
| 155 | `nXO8.oPBW` | func | `(i32) -> (i32)` |
| 156 | `nXO8.g747` | func | `(i32) -> (i32)` |
| 157 | `nXO8.fbmE` | func | `(i32) -> (i32)` |
| 158 | `nXO8.AYQN` | func | `(i32) -> (i32)` |
| 159 | `nXO8.JYsx` | func | `(i32) -> (i32)` |
| 160 | `nXO8.E2Nn` | func | `() -> (i32)` |
| 161 | `nXO8.NQCd` | func | `() -> (i32)` |
| 162 | `nXO8.Nf31` | func | `() -> (i32)` |
| 163 | `nXO8.OByL` | func | `() -> (i32)` |
| 164 | `nXO8.Tw2b` | func | `(i32 i32) -> (i32)` |
| 165 | `nXO8.CnDe` | func | `(i32) -> ()` |
| 166 | `nXO8.KsPA` | func | `(i32) -> (i32)` |
| 167 | `nXO8.tAkd` | func | `(i32) -> (i32)` |
| 168 | `nXO8.KvDw` | func | `(i32 i32) -> ()` |
| 169 | `nXO8.Hipn` | func | `(i32) -> (i32)` |
| 170 | `nXO8.mQKi` | func | `(i32 i32) -> ()` |
| 171 | `nXO8.MGgb` | func | `(i32) -> (i32)` |
| 172 | `nXO8.QaOQ` | func | `(i32) -> (i32)` |
| 173 | `nXO8.ioLw` | func | `(i32) -> ()` |
| 174 | `nXO8.X1Pt` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `nXO8.zfGe` | func | `(i32) -> (i32)` |
| 176 | `nXO8.ZFdV` | func | `(i32) -> (i32)` |
| 177 | `nXO8.wpj8` | func | `(i32 i32) -> (i32)` |
| 178 | `nXO8.yoyx` | func | `(i32) -> ()` |
| 179 | `nXO8.OsO5` | func | `() -> (i32)` |
| 180 | `nXO8.vsfg` | func | `(i32 i32) -> (i32)` |
| 181 | `nXO8.Y7c3` | func | `(i32 i32) -> ()` |
| 182 | `nXO8.nB6L` | func | `(i32 i32) -> ()` |
| 183 | `nXO8.Wb6r` | func | `(i32) -> (i32)` |
| 184 | `nXO8.ABbp` | func | `(i32 i32) -> (i32)` |
| 185 | `nXO8.bPGN` | func | `(i32) -> ()` |
| 186 | `nXO8.jWfd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `nXO8.AsBB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `nXO8.Tdx2` | func | `(i32 i32) -> ()` |
| 189 | `nXO8.hkfS` | func | `(i32 i32) -> ()` |
| 190 | `nXO8.kQbV` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `nXO8.ZkWM` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `nXO8.IRQv` | func | `(i32 f32) -> ()` |
| 193 | `nXO8.Ywab` | func | `(i32 f32) -> ()` |
| 194 | `nXO8.dYW3` | func | `(i32 i32) -> ()` |
| 195 | `nXO8.KgtX` | func | `(i32 i32) -> ()` |
| 196 | `nXO8.I12f` | func | `(i32) -> (i32)` |
| 197 | `nXO8.b0lV` | func | `(i32) -> (i32)` |
| 198 | `nXO8.iVGh` | func | `(i32) -> (i32)` |
| 199 | `nXO8.eP0o` | func | `(i32) -> (i32)` |
| 200 | `nXO8.aLob` | func | `(i32 i32 i32) -> ()` |
| 201 | `nXO8.E7hv` | func | `(i32 i32 i32) -> ()` |
| 202 | `nXO8.G5Li` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `nXO8.APqN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `nXO8.Gr8I` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `nXO8.GVJo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `nXO8.DSeY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `nXO8.mTsO` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `nXO8.UYn9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `nXO8.T9NB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `nXO8.LHet` | func | `(i32) -> (i32)` |
| 211 | `nXO8.pSN6` | func | `(i32) -> (i32)` |
| 212 | `nXO8.wPFd` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `nXO8.qqnk` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `nXO8.FB8j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `nXO8.RHbL` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `nXO8.Lk5H` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `nXO8.q5qK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `nXO8.DMK5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `nXO8.x8JI` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `nXO8.NPUa` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `nXO8.Xrsc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `nXO8.Dubm` | func | `(i32 i32 i32) -> ()` |
| 223 | `nXO8.srLV` | func | `(i32 i32 i32) -> ()` |
| 224 | `nXO8.ECnT` | func | `(i32 i32) -> ()` |
| 225 | `nXO8.mFIG` | func | `(i32 i32) -> ()` |
| 226 | `nXO8.xGsK` | func | `(i32 i32) -> ()` |
| 227 | `nXO8.NA4b` | func | `(i32 i32) -> ()` |
| 228 | `nXO8.DiL1` | func | `(i32 i32) -> ()` |
| 229 | `nXO8.Mktb` | func | `(i32 i32) -> ()` |
| 230 | `nXO8.jKZi` | func | `(i32 f32 f32) -> ()` |
| 231 | `nXO8.NzIf` | func | `(i32 f32 f32) -> ()` |
| 232 | `nXO8.zjR2` | func | `(i32 i32) -> ()` |
| 233 | `nXO8.gHPC` | func | `(i32 i32) -> ()` |
| 234 | `nXO8.gg8d` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `nXO8.MkJh` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `nXO8.FOed` | func | `(i32 i32 i32) -> ()` |
| 237 | `nXO8.GJi6` | func | `(i32) -> (i32)` |
| 238 | `nXO8.lGNh` | func | `(i32) -> (i32)` |
| 239 | `nXO8.Tarq` | func | `(i32 i32) -> ()` |
| 240 | `nXO8.USfK` | func | `(i32 i32) -> ()` |
| 241 | `nXO8.cjfZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `nXO8.nicC` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `nXO8.mppl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `nXO8.TE5S` | func | `(i32 i32 i32) -> ()` |
| 245 | `nXO8.NspW` | func | `(i32 i32 i32) -> ()` |
| 246 | `nXO8.OMBg` | func | `(i32 i32 i32) -> ()` |
| 247 | `nXO8.F1zR` | func | `(i32 i32 i32) -> ()` |
| 248 | `nXO8.p29l` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `nXO8.aOzD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `nXO8.NB7S` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `nXO8.Amki` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `nXO8.dCEb` | func | `(i32) -> (i32)` |
| 253 | `nXO8.ZvOv` | func | `(i32) -> (i32)` |
| 254 | `nXO8.VGGU` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `nXO8.m3lN` | func | `(i32 i32) -> ()` |
| 256 | `nXO8.iqMn` | func | `(i32 i32) -> ()` |
| 257 | `nXO8.AncZ` | func | `(i32 i32) -> (i32)` |
| 258 | `nXO8.c6nG` | func | `(i32 i32) -> (i32)` |
| 259 | `nXO8.gYQC` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `nXO8.QJqJ` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `nXO8.G7Rx` | func | `(i32 i32) -> ()` |
| 262 | `nXO8.pE0L` | func | `(i32 i32) -> ()` |
| 263 | `nXO8.lkAL` | func | `(i32) -> (i32)` |
| 264 | `nXO8.dJ1o` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `nXO8.xnEc` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `nXO8.LVBD` | func | `(i32) -> ()` |
| 267 | `nXO8.Y7hM` | func | `(i32 i32) -> ()` |
| 268 | `nXO8.kwsS` | func | `(i32 i32) -> ()` |
| 269 | `nXO8.ZoJD` | func | `(i32 i32) -> ()` |
| 270 | `nXO8.CxX2` | func | `(i32 i32) -> ()` |
| 271 | `nXO8.QqBI` | func | `(i32 i32) -> ()` |
| 272 | `nXO8.cdsm` | func | `(i32 i32) -> ()` |
| 273 | `nXO8.tfPN` | func | `(i32 i32) -> ()` |
| 274 | `nXO8.rrxA` | func | `(i32 i32) -> ()` |
| 275 | `nXO8.T68g` | func | `(i32) -> (i32)` |
| 276 | `nXO8.pJyf` | func | `(i32) -> (i32)` |
| 277 | `nXO8.ksQO` | func | `(i32) -> (i32)` |
| 278 | `nXO8.Auwu` | func | `(i32) -> (i32)` |
| 279 | `nXO8.Omud` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `nXO8.J0ye` | func | `(i32) -> ()` |
| 281 | `nXO8.bSTS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `nXO8.zq9p` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `nXO8.uLvJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `nXO8.nznh` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `nXO8.fkYx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `nXO8.rPyR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `nXO8.VW5Y` | func | `(i32) -> (i32)` |
| 288 | `nXO8.OYba` | func | `(i32) -> (i32)` |
| 289 | `nXO8.PmkA` | func | `(i32 i32) -> ()` |
| 290 | `nXO8.EdAB` | func | `(i32) -> ()` |
| 291 | `nXO8.wp9e` | func | `(i32 i32) -> ()` |
| 292 | `nXO8.KwYX` | func | `(i32) -> (i32)` |
| 293 | `nXO8.YmDl` | func | `(i32 i32 i32 i32) -> ()` |
| 294 | `nXO8.m8qB` | func | `(i32 i32) -> (i32)` |
| 295 | `nXO8.yb2z` | func | `(i32 i32) -> (i32)` |
| 296 | `nXO8.vWP5` | func | `(i32 i32) -> (i32)` |
| 297 | `nXO8.YapR` | func | `(f64) -> (i32)` |
| 298 | `nXO8.BSc8` | func | `(i32 i32) -> (i32)` |
| 299 | `nXO8.MN2C` | func | `(i32 i32) -> (i32)` |
| 300 | `nXO8.CKEU` | func | `(i32 i32) -> (i32)` |
| 301 | `nXO8.CcIb` | func | `(i32 i32) -> (i32)` |
| 302 | `nXO8.mF0j` | func | `(i32 i32) -> (i32)` |
| 303 | `nXO8.MZF0` | func | `(i32 i32) -> (i32)` |
| 304 | `nXO8.CIb5` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `HY01` | func | 3193 | `() -> (i32 i32)` |
| `hnx3` | func | 1478 | `(i32 i32) -> (i32)` |
| `lBRk` | func | 2607 | `(i32) -> (i32)` |
| `MrzI` | func | 1272 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `ugLZ` | func | 3178 | `(i32) -> (i32 i32)` |
| `hN8a` | func | 1821 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xkUh` | func | 3359 | `() -> (i32)` |
| `jN5n` | func | 2692 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `CeSR` | func | 1584 | `(i32 i32) -> (i32)` |
| `fVqA` | func | 3124 | `(i32 i32) -> (i32)` |
| `tWMl` | func | 2635 | `(i32 i32) -> (i32)` |
| `CDMB` | func | 2609 | `(i32) -> (i32)` |
| `N41t` | func | 1645 | `(i32 i32) -> (i32)` |
| `gPDP` | func | 3177 | `(i32) -> (i32 i32)` |
| `ihV6` | func | 2508 | `(i32 i32 i32 i32) -> (i32)` |
| `fEkV` | func | 2458 | `(i32 i32) -> (i32)` |
| `vXNA` | func | 1273 | `(i32 i32 i32 i32) -> (i32)` |
| `BKCr` | func | 3168 | `(i32 i32) -> (i32 i32)` |
| `kdYH` | func | 3166 | `(i32 i32) -> (i32 i32)` |
| `koQh` | global | 1 | `` |
| `gH2l` | func | 2642 | `(i32) -> (i32)` |
| `GPyt` | func | 2622 | `(i32) -> (i32)` |
| `j0ji` | func | 1340 | `(i32) -> (i32)` |
| `kSHN` | func | 3335 | `(i32) -> (i32)` |
| `moYb` | func | 3179 | `(i32) -> (i32 i32)` |
| `xlDC` | func | 1971 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `iAea` | func | 3292 | `(i32) -> ()` |
| `YaF7` | func | 2708 | `(i32) -> ()` |
| `uumo` | func | 2589 | `(i32) -> (i32)` |
| `Nim6` | func | 2538 | `(i32) -> (i32)` |
| `pY17` | func | 1964 | `(i32 i32) -> (i32)` |
| `xuJL` | func | 3285 | `(i32) -> ()` |
| `JHsY` | func | 3165 | `(i32 i32) -> (i32 i32)` |
| `T0Oa` | func | 2460 | `(i32 i32) -> (i32)` |
| `jSV7` | func | 964 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wglQ` | func | 3251 | `() -> (i32)` |
| `SdcM` | func | 600 | `(i32 i32 i32) -> (i32)` |
| `Jh2e` | func | 1361 | `(i32 i32) -> (i32)` |
| `HLhQ` | func | 2497 | `(i32 i32) -> (i32)` |
| `iBBl` | func | 1699 | `(i32 i32 i32 i32) -> (i32)` |
| `gwrS` | func | 3156 | `(i32 i32 i32) -> (i32 i32)` |
| `d5MR` | func | 3215 | `(i32 i32 i32 i32) -> ()` |
| `RKSi` | func | 1322 | `(i32 i32 i32) -> (i32)` |
| `EBIP` | func | 2625 | `(i32) -> (i32)` |
| `IRGU` | func | 2611 | `(i32) -> (i32)` |
| `fqVX` | func | 1552 | `(i32 i32 i32 i32) -> (i32)` |
| `aZiy` | func | 2977 | `(i32) -> (i32)` |
| `OBU5` | func | 2619 | `(i32 i32) -> ()` |
| `EIyQ` | func | 3157 | `(i32 i32 i32) -> (i32 i32)` |
| `s3tp` | func | 2461 | `(i32 i32) -> (i32)` |
| `wdfW` | func | 778 | `(i32 i32 i32 i32) -> (i32)` |
| `VLZo` | func | 2142 | `(i32 i32) -> ()` |
| `q3Jd` | func | 2606 | `(i32) -> (i32)` |
| `Owcc` | func | 2633 | `(i32) -> (i32)` |
| `Q5xV` | func | 2932 | `(i32) -> (i32)` |
| `WOMt` | func | 1225 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Y9Dw` | func | 3191 | `() -> (i32 i32)` |
| `RsbN` | func | 3179 | `(i32) -> (i32 i32)` |
| `a0Ax` | func | 2944 | `(i32) -> (i32)` |
| `bPtY` | func | 1945 | `(i32 i32 f64 f64 f64) -> ()` |
| `hjKz` | func | 2605 | `(i32) -> (i32)` |
| `rhAy` | func | 662 | `(i32 i32) -> (i32)` |
| `RmRC` | func | 3130 | `(i32 i32 i32 i32) -> (i32)` |
| `t8sn` | func | 741 | `(i32) -> (i32)` |
| `jKhu` | func | 2373 | `(i32 i32) -> ()` |
| `fMm2` | func | 1732 | `(i32) -> ()` |
| `Q5se` | func | 2314 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `emLl` | func | 2125 | `(i32 f64 f64 f64) -> (i32)` |
| `xldJ` | func | 3167 | `(i32 i32) -> (i32 i32)` |
| `sDmI` | func | 2374 | `(i32 f64) -> (i32)` |
| `G5Jt` | func | 2677 | `(i32 i32) -> ()` |
| `KwE8` | func | 2912 | `(i32) -> (i32)` |
| `Zogs` | func | 1583 | `(i32 i32) -> (i32)` |
| `g8CY` | func | 2602 | `(i32) -> (f64)` |
| `jZwQ` | func | 704 | `(i32 i32) -> (i32)` |
| `UMqi` | func | 3137 | `(i32 i32) -> ()` |
| `E9aB` | func | 1901 | `() -> (i32)` |
| `e44B` | func | 452 | `(i32 f64 i32) -> (i32)` |
| `l07l` | func | 1509 | `(i32) -> (i32)` |
| `WbRf` | func | 2624 | `(i32 i32) -> ()` |
| `OViA` | func | 2634 | `(i32 i32) -> (i32)` |
| `LxQX` | func | 3180 | `(i32) -> (i32 i32)` |
| `j0jR` | func | 1386 | `(i32 i32) -> (i32)` |
| `vvpA` | func | 2797 | `(i32 i32) -> ()` |
| `Tg5w` | func | 3162 | `(i32 i32) -> (i32 i32)` |
| `vZyh` | func | 932 | `(i32 i32) -> (i32)` |
| `qx3h` | func | 2920 | `(i32) -> (i32)` |
| `euri` | func | 2729 | `() -> (i32)` |
| `LcQp` | func | 1979 | `(i32) -> ()` |
| `XwKx` | func | 2448 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)` |
| `Jnvp` | func | 2623 | `(i32) -> (i32)` |
| `ycMV` | func | 1923 | `(i32 i32 i32 i32) -> (i32)` |
| `zfIs` | func | 2026 | `(i32) -> (i32)` |
| `buyG` | func | 1457 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `BVV9` | func | 749 | `(i32 i32) -> (i32)` |
| `xFjW` | func | 1302 | `(i32 i32) -> (i32)` |
| `ZotP` | func | 3360 | `() -> (i32)` |
| `lnfB` | func | 2620 | `(i32) -> ()` |
| `xw95` | func | 2045 | `(i32) -> (i32)` |
| `lodc` | func | 2603 | `(i32) -> (i32)` |
| `d0vx` | func | 1618 | `(i32 i32 i32 i32) -> (i32)` |
| `Tp8Q` | func | 1159 | `(i32 i32) -> ()` |
| `CRZX` | func | 1323 | `(i32 i32 i32) -> ()` |
| `f6Fw` | func | 2955 | `(i32) -> ()` |
| `uEdK` | func | 931 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `yijs` | func | 3286 | `() -> ()` |
| `nKFK` | func | 2691 | `(i32) -> ()` |
| `lUw9` | func | 1158 | `(i32 i32) -> (i32)` |
| `Apgd` | func | 953 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `n2Lf` | func | 3164 | `(i32 i32) -> (i32 i32)` |
| `nqGf` | func | 2046 | `(i32 i32 i32 i32) -> ()` |
| `IkFZ` | func | 1906 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `QdJA` | func | 2221 | `(i32) -> (i32)` |
| `nEAF` | func | 2245 | `(i32 f64) -> (i32)` |
| `qLHm` | func | 2808 | `(i32 i32) -> ()` |
| `aCSB` | func | 2432 | `(i32 i32 i32 i32) -> ()` |
| `o8JZ` | func | 3331 | `() -> (f64)` |
| `IEzR` | func | 1278 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `OPdE` | func | 1452 | `(i32 f64 f64) -> (i32)` |
| `cbyF` | func | 3163 | `(i32 i32) -> (i32 i32)` |
| `EMb5` | func | 1891 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `HdZ1` | func | 802 | `(i32 i32 i32) -> (i32)` |
| `Kfjh` | func | 1531 | `(i32 i32 i32 i32) -> ()` |
| `SgXy` | func | 2459 | `(i32 i32) -> (i32)` |
| `rTiN` | func | 2405 | `(i32 i32) -> ()` |
| `yOCF` | func | 1558 | `(i32 i32) -> (i32)` |
| `Xoix` | func | 1816 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uc6c` | func | 1506 | `() -> (i32)` |
| `qb8b` | func | 2643 | `(i32) -> (i32)` |
| `DzTT` | func | 2257 | `(i32 i32) -> (i32)` |
| `Qjvf` | func | 1571 | `(i32 i32) -> (i32)` |
| `z2WF` | func | 1597 | `(i32 i32 i32) -> (i32)` |
| `Cuf0` | func | 1834 | `(i32 i32) -> (i32)` |
| `kUOk` | func | 3105 | `() -> ()` |
| `l79E` | func | 1347 | `(i32) -> (i32)` |
| `dc3e` | func | 1375 | `(i32) -> ()` |
| `oUa9` | func | 1658 | `(i32 i32) -> ()` |
| `tTf9` | func | 1549 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hin5` | func | 2728 | `(i32 i32) -> ()` |
| `i8kU` | func | 1451 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `caw2` | func | 3192 | `() -> (i32 i32)` |
| `kwHp` | func | 3336 | `(i32) -> ()` |
| `TV7Y` | func | 2083 | `(i32 i32) -> ()` |
| `tUbz` | func | 1586 | `(i32 f64) -> (f64)` |
| `YcqP` | func | 2604 | `(i32) -> (i32)` |
| `vME0` | func | 739 | `(f64) -> (f64)` |
| `XSLO` | global | 2 | `` |
| `uOTi` | func | 3278 | `(i32 i32 i32) -> ()` |
| `vSgJ` | func | 1953 | `(i32 i32) -> ()` |
| `HCg0` | func | 1662 | `(i32 f64 f64 f64) -> (i32)` |
| `LAQT` | func | 2610 | `(i32) -> (i32)` |
| `E2zl` | func | 1501 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `o0fv` | func | 893 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `FT1A` | func | 3224 | `(i32 i32) -> ()` |
| `ui9C` | func | 1400 | `(i32 i32 i32) -> (i32)` |
| `VYDX` | func | 2108 | `(i32 f64) -> (i32)` |
| `BOdk` | func | 648 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Yyt2` | func | 2588 | `(i32 i32) -> ()` |
| `LYsW` | func | 3176 | `(i32) -> (i32 i32)` |
| `Plqt` | func | 2289 | `(i32 i32) -> (i32)` |
| `hGJQ` | func | 715 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CdIs` | func | 2169 | `(i32 i32) -> (i32)` |
| `L4Gr` | func | 2608 | `(i32) -> (i32)` |
| `Su0K` | func | 2644 | `(i32) -> (i32)` |
| `TASu` | func | 1771 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `kpe5` | func | 3223 | `(i32 i32 i32) -> ()` |
| `zzzL` | func | 2453 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wZst` | func | 2558 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 769 · max 769
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2751640, `i32` = i32.const 2752308

## Functions

- 3,066 bodies · 4,257,989 code bytes · avg 1.4 KB
- instruction scan: 3,066 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 113 |
| <= 128 bytes | 263 |
| <= 256 bytes | 404 |
| <= 512 bytes | 723 |
| <= 1024 bytes | 600 |
| <= 2048 bytes | 440 |
| <= 4096 bytes | 191 |
| <= 8192 bytes | 102 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,108 | 89,519 | local.get×26371, i32.const×9958, i32.load×5653, local.set×4918, local.tee×4607 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 111,338 | 54,016 | local.get×15144, i32.const×6356, i32.add×3142, local.set×2995, i32.load×2984 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,083 | 25,535 | local.get×7517, i32.const×3314, local.set×1403, i32.add×1309, i32.load×1259 |
| 3 | `(i32 i32) -> ()` | 105 | 36,507 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,744 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 9 | `(i32) -> ()` | 15 | 19,092 | 9,086 | local.get×2270, i32.load×1181, local.tee×955, i32.const×877, end×650 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 66 | 19,456 | 8,831 | local.get×2502, i32.const×1166, i32.load×538, i32.add×416, local.tee×408 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 23 | `(i32 i32) -> ()` | 82 | 29,324 | 13,223 | local.get×4676, i32.const×1471, i32.store×707, i32.add×699, local.tee×656 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32) -> (i32)` | 153 | 24,837 | 11,403 | local.get×3356, i32.const×1181, local.set×628, i32.load×600, br_if×556 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,850 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 74 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 210 | `(i32 i32) -> ()` | 10 | 32,491 | 15,678 | local.get×5545, i32.load×1518, i32.const×1191, end×988, i32.add×890 |
| 233 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 756 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1659 | `(i32 i32) -> (i32)` | 179 | 54,669 | 19,831 | local.get×6575, i32.const×2611, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2089 | `(i32 i32) -> ()` | 111 | 40,004 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2735 | `(i32 i32) -> ()` | 401 | 143,247 | 64,490 | local.get×18497, i32.const×8065, local.set×3848, i32.load×3148, end×2806 |
| 3016 | `(i32 i32 i32 i32) -> ()` | 137 | 31,686 | 14,424 | local.get×4297, i32.const×1541, local.tee×753, local.set×698, br_if×633 |
| 3034 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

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
| `local.get` | 568,452 |
| `i32.const` | 238,608 |
| `local.tee` | 103,576 |
| `local.set` | 100,117 |
| `i32.load` | 99,004 |
| `i32.add` | 91,408 |
| `end` | 84,007 |
| `br_if` | 68,134 |
| `i32.store` | 49,349 |
| `block` | 39,351 |
| `i64.store` | 34,525 |
| `i64.const` | 34,216 |
| `if` | 32,353 |
| `call` | 31,601 |
| `i64.load` | 25,735 |
| `i32.sub` | 25,439 |
| `br` | 24,652 |
| `i32.eqz` | 20,856 |
| `i32.and` | 17,512 |
| `i32.shl` | 17,093 |
| `select` | 17,022 |
| `i32.ne` | 16,757 |
| `i32.load8_u` | 16,568 |
| `i32.eq` | 14,858 |
| `i32.store8` | 13,475 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,066/3,066 (degraded: 0)
