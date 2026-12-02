# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `e4gpbt.0c8acc4d` · analyzed 2026-12-02T20:23:43+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.7d94d0806d8d8f299127.wasm
> 5,939,310 bytes (5.7 MB) · sha256 `c1e636700dd7a6f2…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,936,049 → 5,939,310 bytes (+3,261)
- code bytes 4,357,048 → 4,360,307
- data bytes 1,526,411 → 1,526,428
- name-section module id `4955882e10e75658.11404` → `9f73ea74ca381780.11405`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `stackKeyunstackableAmmoIron Hang GliderGold Hang GliderDiamo`
- removed embedded strings: `AmmoIron Hang GliderGold Hang GliderDiamond Hang GliderArrow`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,104 / 305 |
| Exports / imports | 169 / 306 |
| Code bytes (function bodies) | 4,360,307 (4.2 MB) |
| Total local variables | 33,611 |
| Instructions (scanable bodies) | 2,044,970 |
| Data segments / bytes | 4,388 / 1,526,428 |
| Element segments / entries | 1 / 773 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `9f73ea74ca381780.11405` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,589 | 186 |
| 2 | import | 3,678 | 306 |
| 3 | function | 3,164 | 3104 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,553 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,366,019 | 3104 |
| 11 | data | 1,561,850 | 4388 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

306 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `HoR6.zNli` | memory | `[128..14648]` |
| 0 | `HoR6.sc4c` | func | `(i32) -> (f64)` |
| 1 | `HoR6.ieaq` | func | `() -> (i32)` |
| 2 | `HoR6.SiUS` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `HoR6.fFHg` | func | `(i32) -> ()` |
| 4 | `HoR6.zMST` | func | `(i32 i32) -> (i32)` |
| 5 | `HoR6.NxT8` | func | `(i32) -> (i32)` |
| 6 | `HoR6.uzX8` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `HoR6.xhLm` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `HoR6.byjD` | func | `(i32) -> (i32)` |
| 9 | `HoR6.P0qW` | func | `(i32 i32) -> ()` |
| 10 | `HoR6.Ku2X` | func | `(i32 i32) -> ()` |
| 11 | `HoR6.JSdq` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `HoR6.o1pC` | func | `(i32 i32) -> (i32)` |
| 13 | `HoR6.Lhkp` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `HoR6.aMXC` | func | `(i32) -> (i32)` |
| 15 | `HoR6.pO1S` | func | `(i32 i32) -> (i32)` |
| 16 | `HoR6.SGTH` | func | `(i32 i32) -> (i32)` |
| 17 | `HoR6.SQQZ` | func | `(i32 i32) -> ()` |
| 18 | `HoR6.D0s1` | func | `(i32) -> (i32)` |
| 19 | `HoR6.DHpo` | func | `(i32) -> (i32)` |
| 20 | `HoR6.mijb` | func | `(i32) -> (i32)` |
| 21 | `HoR6.YH86` | func | `(i32) -> ()` |
| 22 | `HoR6.t5PG` | func | `(i32 i32) -> ()` |
| 23 | `HoR6.zsiI` | func | `(i32 i32) -> ()` |
| 24 | `HoR6.f5xE` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `HoR6.EYLG` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `HoR6.GnQa` | func | `(i32 i32) -> (i32)` |
| 27 | `HoR6.m6yT` | func | `(i32 i32) -> ()` |
| 28 | `HoR6.k2dr` | func | `(i32 i32) -> (i32)` |
| 29 | `HoR6.q39v` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `HoR6.El5A` | func | `(i32) -> (i32)` |
| 31 | `HoR6.nVzQ` | func | `() -> (f64)` |
| 32 | `HoR6.LL2x` | func | `(i32 i32) -> ()` |
| 33 | `HoR6.WI4m` | func | `(i32) -> ()` |
| 34 | `HoR6.XQWH` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `HoR6.b81Z` | func | `(i32) -> (i32)` |
| 36 | `HoR6.SHa6` | func | `(i32) -> (i32)` |
| 37 | `HoR6.CAD9` | func | `(i32) -> (i32)` |
| 38 | `HoR6.xzsj` | func | `(i32 i32) -> (i32)` |
| 39 | `HoR6.Dk5C` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `HoR6.t0sU` | func | `(i32) -> (i32)` |
| 41 | `HoR6.pUyx` | func | `(i32 i32) -> ()` |
| 42 | `HoR6.IvaX` | func | `(i32 i32) -> (i32)` |
| 43 | `HoR6.JIgO` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `HoR6.irB3` | func | `(i32) -> (i32)` |
| 45 | `HoR6.h0fH` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `HoR6.MudX` | func | `(i32) -> (i32)` |
| 47 | `HoR6.xhgf` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `HoR6.MoHo` | func | `(i32) -> (i32)` |
| 49 | `HoR6.FOY5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 50 | `HoR6.fQVm` | func | `(i32 i32 i32) -> ()` |
| 51 | `HoR6.j73j` | func | `(i32 i32 i32) -> ()` |
| 52 | `HoR6.NoeZ` | func | `(i32 i32 i32) -> ()` |
| 53 | `HoR6.MjM5` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `HoR6.Zlau` | func | `(i32 i32 i32 i32) -> ()` |
| 55 | `HoR6.l6O9` | func | `(i32 i32) -> ()` |
| 56 | `HoR6.zdCh` | func | `(i32 i32) -> ()` |
| 57 | `HoR6.TUAk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `HoR6.WCab` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `HoR6.pn9l` | func | `(i32 f32 f32) -> ()` |
| 60 | `HoR6.gT1X` | func | `(i32 f32 f32) -> ()` |
| 61 | `HoR6.cM12` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `HoR6.XMNT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `HoR6.qdht` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `HoR6.VDPj` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `HoR6.p3Ph` | func | `(i32 i32 i32) -> ()` |
| 66 | `HoR6.DirS` | func | `(i32 i32 i32) -> ()` |
| 67 | `HoR6.HT5w` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `HoR6.qbb1` | func | `(i32 i32 i32) -> ()` |
| 69 | `HoR6.j2zl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `HoR6.CmoS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `HoR6.nR9m` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `HoR6.BSSC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `HoR6.jv1V` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 74 | `HoR6.i1C5` | func | `(i32) -> (i32)` |
| 75 | `HoR6.zSAw` | func | `(i32) -> ()` |
| 76 | `HoR6.mhUE` | func | `(i32) -> ()` |
| 77 | `HoR6.Vedq` | func | `(i32) -> ()` |
| 78 | `HoR6.aeZq` | func | `(i32) -> (i32)` |
| 79 | `HoR6.ILM4` | func | `(i32 i32) -> (i32)` |
| 80 | `HoR6.adaa` | func | `(i32 i32 i32) -> (i32)` |
| 81 | `HoR6.XKon` | func | `(i32 i32 i32) -> ()` |
| 82 | `HoR6.Gurk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 83 | `HoR6.JZkR` | func | `() -> (f64)` |
| 84 | `HoR6.HBJb` | func | `() -> (f64)` |
| 85 | `HoR6.uSSH` | func | `(i32 i32) -> ()` |
| 86 | `HoR6.tZU6` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 87 | `HoR6.VfNL` | func | `(i32 i32 i32) -> (i32)` |
| 88 | `HoR6.goTK` | func | `(i32 i32 i32) -> ()` |
| 89 | `HoR6.I2Cp` | func | `(i32 i32 i32) -> ()` |
| 90 | `HoR6.A630` | func | `(i32 i32) -> ()` |
| 91 | `HoR6.sceY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `HoR6.g22W` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `HoR6.Q6HR` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 94 | `HoR6.DtgI` | func | `(i32 i32) -> ()` |
| 95 | `HoR6.yRRc` | func | `(i32 i32) -> ()` |
| 96 | `HoR6.Pdzx` | func | `(i32) -> (i32)` |
| 97 | `HoR6.QwRL` | func | `(i32 i32 i32) -> ()` |
| 98 | `HoR6.Fvnx` | func | `(i32 i32 i32) -> ()` |
| 99 | `HoR6.ti5A` | func | `(i32) -> (i32)` |
| 100 | `HoR6.ig4S` | func | `(i32) -> (i32)` |
| 101 | `HoR6.cafn` | func | `(i32 i32) -> ()` |
| 102 | `HoR6.BX41` | func | `(i32 i32) -> ()` |
| 103 | `HoR6.lbk7` | func | `(i32 i32) -> ()` |
| 104 | `HoR6.TEFF` | func | `(i32 i32) -> ()` |
| 105 | `HoR6.JBTi` | func | `(i32 i32 i32) -> ()` |
| 106 | `HoR6.lT0I` | func | `(i32 i32 i32) -> ()` |
| 107 | `HoR6.WU8Z` | func | `(i32 i32 f32) -> ()` |
| 108 | `HoR6.xEyo` | func | `(i32 i32 f32) -> ()` |
| 109 | `HoR6.qfsn` | func | `(i32 i32 i32) -> ()` |
| 110 | `HoR6.zbY7` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `HoR6.VYO4` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `HoR6.s8XS` | func | `(i32 i32) -> ()` |
| 113 | `HoR6.tLTd` | func | `(i32 i32) -> ()` |
| 114 | `HoR6.bXR6` | func | `(i32 i32) -> ()` |
| 115 | `HoR6.ZwBR` | func | `(i32 i32) -> ()` |
| 116 | `HoR6.j2ec` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `HoR6.jpJH` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `HoR6.xoeA` | func | `(i32 i32 i32) -> ()` |
| 119 | `HoR6.UGvb` | func | `(i32 i32 i32) -> ()` |
| 120 | `HoR6.D17u` | func | `(i32 i32 i32 i32) -> ()` |
| 121 | `HoR6.yCFM` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 122 | `HoR6.b3BU` | func | `(i32 i32) -> ()` |
| 123 | `HoR6.kIAE` | func | `(i32 i32) -> ()` |
| 124 | `HoR6.TusZ` | func | `(i32 i32) -> (i32)` |
| 125 | `HoR6.flcv` | func | `(i32 i32) -> (i32)` |
| 126 | `HoR6.UQVh` | func | `(i32 i32) -> ()` |
| 127 | `HoR6.AyeM` | func | `(i32 i32) -> ()` |
| 128 | `HoR6.a97G` | func | `(i32) -> (i32)` |
| 129 | `HoR6.FnCB` | func | `(i32 i32) -> ()` |
| 130 | `HoR6.nP6y` | func | `(i32 i32) -> ()` |
| 131 | `HoR6.E91V` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `HoR6.wnCX` | func | `(i32 i32 i32) -> ()` |
| 133 | `HoR6.keFN` | func | `(i32 i32 i32) -> ()` |
| 134 | `HoR6.lMuq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `HoR6.VN4W` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `HoR6.T6V7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `HoR6.Ulew` | func | `(i32 i32 i32) -> ()` |
| 138 | `HoR6.BtbE` | func | `(i32 i32 i32) -> ()` |
| 139 | `HoR6.iDGI` | func | `(i32) -> ()` |
| 140 | `HoR6.dyaG` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `HoR6.LHzN` | func | `(i32 i32 i32) -> ()` |
| 142 | `HoR6.ZZng` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `HoR6.DUdO` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `HoR6.Pvdc` | func | `(i32 i32 i32) -> (i32)` |
| 145 | `HoR6.PZJ3` | func | `(i32 i32) -> ()` |
| 146 | `HoR6.JyJM` | func | `(i32) -> (i32)` |
| 147 | `HoR6.JIRG` | func | `(i32 i32) -> ()` |
| 148 | `HoR6.wM9y` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `HoR6.KLef` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `HoR6.lIvI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `HoR6.owS7` | func | `(i32 i32) -> ()` |
| 152 | `HoR6.nTC3` | func | `(i32 i32) -> ()` |
| 153 | `HoR6.OiVL` | func | `(i32 i32) -> ()` |
| 154 | `HoR6.SFEc` | func | `(i32 i32) -> ()` |
| 155 | `HoR6.ZZyd` | func | `(i32) -> (i32)` |
| 156 | `HoR6.YDGy` | func | `(i32) -> (i32)` |
| 157 | `HoR6.atyU` | func | `(i32) -> (i32)` |
| 158 | `HoR6.cIJE` | func | `(i32) -> (i32)` |
| 159 | `HoR6.Fwg1` | func | `(i32) -> (i32)` |
| 160 | `HoR6.Ye1f` | func | `() -> (i32)` |
| 161 | `HoR6.X2dv` | func | `() -> (i32)` |
| 162 | `HoR6.hkp6` | func | `() -> (i32)` |
| 163 | `HoR6.PHIf` | func | `() -> (i32)` |
| 164 | `HoR6.OhIk` | func | `(i32 i32) -> (i32)` |
| 165 | `HoR6.vtuo` | func | `(i32) -> ()` |
| 166 | `HoR6.F8GP` | func | `(i32) -> (i32)` |
| 167 | `HoR6.pUeH` | func | `(i32) -> (i32)` |
| 168 | `HoR6.HFZU` | func | `(i32 i32) -> ()` |
| 169 | `HoR6.iyca` | func | `(i32) -> (i32)` |
| 170 | `HoR6.mAJt` | func | `(i32 i32) -> ()` |
| 171 | `HoR6.yYLe` | func | `(i32) -> (i32)` |
| 172 | `HoR6.Xq3x` | func | `(i32) -> (i32)` |
| 173 | `HoR6.pUke` | func | `(i32) -> ()` |
| 174 | `HoR6.zRvk` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `HoR6.R9JZ` | func | `(i32) -> (i32)` |
| 176 | `HoR6.IzpJ` | func | `(i32) -> (i32)` |
| 177 | `HoR6.Esej` | func | `(i32 i32) -> (i32)` |
| 178 | `HoR6.fshK` | func | `(i32) -> ()` |
| 179 | `HoR6.suGG` | func | `() -> (i32)` |
| 180 | `HoR6.j4ec` | func | `(i32 i32) -> (i32)` |
| 181 | `HoR6.TmFf` | func | `(i32 i32) -> ()` |
| 182 | `HoR6.Kpwt` | func | `(i32 i32) -> ()` |
| 183 | `HoR6.WYng` | func | `(i32) -> (i32)` |
| 184 | `HoR6.Peuc` | func | `(i32 i32) -> (i32)` |
| 185 | `HoR6.D3Nw` | func | `(i32) -> ()` |
| 186 | `HoR6.Qt92` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `HoR6.fPBg` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `HoR6.Y8sJ` | func | `(i32 i32) -> ()` |
| 189 | `HoR6.xPbA` | func | `(i32 i32) -> ()` |
| 190 | `HoR6.OtNT` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `HoR6.kdbN` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `HoR6.Yhwj` | func | `(i32 f32) -> ()` |
| 193 | `HoR6.hlWF` | func | `(i32 f32) -> ()` |
| 194 | `HoR6.tpVZ` | func | `(i32 i32) -> ()` |
| 195 | `HoR6.HdjF` | func | `(i32 i32) -> ()` |
| 196 | `HoR6.JNEk` | func | `(i32) -> (i32)` |
| 197 | `HoR6.r1UC` | func | `(i32) -> (i32)` |
| 198 | `HoR6.CHRP` | func | `(i32) -> (i32)` |
| 199 | `HoR6.D04N` | func | `(i32) -> (i32)` |
| 200 | `HoR6.NqKG` | func | `(i32 i32 i32) -> ()` |
| 201 | `HoR6.tdGR` | func | `(i32 i32 i32) -> ()` |
| 202 | `HoR6.oQQ9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `HoR6.sMl0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `HoR6.VuYZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `HoR6.Ft39` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `HoR6.XftV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `HoR6.NwvU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `HoR6.iMzs` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `HoR6.PivP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `HoR6.axCu` | func | `(i32) -> (i32)` |
| 211 | `HoR6.Ju29` | func | `(i32) -> (i32)` |
| 212 | `HoR6.fxUt` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `HoR6.bBrM` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `HoR6.DFvl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `HoR6.fmV1` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `HoR6.FLmp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `HoR6.i5zf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `HoR6.zP9v` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `HoR6.MeVG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `HoR6.xLzr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `HoR6.QuQ2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `HoR6.aOyG` | func | `(i32 i32 i32) -> ()` |
| 223 | `HoR6.tNyd` | func | `(i32 i32 i32) -> ()` |
| 224 | `HoR6.H62S` | func | `(i32 i32) -> ()` |
| 225 | `HoR6.GWo7` | func | `(i32 i32) -> ()` |
| 226 | `HoR6.ONLm` | func | `(i32 i32) -> ()` |
| 227 | `HoR6.Rvri` | func | `(i32 i32) -> ()` |
| 228 | `HoR6.o9oQ` | func | `(i32 i32) -> ()` |
| 229 | `HoR6.NZbe` | func | `(i32 i32) -> ()` |
| 230 | `HoR6.G58m` | func | `(i32 f32 f32) -> ()` |
| 231 | `HoR6.GxCr` | func | `(i32 f32 f32) -> ()` |
| 232 | `HoR6.hfrZ` | func | `(i32 i32) -> ()` |
| 233 | `HoR6.yt4X` | func | `(i32 i32) -> ()` |
| 234 | `HoR6.SZy0` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `HoR6.Qr0J` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `HoR6.Z4iH` | func | `(i32 i32 i32) -> ()` |
| 237 | `HoR6.OnlP` | func | `(i32) -> (i32)` |
| 238 | `HoR6.QCPB` | func | `(i32) -> (i32)` |
| 239 | `HoR6.qp6y` | func | `(i32 i32) -> ()` |
| 240 | `HoR6.rgJk` | func | `(i32 i32) -> ()` |
| 241 | `HoR6.YoYS` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `HoR6.lcaW` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `HoR6.xKG5` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `HoR6.wGCI` | func | `(i32 i32 i32) -> ()` |
| 245 | `HoR6.FhHa` | func | `(i32 i32 i32) -> ()` |
| 246 | `HoR6.AZ8M` | func | `(i32 i32 i32) -> ()` |
| 247 | `HoR6.aymj` | func | `(i32 i32 i32) -> ()` |
| 248 | `HoR6.zmPv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `HoR6.TY1s` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `HoR6.CzGw` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `HoR6.Ug2v` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `HoR6.xloF` | func | `(i32) -> (i32)` |
| 253 | `HoR6.NRxj` | func | `(i32) -> (i32)` |
| 254 | `HoR6.wkya` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `HoR6.yEkY` | func | `(i32 i32) -> ()` |
| 256 | `HoR6.fCrk` | func | `(i32 i32) -> ()` |
| 257 | `HoR6.hDCC` | func | `(i32 i32) -> (i32)` |
| 258 | `HoR6.yMHr` | func | `(i32 i32) -> (i32)` |
| 259 | `HoR6.kMIa` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `HoR6.X2ux` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `HoR6.ccXG` | func | `(i32 i32) -> ()` |
| 262 | `HoR6.wqld` | func | `(i32 i32) -> ()` |
| 263 | `HoR6.ASoF` | func | `(i32) -> (i32)` |
| 264 | `HoR6.Fmmx` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `HoR6.WSgw` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `HoR6.ksP6` | func | `(i32) -> ()` |
| 267 | `HoR6.Lm48` | func | `(i32 i32) -> ()` |
| 268 | `HoR6.FbkT` | func | `(i32 i32) -> ()` |
| 269 | `HoR6.YnM4` | func | `(i32 i32) -> ()` |
| 270 | `HoR6.Ej7a` | func | `(i32 i32) -> ()` |
| 271 | `HoR6.ptyd` | func | `(i32 i32) -> ()` |
| 272 | `HoR6.YdfA` | func | `(i32 i32) -> ()` |
| 273 | `HoR6.WjlF` | func | `(i32 i32) -> ()` |
| 274 | `HoR6.GVrn` | func | `(i32 i32) -> ()` |
| 275 | `HoR6.ZhqV` | func | `(i32) -> (i32)` |
| 276 | `HoR6.GOOI` | func | `(i32) -> (i32)` |
| 277 | `HoR6.k850` | func | `(i32) -> (i32)` |
| 278 | `HoR6.Qc38` | func | `(i32) -> (i32)` |
| 279 | `HoR6.H75L` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `HoR6.H4cy` | func | `(i32) -> ()` |
| 281 | `HoR6.mnN5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `HoR6.Ip75` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `HoR6.jfTb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `HoR6.JknF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `HoR6.t2Fp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `HoR6.vbDH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `HoR6.Fk4A` | func | `(i32) -> (i32)` |
| 288 | `HoR6.TOUQ` | func | `(i32) -> (i32)` |
| 289 | `HoR6.UHUk` | func | `(i32 i32) -> ()` |
| 290 | `HoR6.gXTF` | func | `(i32) -> ()` |
| 291 | `HoR6.bisb` | func | `(i32 i32) -> ()` |
| 292 | `HoR6.kcah` | func | `(i32) -> (i32)` |
| 293 | `HoR6.oNmD` | func | `(i32 i32 i32 i32) -> ()` |
| 294 | `HoR6.hoOn` | func | `(i32 i32) -> (i32)` |
| 295 | `HoR6.Yi61` | func | `(i32 i32) -> (i32)` |
| 296 | `HoR6.aipx` | func | `(i32 i32) -> (i32)` |
| 297 | `HoR6.h1B4` | func | `(f64) -> (i32)` |
| 298 | `HoR6.sgTU` | func | `(i32 i32) -> (i32)` |
| 299 | `HoR6.wRqA` | func | `(i32 i32) -> (i32)` |
| 300 | `HoR6.lOtN` | func | `(i32 i32) -> (i32)` |
| 301 | `HoR6.RWQr` | func | `(i32 i32) -> (i32)` |
| 302 | `HoR6.flJH` | func | `(i32 i32) -> (i32)` |
| 303 | `HoR6.VTTG` | func | `(i32 i32) -> (i32)` |
| 304 | `HoR6.g8z2` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Tfej` | func | 2968 | `(i32) -> (i32)` |
| `Fzqr` | func | 1934 | `() -> (i32)` |
| `XzzP` | func | 1613 | `(i32 i32) -> (i32)` |
| `tqnA` | func | 3204 | `(i32 i32) -> (i32 i32)` |
| `PiBH` | func | 3160 | `(i32 i32) -> (i32)` |
| `LGZV` | func | 748 | `(f64) -> (f64)` |
| `xZDN` | func | 1978 | `(i32 i32 f64 f64 f64) -> ()` |
| `lVAz` | func | 1601 | `(i32 i32) -> (i32)` |
| `tvDr` | func | 2765 | `() -> (i32)` |
| `vkbu` | func | 3323 | `() -> ()` |
| `jScI` | func | 2845 | `(i32 i32) -> ()` |
| `I1FM` | func | 1677 | `(i32 i32) -> (i32)` |
| `bSvX` | func | 1366 | `(i32) -> (i32)` |
| `dgw0` | func | 3141 | `() -> ()` |
| `TWq1` | func | 2624 | `(i32 i32) -> ()` |
| `Pbyr` | func | 3397 | `() -> (i32)` |
| `ASiM` | func | 2727 | `(i32) -> ()` |
| `HgzR` | func | 2639 | `(i32) -> (i32)` |
| `O5fT` | func | 1413 | `(i32 i32) -> (i32)` |
| `YVf6` | func | 1560 | `(i32 i32 i32 i32) -> ()` |
| `v01f` | func | 1480 | `(i32 f64 f64) -> (i32)` |
| `aoNV` | func | 1346 | `(i32 i32 i32) -> (i32)` |
| `E3Ni` | func | 2677 | `(i32) -> (i32)` |
| `eoKv` | func | 1427 | `(i32 i32 i32) -> (i32)` |
| `EYw0` | func | 2494 | `(i32 i32) -> (i32)` |
| `Nk5T` | func | 1588 | `(i32 i32) -> (i32)` |
| `wls4` | func | 3202 | `(i32 i32) -> (i32 i32)` |
| `QWgm` | func | 2493 | `(i32 i32) -> (i32)` |
| `QfpN` | func | 3329 | `(i32) -> ()` |
| `HHQD` | func | 1628 | `(i32 i32 i32) -> (i32)` |
| `z2Xt` | func | 1764 | `(i32) -> ()` |
| `ZSql` | func | 3214 | `(i32) -> (i32 i32)` |
| `BKSA` | func | 3368 | `() -> (f64)` |
| `XNxX` | func | 3166 | `(i32 i32 i32 i32) -> (i32)` |
| `JKtn` | func | 2543 | `(i32 i32 i32 i32) -> (i32)` |
| `QtpI` | func | 2204 | `(i32 i32) -> (i32)` |
| `XqRp` | func | 3316 | `(i32 i32 i32) -> ()` |
| `yyGV` | func | 2744 | `(i32) -> ()` |
| `BOTE` | func | 2324 | `(i32 i32) -> (i32)` |
| `mhlp` | func | 1854 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lUoO` | func | 945 | `(i32 i32) -> (i32)` |
| `gq7D` | func | 967 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `x9bd` | func | 2012 | `(i32) -> ()` |
| `BH8c` | func | 2625 | `(i32) -> (i32)` |
| `QBcZ` | func | 2496 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `SDmy` | func | 3230 | `() -> (i32 i32)` |
| `aVJr` | func | 2160 | `(i32 f64 f64 f64) -> (i32)` |
| `P8QB` | func | 2349 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WrXc` | func | 724 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ydts` | func | 2280 | `(i32 f64) -> (i32)` |
| `GW6E` | func | 2484 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)` |
| `e12Y` | func | 3229 | `() -> (i32 i32)` |
| `VBlq` | func | 1579 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XGkI` | func | 457 | `(i32 f64 i32) -> (i32)` |
| `vejW` | func | 1803 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `day8` | func | 1867 | `(i32 i32) -> (i32)` |
| `QDU9` | func | 1939 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `yCqo` | func | 1388 | `(i32 i32) -> (i32)` |
| `xP13` | func | 2532 | `(i32 i32) -> (i32)` |
| `wTYZ` | func | 2440 | `(i32 i32) -> ()` |
| `dJef` | func | 3217 | `(i32) -> (i32 i32)` |
| `WsQZ` | func | 944 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `qYVf` | func | 3261 | `(i32 i32) -> ()` |
| `sPdh` | func | 1956 | `(i32 i32 i32 i32) -> (i32)` |
| `b99b` | func | 3372 | `(i32) -> (i32)` |
| `GRdG` | func | 670 | `(i32 i32) -> (i32)` |
| `Qkad` | func | 1616 | `(i32 f64) -> (f64)` |
| `mETp` | func | 2058 | `(i32) -> (i32)` |
| `IJNx` | func | 1997 | `(i32 i32) -> (i32)` |
| `AyyH` | func | 2678 | `(i32) -> (i32)` |
| `JGpS` | func | 1479 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Wq1c` | func | 3228 | `() -> (i32 i32)` |
| `dQRk` | func | 3203 | `(i32 i32) -> (i32 i32)` |
| `P0q1` | func | 656 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Mp1H` | func | 2659 | `(i32 i32) -> ()` |
| `cXQH` | func | 3173 | `(i32 i32) -> ()` |
| `vsXL` | func | 1402 | `(i32) -> ()` |
| `cX0Y` | func | 2645 | `(i32) -> (i32)` |
| `dqKb` | func | 3215 | `(i32) -> (i32 i32)` |
| `l5B0` | func | 713 | `(i32 i32) -> (i32)` |
| `Xe1C` | func | 1180 | `(i32 i32) -> (i32)` |
| `hwcM` | func | 1326 | `(i32 i32) -> (i32)` |
| `M2zl` | func | 2077 | `(i32) -> (i32)` |
| `fYIw` | func | 758 | `(i32 i32) -> (i32)` |
| `s70F` | func | 2728 | `() -> (i32)` |
| `i7Bl` | func | 2713 | `(i32 i32) -> ()` |
| `ml2E` | func | 3201 | `(i32 i32) -> (i32 i32)` |
| `TS4J` | func | 2004 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `KItC` | func | 2980 | `(i32) -> (i32)` |
| `IipW` | func | 2658 | `(i32) -> (i32)` |
| `LKw6` | func | 3373 | `(i32) -> ()` |
| `BGsU` | func | 812 | `(i32 i32 i32) -> (i32)` |
| `xN0s` | func | 1694 | `(i32 f64 f64 f64) -> (i32)` |
| `o5D6` | func | 2654 | `(i32 i32) -> ()` |
| `aHQu` | func | 1924 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `CmQM` | func | 1506 | `(i32 i32) -> (i32)` |
| `EfPh` | func | 3199 | `(i32 i32) -> (i32 i32)` |
| `kHbL` | func | 1534 | `() -> (i32)` |
| `pl8u` | func | 2655 | `(i32) -> ()` |
| `VjiR` | func | 3216 | `(i32) -> (i32 i32)` |
| `KV9X` | func | 2644 | `(i32) -> (i32)` |
| `iCyH` | func | 905 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `fyE7` | func | 1347 | `(i32 i32 i32) -> ()` |
| `UM7b` | func | 2143 | `(i32 f64) -> (i32)` |
| `SV7L` | func | 1529 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `l8o1` | global | 1 | `` |
| `JGU7` | func | 1690 | `(i32 i32) -> ()` |
| `LMTQ` | func | 607 | `(i32 i32 i32) -> (i32)` |
| `Mja4` | func | 1731 | `(i32 i32 i32 i32) -> (i32)` |
| `fOuY` | func | 3013 | `(i32) -> (i32)` |
| `cC54` | func | 1297 | `(i32 i32 i32 i32) -> (i32)` |
| `rt9O` | func | 1485 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `u2yZ` | func | 3198 | `(i32 i32) -> (i32 i32)` |
| `Wf5P` | func | 3212 | `(i32) -> (i32 i32)` |
| `uPSq` | func | 788 | `(i32 i32 i32 i32) -> (i32)` |
| `Epyq` | func | 3213 | `(i32) -> (i32 i32)` |
| `UaM2` | func | 2573 | `(i32) -> (i32)` |
| `gwK9` | func | 2647 | `(i32) -> (i32)` |
| `rhV6` | func | 2638 | `(i32) -> (f64)` |
| `Ddc5` | func | 1296 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `UYDL` | func | 3260 | `(i32 i32 i32) -> ()` |
| `Jr7f` | func | 3322 | `(i32) -> ()` |
| `oKVg` | func | 2643 | `(i32) -> (i32)` |
| `wJO3` | func | 3398 | `() -> (i32)` |
| `agGW` | func | 1986 | `(i32 i32) -> ()` |
| `qkqe` | func | 2116 | `(i32 i32) -> ()` |
| `tEf1` | func | 1649 | `(i32 i32 i32 i32) -> (i32)` |
| `ZlUT` | func | 1373 | `(i32) -> (i32)` |
| `HIkY` | func | 2593 | `(i32) -> (i32)` |
| `Hfh7` | func | 2292 | `(i32 i32) -> (i32)` |
| `zGr0` | func | 1181 | `(i32 i32) -> ()` |
| `YGbF` | func | 2679 | `(i32) -> (i32)` |
| `zTGQ` | func | 2640 | `(i32) -> (i32)` |
| `fWkp` | global | 2 | `` |
| `RS78` | func | 2177 | `(i32 i32) -> ()` |
| `ntz2` | func | 3193 | `(i32 i32 i32) -> (i32 i32)` |
| `UW39` | func | 2956 | `(i32) -> (i32)` |
| `FlED` | func | 2669 | `(i32 i32) -> (i32)` |
| `romi` | func | 795 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `HWrz` | func | 2670 | `(i32 i32) -> (i32)` |
| `svMs` | func | 1538 | `(i32) -> (i32)` |
| `kiP5` | func | 2764 | `(i32 i32) -> ()` |
| `XAsO` | func | 2948 | `(i32) -> (i32)` |
| `DHD8` | func | 2256 | `(i32) -> (i32)` |
| `KAg0` | func | 1582 | `(i32 i32 i32 i32) -> (i32)` |
| `e9OG` | func | 3252 | `(i32 i32 i32 i32) -> ()` |
| `tkv5` | func | 2409 | `(i32 f64) -> (i32)` |
| `vUCr` | func | 750 | `(i32) -> (i32)` |
| `SjLi` | func | 2408 | `(i32 i32) -> ()` |
| `Y9qU` | func | 2991 | `(i32) -> ()` |
| `rzrj` | func | 2646 | `(i32) -> (i32)` |
| `rkM3` | func | 3200 | `(i32 i32) -> (i32 i32)` |
| `LnYF` | func | 1248 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `S4og` | func | 2668 | `(i32) -> (i32)` |
| `fVaV` | func | 2642 | `(i32) -> (i32)` |
| `GID1` | func | 2495 | `(i32 i32) -> (i32)` |
| `MV8w` | func | 2078 | `(i32 i32 i32 i32) -> ()` |
| `qc85` | func | 1848 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `D1vu` | func | 1614 | `(i32 i32) -> (i32)` |
| `m54S` | func | 2657 | `(i32) -> (i32)` |
| `V9Kz` | func | 3192 | `(i32 i32 i32) -> (i32 i32)` |
| `iYJP` | func | 1302 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `jnZy` | func | 3289 | `() -> (i32)` |
| `y78P` | func | 2468 | `(i32 i32 i32 i32) -> ()` |
| `sRAR` | func | 2660 | `(i32) -> (i32)` |
| `R6bx` | func | 2641 | `(i32) -> (i32)` |
| `c9ia` | func | 2834 | `(i32 i32) -> ()` |
| `RvdR` | func | 980 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 774 · max 774
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2745608, `i32` = i32.const 2746276

