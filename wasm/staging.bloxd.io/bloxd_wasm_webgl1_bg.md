# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `75ii39.2d2d305d` · analyzed 2026-11-29T03:52:41+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.f5652be4939bd7cca637.wasm
> 4,934,167 bytes (4.7 MB) · sha256 `85ce287f7746e5ff…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `fe972bcfe3520fc2.10828` → `3726a2919517c96c.10828` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/167 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 2,930 / 284 |
| Exports / imports | 167 / 285 |
| Code bytes (function bodies) | 4,076,337 (3.9 MB) |
| Total local variables | 31,448 |
| Instructions (scanable bodies) | 1,912,836 |
| Data segments / bytes | 3,779 / 811,034 |
| Element segments / entries | 1 / 739 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `3726a2919517c96c.10828` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,528 | 180 |
| 2 | import | 3,426 | 285 |
| 3 | function | 2,984 | 2930 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,337 | 167 |
| 9 | element | 1,485 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,081,725 | 2930 |
| 11 | data | 841,578 | 3779 |
| 0 | custom:name | 30 | — |

## Types

180 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

285 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `A4T4.yoV0` | memory | `[128..14648]` |
| 0 | `A4T4.dNeC` | func | `(i32) -> (f64)` |
| 1 | `A4T4.jpcq` | func | `() -> (i32)` |
| 2 | `A4T4.PbYQ` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `A4T4.ITrf` | func | `(i32) -> ()` |
| 4 | `A4T4.BXnJ` | func | `(i32 i32) -> (i32)` |
| 5 | `A4T4.vxm0` | func | `(i32) -> (i32)` |
| 6 | `A4T4.FEZT` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `A4T4.VD1I` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `A4T4.RNv2` | func | `(i32) -> (i32)` |
| 9 | `A4T4.n30r` | func | `(i32 i32) -> ()` |
| 10 | `A4T4.KnhQ` | func | `(i32 i32) -> ()` |
| 11 | `A4T4.saZt` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `A4T4.ZITa` | func | `(i32 i32) -> (i32)` |
| 13 | `A4T4.MHKM` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `A4T4.G0rH` | func | `(i32) -> (i32)` |
| 15 | `A4T4.KlEA` | func | `(i32 i32) -> (i32)` |
| 16 | `A4T4.AW43` | func | `(i32 i32) -> (i32)` |
| 17 | `A4T4.WHJz` | func | `(i32 i32) -> ()` |
| 18 | `A4T4.VXye` | func | `(i32) -> (i32)` |
| 19 | `A4T4.dnjc` | func | `(i32) -> (i32)` |
| 20 | `A4T4.q8Ae` | func | `(i32) -> (i32)` |
| 21 | `A4T4.eQ1O` | func | `(i32) -> ()` |
| 22 | `A4T4.cO8e` | func | `(i32 i32) -> ()` |
| 23 | `A4T4.lxZW` | func | `(i32 i32) -> ()` |
| 24 | `A4T4.lVmV` | func | `(i32) -> (i32)` |
| 25 | `A4T4.D8K5` | func | `(i32 i32) -> ()` |
| 26 | `A4T4.fOsW` | func | `(i32 i32) -> (i32)` |
| 27 | `A4T4.nN2E` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `A4T4.Myoo` | func | `(i32 i32) -> (i32)` |
| 29 | `A4T4.T0DA` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `A4T4.gGlF` | func | `(i32) -> (i32)` |
| 31 | `A4T4.JPiG` | func | `() -> (f64)` |
| 32 | `A4T4.VNdc` | func | `(i32 i32) -> ()` |
| 33 | `A4T4.RhUW` | func | `(i32) -> (i32)` |
| 34 | `A4T4.RVT1` | func | `(i32) -> (i32)` |
| 35 | `A4T4.BZCp` | func | `(i32) -> ()` |
| 36 | `A4T4.kmi0` | func | `(i32 i32 i32) -> (i32)` |
| 37 | `A4T4.l7QH` | func | `(i32) -> (i32)` |
| 38 | `A4T4.yOmt` | func | `(i32) -> (i32)` |
| 39 | `A4T4.pGJW` | func | `(i32) -> (i32)` |
| 40 | `A4T4.NA2W` | func | `(i32 i32) -> (i32)` |
| 41 | `A4T4.tkQW` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `A4T4.X5iU` | func | `(i32) -> (i32)` |
| 43 | `A4T4.lwm8` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `A4T4.axSF` | func | `(i32) -> (i32)` |
| 45 | `A4T4.jI1c` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `A4T4.nZAP` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `A4T4.th98` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 48 | `A4T4.Dmkc` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 49 | `A4T4.jmwI` | func | `(i32 i32 i32) -> ()` |
| 50 | `A4T4.ehUX` | func | `(i32 i32 i32) -> ()` |
| 51 | `A4T4.nPnO` | func | `(i32 i32 i32) -> ()` |
| 52 | `A4T4.xghK` | func | `(i32 i32) -> ()` |
| 53 | `A4T4.ZZf4` | func | `(i32 i32) -> ()` |
| 54 | `A4T4.PppE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `A4T4.DsJE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `A4T4.stJP` | func | `(i32 f32 f32) -> ()` |
| 57 | `A4T4.FKp0` | func | `(i32 f32 f32) -> ()` |
| 58 | `A4T4.FVL9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `A4T4.AHnR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `A4T4.My6E` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `A4T4.cyxU` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `A4T4.Xt9v` | func | `(i32 i32 i32) -> ()` |
| 63 | `A4T4.JB5b` | func | `(i32 i32 i32) -> ()` |
| 64 | `A4T4.Ol52` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `A4T4.TeAm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `A4T4.VEA2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `A4T4.HBe5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `A4T4.f1fs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `A4T4.lJBW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `A4T4.b96u` | func | `(i32) -> (i32)` |
| 71 | `A4T4.eQRF` | func | `(i32) -> ()` |
| 72 | `A4T4.y86d` | func | `(i32) -> (i32)` |
| 73 | `A4T4.V7G7` | func | `(i32 i32) -> (i32)` |
| 74 | `A4T4.hEYt` | func | `(i32 i32 i32) -> (i32)` |
| 75 | `A4T4.MeIK` | func | `(i32 i32 i32) -> ()` |
| 76 | `A4T4.ld17` | func | `(i32 i32 i32 i32) -> (i32)` |
| 77 | `A4T4.WxTv` | func | `() -> (f64)` |
| 78 | `A4T4.z2md` | func | `() -> (f64)` |
| 79 | `A4T4.YA1i` | func | `(i32 i32) -> ()` |
| 80 | `A4T4.zHS4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 81 | `A4T4.oOq7` | func | `(i32 i32 i32) -> ()` |
| 82 | `A4T4.hQaM` | func | `(i32 i32 i32) -> ()` |
| 83 | `A4T4.rDbE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `A4T4.syFl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `A4T4.CWOY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `A4T4.qIIr` | func | `(i32 i32) -> ()` |
| 87 | `A4T4.UShl` | func | `(i32 i32) -> ()` |
| 88 | `A4T4.BopI` | func | `(i32) -> (i32)` |
| 89 | `A4T4.J3PF` | func | `(i32 i32) -> ()` |
| 90 | `A4T4.FK36` | func | `(i32 i32) -> ()` |
| 91 | `A4T4.DNzr` | func | `(i32 i32 i32) -> ()` |
| 92 | `A4T4.FStn` | func | `(i32 i32 i32) -> ()` |
| 93 | `A4T4.G7cB` | func | `(i32) -> (i32)` |
| 94 | `A4T4.smRJ` | func | `(i32) -> (i32)` |
| 95 | `A4T4.lo3P` | func | `(i32 i32) -> (i32)` |
| 96 | `A4T4.eWOI` | func | `(i32 i32) -> (i32)` |
| 97 | `A4T4.d2ZE` | func | `(i32 i32) -> ()` |
| 98 | `A4T4.wTgG` | func | `(i32 i32) -> ()` |
| 99 | `A4T4.ArTy` | func | `(i32 i32 i32) -> ()` |
| 100 | `A4T4.DnMg` | func | `(i32 i32 i32) -> ()` |
| 101 | `A4T4.auoi` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `A4T4.q8VP` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `A4T4.iWdC` | func | `(i32 i32 f32) -> ()` |
| 104 | `A4T4.CPi9` | func | `(i32 i32 f32) -> ()` |
| 105 | `A4T4.rVtw` | func | `(i32 i32 i32) -> ()` |
| 106 | `A4T4.L6te` | func | `(i32 i32 i32) -> ()` |
| 107 | `A4T4.qaie` | func | `(i32 i32 i32) -> ()` |
| 108 | `A4T4.cKWh` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `A4T4.XRJT` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `A4T4.wvcM` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `A4T4.eOgR` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `A4T4.FOiR` | func | `(i32 i32) -> ()` |
| 113 | `A4T4.DGSC` | func | `(i32 i32) -> ()` |
| 114 | `A4T4.ufrT` | func | `(i32 i32) -> ()` |
| 115 | `A4T4.Ub3g` | func | `(i32 i32) -> ()` |
| 116 | `A4T4.Cgb5` | func | `(i32) -> (i32)` |
| 117 | `A4T4.y79h` | func | `(i32) -> (i32)` |
| 118 | `A4T4.jTbc` | func | `(i32) -> (i32)` |
| 119 | `A4T4.ESqf` | func | `(i32) -> (i32)` |
| 120 | `A4T4.vznF` | func | `(i32 i32) -> ()` |
| 121 | `A4T4.qFfm` | func | `(i32 i32) -> ()` |
| 122 | `A4T4.RSK3` | func | `(i32 i32) -> ()` |
| 123 | `A4T4.ASlf` | func | `(i32 i32) -> ()` |
| 124 | `A4T4.rgTt` | func | `(i32 i32) -> ()` |
| 125 | `A4T4.lsEH` | func | `(i32 i32) -> ()` |
| 126 | `A4T4.HwL7` | func | `(i32 i32) -> (i32)` |
| 127 | `A4T4.jvSi` | func | `(i32 i32) -> (i32)` |
| 128 | `A4T4.uwkG` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `A4T4.TQzM` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `A4T4.ok4E` | func | `(i32 i32) -> ()` |
| 131 | `A4T4.Abry` | func | `(i32 i32) -> ()` |
| 132 | `A4T4.ygv0` | func | `(i32) -> (i32)` |
| 133 | `A4T4.LkS8` | func | `(i32 i32) -> ()` |
| 134 | `A4T4.YJ6q` | func | `(i32 i32) -> ()` |
| 135 | `A4T4.A88k` | func | `(i32 i32 i32) -> ()` |
| 136 | `A4T4.OF1y` | func | `(i32 i32 i32) -> ()` |
| 137 | `A4T4.tGek` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `A4T4.vzIv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `A4T4.zfIb` | func | `(i32 i32) -> ()` |
| 140 | `A4T4.DyGU` | func | `(i32 i32 i32) -> ()` |
| 141 | `A4T4.WXOj` | func | `(i32 i32 i32) -> ()` |
| 142 | `A4T4.oPEL` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `A4T4.loxf` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `A4T4.DW1I` | func | `(i32 i32 i32) -> ()` |
| 145 | `A4T4.wHV2` | func | `(i32 i32 i32) -> ()` |
| 146 | `A4T4.LvWw` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `A4T4.oO35` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `A4T4.mkmz` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `A4T4.mbbD` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `A4T4.CgVN` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `A4T4.LJhL` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 152 | `A4T4.TsNu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 153 | `A4T4.w8h5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `A4T4.IJ5R` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `A4T4.xix4` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `A4T4.wLTP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `A4T4.IDIG` | func | `(i32) -> (i32)` |
| 158 | `A4T4.U1Tg` | func | `(i32) -> (i32)` |
| 159 | `A4T4.ghCD` | func | `(i32) -> (i32)` |
| 160 | `A4T4.l1a7` | func | `(i32) -> (i32)` |
| 161 | `A4T4.OF0m` | func | `() -> (i32)` |
| 162 | `A4T4.ARCW` | func | `() -> (i32)` |
| 163 | `A4T4.oOHP` | func | `() -> (i32)` |
| 164 | `A4T4.kAcA` | func | `() -> (i32)` |
| 165 | `A4T4.HYHA` | func | `(i32 i32) -> (i32)` |
| 166 | `A4T4.P6Df` | func | `(i32) -> ()` |
| 167 | `A4T4.ANhi` | func | `(i32 i32) -> (i32)` |
| 168 | `A4T4.YPMX` | func | `(i32) -> (i32)` |
| 169 | `A4T4.B8HQ` | func | `(i32) -> (i32)` |
| 170 | `A4T4.a4bT` | func | `(i32) -> (i32)` |
| 171 | `A4T4.kvgu` | func | `(i32) -> ()` |
| 172 | `A4T4.UNGE` | func | `(i32 i32 i32) -> (i32)` |
| 173 | `A4T4.m3Ou` | func | `(i32) -> (i32)` |
| 174 | `A4T4.qrEd` | func | `(i32) -> (i32)` |
| 175 | `A4T4.LRap` | func | `(i32 i32) -> (i32)` |
| 176 | `A4T4.EXno` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `A4T4.lqya` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `A4T4.qLQq` | func | `(i32) -> (i32)` |
| 179 | `A4T4.YEjh` | func | `(i32) -> (i32)` |
| 180 | `A4T4.m8tw` | func | `(i32) -> (i32)` |
| 181 | `A4T4.bkjq` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `A4T4.PeQy` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `A4T4.u3m2` | func | `(i32 i32) -> ()` |
| 184 | `A4T4.rWwW` | func | `(i32 i32 i32) -> ()` |
| 185 | `A4T4.njw3` | func | `(i32 i32) -> ()` |
| 186 | `A4T4.hZNi` | func | `(i32 i32 i32) -> ()` |
| 187 | `A4T4.SaYs` | func | `(i32 i32) -> ()` |
| 188 | `A4T4.bFOV` | func | `(i32 i32) -> ()` |
| 189 | `A4T4.uoBd` | func | `(i32) -> (i32)` |
| 190 | `A4T4.zU2J` | func | `(i32 i32) -> (i32)` |
| 191 | `A4T4.vGIZ` | func | `(i32) -> ()` |
| 192 | `A4T4.kOjP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `A4T4.pd6j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `A4T4.hHHA` | func | `(i32 i32) -> ()` |
| 195 | `A4T4.nyOj` | func | `(i32 i32) -> ()` |
| 196 | `A4T4.Gah2` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `A4T4.yHdo` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `A4T4.A3KR` | func | `(i32 f32) -> ()` |
| 199 | `A4T4.hIU8` | func | `(i32 f32) -> ()` |
| 200 | `A4T4.hTNK` | func | `(i32 i32) -> ()` |
| 201 | `A4T4.oxLI` | func | `(i32 i32) -> ()` |
| 202 | `A4T4.FuMq` | func | `(i32) -> (i32)` |
| 203 | `A4T4.RC84` | func | `(i32) -> (i32)` |
| 204 | `A4T4.PPNZ` | func | `(i32) -> (i32)` |
| 205 | `A4T4.Yiwo` | func | `(i32) -> (i32)` |
| 206 | `A4T4.T0Hb` | func | `(i32 i32 i32) -> ()` |
| 207 | `A4T4.W963` | func | `(i32 i32 i32) -> ()` |
| 208 | `A4T4.h8yN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `A4T4.BYfm` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `A4T4.graP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `A4T4.q59s` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `A4T4.eqCE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `A4T4.yYnq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `A4T4.E0N0` | func | `(i32 i32) -> ()` |
| 215 | `A4T4.ThDz` | func | `(i32 i32) -> ()` |
| 216 | `A4T4.rAdc` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `A4T4.d7g5` | func | `(i32 i32 i32 f32) -> ()` |
| 218 | `A4T4.PLvJ` | func | `(i32 i32 i32 f32) -> ()` |
| 219 | `A4T4.ntQ1` | func | `(i32) -> (i32)` |
| 220 | `A4T4.xtg8` | func | `(i32) -> (i32)` |
| 221 | `A4T4.bBU0` | func | `(i32 i32) -> ()` |
| 222 | `A4T4.jdhe` | func | `(i32 i32) -> ()` |
| 223 | `A4T4.OzDb` | func | `(i32 i32 i32) -> (i32)` |
| 224 | `A4T4.ac9m` | func | `(i32) -> (i32)` |
| 225 | `A4T4.IzLl` | func | `(i32) -> (i32)` |
| 226 | `A4T4.W3a3` | func | `(i32 i32) -> ()` |
| 227 | `A4T4.qIV8` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `A4T4.xiC2` | func | `(i32 i32) -> ()` |
| 229 | `A4T4.Z3ri` | func | `(i32 i32) -> ()` |
| 230 | `A4T4.Joav` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `A4T4.DlUE` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `A4T4.fmGM` | func | `(i32 i32 i32) -> ()` |
| 233 | `A4T4.J4tc` | func | `(i32 i32 i32) -> ()` |
| 234 | `A4T4.uRMv` | func | `(i32 i32) -> ()` |
| 235 | `A4T4.x5be` | func | `(i32 i32) -> ()` |
| 236 | `A4T4.HmCE` | func | `(i32 i32) -> ()` |
| 237 | `A4T4.HmbQ` | func | `(i32 i32) -> ()` |
| 238 | `A4T4.VP84` | func | `(i32 i32) -> ()` |
| 239 | `A4T4.V29u` | func | `(i32 i32) -> ()` |
| 240 | `A4T4.IHQF` | func | `(i32 f32 f32) -> ()` |
| 241 | `A4T4.QKN9` | func | `(i32 f32 f32) -> ()` |
| 242 | `A4T4.wvR7` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `A4T4.nVwd` | func | `(i32 i32 i32 i32) -> ()` |
| 244 | `A4T4.gJIs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 245 | `A4T4.bWuF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 246 | `A4T4.xg90` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 247 | `A4T4.P1cA` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 248 | `A4T4.g2ok` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 249 | `A4T4.wrZw` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `A4T4.ncm3` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `A4T4.WOAw` | func | `(i32) -> ()` |
| 252 | `A4T4.JxZU` | func | `(i32 i32) -> ()` |
| 253 | `A4T4.F1XE` | func | `(i32 i32) -> ()` |
| 254 | `A4T4.pXFV` | func | `(i32 i32) -> ()` |
| 255 | `A4T4.BrFY` | func | `(i32 i32) -> ()` |
| 256 | `A4T4.zyVj` | func | `(i32 i32) -> ()` |
| 257 | `A4T4.bxbc` | func | `(i32 i32) -> ()` |
| 258 | `A4T4.ydT6` | func | `(i32 i32) -> ()` |
| 259 | `A4T4.UQCo` | func | `(i32 i32) -> ()` |
| 260 | `A4T4.kpkS` | func | `(i32) -> (i32)` |
| 261 | `A4T4.M5Zg` | func | `(i32) -> (i32)` |
| 262 | `A4T4.PVk5` | func | `(i32) -> (i32)` |
| 263 | `A4T4.s5iO` | func | `(i32) -> (i32)` |
| 264 | `A4T4.CGSe` | func | `(i32) -> ()` |
| 265 | `A4T4.tb70` | func | `(i32 i32 i32 i32) -> ()` |
| 266 | `A4T4.EeXt` | func | `(i32) -> ()` |
| 267 | `A4T4.z4Pk` | func | `(i32) -> (i32)` |
| 268 | `A4T4.M6DT` | func | `(i32) -> (i32)` |
| 269 | `A4T4.k0YH` | func | `(i32) -> (i32)` |
| 270 | `A4T4.boqg` | func | `(i32) -> (i32)` |
| 271 | `A4T4.gUyJ` | func | `(i32 i32) -> ()` |
| 272 | `A4T4.VMnY` | func | `(i32) -> ()` |
| 273 | `A4T4.kATv` | func | `(i32 i32) -> ()` |
| 274 | `A4T4.V7SX` | func | `(i32) -> (i32)` |
| 275 | `A4T4.mhxW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 276 | `A4T4.DvYy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 277 | `A4T4.k9IG` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `A4T4.dpNy` | func | `(i32 i32) -> (i32)` |
| 279 | `A4T4.FpwZ` | func | `(i32 i32) -> (i32)` |
| 280 | `A4T4.M6EP` | func | `(i32 i32) -> (i32)` |
| 281 | `A4T4.iNIw` | func | `(f64) -> (i32)` |
| 282 | `A4T4.ERhT` | func | `(i32 i32) -> (i32)` |
| 283 | `A4T4.Fte1` | func | `(i32 i32) -> (i32)` |

