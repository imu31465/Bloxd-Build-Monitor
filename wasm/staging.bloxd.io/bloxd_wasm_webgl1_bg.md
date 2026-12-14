# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `v5qzeo.0542a4bb` · analyzed 2026-12-15T07:40:51+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.bca2b4c2867a10623766.wasm
> 5,251,671 bytes (5.0 MB) · sha256 `9897639cdbff287b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,250,949 → 5,251,671 bytes (+722)
- code bytes 4,325,056 → 4,325,057
- data bytes 874,754 → 875,475
- name-section module id `ccf9ac3fce697629.11229` → `ad0897aa41bd77da.11229` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/173 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,101 / 286 |
| Exports / imports | 173 / 287 |
| Code bytes (function bodies) | 4,325,057 (4.1 MB) |
| Total local variables | 33,072 |
| Instructions (scanable bodies) | 2,027,955 |
| Data segments / bytes | 4,227 / 875,475 |
| Element segments / entries | 1 / 779 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `ad0897aa41bd77da.11229` |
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
| 10 | code | 4,330,765 | 3101 |
| 11 | data | 909,641 | 4227 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Io1S.hMNu` | memory | `[128..14648]` |
| 0 | `Io1S.odhH` | func | `(i32) -> (f64)` |
| 1 | `Io1S.IcKg` | func | `(i32) -> (i32)` |
| 2 | `Io1S.u7jD` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Io1S.ExMx` | func | `(i32) -> (i32)` |
| 4 | `Io1S.E5Hj` | func | `(i32) -> ()` |
| 5 | `Io1S.Ivxq` | func | `(i32 i32) -> ()` |
| 6 | `Io1S.dLOy` | func | `(i32 i32) -> ()` |
| 7 | `Io1S.SAU5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Io1S.DSWz` | func | `(i32 i32) -> (i32)` |
| 9 | `Io1S.CXRf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `Io1S.LIA5` | func | `(i32 i32) -> (i32)` |
| 11 | `Io1S.Upnk` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `Io1S.CDiN` | func | `(i32) -> (i32)` |
| 13 | `Io1S.LlKP` | func | `(i32 i32) -> (i32)` |
| 14 | `Io1S.ywOo` | func | `(i32 i32) -> (i32)` |
| 15 | `Io1S.yaNr` | func | `(i32 i32) -> ()` |
| 16 | `Io1S.My6K` | func | `(i32) -> (i32)` |
| 17 | `Io1S.zCFR` | func | `(i32) -> (i32)` |
| 18 | `Io1S.Khca` | func | `(i32) -> (i32)` |
| 19 | `Io1S.sAfR` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `Io1S.mHmx` | func | `(i32) -> ()` |
| 21 | `Io1S.MJ6r` | func | `(i32 i32) -> ()` |
| 22 | `Io1S.vOtp` | func | `(i32 i32) -> ()` |
| 23 | `Io1S.ejzW` | func | `(i32 i32) -> (i32)` |
| 24 | `Io1S.PkZK` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `Io1S.T7aB` | func | `(i32) -> (i32)` |
| 26 | `Io1S.Xh9j` | func | `() -> (f64)` |
| 27 | `Io1S.Kfm6` | func | `(i32 i32) -> ()` |
| 28 | `Io1S.HbSX` | func | `(i32) -> (i32)` |
| 29 | `Io1S.yaGk` | func | `(i32) -> (i32)` |
| 30 | `Io1S.sDkx` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `Io1S.gTzC` | func | `(i32) -> (i32)` |
| 32 | `Io1S.BR9u` | func | `(i32) -> (i32)` |
| 33 | `Io1S.R7ni` | func | `(i32) -> (i32)` |
| 34 | `Io1S.ELQl` | func | `(i32 i32) -> (i32)` |
| 35 | `Io1S.jzuv` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `Io1S.hocJ` | func | `(i32) -> (i32)` |
| 37 | `Io1S.RFjj` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `Io1S.DJ3n` | func | `(i32) -> (i32)` |
| 39 | `Io1S.ivM2` | func | `(i32 i32) -> ()` |
| 40 | `Io1S.qeKT` | func | `(i32 i32) -> (i32)` |
| 41 | `Io1S.Mjrr` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `Io1S.M83Y` | func | `(i32) -> (i32)` |
| 43 | `Io1S.nf5w` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `Io1S.pZtb` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `Io1S.YU0W` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `Io1S.z4Sg` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `Io1S.jr93` | func | `() -> (i32)` |
| 48 | `Io1S.P85P` | func | `(i32) -> ()` |
| 49 | `Io1S.d1Np` | func | `(i32 i32 i32) -> ()` |
| 50 | `Io1S.eHkt` | func | `(i32 i32) -> ()` |
| 51 | `Io1S.WwG2` | func | `(i32 i32) -> ()` |
| 52 | `Io1S.QE37` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `Io1S.yCxp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `Io1S.hgw3` | func | `(i32 f32 f32) -> ()` |
| 55 | `Io1S.LgEa` | func | `(i32 f32 f32) -> ()` |
| 56 | `Io1S.YBXn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `Io1S.vl6K` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `Io1S.gJwt` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `Io1S.O4xY` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `Io1S.SWyp` | func | `(i32 i32 i32) -> ()` |
| 61 | `Io1S.VdUQ` | func | `(i32 i32 i32) -> ()` |
| 62 | `Io1S.tjU9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `Io1S.MvDT` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `Io1S.OsJk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `Io1S.Woih` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `Io1S.kDP1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `Io1S.VCUs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `Io1S.W5zw` | func | `(i32) -> (i32)` |
| 69 | `Io1S.oekk` | func | `(i32) -> ()` |
| 70 | `Io1S.pXh2` | func | `(i32) -> (i32)` |
| 71 | `Io1S.Pmsq` | func | `(i32 i32) -> (i32)` |
| 72 | `Io1S.tB9A` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `Io1S.ayDj` | func | `(i32 i32 i32) -> ()` |
| 74 | `Io1S.dIIe` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `Io1S.QOgF` | func | `() -> (f64)` |
| 76 | `Io1S.Mi6q` | func | `() -> (f64)` |
| 77 | `Io1S.SdbB` | func | `(i32 i32) -> ()` |
| 78 | `Io1S.aR8Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `Io1S.bxbH` | func | `(i32 i32 i32) -> ()` |
| 80 | `Io1S.qSIw` | func | `(i32 i32 i32) -> ()` |
| 81 | `Io1S.jVRK` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `Io1S.mNCj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `Io1S.SxZX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `Io1S.KFse` | func | `(i32 i32) -> ()` |
| 85 | `Io1S.lPXF` | func | `(i32 i32) -> ()` |
| 86 | `Io1S.dnXF` | func | `(i32 i32 i32) -> ()` |
| 87 | `Io1S.x6mu` | func | `(i32 i32 i32) -> ()` |
| 88 | `Io1S.AQHg` | func | `(i32) -> (i32)` |
| 89 | `Io1S.v3gH` | func | `(i32 i32) -> ()` |
| 90 | `Io1S.NF7A` | func | `(i32 i32) -> ()` |
| 91 | `Io1S.q2ZN` | func | `(i32 i32 i32) -> ()` |
| 92 | `Io1S.nHzC` | func | `(i32 i32 i32) -> ()` |
| 93 | `Io1S.gXJX` | func | `(i32) -> (i32)` |
| 94 | `Io1S.NEXC` | func | `(i32) -> (i32)` |
| 95 | `Io1S.bJBZ` | func | `(i32 i32) -> (i32)` |
| 96 | `Io1S.nwbX` | func | `(i32 i32) -> (i32)` |
| 97 | `Io1S.VvxJ` | func | `(i32 i32) -> ()` |
| 98 | `Io1S.ZLp0` | func | `(i32 i32) -> ()` |
| 99 | `Io1S.HhGy` | func | `(i32 i32 i32) -> ()` |
| 100 | `Io1S.axy5` | func | `(i32 i32 i32) -> ()` |
| 101 | `Io1S.GtKH` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `Io1S.Slxw` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `Io1S.EKVd` | func | `(i32 i32 f32) -> ()` |
| 104 | `Io1S.qF4G` | func | `(i32 i32 f32) -> ()` |
| 105 | `Io1S.uCeY` | func | `(i32 i32 i32) -> ()` |
| 106 | `Io1S.BbP1` | func | `(i32 i32 i32) -> ()` |
| 107 | `Io1S.EBYf` | func | `(i32 i32 i32) -> ()` |
| 108 | `Io1S.oacw` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `Io1S.RfyD` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `Io1S.Tcz6` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `Io1S.h2zG` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `Io1S.W4az` | func | `(i32 i32) -> ()` |
| 113 | `Io1S.j8uT` | func | `(i32 i32) -> ()` |
| 114 | `Io1S.otCu` | func | `(i32 i32) -> ()` |
| 115 | `Io1S.hI7r` | func | `(i32 i32) -> ()` |
| 116 | `Io1S.JRTy` | func | `(i32) -> (i32)` |
| 117 | `Io1S.mAtj` | func | `(i32) -> (i32)` |
| 118 | `Io1S.rfeg` | func | `(i32) -> (i32)` |
| 119 | `Io1S.aKaz` | func | `(i32) -> (i32)` |
| 120 | `Io1S.QMOR` | func | `(i32 i32) -> ()` |
| 121 | `Io1S.fiGB` | func | `(i32 i32) -> ()` |
| 122 | `Io1S.Kswj` | func | `(i32 i32) -> ()` |
| 123 | `Io1S.DXTx` | func | `(i32 i32) -> ()` |
| 124 | `Io1S.eVE2` | func | `(i32 i32) -> (i32)` |
| 125 | `Io1S.tLYx` | func | `(i32 i32) -> (i32)` |
| 126 | `Io1S.nEfj` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `Io1S.oI33` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `Io1S.HkFm` | func | `(i32) -> (i32)` |
| 129 | `Io1S.iPTE` | func | `(i32) -> (i32)` |
| 130 | `Io1S.wz5S` | func | `(i32 i32) -> ()` |
| 131 | `Io1S.d404` | func | `(i32 i32) -> ()` |
| 132 | `Io1S.fcFs` | func | `(i32) -> (i32)` |
| 133 | `Io1S.WxZz` | func | `(i32) -> (i32)` |
| 134 | `Io1S.GVFm` | func | `(i32) -> (i32)` |
| 135 | `Io1S.WGhj` | func | `(i32 i32) -> ()` |
| 136 | `Io1S.jwAZ` | func | `(i32 i32) -> ()` |
| 137 | `Io1S.Fr6h` | func | `(i32 i32 i32) -> ()` |
| 138 | `Io1S.RlDT` | func | `(i32 i32 i32) -> ()` |
| 139 | `Io1S.Qcze` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `Io1S.kQv6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `Io1S.dIRu` | func | `(i32 i32) -> ()` |
| 142 | `Io1S.YX2L` | func | `(i32 i32 i32) -> ()` |
| 143 | `Io1S.mo11` | func | `(i32 i32 i32) -> ()` |
| 144 | `Io1S.mfH4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `Io1S.vtPG` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `Io1S.wbzd` | func | `(i32 i32 i32) -> ()` |
| 147 | `Io1S.Zmz0` | func | `(i32 i32 i32) -> ()` |
| 148 | `Io1S.Xy5N` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `Io1S.FFda` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `Io1S.zHJ1` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `Io1S.Xbwo` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `Io1S.emE0` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `Io1S.QG4d` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `Io1S.oN5N` | func | `(i32) -> (i32)` |
| 155 | `Io1S.NDiI` | func | `(i32) -> (i32)` |
| 156 | `Io1S.Ibse` | func | `(i32) -> (i32)` |
| 157 | `Io1S.WEWz` | func | `(i32) -> (i32)` |
| 158 | `Io1S.vA5b` | func | `() -> (i32)` |
| 159 | `Io1S.fTbP` | func | `() -> (i32)` |
| 160 | `Io1S.ffDR` | func | `() -> (i32)` |
| 161 | `Io1S.ysLu` | func | `() -> (i32)` |
| 162 | `Io1S.KBNP` | func | `(i32 i32) -> (i32)` |
| 163 | `Io1S.iaqq` | func | `(i32) -> ()` |
| 164 | `Io1S.O8rr` | func | `(i32 i32) -> (i32)` |
| 165 | `Io1S.CMDu` | func | `(i32) -> (i32)` |
| 166 | `Io1S.GrR3` | func | `(i32) -> (i32)` |
| 167 | `Io1S.flZo` | func | `(i32 i32) -> ()` |
| 168 | `Io1S.WJka` | func | `(i32) -> (i32)` |
| 169 | `Io1S.taZR` | func | `(i32 i32) -> ()` |
| 170 | `Io1S.NXHK` | func | `(i32) -> (i32)` |
| 171 | `Io1S.eOx1` | func | `(i32) -> (i32)` |
| 172 | `Io1S.PFPT` | func | `(i32) -> ()` |
| 173 | `Io1S.DBAj` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `Io1S.lJoD` | func | `(i32) -> (i32)` |
| 175 | `Io1S.xQVE` | func | `(i32) -> (i32)` |
| 176 | `Io1S.CRiU` | func | `(i32 i32) -> (i32)` |
| 177 | `Io1S.vD9f` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `Io1S.wdJY` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `Io1S.csku` | func | `(i32) -> (i32)` |
| 180 | `Io1S.rtOl` | func | `(i32) -> (i32)` |
| 181 | `Io1S.wtZb` | func | `(i32) -> (i32)` |
| 182 | `Io1S.Bpp0` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `Io1S.gpBi` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `Io1S.rueR` | func | `(i32 i32) -> ()` |
| 185 | `Io1S.arnM` | func | `(i32 i32 i32) -> ()` |
| 186 | `Io1S.D3mq` | func | `(i32 i32) -> ()` |
| 187 | `Io1S.wCB1` | func | `(i32 i32 i32) -> ()` |
| 188 | `Io1S.IK5h` | func | `(i32) -> ()` |
| 189 | `Io1S.kC3H` | func | `(i32 i32) -> ()` |
| 190 | `Io1S.Yrgb` | func | `(i32 i32) -> ()` |
| 191 | `Io1S.Kqin` | func | `(i32 i32) -> ()` |
| 192 | `Io1S.NR5f` | func | `(i32 i32) -> ()` |
| 193 | `Io1S.kCiW` | func | `(i32) -> (i32)` |
| 194 | `Io1S.ZYFf` | func | `(i32 i32) -> (i32)` |
| 195 | `Io1S.dVMg` | func | `(i32) -> ()` |
| 196 | `Io1S.NtU0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `Io1S.K5Tl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `Io1S.TTPi` | func | `(i32 i32) -> ()` |
| 199 | `Io1S.ugCM` | func | `(i32 i32) -> ()` |
| 200 | `Io1S.OogL` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `Io1S.FGmx` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 202 | `Io1S.IaCI` | func | `(i32 f32) -> ()` |
| 203 | `Io1S.oeVS` | func | `(i32 f32) -> ()` |
| 204 | `Io1S.LnfF` | func | `(i32 i32) -> ()` |
| 205 | `Io1S.hbWr` | func | `(i32 i32) -> ()` |
| 206 | `Io1S.kfAZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `Io1S.oaZL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 208 | `Io1S.YvBC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `Io1S.p80I` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `Io1S.hJB3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `Io1S.fAMm` | func | `(i32) -> (i32)` |
| 212 | `Io1S.MnmS` | func | `(i32) -> (i32)` |
| 213 | `Io1S.OQXk` | func | `(i32 i32 i32) -> ()` |
| 214 | `Io1S.zOwT` | func | `(i32 i32 i32) -> ()` |
| 215 | `Io1S.A14U` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `Io1S.YJqB` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `Io1S.gnyx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `Io1S.sqcl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 219 | `Io1S.ih4V` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `Io1S.pfGT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `Io1S.udyD` | func | `(i32 i32) -> ()` |
| 222 | `Io1S.RxFH` | func | `(i32 i32) -> ()` |
| 223 | `Io1S.veKC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 224 | `Io1S.aDRS` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `Io1S.BlE8` | func | `(i32 i32 i32 f32) -> ()` |
| 226 | `Io1S.eVea` | func | `(i32 i32) -> ()` |
| 227 | `Io1S.IROx` | func | `(i32 i32) -> ()` |
| 228 | `Io1S.tXRv` | func | `(i32 i32 i32) -> (i32)` |
| 229 | `Io1S.lkLr` | func | `(i32) -> (i32)` |
| 230 | `Io1S.t22W` | func | `(i32) -> (i32)` |
| 231 | `Io1S.aEij` | func | `(i32 i32) -> ()` |
| 232 | `Io1S.oFHa` | func | `(i32 i32 i32) -> (i32)` |
| 233 | `Io1S.oxM9` | func | `(i32 i32) -> ()` |
| 234 | `Io1S.uBdj` | func | `(i32 i32) -> ()` |
| 235 | `Io1S.U56I` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `Io1S.IGWx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 237 | `Io1S.ogWD` | func | `(i32 i32 i32) -> ()` |
| 238 | `Io1S.lINu` | func | `(i32 i32 i32) -> ()` |
| 239 | `Io1S.QlAK` | func | `(i32 i32) -> ()` |
| 240 | `Io1S.jlHz` | func | `(i32 i32) -> ()` |
| 241 | `Io1S.sLDV` | func | `(i32 i32) -> ()` |
| 242 | `Io1S.b2CV` | func | `(i32 i32) -> ()` |
| 243 | `Io1S.n9VE` | func | `(i32 i32) -> ()` |
| 244 | `Io1S.xsdL` | func | `(i32 i32) -> ()` |
| 245 | `Io1S.z798` | func | `(i32 f32 f32) -> ()` |
| 246 | `Io1S.EomJ` | func | `(i32 f32 f32) -> ()` |
| 247 | `Io1S.Kdwh` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `Io1S.NI16` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `Io1S.K4p9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `Io1S.BqYK` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `Io1S.WEUR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 252 | `Io1S.byx3` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `Io1S.gbyA` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 254 | `Io1S.UU8s` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `Io1S.QuW4` | func | `(i32 i32 i32 i32) -> ()` |
| 256 | `Io1S.SGu3` | func | `(i32 i32) -> ()` |
| 257 | `Io1S.oFM2` | func | `(i32 i32) -> ()` |
| 258 | `Io1S.F3Op` | func | `(i32 i32) -> ()` |
| 259 | `Io1S.Offh` | func | `(i32 i32) -> ()` |
| 260 | `Io1S.yXAS` | func | `(i32 i32) -> ()` |
| 261 | `Io1S.yvFP` | func | `(i32 i32) -> ()` |
| 262 | `Io1S.IwLI` | func | `(i32 i32) -> ()` |
| 263 | `Io1S.s9Zi` | func | `(i32 i32) -> ()` |
| 264 | `Io1S.VkUX` | func | `(i32) -> (i32)` |
| 265 | `Io1S.AaNG` | func | `(i32) -> (i32)` |
| 266 | `Io1S.SReO` | func | `(i32) -> (i32)` |
| 267 | `Io1S.YHcz` | func | `(i32) -> (i32)` |
| 268 | `Io1S.XQO8` | func | `(i32) -> ()` |
| 269 | `Io1S.MJSu` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `Io1S.ZYYF` | func | `(i32) -> ()` |
| 271 | `Io1S.oETU` | func | `(i32) -> (i32)` |
| 272 | `Io1S.eaEt` | func | `(i32) -> (i32)` |
| 273 | `Io1S.gn2P` | func | `(i32 i32) -> ()` |
| 274 | `Io1S.wf7z` | func | `(i32) -> ()` |
| 275 | `Io1S.LxXy` | func | `(i32 i32) -> ()` |
| 276 | `Io1S.PYIH` | func | `(i32) -> (i32)` |
| 277 | `Io1S.RF5Y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `Io1S.zbhO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `Io1S.OOxW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `Io1S.yIG2` | func | `(i32 i32) -> (i32)` |
| 281 | `Io1S.eosY` | func | `(i32 i32) -> (i32)` |
| 282 | `Io1S.mCOa` | func | `(i32 i32) -> (i32)` |
| 283 | `Io1S.rncM` | func | `(f64) -> (i32)` |
| 284 | `Io1S.jeDc` | func | `(i32 i32) -> (i32)` |
| 285 | `Io1S.d1Wh` | func | `(i32 i32) -> (i32)` |

## Exports

173 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `NEKF` | func | 2640 | `(i32) -> (i32)` |
| `cFKp` | func | 2641 | `(i32 i32) -> ()` |
| `H0Me` | func | 962 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hL5o` | func | 1361 | `(i32 i32) -> (i32)` |
| `m8qs` | func | 2965 | `(i32) -> (i32)` |
| `HmRc` | func | 3125 | `() -> ()` |
| `Q1R9` | func | 2464 | `(i32 i32 i32 i32) -> ()` |
| `jRP3` | func | 1563 | `(i32 i32) -> (i32)` |
| `UjdT` | func | 2651 | `(i32) -> (i32)` |
| `oV8h` | func | 1456 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `vjIX` | func | 3292 | `(i32 i32 i32) -> ()` |
| `XFP2` | global | 2 | `` |
| `BuqQ` | func | 940 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `n25m` | global | 1 | `` |
| `V32J` | func | 724 | `(i32) -> (i32)` |
| `UFFN` | func | 2537 | `(i32) -> (f64)` |
| `No4k` | func | 1476 | `(i32 i32) -> (i32)` |
| `ovD2` | func | 1338 | `(i32) -> (i32)` |
| `uHbS` | func | 3186 | `(i32 i32) -> (i32 i32)` |
| `DEoM` | func | 3206 | `() -> (i32 i32)` |
| `STVE` | func | 2976 | `(i32) -> ()` |
| `MMgc` | func | 2283 | `(i32 i32) -> (i32)` |
| `rYKS` | func | 1628 | `(i32 i32 i32 i32) -> (i32)` |
| `bPLP` | func | 2626 | `(i32) -> (i32)` |
| `SjyY` | func | 2621 | `(i32) -> (f64)` |
| `agUy` | func | 2434 | `(i32 i32) -> ()` |
| `qhXM` | func | 3183 | `(i32 i32) -> (i32 i32)` |
| `aVoe` | func | 3185 | `(i32 i32) -> (i32 i32)` |
| `IRtx` | func | 1513 | `(i32) -> (i32)` |
| `kFAC` | func | 2816 | `(i32 i32) -> ()` |
| `AM8r` | func | 2271 | `(i32 f64) -> (i32)` |
| `FvDZ` | func | 921 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Upw6` | func | 3187 | `(i32 i32) -> (i32 i32)` |
| `b1XB` | func | 2314 | `(i32 i32) -> (i32)` |
| `HTyH` | func | 3353 | `(i32) -> (i32)` |
| `Aase` | func | 3191 | `(i32) -> (i32 i32)` |
| `BV9L` | func | 1909 | `() -> (i32)` |
| `hAEk` | func | 2661 | `(i32) -> (i32)` |
| `JCSc` | func | 2630 | `(i32) -> (i32)` |
| `Kb5Z` | func | 1346 | `(i32) -> (i32)` |
| `wrjO` | func | 3207 | `() -> (i32 i32)` |
| `yTzq` | func | 1450 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `FDk6` | func | 1677 | `(i32 f64 f64 f64) -> (i32)` |
| `Ceme` | func | 2400 | `(i32 i32) -> ()` |
| `l3Nx` | func | 1748 | `(i32) -> ()` |
| `WbEb` | func | 3145 | `(i32 i32) -> (i32)` |
| `mlw4` | func | 2164 | `(i32 i32) -> ()` |
| `Rn6u` | func | 3299 | `(i32) -> ()` |
| `wHaI` | func | 1899 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `sNz4` | func | 3377 | `() -> (i32)` |
| `LzxZ` | func | 3237 | `(i32 i32 i32) -> ()` |
| `n1mI` | func | 882 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `pmhC` | func | 761 | `(i32 i32 i32 i32) -> (i32)` |
| `EXyv` | func | 1606 | `(i32 i32 i32) -> (i32)` |
| `W02q` | func | 2653 | `(i32 i32) -> (i32)` |
| `pWQk` | func | 3376 | `() -> (i32)` |
| `tGBZ` | func | 2487 | `(i32 i32) -> (i32)` |
| `ckST` | func | 3348 | `() -> (f64)` |
| `ZO5w` | func | 1934 | `(i32 i32 i32 i32) -> (i32)` |
| `vxKM` | func | 2486 | `(i32 i32) -> (i32)` |
| `IfNf` | func | 3181 | `(i32 i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `aoRl` | func | 1595 | `(i32 f64) -> (f64)` |
| `gjut` | func | 734 | `(i32 i32) -> (i32)` |
| `UGVN` | func | 3192 | `(i32) -> (i32 i32)` |
| `lOyE` | func | 1269 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Hgw3` | func | 3193 | `(i32) -> (i32 i32)` |
| `DSnf` | func | 435 | `(i32 f64 i32) -> (i32)` |
| `xM7Q` | func | 1451 | `(i32 f64 f64) -> (i32)` |
| `wc5s` | func | 1157 | `(i32 i32) -> (i32)` |
| `PRc0` | func | 3205 | `() -> (i32 i32)` |
| `xJCU` | func | 2705 | `(i32) -> ()` |
| `xztT` | func | 2652 | `(i32 i32) -> (i32)` |
| `OMyN` | func | 2955 | `(i32) -> (i32)` |
| `kF5j` | func | 2638 | `(i32 i32 i32) -> (i32)` |
| `ZUaT` | func | 2489 | `(i32 i32) -> (i32)` |
| `mlEK` | func | 2830 | `(i32 i32 i32) -> (i32)` |
| `lCur` | func | 1390 | `(i32 i32) -> (i32)` |
| `GfU2` | func | 2625 | `(i32) -> (i32)` |
| `o2ZL` | func | 785 | `(i32 i32 i32) -> (i32)` |
| `xIBy` | func | 1834 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FdFG` | func | 1916 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `g6Nn` | func | 2706 | `() -> (i32)` |
| `x0XI` | func | 2142 | `(i32 f64 f64 f64) -> (i32)` |
| `DQes` | func | 1557 | `(i32 i32 i32 i32) -> (i32)` |
| `Uto3` | func | 3238 | `(i32 i32) -> ()` |
| `bMbi` | func | 1730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `en5A` | func | 1661 | `(i32 i32) -> (i32)` |
| `JOXt` | func | 2482 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `Rg3a` | func | 1673 | `(i32 i32) -> ()` |
| `lEyK` | func | 2608 | `(i32) -> (i32)` |
| `QqrN` | func | 2531 | `(i32 i32 i32 i32) -> (i32)` |
| `wcxg` | func | 2188 | `(i32 i32) -> (i32)` |
| `HN5z` | func | 3176 | `(i32 i32 i32) -> (i32 i32)` |
| `UhBQ` | func | 1158 | `(i32 i32) -> ()` |
| `xuYJ` | func | 1534 | `(i32 i32 i32 i32) -> ()` |
| `NzT0` | func | 2636 | `(i32 i32) -> ()` |
| `hZzq` | func | 2627 | `(i32) -> (i32)` |
| `TIF9` | func | 688 | `(i32 i32) -> (i32)` |
| `SHXw` | func | 2607 | `(i32 i32) -> ()` |
| `spbr` | func | 1966 | `(i32 i32) -> ()` |
| `Dnqs` | func | 2691 | `(i32 i32) -> ()` |
| `KEMM` | func | 2430 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `hyXw` | func | 1552 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iEy0` | func | 3182 | `(i32 i32) -> (i32 i32)` |
| `cJAu` | func | 2338 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eVXE` | func | 1505 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `HUJW` | func | 3157 | `(i32 i32) -> ()` |
| `FQQr` | func | 3354 | `(i32) -> ()` |
| `XP6Z` | func | 3264 | `() -> (i32)` |
| `wsRF` | func | 2935 | `(i32) -> (i32)` |
| `Ok0b` | func | 1303 | `(i32 i32 i32) -> ()` |
| `X8oL` | func | 1985 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `hC6V` | func | 2639 | `(i32) -> (i32)` |
| `hktE` | func | 2559 | `(i32) -> (i32)` |
| `Ukm9` | func | 2628 | `(i32) -> (i32)` |
| `u7Y3` | func | 2245 | `(i32) -> (i32)` |
| `mqKc` | func | 3175 | `(i32 i32 i32) -> (i32 i32)` |
| `lza9` | func | 2401 | `(i32 f64) -> (i32)` |
| `kFo7` | func | 2637 | `(i32) -> ()` |
| `oqJ7` | func | 1991 | `(i32) -> ()` |
| `pjZa` | func | 3151 | `(i32 i32 i32 i32) -> (i32)` |
| `MBM7` | func | 3229 | `(i32 i32 i32 i32) -> ()` |
| `jJcw` | func | 1959 | `(i32 i32 f64 f64 f64) -> ()` |
| `ADbu` | func | 3194 | `(i32) -> (i32 i32)` |
| `tY0a` | func | 2098 | `(i32 i32) -> ()` |
| `z60K` | func | 2040 | `(i32) -> (i32)` |
| `vmYK` | func | 1828 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `o4hL` | func | 898 | `(i32 i32) -> (i32)` |
| `dzOj` | func | 1406 | `(i32 i32 i32) -> (i32)` |
| `a10r` | func | 3195 | `(i32) -> (i32 i32)` |
| `RFCp` | func | 643 | `(i32 i32) -> (i32)` |
| `uoK2` | func | 2629 | `(i32) -> (i32)` |
| `d6KG` | func | 3300 | `() -> ()` |
| `M4bA` | func | 2057 | `(i32) -> (i32)` |
| `XN8n` | func | 2624 | `(i32) -> (i32)` |
| `Jzk4` | func | 2725 | `(i32) -> ()` |
| `HSZ4` | func | 2622 | `(i32) -> (i32)` |
| `MAF0` | func | 1978 | `(i32 i32) -> (i32)` |
| `tKmJ` | func | 3194 | `(i32) -> (i32 i32)` |
| `J5oe` | func | 1387 | `(i32) -> ()` |
| `Fk0A` | func | 2662 | `(i32) -> (i32)` |
| `SMdG` | func | 1788 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Sw2r` | func | 2642 | `(i32) -> (i32)` |
| `qvae` | func | 1591 | `(i32 i32) -> (i32)` |
| `qNk7` | func | 1848 | `(i32 i32) -> (i32)` |
| `mHAU` | func | 2744 | `(i32 i32) -> ()` |
| `hY5W` | func | 1648 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GF7m` | func | 2663 | `(i32 i32) -> ()` |
| `P7IR` | func | 2518 | `(i32 i32) -> (i32)` |
| `OEVD` | func | 1578 | `(i32 i32) -> (i32)` |
| `PFgl` | func | 1592 | `(i32 i32) -> (i32)` |
| `OuJy` | func | 1718 | `(i32 i32 i32 i32) -> (i32)` |
| `CMso` | func | 589 | `(i32 i32 i32) -> (i32)` |
| `wgV3` | func | 2577 | `(i32) -> (i32)` |
| `JVT8` | func | 922 | `(i32 i32) -> (i32)` |
| `AFSl` | func | 2828 | `(i32 i32) -> ()` |
| `kzcA` | func | 1322 | `(i32 i32 i32) -> (i32)` |
| `srJF` | func | 1509 | `() -> (i32)` |
| `OLDG` | func | 700 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `B4nZ` | func | 723 | `(f64) -> (f64)` |
| `GzWa` | func | 2125 | `(i32 f64) -> (i32)` |
| `G7ga` | func | 2941 | `(i32) -> (i32)` |
| `F2br` | func | 2745 | `() -> (i32)` |
| `iIMS` | func | 2660 | `(i32) -> (i32)` |
| `AlyH` | func | 1473 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `kUsW` | func | 3000 | `(i32) -> (i32)` |
| `Uyfp` | func | 2623 | `(i32) -> (i32)` |
| `Ba1q` | func | 2488 | `(i32 i32) -> (i32)` |
| `cxI8` | func | 2058 | `(i32 i32 i32 i32) -> ()` |
| `emQ2` | func | 3184 | `(i32 i32) -> (i32 i32)` |
| `DuIb` | func | 1270 | `(i32 i32 i32 i32) -> (i32)` |
| `k2ZP` | func | 3308 | `(i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 780 · max 780
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2095808, `i32` = i32.const 2096452

## Functions

- 3,101 bodies · 4,325,057 code bytes · avg 1.4 KB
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
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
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