## Functions

- 3,104 bodies · 4,360,307 code bytes · avg 1.4 KB
- instruction scan: 3,104 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 114 |
| <= 128 bytes | 263 |
| <= 256 bytes | 404 |
| <= 512 bytes | 729 |
| <= 1024 bytes | 615 |
| <= 2048 bytes | 450 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 105 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,108 | 89,519 | local.get×26371, i32.const×9958, i32.load×5653, local.set×4918, local.tee×4607 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 111,338 | 54,016 | local.get×15144, i32.const×6356, i32.add×3142, local.set×2995, i32.load×2984 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,083 | 25,535 | local.get×7517, i32.const×3314, local.set×1403, i32.add×1309, i32.load×1259 |
| 3 | `(i32 i32) -> ()` | 105 | 36,507 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,744 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32) -> ()` | 15 | 19,092 | 9,086 | local.get×2270, i32.load×1181, local.tee×955, i32.const×877, end×650 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32) -> ()` | 66 | 19,456 | 8,831 | local.get×2502, i32.const×1166, i32.load×538, i32.add×416, local.tee×408 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 25 | `(i32 i32) -> ()` | 82 | 29,324 | 13,223 | local.get×4676, i32.const×1471, i32.store×707, i32.add×699, local.tee×656 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32) -> (i32)` | 153 | 24,837 | 11,403 | local.get×3356, i32.const×1181, local.set×628, i32.load×600, br_if×556 |
| 32 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,804 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 216 | `(i32 i32) -> ()` | 10 | 32,339 | 15,604 | local.get×5518, i32.load×1510, i32.const×1187, end×983, i32.add×886 |
| 240 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 774 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1692 | `(i32 i32) -> (i32)` | 179 | 53,846 | 19,497 | local.get×6492, i32.const×2549, i64.store×1892, i64.load×1058, i64.const×1049 |
| 2124 | `(i32 i32) -> ()` | 111 | 40,004 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2771 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 3053 | `(i32 i32 i32 i32) -> ()` | 137 | 31,668 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3072 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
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
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 583,566 |
| `i32.const` | 243,711 |
| `local.tee` | 107,752 |
| `local.set` | 102,488 |
| `i32.load` | 101,227 |
| `i32.add` | 93,815 |
| `end` | 85,696 |
| `br_if` | 69,484 |
| `i32.store` | 50,012 |
| `block` | 40,004 |
| `i64.const` | 35,103 |
| `i64.store` | 35,095 |
| `if` | 33,023 |
| `call` | 31,981 |
| `i32.sub` | 26,468 |
| `i64.load` | 26,273 |
| `br` | 25,022 |
| `i32.eqz` | 21,279 |
| `select` | 18,368 |
| `i32.and` | 17,959 |
| `i32.shl` | 17,689 |
| `i32.ne` | 17,090 |
| `i32.load8_u` | 16,674 |
| `i32.eq` | 15,045 |
| `i32.store8` | 13,616 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,104/3,104 (degraded: 0)
