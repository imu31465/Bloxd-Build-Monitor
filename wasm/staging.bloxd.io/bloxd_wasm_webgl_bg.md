# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `2goem.1258214c` · analyzed 2026-12-01T10:41:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.cd10436404eed255726b.wasm
> 5,845,950 bytes (5.6 MB) · sha256 `957db2bb803d9a97…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `6a906ace78343383.11359` → `6b784fb4f2f9c5ab.11359` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,070 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,277,678 (4.1 MB) |
| Total local variables | 33,138 |
| Instructions (scanable bodies) | 2,007,716 |
| Data segments / bytes | 4,384 / 1,515,840 |
| Element segments / entries | 1 / 768 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `6b784fb4f2f9c5ab.11359` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,598 | 187 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,131 | 3070 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,543 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,283,326 | 3070 |
| 11 | data | 1,551,229 | 4384 |
| 0 | custom:name | 30 | — |

## Types

187 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Ip5s.qkpT` | memory | `[128..14648]` |
| 0 | `Ip5s.paE9` | func | `(i32) -> (f64)` |
| 1 | `Ip5s.fay9` | func | `() -> (i32)` |
| 2 | `Ip5s.WAcS` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Ip5s.mG3d` | func | `(i32) -> ()` |
| 4 | `Ip5s.UklV` | func | `(i32 i32) -> (i32)` |
| 5 | `Ip5s.Ym4x` | func | `(i32) -> (i32)` |
| 6 | `Ip5s.eJ18` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `Ip5s.VFe8` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Ip5s.jWDA` | func | `(i32) -> (i32)` |
| 9 | `Ip5s.D1Kq` | func | `(i32 i32) -> ()` |
| 10 | `Ip5s.Bekd` | func | `(i32 i32) -> ()` |
| 11 | `Ip5s.I11H` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `Ip5s.tuV8` | func | `(i32 i32) -> (i32)` |
| 13 | `Ip5s.l2JV` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `Ip5s.x1DE` | func | `(i32) -> (i32)` |
| 15 | `Ip5s.MNL1` | func | `(i32 i32) -> (i32)` |
| 16 | `Ip5s.EE9G` | func | `(i32 i32) -> (i32)` |
| 17 | `Ip5s.poRi` | func | `(i32 i32) -> ()` |
| 18 | `Ip5s.D6gx` | func | `(i32) -> (i32)` |
| 19 | `Ip5s.PR4r` | func | `(i32) -> (i32)` |
| 20 | `Ip5s.zK2z` | func | `(i32) -> (i32)` |
| 21 | `Ip5s.v91o` | func | `(i32) -> ()` |
| 22 | `Ip5s.Y9c4` | func | `(i32 i32) -> ()` |
| 23 | `Ip5s.srVH` | func | `(i32 i32) -> ()` |
| 24 | `Ip5s.pZdS` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `Ip5s.YGEr` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `Ip5s.QtnL` | func | `(i32 i32) -> (i32)` |
| 27 | `Ip5s.eUVu` | func | `(i32 i32) -> ()` |
| 28 | `Ip5s.ivsP` | func | `(i32 i32) -> (i32)` |
| 29 | `Ip5s.qZR3` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `Ip5s.zaOR` | func | `(i32) -> (i32)` |
| 31 | `Ip5s.qwXe` | func | `() -> (f64)` |
| 32 | `Ip5s.Be2A` | func | `(i32 i32) -> ()` |
| 33 | `Ip5s.UhEN` | func | `(i32) -> ()` |
| 34 | `Ip5s.z5t2` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `Ip5s.wH5n` | func | `(i32) -> (i32)` |
| 36 | `Ip5s.azpf` | func | `(i32) -> (i32)` |
| 37 | `Ip5s.tUsr` | func | `(i32) -> (i32)` |
| 38 | `Ip5s.SbwU` | func | `(i32 i32) -> (i32)` |
| 39 | `Ip5s.TXBc` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `Ip5s.kIDU` | func | `(i32) -> (i32)` |
| 41 | `Ip5s.LzmJ` | func | `(i32 i32) -> ()` |
| 42 | `Ip5s.gRKv` | func | `(i32 i32) -> (i32)` |
| 43 | `Ip5s.ivpL` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `Ip5s.y1Ik` | func | `(i32) -> (i32)` |
| 45 | `Ip5s.U41c` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `Ip5s.FASO` | func | `(i32) -> (i32)` |
| 47 | `Ip5s.e9oU` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `Ip5s.GIzr` | func | `(i32 i32 i32) -> ()` |
| 49 | `Ip5s.mM0I` | func | `(i32 i32 i32) -> ()` |
| 50 | `Ip5s.C4uE` | func | `(i32 i32 i32) -> ()` |
| 51 | `Ip5s.Ag1T` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `Ip5s.IYn1` | func | `(i32 i32 i32 i32) -> ()` |
| 53 | `Ip5s.gt1L` | func | `(i32 i32) -> ()` |
| 54 | `Ip5s.eaFQ` | func | `(i32 i32) -> ()` |
| 55 | `Ip5s.LPhH` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `Ip5s.ww2S` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `Ip5s.uTiu` | func | `(i32 f32 f32) -> ()` |
| 58 | `Ip5s.z12t` | func | `(i32 f32 f32) -> ()` |
| 59 | `Ip5s.KOTo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `Ip5s.wlZk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `Ip5s.j5Hr` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `Ip5s.WrPT` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `Ip5s.O064` | func | `(i32 i32 i32) -> ()` |
| 64 | `Ip5s.PAlT` | func | `(i32 i32 i32) -> ()` |
| 65 | `Ip5s.GO91` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `Ip5s.BSpj` | func | `(i32 i32 i32) -> ()` |
| 67 | `Ip5s.h5af` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `Ip5s.EsUz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `Ip5s.MD8v` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `Ip5s.q1xF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `Ip5s.YSfp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `Ip5s.pfNj` | func | `(i32) -> (i32)` |
| 73 | `Ip5s.kx9K` | func | `(i32) -> ()` |
| 74 | `Ip5s.NP8F` | func | `(i32) -> ()` |
| 75 | `Ip5s.Rllk` | func | `(i32) -> ()` |
| 76 | `Ip5s.aXlS` | func | `(i32) -> (i32)` |
| 77 | `Ip5s.QCD1` | func | `(i32 i32) -> (i32)` |
| 78 | `Ip5s.uXrp` | func | `(i32 i32 i32) -> (i32)` |
| 79 | `Ip5s.fBHF` | func | `(i32 i32 i32) -> ()` |
| 80 | `Ip5s.eTTM` | func | `(i32 i32 i32 i32) -> (i32)` |
| 81 | `Ip5s.Q86M` | func | `() -> (f64)` |
| 82 | `Ip5s.nFiZ` | func | `() -> (f64)` |
| 83 | `Ip5s.Hzpa` | func | `(i32 i32) -> ()` |
| 84 | `Ip5s.fxYN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 85 | `Ip5s.NGxD` | func | `(i32 i32 i32) -> (i32)` |
| 86 | `Ip5s.EjYX` | func | `(i32 i32 i32) -> ()` |
| 87 | `Ip5s.Bwnk` | func | `(i32 i32 i32) -> ()` |
| 88 | `Ip5s.WmaS` | func | `(i32 i32) -> ()` |
| 89 | `Ip5s.wf9G` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `Ip5s.E1OO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `Ip5s.njpw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `Ip5s.zPKw` | func | `(i32 i32) -> ()` |
| 93 | `Ip5s.f4y4` | func | `(i32 i32) -> ()` |
| 94 | `Ip5s.r7vq` | func | `(i32) -> (i32)` |
| 95 | `Ip5s.e3rd` | func | `(i32 i32 i32) -> ()` |
| 96 | `Ip5s.viQv` | func | `(i32 i32 i32) -> ()` |
| 97 | `Ip5s.a0bv` | func | `(i32) -> (i32)` |
| 98 | `Ip5s.b9GJ` | func | `(i32) -> (i32)` |
| 99 | `Ip5s.Mrfv` | func | `(i32 i32) -> ()` |
| 100 | `Ip5s.XtdR` | func | `(i32 i32) -> ()` |
| 101 | `Ip5s.zFkN` | func | `(i32 i32) -> ()` |
| 102 | `Ip5s.UVct` | func | `(i32 i32) -> ()` |
| 103 | `Ip5s.Qimg` | func | `(i32 i32 i32) -> ()` |
| 104 | `Ip5s.uoYq` | func | `(i32 i32 i32) -> ()` |
| 105 | `Ip5s.ab83` | func | `(i32 i32 f32) -> ()` |
| 106 | `Ip5s.Ft50` | func | `(i32 i32 f32) -> ()` |
| 107 | `Ip5s.LTVi` | func | `(i32 i32 i32) -> ()` |
| 108 | `Ip5s.OKkW` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `Ip5s.GVAq` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `Ip5s.uTYG` | func | `(i32 i32) -> ()` |
| 111 | `Ip5s.Wi7D` | func | `(i32 i32) -> ()` |
| 112 | `Ip5s.HzCR` | func | `(i32 i32) -> ()` |
| 113 | `Ip5s.yM4O` | func | `(i32 i32) -> ()` |
| 114 | `Ip5s.ighU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 115 | `Ip5s.q3LI` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `Ip5s.A7Wg` | func | `(i32 i32 i32) -> ()` |
| 117 | `Ip5s.VD3q` | func | `(i32 i32 i32) -> ()` |
| 118 | `Ip5s.hIzz` | func | `(i32 i32 i32 i32) -> ()` |
| 119 | `Ip5s.tnPq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 120 | `Ip5s.AOAt` | func | `(i32 i32) -> ()` |
| 121 | `Ip5s.bZZu` | func | `(i32 i32) -> ()` |
| 122 | `Ip5s.yptk` | func | `(i32 i32) -> (i32)` |
| 123 | `Ip5s.euT6` | func | `(i32 i32) -> (i32)` |
| 124 | `Ip5s.INMJ` | func | `(i32 i32) -> ()` |
| 125 | `Ip5s.VO3L` | func | `(i32 i32) -> ()` |
| 126 | `Ip5s.CV5o` | func | `(i32) -> (i32)` |
| 127 | `Ip5s.s37H` | func | `(i32 i32) -> ()` |
| 128 | `Ip5s.PyRn` | func | `(i32 i32) -> ()` |
| 129 | `Ip5s.pXi4` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `Ip5s.OmqM` | func | `(i32 i32 i32) -> ()` |
| 131 | `Ip5s.NSwV` | func | `(i32 i32 i32) -> ()` |
| 132 | `Ip5s.XTTn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 133 | `Ip5s.PpNv` | func | `(i32 i32 i32 i32) -> (i32)` |
| 134 | `Ip5s.jHL9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `Ip5s.k3pW` | func | `(i32 i32 i32) -> ()` |
| 136 | `Ip5s.wBRM` | func | `(i32 i32 i32) -> ()` |
| 137 | `Ip5s.ipcS` | func | `(i32) -> ()` |
| 138 | `Ip5s.DVle` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `Ip5s.SrAC` | func | `(i32 i32 i32) -> ()` |
| 140 | `Ip5s.Jag9` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `Ip5s.p2hy` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `Ip5s.nISR` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `Ip5s.Rxzj` | func | `(i32 i32) -> ()` |
| 144 | `Ip5s.zDAn` | func | `(i32) -> (i32)` |
| 145 | `Ip5s.uHrD` | func | `(i32 i32) -> ()` |
| 146 | `Ip5s.qHgs` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `Ip5s.GSLo` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `Ip5s.InPg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `Ip5s.nDIc` | func | `(i32 i32) -> ()` |
| 150 | `Ip5s.yxxe` | func | `(i32 i32) -> ()` |
| 151 | `Ip5s.CX64` | func | `(i32 i32) -> ()` |
| 152 | `Ip5s.ES4Y` | func | `(i32 i32) -> ()` |
| 153 | `Ip5s.K7ru` | func | `(i32) -> (i32)` |
| 154 | `Ip5s.n69P` | func | `(i32) -> (i32)` |
| 155 | `Ip5s.Fkm0` | func | `(i32) -> (i32)` |
| 156 | `Ip5s.qoqk` | func | `(i32) -> (i32)` |
| 157 | `Ip5s.jLOW` | func | `(i32) -> (i32)` |
| 158 | `Ip5s.PR1F` | func | `(i32) -> (i32)` |
| 159 | `Ip5s.VY3P` | func | `() -> (i32)` |
| 160 | `Ip5s.fcG9` | func | `() -> (i32)` |
| 161 | `Ip5s.VriU` | func | `() -> (i32)` |
| 162 | `Ip5s.rSyN` | func | `() -> (i32)` |
| 163 | `Ip5s.CKRs` | func | `(i32 i32) -> (i32)` |
| 164 | `Ip5s.Z6wp` | func | `(i32) -> ()` |
| 165 | `Ip5s.S31B` | func | `(i32) -> (i32)` |
| 166 | `Ip5s.oNi4` | func | `(i32) -> (i32)` |
| 167 | `Ip5s.YCQM` | func | `(i32 i32) -> ()` |
| 168 | `Ip5s.woYO` | func | `(i32) -> (i32)` |
| 169 | `Ip5s.kqW4` | func | `(i32 i32) -> ()` |
| 170 | `Ip5s.Zzvf` | func | `(i32) -> (i32)` |
| 171 | `Ip5s.oxMR` | func | `(i32) -> (i32)` |
| 172 | `Ip5s.MipL` | func | `(i32) -> ()` |
| 173 | `Ip5s.xBUr` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `Ip5s.Gjg1` | func | `(i32) -> (i32)` |
| 175 | `Ip5s.SVkz` | func | `(i32) -> (i32)` |
| 176 | `Ip5s.KTHI` | func | `(i32 i32) -> (i32)` |
| 177 | `Ip5s.R1Rx` | func | `(i32) -> ()` |
| 178 | `Ip5s.mzCJ` | func | `() -> (i32)` |
| 179 | `Ip5s.GTj5` | func | `(i32 i32) -> (i32)` |
| 180 | `Ip5s.ehwk` | func | `(i32 i32) -> ()` |
| 181 | `Ip5s.hjfG` | func | `(i32 i32) -> ()` |
| 182 | `Ip5s.F84B` | func | `(i32) -> (i32)` |
| 183 | `Ip5s.xqOE` | func | `(i32 i32) -> (i32)` |
| 184 | `Ip5s.lG8r` | func | `(i32) -> ()` |
| 185 | `Ip5s.iu2B` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 186 | `Ip5s.K1iV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `Ip5s.bB8L` | func | `(i32 i32) -> ()` |
| 188 | `Ip5s.g9Y9` | func | `(i32 i32) -> ()` |
| 189 | `Ip5s.Lsat` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 190 | `Ip5s.zGPC` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `Ip5s.k8gn` | func | `(i32 f32) -> ()` |
| 192 | `Ip5s.GRKU` | func | `(i32 f32) -> ()` |
| 193 | `Ip5s.qWXj` | func | `(i32 i32) -> ()` |
| 194 | `Ip5s.DQyZ` | func | `(i32 i32) -> ()` |
| 195 | `Ip5s.Hcl8` | func | `(i32) -> (i32)` |
| 196 | `Ip5s.AC3s` | func | `(i32) -> (i32)` |
| 197 | `Ip5s.NThH` | func | `(i32) -> (i32)` |
| 198 | `Ip5s.lCPU` | func | `(i32) -> (i32)` |
| 199 | `Ip5s.LFhz` | func | `(i32 i32 i32) -> ()` |
| 200 | `Ip5s.N1T4` | func | `(i32 i32 i32) -> ()` |
| 201 | `Ip5s.G5rA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 202 | `Ip5s.WXxI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `Ip5s.RzuC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 204 | `Ip5s.ETzf` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 205 | `Ip5s.F9rb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `Ip5s.zWwV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `Ip5s.zPYv` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `Ip5s.dUky` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `Ip5s.CyWb` | func | `(i32) -> (i32)` |
| 210 | `Ip5s.ZcmR` | func | `(i32) -> (i32)` |
| 211 | `Ip5s.fTr0` | func | `(i32 i32 i32 i32) -> ()` |
| 212 | `Ip5s.hp0z` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `Ip5s.AUmv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 214 | `Ip5s.dO09` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 215 | `Ip5s.sMy7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `Ip5s.KhYW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `Ip5s.CC8V` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `Ip5s.tKjH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `Ip5s.GYMn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 220 | `Ip5s.YVoq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `Ip5s.IJ08` | func | `(i32 i32 i32) -> ()` |
| 222 | `Ip5s.EQpq` | func | `(i32 i32 i32) -> ()` |
| 223 | `Ip5s.FBwq` | func | `(i32 i32) -> ()` |
| 224 | `Ip5s.RUcc` | func | `(i32 i32) -> ()` |
| 225 | `Ip5s.MK5U` | func | `(i32 i32) -> ()` |
| 226 | `Ip5s.sZyu` | func | `(i32 i32) -> ()` |
| 227 | `Ip5s.VfvP` | func | `(i32 i32) -> ()` |
| 228 | `Ip5s.VapJ` | func | `(i32 i32) -> ()` |
| 229 | `Ip5s.ym9B` | func | `(i32 f32 f32) -> ()` |
| 230 | `Ip5s.MsvY` | func | `(i32 f32 f32) -> ()` |
| 231 | `Ip5s.kquG` | func | `(i32 i32) -> ()` |
| 232 | `Ip5s.wlzS` | func | `(i32 i32) -> ()` |
| 233 | `Ip5s.HW0B` | func | `(i32 i32 i32 f32) -> ()` |
| 234 | `Ip5s.cuN4` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `Ip5s.BobP` | func | `(i32 i32 i32) -> ()` |
| 236 | `Ip5s.z6yB` | func | `(i32) -> (i32)` |
| 237 | `Ip5s.NF2F` | func | `(i32) -> (i32)` |
| 238 | `Ip5s.jHeF` | func | `(i32 i32) -> ()` |
| 239 | `Ip5s.wkMl` | func | `(i32 i32) -> ()` |
| 240 | `Ip5s.nxb0` | func | `(i32 i32 i32 i32) -> (i32)` |
| 241 | `Ip5s.ylxP` | func | `(i32 i32 i32 i32) -> ()` |
| 242 | `Ip5s.nuqJ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 243 | `Ip5s.ty26` | func | `(i32 i32 i32) -> ()` |
| 244 | `Ip5s.yiiG` | func | `(i32 i32 i32) -> ()` |
| 245 | `Ip5s.MVNP` | func | `(i32 i32 i32) -> ()` |
| 246 | `Ip5s.oHol` | func | `(i32 i32 i32) -> ()` |
| 247 | `Ip5s.WfWb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 248 | `Ip5s.Y3ql` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `Ip5s.yEWt` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 250 | `Ip5s.ilj5` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `Ip5s.rGRR` | func | `(i32) -> (i32)` |
| 252 | `Ip5s.SSB6` | func | `(i32) -> (i32)` |
| 253 | `Ip5s.j73T` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `Ip5s.BuKw` | func | `(i32 i32) -> ()` |
| 255 | `Ip5s.NUmz` | func | `(i32 i32) -> ()` |
| 256 | `Ip5s.YwfZ` | func | `(i32 i32) -> (i32)` |
| 257 | `Ip5s.GR4y` | func | `(i32 i32) -> (i32)` |
| 258 | `Ip5s.z46k` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `Ip5s.ttxy` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `Ip5s.VXAj` | func | `(i32 i32) -> ()` |
| 261 | `Ip5s.aSOt` | func | `(i32 i32) -> ()` |
| 262 | `Ip5s.bWsg` | func | `(i32) -> (i32)` |
| 263 | `Ip5s.hsF7` | func | `(i32 i32 i32 i32) -> ()` |
| 264 | `Ip5s.O3Ih` | func | `(i32 i32 i32 f32) -> ()` |
| 265 | `Ip5s.Bk8g` | func | `(i32) -> ()` |
| 266 | `Ip5s.zhXk` | func | `(i32 i32) -> ()` |
| 267 | `Ip5s.Erwt` | func | `(i32 i32) -> ()` |
| 268 | `Ip5s.P2Ud` | func | `(i32 i32) -> ()` |
| 269 | `Ip5s.jjSR` | func | `(i32 i32) -> ()` |
| 270 | `Ip5s.DSSV` | func | `(i32 i32) -> ()` |
| 271 | `Ip5s.BrcR` | func | `(i32 i32) -> ()` |
| 272 | `Ip5s.E0Ey` | func | `(i32 i32) -> ()` |
| 273 | `Ip5s.LK8N` | func | `(i32 i32) -> ()` |
| 274 | `Ip5s.s49n` | func | `(i32) -> (i32)` |
| 275 | `Ip5s.oSX0` | func | `(i32) -> (i32)` |
| 276 | `Ip5s.VvQB` | func | `(i32) -> (i32)` |
| 277 | `Ip5s.OvLs` | func | `(i32) -> (i32)` |
| 278 | `Ip5s.tfWb` | func | `(i32 i32 i32 i32) -> ()` |
| 279 | `Ip5s.cr2F` | func | `(i32) -> ()` |
| 280 | `Ip5s.XwcD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `Ip5s.sKug` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `Ip5s.Ajg0` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `Ip5s.soBy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `Ip5s.f8mx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `Ip5s.XhSz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `Ip5s.g9NZ` | func | `(i32) -> (i32)` |
| 287 | `Ip5s.pm0P` | func | `(i32) -> (i32)` |
| 288 | `Ip5s.eZH2` | func | `(i32 i32) -> ()` |
| 289 | `Ip5s.my6u` | func | `(i32) -> ()` |
| 290 | `Ip5s.uFo4` | func | `(i32 i32) -> ()` |
| 291 | `Ip5s.NXVS` | func | `(i32) -> (i32)` |
| 292 | `Ip5s.YU2l` | func | `(i32 i32 i32 i32) -> ()` |
| 293 | `Ip5s.dz7Q` | func | `(i32 i32) -> (i32)` |
| 294 | `Ip5s.EIHO` | func | `(i32 i32) -> (i32)` |
| 295 | `Ip5s.UofW` | func | `(i32 i32) -> (i32)` |
| 296 | `Ip5s.Xi7I` | func | `(f64) -> (i32)` |
| 297 | `Ip5s.ykpD` | func | `(i32 i32) -> (i32)` |
| 298 | `Ip5s.JtdH` | func | `(i32 i32) -> (i32)` |
| 299 | `Ip5s.rWjx` | func | `(i32 i32) -> (i32)` |
| 300 | `Ip5s.x1n6` | func | `(i32 i32) -> (i32)` |
| 301 | `Ip5s.aM0d` | func | `(i32 i32) -> (i32)` |
| 302 | `Ip5s.xJDG` | func | `(i32 i32) -> (i32)` |
| 303 | `Ip5s.j22E` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `LiR2` | func | 3227 | `(i32 i32 i32) -> ()` |
| `zVPY` | func | 3170 | `(i32 i32) -> (i32 i32)` |
| `cP73` | func | 1394 | `(i32) -> ()` |
| `C1jt` | func | 2156 | `(i32 i32) -> ()` |
| `cXC4` | func | 2628 | `(i32) -> ()` |
| `fpQ0` | func | 805 | `(i32 i32 i32) -> (i32)` |
| `sSf8` | func | 1372 | `(i32 i32) -> (i32)` |
| `MlsN` | func | 1281 | `(i32 i32 i32 i32) -> (i32)` |
| `bgWo` | func | 1614 | `(i32 i32 i32) -> (i32)` |
| `i4PV` | func | 1917 | `() -> (i32)` |
| `FtoO` | func | 1984 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `JNnB` | func | 2716 | `(i32) -> ()` |
| `OvFg` | func | 2614 | `(i32) -> (i32)` |
| `TUlB` | func | 782 | `(i32 i32 i32 i32) -> (i32)` |
| `qm2V` | func | 2613 | `(i32) -> (i32)` |
| `qs82` | func | 1588 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `d4Qg` | func | 2093 | `(i32 i32) -> ()` |
| `pLUj` | func | 2926 | `(i32) -> (i32)` |
| `Xdqw` | func | 2611 | `(i32) -> (f64)` |
| `kwkn` | func | 3167 | `(i32 i32) -> (i32 i32)` |
| `lKqp` | func | 2465 | `(i32 i32) -> (i32)` |
| `b6ty` | func | 3179 | `(i32) -> (i32 i32)` |
| `jGKE` | func | 2620 | `(i32) -> (i32)` |
| `UDVJ` | func | 2737 | `() -> (i32)` |
| `SgfY` | func | 970 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `E6r3` | func | 1465 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `mFHU` | func | 2268 | `(i32 i32) -> (i32)` |
| `hbBl` | func | 1168 | `(i32 i32) -> (i32)` |
| `VtzN` | func | 1526 | `(i32) -> (i32)` |
| `IR6c` | func | 722 | `(i32 i32) -> (i32)` |
| `eHMQ` | func | 1602 | `(i32 f64) -> (f64)` |
| `YxjO` | func | 2650 | `(i32) -> (i32)` |
| `ItGo` | func | 2468 | `(i32 i32) -> (i32)` |
| `axcW` | func | 2950 | `(i32) -> (i32)` |
| `InlP` | func | 2960 | `(i32) -> ()` |
| `ijsR` | func | 2632 | `(i32 i32) -> ()` |
| `Q3Ab` | func | 2546 | `(i32) -> (i32)` |
| `sPxA` | func | 3184 | `(i32) -> (i32 i32)` |
| `upGw` | func | 2257 | `(i32 f64) -> (i32)` |
| `ecLC` | func | 1907 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `FjmO` | func | 1600 | `(i32 i32) -> (i32)` |
| `slr3` | func | 3181 | `(i32) -> (i32 i32)` |
| `C7aF` | func | 2597 | `(i32 i32) -> ()` |
| `k5JV` | func | 717 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `G4qn` | func | 3290 | `() -> ()` |
| `qu5e` | func | 789 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xscj` | func | 2651 | `(i32) -> (i32)` |
| `wFEI` | func | 3283 | `(i32 i32 i32) -> ()` |
| `ND7O` | func | 1634 | `(i32 i32 i32 i32) -> (i32)` |
| `rf4L` | func | 785 | `(i32) -> (i32)` |
| `hmW1` | func | 1599 | `(i32 i32) -> (i32)` |
| `qGSM` | func | 1398 | `(i32 i32) -> (i32)` |
| `Gubk` | func | 2816 | `(i32 i32) -> ()` |
| `w1yT` | func | 2414 | `(i32 i32) -> ()` |
| `bNmi` | func | 3165 | `(i32 i32) -> (i32 i32)` |
| `QbNC` | func | 958 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `kYUD` | func | 2630 | `(i32) -> (i32)` |
| `fM8v` | func | 2643 | `(i32 i32) -> (i32)` |
| `ja1F` | func | 2938 | `(i32) -> (i32)` |
| `eFdE` | func | 2618 | `(i32) -> (i32)` |
| `c8LH` | func | 2383 | `(i32 i32) -> ()` |
| `lvcv` | func | 2805 | `(i32 i32) -> ()` |
| `MIQr` | func | 1566 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `DL2M` | func | 1351 | `(i32) -> (i32)` |
| `oz9Z` | func | 1491 | `(i32 i32) -> (i32)` |
| `OFrV` | func | 1976 | `(i32 i32) -> (i32)` |
| `dutn` | func | 1234 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `AuXO` | func | 1715 | `(i32 i32 i32 i32) -> (i32)` |
| `IYw8` | func | 2615 | `(i32) -> (i32)` |
| `Badm` | func | 2121 | `(i32 f64) -> (i32)` |
| `f3ms` | func | 2641 | `(i32) -> (i32)` |
| `CZwp` | func | 602 | `(i32 i32 i32) -> (i32)` |
| `ncvg` | func | 1851 | `(i32 i32) -> (i32)` |
| `y200` | func | 3333 | `() -> (f64)` |
| `PqaQ` | func | 3160 | `(i32 i32 i32) -> (i32 i32)` |
| `IWHm` | func | 1287 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `gyrw` | func | 2736 | `(i32 i32) -> ()` |
| `dAoM` | func | 2487 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `dFCt` | func | 752 | `(i32 i32) -> (i32)` |
| `oq7c` | func | 1466 | `(i32 f64 f64) -> (i32)` |
| `H9fz` | func | 2505 | `(i32 i32) -> (i32)` |
| `fomy` | func | 3337 | `(i32) -> (i32)` |
| `WVz1` | func | 2325 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `i7tR` | func | 1748 | `(i32) -> ()` |
| `VUyy` | func | 1664 | `(i32 i32) -> (i32)` |
| `SXLC` | func | 454 | `(i32 f64 i32) -> (i32)` |
| `QBEk` | func | 1838 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sbDs` | func | 1787 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `exVB` | func | 2567 | `(i32) -> (i32)` |
| `YmDM` | func | 3362 | `() -> (i32)` |
| `T1Nf` | func | 2467 | `(i32 i32) -> (i32)` |
| `XhHT` | func | 3183 | `(i32) -> (i32 i32)` |
| `fF85` | func | 2633 | `(i32) -> (i32)` |
| `x0El` | func | 2918 | `(i32) -> (i32)` |
| `wPUy` | func | 1811 | `(i32) -> (i32)` |
| `aZrv` | func | 1992 | `(i32) -> ()` |
| `UKN7` | func | 3195 | `() -> (i32 i32)` |
| `uXeM` | func | 2055 | `(i32 i32 i32 i32) -> ()` |
| `ePLk` | func | 3169 | `(i32 i32) -> (i32 i32)` |
| `Jd52` | func | 2138 | `(i32 f64 f64 f64) -> (i32)` |
| `wqnR` | func | 3219 | `(i32 i32 i32 i32) -> ()` |
| `uVPg` | func | 2054 | `(i32) -> (i32)` |
| `rRNq` | global | 2 | `` |
| `CZNr` | func | 3133 | `(i32 i32 i32 i32) -> (i32)` |
| `Is5i` | func | 2616 | `(i32) -> (i32)` |
| `fz1E` | func | 3127 | `(i32 i32) -> (i32)` |
| `HRvm` | func | 743 | `(f64) -> (f64)` |
| `EKcR` | func | 2700 | `() -> (i32)` |
| `MEZ1` | func | 1280 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `uZJp` | func | 2652 | `(i32) -> (i32)` |
| `CjII` | func | 2384 | `(i32 f64) -> (i32)` |
| `E7aa` | func | 1576 | `(i32 i32) -> (i32)` |
| `Z5UZ` | func | 2516 | `(i32 i32 i32 i32) -> (i32)` |
| `iGeJ` | func | 3363 | `() -> (i32)` |
| `DweB` | func | 2466 | `(i32 i32) -> (i32)` |
| `ZEtE` | func | 1412 | `(i32 i32 i32) -> (i32)` |
| `PsAi` | func | 2642 | `(i32 i32) -> (i32)` |
| `nzum` | func | 706 | `(i32 i32) -> (i32)` |
| `VlCR` | func | 1676 | `(i32 i32) -> ()` |
| `EPa1` | func | 2619 | `(i32) -> (i32)` |
| `fe06` | func | 2627 | `(i32 i32) -> ()` |
| `HoHz` | func | 3196 | `() -> (i32 i32)` |
| `TdDV` | func | 936 | `(i32 i32) -> (i32)` |
| `jCD4` | func | 1966 | `(i32 i32) -> ()` |
| `ODbm` | func | 897 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `jn1n` | func | 1922 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `kIEP` | func | 3197 | `() -> (i32 i32)` |
| `RGyO` | func | 1522 | `() -> (i32)` |
| `JmAT` | func | 1471 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Cwwf` | func | 2612 | `(i32) -> (i32)` |
| `xWn8` | func | 1358 | `(i32) -> (i32)` |
| `bgo4` | global | 1 | `` |
| `B65m` | func | 3296 | `(i32) -> ()` |
| `G9LB` | func | 652 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mytB` | func | 3182 | `(i32) -> (i32 i32)` |
| `KGdp` | func | 2301 | `(i32 i32) -> (i32)` |
| `LUXa` | func | 1338 | `(i32 i32 i32) -> ()` |
| `Yze2` | func | 1331 | `(i32 i32 i32) -> (i32)` |
| `AOqh` | func | 3168 | `(i32 i32) -> (i32 i32)` |
| `i6xu` | func | 1680 | `(i32 f64 f64 f64) -> (i32)` |
| `MCVE` | func | 2442 | `(i32 i32 i32 i32) -> ()` |
| `Qn9R` | func | 1570 | `(i32 i32 i32 i32) -> (i32)` |
| `lT95` | func | 3180 | `(i32) -> (i32 i32)` |
| `q9lV` | func | 2686 | `(i32 i32) -> ()` |
| `aQfp` | func | 2183 | `(i32 i32) -> (i32)` |
| `H6o3` | func | 1938 | `(i32 i32 i32 i32) -> (i32)` |
| `dz3F` | func | 3166 | `(i32 i32) -> (i32 i32)` |
| `B39K` | func | 3108 | `() -> ()` |
| `trbV` | func | 1311 | `(i32 i32) -> (i32)` |
| `L7vG` | func | 1517 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `VNh9` | func | 2699 | `(i32) -> ()` |
| `GQDQ` | func | 2037 | `(i32) -> (i32)` |
| `fot7` | func | 1832 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `AsgD` | func | 1959 | `(i32 i32 f64 f64 f64) -> ()` |
| `YW5R` | func | 2598 | `(i32) -> (i32)` |
| `KumK` | func | 1548 | `(i32 i32 i32 i32) -> ()` |
| `vk15` | func | 2982 | `(i32) -> (i32)` |
| `eK82` | func | 3256 | `() -> (i32)` |
| `DwHu` | func | 3228 | `(i32 i32) -> ()` |
| `KMHy` | func | 935 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `AXki` | func | 3140 | `(i32 i32) -> ()` |
| `fhbO` | func | 2631 | `(i32) -> (i32)` |
| `BvpB` | func | 3171 | `(i32 i32) -> (i32 i32)` |
| `mPzc` | func | 1169 | `(i32 i32) -> ()` |
| `vuqy` | func | 2617 | `(i32) -> (i32)` |
| `NPxF` | func | 3289 | `(i32) -> ()` |
| `yjDe` | func | 3338 | `(i32) -> ()` |
| `JMLj` | func | 3159 | `(i32 i32 i32) -> (i32 i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 769 · max 769
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2734936, `i32` = i32.const 2735580

## Functions

- 3,070 bodies · 4,277,678 code bytes · avg 1.4 KB
- instruction scan: 3,070 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 159 |
| <= 64 bytes | 115 |
| <= 128 bytes | 259 |
| <= 256 bytes | 401 |
| <= 512 bytes | 717 |
| <= 1024 bytes | 610 |
| <= 2048 bytes | 448 |
| <= 4096 bytes | 191 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 34 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 194,748 | 88,452 | local.get×26050, i32.const×9849, i32.load×5607, local.set×4855, local.tee×4552 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 150 | 107,309 | 52,026 | local.get×14559, i32.const×6190, i32.add×3041, local.set×2946, i32.load×2858 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,466 | 21,356 | local.get×6228, i32.const×2821, local.set×1224, i32.add×1130, i32.load×1006 |
| 3 | `(i32 i32) -> ()` | 105 | 36,577 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,745 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1045 |
| 5 | `(i32 f64 i32 i32) -> ()` | 139 | 41,834 | 19,823 | local.get×5158, i32.const×2316, local.tee×1177, i32.add×1064, local.set×999 |
| 6 | `(i32 i32) -> ()` | 92 | 25,549 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> (i32)` | 77 | 18,924 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 26 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32) -> (i32)` | 151 | 24,592 | 11,335 | local.get×3331, i32.const×1188, local.set×634, i32.load×599, br_if×552 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 75 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 110 | 27,569 | 13,050 | local.get×3796, i32.const×1688, i32.load×857, local.set×787, i32.add×673 |
| 218 | `(i32 i32) -> ()` | 10 | 31,958 | 15,423 | local.get×5451, i32.load×1490, i32.const×1178, end×971, i32.add×877 |
| 235 | `(i32) -> ()` | 19 | 22,512 | 10,554 | local.get×2642, i32.load×1431, i32.const×1155, local.tee×969, end×828 |
| 765 | `(i32 i32 i32 i32) -> ()` | 73 | 31,251 | 14,677 | local.get×4321, i32.const×1833, i32.load×1038, i32.add×858, local.set×828 |
| 1672 | `(i32 i32) -> (i32)` | 180 | 53,454 | 19,331 | local.get×6422, i32.const×2532, i64.store×1860, i64.const×1049, i64.load×1026 |
| 2100 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2739 | `(i32 i32) -> ()` | 401 | 142,573 | 64,254 | local.get×18439, i32.const×8018, local.set×3832, i32.load×3146, end×2806 |
| 3019 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 3038 | `(i32 i32) -> ()` | 146 | 34,377 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
UV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZROUGHNESSREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLY
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 572,545 |
| `i32.const` | 239,738 |
| `local.tee` | 105,698 |
| `local.set` | 100,955 |
| `i32.load` | 99,767 |
| `i32.add` | 92,331 |
| `end` | 84,226 |
| `br_if` | 68,287 |
| `i32.store` | 49,260 |
| `block` | 39,305 |
| `i64.const` | 34,375 |
| `i64.store` | 33,902 |
| `if` | 32,412 |
| `call` | 31,328 |
| `i32.sub` | 26,077 |
| `i64.load` | 25,365 |
| `br` | 24,652 |
| `i32.eqz` | 20,766 |
| `select` | 18,010 |
| `i32.and` | 17,759 |
| `i32.shl` | 17,473 |
| `i32.ne` | 16,857 |
| `i32.load8_u` | 16,248 |
| `i32.eq` | 14,843 |
| `i32.store8` | 13,264 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,070/3,070 (degraded: 0)
