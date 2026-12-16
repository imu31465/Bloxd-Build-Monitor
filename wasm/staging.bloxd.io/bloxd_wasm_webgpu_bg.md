# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `awn0ps.888c7eee` · analyzed 2026-12-17T02:47:01+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.9246ce630e2424388f55.wasm
> 6,110,773 bytes (5.8 MB) · sha256 `0741be0c4d90c45b…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,109,860 → 6,110,773 bytes (+913)
- code bytes 4,699,126 → 4,699,125
- data bytes 1,358,385 → 1,359,299
- name-section module id `c5463948ee993680.13160` → `42601841048dc563.13160` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/179 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,360 / 397 |
| Exports / imports | 179 / 398 |
| Code bytes (function bodies) | 4,699,125 (4.5 MB) |
| Total local variables | 35,811 |
| Instructions (scanable bodies) | 2,198,328 |
| Data segments / bytes | 4,076 / 1,359,299 |
| Element segments / entries | 1 / 896 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `42601841048dc563.13160` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,653 | 191 |
| 2 | import | 4,782 | 398 |
| 3 | function | 3,425 | 3360 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,433 | 179 |
| 9 | element | 1,799 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,705,292 | 3360 |
| 11 | data | 1,392,285 | 4076 |
| 0 | custom:name | 30 | — |

## Types

191 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

398 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `bO6b.E5Zp` | memory | `[128..14648]` |
| 0 | `bO6b.xbSz` | func | `(i32) -> (i32)` |
| 1 | `bO6b.mlwP` | func | `(i32) -> (f64)` |
| 2 | `bO6b.B5YR` | func | `(i32) -> (i32)` |
| 3 | `bO6b.ZFE3` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `bO6b.lI0j` | func | `(i32) -> (i32)` |
| 5 | `bO6b.kuNN` | func | `(i32) -> ()` |
| 6 | `bO6b.mBe5` | func | `(i32 i32) -> ()` |
| 7 | `bO6b.byTu` | func | `(i32 i32) -> ()` |
| 8 | `bO6b.Qqf2` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `bO6b.Bddb` | func | `(i32 i32) -> (i32)` |
| 10 | `bO6b.Wr5u` | func | `(i32 i32 i32 i32) -> (i32)` |
| 11 | `bO6b.zKYV` | func | `(i32 i32) -> (i32)` |
| 12 | `bO6b.M9nz` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 13 | `bO6b.ShFd` | func | `(i32) -> (i32)` |
| 14 | `bO6b.YYgV` | func | `(i32 i32) -> (i32)` |
| 15 | `bO6b.OTvg` | func | `(i32 i32) -> (i32)` |
| 16 | `bO6b.yyag` | func | `(i32 i32) -> ()` |
| 17 | `bO6b.Vzse` | func | `(i32) -> (i32)` |
| 18 | `bO6b.JcRc` | func | `(i32) -> (i32)` |
| 19 | `bO6b.BI6h` | func | `(i32) -> (i32)` |
| 20 | `bO6b.tMJx` | func | `(i32 i32) -> (i32)` |
| 21 | `bO6b.kR8J` | func | `(i32 i32 i32) -> (i32)` |
| 22 | `bO6b.ssQz` | func | `(i32 i32 i32) -> ()` |
| 23 | `bO6b.MTsP` | func | `(i32 i32 i32) -> (i32)` |
| 24 | `bO6b.RaAn` | func | `(i32) -> (i32)` |
| 25 | `bO6b.xs4h` | func | `(i32) -> (i32)` |
| 26 | `bO6b.a0MP` | func | `(i32) -> (i32)` |
| 27 | `bO6b.dFYu` | func | `(i32) -> (i32)` |
| 28 | `bO6b.DYpw` | func | `(i32) -> (i32)` |
| 29 | `bO6b.oO3X` | func | `(i32) -> (i32)` |
| 30 | `bO6b.N2pT` | func | `() -> (i32)` |
| 31 | `bO6b.TcHY` | func | `(i32 i32 i32) -> ()` |
| 32 | `bO6b.URYl` | func | `(i32 i32) -> (i32)` |
| 33 | `bO6b.MzXD` | func | `(i32) -> (i32)` |
| 34 | `bO6b.oNMf` | func | `(i32) -> (i32)` |
| 35 | `bO6b.ifBS` | func | `(i32) -> ()` |
| 36 | `bO6b.naiv` | func | `(i32) -> (i32)` |
| 37 | `bO6b.nE0w` | func | `(i32) -> (i32)` |
| 38 | `bO6b.bHeU` | func | `(i32) -> ()` |
| 39 | `bO6b.hKKa` | func | `(i32 i32) -> (i32)` |
| 40 | `bO6b.aWrV` | func | `(i32 i32) -> ()` |
| 41 | `bO6b.dJcv` | func | `(i32 i32 i32) -> (i32)` |
| 42 | `bO6b.zbPK` | func | `(i32) -> ()` |
| 43 | `bO6b.yKtn` | func | `(i32) -> ()` |
| 44 | `bO6b.Qdwb` | func | `() -> (i32)` |
| 45 | `bO6b.Zi9E` | func | `(i32 i32) -> (i32)` |
| 46 | `bO6b.Hn90` | func | `(i32 i32) -> (i32)` |
| 47 | `bO6b.Wv4J` | func | `(i32) -> (i32)` |
| 48 | `bO6b.vVhf` | func | `(i32) -> (i32)` |
| 49 | `bO6b.Nymd` | func | `(i32) -> (i32)` |
| 50 | `bO6b.gsQy` | func | `(i32 i32) -> ()` |
| 51 | `bO6b.gg1l` | func | `(i32) -> (i32)` |
| 52 | `bO6b.fxW1` | func | `(i32) -> ()` |
| 53 | `bO6b.zY1k` | func | `(i32 i32) -> (i32)` |
| 54 | `bO6b.rAAq` | func | `(i32) -> (i32)` |
| 55 | `bO6b.bdVK` | func | `(i32 i32 i32 i32) -> ()` |
| 56 | `bO6b.XA47` | func | `(i32) -> (i32)` |
| 57 | `bO6b.yl72` | func | `(i32 i32) -> ()` |
| 58 | `bO6b.HYgq` | func | `(i32 i32) -> (i32)` |
| 59 | `bO6b.MJ64` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `bO6b.Zfdr` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `bO6b.REve` | func | `(i32) -> ()` |
| 62 | `bO6b.FZgy` | func | `(i32 i32 i32) -> ()` |
| 63 | `bO6b.S0EQ` | func | `(i32 i32) -> ()` |
| 64 | `bO6b.WbpX` | func | `(i32) -> (i32)` |
| 65 | `bO6b.XlAu` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 66 | `bO6b.EYeJ` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 67 | `bO6b.gGTC` | func | `(i32) -> ()` |
| 68 | `bO6b.ZtO5` | func | `(i32 i32 i32) -> ()` |
| 69 | `bO6b.tFDh` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 70 | `bO6b.rNdY` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 71 | `bO6b.xbqT` | func | `(i32 i32 f64) -> ()` |
| 72 | `bO6b.qn79` | func | `(i32) -> (i32)` |
| 73 | `bO6b.sgn5` | func | `(i32 i32) -> ()` |
| 74 | `bO6b.ckVV` | func | `(i32 i32 i32) -> ()` |
| 75 | `bO6b.ouhw` | func | `(i32 i32 i32 i32) -> ()` |
| 76 | `bO6b.zlle` | func | `(i32 i32) -> ()` |
| 77 | `bO6b.ILC0` | func | `(i32 i32 i32) -> ()` |
| 78 | `bO6b.zoGX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 79 | `bO6b.FnB4` | func | `(i32) -> ()` |
| 80 | `bO6b.zQfC` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 81 | `bO6b.hXew` | func | `(i32 i32 i32) -> ()` |
| 82 | `bO6b.bY2t` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `bO6b.wtm5` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `bO6b.qG3a` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 85 | `bO6b.qZ4L` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 86 | `bO6b.hKIN` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `bO6b.wAZn` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 88 | `bO6b.SW11` | func | `(i32 i32 i32) -> ()` |
| 89 | `bO6b.WYUG` | func | `(i32) -> ()` |
| 90 | `bO6b.Hmv8` | func | `(i32) -> (i32)` |
| 91 | `bO6b.Toot` | func | `(i32 i32) -> (i32)` |
| 92 | `bO6b.uEpi` | func | `(i32 i32 i32) -> (i32)` |
| 93 | `bO6b.lgqt` | func | `(i32 i32 i32) -> ()` |
| 94 | `bO6b.I5Nq` | func | `(i32 i32 i32 i32) -> (i32)` |
| 95 | `bO6b.vflD` | func | `() -> (f64)` |
| 96 | `bO6b.e2Cw` | func | `() -> (f64)` |
| 97 | `bO6b.X8HH` | func | `(i32 i32) -> ()` |
| 98 | `bO6b.uUBb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 99 | `bO6b.bL0L` | func | `(i32) -> (i32)` |
| 100 | `bO6b.Dvoh` | func | `(i32) -> (i32)` |
| 101 | `bO6b.X0ft` | func | `(i32) -> (i32)` |
| 102 | `bO6b.m40F` | func | `() -> (i32)` |
| 103 | `bO6b.pc5s` | func | `() -> (i32)` |
| 104 | `bO6b.DRlv` | func | `() -> (i32)` |
| 105 | `bO6b.p68t` | func | `() -> (i32)` |
| 106 | `bO6b.EQUe` | func | `(i32 i32) -> (i32)` |
| 107 | `bO6b.strP` | func | `(i32) -> ()` |
| 108 | `bO6b.Ag0C` | func | `(i32 i32) -> (i32)` |
| 109 | `bO6b.jxzG` | func | `(i32) -> (i32)` |
| 110 | `bO6b.q0ic` | func | `() -> (f64)` |
| 111 | `bO6b.ul68` | func | `(i32 i32) -> (i32)` |
| 112 | `bO6b.SP2m` | func | `(i32) -> (i32)` |
| 113 | `bO6b.QG1K` | func | `(i32 i32) -> ()` |
| 114 | `bO6b.f3h8` | func | `(i32 i32) -> ()` |
| 115 | `bO6b.S2eG` | func | `(i32 i32) -> ()` |
| 116 | `bO6b.SLlI` | func | `(i32 f32) -> ()` |
| 117 | `bO6b.wEfJ` | func | `(i32 f32) -> ()` |
| 118 | `bO6b.iYIp` | func | `(i32 i32) -> ()` |
| 119 | `bO6b.BKKL` | func | `(i32 i32) -> ()` |
| 120 | `bO6b.waLs` | func | `(i32 i32) -> ()` |
| 121 | `bO6b.uNOf` | func | `(i32 i32) -> ()` |
| 122 | `bO6b.j6Qa` | func | `(i32 i32 i32) -> ()` |
| 123 | `bO6b.Rfcp` | func | `(i32 i32) -> (i32)` |
| 124 | `bO6b.wKrb` | func | `(i32 i32) -> (i32)` |
| 125 | `bO6b.WloI` | func | `(i32 i32) -> ()` |
| 126 | `bO6b.FhRF` | func | `(i32 i32) -> ()` |
| 127 | `bO6b.C0nD` | func | `(i32 i32) -> ()` |
| 128 | `bO6b.aJcb` | func | `(i32 i32) -> ()` |
| 129 | `bO6b.SHkZ` | func | `(i32 f64) -> ()` |
| 130 | `bO6b.aX3j` | func | `(i32 f64) -> ()` |
| 131 | `bO6b.Wm8d` | func | `(i32 i32) -> ()` |
| 132 | `bO6b.iBOt` | func | `(i32 i32 i32) -> ()` |
| 133 | `bO6b.XjdI` | func | `(i32 i32) -> ()` |
| 134 | `bO6b.VeKn` | func | `(i32 i32) -> (i32)` |
| 135 | `bO6b.Cgca` | func | `(i32 i32 i32) -> ()` |
| 136 | `bO6b.rcQD` | func | `(i32 i32 i32) -> ()` |
| 137 | `bO6b.u8aM` | func | `(i32 i32) -> (i32)` |
| 138 | `bO6b.IdUJ` | func | `(i32 i32) -> (i32)` |
| 139 | `bO6b.OJEU` | func | `(i32 i32 i32) -> ()` |
| 140 | `bO6b.sqZ8` | func | `(i32 i32 i32) -> ()` |
| 141 | `bO6b.AoNO` | func | `(i32 i32) -> (i32)` |
| 142 | `bO6b.mfXq` | func | `(i32) -> (i32)` |
| 143 | `bO6b.cnIF` | func | `(i32) -> (i32)` |
| 144 | `bO6b.asKJ` | func | `(i32 i32) -> ()` |
| 145 | `bO6b.MhMK` | func | `(i32 i32) -> ()` |
| 146 | `bO6b.cEAm` | func | `(i32 i32) -> ()` |
| 147 | `bO6b.ULrD` | func | `(i32 i32) -> ()` |
| 148 | `bO6b.RZ4o` | func | `(i32 i32) -> ()` |
| 149 | `bO6b.vNgW` | func | `(i32 i32) -> ()` |
| 150 | `bO6b.ecM1` | func | `(i32 i32) -> ()` |
| 151 | `bO6b.ahrJ` | func | `(i32 f64) -> ()` |
| 152 | `bO6b.wvj8` | func | `(i32 i32) -> ()` |
| 153 | `bO6b.IHDs` | func | `(i32 i32) -> ()` |
| 154 | `bO6b.JRJm` | func | `(i32 i32) -> ()` |
| 155 | `bO6b.K3RS` | func | `(i32 i32) -> ()` |
| 156 | `bO6b.PTiF` | func | `(i32 i32) -> ()` |
| 157 | `bO6b.gBvS` | func | `(i32 i32) -> ()` |
| 158 | `bO6b.vfqJ` | func | `(i32 i32) -> ()` |
| 159 | `bO6b.QHhR` | func | `(i32 i32) -> ()` |
| 160 | `bO6b.MxPO` | func | `(i32 i32) -> ()` |
| 161 | `bO6b.gmb6` | func | `(i32 i32 i32) -> ()` |
| 162 | `bO6b.qdC7` | func | `(i32 i32 i32) -> ()` |
| 163 | `bO6b.VITa` | func | `(i32 i32) -> (i32)` |
| 164 | `bO6b.sZBJ` | func | `(i32 i32) -> ()` |
| 165 | `bO6b.W8Kr` | func | `(i32 i32) -> ()` |
| 166 | `bO6b.UH3H` | func | `(i32 f64) -> ()` |
| 167 | `bO6b.FpKJ` | func | `(i32 i32) -> ()` |
| 168 | `bO6b.TpXn` | func | `(i32 i32) -> ()` |
| 169 | `bO6b.f0N5` | func | `(i32 i32) -> ()` |
| 170 | `bO6b.DNSn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 171 | `bO6b.APQ1` | func | `(i32 i32) -> ()` |
| 172 | `bO6b.Okwd` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 173 | `bO6b.Us1U` | func | `(i32 f64) -> ()` |
| 174 | `bO6b.fgp6` | func | `(i32 f64) -> ()` |
| 175 | `bO6b.pQfX` | func | `(i32 f64) -> ()` |
| 176 | `bO6b.FEi7` | func | `(i32 f64) -> ()` |
| 177 | `bO6b.aYHv` | func | `(i32 i32) -> ()` |
| 178 | `bO6b.GUTm` | func | `(i32 i32) -> ()` |
| 179 | `bO6b.m92a` | func | `(i32 i32) -> ()` |
| 180 | `bO6b.Haz4` | func | `(i32 i32) -> ()` |
| 181 | `bO6b.uJj7` | func | `(i32 i32) -> ()` |
| 182 | `bO6b.AIEU` | func | `(i32 i32 i32) -> ()` |
| 183 | `bO6b.T3Te` | func | `(i32 i32) -> ()` |
| 184 | `bO6b.zeUH` | func | `(i32 f32) -> ()` |
| 185 | `bO6b.pgcl` | func | `(i32 i32) -> ()` |
| 186 | `bO6b.MSX0` | func | `(i32 i32) -> ()` |
| 187 | `bO6b.mXmH` | func | `(i32 i32) -> ()` |
| 188 | `bO6b.q3lz` | func | `(i32 i32) -> ()` |
| 189 | `bO6b.wKun` | func | `(i32 i32) -> ()` |
| 190 | `bO6b.FsrH` | func | `(i32 i32) -> ()` |
| 191 | `bO6b.lTrk` | func | `(i32 i32) -> ()` |
| 192 | `bO6b.sW7H` | func | `(i32 i32) -> ()` |
| 193 | `bO6b.wMi3` | func | `(i32 i32) -> ()` |
| 194 | `bO6b.bq9K` | func | `(i32 i32) -> ()` |
| 195 | `bO6b.mVJn` | func | `(i32 i32) -> ()` |
| 196 | `bO6b.tsvM` | func | `(i32 i32) -> ()` |
| 197 | `bO6b.YDuG` | func | `(i32 i32) -> (i32)` |
| 198 | `bO6b.ftGk` | func | `(i32 i32 i32 i32) -> ()` |
| 199 | `bO6b.E4Gq` | func | `(i32 i32) -> ()` |
| 200 | `bO6b.Ktfd` | func | `(i32 i32 i32) -> ()` |
| 201 | `bO6b.JDp2` | func | `(i32 i32) -> (i32)` |
| 202 | `bO6b.HVr8` | func | `(i32) -> (i32)` |
| 203 | `bO6b.ClGo` | func | `(i32 i32) -> ()` |
| 204 | `bO6b.NYvK` | func | `(i32 i32) -> ()` |
| 205 | `bO6b.aF84` | func | `(i32 i32) -> ()` |
| 206 | `bO6b.qvjG` | func | `(i32 i32) -> ()` |
| 207 | `bO6b.YUx0` | func | `(i32 i32) -> ()` |
| 208 | `bO6b.McmE` | func | `(i32 i32) -> ()` |
| 209 | `bO6b.Ur87` | func | `(i32 i32) -> ()` |
| 210 | `bO6b.IK6O` | func | `(i32 i32) -> ()` |
| 211 | `bO6b.MjCa` | func | `(i32) -> (i32)` |
| 212 | `bO6b.TkjM` | func | `(i32 i32 i32) -> ()` |
| 213 | `bO6b.dopd` | func | `(i32 i32) -> ()` |
| 214 | `bO6b.RabY` | func | `(i32 i32 i32 i32) -> ()` |
| 215 | `bO6b.m7oG` | func | `(i32 i32) -> ()` |
| 216 | `bO6b.IM7x` | func | `(i32) -> ()` |
| 217 | `bO6b.OGgs` | func | `(i32 i32) -> ()` |
| 218 | `bO6b.Xs7J` | func | `(i32) -> (i32)` |
| 219 | `bO6b.I6B7` | func | `(i32 i32 i32) -> ()` |
| 220 | `bO6b.u0c9` | func | `(i32 i32) -> ()` |
| 221 | `bO6b.vVgp` | func | `(i32 i32) -> ()` |
| 222 | `bO6b.FZA9` | func | `(i32 i32) -> ()` |
| 223 | `bO6b.wS4N` | func | `(i32 i32) -> ()` |
| 224 | `bO6b.bjnW` | func | `(i32 i32) -> (i32)` |
| 225 | `bO6b.qgo1` | func | `(i32 i32) -> ()` |
| 226 | `bO6b.lakF` | func | `(i32 i32) -> ()` |
| 227 | `bO6b.VNvk` | func | `(i32 i32) -> ()` |
| 228 | `bO6b.Bzsy` | func | `(i32 i32) -> ()` |
| 229 | `bO6b.iji3` | func | `(i32 i32) -> ()` |
| 230 | `bO6b.jgIs` | func | `(i32 i32) -> ()` |
| 231 | `bO6b.Zd6m` | func | `(i32 i32) -> ()` |
| 232 | `bO6b.S9bf` | func | `(i32 i32 f64 f64) -> (i32)` |
| 233 | `bO6b.GQLm` | func | `(i32) -> (i32)` |
| 234 | `bO6b.fsQe` | func | `(i32) -> ()` |
| 235 | `bO6b.fgkF` | func | `(i32 f64) -> ()` |
| 236 | `bO6b.C3Hu` | func | `(i32 i32) -> ()` |
| 237 | `bO6b.Vyf7` | func | `(i32 i32) -> ()` |
| 238 | `bO6b.yYeD` | func | `(i32 i32 i32) -> ()` |
| 239 | `bO6b.hdc8` | func | `(i32 i32) -> (i32)` |
| 240 | `bO6b.HxGf` | func | `(i32 i32) -> ()` |
| 241 | `bO6b.tuXn` | func | `(i32 i32) -> ()` |
| 242 | `bO6b.FinM` | func | `(i32 i32) -> ()` |
| 243 | `bO6b.IeuE` | func | `(i32 i32 i32) -> ()` |
| 244 | `bO6b.i5gB` | func | `(i32 i32) -> ()` |
| 245 | `bO6b.lH6F` | func | `(i32 i32) -> ()` |
| 246 | `bO6b.dFDI` | func | `(i32 i32) -> ()` |
| 247 | `bO6b.Fm4h` | func | `(i32 i32 i32) -> ()` |
| 248 | `bO6b.Ljlv` | func | `(i32 i32) -> ()` |
| 249 | `bO6b.UDI5` | func | `(i32 i32) -> ()` |
| 250 | `bO6b.Vq1M` | func | `(i32 i32 i32) -> ()` |
| 251 | `bO6b.JkNp` | func | `(i32 i32) -> (i32)` |
| 252 | `bO6b.UPq8` | func | `(i32 i32) -> ()` |
| 253 | `bO6b.ruww` | func | `(i32 i32 i32) -> ()` |
| 254 | `bO6b.ukVe` | func | `(i32 i32) -> ()` |
| 255 | `bO6b.R4DY` | func | `(i32 f64) -> ()` |
| 256 | `bO6b.ncKX` | func | `(i32 i32) -> ()` |
| 257 | `bO6b.SkkI` | func | `(i32 f64) -> ()` |
| 258 | `bO6b.QXSY` | func | `(i32 i32 i32) -> ()` |
| 259 | `bO6b.vaL1` | func | `(i32 i32) -> ()` |
| 260 | `bO6b.c6Rp` | func | `(i32 i32 i32) -> ()` |
| 261 | `bO6b.FBil` | func | `(i32 i32) -> ()` |
| 262 | `bO6b.CRHO` | func | `(i32 i32) -> ()` |
| 263 | `bO6b.QUO5` | func | `(i32 i32) -> ()` |
| 264 | `bO6b.bXeT` | func | `(i32 i32 i32) -> ()` |
| 265 | `bO6b.och7` | func | `(i32 i32) -> ()` |
| 266 | `bO6b.nCr5` | func | `(i32 i32) -> ()` |
| 267 | `bO6b.FGLd` | func | `(i32 i32) -> ()` |
| 268 | `bO6b.Zc3e` | func | `(i32 i32) -> ()` |
| 269 | `bO6b.WEy1` | func | `(i32 f32) -> ()` |
| 270 | `bO6b.TYH1` | func | `(i32 f32) -> ()` |
| 271 | `bO6b.Sf22` | func | `(i32 i32) -> ()` |
| 272 | `bO6b.GEoQ` | func | `(i32 i32) -> ()` |
| 273 | `bO6b.Ef71` | func | `(i32 i32) -> ()` |
| 274 | `bO6b.YzJa` | func | `(i32 i32) -> ()` |
| 275 | `bO6b.q95G` | func | `(i32 i32) -> ()` |
| 276 | `bO6b.CynO` | func | `(i32 i32) -> ()` |
| 277 | `bO6b.YYaU` | func | `(i32 i32) -> ()` |
| 278 | `bO6b.Gfyc` | func | `(i32 i32) -> ()` |
| 279 | `bO6b.txs9` | func | `(i32 i32) -> ()` |
| 280 | `bO6b.puKM` | func | `(i32 i32) -> ()` |
| 281 | `bO6b.CDLT` | func | `(i32 i32) -> ()` |
| 282 | `bO6b.wK0o` | func | `(i32 i32) -> ()` |
| 283 | `bO6b.c38v` | func | `(i32 i32) -> ()` |
| 284 | `bO6b.b4G9` | func | `(i32 i32) -> ()` |
| 285 | `bO6b.tXAR` | func | `(i32 i32) -> ()` |
| 286 | `bO6b.pbk4` | func | `(i32 i32) -> ()` |
| 287 | `bO6b.kURP` | func | `(i32 i32) -> ()` |
| 288 | `bO6b.OixO` | func | `(i32 i32) -> ()` |
| 289 | `bO6b.bSj2` | func | `(i32 i32 i32) -> ()` |
| 290 | `bO6b.apYJ` | func | `(i32 i32 i32) -> ()` |
| 291 | `bO6b.T2qw` | func | `(i32 i32) -> ()` |
| 292 | `bO6b.NyQg` | func | `(i32 i32) -> ()` |
| 293 | `bO6b.QpMv` | func | `(i32 i32) -> ()` |
| 294 | `bO6b.oz5u` | func | `(i32 i32) -> ()` |
| 295 | `bO6b.TYx2` | func | `(i32 i32) -> ()` |
| 296 | `bO6b.jFHM` | func | `(i32 i32) -> ()` |
| 297 | `bO6b.RgxQ` | func | `(i32 i32) -> ()` |
| 298 | `bO6b.W2lf` | func | `(i32 i32) -> ()` |
| 299 | `bO6b.UpsC` | func | `(i32 i32) -> ()` |
| 300 | `bO6b.rJYA` | func | `(i32 i32) -> ()` |
| 301 | `bO6b.zHkp` | func | `(i32 i32) -> ()` |
| 302 | `bO6b.trUw` | func | `(i32 i32) -> (i32)` |
| 303 | `bO6b.d5Tp` | func | `(i32 i32) -> ()` |
| 304 | `bO6b.DeUN` | func | `(i32 i32 i32) -> ()` |
| 305 | `bO6b.ShkA` | func | `(i32 i32) -> ()` |
| 306 | `bO6b.DLJi` | func | `(i32 i32) -> ()` |
| 307 | `bO6b.YZbz` | func | `(i32 i32) -> ()` |
| 308 | `bO6b.AM8K` | func | `(i32 i32 i32) -> ()` |
| 309 | `bO6b.MLts` | func | `(i32 i32) -> (i32)` |
| 310 | `bO6b.DmHu` | func | `(i32 i32 i32) -> ()` |
| 311 | `bO6b.oMVz` | func | `(i32 i32 i32) -> ()` |
| 312 | `bO6b.p8qO` | func | `(i32 i32) -> ()` |
| 313 | `bO6b.WaeQ` | func | `(i32 i32) -> ()` |
| 314 | `bO6b.WuTC` | func | `(i32 i32) -> ()` |
| 315 | `bO6b.tTpL` | func | `(i32 i32) -> ()` |
| 316 | `bO6b.y3NE` | func | `(i32 i32) -> (i32)` |
| 317 | `bO6b.fNLS` | func | `(i32) -> (i32)` |
| 318 | `bO6b.wzKe` | func | `(i32) -> (i32)` |
| 319 | `bO6b.GGxX` | func | `(i32) -> (i32)` |
| 320 | `bO6b.wnmc` | func | `(i32) -> (i32)` |
| 321 | `bO6b.xlb7` | func | `(i32) -> (i32)` |
| 322 | `bO6b.AWAd` | func | `(i32) -> (i32)` |
| 323 | `bO6b.EAvS` | func | `(i32) -> (i32)` |
| 324 | `bO6b.VyG1` | func | `(i32) -> (i32)` |
| 325 | `bO6b.nKh1` | func | `(i32) -> (i32)` |
| 326 | `bO6b.ybtn` | func | `(i32) -> (i32)` |
| 327 | `bO6b.Umk8` | func | `(i32) -> (i32)` |
| 328 | `bO6b.E9N7` | func | `(i32) -> (i32)` |
| 329 | `bO6b.pNNd` | func | `(i32) -> (i32)` |
| 330 | `bO6b.ur0Y` | func | `(i32) -> (i32)` |
| 331 | `bO6b.K30e` | func | `(i32) -> (f64)` |
| 332 | `bO6b.HLK4` | func | `(i32) -> (f64)` |
| 333 | `bO6b.MHlJ` | func | `(i32) -> (i32)` |
| 334 | `bO6b.mXZe` | func | `(i32) -> (f64)` |
| 335 | `bO6b.Jb6V` | func | `(i32) -> (i32)` |
| 336 | `bO6b.E56F` | func | `(i32) -> (i32)` |
| 337 | `bO6b.IjbH` | func | `(i32) -> (i32)` |
| 338 | `bO6b.kAbI` | func | `(i32) -> (i32)` |
| 339 | `bO6b.s9el` | func | `(i32) -> (i32)` |
| 340 | `bO6b.CZDf` | func | `(i32) -> (i32)` |
| 341 | `bO6b.T1z6` | func | `(i32) -> (i32)` |
| 342 | `bO6b.S9BK` | func | `(i32) -> (i32)` |
| 343 | `bO6b.qgyr` | func | `(i32) -> (i32)` |
| 344 | `bO6b.cgpL` | func | `(i32) -> (i32)` |
| 345 | `bO6b.U7rN` | func | `(i32) -> (i32)` |
| 346 | `bO6b.qWDd` | func | `(i32) -> (i32)` |
| 347 | `bO6b.A6gb` | func | `(i32) -> (i32)` |
| 348 | `bO6b.mkkv` | func | `(i32 i32 i32) -> (i32)` |
| 349 | `bO6b.aLFc` | func | `() -> (i32)` |
| 350 | `bO6b.ktFA` | func | `(i32 i32) -> ()` |
| 351 | `bO6b.A4HL` | func | `(i32 i32 i32) -> ()` |
| 352 | `bO6b.PgjP` | func | `(i32 i32 i32) -> ()` |
| 353 | `bO6b.UHKK` | func | `(i32 i32) -> (i32)` |
| 354 | `bO6b.y6rQ` | func | `(i32) -> (i32)` |
| 355 | `bO6b.yJY6` | func | `(i32 i32 i32) -> (i32)` |
| 356 | `bO6b.HtPf` | func | `(i32) -> ()` |
| 357 | `bO6b.VfO2` | func | `(i32) -> (i32)` |
| 358 | `bO6b.rSye` | func | `(i32 i32) -> ()` |
| 359 | `bO6b.npTF` | func | `(i32) -> (i32)` |
| 360 | `bO6b.wV2g` | func | `(i32) -> (i32)` |
| 361 | `bO6b.oBjy` | func | `(i32) -> (i32)` |
| 362 | `bO6b.DmWF` | func | `(i32) -> (i32)` |
| 363 | `bO6b.AnFz` | func | `(i32) -> (i32)` |
| 364 | `bO6b.qerP` | func | `(i32 i32) -> ()` |
| 365 | `bO6b.D6li` | func | `(i32 i32) -> ()` |
| 366 | `bO6b.bSfq` | func | `(i32 i32) -> ()` |
| 367 | `bO6b.c8jP` | func | `(i32 i32) -> ()` |
| 368 | `bO6b.JAcx` | func | `(i32 i32) -> ()` |
| 369 | `bO6b.G6Sf` | func | `(i32 i32) -> ()` |
| 370 | `bO6b.i7cp` | func | `(i32 i32) -> ()` |
| 371 | `bO6b.IQ0f` | func | `(i32 i32 i32) -> ()` |
| 372 | `bO6b.zS3C` | func | `(i32 i32) -> ()` |
| 373 | `bO6b.o1MX` | func | `(i32 i32) -> (i32)` |
| 374 | `bO6b.qYIn` | func | `(i32) -> (i32)` |
| 375 | `bO6b.x4LS` | func | `(i32) -> (i32)` |
| 376 | `bO6b.DEUz` | func | `(i32 i32) -> ()` |
| 377 | `bO6b.FH6X` | func | `(i32) -> (i32)` |
| 378 | `bO6b.lsbk` | func | `(i32 f64 f64) -> (i32)` |
| 379 | `bO6b.egda` | func | `(i32 i32 i32) -> (i32)` |
| 380 | `bO6b.LZrH` | func | `(i32 i32) -> ()` |
| 381 | `bO6b.sRUH` | func | `(i32) -> (i32)` |
| 382 | `bO6b.qM7K` | func | `(i32) -> (i32)` |
| 383 | `bO6b.wQOB` | func | `(i32) -> (i32)` |
| 384 | `bO6b.i6tK` | func | `(i32) -> (i32)` |
| 385 | `bO6b.qsU8` | func | `(i32) -> (i32)` |
| 386 | `bO6b.SJjP` | func | `(i32) -> (i32)` |
| 387 | `bO6b.iLPs` | func | `(i32 i32) -> ()` |
| 388 | `bO6b.yyCZ` | func | `(i32 i32) -> (i32)` |
| 389 | `bO6b.Asa6` | func | `(i32 i32) -> (i32)` |
| 390 | `bO6b.YtqP` | func | `(i32 i32) -> (i32)` |
| 391 | `bO6b.lcJR` | func | `(i32 i32) -> (i32)` |
| 392 | `bO6b.zpVX` | func | `(i32 i32) -> (i32)` |
| 393 | `bO6b.v33U` | func | `(i32 i32) -> (i32)` |
| 394 | `bO6b.VmiJ` | func | `(f64) -> (i32)` |
| 395 | `bO6b.k3bA` | func | `(i32 i32) -> (i32)` |
| 396 | `bO6b.UNpy` | func | `(i32 i32) -> (i32)` |

