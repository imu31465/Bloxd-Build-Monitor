# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `g2svyd.62c6887b` · analyzed 2026-12-07T06:03:42+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.406f38214cba09913c53.wasm
> 5,870,844 bytes (5.6 MB) · sha256 `f3ef1f075953b0a7…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `781ba9020671b2e6.11391` → `523330a5bcda7b29.11391` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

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
| name-section module id | `523330a5bcda7b29.11391` |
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
| 0 | `axQ4.XMcS` | memory | `[128..14648]` |
| 0 | `axQ4.m53u` | func | `(i32) -> (f64)` |
| 1 | `axQ4.O1bh` | func | `() -> (i32)` |
| 2 | `axQ4.jSel` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `axQ4.WT3H` | func | `(i32) -> ()` |
| 4 | `axQ4.FKQR` | func | `(i32 i32) -> (i32)` |
| 5 | `axQ4.uV6A` | func | `(i32) -> (i32)` |
| 6 | `axQ4.FRxN` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `axQ4.PXVC` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `axQ4.NF9J` | func | `(i32) -> (i32)` |
| 9 | `axQ4.jry1` | func | `(i32 i32) -> ()` |
| 10 | `axQ4.GUm4` | func | `(i32 i32) -> ()` |
| 11 | `axQ4.vSGO` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `axQ4.yagy` | func | `(i32 i32) -> (i32)` |
| 13 | `axQ4.Io6i` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `axQ4.wS85` | func | `(i32) -> (i32)` |
| 15 | `axQ4.MXOh` | func | `(i32 i32) -> (i32)` |
| 16 | `axQ4.Mlxd` | func | `(i32 i32) -> (i32)` |
| 17 | `axQ4.fWW1` | func | `(i32 i32) -> ()` |
| 18 | `axQ4.PjVz` | func | `(i32) -> (i32)` |
| 19 | `axQ4.TBWm` | func | `(i32) -> (i32)` |
| 20 | `axQ4.Gn4b` | func | `(i32) -> (i32)` |
| 21 | `axQ4.kURI` | func | `(i32) -> ()` |
| 22 | `axQ4.Jwbc` | func | `(i32 i32) -> ()` |
| 23 | `axQ4.X9i5` | func | `(i32 i32) -> ()` |
| 24 | `axQ4.TU9W` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `axQ4.n4Y0` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `axQ4.q8TS` | func | `(i32 i32) -> (i32)` |
| 27 | `axQ4.eMyb` | func | `(i32 i32) -> ()` |
| 28 | `axQ4.WvPk` | func | `(i32 i32) -> (i32)` |
| 29 | `axQ4.OGjZ` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `axQ4.Yn9N` | func | `(i32) -> (i32)` |
| 31 | `axQ4.xD6u` | func | `() -> (f64)` |
| 32 | `axQ4.BZ3w` | func | `(i32 i32) -> ()` |
| 33 | `axQ4.SqId` | func | `(i32) -> ()` |
| 34 | `axQ4.Ci4P` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `axQ4.lHOC` | func | `(i32) -> (i32)` |
| 36 | `axQ4.UTie` | func | `(i32) -> (i32)` |
| 37 | `axQ4.Oyxk` | func | `(i32) -> (i32)` |
| 38 | `axQ4.HcRT` | func | `(i32 i32) -> (i32)` |
| 39 | `axQ4.X0ES` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `axQ4.X1Zm` | func | `(i32) -> (i32)` |
| 41 | `axQ4.GNS5` | func | `(i32 i32) -> ()` |
| 42 | `axQ4.Mf1C` | func | `(i32 i32) -> (i32)` |
| 43 | `axQ4.iRgC` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `axQ4.wwtO` | func | `(i32) -> (i32)` |
| 45 | `axQ4.SUPS` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `axQ4.LmpU` | func | `(i32) -> (i32)` |
| 47 | `axQ4.scyH` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `axQ4.GI0Z` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `axQ4.JMxy` | func | `(i32 i32 i32) -> ()` |
| 50 | `axQ4.GEfZ` | func | `(i32 i32 i32) -> ()` |
| 51 | `axQ4.dzl7` | func | `(i32 i32 i32) -> ()` |
| 52 | `axQ4.QuAL` | func | `(i32 i32 i32 i32) -> ()` |
| 53 | `axQ4.QmlO` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `axQ4.SYsS` | func | `(i32 i32) -> ()` |
| 55 | `axQ4.o2c9` | func | `(i32 i32) -> ()` |
| 56 | `axQ4.ReIQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `axQ4.NH8E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `axQ4.GVoy` | func | `(i32 f32 f32) -> ()` |
| 59 | `axQ4.zjpc` | func | `(i32 f32 f32) -> ()` |
| 60 | `axQ4.zefb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `axQ4.O5XT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `axQ4.EAzk` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `axQ4.MNqP` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `axQ4.AqtB` | func | `(i32 i32 i32) -> ()` |
| 65 | `axQ4.vQhn` | func | `(i32 i32 i32) -> ()` |
| 66 | `axQ4.nhzv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `axQ4.RbjJ` | func | `(i32 i32 i32) -> ()` |
| 68 | `axQ4.kQMl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `axQ4.HXCF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `axQ4.o4oS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `axQ4.SbjE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `axQ4.OD7Q` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `axQ4.zbdR` | func | `(i32) -> (i32)` |
| 74 | `axQ4.FCM7` | func | `(i32) -> ()` |
| 75 | `axQ4.tpwG` | func | `(i32) -> ()` |
| 76 | `axQ4.PBVB` | func | `(i32) -> ()` |
| 77 | `axQ4.cHIr` | func | `(i32) -> (i32)` |
| 78 | `axQ4.bQMZ` | func | `(i32 i32) -> (i32)` |
| 79 | `axQ4.wIQU` | func | `(i32 i32 i32) -> (i32)` |
| 80 | `axQ4.yA6t` | func | `(i32 i32 i32) -> ()` |
| 81 | `axQ4.NijQ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 82 | `axQ4.kA9f` | func | `() -> (f64)` |
| 83 | `axQ4.mswV` | func | `() -> (f64)` |
| 84 | `axQ4.U6vk` | func | `(i32 i32) -> ()` |
| 85 | `axQ4.PEJa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 86 | `axQ4.l5EP` | func | `(i32 i32 i32) -> (i32)` |
| 87 | `axQ4.NXNX` | func | `(i32 i32 i32) -> ()` |
| 88 | `axQ4.E8BI` | func | `(i32 i32 i32) -> ()` |
| 89 | `axQ4.dzZO` | func | `(i32 i32) -> ()` |
| 90 | `axQ4.um8Q` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `axQ4.Siv7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `axQ4.Rub4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `axQ4.ziES` | func | `(i32 i32) -> ()` |
| 94 | `axQ4.IzJ1` | func | `(i32 i32) -> ()` |
| 95 | `axQ4.u5pr` | func | `(i32) -> (i32)` |
| 96 | `axQ4.U4hD` | func | `(i32 i32 i32) -> ()` |
| 97 | `axQ4.Ez8t` | func | `(i32 i32 i32) -> ()` |
| 98 | `axQ4.JYQy` | func | `(i32) -> (i32)` |
| 99 | `axQ4.SvTS` | func | `(i32) -> (i32)` |
| 100 | `axQ4.ximY` | func | `(i32 i32) -> ()` |
| 101 | `axQ4.Gjll` | func | `(i32 i32) -> ()` |
| 102 | `axQ4.ZegM` | func | `(i32 i32) -> ()` |
| 103 | `axQ4.Or6a` | func | `(i32 i32) -> ()` |
| 104 | `axQ4.EaVG` | func | `(i32 i32 i32) -> ()` |
| 105 | `axQ4.XzrL` | func | `(i32 i32 i32) -> ()` |
| 106 | `axQ4.bb8q` | func | `(i32 i32 f32) -> ()` |
| 107 | `axQ4.rklL` | func | `(i32 i32 f32) -> ()` |
| 108 | `axQ4.Yr1r` | func | `(i32 i32 i32) -> ()` |
| 109 | `axQ4.agmy` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `axQ4.CGqL` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `axQ4.FjGn` | func | `(i32 i32) -> ()` |
| 112 | `axQ4.rEVB` | func | `(i32 i32) -> ()` |
| 113 | `axQ4.zj6h` | func | `(i32 i32) -> ()` |
| 114 | `axQ4.gQbC` | func | `(i32 i32) -> ()` |
| 115 | `axQ4.Rxjj` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `axQ4.n6IG` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `axQ4.JFFe` | func | `(i32 i32 i32) -> ()` |
| 118 | `axQ4.p8lp` | func | `(i32 i32 i32) -> ()` |
| 119 | `axQ4.KVNL` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `axQ4.YdNY` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 121 | `axQ4.csa6` | func | `(i32 i32) -> ()` |
| 122 | `axQ4.J7Qz` | func | `(i32 i32) -> ()` |
| 123 | `axQ4.weFy` | func | `(i32 i32) -> (i32)` |
| 124 | `axQ4.NVJK` | func | `(i32 i32) -> (i32)` |
| 125 | `axQ4.zPKM` | func | `(i32 i32) -> ()` |
| 126 | `axQ4.Ouc1` | func | `(i32 i32) -> ()` |
| 127 | `axQ4.OxG6` | func | `(i32) -> (i32)` |
| 128 | `axQ4.rAW1` | func | `(i32 i32) -> ()` |
| 129 | `axQ4.lCz7` | func | `(i32 i32) -> ()` |
| 130 | `axQ4.CKv3` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `axQ4.WqKR` | func | `(i32 i32 i32) -> ()` |
| 132 | `axQ4.kpd4` | func | `(i32 i32 i32) -> ()` |
| 133 | `axQ4.FUYF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 134 | `axQ4.nc0E` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `axQ4.UljN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `axQ4.wx1p` | func | `(i32 i32 i32) -> ()` |
| 137 | `axQ4.DWhf` | func | `(i32 i32 i32) -> ()` |
| 138 | `axQ4.wqTU` | func | `(i32) -> ()` |
| 139 | `axQ4.pDoo` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `axQ4.Atgg` | func | `(i32 i32 i32) -> ()` |
| 141 | `axQ4.HynJ` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `axQ4.a1S5` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `axQ4.niSJ` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `axQ4.TGC4` | func | `(i32 i32) -> ()` |
| 145 | `axQ4.Vkm9` | func | `(i32) -> (i32)` |
| 146 | `axQ4.Vs0u` | func | `(i32 i32) -> ()` |
| 147 | `axQ4.zMek` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `axQ4.BR8p` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `axQ4.pZSI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `axQ4.RZgz` | func | `(i32 i32) -> ()` |
| 151 | `axQ4.FtF7` | func | `(i32 i32) -> ()` |
| 152 | `axQ4.l1OE` | func | `(i32 i32) -> ()` |
| 153 | `axQ4.w3cn` | func | `(i32 i32) -> ()` |
| 154 | `axQ4.WEnI` | func | `(i32) -> (i32)` |
| 155 | `axQ4.WDK2` | func | `(i32) -> (i32)` |
| 156 | `axQ4.G3E2` | func | `(i32) -> (i32)` |
| 157 | `axQ4.IkDg` | func | `(i32) -> (i32)` |
| 158 | `axQ4.Avwr` | func | `(i32) -> (i32)` |
| 159 | `axQ4.MHxT` | func | `(i32) -> (i32)` |
| 160 | `axQ4.Bx9v` | func | `() -> (i32)` |
| 161 | `axQ4.Kd7p` | func | `() -> (i32)` |
| 162 | `axQ4.Jq6b` | func | `() -> (i32)` |
| 163 | `axQ4.R7uL` | func | `() -> (i32)` |
| 164 | `axQ4.cDHI` | func | `(i32 i32) -> (i32)` |
| 165 | `axQ4.Zbrx` | func | `(i32) -> ()` |
| 166 | `axQ4.UCxw` | func | `(i32) -> (i32)` |
| 167 | `axQ4.OtLl` | func | `(i32) -> (i32)` |
| 168 | `axQ4.LJwN` | func | `(i32 i32) -> ()` |
| 169 | `axQ4.QNdE` | func | `(i32) -> (i32)` |
| 170 | `axQ4.xFta` | func | `(i32 i32) -> ()` |
| 171 | `axQ4.rrfV` | func | `(i32) -> (i32)` |
| 172 | `axQ4.SA28` | func | `(i32) -> (i32)` |
| 173 | `axQ4.AMKO` | func | `(i32) -> ()` |
| 174 | `axQ4.qIVL` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `axQ4.QV71` | func | `(i32) -> (i32)` |
| 176 | `axQ4.fCR8` | func | `(i32) -> (i32)` |
| 177 | `axQ4.s5Gi` | func | `(i32 i32) -> (i32)` |
| 178 | `axQ4.eNGj` | func | `(i32) -> ()` |
| 179 | `axQ4.AMOM` | func | `() -> (i32)` |
| 180 | `axQ4.SaOy` | func | `(i32 i32) -> (i32)` |
| 181 | `axQ4.pH6J` | func | `(i32 i32) -> ()` |
| 182 | `axQ4.JYJG` | func | `(i32 i32) -> ()` |
| 183 | `axQ4.VG95` | func | `(i32) -> (i32)` |
| 184 | `axQ4.lqSW` | func | `(i32 i32) -> (i32)` |
| 185 | `axQ4.gdmm` | func | `(i32) -> ()` |
| 186 | `axQ4.dP1k` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `axQ4.tO9Y` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `axQ4.Ibut` | func | `(i32 i32) -> ()` |
| 189 | `axQ4.hYTO` | func | `(i32 i32) -> ()` |
| 190 | `axQ4.pHNI` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `axQ4.IF3J` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `axQ4.JOBH` | func | `(i32 f32) -> ()` |
| 193 | `axQ4.p0yT` | func | `(i32 f32) -> ()` |
| 194 | `axQ4.m6Qp` | func | `(i32 i32) -> ()` |
| 195 | `axQ4.PrAe` | func | `(i32 i32) -> ()` |
| 196 | `axQ4.wQQS` | func | `(i32) -> (i32)` |
| 197 | `axQ4.fycF` | func | `(i32) -> (i32)` |
| 198 | `axQ4.V3mg` | func | `(i32) -> (i32)` |
| 199 | `axQ4.ll12` | func | `(i32) -> (i32)` |
| 200 | `axQ4.gWOf` | func | `(i32 i32 i32) -> ()` |
| 201 | `axQ4.Vv2z` | func | `(i32 i32 i32) -> ()` |
| 202 | `axQ4.jZe0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `axQ4.udC0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `axQ4.XQV2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `axQ4.se1e` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `axQ4.aoHi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `axQ4.Tyup` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `axQ4.EmUv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `axQ4.c7LQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `axQ4.iqWi` | func | `(i32) -> (i32)` |
| 211 | `axQ4.sujQ` | func | `(i32) -> (i32)` |
| 212 | `axQ4.lUbd` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `axQ4.NUTG` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `axQ4.AMoF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `axQ4.Donp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `axQ4.APoM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `axQ4.Krpj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `axQ4.hT0U` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `axQ4.CzrA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `axQ4.nerR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `axQ4.VGcR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `axQ4.ESov` | func | `(i32 i32 i32) -> ()` |
| 223 | `axQ4.QBD7` | func | `(i32 i32 i32) -> ()` |
| 224 | `axQ4.frj2` | func | `(i32 i32) -> ()` |
| 225 | `axQ4.ErGO` | func | `(i32 i32) -> ()` |
| 226 | `axQ4.HMnB` | func | `(i32 i32) -> ()` |
| 227 | `axQ4.T4zX` | func | `(i32 i32) -> ()` |
| 228 | `axQ4.DIlv` | func | `(i32 i32) -> ()` |
| 229 | `axQ4.n5fR` | func | `(i32 i32) -> ()` |
| 230 | `axQ4.a1NE` | func | `(i32 f32 f32) -> ()` |
| 231 | `axQ4.lwrg` | func | `(i32 f32 f32) -> ()` |
| 232 | `axQ4.In9b` | func | `(i32 i32) -> ()` |
| 233 | `axQ4.ZTui` | func | `(i32 i32) -> ()` |
| 234 | `axQ4.yT1v` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `axQ4.E8tz` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `axQ4.dw6O` | func | `(i32 i32 i32) -> ()` |
| 237 | `axQ4.aKff` | func | `(i32) -> (i32)` |
| 238 | `axQ4.Xh80` | func | `(i32) -> (i32)` |
| 239 | `axQ4.TTOp` | func | `(i32 i32) -> ()` |
| 240 | `axQ4.qQgS` | func | `(i32 i32) -> ()` |
| 241 | `axQ4.oKOE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `axQ4.eJZc` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `axQ4.NTvm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `axQ4.wn2D` | func | `(i32 i32 i32) -> ()` |
| 245 | `axQ4.A5GI` | func | `(i32 i32 i32) -> ()` |
| 246 | `axQ4.j9fm` | func | `(i32 i32 i32) -> ()` |
| 247 | `axQ4.oeQO` | func | `(i32 i32 i32) -> ()` |
| 248 | `axQ4.buBQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `axQ4.GQfW` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `axQ4.JXnP` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `axQ4.CBtA` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `axQ4.UOEu` | func | `(i32) -> (i32)` |
| 253 | `axQ4.opis` | func | `(i32) -> (i32)` |
| 254 | `axQ4.uhFe` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `axQ4.KqDR` | func | `(i32 i32) -> ()` |
| 256 | `axQ4.PxWq` | func | `(i32 i32) -> ()` |
| 257 | `axQ4.smZ2` | func | `(i32 i32) -> (i32)` |
| 258 | `axQ4.dEH4` | func | `(i32 i32) -> (i32)` |
| 259 | `axQ4.ANOi` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `axQ4.mR7S` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `axQ4.OgU4` | func | `(i32 i32) -> ()` |
| 262 | `axQ4.JVqg` | func | `(i32 i32) -> ()` |
| 263 | `axQ4.UMn5` | func | `(i32) -> (i32)` |
| 264 | `axQ4.tzTv` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `axQ4.gv3Y` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `axQ4.PnnI` | func | `(i32) -> ()` |
| 267 | `axQ4.YDOr` | func | `(i32 i32) -> ()` |
| 268 | `axQ4.V08A` | func | `(i32 i32) -> ()` |
| 269 | `axQ4.gCy4` | func | `(i32 i32) -> ()` |
| 270 | `axQ4.YbXu` | func | `(i32 i32) -> ()` |
| 271 | `axQ4.Ex1B` | func | `(i32 i32) -> ()` |
| 272 | `axQ4.bdIV` | func | `(i32 i32) -> ()` |
| 273 | `axQ4.Kkql` | func | `(i32 i32) -> ()` |
| 274 | `axQ4.WfUy` | func | `(i32 i32) -> ()` |
| 275 | `axQ4.nXHe` | func | `(i32) -> (i32)` |
| 276 | `axQ4.a3Ia` | func | `(i32) -> (i32)` |
| 277 | `axQ4.eJgg` | func | `(i32) -> (i32)` |
| 278 | `axQ4.uuch` | func | `(i32) -> (i32)` |
| 279 | `axQ4.rtM7` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `axQ4.Sfpg` | func | `(i32) -> ()` |
| 281 | `axQ4.Mxav` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `axQ4.gkze` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `axQ4.dnBH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `axQ4.Tspu` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `axQ4.pU1U` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `axQ4.Qrhc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `axQ4.N8eB` | func | `(i32) -> (i32)` |
| 288 | `axQ4.ZfEx` | func | `(i32) -> (i32)` |
| 289 | `axQ4.qk45` | func | `(i32 i32) -> ()` |
| 290 | `axQ4.zIbM` | func | `(i32) -> ()` |
| 291 | `axQ4.ttoI` | func | `(i32 i32) -> ()` |
| 292 | `axQ4.ad9c` | func | `(i32) -> (i32)` |
| 293 | `axQ4.IsLo` | func | `(i32 i32) -> (i32)` |
| 294 | `axQ4.L2OK` | func | `(i32 i32) -> (i32)` |
| 295 | `axQ4.FOuU` | func | `(i32 i32) -> (i32)` |
| 296 | `axQ4.puRH` | func | `(f64) -> (i32)` |
| 297 | `axQ4.E5vz` | func | `(i32 i32) -> (i32)` |
| 298 | `axQ4.vHu1` | func | `(i32 i32) -> (i32)` |
| 299 | `axQ4.u7qc` | func | `(i32 i32) -> (i32)` |
| 300 | `axQ4.J9wK` | func | `(i32 i32) -> (i32)` |
| 301 | `axQ4.WfuO` | func | `(i32 i32) -> (i32)` |
| 302 | `axQ4.KDJT` | func | `(i32 i32) -> (i32)` |
| 303 | `axQ4.CcdQ` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `qhUC` | func | 3181 | `(i32 i32) -> (i32 i32)` |
| `Omdi` | func | 2508 | `(i32 i32) -> (i32)` |
| `aK7a` | func | 3303 | `() -> ()` |
| `Ixae` | func | 2549 | `(i32) -> (i32)` |
| `KAuI` | func | 2644 | `(i32) -> (i32)` |
| `zqfm` | func | 2258 | `(i32 f64) -> (i32)` |
| `xcEs` | func | 3173 | `(i32 i32 i32) -> (i32 i32)` |
| `ajcG` | func | 1159 | `(i32 i32) -> (i32)` |
| `XFbh` | func | 1654 | `(i32 i32) -> (i32)` |
| `nyw2` | func | 1626 | `(i32 i32 i32 i32) -> (i32)` |
| `v19J` | func | 3302 | `(i32) -> ()` |
| `hLEr` | func | 3232 | `(i32 i32 i32 i32) -> ()` |
| `fMED` | func | 2808 | `(i32 i32) -> ()` |
| `bKZA` | func | 3295 | `(i32 i32 i32) -> ()` |
| `MHWx` | func | 3309 | `(i32) -> ()` |
| `I7IS` | func | 2472 | `(i32 i32) -> (i32)` |
| `ubrj` | func | 1709 | `(i32 i32 i32 i32) -> (i32)` |
| `JMpi` | func | 2180 | `(i32 i32) -> (i32)` |
| `tX99` | func | 1345 | `(i32) -> (i32)` |
| `m01W` | func | 1830 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Vo8w` | func | 3240 | `(i32 i32 i32) -> ()` |
| `rqtc` | func | 2740 | `() -> (i32)` |
| `BYIm` | func | 1386 | `(i32) -> ()` |
| `r67N` | func | 2470 | `(i32 i32) -> (i32)` |
| `u5Aq` | func | 2387 | `(i32 f64) -> (i32)` |
| `Kmok` | func | 2819 | `(i32 i32) -> ()` |
| `a5zx` | func | 1480 | `(i32 i32) -> (i32)` |
| `CYIF` | func | 1509 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `fAby` | func | 2598 | `(i32 i32) -> ()` |
| `Q9Px` | func | 2471 | `(i32 i32) -> (i32)` |
| `TnPn` | func | 1460 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `RkMH` | func | 1389 | `(i32 i32) -> (i32)` |
| `RbpO` | func | 3119 | `() -> ()` |
| `EV8W` | func | 2093 | `(i32 i32) -> ()` |
| `r4dh` | func | 1742 | `(i32) -> ()` |
| `erQz` | func | 2612 | `(i32) -> (f64)` |
| `zIUQ` | func | 3196 | `(i32) -> (i32 i32)` |
| `YoD1` | func | 2926 | `(i32) -> (i32)` |
| `xSSW` | func | 3268 | `() -> (i32)` |
| `PN8t` | func | 2701 | `(i32) -> ()` |
| `V7zN` | func | 2635 | `(i32) -> (i32)` |
| `AANN` | func | 2615 | `(i32) -> (i32)` |
| `rzPU` | func | 2958 | `(i32) -> (i32)` |
| `EjwX` | func | 3183 | `(i32 i32) -> (i32 i32)` |
| `OKXL` | func | 2417 | `(i32 i32) -> ()` |
| `Bo3b` | func | 2934 | `(i32) -> (i32)` |
| `EBe2` | func | 3193 | `(i32) -> (i32 i32)` |
| `Baym` | func | 2154 | `(i32 i32) -> ()` |
| `SQ4m` | func | 704 | `(i32 i32) -> (i32)` |
| `ujV7` | func | 2618 | `(i32) -> (i32)` |
| `Ge5v` | func | 1595 | `(i32 f64) -> (f64)` |
| `PTD8` | func | 3179 | `(i32 i32) -> (i32 i32)` |
| `KiKp` | func | 663 | `(i32 i32) -> (i32)` |
| `zffI` | func | 2687 | `(i32 i32) -> ()` |
| `xrZg` | func | 2613 | `(i32) -> (i32)` |
| `FXPT` | func | 950 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `zEqe` | func | 1980 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `z43R` | func | 716 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jGnc` | func | 2634 | `(i32 i32) -> ()` |
| `biZ4` | func | 2946 | `(i32) -> (i32)` |
| `CXtR` | func | 451 | `(i32 f64 i32) -> (i32)` |
| `Mc4K` | func | 1954 | `(i32 i32 f64 f64 f64) -> ()` |
| `SHKd` | func | 2653 | `(i32) -> (i32)` |
| `nnPR` | func | 3209 | `() -> (i32 i32)` |
| `HKup` | func | 1913 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `R8fF` | func | 2303 | `(i32 i32) -> (i32)` |
| `P2un` | func | 749 | `(i32 i32) -> (i32)` |
| `mp4f` | func | 2629 | `(i32 i32) -> ()` |
| `cxVD` | func | 3210 | `() -> (i32 i32)` |
| `D53W` | func | 1403 | `(i32 i32 i32) -> (i32)` |
| `fsoc` | func | 2645 | `(i32 i32) -> (i32)` |
| `evpc` | func | 1973 | `(i32 i32) -> (i32)` |
| `lFhf` | func | 1930 | `(i32 i32 i32 i32) -> (i32)` |
| `IZ8q` | global | 1 | `` |
| `CfPY` | func | 2473 | `(i32 i32) -> (i32)` |
| `pNTx` | func | 3185 | `(i32 i32) -> (i32 i32)` |
| `dRyV` | func | 1517 | `(i32) -> (i32)` |
| `CX3H` | func | 1540 | `(i32 i32 i32 i32) -> ()` |
| `olFb` | func | 2055 | `(i32 i32 i32 i32) -> ()` |
| `eNwV` | func | 1327 | `(i32 i32 i32) -> (i32)` |
| `i1V3` | func | 3208 | `() -> (i32 i32)` |
| `w1V8` | func | 3377 | `() -> (i32)` |
| `jT33` | func | 740 | `(i32) -> (i32)` |
| `mNGw` | func | 1987 | `(i32) -> ()` |
| `u34e` | func | 2328 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CwrY` | func | 3351 | `(i32) -> (i32)` |
| `P1fD` | func | 3195 | `(i32) -> (i32 i32)` |
| `p0oY` | func | 2620 | `(i32) -> (i32)` |
| `m06d` | func | 1606 | `(i32 i32 i32) -> (i32)` |
| `eSOS` | func | 1223 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RtNK` | func | 3347 | `() -> (f64)` |
| `R06c` | func | 2614 | `(i32) -> (i32)` |
| `k8Ni` | func | 3196 | `(i32) -> (i32 i32)` |
| `d4xC` | func | 3241 | `(i32 i32) -> ()` |
| `jnDd` | func | 597 | `(i32 i32 i32) -> (i32)` |
| `EJT5` | func | 1671 | `(i32 f64 f64 f64) -> (i32)` |
| `S2KL` | func | 2702 | `() -> (i32)` |
| `SvW9` | func | 2616 | `(i32) -> (i32)` |
| `BYRC` | func | 1328 | `(i32 i32 i32) -> ()` |
| `GD98` | func | 2630 | `(i32) -> ()` |
| `leos` | func | 1568 | `(i32 i32) -> (i32)` |
| `COpE` | func | 2619 | `(i32) -> (i32)` |
| `K1XG` | func | 961 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lkzl` | func | 2621 | `(i32) -> (i32)` |
| `vuJw` | func | 3180 | `(i32 i32) -> (i32 i32)` |
| `b4ln` | func | 2035 | `(i32) -> (i32)` |
| `AvXm` | func | 1160 | `(i32 i32) -> ()` |
| `oZ1u` | func | 2718 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `uk2p` | func | 3153 | `(i32 i32) -> ()` |
| `hbWF` | func | 2599 | `(i32) -> (i32)` |
| `Do6W` | func | 2135 | `(i32 f64 f64 f64) -> (i32)` |
| `pkVo` | func | 1580 | `(i32 i32) -> (i32)` |
| `kt5T` | func | 625 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XPjV` | func | 1306 | `(i32 i32) -> (i32)` |
| `TWjr` | func | 1454 | `(i32 f64 f64) -> (i32)` |
| `MXOv` | func | 1514 | `() -> (i32)` |
| `WAaG` | func | 2632 | `(i32) -> (i32)` |
| `z02q` | func | 2519 | `(i32 i32 i32 i32) -> (i32)` |
| `XZwk` | func | 2646 | `(i32 i32) -> (i32)` |
| `e8Sw` | func | 2569 | `(i32) -> (i32)` |
| `yhaI` | func | 929 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `QVX1` | func | 1562 | `(i32 i32 i32 i32) -> (i32)` |
| `EIxv` | func | 2271 | `(i32 i32) -> (i32)` |
| `JsAP` | func | 1593 | `(i32 i32) -> (i32)` |
| `wNoD` | func | 1667 | `(i32 i32) -> ()` |
| `GI4q` | func | 1843 | `(i32 i32) -> (i32)` |
| `CBKx` | func | 2739 | `(i32 i32) -> ()` |
| `KAkJ` | func | 1782 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Rrwx` | func | 2991 | `(i32) -> (i32)` |
| `KmKn` | func | 1825 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dteK` | func | 1365 | `(i32 i32) -> (i32)` |
| `TWEt` | func | 2633 | `(i32) -> (i32)` |
| `iLx8` | func | 3139 | `(i32 i32) -> (i32)` |
| `L5aD` | func | 1279 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `ACPG` | func | 890 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `cMZ2` | func | 1273 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Muju` | func | 3182 | `(i32 i32) -> (i32 i32)` |
| `MXwe` | func | 776 | `(i32 i32 i32 i32) -> (i32)` |
| `att3` | func | 3352 | `(i32) -> ()` |
| `u9Js` | func | 3197 | `(i32) -> (i32 i32)` |
| `cmr9` | func | 738 | `(f64) -> (f64)` |
| `Cri9` | func | 2386 | `(i32 i32) -> ()` |
| `PzQl` | func | 2054 | `(i32) -> (i32)` |
| `o9jl` | func | 2444 | `(i32 i32 i32 i32) -> ()` |
| `EJ0X` | global | 2 | `` |
| `Cb7q` | func | 3194 | `(i32) -> (i32 i32)` |
| `NsaE` | func | 3184 | `(i32 i32) -> (i32 i32)` |
| `WIIQ` | func | 2969 | `(i32) -> ()` |
| `ZBzn` | func | 3146 | `(i32 i32 i32 i32) -> (i32)` |
| `fwJs` | func | 1898 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xcRN` | func | 2464 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `n95J` | func | 1592 | `(i32 i32) -> (i32)` |
| `KxgK` | func | 2118 | `(i32 f64) -> (i32)` |
| `xMEv` | func | 1962 | `(i32 i32) -> ()` |
| `XEH5` | func | 800 | `(i32 i32 i32) -> (i32)` |
| `NOGY` | func | 2654 | `(i32) -> (i32)` |
| `UlGl` | func | 2233 | `(i32) -> (i32)` |
| `Ray6` | func | 1453 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `GyR3` | func | 3376 | `() -> (i32)` |
| `KVp8` | func | 2460 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)` |
| `NXmO` | func | 930 | `(i32 i32) -> (i32)` |
| `qlC9` | func | 2655 | `(i32) -> (i32)` |
| `z8UL` | func | 1908 | `() -> (i32)` |
| `vIxk` | func | 1558 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gehg` | func | 1352 | `(i32) -> (i32)` |
| `NA3l` | func | 2617 | `(i32) -> (i32)` |
| `cKnc` | func | 3174 | `(i32 i32 i32) -> (i32 i32)` |
| `f2aF` | func | 1274 | `(i32 i32 i32 i32) -> (i32)` |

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
