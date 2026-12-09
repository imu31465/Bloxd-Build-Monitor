# WASM module: `bloxd_wasm_webgl1_bg`

> environment **preprod.bloxd.io** · build `8wx45.6e265ffb` · analyzed 2026-12-10T00:50:08+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl1_bg.a9fc70bf747185a32e8c.wasm
> 5,210,713 bytes (5.0 MB) · sha256 `6db6720d8ca37747…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,191,237 → 5,210,713 bytes (+19,476)
- defined functions 3,049 → 3,083
- code bytes 4,277,958 → 4,296,617
- data bytes 862,600 → 863,264
- name-section module id `243d14391516884d.11095` → `14178a8d928d9511.11165`
- export signatures: +1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)`; -1 × `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,083 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,296,617 (4.1 MB) |
| Total local variables | 33,133 |
| Instructions (scanable bodies) | 2,014,213 |
| Data segments / bytes | 4,201 / 863,264 |
| Element segments / entries | 1 / 772 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `14178a8d928d9511.11165` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,600 | 186 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,143 | 3083 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,551 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,302,293 | 3083 |
| 11 | data | 897,219 | 4201 |
| 0 | custom:name | 30 | — |

## Types

186 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Zg53.VY4Q` | memory | `[128..14648]` |
| 0 | `Zg53.J1r5` | func | `(i32) -> (f64)` |
| 1 | `Zg53.g0Pp` | func | `(i32) -> (i32)` |
| 2 | `Zg53.octy` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `Zg53.FY2o` | func | `(i32) -> (i32)` |
| 4 | `Zg53.chiq` | func | `(i32) -> ()` |
| 5 | `Zg53.RMEc` | func | `(i32 i32) -> ()` |
| 6 | `Zg53.KncT` | func | `(i32 i32) -> ()` |
| 7 | `Zg53.wi0B` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `Zg53.Ue7S` | func | `(i32 i32) -> (i32)` |
| 9 | `Zg53.jasg` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `Zg53.Mjko` | func | `(i32 i32) -> (i32)` |
| 11 | `Zg53.XrdQ` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `Zg53.zawH` | func | `(i32) -> (i32)` |
| 13 | `Zg53.DcWF` | func | `(i32 i32) -> (i32)` |
| 14 | `Zg53.DWeu` | func | `(i32 i32) -> (i32)` |
| 15 | `Zg53.WiuA` | func | `(i32 i32) -> ()` |
| 16 | `Zg53.j7Wq` | func | `(i32) -> (i32)` |
| 17 | `Zg53.hiqC` | func | `(i32) -> (i32)` |
| 18 | `Zg53.tmjl` | func | `(i32) -> (i32)` |
| 19 | `Zg53.NrIV` | func | `(i32 i32 i32) -> (i32)` |
| 20 | `Zg53.PUp2` | func | `(i32) -> ()` |
| 21 | `Zg53.vZ8f` | func | `(i32 i32) -> ()` |
| 22 | `Zg53.dnfL` | func | `(i32 i32) -> ()` |
| 23 | `Zg53.NHZG` | func | `(i32 i32) -> (i32)` |
| 24 | `Zg53.XqzS` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `Zg53.HJKe` | func | `(i32) -> (i32)` |
| 26 | `Zg53.XCbE` | func | `() -> (f64)` |
| 27 | `Zg53.Vbkj` | func | `(i32 i32) -> ()` |
| 28 | `Zg53.FYG8` | func | `(i32) -> (i32)` |
| 29 | `Zg53.R45r` | func | `(i32) -> (i32)` |
| 30 | `Zg53.RgxR` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `Zg53.BcQO` | func | `(i32) -> (i32)` |
| 32 | `Zg53.EbGZ` | func | `(i32) -> (i32)` |
| 33 | `Zg53.hL9X` | func | `(i32) -> (i32)` |
| 34 | `Zg53.u4IN` | func | `(i32 i32) -> (i32)` |
| 35 | `Zg53.YzLN` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `Zg53.gwuV` | func | `(i32) -> (i32)` |
| 37 | `Zg53.Is8v` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `Zg53.YOoZ` | func | `(i32) -> (i32)` |
| 39 | `Zg53.OacQ` | func | `(i32 i32) -> ()` |
| 40 | `Zg53.RmoT` | func | `(i32 i32) -> (i32)` |
| 41 | `Zg53.MCDp` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `Zg53.ePgT` | func | `(i32) -> (i32)` |
| 43 | `Zg53.OcJI` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `Zg53.ochN` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `Zg53.Quji` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 46 | `Zg53.MX6F` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 47 | `Zg53.ypOB` | func | `() -> (i32)` |
| 48 | `Zg53.vb78` | func | `(i32) -> ()` |
| 49 | `Zg53.R1HL` | func | `(i32 i32 i32) -> ()` |
| 50 | `Zg53.z7SZ` | func | `(i32 i32) -> ()` |
| 51 | `Zg53.bokk` | func | `(i32 i32) -> ()` |
| 52 | `Zg53.ruEP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 53 | `Zg53.ydF3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 54 | `Zg53.rBUm` | func | `(i32 f32 f32) -> ()` |
| 55 | `Zg53.fgC5` | func | `(i32 f32 f32) -> ()` |
| 56 | `Zg53.J8yW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `Zg53.Mdh3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `Zg53.I4jb` | func | `(i32 i32 i32 i32) -> ()` |
| 59 | `Zg53.bBVs` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `Zg53.TUW6` | func | `(i32 i32 i32) -> ()` |
| 61 | `Zg53.mkCf` | func | `(i32 i32 i32) -> ()` |
| 62 | `Zg53.MEUj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 63 | `Zg53.A7U2` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 64 | `Zg53.Lbrm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `Zg53.raGj` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 66 | `Zg53.dqUZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 67 | `Zg53.VKQf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `Zg53.I6EJ` | func | `(i32) -> (i32)` |
| 69 | `Zg53.DH1N` | func | `(i32) -> ()` |
| 70 | `Zg53.MQPS` | func | `(i32) -> (i32)` |
| 71 | `Zg53.XYeZ` | func | `(i32 i32) -> (i32)` |
| 72 | `Zg53.GkZu` | func | `(i32 i32 i32) -> (i32)` |
| 73 | `Zg53.KJBe` | func | `(i32 i32 i32) -> ()` |
| 74 | `Zg53.ZFGR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 75 | `Zg53.waHY` | func | `() -> (f64)` |
| 76 | `Zg53.TkzW` | func | `() -> (f64)` |
| 77 | `Zg53.gGh5` | func | `(i32 i32) -> ()` |
| 78 | `Zg53.hBTf` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 79 | `Zg53.x1kC` | func | `(i32 i32 i32) -> ()` |
| 80 | `Zg53.iVLT` | func | `(i32 i32 i32) -> ()` |
| 81 | `Zg53.hICT` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 82 | `Zg53.RJZx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 83 | `Zg53.Vcuq` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `Zg53.JhEu` | func | `(i32 i32) -> ()` |
| 85 | `Zg53.kW6a` | func | `(i32 i32) -> ()` |
| 86 | `Zg53.sQbK` | func | `(i32 i32 i32) -> ()` |
| 87 | `Zg53.YR9Q` | func | `(i32 i32 i32) -> ()` |
| 88 | `Zg53.lWEx` | func | `(i32) -> (i32)` |
| 89 | `Zg53.YW08` | func | `(i32 i32) -> ()` |
| 90 | `Zg53.gWdG` | func | `(i32 i32) -> ()` |
| 91 | `Zg53.Axzc` | func | `(i32 i32 i32) -> ()` |
| 92 | `Zg53.h9TJ` | func | `(i32 i32 i32) -> ()` |
| 93 | `Zg53.rb9e` | func | `(i32) -> (i32)` |
| 94 | `Zg53.bZ0E` | func | `(i32) -> (i32)` |
| 95 | `Zg53.gh1Q` | func | `(i32 i32) -> (i32)` |
| 96 | `Zg53.Xxe3` | func | `(i32 i32) -> (i32)` |
| 97 | `Zg53.aNka` | func | `(i32 i32) -> ()` |
| 98 | `Zg53.JdWN` | func | `(i32 i32) -> ()` |
| 99 | `Zg53.oUsy` | func | `(i32 i32 i32) -> ()` |
| 100 | `Zg53.raSi` | func | `(i32 i32 i32) -> ()` |
| 101 | `Zg53.ROgb` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `Zg53.ZQKP` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `Zg53.VVBQ` | func | `(i32 i32 f32) -> ()` |
| 104 | `Zg53.N8ZW` | func | `(i32 i32 f32) -> ()` |
| 105 | `Zg53.RWOw` | func | `(i32 i32 i32) -> ()` |
| 106 | `Zg53.tfKL` | func | `(i32 i32 i32) -> ()` |
| 107 | `Zg53.uDVk` | func | `(i32 i32 i32) -> ()` |
| 108 | `Zg53.A9lv` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `Zg53.CIOh` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `Zg53.kaNA` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `Zg53.gObd` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `Zg53.nBCz` | func | `(i32 i32) -> ()` |
| 113 | `Zg53.JSVZ` | func | `(i32 i32) -> ()` |
| 114 | `Zg53.xG7S` | func | `(i32 i32) -> ()` |
| 115 | `Zg53.OZ9D` | func | `(i32 i32) -> ()` |
| 116 | `Zg53.vqVF` | func | `(i32) -> (i32)` |
| 117 | `Zg53.KB89` | func | `(i32) -> (i32)` |
| 118 | `Zg53.umY5` | func | `(i32) -> (i32)` |
| 119 | `Zg53.TZtE` | func | `(i32) -> (i32)` |
| 120 | `Zg53.MdtA` | func | `(i32 i32) -> ()` |
| 121 | `Zg53.Oe8K` | func | `(i32 i32) -> ()` |
| 122 | `Zg53.dQCx` | func | `(i32 i32) -> ()` |
| 123 | `Zg53.Aoww` | func | `(i32 i32) -> ()` |
| 124 | `Zg53.LZUO` | func | `(i32 i32) -> (i32)` |
| 125 | `Zg53.Nedn` | func | `(i32 i32) -> (i32)` |
| 126 | `Zg53.cyMx` | func | `(i32 i32 i32 i32) -> ()` |
| 127 | `Zg53.zMqh` | func | `(i32 i32 i32 i32) -> ()` |
| 128 | `Zg53.hxQi` | func | `(i32) -> (i32)` |
| 129 | `Zg53.m1Yp` | func | `(i32) -> (i32)` |
| 130 | `Zg53.qLAc` | func | `(i32 i32) -> ()` |
| 131 | `Zg53.NLSq` | func | `(i32 i32) -> ()` |
| 132 | `Zg53.lbOH` | func | `(i32) -> (i32)` |
| 133 | `Zg53.AeY2` | func | `(i32) -> (i32)` |
| 134 | `Zg53.Gpjg` | func | `(i32) -> (i32)` |
| 135 | `Zg53.VYoE` | func | `(i32 i32) -> ()` |
| 136 | `Zg53.W7Cv` | func | `(i32 i32) -> ()` |
| 137 | `Zg53.c7mP` | func | `(i32 i32 i32) -> ()` |
| 138 | `Zg53.fiXo` | func | `(i32 i32 i32) -> ()` |
| 139 | `Zg53.S2ox` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 140 | `Zg53.sIo3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 141 | `Zg53.QPIe` | func | `(i32 i32) -> ()` |
| 142 | `Zg53.v8QO` | func | `(i32 i32 i32) -> ()` |
| 143 | `Zg53.Xgbs` | func | `(i32 i32 i32) -> ()` |
| 144 | `Zg53.kQ06` | func | `(i32 i32 i32 i32) -> (i32)` |
| 145 | `Zg53.rb5G` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `Zg53.dPYO` | func | `(i32 i32 i32) -> ()` |
| 147 | `Zg53.t41P` | func | `(i32 i32 i32) -> ()` |
| 148 | `Zg53.Dc7t` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `Zg53.m3Mk` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `Zg53.MEez` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `Zg53.bPgy` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `Zg53.gWcq` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 153 | `Zg53.X08G` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `Zg53.dMBO` | func | `(i32) -> (i32)` |
| 155 | `Zg53.IHuC` | func | `(i32) -> (i32)` |
| 156 | `Zg53.R3oE` | func | `(i32) -> (i32)` |
| 157 | `Zg53.k6mR` | func | `(i32) -> (i32)` |
| 158 | `Zg53.Fh8z` | func | `() -> (i32)` |
| 159 | `Zg53.LJmu` | func | `() -> (i32)` |
| 160 | `Zg53.mE1H` | func | `() -> (i32)` |
| 161 | `Zg53.HrBj` | func | `() -> (i32)` |
| 162 | `Zg53.Vga7` | func | `(i32 i32) -> (i32)` |
| 163 | `Zg53.bls4` | func | `(i32) -> ()` |
| 164 | `Zg53.ON05` | func | `(i32 i32) -> (i32)` |
| 165 | `Zg53.lkP5` | func | `(i32) -> (i32)` |
| 166 | `Zg53.gMRm` | func | `(i32) -> (i32)` |
| 167 | `Zg53.KVu0` | func | `(i32 i32) -> ()` |
| 168 | `Zg53.O4Wd` | func | `(i32) -> (i32)` |
| 169 | `Zg53.gpsn` | func | `(i32 i32) -> ()` |
| 170 | `Zg53.SMFV` | func | `(i32) -> (i32)` |
| 171 | `Zg53.lXMN` | func | `(i32) -> (i32)` |
| 172 | `Zg53.c1kE` | func | `(i32) -> ()` |
| 173 | `Zg53.eoGI` | func | `(i32 i32 i32) -> (i32)` |
| 174 | `Zg53.uiWU` | func | `(i32) -> (i32)` |
| 175 | `Zg53.AOTP` | func | `(i32) -> (i32)` |
| 176 | `Zg53.Fbog` | func | `(i32 i32) -> (i32)` |
| 177 | `Zg53.HkXN` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `Zg53.wutN` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `Zg53.fbiR` | func | `(i32) -> (i32)` |
| 180 | `Zg53.aVJZ` | func | `(i32) -> (i32)` |
| 181 | `Zg53.YDSx` | func | `(i32) -> (i32)` |
| 182 | `Zg53.albt` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `Zg53.HeXj` | func | `(i32 i32 i32 i32) -> ()` |
| 184 | `Zg53.XOfY` | func | `(i32 i32) -> ()` |
| 185 | `Zg53.voj1` | func | `(i32 i32 i32) -> ()` |
| 186 | `Zg53.jDnz` | func | `(i32 i32) -> ()` |
| 187 | `Zg53.vBHs` | func | `(i32 i32 i32) -> ()` |
| 188 | `Zg53.B4x1` | func | `(i32 i32) -> ()` |
| 189 | `Zg53.vN6M` | func | `(i32 i32) -> ()` |
| 190 | `Zg53.Axsu` | func | `(i32 i32) -> ()` |
| 191 | `Zg53.PIzF` | func | `(i32 i32) -> ()` |
| 192 | `Zg53.K6oN` | func | `(i32) -> (i32)` |
| 193 | `Zg53.YTlZ` | func | `(i32 i32) -> (i32)` |
| 194 | `Zg53.bCXg` | func | `(i32) -> ()` |
| 195 | `Zg53.GCt1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 196 | `Zg53.P2ym` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 197 | `Zg53.O2YO` | func | `(i32 i32) -> ()` |
| 198 | `Zg53.oWuh` | func | `(i32 i32) -> ()` |
| 199 | `Zg53.zbNZ` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 200 | `Zg53.Iyyo` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 201 | `Zg53.yE9k` | func | `(i32 f32) -> ()` |
| 202 | `Zg53.NEsG` | func | `(i32 f32) -> ()` |
| 203 | `Zg53.yMjN` | func | `(i32 i32) -> ()` |
| 204 | `Zg53.YU7b` | func | `(i32 i32) -> ()` |
| 205 | `Zg53.fNzU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `Zg53.j4sQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `Zg53.xR0c` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `Zg53.Bjw5` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `Zg53.aZG1` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `Zg53.ZAbP` | func | `(i32) -> (i32)` |
| 211 | `Zg53.O2Lm` | func | `(i32) -> (i32)` |
| 212 | `Zg53.iqvE` | func | `(i32 i32 i32) -> ()` |
| 213 | `Zg53.CgQn` | func | `(i32 i32 i32) -> ()` |
| 214 | `Zg53.dfj8` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `Zg53.WBRX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `Zg53.nmgk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `Zg53.lL5R` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `Zg53.OARe` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `Zg53.N6dv` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `Zg53.aoSG` | func | `(i32 i32) -> ()` |
| 221 | `Zg53.BJ5Y` | func | `(i32 i32) -> ()` |
| 222 | `Zg53.HExi` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `Zg53.R7eX` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `Zg53.GwUb` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `Zg53.ODpL` | func | `(i32 i32) -> ()` |
| 226 | `Zg53.inMR` | func | `(i32 i32) -> ()` |
| 227 | `Zg53.g6EI` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `Zg53.xvun` | func | `(i32) -> (i32)` |
| 229 | `Zg53.L3iD` | func | `(i32) -> (i32)` |
| 230 | `Zg53.ogUZ` | func | `(i32 i32) -> ()` |
| 231 | `Zg53.VOiL` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `Zg53.qZrn` | func | `(i32 i32) -> ()` |
| 233 | `Zg53.JRnj` | func | `(i32 i32) -> ()` |
| 234 | `Zg53.iIa3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `Zg53.nJ7X` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `Zg53.IjJE` | func | `(i32 i32 i32) -> ()` |
| 237 | `Zg53.sKSt` | func | `(i32 i32 i32) -> ()` |
| 238 | `Zg53.y7uR` | func | `(i32 i32) -> ()` |
| 239 | `Zg53.tDY9` | func | `(i32 i32) -> ()` |
| 240 | `Zg53.MdRf` | func | `(i32 i32) -> ()` |
| 241 | `Zg53.Yv98` | func | `(i32 i32) -> ()` |
| 242 | `Zg53.hr4p` | func | `(i32 i32) -> ()` |
| 243 | `Zg53.mPdv` | func | `(i32 i32) -> ()` |
| 244 | `Zg53.WVez` | func | `(i32 f32 f32) -> ()` |
| 245 | `Zg53.DdRS` | func | `(i32 f32 f32) -> ()` |
| 246 | `Zg53.YKVn` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `Zg53.A7PH` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `Zg53.YVJs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `Zg53.WbKg` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `Zg53.X7cd` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `Zg53.Susa` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `Zg53.gp0e` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `Zg53.XBob` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `Zg53.hEx5` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `Zg53.PQJE` | func | `(i32) -> ()` |
| 256 | `Zg53.REA5` | func | `(i32 i32) -> ()` |
| 257 | `Zg53.vPij` | func | `(i32 i32) -> ()` |
| 258 | `Zg53.jxHB` | func | `(i32 i32) -> ()` |
| 259 | `Zg53.GWaX` | func | `(i32 i32) -> ()` |
| 260 | `Zg53.HucM` | func | `(i32 i32) -> ()` |
| 261 | `Zg53.gWaO` | func | `(i32 i32) -> ()` |
| 262 | `Zg53.HR8l` | func | `(i32 i32) -> ()` |
| 263 | `Zg53.V5S2` | func | `(i32 i32) -> ()` |
| 264 | `Zg53.EcXO` | func | `(i32) -> (i32)` |
| 265 | `Zg53.Ke22` | func | `(i32) -> (i32)` |
| 266 | `Zg53.YWyU` | func | `(i32) -> (i32)` |
| 267 | `Zg53.RoXq` | func | `(i32) -> (i32)` |
| 268 | `Zg53.MRzO` | func | `(i32) -> ()` |
| 269 | `Zg53.YDNT` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `Zg53.jFDf` | func | `(i32) -> ()` |
| 271 | `Zg53.Y55j` | func | `(i32) -> (i32)` |
| 272 | `Zg53.Tiy5` | func | `(i32) -> (i32)` |
| 273 | `Zg53.KoNs` | func | `(i32 i32) -> ()` |
| 274 | `Zg53.bRKB` | func | `(i32) -> ()` |
| 275 | `Zg53.HBnn` | func | `(i32 i32) -> ()` |
| 276 | `Zg53.ZTQ2` | func | `(i32) -> (i32)` |
| 277 | `Zg53.bIiC` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `Zg53.EKs3` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `Zg53.yADa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `Zg53.xwZI` | func | `(i32 i32) -> (i32)` |
| 281 | `Zg53.f5x9` | func | `(i32 i32) -> (i32)` |
| 282 | `Zg53.qeEb` | func | `(i32 i32) -> (i32)` |
| 283 | `Zg53.ls7D` | func | `(f64) -> (i32)` |
| 284 | `Zg53.lbzP` | func | `(i32 i32) -> (i32)` |
| 285 | `Zg53.mzLb` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `hEUQ` | func | 1738 | `(i32) -> ()` |
| `CL7M` | func | 1317 | `(i32 i32 i32) -> (i32)` |
| `aMi4` | func | 689 | `(i32 i32) -> (i32)` |
| `maZa` | func | 3160 | `(i32 i32 i32) -> (i32 i32)` |
| `lvzD` | func | 2732 | `(i32 i32) -> ()` |
| `TMMG` | func | 1152 | `(i32 i32) -> (i32)` |
| `DWWh` | func | 2610 | `(i32) -> (i32)` |
| `Iobb` | func | 1553 | `(i32 i32 i32 i32) -> (i32)` |
| `KxGd` | func | 3164 | `(i32 i32) -> (i32 i32)` |
| `mado` | func | 2712 | `(i32) -> ()` |
| `VAMs` | func | 2648 | `(i32) -> (i32)` |
| `E5gd` | func | 3176 | `(i32) -> (i32 i32)` |
| `HFsm` | func | 2626 | `(i32) -> ()` |
| `PR1T` | func | 1817 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FB86` | func | 2628 | `(i32) -> (i32)` |
| `YuUG` | func | 1559 | `(i32 i32) -> (i32)` |
| `p7b4` | func | 2115 | `(i32 f64) -> (i32)` |
| `K15p` | func | 2389 | `(i32 i32) -> ()` |
| `kp9e` | func | 2237 | `(i32) -> (i32)` |
| `NyYL` | func | 2305 | `(i32 i32) -> (i32)` |
| `o9Ec` | func | 2031 | `(i32) -> (i32)` |
| `hBKR` | func | 2422 | `(i32 i32) -> ()` |
| `IACl` | func | 1153 | `(i32 i32) -> ()` |
| `QuMO` | func | 2616 | `(i32) -> (i32)` |
| `vlSN` | func | 2475 | `(i32 i32) -> (i32)` |
| `a3MW` | func | 1318 | `(i32 i32 i32) -> ()` |
| `E2mI` | func | 1574 | `(i32 i32) -> (i32)` |
| `yiI6` | func | 3283 | `() -> ()` |
| `Yeyw` | global | 1 | `` |
| `z4JV` | func | 1957 | `(i32 i32) -> ()` |
| `kFc0` | func | 2132 | `(i32 f64 f64 f64) -> (i32)` |
| `Jb7H` | func | 1968 | `(i32 i32) -> (i32)` |
| `YZQi` | func | 2331 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GwaL` | func | 1271 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Inxj` | func | 3177 | `(i32) -> (i32 i32)` |
| `o9XD` | func | 3167 | `(i32 i32) -> (i32 i32)` |
| `FOjW` | func | 3275 | `(i32 i32 i32) -> ()` |
| `DhNI` | func | 1665 | `(i32 i32) -> ()` |
| `o3Bu` | func | 2088 | `(i32 i32) -> ()` |
| `QqZv` | func | 940 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `ZKdq` | func | 2048 | `(i32) -> (i32)` |
| `vIE0` | func | 2625 | `(i32 i32) -> ()` |
| `fA3V` | func | 2611 | `(i32) -> (i32)` |
| `C0aV` | func | 950 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FjDQ` | func | 3282 | `(i32) -> ()` |
| `t9ms` | func | 2733 | `() -> (i32)` |
| `ldaJ` | func | 1216 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rcNt` | func | 2614 | `(i32) -> (i32)` |
| `H38U` | func | 1473 | `(i32 i32) -> (i32)` |
| `yVvP` | func | 2640 | `(i32 i32) -> (i32)` |
| `WAyx` | func | 726 | `(f64) -> (f64)` |
| `WcdT` | func | 1778 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `XEPa` | func | 1669 | `(i32 f64 f64 f64) -> (i32)` |
| `Za5G` | func | 2649 | `(i32) -> (i32)` |
| `ebnb` | func | 2609 | `(i32) -> (f64)` |
| `Is2y` | func | 1837 | `(i32 i32) -> (i32)` |
| `Cfd4` | func | 3165 | `(i32 i32) -> (i32 i32)` |
| `AMQE` | func | 3188 | `() -> (i32 i32)` |
| `cXit` | func | 738 | `(i32 i32) -> (i32)` |
| `JKWR` | func | 1505 | `() -> (i32)` |
| `le4O` | func | 1621 | `(i32 i32 i32 i32) -> (i32)` |
| `LJ99` | func | 1343 | `(i32) -> (i32)` |
| `qm1v` | func | 1297 | `(i32 i32) -> (i32)` |
| `O4ro` | func | 1586 | `(i32 i32) -> (i32)` |
| `a7AS` | func | 2940 | `(i32) -> (i32)` |
| `mOnB` | func | 3135 | `(i32 i32 i32 i32) -> (i32)` |
| `bUru` | func | 2612 | `(i32) -> (i32)` |
| `XW4E` | func | 2630 | `(i32 i32) -> ()` |
| `e2fu` | func | 3211 | `(i32 i32 i32 i32) -> ()` |
| `Gypq` | func | 2692 | `(i32) -> ()` |
| `Eg5R` | func | 2615 | `(i32) -> (i32)` |
| `TxMy` | func | 3175 | `(i32) -> (i32 i32)` |
| `mlKz` | func | 3359 | `() -> (i32)` |
| `yxme` | func | 3166 | `(i32 i32) -> (i32 i32)` |
| `JOW3` | func | 1454 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `UCiL` | func | 2678 | `(i32 i32) -> ()` |
| `umgh` | func | 1905 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `GVRW` | func | 921 | `(i32 i32) -> (i32)` |
| `TARO` | func | 2506 | `(i32 i32) -> (i32)` |
| `bVm3` | func | 3129 | `(i32 i32) -> (i32)` |
| `B7Fl` | func | 1384 | `(i32 i32) -> (i32)` |
| `DZlo` | func | 2566 | `(i32) -> (i32)` |
| `IUek` | func | 1924 | `(i32 i32 i32 i32) -> (i32)` |
| `yUTq` | func | 3247 | `() -> (i32)` |
| `FEth` | func | 3174 | `(i32) -> (i32 i32)` |
| `UyIV` | func | 3335 | `(i32) -> (i32)` |
| `uP9J` | func | 1501 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `XrP9` | func | 3189 | `() -> (i32 i32)` |
| `Q5uX` | func | 2639 | `(i32) -> (i32)` |
| `TqXy` | func | 3159 | `(i32 i32 i32) -> (i32 i32)` |
| `cA3a` | func | 2418 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `zqi3` | func | 646 | `(i32 i32) -> (i32)` |
| `bedK` | func | 2469 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `IXLn` | func | 1265 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `P1jO` | func | 1400 | `(i32 i32 i32) -> (i32)` |
| `qNnA` | func | 3177 | `(i32) -> (i32 i32)` |
| `PCgO` | func | 2274 | `(i32 i32) -> (i32)` |
| `rS5D` | func | 2617 | `(i32) -> (i32)` |
| `fupn` | func | 2950 | `(i32) -> (i32)` |
| `TiYV` | func | 1381 | `(i32) -> ()` |
| `dAST` | func | 2613 | `(i32) -> (i32)` |
| `N5O4` | func | 3291 | `(i32) -> ()` |
| `Zetw` | func | 1509 | `(i32) -> (i32)` |
| `Zuwt` | func | 702 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `EXke` | func | 435 | `(i32 f64 i32) -> (i32)` |
| `yiRP` | func | 1549 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kNrE` | func | 2390 | `(i32 f64) -> (i32)` |
| `vQ6x` | func | 2451 | `(i32 i32 i32 i32) -> ()` |
| `Uc9V` | func | 790 | `(i32 i32 i32) -> (i32)` |
| `Uf1R` | func | 2629 | `(i32) -> (i32)` |
| `a6rD` | func | 884 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `oNRn` | func | 727 | `(i32) -> (i32)` |
| `MNE9` | func | 1358 | `(i32 i32) -> (i32)` |
| `ejL6` | func | 2180 | `(i32 i32) -> (i32)` |
| `m56H` | func | 2927 | `(i32) -> (i32)` |
| `xBzo` | func | 1335 | `(i32) -> (i32)` |
| `eAb6` | func | 2983 | `(i32) -> (i32)` |
| `HR3a` | func | 2596 | `(i32) -> (i32)` |
| `hJpf` | func | 1600 | `(i32 i32 i32) -> (i32)` |
| `UIj3` | func | 1449 | `(i32 f64 f64) -> (i32)` |
| `HzHR` | func | 2693 | `() -> (i32)` |
| `D4It` | func | 2049 | `(i32 i32 i32 i32) -> ()` |
| `Uqez` | func | 2153 | `(i32 i32) -> ()` |
| `GwII` | func | 3170 | `(i32 i32) -> (i32 i32)` |
| `IfjN` | func | 1709 | `(i32 i32 i32 i32) -> (i32)` |
| `CC6S` | func | 1982 | `(i32) -> ()` |
| `wgdI` | func | 2618 | `(i32) -> (i32)` |
| `XBl6` | func | 2650 | `(i32) -> (i32)` |
| `oDrF` | func | 1949 | `(i32 i32 f64 f64 f64) -> ()` |
| `KGQT` | func | 3220 | `(i32 i32) -> ()` |
| `hhfY` | func | 2519 | `(i32 i32 i32 i32) -> (i32)` |
| `aVdQ` | func | 3190 | `() -> (i32 i32)` |
| `Bn65` | func | 2920 | `(i32) -> (i32)` |
| `IFds` | func | 2595 | `(i32 i32) -> ()` |
| `K7FK` | func | 1823 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `wjDz` | func | 765 | `(i32 i32 i32 i32) -> (i32)` |
| `PVIo` | func | 3219 | `(i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `yaoG` | func | 3178 | `(i32) -> (i32 i32)` |
| `wokK` | func | 1448 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `oOKG` | func | 2631 | `(i32) -> (i32)` |
| `R0SC` | func | 1531 | `(i32 i32 i32 i32) -> ()` |
| `U3qK` | func | 613 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `MDyq` | func | 2474 | `(i32 i32) -> (i32)` |
| `fhf0` | func | 3336 | `(i32) -> ()` |
| `xvTa` | func | 1889 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `soAk` | func | 2961 | `(i32) -> ()` |
| `SlQ9` | func | 3358 | `() -> (i32)` |
| `sn9k` | func | 3169 | `(i32 i32) -> (i32 i32)` |
| `I3fV` | func | 920 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `SOGE` | func | 1975 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `ja9h` | func | 2804 | `(i32 i32) -> ()` |
| `FU3p` | func | 1899 | `() -> (i32)` |
| `XXQy` | func | 3330 | `() -> (f64)` |
| `a6tE` | func | 2476 | `(i32 i32) -> (i32)` |
| `l0Me` | func | 2262 | `(i32 f64) -> (i32)` |
| `bwL2` | func | 3168 | `(i32 i32) -> (i32 i32)` |
| `mqUV` | global | 2 | `` |
| `jkAG` | func | 1590 | `(i32 f64) -> (f64)` |
| `gPLo` | func | 1587 | `(i32 i32) -> (i32)` |
| `pvLe` | func | 2477 | `(i32 i32) -> (i32)` |
| `jz95` | func | 2816 | `(i32 i32) -> ()` |
| `AvyJ` | func | 1653 | `(i32 i32) -> (i32)` |
| `q1g3` | func | 2546 | `(i32) -> (i32)` |
| `LGrc` | func | 580 | `(i32 i32 i32) -> (i32)` |
| `hd2h` | func | 3141 | `(i32 i32) -> ()` |
| `S6lt` | func | 2641 | `(i32 i32) -> (i32)` |
| `cJkP` | func | 1266 | `(i32 i32 i32 i32) -> (i32)` |
| `GPPd` | func | 3108 | `() -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 773 · max 773
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2082832, `i32` = i32.const 2083476

## Functions

- 3,083 bodies · 4,296,617 code bytes · avg 1.4 KB
- instruction scan: 3,083 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 164 |
| <= 64 bytes | 105 |
| <= 128 bytes | 260 |
| <= 256 bytes | 394 |
| <= 512 bytes | 737 |
| <= 1024 bytes | 621 |
| <= 2048 bytes | 436 |
| <= 4096 bytes | 198 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 34 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,972 | 89,884 | local.get×26492, i32.const×9934, i32.load×5732, local.set×4937, local.tee×4628 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 142 | 110,426 | 53,522 | local.get×14979, i32.const×6385, i32.add×3166, local.set×3017, i32.load×2965 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 133 | 60,146 | 27,252 | local.get×7957, i32.const×3459, local.set×1478, i32.add×1348, i32.load×1314 |
| 3 | `(i32 i32) -> ()` | 69 | 36,709 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 4 | `(i32 i32) -> ()` | 101 | 32,759 | 15,131 | local.get×4202, i32.const×1455, local.set×902, local.tee×818, i32.load×758 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32) -> ()` | 15 | 20,118 | 9,582 | local.get×2387, i32.load×1239, local.tee×1005, i32.const×937, end×679 |
| 8 | `(i32 i32 i32) -> (i32)` | 71 | 24,650 | 11,684 | local.get×3354, i32.const×1383, i32.load×868, local.set×573, i32.add×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 97 | 18,750 | 9,019 | local.get×2614, i32.const×993, local.tee×545, local.set×535, i32.load×514 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,717 | 8,517 | local.get×2414, i32.const×1117, i32.load×498, local.tee×391, i32.add×388 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,887 | 8,916 | local.get×2499, i32.const×1120, local.set×435, local.tee×385, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 157 | 19,307 | 9,046 | local.get×2814, i32.const×1016, local.set×579, i32.load×453, i32.add×439 |
| 19 | `(i32 i32) -> ()` | 96 | 31,854 | 14,868 | local.get×4485, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 21 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,349 | 11,227 | local.get×2684, i32.const×1719, local.set×825, end×667, block×466 |
| 27 | `(i32 i32 i32 i32) -> (i32)` | 69 | 28,676 | 13,260 | local.get×3643, i32.const×1674, i32.load×725, local.set×710, i32.add×679 |
| 53 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 215 | `(i32 i32) -> ()` | 10 | 35,103 | 16,951 | local.get×6006, i32.load×1653, i32.const×1267, end×1073, i32.add×961 |
| 236 | `(i32) -> ()` | 19 | 22,906 | 10,738 | local.get×2684, i32.load×1456, i32.const×1180, local.tee×984, end×844 |
| 762 | `(i32 i32 i32 i32) -> ()` | 73 | 31,254 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1682 | `(i32 i32) -> (i32)` | 179 | 55,604 | 20,166 | local.get×6716, i32.const×2616, i64.store×1979, i64.load×1101, i64.const×1093 |
| 2125 | `(i32 i32) -> ()` | 111 | 39,998 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2756 | `(i32 i32) -> ()` | 404 | 143,799 | 64,602 | local.get×18534, i32.const×8072, local.set×3851, i32.load×3149, end×2806 |
| 3032 | `(i32 i32 i32 i32) -> ()` | 135 | 27,209 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3053 | `(i32 i32) -> ()` | 146 | 34,292 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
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
| `local.get` | 574,554 |
| `i32.const` | 240,679 |
| `local.tee` | 104,625 |
| `local.set` | 101,331 |
| `i32.load` | 99,522 |
| `i32.add` | 92,359 |
| `end` | 84,819 |
| `br_if` | 69,323 |
| `i32.store` | 49,189 |
| `block` | 39,923 |
| `i64.store` | 34,596 |
| `i64.const` | 34,238 |
| `if` | 32,448 |
| `call` | 31,484 |
| `i32.sub` | 25,725 |
| `i64.load` | 25,643 |
| `br` | 25,027 |
| `i32.eqz` | 21,075 |
| `i32.and` | 17,873 |
| `select` | 17,619 |
| `i32.shl` | 17,409 |
| `i32.ne` | 17,049 |
| `i32.load8_u` | 17,037 |
| `i32.eq` | 15,298 |
| `i32.store8` | 13,603 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,083/3,083 (degraded: 0)