## Exports

167 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `bAdw` | func | 3018 | `(i32 i32) -> (i32 i32)` |
| `yU5H` | func | 3025 | `(i32) -> (i32 i32)` |
| `JXj6` | func | 1274 | `(i32 i32 i32) -> ()` |
| `J6b8` | global | 1 | `` |
| `Rd3U` | func | 3030 | `(i32) -> (i32 i32)` |
| `n3T9` | func | 2980 | `(i32 i32) -> (i32)` |
| `AU4x` | func | 1347 | `(i32 i32 i32) -> (i32)` |
| `HoG2` | func | 2580 | `(i32) -> ()` |
| `ZMO7` | func | 2518 | `(i32) -> (i32)` |
| `fAZ7` | func | 2352 | `(i32 i32) -> (i32)` |
| `WAIk` | func | 2509 | `(i32 i32) -> (i32)` |
| `vkJP` | func | 1526 | `(i32 f64) -> (f64)` |
| `WXrl` | func | 3176 | `() -> (f64)` |
| `IzLc` | func | 1815 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `FKre` | func | 1443 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `F5dU` | func | 2498 | `(i32) -> (i32)` |
| `R6vT` | func | 1709 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `U1VU` | func | 1957 | `(i32) -> (i32)` |
| `jTic` | func | 2194 | `(i32 i32) -> (i32)` |
| `ZXtK` | func | 3203 | `() -> (i32)` |
| `wVjf` | func | 1959 | `(i32 i32 i32 i32) -> ()` |
| `d6tx` | func | 2217 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kK1O` | func | 2481 | `(i32) -> (i32)` |
| `fLAm` | func | 2495 | `(i32 i32) -> ()` |
| `SOJS` | func | 1605 | `(i32 f64 f64 f64) -> (i32)` |
| `UCUP` | func | 2479 | `(i32) -> (i32)` |
| `Km6X` | func | 2437 | `(i32) -> (i32)` |
| `FqHR` | func | 661 | `(i32 i32) -> (i32)` |
| `j5tO` | func | 2562 | `(i32) -> ()` |
| `MqAL` | func | 2395 | `(i32 i32 i32 i32) -> (i32)` |
| `UEhW` | func | 1890 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `dfmY` | func | 2819 | `(i32) -> ()` |
| `D0um` | func | 1993 | `(i32 i32) -> ()` |
| `FPrG` | func | 1601 | `(i32 i32) -> ()` |
| `eJsN` | func | 2809 | `(i32) -> (i32)` |
| `rZY1` | func | 2478 | `(i32) -> (f64)` |
| `Tebp` | func | 1730 | `(i32) -> (i32)` |
| `XuR0` | func | 2778 | `(i32) -> (i32)` |
| `wh9e` | func | 3011 | `(i32 i32 i32) -> (i32 i32)` |
| `UJEP` | func | 2841 | `(i32) -> (i32)` |
| `nZKr` | func | 1558 | `(i32 i32 i32 i32) -> (i32)` |
| `GHlr` | func | 2055 | `(i32 i32) -> ()` |
| `IVeZ` | func | 3016 | `(i32 i32) -> (i32 i32)` |
| `ouyf` | func | 1843 | `(i32 i32 i32 i32) -> (i32)` |
| `uDan` | func | 1116 | `(i32 i32) -> ()` |
| `vtql` | func | 3181 | `(i32) -> ()` |
| `m6Fi` | func | 2465 | `(i32 i32) -> ()` |
| `MVRR` | func | 3180 | `(i32) -> (i32)` |
| `HSzj` | func | 1486 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GgBG` | func | 1396 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `dQQq` | func | 2353 | `(i32 i32) -> (i32)` |
| `wgbv` | func | 561 | `(i32 i32 i32) -> (i32)` |
| `gqzc` | func | 2162 | `(i32 i32) -> (i32)` |
| `FAdx` | func | 1115 | `(i32 i32) -> (i32)` |
| `FQtE` | func | 1451 | `(i32) -> (i32)` |
| `Ljsw` | func | 2486 | `(i32) -> (i32)` |
| `o8BD` | func | 2273 | `(i32 f64) -> (i32)` |
| `ksnR` | func | 2080 | `(i32 i32) -> (i32)` |
| `fPNx` | func | 1469 | `(i32 i32 i32 i32) -> ()` |
| `SNqi` | func | 2597 | `(i32 i32) -> ()` |
| `VpG3` | func | 1883 | `(i32 i32) -> (i32)` |
| `fSeG` | func | 2961 | `() -> ()` |
| `GsnL` | func | 3040 | `() -> (i32 i32)` |
| `RO2q` | func | 1642 | `(i32 i32 i32 i32) -> (i32)` |
| `ZeMO` | func | 676 | `(i32 i32) -> (i32)` |
| `OnP2` | func | 1174 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uo2t` | func | 850 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `QQWJ` | func | 887 | `(i32 i32) -> (i32)` |
| `zwZY` | func | 2500 | `(i32) -> (i32)` |
| `kHDd` | func | 2986 | `(i32 i32 i32 i32) -> (i32)` |
| `RMZN` | func | 3133 | `(i32) -> ()` |
| `v3vj` | func | 2484 | `(i32) -> (i32)` |
| `i78J` | func | 3028 | `(i32) -> (i32 i32)` |
| `CyLZ` | func | 2563 | `() -> (i32)` |
| `PAqV` | func | 1225 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `WJe8` | func | 3063 | `(i32 i32 i32 i32) -> ()` |
| `Y6oF` | func | 3127 | `(i32 i32 i32) -> ()` |
| `GXsM` | func | 1218 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `ieGv` | func | 1328 | `(i32) -> ()` |
| `acUA` | func | 2799 | `(i32) -> (i32)` |
| `LHXk` | func | 907 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `iASS` | func | 1293 | `(i32) -> (i32)` |
| `zXP5` | func | 1492 | `(i32) -> (i32)` |
| `NeCH` | func | 2598 | `() -> (i32)` |
| `rxjp` | func | 1448 | `() -> (i32)` |
| `UrOQ` | func | 3134 | `() -> ()` |
| `Iysn` | func | 700 | `(i32 i32) -> (i32)` |
| `kt1R` | func | 1872 | `(i32 i32) -> ()` |
| `lWif` | func | 1219 | `(i32 i32 i32 i32) -> (i32)` |
| `wZms` | func | 2272 | `(i32 i32) -> ()` |
| `NmIW` | func | 1331 | `(i32 i32) -> (i32)` |
| `edsj` | global | 2 | `` |
| `nQ2v` | func | 2354 | `(i32 i32) -> (i32)` |
| `ydgz` | func | 2466 | `(i32) -> (i32)` |
| `ZufN` | func | 2420 | `(i32) -> (i32)` |
| `BTlU` | func | 2499 | `(i32 i32) -> ()` |
| `CaA1` | func | 3071 | `(i32 i32 i32) -> ()` |
| `K5tW` | func | 2497 | `(i32) -> (i32)` |
| `LDEu` | func | 3020 | `(i32 i32) -> (i32 i32)` |
| `tDEt` | func | 3100 | `() -> (i32)` |
| `oLPo` | func | 732 | `(i32 i32 i32 i32) -> (i32)` |
| `kdby` | func | 2516 | `(i32) -> (i32)` |
| `L5CF` | func | 1491 | `(i32 i32 i32 i32) -> (i32)` |
| `cScU` | func | 3029 | `(i32) -> (i32 i32)` |
| `mUkb` | func | 2487 | `(i32) -> (i32)` |
| `R6FW` | func | 2785 | `(i32) -> (i32)` |
| `eQiy` | func | 1511 | `(i32 i32) -> (i32)` |
| `UVZX` | func | 2351 | `(i32 i32) -> (i32)` |
| `b2pe` | func | 2483 | `(i32) -> (i32)` |
| `mXaO` | func | 3140 | `(i32) -> ()` |
| `WzCi` | func | 3010 | `(i32 i32 i32) -> (i32 i32)` |
| `pkGX` | func | 1942 | `(i32) -> (i32)` |
| `aIhU` | func | 3026 | `(i32) -> (i32 i32)` |
| `eC03` | func | 1764 | `(i32 i32) -> (i32)` |
| `LpwD` | func | 2330 | `(i32 i32 i32 i32) -> ()` |
| `TCVv` | func | 1269 | `(i32 i32 i32) -> (i32)` |
| `LcGg` | func | 2508 | `(i32 i32) -> (i32)` |
| `JjJG` | func | 1523 | `(i32 i32) -> (i32)` |
| `TvYK` | func | 693 | `(f64) -> (f64)` |
| `Qx94` | func | 1823 | `() -> (i32)` |
| `oQzs` | func | 3041 | `() -> (i32 i32)` |
| `gVY8` | func | 1499 | `(i32 i32) -> (i32)` |
| `sRsl` | func | 1672 | `(i32) -> ()` |
| `Gq9a` | func | 2436 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `QDRn` | func | 3019 | `(i32 i32) -> (i32 i32)` |
| `vz2Q` | func | 919 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Vfwv` | func | 757 | `(i32 i32 i32) -> (i32)` |
| `h49D` | func | 1303 | `(i32 i32) -> (i32)` |
| `DZkh` | func | 1398 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `pyBM` | func | 2992 | `(i32 i32) -> ()` |
| `jEIS` | func | 1828 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `GjE4` | func | 1746 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `u3TD` | func | 1753 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fHg0` | func | 738 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `KZM7` | func | 3204 | `() -> (i32)` |
| `Le1l` | func | 3027 | `(i32) -> (i32 i32)` |
| `T6XH` | func | 2485 | `(i32) -> ()` |
| `W6L3` | func | 1864 | `(i32 i32 f64 f64 f64) -> ()` |
| `o1eo` | func | 2482 | `(i32) -> (i32)` |
| `TRzm` | func | 1419 | `(i32 i32) -> (i32)` |
| `aRs2` | func | 2550 | `(i32 i32) -> ()` |
| `OVma` | func | 3021 | `(i32 i32) -> (i32 i32)` |
| `xDsZ` | func | 2507 | `(i32) -> (i32)` |
| `G86I` | func | 1537 | `(i32 i32 i32) -> (i32)` |
| `lFUV` | func | 2382 | `(i32 i32) -> (i32)` |
| `mrTt` | func | 672 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `QbWy` | func | 2480 | `(i32) -> (i32)` |
| `qoF3` | func | 1250 | `(i32 i32) -> (i32)` |
| `NWR1` | func | 3072 | `(i32 i32) -> ()` |
| `soiD` | func | 2039 | `(i32 f64 f64 f64) -> (i32)` |
| `nRgm` | func | 2678 | `(i32 i32) -> ()` |
| `Wqhx` | func | 2517 | `(i32) -> (i32)` |
| `L8I7` | func | 1522 | `(i32 i32) -> (i32)` |
| `uGEP` | func | 2665 | `(i32 i32) -> ()` |
| `sAQJ` | func | 886 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `d4vz` | func | 610 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `peDt` | func | 3015 | `(i32 i32) -> (i32 i32)` |
| `ne2l` | func | 2019 | `(i32 f64) -> (i32)` |
| `izfp` | func | 2303 | `(i32 i32) -> ()` |
| `Ufem` | func | 3017 | `(i32 i32) -> (i32 i32)` |
| `p2FD` | func | 1590 | `(i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `y4pZ` | func | 1898 | `(i32) -> ()` |
| `o42A` | func | 735 | `(i32) -> (i32)` |
| `bCQW` | func | 3042 | `() -> (i32 i32)` |
| `xWR8` | func | 1397 | `(i32 f64 f64) -> (i32)` |
| `eTL5` | func | 2488 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 740 · max 740
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2024384, `i32` = i32.const 2024964

## Functions

- 2,930 bodies · 4,076,337 code bytes · avg 1.4 KB
- instruction scan: 2,930 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 156 |
| <= 64 bytes | 103 |
| <= 128 bytes | 255 |
| <= 256 bytes | 374 |
| <= 512 bytes | 683 |
| <= 1024 bytes | 590 |
| <= 2048 bytes | 426 |
| <= 4096 bytes | 184 |
| <= 8192 bytes | 93 |
| <= 16384 bytes | 32 |
| > 16384 bytes | 34 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 218 | 195,073 | 88,356 | local.get×25977, i32.const×9822, i32.load×5552, local.set×4795, local.tee×4567 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 107,789 | 52,285 | local.get×14621, i32.const×6216, i32.add×3024, local.set×2957, i32.load×2872 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 130 | 46,699 | 21,474 | local.get×6240, i32.const×2842, local.set×1235, i32.add×1137, i32.load×1019 |
| 3 | `(i32 i32) -> ()` | 105 | 36,606 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 58 | 29,787 | 14,312 | local.get×4209, i32.const×1738, i32.load×1042, local.set×931, i32.add×820 |
| 5 | `(i32 i32) -> ()` | 90 | 26,046 | 12,563 | local.get×3702, i32.const×1379, local.set×779, i32.load×721, local.tee×698 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 9 | `(i32 i32 i32) -> (i32)` | 74 | 22,653 | 10,819 | local.get×2894, i32.const×1298, i32.load×755, local.set×500, i32.add×479 |
| 10 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 11 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 12 | `(i32 i32 i32) -> (i32)` | 77 | 18,923 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 16 | `(i32 i32) -> ()` | 96 | 31,835 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 18 | `(i32 i32 i32 i32 i32 i32) -> ()` | 153 | 17,217 | 8,058 | local.get×2506, i32.const×894, local.set×541, i32.load×399, i32.add×366 |
| 23 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 24 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,817 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 34 | `(i32 i32 i32 i32 i32) -> ()` | 65 | 18,015 | 8,704 | local.get×2378, i32.const×1095, local.set×628, local.tee×459, i32.add×442 |
| 71 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,605 | 13,066 | local.get×3810, i32.const×1687, i32.load×857, local.set×788, i32.add×672 |
| 200 | `(i32 i32) -> ()` | 10 | 30,134 | 14,535 | local.get×5127, i32.load×1394, i32.const×1130, end×911, i32.add×829 |
| 220 | `(i32) -> ()` | 19 | 23,308 | 10,931 | local.get×2739, i32.load×1499, i32.const×1189, local.tee×1013, end×857 |
| 735 | `(i32 i32) -> ()` | 139 | 42,975 | 20,266 | local.get×5275, i32.const×2347, local.tee×1198, i32.add×1066, local.set×1006 |
| 736 | `(i32 i32 i32 i32) -> ()` | 54 | 21,809 | 10,215 | local.get×2971, i32.const×1257, i32.load×778, i32.add×634, br_if×536 |
| 1599 | `(i32 i32) -> (i32)` | 182 | 55,130 | 19,838 | local.get×6600, i32.const×2596, i64.store×1935, i64.const×1087, i64.load×1068 |
| 2010 | `(i32 i32) -> ()` | 111 | 39,746 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2612 | `(i32 i32) -> ()` | 398 | 142,193 | 64,164 | local.get×18413, i32.const×8006, local.set×3828, i32.load×3150, end×2805 |
| 2882 | `(i32 i32 i32 i32) -> ()` | 137 | 31,374 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2901 | `(i32 i32) -> ()` | 143 | 33,660 | 15,072 | local.get×4234, i32.const×1988, local.set×803, local.tee×732, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILLUM
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 545,914 |
| `i32.const` | 227,790 |
| `local.tee` | 101,473 |
| `i32.load` | 95,347 |
| `local.set` | 95,239 |
| `i32.add` | 88,016 |
| `end` | 80,077 |
| `br_if` | 65,184 |
| `i32.store` | 47,003 |
| `block` | 37,619 |
| `i64.const` | 32,893 |
| `i64.store` | 32,114 |
| `if` | 30,606 |
| `call` | 29,554 |
| `i32.sub` | 24,904 |
| `i64.load` | 23,787 |
| `br` | 23,446 |
| `i32.eqz` | 19,773 |
| `select` | 17,421 |
| `i32.shl` | 16,613 |
| `i32.and` | 16,505 |
| `i32.ne` | 16,083 |
| `i32.load8_u` | 15,107 |
| `i32.eq` | 14,068 |
| `i32.store8` | 12,722 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 2,930/2,930 (degraded: 0)