## Exports

179 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `tJZy` | func | 2916 | `(i32) -> (i32)` |
| `xJWu` | func | 1082 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `hxKJ` | func | 2426 | `(i32 i32) -> (i32)` |
| `lVlg` | func | 2092 | `(i32 i32) -> (i32)` |
| `KOOW` | func | 2695 | `(i32 i32) -> ()` |
| `dFSA` | func | 2841 | `(i32) -> (i32)` |
| `XDcP` | func | 3533 | `(i32) -> (i32 i32)` |
| `LKSK` | func | 2597 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uUmh` | func | 2915 | `(i32) -> (i32)` |
| `MA3h` | func | 3712 | `(i32) -> (i32)` |
| `JUjm` | func | 1593 | `(i32 i32 i32) -> (i32)` |
| `MxdC` | func | 1714 | `() -> (i32)` |
| `jrZb` | func | 2950 | `(i32 i32) -> (i32)` |
| `V58N` | func | 2220 | `(i32 i32) -> ()` |
| `CHIz` | func | 817 | `(i32 i32) -> (i32)` |
| `mLib` | func | 2899 | `(i32) -> (i32)` |
| `lgKF` | func | 3126 | `(i32 i32) -> ()` |
| `sMQL` | func | 1579 | `(i32 i32) -> (i32)` |
| `xfPv` | func | 3141 | `(i32 i32) -> ()` |
| `hjfL` | func | 2898 | `(i32 i32) -> ()` |
| `NO0O` | func | 3534 | `(i32) -> (i32 i32)` |
| `pkto` | func | 3538 | `(i32) -> (i32 i32)` |
| `kdG9` | func | 3669 | `(i32) -> ()` |
| `KoM8` | func | 1739 | `(i32 i32 i32 i32) -> ()` |
| `RIno` | func | 3326 | `(i32) -> (i32)` |
| `FDkx` | func | 2919 | `(i32) -> (i32)` |
| `ozTV` | func | 2755 | `(i32 i32) -> (i32)` |
| `YBBb` | func | 1668 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `phJe` | func | 2246 | `(i32) -> ()` |
| `xUhP` | func | 3025 | `(i32) -> ()` |
| `po0O` | func | 1037 | `(i32 i32) -> (i32)` |
| `WgYT` | func | 2318 | `(i32) -> (i32)` |
| `YuKQ` | func | 918 | `(i32 i32 i32) -> (i32)` |
| `iB8q` | func | 3537 | `(i32) -> (i32 i32)` |
| `Qg72` | func | 2932 | `(i32 i32) -> ()` |
| `lYgh` | func | 3512 | `(i32 i32 i32) -> (i32 i32)` |
| `mue8` | func | 2319 | `(i32 i32 i32 i32) -> ()` |
| `AG3Q` | func | 3739 | `(f64) -> (f64)` |
| `Ynu0` | func | 1983 | `(i32) -> ()` |
| `e2M7` | func | 1549 | `(i32 i32) -> (i32)` |
| `wTeo` | func | 2816 | `(i32) -> (f64)` |
| `Tunf` | func | 3743 | `() -> (i32)` |
| `GG4T` | func | 2934 | `(i32 i32 i32) -> (i32)` |
| `mFqH` | func | 1545 | `(i32) -> ()` |
| `f5le` | func | 3713 | `(i32) -> ()` |
| `X8Up` | func | 1525 | `(i32) -> (i32)` |
| `aJRZ` | func | 3656 | `(i32) -> ()` |
| `REJE` | func | 2570 | `(i32 i32) -> (i32)` |
| `OCHc` | func | 3729 | `() -> (i32)` |
| `T1UK` | func | 2498 | `(i32) -> (i32)` |
| `CbeF` | func | 1948 | `(i32 i32 i32 i32) -> (i32)` |
| `T3kb` | func | 3511 | `(i32 i32 i32) -> (i32 i32)` |
| `QUK8` | func | 2807 | `(i32 i32 i32 i32) -> (i32)` |
| `em8h` | func | 1758 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `jUha` | func | 2405 | `(i32 f64 f64 f64) -> (i32)` |
| `tYY0` | func | 1807 | `(i32 i32) -> (i32)` |
| `TTOo` | func | 2913 | `(i32) -> (f64)` |
| `eLEM` | func | 3550 | `() -> (i32 i32)` |
| `NvI9` | func | 2214 | `(i32 i32 f64 f64 f64) -> ()` |
| `sJxP` | func | 3512 | `(i32 i32 i32) -> (i32 i32)` |
| `ka5K` | func | 2920 | `(i32) -> (i32)` |
| `I7Vq` | func | 858 | `(i32) -> (i32)` |
| `RNsV` | func | 1485 | `(i32 i32 i32) -> ()` |
| `b9Jk` | func | 3524 | `(i32 i32) -> (i32 i32)` |
| `BTLZ` | func | 2388 | `(i32 f64) -> (i32)` |
| `tLJk` | func | 3658 | `() -> ()` |
| `Enls` | func | 2026 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `nBqK` | func | 3254 | `(i32) -> (i32)` |
| `Jyl9` | func | 2725 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32) -> (i32)` |
| `TnSf` | func | 3512 | `(i32 i32 i32) -> (i32 i32)` |
| `ql17` | func | 3288 | `(i32) -> (i32)` |
| `ShH3` | func | 3707 | `() -> (f64)` |
| `oPCa` | func | 2756 | `(i32 i32) -> (i32)` |
| `cheP` | func | 1650 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `RZ5B` | func | 3457 | `() -> ()` |
| `xQMq` | func | 2150 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `a1U6` | func | 2188 | `(i32 i32 i32 i32) -> (i32)` |
| `DCAS` | func | 1871 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `TmlP` | func | 3007 | `(i32) -> ()` |
| `k14v` | func | 3520 | `(i32 i32) -> (i32 i32)` |
| `RIOf` | func | 3754 | `(i32) -> ()` |
| `RkMh` | func | 2938 | `(i32 i32) -> ()` |
| `fr3m` | func | 3577 | `(i32 i32 i32 i32) -> ()` |
| `yAFC` | func | 2964 | `() -> (i32)` |
| `xqod` | func | 2162 | `() -> (i32)` |
| `UFeg` | func | 2241 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `QcaI` | func | 3552 | `() -> (i32 i32)` |
| `oPvT` | func | 1806 | `(i32 i32) -> (i32)` |
| `NAuL` | func | 1333 | `(i32 i32) -> (i32)` |
| `Jfvt` | func | 2757 | `(i32 i32) -> (i32)` |
| `J4U3` | func | 2077 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vtwe` | func | 2169 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `QtJa` | func | 2939 | `(i32) -> (i32)` |
| `bMgN` | func | 2922 | `(i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `ZKbm` | func | 2949 | `(i32 i32) -> (i32)` |
| `iVk3` | func | 1844 | `(i32 i32 i32 i32) -> (i32)` |
| `xhYB` | func | 1114 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WMnp` | func | 2933 | `(i32) -> ()` |
| `NkyN` | func | 1020 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wXv1` | func | 3646 | `(i32 i32 i32) -> ()` |
| `t69w` | func | 2960 | `(i32) -> (i32)` |
| `FbHL` | func | 2961 | `(i32 i32) -> ()` |
| `tYte` | func | 3277 | `(i32) -> (i32)` |
| `XIIV` | func | 1719 | `(i32) -> (i32)` |
| `r1Mq` | func | 2921 | `(i32) -> (i32)` |
| `dhyu` | func | 1063 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `AcBc` | func | 1766 | `(i32 i32 i32 i32) -> (i32)` |
| `VxzN` | func | 2234 | `(i32 i32) -> (i32)` |
| `bCF1` | func | 3144 | `(i32 i32 i32) -> (i32)` |
| `SVMg` | func | 1949 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vgve` | func | 1064 | `(i32 i32) -> (i32)` |
| `SP2O` | func | 2754 | `(i32 i32) -> (i32)` |
| `LSle` | func | 904 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `BfTx` | func | 3512 | `(i32 i32 i32) -> (i32 i32)` |
| `cHA3` | func | 1505 | `(i32 i32 i32) -> (i32)` |
| `XZTw` | func | 2361 | `(i32 i32) -> ()` |
| `oM7U` | func | 1810 | `(i32 f64) -> (f64)` |
| `CpyF` | func | 2522 | `(i32 f64) -> (i32)` |
| `tXOI` | func | 2299 | `(i32) -> (i32)` |
| `r5iw` | func | 829 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `WfED` | func | 3478 | `(i32 i32) -> (i32)` |
| `qYgE` | func | 899 | `(i32 i32 i32 i32) -> (i32)` |
| `hiCn` | func | 2663 | `(i32 i32) -> ()` |
| `KkCp` | func | 2425 | `(i32 i32) -> ()` |
| `mZyL` | func | 2959 | `(i32) -> (i32)` |
| `xhml` | func | 3486 | `(i32 i32 i32 i32) -> (i32)` |
| `n3Hx` | func | 3492 | `(i32 i32) -> ()` |
| `PkFO` | func | 1790 | `(i32 i32) -> (i32)` |
| `ZRAt` | func | 2918 | `(i32) -> (i32)` |
| `AuJ6` | func | 3521 | `(i32 i32) -> (i32 i32)` |
| `X6K0` | func | 3551 | `() -> (i32 i32)` |
| `K4o4` | func | 2989 | `(i32 i32) -> ()` |
| `KXhh` | func | 556 | `(i32 f64 i32) -> (i32)` |
| `dvlx` | func | 1334 | `(i32 i32) -> ()` |
| `Qzo4` | func | 1643 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `vTRo` | func | 2732 | `(i32 i32 i32 i32) -> ()` |
| `tqOs` | func | 2958 | `(i32) -> (i32)` |
| `hDF7` | func | 1708 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `QL3Q` | func | 1820 | `(i32 i32 i32) -> (i32)` |
| `Ebkt` | func | 1451 | `(i32 i32 i32 i32) -> (i32)` |
| `fJ4Z` | func | 3522 | `(i32 i32) -> (i32 i32)` |
| `QUeg` | func | 3744 | `() -> (i32)` |
| `InWk` | func | 1772 | `(i32 i32) -> (i32)` |
| `GXkW` | func | 2664 | `(i32 f64) -> (i32)` |
| `uc8e` | func | 2862 | `(i32) -> (i32)` |
| `TEBD` | global | 1 | `` |
| `qxsQ` | func | 1534 | `(i32) -> (i32)` |
| `vESl` | func | 3586 | `(i32 i32 i32) -> (i32)` |
| `Do4B` | func | 2067 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `w5nb` | func | 3536 | `(i32) -> (i32 i32)` |
| `tCfK` | func | 3261 | `(i32) -> (i32)` |
| `pNJD` | func | 2936 | `(i32) -> (i32)` |
| `zEwl` | func | 3614 | `() -> (i32)` |
| `Q7A6` | func | 1450 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Yp5E` | func | 3523 | `(i32 i32) -> (i32 i32)` |
| `bybS` | func | 3526 | `(i32 i32) -> (i32 i32)` |
| `bTqz` | func | 2937 | `(i32) -> (i32)` |
| `A93d` | func | 1901 | `(i32 i32) -> ()` |
| `SsH9` | func | 2790 | `(i32 i32) -> (i32)` |
| `BhpT` | func | 1905 | `(i32 f64 f64 f64) -> (i32)` |
| `X5GJ` | func | 1888 | `(i32 i32) -> (i32)` |
| `jteD` | func | 2948 | `(i32) -> (i32)` |
| `o2gM` | func | 2917 | `(i32) -> (i32)` |
| `wtDO` | func | 3048 | `() -> (i32)` |
| `HlaT` | func | 3738 | `() -> (i32)` |
| `gONM` | func | 1665 | `(i32 i32) -> (i32)` |
| `LHm4` | func | 870 | `(i32 i32) -> (i32)` |
| `prCg` | func | 3588 | `(i32 i32 i32) -> ()` |
| `rZ64` | func | 3535 | `(i32) -> (i32 i32)` |
| `Ku3F` | func | 772 | `(i32 i32) -> (i32)` |
| `MhVC` | func | 3047 | `(i32 i32) -> ()` |
| `jBmx` | func | 3299 | `(i32) -> ()` |
| `X38W` | global | 2 | `` |
| `Q1h6` | func | 2534 | `(i32 i32) -> (i32)` |
| `w3ea` | func | 3525 | `(i32 i32) -> (i32 i32)` |
| `wafS` | func | 2914 | `(i32) -> (i32)` |
| `nTvc` | func | 715 | `(i32 i32 i32) -> (i32)` |
| `ISGi` | func | 1644 | `(i32 f64 f64) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 897 · max 897
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2575680, `i32` = i32.const 2576660

## Functions

- 3,360 bodies · 4,699,125 code bytes · avg 1.4 KB
- instruction scan: 3,360 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 186 |
| <= 64 bytes | 119 |
| <= 128 bytes | 292 |
| <= 256 bytes | 438 |
| <= 512 bytes | 776 |
| <= 1024 bytes | 689 |
| <= 2048 bytes | 475 |
| <= 4096 bytes | 201 |
| <= 8192 bytes | 108 |
| <= 16384 bytes | 39 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 198,926 | 90,038 | local.get×26518, i32.const×9924, i32.load×5675, local.set×4936, local.tee×4651 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 109,086 | 52,657 | local.get×14877, i32.const×6188, i32.add×3113, local.set×2982, i32.load×2907 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 180 | 104,310 | 46,440 | local.get×14005, i32.const×5664, local.set×2536, i32.load×2173, i32.add×2123 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1528, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32 i32) -> ()` | 68 | 35,746 | 15,970 | local.get×4545, i32.const×2201, i32.load×981, i32.add×743, local.set×709 |
| 5 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 6 | `(i32 f64 i32 i32) -> ()` | 139 | 40,103 | 18,889 | local.get×4945, i32.const×2175, local.tee×1107, i32.add×998, local.set×974 |
| 7 | `(i32 i32 i32 i32 i32 i32) -> ()` | 74 | 29,480 | 14,172 | local.get×3802, i32.const×1913, local.set×719, br_if×645, i32.load×597 |
| 8 | `(i32 i32) -> ()` | 92 | 25,546 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 10 | `(i32) -> ()` | 17 | 22,124 | 10,483 | local.get×2539, i32.load×1231, i32.const×1117, local.tee×1043, end×785 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 13 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 122 | 24,887 | 9,344 | local.get×3467, i32.const×1111, i64.store×977, i32.store×748, i64.const×569 |
| 14 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 15 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 21 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 24 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 32 | `(i32 i32 i32 i32) -> (i32)` | 175 | 41,023 | 18,430 | local.get×5234, i32.const×2082, local.set×1016, i32.load×922, br_if×910 |
| 58 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,642 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 224 | `(i32 i32) -> ()` | 10 | 38,908 | 18,804 | local.get×6670, i32.load×1846, i32.const×1382, end×1197, i32.add×1065 |
| 248 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 819 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1047 | `(i32 i32) -> (i32)` | 70 | 25,200 | 10,003 | local.get×3051, i32.const×1265, i64.store×638, local.set×496, i32.load×445 |
| 1837 | `(i32 i32) -> (i32)` | 178 | 55,332 | 19,904 | local.get×6664, i32.const×2553, i64.store×2006, i64.const×1113, i64.load×1108 |
| 2288 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2994 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3297 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3320 | `(i32 i32) -> ()` | 157 | 34,860 | 15,520 | local.get×4384, i32.const×1997, local.set×842, local.tee×742, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042b000053fs_mesh_0042d040072_l3fs_mesh_0044b000053fs_mesh_0044b0b0073fs_mesh_004
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDista
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
alpha * baseColor.aselect(alpha, alpha * baseColor.a, !ALPHA_FROM_DIFFUSE)baseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(diffuseBase.r, 0.0, bloxdSpGlow)mix(emissive
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 628,827 |
| `i32.const` | 264,857 |
| `local.tee` | 114,686 |
| `local.set` | 110,702 |
| `i32.load` | 106,396 |
| `i32.add` | 100,636 |
| `end` | 91,861 |
| `br_if` | 74,369 |
| `i32.store` | 53,311 |
| `block` | 42,955 |
| `i64.store` | 38,597 |
| `i64.const` | 36,605 |
| `call` | 35,329 |
| `if` | 35,295 |
| `i64.load` | 28,547 |
| `i32.sub` | 28,058 |
| `br` | 26,830 |
| `i32.eqz` | 22,462 |
| `select` | 20,155 |
| `i32.load8_u` | 19,276 |
| `i32.and` | 19,262 |
| `i32.ne` | 18,551 |
| `i32.shl` | 18,469 |
| `i32.eq` | 16,244 |
| `i32.store8` | 15,376 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,360/3,360 (degraded: 0)
