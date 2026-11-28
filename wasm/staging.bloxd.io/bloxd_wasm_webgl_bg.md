# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `75ii39.2d2d305d` · analyzed 2026-11-29T03:52:41+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.7077336d780129d07165.wasm
> 5,662,882 bytes (5.4 MB) · sha256 `707049ef4ab26f93…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `bfb7b95246256ec5.11124` → `c352443655ab3782.11124` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/167 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 2,979 / 300 |
| Exports / imports | 167 / 301 |
| Code bytes (function bodies) | 4,121,034 (3.9 MB) |
| Total local variables | 31,782 |
| Instructions (scanable bodies) | 1,932,562 |
| Data segments / bytes | 4,290 / 1,490,580 |
| Element segments / entries | 1 / 758 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `c352443655ab3782.11124` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,543 | 182 |
| 2 | import | 3,618 | 301 |
| 3 | function | 3,035 | 2979 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,337 | 167 |
| 9 | element | 1,523 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,126,505 | 2979 |
| 11 | data | 1,525,217 | 4290 |
| 0 | custom:name | 30 | — |

## Types

182 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

301 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `uHH2.tUs0` | memory | `[128..14648]` |
| 0 | `uHH2.Rhcy` | func | `(i32) -> (f64)` |
| 1 | `uHH2.Eyd8` | func | `() -> (i32)` |
| 2 | `uHH2.n9cQ` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `uHH2.BqNK` | func | `(i32) -> ()` |
| 4 | `uHH2.WyAh` | func | `(i32 i32) -> (i32)` |
| 5 | `uHH2.M1B7` | func | `(i32) -> (i32)` |
| 6 | `uHH2.ZG6V` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `uHH2.c2Rj` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `uHH2.sWMY` | func | `(i32) -> (i32)` |
| 9 | `uHH2.AruO` | func | `(i32 i32) -> ()` |
| 10 | `uHH2.lA0h` | func | `(i32 i32) -> ()` |
| 11 | `uHH2.usKM` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `uHH2.FVny` | func | `(i32 i32) -> (i32)` |
| 13 | `uHH2.CHPP` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `uHH2.lhT3` | func | `(i32) -> (i32)` |
| 15 | `uHH2.WwAY` | func | `(i32 i32) -> (i32)` |
| 16 | `uHH2.LNKL` | func | `(i32 i32) -> (i32)` |
| 17 | `uHH2.Hl3A` | func | `(i32 i32) -> ()` |
| 18 | `uHH2.DjrX` | func | `(i32) -> (i32)` |
| 19 | `uHH2.hjpZ` | func | `(i32) -> (i32)` |
| 20 | `uHH2.UBi4` | func | `(i32) -> (i32)` |
| 21 | `uHH2.Fch4` | func | `(i32) -> ()` |
| 22 | `uHH2.vhWH` | func | `(i32 i32) -> ()` |
| 23 | `uHH2.kVyh` | func | `(i32 i32) -> ()` |
| 24 | `uHH2.Gb0C` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `uHH2.mcNP` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `uHH2.KzOU` | func | `(i32) -> (i32)` |
| 27 | `uHH2.UQmE` | func | `(i32 i32) -> ()` |
| 28 | `uHH2.k2KX` | func | `(i32 i32) -> (i32)` |
| 29 | `uHH2.H0jC` | func | `(i32 i32 i32 i32) -> ()` |
| 30 | `uHH2.P0AD` | func | `(i32 i32) -> (i32)` |
| 31 | `uHH2.tGEO` | func | `(i32 i32 i32) -> (i32)` |
| 32 | `uHH2.hzTl` | func | `(i32) -> (i32)` |
| 33 | `uHH2.eBno` | func | `() -> (f64)` |
| 34 | `uHH2.FVaV` | func | `(i32 i32) -> ()` |
| 35 | `uHH2.rrfD` | func | `(i32) -> ()` |
| 36 | `uHH2.uRz6` | func | `(i32 i32 i32) -> (i32)` |
| 37 | `uHH2.btYu` | func | `(i32) -> (i32)` |
| 38 | `uHH2.L6mM` | func | `(i32) -> (i32)` |
| 39 | `uHH2.rGzE` | func | `(i32) -> (i32)` |
| 40 | `uHH2.PxP2` | func | `(i32 i32) -> (i32)` |
| 41 | `uHH2.kZKU` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `uHH2.q7Sg` | func | `(i32) -> (i32)` |
| 43 | `uHH2.uTTd` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `uHH2.EJ7d` | func | `(i32) -> (i32)` |
| 45 | `uHH2.rVvL` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `uHH2.I7Ck` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `uHH2.cIsf` | func | `(i32 i32 i32) -> ()` |
| 48 | `uHH2.tekf` | func | `(i32 i32 i32) -> ()` |
| 49 | `uHH2.hclc` | func | `(i32 i32 i32) -> ()` |
| 50 | `uHH2.Oxyo` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `uHH2.IoKy` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `uHH2.cv4d` | func | `(i32 i32) -> ()` |
| 53 | `uHH2.Eh9k` | func | `(i32 i32) -> ()` |
| 54 | `uHH2.RrPx` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `uHH2.JpGP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `uHH2.WwGO` | func | `(i32 f32 f32) -> ()` |
| 57 | `uHH2.Rogw` | func | `(i32 f32 f32) -> ()` |
| 58 | `uHH2.Pgnc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `uHH2.UYDp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `uHH2.Esxq` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `uHH2.mIpM` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `uHH2.c5uS` | func | `(i32 i32 i32) -> ()` |
| 63 | `uHH2.VklN` | func | `(i32 i32 i32) -> ()` |
| 64 | `uHH2.DjLD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `uHH2.Ob3l` | func | `(i32 i32 i32) -> ()` |
| 66 | `uHH2.Hwzg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `uHH2.BVrG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `uHH2.WhNN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `uHH2.YWBq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `uHH2.bwqI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `uHH2.IEpr` | func | `(i32) -> (i32)` |
| 72 | `uHH2.idag` | func | `(i32) -> ()` |
| 73 | `uHH2.iUoX` | func | `(i32) -> (i32)` |
| 74 | `uHH2.AEP0` | func | `(i32 i32) -> (i32)` |
| 75 | `uHH2.gGP0` | func | `(i32 i32 i32) -> (i32)` |
| 76 | `uHH2.BeD2` | func | `(i32 i32 i32) -> ()` |
| 77 | `uHH2.QJMY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 78 | `uHH2.SQyR` | func | `() -> (f64)` |
| 79 | `uHH2.Zckn` | func | `() -> (f64)` |
| 80 | `uHH2.dUeg` | func | `(i32 i32) -> ()` |
| 81 | `uHH2.FF5y` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 82 | `uHH2.Bd2X` | func | `(i32 i32 i32) -> (i32)` |
| 83 | `uHH2.DDsl` | func | `(i32 i32 i32) -> ()` |
| 84 | `uHH2.uGJv` | func | `(i32 i32 i32) -> ()` |
| 85 | `uHH2.yrXY` | func | `(i32 i32) -> ()` |
| 86 | `uHH2.qqcE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `uHH2.uzZd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `uHH2.csF2` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `uHH2.nv5W` | func | `(i32 i32) -> ()` |
| 90 | `uHH2.cOeh` | func | `(i32 i32) -> ()` |
| 91 | `uHH2.ZHIg` | func | `(i32) -> (i32)` |
| 92 | `uHH2.MImV` | func | `(i32 i32 i32) -> ()` |
| 93 | `uHH2.FG5I` | func | `(i32 i32 i32) -> ()` |
| 94 | `uHH2.zXp6` | func | `(i32) -> (i32)` |
| 95 | `uHH2.KXSS` | func | `(i32) -> (i32)` |
| 96 | `uHH2.dRbt` | func | `(i32 i32) -> ()` |
| 97 | `uHH2.XYGl` | func | `(i32 i32) -> ()` |
| 98 | `uHH2.W3ms` | func | `(i32 i32) -> ()` |
| 99 | `uHH2.xpyA` | func | `(i32 i32) -> ()` |
| 100 | `uHH2.e1sF` | func | `(i32 i32 i32) -> ()` |
| 101 | `uHH2.yHxK` | func | `(i32 i32 i32) -> ()` |
| 102 | `uHH2.rKDo` | func | `(i32 i32 f32) -> ()` |
| 103 | `uHH2.U28Q` | func | `(i32 i32 f32) -> ()` |
| 104 | `uHH2.iUzu` | func | `(i32 i32 i32) -> ()` |
| 105 | `uHH2.mWJ9` | func | `(i32 i32 f32 f32) -> ()` |
| 106 | `uHH2.Qd37` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `uHH2.VRmC` | func | `(i32 i32) -> ()` |
| 108 | `uHH2.ym7u` | func | `(i32 i32) -> ()` |
| 109 | `uHH2.r3un` | func | `(i32 i32) -> ()` |
| 110 | `uHH2.XXMa` | func | `(i32 i32) -> ()` |
| 111 | `uHH2.C6Ba` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `uHH2.TZIF` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 113 | `uHH2.kjFl` | func | `(i32 i32 i32) -> ()` |
| 114 | `uHH2.z26P` | func | `(i32 i32 i32) -> ()` |
| 115 | `uHH2.wfsW` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `uHH2.yDFx` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `uHH2.yPq8` | func | `(i32 i32) -> ()` |
| 118 | `uHH2.Dc3l` | func | `(i32 i32) -> ()` |
| 119 | `uHH2.a6KL` | func | `(i32 i32) -> (i32)` |
| 120 | `uHH2.Hh3x` | func | `(i32 i32) -> (i32)` |
| 121 | `uHH2.jJWs` | func | `(i32 i32) -> ()` |
| 122 | `uHH2.F0Hy` | func | `(i32 i32) -> ()` |
| 123 | `uHH2.foaZ` | func | `(i32) -> (i32)` |
| 124 | `uHH2.ueA2` | func | `(i32 i32) -> ()` |
| 125 | `uHH2.aEF6` | func | `(i32 i32) -> ()` |
| 126 | `uHH2.dUQn` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `uHH2.Pv1O` | func | `(i32 i32 i32) -> ()` |
| 128 | `uHH2.UEuN` | func | `(i32 i32 i32) -> ()` |
| 129 | `uHH2.DSS0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 130 | `uHH2.dSeW` | func | `(i32 i32) -> ()` |
| 131 | `uHH2.tTVI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 132 | `uHH2.WF6Z` | func | `(i32 i32 i32 i32) -> (i32)` |
| 133 | `uHH2.T2IZ` | func | `(i32 i32 i32) -> ()` |
| 134 | `uHH2.XzBN` | func | `(i32 i32 i32) -> ()` |
| 135 | `uHH2.kvGa` | func | `(i32) -> ()` |
| 136 | `uHH2.VBtM` | func | `(i32 i32 i32) -> (i32)` |
| 137 | `uHH2.u28M` | func | `(i32 i32 i32) -> ()` |
| 138 | `uHH2.pymh` | func | `(i32 i32 i32) -> (i32)` |
| 139 | `uHH2.fpHk` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `uHH2.BtjV` | func | `(i32 i32 i32) -> (i32)` |
| 141 | `uHH2.oDSD` | func | `(i32 i32) -> ()` |
| 142 | `uHH2.qI7v` | func | `(i32) -> (i32)` |
| 143 | `uHH2.kQAl` | func | `(i32 i32) -> ()` |
| 144 | `uHH2.Tlci` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 145 | `uHH2.ZzNl` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 146 | `uHH2.ZLjq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `uHH2.gR75` | func | `(i32 i32) -> ()` |
| 148 | `uHH2.UEa2` | func | `(i32 i32) -> ()` |
| 149 | `uHH2.RRdr` | func | `(i32 i32) -> ()` |
| 150 | `uHH2.oAXG` | func | `(i32 i32) -> ()` |
| 151 | `uHH2.ZZ1K` | func | `(i32) -> (i32)` |
| 152 | `uHH2.yEOC` | func | `(i32) -> (i32)` |
| 153 | `uHH2.mvDV` | func | `(i32) -> (i32)` |
| 154 | `uHH2.g1TX` | func | `(i32) -> (i32)` |
| 155 | `uHH2.OnoH` | func | `(i32) -> (i32)` |
| 156 | `uHH2.rMVi` | func | `(i32) -> (i32)` |
| 157 | `uHH2.KbVy` | func | `() -> (i32)` |
| 158 | `uHH2.fnJj` | func | `() -> (i32)` |
| 159 | `uHH2.EkEQ` | func | `() -> (i32)` |
| 160 | `uHH2.cJQZ` | func | `() -> (i32)` |
| 161 | `uHH2.xlgI` | func | `(i32 i32) -> (i32)` |
| 162 | `uHH2.m6ju` | func | `(i32) -> ()` |
| 163 | `uHH2.ebi5` | func | `(i32 i32) -> (i32)` |
| 164 | `uHH2.IM1l` | func | `(i32) -> (i32)` |
| 165 | `uHH2.yASf` | func | `(i32) -> (i32)` |
| 166 | `uHH2.M5MT` | func | `(i32) -> (i32)` |
| 167 | `uHH2.f5Pf` | func | `(i32) -> ()` |
| 168 | `uHH2.FvDq` | func | `(i32 i32 i32) -> (i32)` |
| 169 | `uHH2.FXjm` | func | `(i32) -> (i32)` |
| 170 | `uHH2.hQ9O` | func | `(i32) -> (i32)` |
| 171 | `uHH2.i6Cf` | func | `(i32 i32) -> (i32)` |
| 172 | `uHH2.DWQY` | func | `(i32) -> ()` |
| 173 | `uHH2.QMsl` | func | `() -> (i32)` |
| 174 | `uHH2.zj6i` | func | `(i32 i32) -> (i32)` |
| 175 | `uHH2.CINI` | func | `(i32 i32) -> ()` |
| 176 | `uHH2.omT9` | func | `(i32 i32) -> ()` |
| 177 | `uHH2.yhQU` | func | `(i32) -> (i32)` |
| 178 | `uHH2.xud4` | func | `(i32 i32) -> (i32)` |
| 179 | `uHH2.k2xS` | func | `(i32) -> ()` |
| 180 | `uHH2.j580` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 181 | `uHH2.fMlz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 182 | `uHH2.yHqU` | func | `(i32 i32) -> ()` |
| 183 | `uHH2.iOOt` | func | `(i32 i32) -> ()` |
| 184 | `uHH2.nRjm` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 185 | `uHH2.NgH3` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 186 | `uHH2.qkft` | func | `(i32 f32) -> ()` |
| 187 | `uHH2.eAvK` | func | `(i32 f32) -> ()` |
| 188 | `uHH2.z1t9` | func | `(i32 i32) -> ()` |
| 189 | `uHH2.Bfch` | func | `(i32 i32) -> ()` |
| 190 | `uHH2.Lk5U` | func | `(i32) -> (i32)` |
| 191 | `uHH2.UowP` | func | `(i32) -> (i32)` |
| 192 | `uHH2.C1SU` | func | `(i32) -> (i32)` |
| 193 | `uHH2.EgFi` | func | `(i32) -> (i32)` |
| 194 | `uHH2.B2nt` | func | `(i32 i32 i32) -> ()` |
| 195 | `uHH2.QiWN` | func | `(i32 i32 i32) -> ()` |
| 196 | `uHH2.R2H2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `uHH2.P6l8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 198 | `uHH2.dlDI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 199 | `uHH2.eGBm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `uHH2.llK4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 201 | `uHH2.KKaq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 202 | `uHH2.CePa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 203 | `uHH2.FWqk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 204 | `uHH2.eDWe` | func | `(i32) -> (i32)` |
| 205 | `uHH2.PjaY` | func | `(i32) -> (i32)` |
| 206 | `uHH2.dsB6` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `uHH2.BqPt` | func | `(i32 i32 i32 i32) -> ()` |
| 208 | `uHH2.keni` | func | `(i32 i32 i32 i32) -> ()` |
| 209 | `uHH2.Xx7h` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `uHH2.FoxQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `uHH2.JshQ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 212 | `uHH2.KYKP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `uHH2.nfcf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `uHH2.gzt7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `uHH2.XbXD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `uHH2.CgMu` | func | `(i32 i32 i32) -> ()` |
| 217 | `uHH2.kAn8` | func | `(i32 i32 i32) -> ()` |
| 218 | `uHH2.B5x3` | func | `(i32 i32) -> ()` |
| 219 | `uHH2.xsqu` | func | `(i32 i32) -> ()` |
| 220 | `uHH2.GgHl` | func | `(i32 i32) -> ()` |
| 221 | `uHH2.c4HA` | func | `(i32 i32) -> ()` |
| 222 | `uHH2.Z3LD` | func | `(i32 i32) -> ()` |
| 223 | `uHH2.dgB5` | func | `(i32 i32) -> ()` |
| 224 | `uHH2.JGrJ` | func | `(i32 f32 f32) -> ()` |
| 225 | `uHH2.LgeY` | func | `(i32 f32 f32) -> ()` |
| 226 | `uHH2.EUfa` | func | `(i32 i32) -> ()` |
| 227 | `uHH2.ivn9` | func | `(i32 i32) -> ()` |
| 228 | `uHH2.bcR5` | func | `(i32 i32 i32 f32) -> ()` |
| 229 | `uHH2.OcXW` | func | `(i32 i32 i32 f32) -> ()` |
| 230 | `uHH2.Kg0P` | func | `(i32 i32 i32) -> ()` |
| 231 | `uHH2.bUFL` | func | `(i32) -> (i32)` |
| 232 | `uHH2.bFxw` | func | `(i32) -> (i32)` |
| 233 | `uHH2.EGYR` | func | `(i32 i32) -> ()` |
| 234 | `uHH2.Toni` | func | `(i32 i32) -> ()` |
| 235 | `uHH2.yjJE` | func | `(i32 i32 i32 i32) -> (i32)` |
| 236 | `uHH2.swme` | func | `(i32 i32 i32 i32) -> ()` |
| 237 | `uHH2.DNc1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 238 | `uHH2.k8UM` | func | `(i32 i32 i32) -> ()` |
| 239 | `uHH2.kLLT` | func | `(i32 i32 i32) -> ()` |
| 240 | `uHH2.ZbWd` | func | `(i32 i32 i32) -> ()` |
| 241 | `uHH2.TER8` | func | `(i32 i32 i32) -> ()` |
| 242 | `uHH2.EQpL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 243 | `uHH2.AF6t` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 244 | `uHH2.h0ej` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 245 | `uHH2.tbIT` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 246 | `uHH2.Ar37` | func | `(i32) -> (i32)` |
| 247 | `uHH2.Ofjn` | func | `(i32) -> (i32)` |
| 248 | `uHH2.HkGh` | func | `(i32 i32 i32 i32) -> ()` |
| 249 | `uHH2.nMpq` | func | `(i32 i32) -> ()` |
| 250 | `uHH2.gaaI` | func | `(i32 i32) -> ()` |
| 251 | `uHH2.RbE4` | func | `(i32 i32) -> (i32)` |
| 252 | `uHH2.Tvyu` | func | `(i32 i32) -> (i32)` |
| 253 | `uHH2.xlYr` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `uHH2.TcFp` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `uHH2.t05B` | func | `(i32 i32) -> ()` |
| 256 | `uHH2.Y0Me` | func | `(i32 i32) -> ()` |
| 257 | `uHH2.p1hE` | func | `(i32) -> (i32)` |
| 258 | `uHH2.fxOG` | func | `(i32 i32 i32 i32) -> ()` |
| 259 | `uHH2.kddZ` | func | `(i32 i32 i32 f32) -> ()` |
| 260 | `uHH2.K557` | func | `(i32) -> ()` |
| 261 | `uHH2.rgiP` | func | `(i32 i32) -> ()` |
| 262 | `uHH2.Vzyi` | func | `(i32 i32) -> ()` |
| 263 | `uHH2.qA0I` | func | `(i32 i32) -> ()` |
| 264 | `uHH2.VPCH` | func | `(i32 i32) -> ()` |
| 265 | `uHH2.uZky` | func | `(i32 i32) -> ()` |
| 266 | `uHH2.VORV` | func | `(i32 i32) -> ()` |
| 267 | `uHH2.SPvM` | func | `(i32 i32) -> ()` |
| 268 | `uHH2.Y8Ri` | func | `(i32 i32) -> ()` |
| 269 | `uHH2.QBEU` | func | `(i32) -> (i32)` |
| 270 | `uHH2.jwhu` | func | `(i32) -> (i32)` |
| 271 | `uHH2.WtJQ` | func | `(i32) -> (i32)` |
| 272 | `uHH2.SOVs` | func | `(i32) -> (i32)` |
| 273 | `uHH2.BJdS` | func | `(i32 i32 i32 i32) -> ()` |
| 274 | `uHH2.EMbB` | func | `(i32) -> ()` |
| 275 | `uHH2.HBoB` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 276 | `uHH2.e850` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 277 | `uHH2.BGGe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `uHH2.J9zE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `uHH2.FaWO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `uHH2.IypY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 281 | `uHH2.wGkv` | func | `(i32) -> (i32)` |
| 282 | `uHH2.F1WW` | func | `(i32) -> (i32)` |
| 283 | `uHH2.fJH6` | func | `(i32) -> (i32)` |
| 284 | `uHH2.RMF0` | func | `(i32) -> (i32)` |
| 285 | `uHH2.SaDg` | func | `(i32 i32) -> ()` |
| 286 | `uHH2.h8Pz` | func | `(i32) -> ()` |
| 287 | `uHH2.IZsD` | func | `(i32 i32) -> ()` |
| 288 | `uHH2.FPHu` | func | `(i32) -> (i32)` |
| 289 | `uHH2.wX9e` | func | `(i32 i32) -> (i32)` |
| 290 | `uHH2.cz5B` | func | `(i32 i32) -> (i32)` |
| 291 | `uHH2.SONE` | func | `(i32 i32) -> (i32)` |
| 292 | `uHH2.QIfW` | func | `(f64) -> (i32)` |
| 293 | `uHH2.WRoz` | func | `(i32 i32) -> (i32)` |
| 294 | `uHH2.UGAJ` | func | `(i32 i32) -> (i32)` |
| 295 | `uHH2.h03q` | func | `(i32 i32) -> (i32)` |
| 296 | `uHH2.Rrtn` | func | `(i32 i32) -> (i32)` |
| 297 | `uHH2.XyKp` | func | `(i32 i32) -> (i32)` |
| 298 | `uHH2.PNbv` | func | `(i32 i32) -> (i32)` |
| 299 | `uHH2.Hb0p` | func | `(i32 i32) -> (i32)` |

## Exports

167 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `cS4X` | func | 2057 | `(i32 f64) -> (i32)` |
| `m8XQ` | func | 2610 | `(i32) -> ()` |
| `Duny` | func | 1446 | `(i32 i32) -> (i32)` |
| `zxfB` | func | 3164 | `() -> (i32)` |
| `sBjG` | func | 3127 | `(i32 i32 i32 i32) -> ()` |
| `mgwX` | func | 3104 | `() -> (i32 i32)` |
| `TH9o` | func | 2551 | `(i32) -> (i32)` |
| `tWio` | func | 3067 | `(i32 i32 i32) -> (i32 i32)` |
| `e2xT` | func | 3066 | `(i32 i32 i32) -> (i32 i32)` |
| `gVPh` | func | 1426 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pJSI` | func | 3244 | `(i32) -> ()` |
| `TUJZ` | func | 1859 | `() -> (i32)` |
| `Tf8S` | func | 1617 | `(i32 i32) -> (i32)` |
| `Z2L1` | func | 1357 | `(i32 i32) -> (i32)` |
| `NJl2` | func | 1354 | `(i32) -> ()` |
| `Ruis` | func | 2646 | `(i32 i32) -> ()` |
| `rNXz` | func | 1907 | `(i32 i32) -> ()` |
| `RSdL` | func | 1799 | `(i32 i32) -> (i32)` |
| `Qk09` | func | 1500 | `(i32 i32 i32 i32) -> ()` |
| `shrL` | func | 1864 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `ZEY7` | func | 3035 | `(i32 i32) -> (i32)` |
| `V5TT` | func | 2627 | `(i32) -> ()` |
| `CfyN` | func | 3267 | `() -> (i32)` |
| `isRL` | func | 1302 | `(i32 i32 i32) -> ()` |
| `VurR` | func | 1995 | `(i32) -> (i32)` |
| `Rv0F` | func | 3239 | `() -> (f64)` |
| `U76q` | func | 2306 | `(i32 i32) -> ()` |
| `psVJ` | func | 1524 | `(i32) -> (i32)` |
| `jig4` | func | 2597 | `(i32 i32) -> ()` |
| `qhuN` | func | 2478 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `n98m` | func | 1787 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `v86D` | func | 3077 | `(i32 i32) -> (i32 i32)` |
| `UGHh` | func | 1997 | `(i32 i32 i32 i32) -> ()` |
| `bUl2` | func | 2524 | `(i32) -> (i32)` |
| `hzLY` | func | 1554 | `(i32 i32) -> (i32)` |
| `xNRg` | func | 1701 | `(i32) -> ()` |
| `JXtr` | func | 3088 | `(i32) -> (i32 i32)` |
| `qLmj` | func | 3243 | `(i32) -> (i32)` |
| `eHwX` | func | 2860 | `(i32) -> (i32)` |
| `ndxL` | func | 3103 | `() -> (i32 i32)` |
| `xnrd` | func | 1899 | `(i32 i32 f64 f64 f64) -> ()` |
| `ElpY` | func | 1273 | `(i32 i32) -> (i32)` |
| `Vo1G` | func | 930 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `JPFl` | func | 3086 | `(i32) -> (i32 i32)` |
| `z5D4` | func | 909 | `(i32 i32) -> (i32)` |
| `YJzQ` | func | 2251 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JdGb` | func | 1518 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FKcv` | func | 777 | `(i32 i32 i32) -> (i32)` |
| `COLP` | func | 2197 | `(i32 i32) -> (i32)` |
| `WXxs` | func | 3074 | `(i32 i32) -> (i32 i32)` |
| `nzLM` | func | 1918 | `(i32 i32) -> (i32)` |
| `Mqc0` | func | 1879 | `(i32 i32 i32 i32) -> (i32)` |
| `x8xe` | func | 2542 | `(i32) -> (i32)` |
| `KBGv` | func | 2827 | `(i32) -> (i32)` |
| `O16i` | func | 1628 | `(i32 i32) -> ()` |
| `gbQC` | func | 1248 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `MZun` | func | 2541 | `(i32) -> (i32)` |
| `Qxot` | func | 2229 | `(i32 i32) -> (i32)` |
| `it1i` | func | 2553 | `(i32 i32) -> (i32)` |
| `qV0x` | func | 2031 | `(i32 i32) -> ()` |
| `xaR0` | func | 2539 | `(i32 i32) -> ()` |
| `Clw6` | func | 908 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `i4Iq` | func | 2508 | `(i32 i32) -> ()` |
| `V6U5` | func | 2391 | `(i32 i32) -> (i32)` |
| `bMQz` | func | 2075 | `(i32 f64 f64 f64) -> (i32)` |
| `N0nA` | func | 3090 | `(i32) -> (i32 i32)` |
| `DOjl` | func | 760 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `DIZm` | func | 1424 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `NuWJ` | func | 942 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `hCjd` | global | 1 | `` |
| `APx2` | func | 1925 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `E2N1` | func | 2522 | `(i32) -> (i32)` |
| `SjW2` | func | 2307 | `(i32 f64) -> (i32)` |
| `dTVP` | func | 3089 | `(i32) -> (i32 i32)` |
| `WEBC` | func | 3204 | `(i32) -> ()` |
| `OOrd` | func | 2543 | `(i32 i32) -> ()` |
| `EIqh` | func | 2388 | `(i32 i32) -> (i32)` |
| `Rn2X` | func | 712 | `(f64) -> (f64)` |
| `LAZY` | func | 3091 | `(i32) -> (i32 i32)` |
| `MCMY` | func | 2521 | `(i32) -> (f64)` |
| `hK1D` | func | 3087 | `(i32) -> (i32 i32)` |
| `gIAO` | func | 2611 | `() -> (i32)` |
| `SUZk` | func | 2562 | `(i32) -> (i32)` |
| `VNkW` | func | 2523 | `(i32) -> (i32)` |
| `T1fG` | func | 2531 | `(i32) -> (i32)` |
| `LuGv` | func | 1553 | `(i32 i32) -> (i32)` |
| `ktuV` | func | 720 | `(i32 i32) -> (i32)` |
| `T2ql` | func | 679 | `(i32 i32) -> (i32)` |
| `rKIY` | func | 582 | `(i32 i32 i32) -> (i32)` |
| `Tp7p` | func | 2337 | `(i32 i32) -> ()` |
| `J1U9` | func | 1530 | `(i32 i32) -> (i32)` |
| `TOdX` | func | 3072 | `(i32 i32) -> (i32 i32)` |
| `nohj` | func | 1295 | `(i32 i32 i32) -> (i32)` |
| `Drik` | func | 3136 | `(i32 i32) -> ()` |
| `CDQH` | func | 1523 | `(i32 i32 i32 i32) -> (i32)` |
| `X7ge` | func | 1542 | `(i32 i32) -> (i32)` |
| `f6I2` | func | 2116 | `(i32 i32) -> (i32)` |
| `zulD` | func | 1480 | `(i32) -> (i32)` |
| `v5xQ` | func | 2560 | `(i32) -> (i32)` |
| `qzQT` | func | 2528 | `(i32) -> ()` |
| `wFrk` | func | 1138 | `(i32 i32) -> ()` |
| `gMkK` | func | 2544 | `(i32) -> (i32)` |
| `FHz8` | func | 1741 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `M1gO` | func | 2434 | `(i32 i32 i32 i32) -> (i32)` |
| `mZXj` | func | 2525 | `(i32) -> (i32)` |
| `Dm94` | func | 1242 | `(i32 i32 i32 i32) -> (i32)` |
| `ysLy` | func | 3191 | `(i32 i32 i32) -> ()` |
| `IqA7` | func | 2647 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `XhQ4` | func | 2509 | `(i32) -> (i32)` |
| `Lfiq` | func | 1556 | `(i32 f64) -> (f64)` |
| `x1nQ` | func | 1781 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `If2U` | func | 1241 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `zNID` | func | 2364 | `(i32 i32 i32 i32) -> ()` |
| `l6ND` | func | 1669 | `(i32 i32 i32 i32) -> (i32)` |
| `jlDM` | func | 1321 | `(i32) -> (i32)` |
| `w58F` | func | 1933 | `(i32) -> ()` |
| `c8MA` | func | 3197 | `(i32) -> ()` |
| `lkYo` | func | 3075 | `(i32 i32) -> (i32 i32)` |
| `cld3` | func | 3076 | `(i32 i32) -> (i32 i32)` |
| `SgS4` | func | 689 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `k3cY` | func | 3268 | `() -> (i32)` |
| `Eivx` | func | 1425 | `(i32 f64 f64) -> (i32)` |
| `RGgz` | func | 3048 | `(i32 i32) -> ()` |
| `M0jz` | func | 2561 | `(i32) -> (i32)` |
| `w2tT` | func | 2715 | `(i32 i32) -> ()` |
| `jsQL` | func | 1197 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PySf` | func | 1977 | `(i32) -> (i32)` |
| `MORN` | global | 2 | `` |
| `zd9U` | func | 3073 | `(i32 i32) -> (i32 i32)` |
| `xtfE` | func | 2091 | `(i32 i32) -> ()` |
| `vZmo` | func | 3078 | `(i32 i32) -> (i32 i32)` |
| `r6fs` | func | 3102 | `() -> (i32 i32)` |
| `caX4` | func | 3135 | `(i32 i32 i32) -> ()` |
| `CeP1` | func | 2526 | `(i32) -> (i32)` |
| `IvjO` | func | 1137 | `(i32 i32) -> (i32)` |
| `Wgdn` | func | 2462 | `(i32) -> (i32)` |
| `qugK` | func | 2892 | `(i32) -> (i32)` |
| `VPtu` | func | 1477 | `() -> (i32)` |
| `Zgjv` | func | 1632 | `(i32 f64 f64 f64) -> (i32)` |
| `rJvA` | func | 752 | `(i32 i32 i32 i32) -> (i32)` |
| `cGLz` | func | 2527 | `(i32) -> (i32)` |
| `mwVT` | func | 1851 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wOLq` | func | 3016 | `() -> ()` |
| `pbpT` | func | 2552 | `(i32 i32) -> (i32)` |
| `NFGD` | func | 2834 | `(i32) -> (i32)` |
| `z7Lq` | func | 2530 | `(i32) -> (i32)` |
| `wJiI` | func | 1589 | `(i32 i32 i32 i32) -> (i32)` |
| `GUI5` | func | 2390 | `(i32 i32) -> (i32)` |
| `N4Nh` | func | 2423 | `(i32 i32) -> (i32)` |
| `aLgb` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `dSA0` | func | 1330 | `(i32 i32) -> (i32)` |
| `k5A7` | func | 1568 | `(i32 i32 i32) -> (i32)` |
| `HAOC` | func | 2529 | `(i32) -> (i32)` |
| `lpGV` | func | 3198 | `() -> ()` |
| `mVgl` | func | 2479 | `(i32) -> (i32)` |
| `XDKt` | func | 756 | `(i32) -> (i32)` |
| `hr5t` | func | 2727 | `(i32 i32) -> ()` |
| `uffD` | func | 2870 | `(i32) -> ()` |
| `yJQh` | func | 1371 | `(i32 i32 i32) -> (i32)` |
| `RmD6` | func | 1764 | `(i32) -> (i32)` |
| `GlKD` | func | 3041 | `(i32 i32 i32 i32) -> (i32)` |
| `bEOj` | func | 1472 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `Svvi` | func | 628 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Xj7y` | func | 694 | `(i32 i32) -> (i32)` |
| `Q2T2` | func | 2389 | `(i32 i32) -> (i32)` |
| `ndu6` | func | 2848 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 759 · max 759
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2708632, `i32` = i32.const 2709228

## Functions

- 2,979 bodies · 4,121,034 code bytes · avg 1.4 KB
- instruction scan: 2,979 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 156 |
| <= 64 bytes | 113 |
| <= 128 bytes | 261 |
| <= 256 bytes | 387 |
| <= 512 bytes | 686 |
| <= 1024 bytes | 597 |
| <= 2048 bytes | 434 |
| <= 4096 bytes | 184 |
| <= 8192 bytes | 94 |
| <= 16384 bytes | 32 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 218 | 195,091 | 88,356 | local.get×25977, i32.const×9822, i32.load×5552, local.set×4795, local.tee×4567 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 149 | 107,711 | 52,244 | local.get×14617, i32.const×6206, i32.add×3028, local.set×2958, i32.load×2876 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,466 | 21,356 | local.get×6228, i32.const×2821, local.set×1224, i32.add×1130, i32.load×1006 |
| 3 | `(i32 i32) -> ()` | 105 | 36,615 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 58 | 29,792 | 14,312 | local.get×4209, i32.const×1738, i32.load×1042, local.set×931, i32.add×820 |
| 5 | `(i32 i32) -> ()` | 90 | 26,046 | 12,563 | local.get×3702, i32.const×1379, local.set×779, i32.load×721, local.tee×698 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 9 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 11 | `(i32 i32 i32) -> (i32)` | 76 | 23,045 | 10,821 | local.get×2888, i32.const×1247, i32.load×812, local.set×501, end×465 |
| 12 | `(i32 i32 i32) -> (i32)` | 77 | 18,924 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 16 | `(i32 i32) -> ()` | 96 | 31,835 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 18 | `(i32) -> ()` | 78 | 20,103 | 9,357 | local.get×2592, i32.const×1114, i32.add×570, local.tee×513, local.set×503 |
| 24 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 35 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 71 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,605 | 13,066 | local.get×3810, i32.const×1687, i32.load×857, local.set×788, i32.add×672 |
| 204 | `(i32 i32) -> ()` | 10 | 30,134 | 14,535 | local.get×5127, i32.load×1394, i32.const×1130, end×911, i32.add×829 |
| 223 | `(i32) -> ()` | 19 | 23,308 | 10,931 | local.get×2739, i32.load×1499, i32.const×1189, local.tee×1013, end×857 |
| 739 | `(i32 i32) -> ()` | 139 | 42,975 | 20,266 | local.get×5275, i32.const×2347, local.tee×1198, i32.add×1066, local.set×1006 |
| 740 | `(i32 i32 i32 i32) -> ()` | 54 | 21,809 | 10,215 | local.get×2971, i32.const×1257, i32.load×778, i32.add×634, br_if×536 |
| 1618 | `(i32 i32) -> (i32)` | 182 | 55,130 | 19,838 | local.get×6600, i32.const×2596, i64.store×1935, i64.const×1087, i64.load×1068 |
| 2027 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2651 | `(i32 i32) -> ()` | 398 | 142,193 | 64,164 | local.get×18413, i32.const×8006, local.set×3828, i32.load×3150, end×2805 |
| 2930 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2948 | `(i32 i32) -> ()` | 143 | 33,660 | 15,072 | local.get×4234, i32.const×1988, local.set×803, local.tee×732, i32.add×689 |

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
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZROUG
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 551,420 |
| `i32.const` | 230,026 |
| `local.tee` | 102,511 |
| `i32.load` | 96,687 |
| `local.set` | 95,940 |
| `i32.add` | 88,975 |
| `end` | 80,930 |
| `br_if` | 65,770 |
| `i32.store` | 47,713 |
| `block` | 37,962 |
| `i64.const` | 33,323 |
| `i64.store` | 32,548 |
| `if` | 30,995 |
| `call` | 30,188 |
| `i32.sub` | 25,173 |
| `i64.load` | 24,235 |
| `br` | 23,555 |
| `i32.eqz` | 20,043 |
| `select` | 17,496 |
| `i32.shl` | 16,748 |
| `i32.and` | 16,570 |
| `i32.ne` | 16,182 |
| `i32.load8_u` | 15,293 |
| `i32.eq` | 14,142 |
| `i32.store8` | 12,809 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 2,979/2,979 (degraded: 0)
