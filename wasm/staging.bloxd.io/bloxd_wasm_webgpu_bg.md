# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `wzxp2c.0107583b` · analyzed 2026-12-15T01:45:08+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.f89aeafde57c449100ef.wasm
> 6,038,716 bytes (5.8 MB) · sha256 `de6d6369c90d8911…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,978,854 → 6,038,716 bytes (+59,862)
- defined functions 3,307 → 3,329
- code bytes 4,606,113 → 4,645,645
- data bytes 1,321,436 → 1,341,449
- name-section module id `3c2197f25b51e8e1.13049` → `874a8e62faabc931.13100`
- export signatures: +1 × `(i32) -> (f64)`
- export identifiers rotated by the obfuscator: 1/176 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `fn vs_mesh_01c480b0073(@location(0) position: vec3f, @locati`
- removed embedded strings: `                                                            `; `  !!""##$$%%&&''(())**++,,--.#/#############################`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,329 / 397 |
| Exports / imports | 176 / 398 |
| Code bytes (function bodies) | 4,645,645 (4.4 MB) |
| Total local variables | 35,482 |
| Instructions (scanable bodies) | 2,174,462 |
| Data segments / bytes | 4,001 / 1,341,449 |
| Element segments / entries | 1 / 894 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `874a8e62faabc931.13100` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,653 | 190 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,393 | 3329 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,409 | 176 |
| 9 | element | 1,795 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,651,753 | 3329 |
| 11 | data | 1,373,827 | 4001 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `HZ5Z.SUpx` | memory | `[128..14648]` |
| 0 | `HZ5Z.bxPg` | func | `(i32) -> (i32)` |
| 1 | `HZ5Z.UpOA` | func | `(i32) -> (f64)` |
| 2 | `HZ5Z.gF4y` | func | `(i32) -> (i32)` |
| 3 | `HZ5Z.IrMj` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `HZ5Z.MGMd` | func | `(i32) -> (i32)` |
| 5 | `HZ5Z.fVfG` | func | `(i32) -> ()` |
| 6 | `HZ5Z.dqrY` | func | `(i32 i32) -> ()` |
| 7 | `HZ5Z.ZOne` | func | `(i32 i32) -> ()` |
| 8 | `HZ5Z.T0HW` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `HZ5Z.mW85` | func | `(i32 i32) -> (i32)` |
| 10 | `HZ5Z.LRY4` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `HZ5Z.vz3k` | func | `(i32 i32) -> (i32)` |
| 12 | `HZ5Z.pI1C` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `HZ5Z.X5C1` | func | `(i32) -> (i32)` |
| 14 | `HZ5Z.u0jI` | func | `(i32 i32) -> (i32)` |
| 15 | `HZ5Z.qj7w` | func | `(i32 i32) -> (i32)` |
| 16 | `HZ5Z.ZtON` | func | `(i32 i32) -> ()` |
| 17 | `HZ5Z.FTWO` | func | `(i32) -> (i32)` |
| 18 | `HZ5Z.MVYP` | func | `(i32) -> (i32)` |
| 19 | `HZ5Z.lmjN` | func | `(i32) -> (i32)` |
| 20 | `HZ5Z.fJJN` | func | `(i32 i32) -> (i32)` |
| 21 | `HZ5Z.Vdku` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `HZ5Z.XedC` | func | `(i32 i32 i32) -> ()` |
| 23 | `HZ5Z.KzAb` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `HZ5Z.CVjW` | func | `(i32) -> (i32)` |
| 25 | `HZ5Z.BV0f` | func | `(i32) -> (i32)` |
| 26 | `HZ5Z.fE6L` | func | `(i32) -> (i32)` |
| 27 | `HZ5Z.mCB2` | func | `(i32) -> (i32)` |
| 28 | `HZ5Z.pkuM` | func | `(i32) -> (i32)` |
| 29 | `HZ5Z.Nga8` | func | `(i32) -> (i32)` |
| 30 | `HZ5Z.Pe6y` | func | `() -> (i32)` |
| 31 | `HZ5Z.Znvv` | func | `(i32 i32 i32) -> ()` |
| 32 | `HZ5Z.yKBe` | func | `(i32 i32) -> (i32)` |
| 33 | `HZ5Z.JJeO` | func | `(i32) -> (i32)` |
| 34 | `HZ5Z.i1Po` | func | `(i32) -> (i32)` |
| 35 | `HZ5Z.k132` | func | `(i32) -> ()` |
| 36 | `HZ5Z.pYBI` | func | `(i32) -> (i32)` |
| 37 | `HZ5Z.kJLv` | func | `(i32) -> (i32)` |
| 38 | `HZ5Z.Asl0` | func | `(i32) -> ()` |
| 39 | `HZ5Z.RGP1` | func | `(i32 i32) -> (i32)` |
| 40 | `HZ5Z.doha` | func | `(i32 i32) -> ()` |
| 41 | `HZ5Z.Cnrm` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `HZ5Z.xrMy` | func | `(i32) -> ()` |
| 43 | `HZ5Z.Nasy` | func | `(i32) -> ()` |
| 44 | `HZ5Z.xlPR` | func | `() -> (i32)` |
| 45 | `HZ5Z.wg3N` | func | `(i32 i32) -> (i32)` |
| 46 | `HZ5Z.drvp` | func | `(i32 i32) -> (i32)` |
| 47 | `HZ5Z.bU7B` | func | `(i32) -> (i32)` |
| 48 | `HZ5Z.KY3m` | func | `(i32) -> (i32)` |
| 49 | `HZ5Z.NLqc` | func | `(i32) -> (i32)` |
| 50 | `HZ5Z.I1pV` | func | `(i32 i32) -> ()` |
| 51 | `HZ5Z.Rsm6` | func | `(i32) -> (i32)` |
| 52 | `HZ5Z.k2fD` | func | `(i32) -> ()` |
| 53 | `HZ5Z.Lcid` | func | `(i32 i32) -> (i32)` |
| 54 | `HZ5Z.Tfuu` | func | `(i32) -> (i32)` |
| 55 | `HZ5Z.BDiK` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `HZ5Z.Sdi7` | func | `(i32) -> (i32)` |
| 57 | `HZ5Z.pooQ` | func | `(i32 i32) -> ()` |
| 58 | `HZ5Z.ChXw` | func | `(i32 i32) -> (i32)` |
| 59 | `HZ5Z.w7Tf` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `HZ5Z.PeG9` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `HZ5Z.NApL` | func | `(i32) -> ()` |
| 62 | `HZ5Z.w9Uq` | func | `(i32 i32 i32) -> ()` |
| 63 | `HZ5Z.lj4x` | func | `(i32 i32) -> ()` |
| 64 | `HZ5Z.zWuA` | func | `(i32) -> (i32)` |
| 65 | `HZ5Z.yoQ1` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `HZ5Z.dkfv` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `HZ5Z.C35R` | func | `(i32) -> ()` |
| 68 | `HZ5Z.bGdn` | func | `(i32 i32 i32) -> ()` |
| 69 | `HZ5Z.dRZm` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `HZ5Z.nAXf` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `HZ5Z.QIEQ` | func | `(i32 i32 f64) -> ()` |
| 72 | `HZ5Z.b7xG` | func | `(i32) -> (i32)` |
| 73 | `HZ5Z.Sf2f` | func | `(i32 i32) -> ()` |
| 74 | `HZ5Z.Uh1z` | func | `(i32 i32 i32) -> ()` |
| 75 | `HZ5Z.aCUm` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `HZ5Z.oWhX` | func | `(i32 i32) -> ()` |
| 77 | `HZ5Z.DeiQ` | func | `(i32 i32 i32) -> ()` |
| 78 | `HZ5Z.WMi8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `HZ5Z.sbkT` | func | `(i32) -> ()` |
| 80 | `HZ5Z.FyxW` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `HZ5Z.hCbF` | func | `(i32 i32 i32) -> ()` |
| 82 | `HZ5Z.RaJP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `HZ5Z.OT3z` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `HZ5Z.oV3M` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `HZ5Z.u0EP` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `HZ5Z.SPg9` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `HZ5Z.v3to` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `HZ5Z.bhFb` | func | `(i32 i32 i32) -> ()` |
| 89 | `HZ5Z.fTwY` | func | `(i32) -> ()` |
| 90 | `HZ5Z.loab` | func | `(i32) -> (i32)` |
| 91 | `HZ5Z.RSHo` | func | `(i32 i32) -> (i32)` |
| 92 | `HZ5Z.ajCL` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `HZ5Z.V1Ec` | func | `(i32 i32 i32) -> ()` |
| 94 | `HZ5Z.F3df` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `HZ5Z.jSlf` | func | `() -> (f64)` |
| 96 | `HZ5Z.ZTLO` | func | `() -> (f64)` |
| 97 | `HZ5Z.VT2W` | func | `(i32 i32) -> ()` |
| 98 | `HZ5Z.L3Ci` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `HZ5Z.D5xO` | func | `(i32) -> (i32)` |
| 100 | `HZ5Z.RboN` | func | `(i32) -> (i32)` |
| 101 | `HZ5Z.NcLP` | func | `(i32) -> (i32)` |
| 102 | `HZ5Z.jys3` | func | `() -> (i32)` |
| 103 | `HZ5Z.AMTY` | func | `() -> (i32)` |
| 104 | `HZ5Z.mur0` | func | `() -> (i32)` |
| 105 | `HZ5Z.I4er` | func | `() -> (i32)` |
| 106 | `HZ5Z.lJU2` | func | `(i32 i32) -> (i32)` |
| 107 | `HZ5Z.O1Dr` | func | `(i32) -> ()` |
| 108 | `HZ5Z.FSmt` | func | `(i32 i32) -> (i32)` |
| 109 | `HZ5Z.i5Bw` | func | `(i32) -> (i32)` |
| 110 | `HZ5Z.a6qQ` | func | `() -> (f64)` |
| 111 | `HZ5Z.m6wn` | func | `(i32 i32) -> (i32)` |
| 112 | `HZ5Z.Ha3g` | func | `(i32) -> (i32)` |
| 113 | `HZ5Z.fLxY` | func | `(i32 i32) -> ()` |
| 114 | `HZ5Z.MbYn` | func | `(i32 i32) -> ()` |
| 115 | `HZ5Z.INUS` | func | `(i32 i32) -> ()` |
| 116 | `HZ5Z.dsHv` | func | `(i32 f32) -> ()` |
| 117 | `HZ5Z.MIWS` | func | `(i32 f32) -> ()` |
| 118 | `HZ5Z.MfzA` | func | `(i32 i32) -> ()` |
| 119 | `HZ5Z.bcM4` | func | `(i32 i32) -> ()` |
| 120 | `HZ5Z.Riyg` | func | `(i32 i32) -> ()` |
| 121 | `HZ5Z.xMRE` | func | `(i32 i32) -> ()` |
| 122 | `HZ5Z.CAib` | func | `(i32 i32 i32) -> ()` |
| 123 | `HZ5Z.Gwpe` | func | `(i32 i32) -> (i32)` |
| 124 | `HZ5Z.DMlR` | func | `(i32 i32) -> (i32)` |
| 125 | `HZ5Z.JhpK` | func | `(i32 i32) -> ()` |
| 126 | `HZ5Z.IoyD` | func | `(i32 i32) -> ()` |
| 127 | `HZ5Z.h7c2` | func | `(i32 i32) -> ()` |
| 128 | `HZ5Z.mI51` | func | `(i32 i32) -> ()` |
| 129 | `HZ5Z.Ou36` | func | `(i32 f64) -> ()` |
| 130 | `HZ5Z.cq2e` | func | `(i32 f64) -> ()` |
| 131 | `HZ5Z.KsQe` | func | `(i32 i32) -> ()` |
| 132 | `HZ5Z.uaif` | func | `(i32 i32 i32) -> ()` |
| 133 | `HZ5Z.xwdK` | func | `(i32 i32) -> ()` |
| 134 | `HZ5Z.lccU` | func | `(i32 i32) -> (i32)` |
| 135 | `HZ5Z.uPoP` | func | `(i32 i32 i32) -> ()` |
| 136 | `HZ5Z.vzNM` | func | `(i32 i32 i32) -> ()` |
| 137 | `HZ5Z.tQbZ` | func | `(i32 i32) -> (i32)` |
| 138 | `HZ5Z.bBYe` | func | `(i32 i32) -> (i32)` |
| 139 | `HZ5Z.nmBQ` | func | `(i32 i32 i32) -> ()` |
| 140 | `HZ5Z.P7Zw` | func | `(i32 i32 i32) -> ()` |
| 141 | `HZ5Z.XM7d` | func | `(i32 i32) -> (i32)` |
| 142 | `HZ5Z.uxtN` | func | `(i32) -> (i32)` |
| 143 | `HZ5Z.SvQc` | func | `(i32) -> (i32)` |
| 144 | `HZ5Z.XRnv` | func | `(i32 i32) -> ()` |
| 145 | `HZ5Z.R7ee` | func | `(i32 i32) -> ()` |
| 146 | `HZ5Z.P5RH` | func | `(i32 i32) -> ()` |
| 147 | `HZ5Z.mKdS` | func | `(i32 i32) -> ()` |
| 148 | `HZ5Z.op1r` | func | `(i32 i32) -> ()` |
| 149 | `HZ5Z.o19G` | func | `(i32 i32) -> ()` |
| 150 | `HZ5Z.kBRK` | func | `(i32 i32) -> ()` |
| 151 | `HZ5Z.H0Me` | func | `(i32 f64) -> ()` |
| 152 | `HZ5Z.TXs4` | func | `(i32 i32) -> ()` |
| 153 | `HZ5Z.IzSY` | func | `(i32 i32) -> ()` |
| 154 | `HZ5Z.puhe` | func | `(i32 i32) -> ()` |
| 155 | `HZ5Z.qUXJ` | func | `(i32 i32) -> ()` |
| 156 | `HZ5Z.xUff` | func | `(i32 i32) -> ()` |
| 157 | `HZ5Z.l9Ky` | func | `(i32 i32) -> ()` |
| 158 | `HZ5Z.sq8k` | func | `(i32 i32) -> ()` |
| 159 | `HZ5Z.Z9BF` | func | `(i32 i32) -> ()` |
| 160 | `HZ5Z.Bp8W` | func | `(i32 i32) -> ()` |
| 161 | `HZ5Z.OY5n` | func | `(i32 i32 i32) -> ()` |
| 162 | `HZ5Z.KmP6` | func | `(i32 i32 i32) -> ()` |
| 163 | `HZ5Z.lchr` | func | `(i32 i32) -> (i32)` |
| 164 | `HZ5Z.Pj2D` | func | `(i32 i32) -> ()` |
| 165 | `HZ5Z.nNvL` | func | `(i32 i32) -> ()` |
| 166 | `HZ5Z.RTTS` | func | `(i32 f64) -> ()` |
| 167 | `HZ5Z.No7H` | func | `(i32 i32) -> ()` |
| 168 | `HZ5Z.O6qS` | func | `(i32 i32) -> ()` |
| 169 | `HZ5Z.Jrdp` | func | `(i32 i32) -> ()` |
| 170 | `HZ5Z.Ss0a` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `HZ5Z.lrsa` | func | `(i32 i32) -> ()` |
| 172 | `HZ5Z.ujwi` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `HZ5Z.agdw` | func | `(i32 f64) -> ()` |
| 174 | `HZ5Z.Yq4v` | func | `(i32 f64) -> ()` |
| 175 | `HZ5Z.ImSP` | func | `(i32 f64) -> ()` |
| 176 | `HZ5Z.rwd9` | func | `(i32 f64) -> ()` |
| 177 | `HZ5Z.dtZM` | func | `(i32 i32) -> ()` |
| 178 | `HZ5Z.Kr7P` | func | `(i32 i32) -> ()` |
| 179 | `HZ5Z.kO17` | func | `(i32 i32) -> ()` |
| 180 | `HZ5Z.QO6S` | func | `(i32 i32) -> ()` |
| 181 | `HZ5Z.TYn9` | func | `(i32 i32) -> ()` |
| 182 | `HZ5Z.kfst` | func | `(i32 i32 i32) -> ()` |
| 183 | `HZ5Z.SjL9` | func | `(i32 i32) -> ()` |
| 184 | `HZ5Z.aKwN` | func | `(i32 f32) -> ()` |
| 185 | `HZ5Z.vRiV` | func | `(i32 i32) -> ()` |
| 186 | `HZ5Z.UpZp` | func | `(i32 i32) -> ()` |
| 187 | `HZ5Z.RRvx` | func | `(i32 i32) -> ()` |
| 188 | `HZ5Z.nx5H` | func | `(i32 i32) -> ()` |
| 189 | `HZ5Z.m8JA` | func | `(i32 i32) -> ()` |
| 190 | `HZ5Z.PuNi` | func | `(i32 i32) -> ()` |
| 191 | `HZ5Z.ZV7U` | func | `(i32 i32) -> ()` |
| 192 | `HZ5Z.CimV` | func | `(i32 i32) -> ()` |
| 193 | `HZ5Z.QwaS` | func | `(i32 i32) -> ()` |
| 194 | `HZ5Z.pN3h` | func | `(i32 i32) -> ()` |
| 195 | `HZ5Z.de1q` | func | `(i32 i32) -> ()` |
| 196 | `HZ5Z.r7Uf` | func | `(i32 i32) -> ()` |
| 197 | `HZ5Z.joCH` | func | `(i32 i32) -> (i32)` |
| 198 | `HZ5Z.GVxQ` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `HZ5Z.YqvH` | func | `(i32 i32) -> ()` |
| 200 | `HZ5Z.BxjE` | func | `(i32 i32 i32) -> ()` |
| 201 | `HZ5Z.g67x` | func | `(i32 i32) -> (i32)` |
| 202 | `HZ5Z.KVv2` | func | `(i32) -> (i32)` |
| 203 | `HZ5Z.fEX1` | func | `(i32 i32) -> ()` |
| 204 | `HZ5Z.kmMy` | func | `(i32 i32) -> ()` |
| 205 | `HZ5Z.nvEu` | func | `(i32 i32) -> ()` |
| 206 | `HZ5Z.MDDF` | func | `(i32 i32) -> ()` |
| 207 | `HZ5Z.zld4` | func | `(i32 i32) -> ()` |
| 208 | `HZ5Z.GrVb` | func | `(i32 i32) -> ()` |
| 209 | `HZ5Z.GaqL` | func | `(i32 i32) -> ()` |
| 210 | `HZ5Z.xJjV` | func | `(i32 i32) -> ()` |
| 211 | `HZ5Z.jR92` | func | `(i32) -> (i32)` |
| 212 | `HZ5Z.LCo9` | func | `(i32 i32 i32) -> ()` |
| 213 | `HZ5Z.GRUJ` | func | `(i32 i32) -> ()` |
| 214 | `HZ5Z.L7su` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `HZ5Z.lAFm` | func | `(i32 i32) -> ()` |
| 216 | `HZ5Z.YzYt` | func | `(i32) -> ()` |
| 217 | `HZ5Z.HXPo` | func | `(i32 i32) -> ()` |
| 218 | `HZ5Z.Hv1i` | func | `(i32) -> (i32)` |
| 219 | `HZ5Z.GKJm` | func | `(i32 i32 i32) -> ()` |
| 220 | `HZ5Z.zPxM` | func | `(i32 i32) -> ()` |
| 221 | `HZ5Z.rAD8` | func | `(i32 i32) -> ()` |
| 222 | `HZ5Z.SnjZ` | func | `(i32 i32) -> ()` |
| 223 | `HZ5Z.N3UB` | func | `(i32 i32) -> ()` |
| 224 | `HZ5Z.l29y` | func | `(i32 i32) -> (i32)` |
| 225 | `HZ5Z.WkwO` | func | `(i32 i32) -> ()` |
| 226 | `HZ5Z.gqqW` | func | `(i32 i32) -> ()` |
| 227 | `HZ5Z.z9Dq` | func | `(i32 i32) -> ()` |
| 228 | `HZ5Z.SG7I` | func | `(i32 i32) -> ()` |
| 229 | `HZ5Z.pYQe` | func | `(i32 i32) -> ()` |
| 230 | `HZ5Z.IQbZ` | func | `(i32 i32) -> ()` |
| 231 | `HZ5Z.j3A3` | func | `(i32 i32) -> ()` |
| 232 | `HZ5Z.wDgT` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `HZ5Z.lsu9` | func | `(i32) -> (i32)` |
| 234 | `HZ5Z.pTh4` | func | `(i32) -> ()` |
| 235 | `HZ5Z.xazp` | func | `(i32 f64) -> ()` |
| 236 | `HZ5Z.lDEr` | func | `(i32 i32) -> ()` |
| 237 | `HZ5Z.PAJ1` | func | `(i32 i32) -> ()` |
| 238 | `HZ5Z.FyOZ` | func | `(i32 i32 i32) -> ()` |
| 239 | `HZ5Z.iXCc` | func | `(i32 i32) -> (i32)` |
| 240 | `HZ5Z.qpM6` | func | `(i32 i32) -> ()` |
| 241 | `HZ5Z.wfmO` | func | `(i32 i32) -> ()` |
| 242 | `HZ5Z.oybk` | func | `(i32 i32) -> ()` |
| 243 | `HZ5Z.BmxZ` | func | `(i32 i32 i32) -> ()` |
| 244 | `HZ5Z.Lj9H` | func | `(i32 i32) -> ()` |
| 245 | `HZ5Z.jHGg` | func | `(i32 i32) -> ()` |
| 246 | `HZ5Z.TJ3y` | func | `(i32 i32) -> ()` |
| 247 | `HZ5Z.ivuc` | func | `(i32 i32 i32) -> ()` |
| 248 | `HZ5Z.CIDt` | func | `(i32 i32) -> ()` |
| 249 | `HZ5Z.M86x` | func | `(i32 i32) -> ()` |
| 250 | `HZ5Z.rpta` | func | `(i32 i32 i32) -> ()` |
| 251 | `HZ5Z.Pgtp` | func | `(i32 i32) -> (i32)` |
| 252 | `HZ5Z.rhSe` | func | `(i32 i32) -> ()` |
| 253 | `HZ5Z.M9S3` | func | `(i32 i32 i32) -> ()` |
| 254 | `HZ5Z.bUsp` | func | `(i32 i32) -> ()` |
| 255 | `HZ5Z.QdVF` | func | `(i32 f64) -> ()` |
| 256 | `HZ5Z.rRIr` | func | `(i32 i32) -> ()` |
| 257 | `HZ5Z.DmHG` | func | `(i32 f64) -> ()` |
| 258 | `HZ5Z.mFgX` | func | `(i32 i32 i32) -> ()` |
| 259 | `HZ5Z.dRlI` | func | `(i32 i32) -> ()` |
| 260 | `HZ5Z.Rj8f` | func | `(i32 i32 i32) -> ()` |
| 261 | `HZ5Z.HYRg` | func | `(i32 i32) -> ()` |
| 262 | `HZ5Z.iOhP` | func | `(i32 i32) -> ()` |
| 263 | `HZ5Z.ETIe` | func | `(i32 i32) -> ()` |
| 264 | `HZ5Z.K8TA` | func | `(i32 i32 i32) -> ()` |
| 265 | `HZ5Z.Frnt` | func | `(i32 i32) -> ()` |
| 266 | `HZ5Z.YswI` | func | `(i32 i32) -> ()` |
| 267 | `HZ5Z.Pbqj` | func | `(i32 i32) -> ()` |
| 268 | `HZ5Z.ocDz` | func | `(i32 i32) -> ()` |
| 269 | `HZ5Z.fKp5` | func | `(i32 f32) -> ()` |
| 270 | `HZ5Z.uDod` | func | `(i32 f32) -> ()` |
| 271 | `HZ5Z.KO1G` | func | `(i32 i32) -> ()` |
| 272 | `HZ5Z.uIcY` | func | `(i32 i32) -> ()` |
| 273 | `HZ5Z.s6K8` | func | `(i32 i32) -> ()` |
| 274 | `HZ5Z.iWU5` | func | `(i32 i32) -> ()` |
| 275 | `HZ5Z.kdqi` | func | `(i32 i32) -> ()` |
| 276 | `HZ5Z.idr5` | func | `(i32 i32) -> ()` |
| 277 | `HZ5Z.wpW9` | func | `(i32 i32) -> ()` |
| 278 | `HZ5Z.vPI3` | func | `(i32 i32) -> ()` |
| 279 | `HZ5Z.OWyw` | func | `(i32 i32) -> ()` |
| 280 | `HZ5Z.OZVJ` | func | `(i32 i32) -> ()` |
| 281 | `HZ5Z.spyg` | func | `(i32 i32) -> ()` |
| 282 | `HZ5Z.O4cl` | func | `(i32 i32) -> ()` |
| 283 | `HZ5Z.JAwG` | func | `(i32 i32) -> ()` |
| 284 | `HZ5Z.BDvg` | func | `(i32 i32) -> ()` |
| 285 | `HZ5Z.Zcm3` | func | `(i32 i32) -> ()` |
| 286 | `HZ5Z.QVy2` | func | `(i32 i32) -> ()` |
| 287 | `HZ5Z.NjF9` | func | `(i32 i32) -> ()` |
| 288 | `HZ5Z.Exyu` | func | `(i32 i32) -> ()` |
| 289 | `HZ5Z.RUjC` | func | `(i32 i32 i32) -> ()` |
| 290 | `HZ5Z.fkOd` | func | `(i32 i32 i32) -> ()` |
| 291 | `HZ5Z.Dvw8` | func | `(i32 i32) -> ()` |
| 292 | `HZ5Z.d4Rz` | func | `(i32 i32) -> ()` |
| 293 | `HZ5Z.YkkE` | func | `(i32 i32) -> ()` |
| 294 | `HZ5Z.puUu` | func | `(i32 i32) -> ()` |
| 295 | `HZ5Z.b7vb` | func | `(i32 i32) -> ()` |
| 296 | `HZ5Z.fjTQ` | func | `(i32 i32) -> ()` |
| 297 | `HZ5Z.Rgv6` | func | `(i32 i32) -> ()` |
| 298 | `HZ5Z.X9M5` | func | `(i32 i32) -> ()` |
| 299 | `HZ5Z.yXFo` | func | `(i32 i32) -> ()` |
| 300 | `HZ5Z.ejnL` | func | `(i32 i32) -> ()` |
| 301 | `HZ5Z.QKBJ` | func | `(i32 i32) -> ()` |
| 302 | `HZ5Z.C9NA` | func | `(i32 i32) -> (i32)` |
| 303 | `HZ5Z.liYF` | func | `(i32 i32) -> ()` |
| 304 | `HZ5Z.N4dK` | func | `(i32 i32 i32) -> ()` |
| 305 | `HZ5Z.Gatn` | func | `(i32 i32) -> ()` |
| 306 | `HZ5Z.dcMZ` | func | `(i32 i32) -> ()` |
| 307 | `HZ5Z.fVjZ` | func | `(i32 i32) -> ()` |
| 308 | `HZ5Z.nL8e` | func | `(i32 i32 i32) -> ()` |
| 309 | `HZ5Z.HXPO` | func | `(i32 i32) -> (i32)` |
| 310 | `HZ5Z.AYVa` | func | `(i32 i32 i32) -> ()` |
| 311 | `HZ5Z.pPfU` | func | `(i32 i32 i32) -> ()` |
| 312 | `HZ5Z.xfaD` | func | `(i32 i32) -> ()` |
| 313 | `HZ5Z.Qy14` | func | `(i32 i32) -> ()` |
| 314 | `HZ5Z.er68` | func | `(i32 i32) -> ()` |
| 315 | `HZ5Z.VaAT` | func | `(i32 i32) -> ()` |
| 316 | `HZ5Z.uPQH` | func | `(i32 i32) -> (i32)` |
| 317 | `HZ5Z.Xwu7` | func | `(i32) -> (i32)` |
| 318 | `HZ5Z.awSj` | func | `(i32) -> (i32)` |
| 319 | `HZ5Z.Lo9N` | func | `(i32) -> (i32)` |
| 320 | `HZ5Z.usjG` | func | `(i32) -> (i32)` |
| 321 | `HZ5Z.fbOO` | func | `(i32) -> (i32)` |
| 322 | `HZ5Z.QKj5` | func | `(i32) -> (i32)` |
| 323 | `HZ5Z.c9u5` | func | `(i32) -> (i32)` |
| 324 | `HZ5Z.yWmM` | func | `(i32) -> (i32)` |
| 325 | `HZ5Z.vUSv` | func | `(i32) -> (i32)` |
| 326 | `HZ5Z.Gdw5` | func | `(i32) -> (i32)` |
| 327 | `HZ5Z.Ylkn` | func | `(i32) -> (i32)` |
| 328 | `HZ5Z.dw73` | func | `(i32) -> (i32)` |
| 329 | `HZ5Z.GGPH` | func | `(i32) -> (i32)` |
| 330 | `HZ5Z.m4fA` | func | `(i32) -> (i32)` |
| 331 | `HZ5Z.gCfm` | func | `(i32) -> (f64)` |
| 332 | `HZ5Z.Ioiw` | func | `(i32) -> (f64)` |
| 333 | `HZ5Z.iJYJ` | func | `(i32) -> (i32)` |
| 334 | `HZ5Z.Hh5C` | func | `(i32) -> (f64)` |
| 335 | `HZ5Z.ZSiU` | func | `(i32) -> (i32)` |
| 336 | `HZ5Z.KtXg` | func | `(i32) -> (i32)` |
| 337 | `HZ5Z.UaBk` | func | `(i32) -> (i32)` |
| 338 | `HZ5Z.WzhC` | func | `(i32) -> (i32)` |
| 339 | `HZ5Z.uLMZ` | func | `(i32) -> (i32)` |
| 340 | `HZ5Z.awRX` | func | `(i32) -> (i32)` |
| 341 | `HZ5Z.iQPG` | func | `(i32) -> (i32)` |
| 342 | `HZ5Z.D6Br` | func | `(i32) -> (i32)` |
| 343 | `HZ5Z.W2aE` | func | `(i32) -> (i32)` |
| 344 | `HZ5Z.bjVS` | func | `(i32) -> (i32)` |
| 345 | `HZ5Z.Lbry` | func | `(i32) -> (i32)` |
| 346 | `HZ5Z.WcIr` | func | `(i32) -> (i32)` |
| 347 | `HZ5Z.h61W` | func | `(i32) -> (i32)` |
| 348 | `HZ5Z.hVYu` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `HZ5Z.lQbu` | func | `() -> (i32)` |
| 350 | `HZ5Z.YY18` | func | `(i32 i32) -> ()` |
| 351 | `HZ5Z.c87g` | func | `(i32 i32 i32) -> ()` |
| 352 | `HZ5Z.wiFQ` | func | `(i32 i32 i32) -> ()` |
| 353 | `HZ5Z.Q5rc` | func | `(i32 i32) -> (i32)` |
| 354 | `HZ5Z.BAwQ` | func | `(i32) -> (i32)` |
| 355 | `HZ5Z.m7Pt` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `HZ5Z.RlPz` | func | `(i32) -> ()` |
| 357 | `HZ5Z.nNDc` | func | `(i32) -> (i32)` |
| 358 | `HZ5Z.dAz0` | func | `(i32 i32) -> ()` |
| 359 | `HZ5Z.cAVB` | func | `(i32) -> (i32)` |
| 360 | `HZ5Z.Plif` | func | `(i32) -> (i32)` |
| 361 | `HZ5Z.z4e5` | func | `(i32) -> (i32)` |
| 362 | `HZ5Z.lZ9M` | func | `(i32) -> (i32)` |
| 363 | `HZ5Z.Fu99` | func | `(i32) -> (i32)` |
| 364 | `HZ5Z.nSG5` | func | `(i32 i32) -> ()` |
| 365 | `HZ5Z.tRSe` | func | `(i32 i32) -> ()` |
| 366 | `HZ5Z.h5vY` | func | `(i32 i32) -> ()` |
| 367 | `HZ5Z.brdb` | func | `(i32 i32) -> ()` |
| 368 | `HZ5Z.BMsv` | func | `(i32 i32) -> ()` |
| 369 | `HZ5Z.k8Ib` | func | `(i32 i32) -> ()` |
| 370 | `HZ5Z.gH83` | func | `(i32 i32) -> ()` |
| 371 | `HZ5Z.T7xN` | func | `(i32 i32 i32) -> ()` |
| 372 | `HZ5Z.ua5x` | func | `(i32 i32) -> ()` |
| 373 | `HZ5Z.sWxt` | func | `(i32 i32) -> (i32)` |
| 374 | `HZ5Z.IJ62` | func | `(i32) -> (i32)` |
| 375 | `HZ5Z.xMKs` | func | `(i32) -> (i32)` |
| 376 | `HZ5Z.uPPe` | func | `(i32 i32) -> ()` |
| 377 | `HZ5Z.BebO` | func | `(i32) -> (i32)` |
| 378 | `HZ5Z.ipWw` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `HZ5Z.y071` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `HZ5Z.TpEp` | func | `(i32 i32) -> ()` |
| 381 | `HZ5Z.Bwym` | func | `(i32) -> (i32)` |
| 382 | `HZ5Z.Xxtz` | func | `(i32) -> (i32)` |
| 383 | `HZ5Z.WYkW` | func | `(i32) -> (i32)` |
| 384 | `HZ5Z.vdi3` | func | `(i32) -> (i32)` |
| 385 | `HZ5Z.jkUw` | func | `(i32) -> (i32)` |
| 386 | `HZ5Z.iphc` | func | `(i32) -> (i32)` |
| 387 | `HZ5Z.IhEI` | func | `(i32 i32) -> ()` |
| 388 | `HZ5Z.MDAe` | func | `(i32 i32) -> (i32)` |
| 389 | `HZ5Z.C6QM` | func | `(i32 i32) -> (i32)` |
| 390 | `HZ5Z.gyzX` | func | `(i32 i32) -> (i32)` |
| 391 | `HZ5Z.JpEf` | func | `(i32 i32) -> (i32)` |
| 392 | `HZ5Z.IWtB` | func | `(i32 i32) -> (i32)` |
| 393 | `HZ5Z.P8MW` | func | `(i32 i32) -> (i32)` |
| 394 | `HZ5Z.yvVq` | func | `(f64) -> (i32)` |
| 395 | `HZ5Z.G0jh` | func | `(i32 i32) -> (i32)` |
| 396 | `HZ5Z.Diae` | func | `(i32 i32) -> (i32)` |

## Exports

176 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `bPb9` | func | 2642 | `(i32 i32) -> ()` |
| `jVcD` | func | 3561 | `(i32 i32 i32) -> ()` |
| `hvyC` | func | 2890 | `(i32) -> (i32)` |
| `jOoS` | func | 1496 | `(i32 i32 i32) -> (i32)` |
| `yp61` | func | 1797 | `(i32 f64) -> (f64)` |
| `o6DP` | func | 2675 | `(i32 i32) -> ()` |
| `rV9E` | func | 2935 | `(i32) -> (i32)` |
| `L4jt` | func | 3524 | `() -> (i32 i32)` |
| `RJvZ` | func | 1056 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ZloH` | func | 1755 | `(i32 i32 i32 i32) -> (i32)` |
| `m1MQ` | func | 1661 | `(i32 i32) -> (i32)` |
| `fwf5` | func | 896 | `(i32 i32 i32 i32) -> (i32)` |
| `aZf6` | func | 2770 | `(i32 i32) -> (i32)` |
| `OElN` | func | 827 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uyya` | func | 1747 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Uq8A` | func | 2963 | `(i32 i32) -> ()` |
| `Y3b0` | func | 3115 | `(i32 i32 i32) -> (i32)` |
| `pahc` | func | 1442 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `eQ5O` | func | 3684 | `(i32) -> (i32)` |
| `IroJ` | func | 3465 | `(i32 i32) -> ()` |
| `XbWg` | func | 3493 | `(i32 i32) -> (i32 i32)` |
| `xbQn` | func | 2514 | `(i32 i32) -> (i32)` |
| `doh7` | func | 1858 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lJWG` | func | 2576 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fC2F` | func | 1632 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `RVSg` | func | 2712 | `(i32 i32 i32 i32) -> ()` |
| `ECoY` | func | 2840 | `(i32) -> (i32)` |
| `OPd6` | func | 3000 | `(i32) -> ()` |
| `izRV` | func | 2896 | `(i32) -> (i32)` |
| `pNpj` | func | 2909 | `(i32) -> ()` |
| `uZ3v` | func | 3250 | `(i32) -> (i32)` |
| `Elsu` | func | 1795 | `(i32 i32) -> (i32)` |
| `osTu` | func | 1875 | `(i32 i32) -> (i32)` |
| `WJ0a` | func | 1476 | `(i32 i32 i32) -> ()` |
| `qBiY` | func | 3499 | `(i32 i32) -> (i32 i32)` |
| `p9u9` | func | 1582 | `(i32 i32 i32) -> (i32)` |
| `AvaT` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `FKEO` | func | 3112 | `(i32 i32) -> ()` |
| `IKfp` | func | 1325 | `(i32 i32) -> (i32)` |
| `u2np` | func | 2734 | `(i32 i32) -> (i32)` |
| `epNm` | func | 3509 | `(i32) -> (i32 i32)` |
| `aah5` | func | 2550 | `(i32 i32) -> (i32)` |
| `oOXI` | func | 1568 | `(i32 i32) -> (i32)` |
| `xY6m` | func | 3559 | `(i32 i32 i32) -> (i32)` |
| `DqIn` | func | 770 | `(i32 i32) -> (i32)` |
| `nPIA` | func | 1892 | `(i32 f64 f64 f64) -> (i32)` |
| `LtLq` | func | 2895 | `(i32) -> (i32)` |
| `Wud9` | func | 3459 | `(i32 i32 i32 i32) -> (i32)` |
| `kBz9` | func | 1031 | `(i32 i32) -> (i32)` |
| `DUEW` | func | 2197 | `(i32 i32 f64 f64 f64) -> ()` |
| `UZJX` | func | 3507 | `(i32) -> (i32 i32)` |
| `NRjZ` | func | 1703 | `() -> (i32)` |
| `iZ54` | func | 1945 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aSuo` | func | 2934 | `(i32) -> (i32)` |
| `w6bB` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `s7Op` | func | 3587 | `() -> (i32)` |
| `BBsX` | func | 2643 | `(i32 f64) -> (i32)` |
| `GbPE` | func | 3484 | `(i32 i32 i32) -> (i32 i32)` |
| `mlG4` | func | 1565 | `(i32) -> ()` |
| `YbLi` | func | 2429 | `(i32 i32) -> (i32)` |
| `Xbac` | global | 1 | `` |
| `w8as` | func | 3685 | `(i32) -> ()` |
| `fDfg` | func | 1639 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `wEz5` | func | 2406 | `(i32 i32) -> ()` |
| `zuqJ` | func | 3510 | `(i32) -> (i32 i32)` |
| `RDpM` | func | 2384 | `(i32 f64 f64 f64) -> (i32)` |
| `ibPq` | func | 3498 | `(i32 i32) -> (i32 i32)` |
| `OQfH` | func | 2171 | `(i32 i32 i32 i32) -> (i32)` |
| `s42T` | func | 1708 | `(i32) -> (i32)` |
| `ScD3` | func | 3723 | `(i32) -> ()` |
| `Tt8t` | func | 2340 | `(i32 i32) -> ()` |
| `HQft` | func | 1968 | `(i32) -> ()` |
| `M5Bw` | func | 3496 | `(i32 i32) -> (i32 i32)` |
| `TXLw` | func | 2737 | `(i32 i32) -> (i32)` |
| `axJN` | func | 2297 | `(i32) -> (i32)` |
| `bdnn` | func | 1934 | `(i32 i32 i32 i32) -> (i32)` |
| `ar2o` | func | 713 | `(i32 i32 i32) -> (i32)` |
| `kqL8` | func | 1326 | `(i32 i32) -> ()` |
| `YW65` | func | 2936 | `(i32 i32) -> ()` |
| `QKAY` | func | 3021 | `() -> (i32)` |
| `C7yC` | func | 2150 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `MJyy` | func | 3631 | `() -> ()` |
| `cIVe` | func | 2894 | `(i32) -> (i32)` |
| `Trjn` | func | 2735 | `(i32 i32) -> (i32)` |
| `zluU` | func | 3497 | `(i32 i32) -> (i32 i32)` |
| `MBHX` | func | 3629 | `(i32) -> ()` |
| `wKaP` | func | 2736 | `(i32 i32) -> (i32)` |
| `Czxq` | func | 3271 | `(i32) -> ()` |
| `KPCE` | func | 1794 | `(i32 i32) -> (i32)` |
| `vhvS` | func | 1057 | `(i32 i32) -> (i32)` |
| `E9z9` | func | 2891 | `(i32) -> (i32)` |
| `Yd7b` | func | 2910 | `(i32 i32 i32) -> (i32)` |
| `tjFG` | func | 2053 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NwHl` | func | 3525 | `() -> (i32 i32)` |
| `Qk6d` | func | 1888 | `(i32 i32) -> ()` |
| `S6uv` | func | 3708 | `(f64) -> (f64)` |
| `XKDa` | func | 2913 | `(i32) -> (i32)` |
| `nlzi` | func | 1761 | `(i32 i32) -> (i32)` |
| `b4we` | func | 1014 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `R3ZZ` | func | 2142 | `() -> (i32)` |
| `NASF` | func | 2078 | `(i32 i32) -> (i32)` |
| `NZn5` | func | 3495 | `(i32 i32) -> (i32 i32)` |
| `p592` | func | 2298 | `(i32 i32 i32 i32) -> ()` |
| `Vw4F` | func | 916 | `(i32 i32 i32) -> (i32)` |
| `yym2` | func | 3298 | `(i32) -> (i32)` |
| `Qi53` | func | 2924 | `(i32) -> (i32)` |
| `daqR` | func | 2216 | `(i32 i32) -> (i32)` |
| `ZhVY` | func | 2819 | `(i32) -> (i32)` |
| `pGNq` | func | 3494 | `(i32 i32) -> (i32 i32)` |
| `HUR9` | func | 2279 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `iUBa` | func | 2132 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qX7q` | func | 867 | `(i32 i32) -> (i32)` |
| `JmK3` | func | 2223 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `FCi1` | func | 2898 | `(i32) -> (i32)` |
| `hihs` | global | 2 | `` |
| `Deq4` | func | 2982 | `(i32) -> ()` |
| `kIBD` | func | 2897 | `(i32) -> (i32)` |
| `eF0U` | func | 3713 | `() -> (i32)` |
| `rJQK` | func | 1728 | `(i32 i32 i32 i32) -> ()` |
| `uPAv` | func | 1633 | `(i32 f64 f64) -> (i32)` |
| `ITo7` | func | 555 | `(i32 f64 i32) -> (i32)` |
| `ZX5M` | func | 2203 | `(i32 i32) -> ()` |
| `oxOY` | func | 3508 | `(i32) -> (i32 i32)` |
| `ZzJL` | func | 2889 | `(i32) -> (f64)` |
| `OtL4` | func | 3523 | `() -> (i32 i32)` |
| `fMkp` | func | 3020 | `(i32 i32) -> ()` |
| `AYUq` | func | 1807 | `(i32 i32 i32) -> (i32)` |
| `nMF1` | func | 1524 | `(i32) -> (i32)` |
| `BCSh` | func | 2787 | `(i32 i32 i32 i32) -> (i32)` |
| `HJYx` | func | 2912 | `(i32) -> (i32)` |
| `qqaN` | func | 1778 | `(i32 i32) -> (i32)` |
| `rJvW` | func | 3233 | `(i32) -> (i32)` |
| `GwmC` | func | 2875 | `(i32 i32) -> ()` |
| `sWh1` | func | 3261 | `(i32) -> (i32)` |
| `mLaa` | func | 816 | `(i32 i32) -> (i32)` |
| `zsfr` | func | 2478 | `(i32) -> (i32)` |
| `rXyW` | func | 2915 | `(i32) -> (i32)` |
| `JCIO` | func | 856 | `(i32) -> (i32)` |
| `U3Gu` | func | 1830 | `(i32 i32 i32 i32) -> (i32)` |
| `FH1O` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `kn6M` | func | 3511 | `(i32) -> (i32 i32)` |
| `LTIU` | func | 1538 | `(i32 i32) -> (i32)` |
| `yoEv` | func | 1443 | `(i32 i32 i32 i32) -> (i32)` |
| `CMVz` | func | 2795 | `(i32) -> (f64)` |
| `A7zO` | func | 2876 | `(i32) -> (i32)` |
| `e4yC` | func | 3550 | `(i32 i32 i32 i32) -> ()` |
| `WdSZ` | func | 1515 | `(i32) -> (i32)` |
| `qeZC` | func | 3097 | `(i32 i32) -> ()` |
| `tcD7` | func | 3226 | `(i32) -> (i32)` |
| `rKdD` | func | 3712 | `() -> (i32)` |
| `aXtM` | func | 2705 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `xB47` | func | 2933 | `(i32) -> (i32)` |
| `DdRM` | func | 1697 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `L7Ys` | func | 2893 | `(i32) -> (i32)` |
| `qbSy` | func | 2063 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CDq5` | func | 2012 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `CUCw` | func | 2908 | `(i32 i32) -> ()` |
| `Tto6` | func | 2925 | `(i32 i32) -> (i32)` |
| `rKsa` | func | 2502 | `(i32 f64) -> (i32)` |
| `G1bv` | func | 3506 | `(i32) -> (i32 i32)` |
| `WiON` | func | 3451 | `(i32 i32) -> (i32)` |
| `v0Qx` | func | 1108 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `N5fF` | func | 3679 | `() -> (f64)` |
| `sm3f` | func | 1078 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `V7Vq` | func | 3485 | `(i32 i32 i32) -> (i32 i32)` |
| `EwEb` | func | 2367 | `(i32 f64) -> (i32)` |
| `RRAj` | func | 2926 | `(i32 i32) -> (i32)` |
| `LlDF` | func | 3619 | `(i32 i32 i32) -> ()` |
| `gAJ8` | func | 2228 | `(i32) -> ()` |
| `pBqv` | func | 2892 | `(i32) -> (i32)` |
| `oUmW` | func | 1656 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `G98o` | func | 3430 | `() -> ()` |
| `pAYs` | func | 2914 | `(i32 i32) -> ()` |
| `SdAQ` | func | 902 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `epoo` | func | 2983 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 895 · max 895
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2557016, `i32` = i32.const 2557988

## Functions

- 3,329 bodies · 4,645,645 code bytes · avg 1.4 KB
- instruction scan: 3,329 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 182 |
| <= 64 bytes | 118 |
| <= 128 bytes | 292 |
| <= 256 bytes | 433 |
| <= 512 bytes | 768 |
| <= 1024 bytes | 683 |
| <= 2048 bytes | 472 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 109 |
| <= 16384 bytes | 38 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,241 | 90,156 | local.get×26553, i32.const×9929, i32.load×5681, local.set×4938, local.tee×4655 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 108,559 | 52,415 | local.get×14813, i32.const×6178, i32.add×3116, local.set×2977, i32.load×2908 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 181 | 102,223 | 45,463 | local.get×13706, i32.const×5597, local.set×2488, i32.load×2122, i32.add×2077 |
| 3 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 4 | `(i32 i32) -> ()` | 104 | 34,286 | 15,796 | local.get×4386, i32.const×1522, local.set×936, local.tee×840, i32.load×793 |
| 5 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,078 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 72 | 28,289 | 13,644 | local.get×3641, i32.const×1869, local.set×702, br_if×625, i32.load×578 |
| 8 | `(i32 i32) -> ()` | 92 | 25,544 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 21,806 | 10,327 | local.get×2500, i32.load×1212, i32.const×1098, local.tee×1028, end×775 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 13 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,529 | 9,202 | local.get×3411, i32.const×1069, i64.store×976, i32.store×710, i64.const×578 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 38 | `(i32 i32 i32 i32) -> (i32)` | 175 | 36,060 | 16,135 | local.get×4590, i32.const×1812, local.set×890, br_if×800, i32.load×792 |
| 55 | `(i32 i32 i32 i32 i32) -> ()` | 94 | 31,515 | 14,819 | local.get×4256, i32.const×2105, local.set×850, i32.add×849, i32.load×662 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 222 | `(i32 i32) -> ()` | 10 | 36,927 | 17,839 | local.get×6330, i32.load×1749, i32.const×1315, end×1133, i32.add×1009 |
| 245 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 813 | `(i32 i32 i32 i32) -> ()` | 73 | 31,282 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1039 | `(i32 i32) -> (i32)` | 70 | 24,976 | 9,927 | local.get×3031, i32.const×1247, i64.store×633, local.set×492, i32.load×441 |
| 1819 | `(i32 i32) -> (i32)` | 178 | 54,646 | 19,745 | local.get×6604, i32.const×2533, i64.store×1978, i64.const×1097, i64.load×1096 |
| 2268 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2966 | `(i32 i32) -> ()` | 404 | 144,253 | 64,823 | local.get×18594, i32.const×8104, local.set×3861, i32.load×3157, end×2814 |
| 3269 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3292 | `(i32 i32) -> ()` | 146 | 34,254 | 15,274 | local.get×4288, i32.const×1994, local.set×811, local.tee×743, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4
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
| `local.get` | 621,769 |
| `i32.const` | 262,329 |
| `local.tee` | 113,500 |
| `local.set` | 109,581 |
| `i32.load` | 105,414 |
| `i32.add` | 99,523 |
| `end` | 90,915 |
| `br_if` | 73,518 |
| `i32.store` | 52,904 |
| `block` | 42,520 |
| `i64.store` | 38,123 |
| `i64.const` | 36,119 |
| `call` | 34,990 |
| `if` | 34,929 |
| `i64.load` | 28,173 |
| `i32.sub` | 27,765 |
| `br` | 26,557 |
| `i32.eqz` | 22,193 |
| `select` | 19,886 |
| `i32.and` | 19,041 |
| `i32.load8_u` | 18,944 |
| `i32.ne` | 18,301 |
| `i32.shl` | 18,249 |
| `i32.eq` | 16,069 |
| `i32.store8` | 15,236 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,329/3,329 (degraded: 0)
