# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `b4ruis.e87503e6` · analyzed 2026-12-11T03:19:48+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.a317a0c61f173ae62591.wasm
> 5,923,681 bytes (5.6 MB) · sha256 `3de38877f89aaa9c…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `4143876413a522dc.13051` → `a3784fd8d2bcf76a.13051` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/175 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,301 / 397 |
| Exports / imports | 175 / 398 |
| Code bytes (function bodies) | 4,583,982 (4.4 MB) |
| Total local variables | 35,125 |
| Instructions (scanable bodies) | 2,144,742 |
| Data segments / bytes | 3,978 / 1,288,371 |
| Element segments / entries | 1 / 893 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `a3784fd8d2bcf76a.13051` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,643 | 189 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,364 | 3301 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,401 | 175 |
| 9 | element | 1,793 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,590,032 | 3301 |
| 11 | data | 1,320,562 | 3978 |
| 0 | custom:name | 30 | — |

## Types

189 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `AQtz.BhnC` | memory | `[128..14648]` |
| 0 | `AQtz.BIZL` | func | `(i32) -> (i32)` |
| 1 | `AQtz.Sc0z` | func | `(i32) -> (f64)` |
| 2 | `AQtz.WDth` | func | `(i32) -> (i32)` |
| 3 | `AQtz.Qswp` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `AQtz.eOOQ` | func | `(i32) -> (i32)` |
| 5 | `AQtz.tcRC` | func | `(i32) -> ()` |
| 6 | `AQtz.OdSr` | func | `(i32 i32) -> ()` |
| 7 | `AQtz.RxT9` | func | `(i32 i32) -> ()` |
| 8 | `AQtz.fGYD` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `AQtz.iYCq` | func | `(i32 i32) -> (i32)` |
| 10 | `AQtz.MgMW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `AQtz.vIP3` | func | `(i32 i32) -> (i32)` |
| 12 | `AQtz.brqv` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `AQtz.ARAI` | func | `(i32) -> (i32)` |
| 14 | `AQtz.aMnH` | func | `(i32 i32) -> (i32)` |
| 15 | `AQtz.UaYU` | func | `(i32 i32) -> (i32)` |
| 16 | `AQtz.O5s6` | func | `(i32 i32) -> ()` |
| 17 | `AQtz.cn5b` | func | `(i32) -> (i32)` |
| 18 | `AQtz.LgUM` | func | `(i32) -> (i32)` |
| 19 | `AQtz.tdoS` | func | `(i32) -> (i32)` |
| 20 | `AQtz.Jqmk` | func | `(i32 i32) -> (i32)` |
| 21 | `AQtz.Z9tX` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `AQtz.f3En` | func | `(i32 i32 i32) -> ()` |
| 23 | `AQtz.ovcR` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `AQtz.GOe0` | func | `(i32) -> (i32)` |
| 25 | `AQtz.Vb1w` | func | `(i32) -> (i32)` |
| 26 | `AQtz.C0Fv` | func | `(i32) -> (i32)` |
| 27 | `AQtz.l0G3` | func | `(i32) -> (i32)` |
| 28 | `AQtz.BqVg` | func | `(i32) -> (i32)` |
| 29 | `AQtz.Ro7D` | func | `(i32) -> (i32)` |
| 30 | `AQtz.O2CT` | func | `() -> (i32)` |
| 31 | `AQtz.Nry4` | func | `(i32 i32 i32) -> ()` |
| 32 | `AQtz.Kbs7` | func | `(i32 i32) -> (i32)` |
| 33 | `AQtz.bQAF` | func | `(i32) -> (i32)` |
| 34 | `AQtz.GDEO` | func | `(i32) -> (i32)` |
| 35 | `AQtz.QUoR` | func | `(i32) -> ()` |
| 36 | `AQtz.xFRF` | func | `(i32) -> (i32)` |
| 37 | `AQtz.CQZs` | func | `(i32) -> (i32)` |
| 38 | `AQtz.Zzvn` | func | `(i32) -> ()` |
| 39 | `AQtz.AjVd` | func | `(i32 i32) -> (i32)` |
| 40 | `AQtz.o03c` | func | `(i32 i32) -> ()` |
| 41 | `AQtz.qai4` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `AQtz.LD9K` | func | `(i32) -> ()` |
| 43 | `AQtz.UZ9Q` | func | `(i32) -> ()` |
| 44 | `AQtz.EXKB` | func | `() -> (i32)` |
| 45 | `AQtz.Fpre` | func | `(i32 i32) -> (i32)` |
| 46 | `AQtz.cGkO` | func | `(i32 i32) -> (i32)` |
| 47 | `AQtz.Oo6h` | func | `(i32) -> (i32)` |
| 48 | `AQtz.yz1h` | func | `(i32) -> (i32)` |
| 49 | `AQtz.ZBNL` | func | `(i32) -> (i32)` |
| 50 | `AQtz.x0Og` | func | `(i32 i32) -> ()` |
| 51 | `AQtz.gk9m` | func | `(i32) -> (i32)` |
| 52 | `AQtz.aYbp` | func | `(i32) -> ()` |
| 53 | `AQtz.KcBh` | func | `(i32 i32) -> (i32)` |
| 54 | `AQtz.qbUz` | func | `(i32) -> (i32)` |
| 55 | `AQtz.Sr5S` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `AQtz.OeAL` | func | `(i32) -> (i32)` |
| 57 | `AQtz.VImX` | func | `(i32 i32) -> ()` |
| 58 | `AQtz.blqx` | func | `(i32 i32) -> (i32)` |
| 59 | `AQtz.Ojf4` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `AQtz.agPd` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `AQtz.sBhg` | func | `(i32) -> ()` |
| 62 | `AQtz.bjiu` | func | `(i32 i32 i32) -> ()` |
| 63 | `AQtz.hoiT` | func | `(i32 i32) -> ()` |
| 64 | `AQtz.pG0T` | func | `(i32) -> (i32)` |
| 65 | `AQtz.GJWL` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `AQtz.Bm1R` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `AQtz.ZZB2` | func | `(i32) -> ()` |
| 68 | `AQtz.e96L` | func | `(i32 i32 i32) -> ()` |
| 69 | `AQtz.OUkp` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `AQtz.C7Jq` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `AQtz.TcaD` | func | `(i32 i32 f64) -> ()` |
| 72 | `AQtz.IB8h` | func | `(i32) -> (i32)` |
| 73 | `AQtz.vL6e` | func | `(i32 i32) -> ()` |
| 74 | `AQtz.R73R` | func | `(i32 i32 i32) -> ()` |
| 75 | `AQtz.cwWu` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `AQtz.F1CF` | func | `(i32 i32) -> ()` |
| 77 | `AQtz.bMsM` | func | `(i32 i32 i32) -> ()` |
| 78 | `AQtz.oCVO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `AQtz.vLxk` | func | `(i32) -> ()` |
| 80 | `AQtz.jvlg` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `AQtz.IRc3` | func | `(i32 i32 i32) -> ()` |
| 82 | `AQtz.L5vN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `AQtz.xKp8` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `AQtz.TUHs` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `AQtz.x8Pj` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `AQtz.iPKR` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `AQtz.qHUV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `AQtz.qLVh` | func | `(i32 i32 i32) -> ()` |
| 89 | `AQtz.f7MI` | func | `(i32) -> ()` |
| 90 | `AQtz.oRki` | func | `(i32) -> (i32)` |
| 91 | `AQtz.Y4og` | func | `(i32 i32) -> (i32)` |
| 92 | `AQtz.ilEI` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `AQtz.pCB4` | func | `(i32 i32 i32) -> ()` |
| 94 | `AQtz.W9aw` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `AQtz.IzoA` | func | `() -> (f64)` |
| 96 | `AQtz.IY5J` | func | `() -> (f64)` |
| 97 | `AQtz.KmwF` | func | `(i32 i32) -> ()` |
| 98 | `AQtz.M3U7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `AQtz.msxo` | func | `(i32) -> (i32)` |
| 100 | `AQtz.vhjl` | func | `(i32) -> (i32)` |
| 101 | `AQtz.wSac` | func | `(i32) -> (i32)` |
| 102 | `AQtz.AkXp` | func | `() -> (i32)` |
| 103 | `AQtz.x6ZG` | func | `() -> (i32)` |
| 104 | `AQtz.u3LF` | func | `() -> (i32)` |
| 105 | `AQtz.BpTo` | func | `() -> (i32)` |
| 106 | `AQtz.zmD1` | func | `(i32 i32) -> (i32)` |
| 107 | `AQtz.KZIB` | func | `(i32) -> ()` |
| 108 | `AQtz.TF6d` | func | `(i32 i32) -> (i32)` |
| 109 | `AQtz.hz1K` | func | `(i32) -> (i32)` |
| 110 | `AQtz.KXVi` | func | `() -> (f64)` |
| 111 | `AQtz.cNTE` | func | `(i32 i32) -> (i32)` |
| 112 | `AQtz.US74` | func | `(i32) -> (i32)` |
| 113 | `AQtz.bsOB` | func | `(i32 i32) -> ()` |
| 114 | `AQtz.kZcw` | func | `(i32 i32) -> ()` |
| 115 | `AQtz.epcX` | func | `(i32 i32) -> ()` |
| 116 | `AQtz.Cq6b` | func | `(i32 f32) -> ()` |
| 117 | `AQtz.Rluk` | func | `(i32 f32) -> ()` |
| 118 | `AQtz.O2F5` | func | `(i32 i32) -> ()` |
| 119 | `AQtz.RhNI` | func | `(i32 i32) -> ()` |
| 120 | `AQtz.zSpa` | func | `(i32 i32) -> ()` |
| 121 | `AQtz.eel1` | func | `(i32 i32) -> ()` |
| 122 | `AQtz.D4uc` | func | `(i32 i32 i32) -> ()` |
| 123 | `AQtz.vQC1` | func | `(i32 i32) -> (i32)` |
| 124 | `AQtz.ERuC` | func | `(i32 i32) -> (i32)` |
| 125 | `AQtz.BsB8` | func | `(i32 i32) -> ()` |
| 126 | `AQtz.yWmS` | func | `(i32 i32) -> ()` |
| 127 | `AQtz.PEA7` | func | `(i32 i32) -> ()` |
| 128 | `AQtz.FQR4` | func | `(i32 i32) -> ()` |
| 129 | `AQtz.Y9ZZ` | func | `(i32 f64) -> ()` |
| 130 | `AQtz.x35e` | func | `(i32 f64) -> ()` |
| 131 | `AQtz.YGd8` | func | `(i32 i32) -> ()` |
| 132 | `AQtz.sajF` | func | `(i32 i32 i32) -> ()` |
| 133 | `AQtz.oVgU` | func | `(i32 i32) -> ()` |
| 134 | `AQtz.Kfsh` | func | `(i32 i32) -> (i32)` |
| 135 | `AQtz.ZGbV` | func | `(i32 i32 i32) -> ()` |
| 136 | `AQtz.Wlho` | func | `(i32 i32 i32) -> ()` |
| 137 | `AQtz.XkKv` | func | `(i32 i32) -> (i32)` |
| 138 | `AQtz.bhjK` | func | `(i32 i32) -> (i32)` |
| 139 | `AQtz.Bn6M` | func | `(i32 i32 i32) -> ()` |
| 140 | `AQtz.bXhv` | func | `(i32 i32 i32) -> ()` |
| 141 | `AQtz.KOAq` | func | `(i32 i32) -> (i32)` |
| 142 | `AQtz.SDps` | func | `(i32) -> (i32)` |
| 143 | `AQtz.RBKD` | func | `(i32) -> (i32)` |
| 144 | `AQtz.QvRM` | func | `(i32 i32) -> ()` |
| 145 | `AQtz.KsEr` | func | `(i32 i32) -> ()` |
| 146 | `AQtz.Dr7s` | func | `(i32 i32) -> ()` |
| 147 | `AQtz.FiRk` | func | `(i32 i32) -> ()` |
| 148 | `AQtz.ahsc` | func | `(i32 i32) -> ()` |
| 149 | `AQtz.gXxc` | func | `(i32 i32) -> ()` |
| 150 | `AQtz.foEW` | func | `(i32 i32) -> ()` |
| 151 | `AQtz.sXjx` | func | `(i32 f64) -> ()` |
| 152 | `AQtz.VFQS` | func | `(i32 i32) -> ()` |
| 153 | `AQtz.vSJU` | func | `(i32 i32) -> ()` |
| 154 | `AQtz.vHM9` | func | `(i32 i32) -> ()` |
| 155 | `AQtz.eulM` | func | `(i32 i32) -> ()` |
| 156 | `AQtz.ufLU` | func | `(i32 i32) -> ()` |
| 157 | `AQtz.aq82` | func | `(i32 i32) -> ()` |
| 158 | `AQtz.Mll7` | func | `(i32 i32) -> ()` |
| 159 | `AQtz.vtvy` | func | `(i32 i32) -> ()` |
| 160 | `AQtz.VIYE` | func | `(i32 i32) -> ()` |
| 161 | `AQtz.k2it` | func | `(i32 i32 i32) -> ()` |
| 162 | `AQtz.r481` | func | `(i32 i32 i32) -> ()` |
| 163 | `AQtz.NGIS` | func | `(i32 i32) -> (i32)` |
| 164 | `AQtz.qtYW` | func | `(i32 i32) -> ()` |
| 165 | `AQtz.pw9u` | func | `(i32 i32) -> ()` |
| 166 | `AQtz.K6G5` | func | `(i32 f64) -> ()` |
| 167 | `AQtz.XJuI` | func | `(i32 i32) -> ()` |
| 168 | `AQtz.BshP` | func | `(i32 i32) -> ()` |
| 169 | `AQtz.tkxg` | func | `(i32 i32) -> ()` |
| 170 | `AQtz.T7Hk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `AQtz.mcUp` | func | `(i32 i32) -> ()` |
| 172 | `AQtz.oq50` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `AQtz.pgQy` | func | `(i32 f64) -> ()` |
| 174 | `AQtz.qFhB` | func | `(i32 f64) -> ()` |
| 175 | `AQtz.nsA4` | func | `(i32 f64) -> ()` |
| 176 | `AQtz.AVKd` | func | `(i32 f64) -> ()` |
| 177 | `AQtz.dZ6D` | func | `(i32 i32) -> ()` |
| 178 | `AQtz.EOeo` | func | `(i32 i32) -> ()` |
| 179 | `AQtz.wsIw` | func | `(i32 i32) -> ()` |
| 180 | `AQtz.FgvU` | func | `(i32 i32) -> ()` |
| 181 | `AQtz.OoQd` | func | `(i32 i32) -> ()` |
| 182 | `AQtz.dZA4` | func | `(i32 i32 i32) -> ()` |
| 183 | `AQtz.mzIx` | func | `(i32 i32) -> ()` |
| 184 | `AQtz.bPO0` | func | `(i32 f32) -> ()` |
| 185 | `AQtz.zgpL` | func | `(i32 i32) -> ()` |
| 186 | `AQtz.mpEW` | func | `(i32 i32) -> ()` |
| 187 | `AQtz.oLkJ` | func | `(i32 i32) -> ()` |
| 188 | `AQtz.fqGy` | func | `(i32 i32) -> ()` |
| 189 | `AQtz.i3pV` | func | `(i32 i32) -> ()` |
| 190 | `AQtz.PbFW` | func | `(i32 i32) -> ()` |
| 191 | `AQtz.hoAa` | func | `(i32 i32) -> ()` |
| 192 | `AQtz.ELZ5` | func | `(i32 i32) -> ()` |
| 193 | `AQtz.VgPy` | func | `(i32 i32) -> ()` |
| 194 | `AQtz.LTfE` | func | `(i32 i32) -> ()` |
| 195 | `AQtz.qTIC` | func | `(i32 i32) -> ()` |
| 196 | `AQtz.hacm` | func | `(i32 i32) -> ()` |
| 197 | `AQtz.i3sA` | func | `(i32 i32) -> (i32)` |
| 198 | `AQtz.qIU7` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `AQtz.rE4L` | func | `(i32 i32) -> ()` |
| 200 | `AQtz.f2Kx` | func | `(i32 i32 i32) -> ()` |
| 201 | `AQtz.P3iy` | func | `(i32 i32) -> (i32)` |
| 202 | `AQtz.LRAS` | func | `(i32) -> (i32)` |
| 203 | `AQtz.ghcu` | func | `(i32 i32) -> ()` |
| 204 | `AQtz.DJM6` | func | `(i32 i32) -> ()` |
| 205 | `AQtz.awQO` | func | `(i32 i32) -> ()` |
| 206 | `AQtz.gJeo` | func | `(i32 i32) -> ()` |
| 207 | `AQtz.tpMz` | func | `(i32 i32) -> ()` |
| 208 | `AQtz.bzM1` | func | `(i32 i32) -> ()` |
| 209 | `AQtz.qrG2` | func | `(i32 i32) -> ()` |
| 210 | `AQtz.CSWd` | func | `(i32 i32) -> ()` |
| 211 | `AQtz.QrDy` | func | `(i32) -> (i32)` |
| 212 | `AQtz.iIVC` | func | `(i32 i32 i32) -> ()` |
| 213 | `AQtz.JZqO` | func | `(i32 i32) -> ()` |
| 214 | `AQtz.Mqcl` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `AQtz.nnBP` | func | `(i32 i32) -> ()` |
| 216 | `AQtz.c1s8` | func | `(i32) -> ()` |
| 217 | `AQtz.puCD` | func | `(i32 i32) -> ()` |
| 218 | `AQtz.Lgun` | func | `(i32) -> (i32)` |
| 219 | `AQtz.qv2q` | func | `(i32 i32 i32) -> ()` |
| 220 | `AQtz.NwBi` | func | `(i32 i32) -> ()` |
| 221 | `AQtz.nIl1` | func | `(i32 i32) -> ()` |
| 222 | `AQtz.QDmF` | func | `(i32 i32) -> ()` |
| 223 | `AQtz.VfRh` | func | `(i32 i32) -> ()` |
| 224 | `AQtz.cybu` | func | `(i32 i32) -> (i32)` |
| 225 | `AQtz.YfsV` | func | `(i32 i32) -> ()` |
| 226 | `AQtz.MKT1` | func | `(i32 i32) -> ()` |
| 227 | `AQtz.en6p` | func | `(i32 i32) -> ()` |
| 228 | `AQtz.tkhM` | func | `(i32 i32) -> ()` |
| 229 | `AQtz.RDgV` | func | `(i32 i32) -> ()` |
| 230 | `AQtz.eihL` | func | `(i32 i32) -> ()` |
| 231 | `AQtz.NA3M` | func | `(i32 i32) -> ()` |
| 232 | `AQtz.QXcc` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `AQtz.QfNC` | func | `(i32) -> (i32)` |
| 234 | `AQtz.XKJi` | func | `(i32) -> ()` |
| 235 | `AQtz.raXe` | func | `(i32 f64) -> ()` |
| 236 | `AQtz.uzrF` | func | `(i32 i32) -> ()` |
| 237 | `AQtz.mgJq` | func | `(i32 i32) -> ()` |
| 238 | `AQtz.hnXh` | func | `(i32 i32 i32) -> ()` |
| 239 | `AQtz.ew1O` | func | `(i32 i32) -> (i32)` |
| 240 | `AQtz.QsgC` | func | `(i32 i32) -> ()` |
| 241 | `AQtz.wFbn` | func | `(i32 i32) -> ()` |
| 242 | `AQtz.lgWU` | func | `(i32 i32) -> ()` |
| 243 | `AQtz.nuHs` | func | `(i32 i32 i32) -> ()` |
| 244 | `AQtz.CC6z` | func | `(i32 i32) -> ()` |
| 245 | `AQtz.mU2k` | func | `(i32 i32) -> ()` |
| 246 | `AQtz.qMQZ` | func | `(i32 i32) -> ()` |
| 247 | `AQtz.a75R` | func | `(i32 i32 i32) -> ()` |
| 248 | `AQtz.niV7` | func | `(i32 i32) -> ()` |
| 249 | `AQtz.RguS` | func | `(i32 i32) -> ()` |
| 250 | `AQtz.OFnW` | func | `(i32 i32 i32) -> ()` |
| 251 | `AQtz.SFWr` | func | `(i32 i32) -> (i32)` |
| 252 | `AQtz.Zuxb` | func | `(i32 i32) -> ()` |
| 253 | `AQtz.JAcA` | func | `(i32 i32 i32) -> ()` |
| 254 | `AQtz.kFVv` | func | `(i32 i32) -> ()` |
| 255 | `AQtz.Wshd` | func | `(i32 f64) -> ()` |
| 256 | `AQtz.SxKo` | func | `(i32 i32) -> ()` |
| 257 | `AQtz.qFMn` | func | `(i32 f64) -> ()` |
| 258 | `AQtz.fNHR` | func | `(i32 i32 i32) -> ()` |
| 259 | `AQtz.OXwe` | func | `(i32 i32) -> ()` |
| 260 | `AQtz.B8a0` | func | `(i32 i32 i32) -> ()` |
| 261 | `AQtz.umuf` | func | `(i32 i32) -> ()` |
| 262 | `AQtz.MWNf` | func | `(i32 i32) -> ()` |
| 263 | `AQtz.sIoZ` | func | `(i32 i32) -> ()` |
| 264 | `AQtz.utRl` | func | `(i32 i32 i32) -> ()` |
| 265 | `AQtz.wr6h` | func | `(i32 i32) -> ()` |
| 266 | `AQtz.D20f` | func | `(i32 i32) -> ()` |
| 267 | `AQtz.WrDD` | func | `(i32 i32) -> ()` |
| 268 | `AQtz.JHvQ` | func | `(i32 i32) -> ()` |
| 269 | `AQtz.ixlf` | func | `(i32 f32) -> ()` |
| 270 | `AQtz.JYmr` | func | `(i32 f32) -> ()` |
| 271 | `AQtz.LwoP` | func | `(i32 i32) -> ()` |
| 272 | `AQtz.Qinv` | func | `(i32 i32) -> ()` |
| 273 | `AQtz.dewy` | func | `(i32 i32) -> ()` |
| 274 | `AQtz.bgid` | func | `(i32 i32) -> ()` |
| 275 | `AQtz.wzGn` | func | `(i32 i32) -> ()` |
| 276 | `AQtz.y24C` | func | `(i32 i32) -> ()` |
| 277 | `AQtz.FwkZ` | func | `(i32 i32) -> ()` |
| 278 | `AQtz.Ucg8` | func | `(i32 i32) -> ()` |
| 279 | `AQtz.ryqN` | func | `(i32 i32) -> ()` |
| 280 | `AQtz.OMeJ` | func | `(i32 i32) -> ()` |
| 281 | `AQtz.wOGH` | func | `(i32 i32) -> ()` |
| 282 | `AQtz.h0Ct` | func | `(i32 i32) -> ()` |
| 283 | `AQtz.okD4` | func | `(i32 i32) -> ()` |
| 284 | `AQtz.MyUJ` | func | `(i32 i32) -> ()` |
| 285 | `AQtz.MEg1` | func | `(i32 i32) -> ()` |
| 286 | `AQtz.kLa4` | func | `(i32 i32) -> ()` |
| 287 | `AQtz.fSJR` | func | `(i32 i32) -> ()` |
| 288 | `AQtz.pwxP` | func | `(i32 i32) -> ()` |
| 289 | `AQtz.SgKg` | func | `(i32 i32 i32) -> ()` |
| 290 | `AQtz.nTGt` | func | `(i32 i32 i32) -> ()` |
| 291 | `AQtz.d1vo` | func | `(i32 i32) -> ()` |
| 292 | `AQtz.LcYg` | func | `(i32 i32) -> ()` |
| 293 | `AQtz.wGMt` | func | `(i32 i32) -> ()` |
| 294 | `AQtz.bYAY` | func | `(i32 i32) -> ()` |
| 295 | `AQtz.an8u` | func | `(i32 i32) -> ()` |
| 296 | `AQtz.BYy9` | func | `(i32 i32) -> ()` |
| 297 | `AQtz.VbeN` | func | `(i32 i32) -> ()` |
| 298 | `AQtz.wHKz` | func | `(i32 i32) -> ()` |
| 299 | `AQtz.pPRy` | func | `(i32 i32) -> ()` |
| 300 | `AQtz.PDjy` | func | `(i32 i32) -> ()` |
| 301 | `AQtz.KmOD` | func | `(i32 i32) -> ()` |
| 302 | `AQtz.hdRw` | func | `(i32 i32) -> (i32)` |
| 303 | `AQtz.kIVk` | func | `(i32 i32) -> ()` |
| 304 | `AQtz.oEER` | func | `(i32 i32 i32) -> ()` |
| 305 | `AQtz.Fvei` | func | `(i32 i32) -> ()` |
| 306 | `AQtz.Yenr` | func | `(i32 i32) -> ()` |
| 307 | `AQtz.GJJV` | func | `(i32 i32) -> ()` |
| 308 | `AQtz.IMbf` | func | `(i32 i32 i32) -> ()` |
| 309 | `AQtz.HJQR` | func | `(i32 i32) -> (i32)` |
| 310 | `AQtz.ZPcD` | func | `(i32 i32 i32) -> ()` |
| 311 | `AQtz.mrSn` | func | `(i32 i32 i32) -> ()` |
| 312 | `AQtz.ZzUQ` | func | `(i32 i32) -> ()` |
| 313 | `AQtz.SOvl` | func | `(i32 i32) -> ()` |
| 314 | `AQtz.tq61` | func | `(i32 i32) -> ()` |
| 315 | `AQtz.G2wS` | func | `(i32 i32) -> ()` |
| 316 | `AQtz.CDLF` | func | `(i32 i32) -> (i32)` |
| 317 | `AQtz.jPGQ` | func | `(i32) -> (i32)` |
| 318 | `AQtz.Bz6s` | func | `(i32) -> (i32)` |
| 319 | `AQtz.Mta5` | func | `(i32) -> (i32)` |
| 320 | `AQtz.jjZx` | func | `(i32) -> (i32)` |
| 321 | `AQtz.Cxr8` | func | `(i32) -> (i32)` |
| 322 | `AQtz.AGlG` | func | `(i32) -> (i32)` |
| 323 | `AQtz.qsXF` | func | `(i32) -> (i32)` |
| 324 | `AQtz.DuiZ` | func | `(i32) -> (i32)` |
| 325 | `AQtz.laA0` | func | `(i32) -> (i32)` |
| 326 | `AQtz.zPfw` | func | `(i32) -> (i32)` |
| 327 | `AQtz.mYcP` | func | `(i32) -> (i32)` |
| 328 | `AQtz.hWy2` | func | `(i32) -> (i32)` |
| 329 | `AQtz.l8Wv` | func | `(i32) -> (i32)` |
| 330 | `AQtz.iBqr` | func | `(i32) -> (i32)` |
| 331 | `AQtz.HL5V` | func | `(i32) -> (f64)` |
| 332 | `AQtz.CNLw` | func | `(i32) -> (f64)` |
| 333 | `AQtz.HxIp` | func | `(i32) -> (i32)` |
| 334 | `AQtz.Yao0` | func | `(i32) -> (f64)` |
| 335 | `AQtz.cdGj` | func | `(i32) -> (i32)` |
| 336 | `AQtz.SNRE` | func | `(i32) -> (i32)` |
| 337 | `AQtz.Ts2Q` | func | `(i32) -> (i32)` |
| 338 | `AQtz.vCfB` | func | `(i32) -> (i32)` |
| 339 | `AQtz.waRz` | func | `(i32) -> (i32)` |
| 340 | `AQtz.v8ah` | func | `(i32) -> (i32)` |
| 341 | `AQtz.phTR` | func | `(i32) -> (i32)` |
| 342 | `AQtz.ww7R` | func | `(i32) -> (i32)` |
| 343 | `AQtz.gFH1` | func | `(i32) -> (i32)` |
| 344 | `AQtz.lyXj` | func | `(i32) -> (i32)` |
| 345 | `AQtz.iWkk` | func | `(i32) -> (i32)` |
| 346 | `AQtz.reur` | func | `(i32) -> (i32)` |
| 347 | `AQtz.N7uM` | func | `(i32) -> (i32)` |
| 348 | `AQtz.FLPt` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `AQtz.UF8W` | func | `() -> (i32)` |
| 350 | `AQtz.xSfV` | func | `(i32 i32) -> ()` |
| 351 | `AQtz.NQ1O` | func | `(i32 i32 i32) -> ()` |
| 352 | `AQtz.W8WP` | func | `(i32 i32 i32) -> ()` |
| 353 | `AQtz.Jpba` | func | `(i32 i32) -> (i32)` |
| 354 | `AQtz.jjzO` | func | `(i32) -> (i32)` |
| 355 | `AQtz.RSjq` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `AQtz.j1nn` | func | `(i32) -> ()` |
| 357 | `AQtz.hpci` | func | `(i32) -> (i32)` |
| 358 | `AQtz.j1gW` | func | `(i32 i32) -> ()` |
| 359 | `AQtz.ZMwM` | func | `(i32) -> (i32)` |
| 360 | `AQtz.WKGX` | func | `(i32) -> (i32)` |
| 361 | `AQtz.Za4u` | func | `(i32) -> (i32)` |
| 362 | `AQtz.LnwQ` | func | `(i32) -> (i32)` |
| 363 | `AQtz.Rjml` | func | `(i32) -> (i32)` |
| 364 | `AQtz.Ue6x` | func | `(i32 i32) -> ()` |
| 365 | `AQtz.qIpR` | func | `(i32 i32) -> ()` |
| 366 | `AQtz.O3Nf` | func | `(i32 i32) -> ()` |
| 367 | `AQtz.piGA` | func | `(i32 i32) -> ()` |
| 368 | `AQtz.ndLG` | func | `(i32 i32) -> ()` |
| 369 | `AQtz.Tyth` | func | `(i32 i32) -> ()` |
| 370 | `AQtz.bxA7` | func | `(i32 i32) -> ()` |
| 371 | `AQtz.bKkk` | func | `(i32 i32 i32) -> ()` |
| 372 | `AQtz.tYus` | func | `(i32 i32) -> ()` |
| 373 | `AQtz.Aa6L` | func | `(i32 i32) -> (i32)` |
| 374 | `AQtz.fVQT` | func | `(i32) -> (i32)` |
| 375 | `AQtz.w0hQ` | func | `(i32) -> (i32)` |
| 376 | `AQtz.q2QC` | func | `(i32 i32) -> ()` |
| 377 | `AQtz.aGr9` | func | `(i32) -> (i32)` |
| 378 | `AQtz.WUld` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `AQtz.v5q7` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `AQtz.ylFl` | func | `(i32 i32) -> ()` |
| 381 | `AQtz.mWjs` | func | `(i32) -> (i32)` |
| 382 | `AQtz.mfMu` | func | `(i32) -> (i32)` |
| 383 | `AQtz.e2y4` | func | `(i32) -> (i32)` |
| 384 | `AQtz.Z6zm` | func | `(i32) -> (i32)` |
| 385 | `AQtz.vihl` | func | `(i32) -> (i32)` |
| 386 | `AQtz.WrUd` | func | `(i32) -> (i32)` |
| 387 | `AQtz.m6SR` | func | `(i32 i32) -> ()` |
| 388 | `AQtz.xB5x` | func | `(i32 i32) -> (i32)` |
| 389 | `AQtz.yUpB` | func | `(i32 i32) -> (i32)` |
| 390 | `AQtz.c8sT` | func | `(i32 i32) -> (i32)` |
| 391 | `AQtz.CQp8` | func | `(i32 i32) -> (i32)` |
| 392 | `AQtz.wTZh` | func | `(i32 i32) -> (i32)` |
| 393 | `AQtz.xcmc` | func | `(i32 i32) -> (i32)` |
| 394 | `AQtz.haoP` | func | `(f64) -> (i32)` |
| 395 | `AQtz.niHr` | func | `(i32 i32) -> (i32)` |
| 396 | `AQtz.aXKN` | func | `(i32 i32) -> (i32)` |

## Exports

175 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `oTOJ` | func | 3657 | `(i32) -> (i32)` |
| `VCx8` | func | 1624 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `twbX` | func | 1484 | `(i32 i32 i32) -> (i32)` |
| `Yz5N` | func | 1760 | `(i32 i32) -> (i32)` |
| `Cq99` | func | 2484 | `(i32 i32) -> (i32)` |
| `Axtg` | func | 2883 | `(i32) -> (i32)` |
| `h3bZ` | func | 1462 | `(i32 i32) -> (i32)` |
| `QZrv` | func | 3652 | `() -> (f64)` |
| `OoT7` | func | 3233 | `(i32) -> (i32)` |
| `vhkO` | func | 2952 | `() -> (i32)` |
| `Lxyy` | global | 1 | `` |
| `pVnO` | func | 3498 | `() -> (i32 i32)` |
| `qzNJ` | func | 1008 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `SWHE` | func | 3481 | `(i32) -> (i32 i32)` |
| `EUWu` | func | 3482 | `(i32) -> (i32 i32)` |
| `CLgr` | func | 3467 | `(i32 i32) -> (i32 i32)` |
| `ZO5D` | func | 2877 | `(i32) -> ()` |
| `cB0c` | func | 2842 | `(i32) -> (i32)` |
| `X8Lc` | func | 1986 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `BI77` | func | 2901 | `(i32) -> (i32)` |
| `JNeZ` | func | 3082 | `(i32 i32) -> ()` |
| `VovF` | func | 3458 | `(i32 i32 i32) -> (i32 i32)` |
| `k3vk` | func | 2863 | `(i32) -> (i32)` |
| `TfGb` | func | 2969 | `(i32) -> ()` |
| `gqJu` | func | 2355 | `(i32 f64 f64 f64) -> (i32)` |
| `P71H` | func | 810 | `(i32 i32) -> (i32)` |
| `kPbR` | func | 1690 | `(i32) -> (i32)` |
| `tUJl` | func | 2141 | `(i32 i32 i32 i32) -> (i32)` |
| `O6Cf` | func | 1839 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zNyW` | func | 2951 | `(i32) -> ()` |
| `cX3c` | func | 2882 | `(i32 i32) -> ()` |
| `jDDL` | func | 863 | `(i32 i32) -> (i32)` |
| `eCzn` | func | 1776 | `(i32 i32) -> (i32)` |
| `gHlJ` | func | 892 | `(i32 i32 i32 i32) -> (i32)` |
| `iu6t` | func | 1738 | `(i32 i32 i32 i32) -> (i32)` |
| `SQsi` | func | 2173 | `(i32 i32) -> ()` |
| `Wm8G` | func | 2338 | `(i32 f64) -> (i32)` |
| `czBQ` | func | 1464 | `(i32 i32 i32) -> ()` |
| `Cw3T` | func | 2269 | `(i32 i32 i32 i32) -> ()` |
| `U02B` | func | 2166 | `(i32 i32 f64 f64 f64) -> ()` |
| `XkVy` | func | 765 | `(i32 i32) -> (i32)` |
| `Y8Qd` | func | 2608 | `(i32 i32) -> ()` |
| `xF3C` | func | 3605 | `() -> ()` |
| `E838` | func | 2876 | `(i32 i32) -> ()` |
| `aGss` | func | 2700 | `(i32 i32) -> (i32)` |
| `kyLc` | func | 2121 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `aWyM` | func | 3204 | `(i32) -> (i32)` |
| `JXfK` | func | 1812 | `(i32 i32 i32 i32) -> (i32)` |
| `RagU` | func | 1679 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `NsES` | func | 2864 | `(i32) -> (i32)` |
| `mHkk` | func | 2449 | `(i32) -> (i32)` |
| `qmb3` | func | 1428 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `UWA0` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |
| `JyoK` | func | 3684 | `() -> (i32)` |
| `VIM8` | func | 1552 | `(i32 i32) -> (i32)` |
| `zirw` | func | 2736 | `(i32 i32) -> (i32)` |
| `t6c7` | func | 1567 | `(i32 i32 i32) -> (i32)` |
| `G0ah` | func | 1911 | `(i32 i32 i32 i32) -> (i32)` |
| `Mowo` | func | 825 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kCX8` | func | 1924 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `XL2s` | func | 3523 | `(i32 i32 i32 i32) -> ()` |
| `yRT8` | func | 2865 | `(i32) -> (i32)` |
| `uLRa` | func | 2857 | `(i32) -> (i32)` |
| `ZVs9` | func | 1789 | `(i32 i32 i32) -> (i32)` |
| `JW9D` | func | 3244 | `(i32) -> ()` |
| `XBM3` | func | 3695 | `(i32) -> ()` |
| `RX5Y` | func | 1685 | `() -> (i32)` |
| `rrXG` | func | 2892 | `(i32) -> (i32)` |
| `xpCD` | func | 2903 | `(i32) -> (i32)` |
| `OFmJ` | func | 1435 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `ul2i` | func | 3439 | `(i32 i32) -> ()` |
| `x8h9` | func | 2894 | `(i32 i32) -> (i32)` |
| `yZPh` | func | 2051 | `(i32 i32) -> (i32)` |
| `Guau` | func | 3433 | `(i32 i32 i32 i32) -> (i32)` |
| `w2JD` | func | 3680 | `(f64) -> (f64)` |
| `m4qV` | func | 2186 | `(i32 i32) -> (i32)` |
| `l4Nd` | func | 2878 | `(i32 i32 i32) -> (i32)` |
| `MZls` | func | 1066 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `y4Qv` | func | 702 | `(i32 i32 i32) -> (i32)` |
| `m9Oh` | func | 2104 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `bLRK` | func | 3222 | `(i32) -> (i32)` |
| `NbZN` | func | 2193 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `vmlf` | func | 3658 | `(i32) -> ()` |
| `g505` | func | 2701 | `(i32 i32) -> (i32)` |
| `LJ5u` | func | 3196 | `(i32) -> (i32)` |
| `WxAF` | func | 2861 | `(i32) -> (i32)` |
| `foTH` | func | 1646 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `XYJ4` | func | 1082 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `niAC` | func | 2639 | `(i32 i32) -> ()` |
| `jTz8` | func | 3593 | `(i32 i32 i32) -> ()` |
| `Vx1q` | func | 2807 | `(i32) -> (i32)` |
| `MK8B` | func | 2035 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Nvxt` | func | 3532 | `(i32 i32 i32) -> (i32)` |
| `kKnr` | global | 2 | `` |
| `CWjS` | func | 852 | `(i32) -> (i32)` |
| `xEbq` | func | 2753 | `(i32 i32 i32 i32) -> (i32)` |
| `l5xH` | func | 1744 | `(i32 i32) -> (i32)` |
| `qEYG` | func | 1525 | `(i32 i32) -> (i32)` |
| `Sffa` | func | 2310 | `(i32 i32) -> ()` |
| `X8xw` | func | 3269 | `(i32) -> (i32)` |
| `DaMh` | func | 2375 | `(i32 i32) -> ()` |
| `FFPk` | func | 3483 | `(i32) -> (i32 i32)` |
| `A5J1` | func | 2399 | `(i32 i32) -> (i32)` |
| `gpGN` | func | 2674 | `(i32 i32 i32 i32) -> ()` |
| `vrnY` | func | 2904 | `(i32 i32) -> ()` |
| `Ribs` | func | 3471 | `(i32 i32) -> (i32 i32)` |
| `dEIz` | func | 3469 | `(i32 i32) -> (i32 i32)` |
| `mJgl` | func | 2902 | `(i32) -> (i32)` |
| `o6DE` | func | 2881 | `(i32) -> (i32)` |
| `zNKA` | func | 2880 | `(i32) -> (i32)` |
| `gRbV` | func | 2858 | `(i32) -> (i32)` |
| `EOe5` | func | 2862 | `(i32) -> (i32)` |
| `LcaJ` | func | 1779 | `(i32 f64) -> (f64)` |
| `xwPR` | func | 1047 | `(i32 i32) -> (i32)` |
| `gpHT` | func | 2198 | `(i32) -> ()` |
| `kEiF` | func | 3472 | `(i32 i32) -> (i32 i32)` |
| `t49t` | func | 3085 | `(i32 i32 i32) -> (i32)` |
| `OneU` | func | 2930 | `(i32 i32) -> ()` |
| `TLqP` | func | 2472 | `(i32 f64) -> (i32)` |
| `X39w` | func | 2250 | `(i32) -> (i32)` |
| `tF8T` | func | 2841 | `(i32 i32) -> ()` |
| `lXE8` | func | 1313 | `(i32 i32) -> ()` |
| `Rn1b` | func | 3405 | `() -> ()` |
| `bi3m` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |
| `b7bp` | func | 1046 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `lY01` | func | 1731 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `h08G` | func | 1866 | `(i32 i32) -> ()` |
| `N7zw` | func | 1777 | `(i32 i32) -> (i32)` |
| `CtZU` | func | 1870 | `(i32 f64 f64 f64) -> (i32)` |
| `m3iu` | func | 2686 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `vGWg` | func | 3479 | `(i32) -> (i32 i32)` |
| `yHzv` | func | 1710 | `(i32 i32 i32 i32) -> ()` |
| `w7PS` | func | 2698 | `(i32 i32) -> (i32)` |
| `d7hN` | func | 2699 | `(i32 i32) -> (i32)` |
| `ezc7` | func | 2546 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Fqpn` | func | 1312 | `(i32 i32) -> (i32)` |
| `UJWE` | func | 1429 | `(i32 i32 i32 i32) -> (i32)` |
| `kagP` | func | 3534 | `(i32 i32 i32) -> ()` |
| `BElo` | func | 2859 | `(i32) -> (i32)` |
| `AOC7` | func | 2521 | `(i32 i32) -> (i32)` |
| `NiQ7` | func | 3685 | `() -> (i32)` |
| `KSDZ` | func | 2785 | `(i32) -> (i32)` |
| `lUzH` | func | 3497 | `() -> (i32 i32)` |
| `w8DO` | func | 1511 | `(i32) -> (i32)` |
| `NII7` | func | 553 | `(i32 f64 i32) -> (i32)` |
| `C1Ui` | func | 2856 | `(i32) -> (f64)` |
| `fVL1` | func | 2026 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iWxH` | func | 1853 | `(i32 i32) -> (i32)` |
| `PuDU` | func | 2609 | `(i32 f64) -> (i32)` |
| `BFge` | func | 3468 | `(i32 i32) -> (i32 i32)` |
| `iXOz` | func | 3470 | `(i32 i32) -> (i32 i32)` |
| `Bw9r` | func | 2113 | `() -> (i32)` |
| `rOsv` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |
| `pKaR` | func | 3426 | `(i32 i32) -> (i32)` |
| `J5vn` | func | 1944 | `(i32) -> ()` |
| `ZtkB` | func | 3603 | `(i32) -> ()` |
| `K3bJ` | func | 3480 | `(i32) -> (i32 i32)` |
| `SDZv` | func | 1618 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `y3lT` | func | 898 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `gTGX` | func | 2268 | `(i32) -> (i32)` |
| `x27Q` | func | 3561 | `() -> (i32)` |
| `pPzq` | func | 2989 | `(i32 i32) -> ()` |
| `G5rt` | func | 3496 | `() -> (i32 i32)` |
| `KwDJ` | func | 3067 | `(i32 i32) -> ()` |
| `QMiP` | func | 3466 | `(i32 i32) -> (i32 i32)` |
| `qsKK` | func | 2893 | `(i32 i32) -> (i32)` |
| `pdZX` | func | 2860 | `(i32) -> (i32)` |
| `gH7S` | func | 1619 | `(i32 f64 f64) -> (i32)` |
| `KKy2` | func | 2990 | `() -> (i32)` |
| `UK3B` | func | 3484 | `(i32) -> (i32 i32)` |
| `DHJE` | func | 1549 | `(i32) -> ()` |
| `T2tx` | func | 913 | `(i32 i32 i32) -> (i32)` |
| `zj1v` | func | 1502 | `(i32) -> (i32)` |
| `e6zb` | func | 3459 | `(i32 i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 894 · max 894
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2503224, `i32` = i32.const 2504148

## Functions

- 3,301 bodies · 4,583,982 code bytes · avg 1.4 KB
- instruction scan: 3,301 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 181 |
| <= 64 bytes | 117 |
| <= 128 bytes | 296 |
| <= 256 bytes | 435 |
| <= 512 bytes | 758 |
| <= 1024 bytes | 674 |
| <= 2048 bytes | 463 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 106 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 198,013 | 89,635 | local.get×26373, i32.const×9887, i32.load×5663, local.set×4875, local.tee×4625 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 108,509 | 52,390 | local.get×14802, i32.const×6177, i32.add×3116, local.set×2967, i32.load×2908 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 100,397 | 44,623 | local.get×13503, i32.const×5481, local.set×2425, i32.load×2104, i32.add×2046 |
| 3 | `(i32 i32 i32) -> ()` | 68 | 35,508 | 15,855 | local.get×4526, i32.const×2181, i32.load×975, i32.add×734, local.tee×707 |
| 4 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,885 | 19,789 | local.get×5151, i32.const×2295, local.tee×1171, i32.add×1057, local.set×1016 |
| 6 | `(i32 i32) -> ()` | 104 | 32,809 | 15,152 | local.get×4210, i32.const×1455, local.set×902, local.tee×821, i32.load×760 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 179 | 28,485 | 13,413 | local.get×3876, i32.const×1663, local.set×799, br_if×581, i32.load×566 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 21,569 | 10,227 | local.get×2475, i32.load×1198, i32.const×1089, local.tee×1018, end×767 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,101 | 9,060 | local.get×3343, i32.const×1063, i64.store×948, i32.store×707, i64.const×577 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 21 | `(i32 i32) -> ()` | 96 | 32,051 | 14,958 | local.get×4520, i32.const×1920, i32.add×766, local.set×694, i32.load×677 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 38 | `(i32 i32 i32 i32) -> (i32)` | 176 | 36,626 | 16,335 | local.get×4730, i32.const×1800, local.set×915, i32.load×789, br_if×742 |
| 52 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,008 | 14,584 | local.get×4175, i32.const×2090, i32.add×840, local.set×823, end×645 |
| 55 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 220 | `(i32 i32) -> ()` | 10 | 35,255 | 17,025 | local.get×6033, i32.load×1661, i32.const×1271, end×1078, i32.add×965 |
| 246 | `(i32) -> ()` | 17 | 24,041 | 11,271 | local.get×2815, i32.load×1534, i32.const×1232, local.tee×1038, end×881 |
| 798 | `(i32 i32 i32 i32) -> ()` | 73 | 31,283 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1025 | `(i32 i32) -> (i32)` | 66 | 24,549 | 9,801 | local.get×2970, i32.const×1192, i64.store×651, local.set×491, i32.load×434 |
| 1789 | `(i32 i32) -> (i32)` | 178 | 54,593 | 19,736 | local.get×6603, i32.const×2529, i64.store×1976, i64.load×1096, i64.const×1095 |
| 2233 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2939 | `(i32 i32) -> ()` | 404 | 144,012 | 64,715 | local.get×18558, i32.const×8092, local.set×3855, i32.load×3151, end×2811 |
| 3243 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3265 | `(i32 i32) -> ()` | 146 | 34,294 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDista
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 613,828 |
| `i32.const` | 258,163 |
| `local.tee` | 112,015 |
| `local.set` | 107,782 |
| `i32.load` | 104,310 |
| `i32.add` | 98,097 |
| `end` | 89,623 |
| `br_if` | 72,153 |
| `i32.store` | 52,460 |
| `block` | 41,975 |
| `i64.store` | 37,850 |
| `i64.const` | 35,815 |
| `call` | 34,572 |
| `if` | 34,456 |
| `i64.load` | 27,992 |
| `i32.sub` | 27,359 |
| `br` | 26,201 |
| `i32.eqz` | 21,780 |
| `select` | 19,412 |
| `i32.and` | 18,759 |
| `i32.load8_u` | 18,515 |
| `i32.shl` | 18,078 |
| `i32.ne` | 17,854 |
| `i32.eq` | 15,772 |
| `i32.store8` | 15,160 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,301/3,301 (degraded: 0)
