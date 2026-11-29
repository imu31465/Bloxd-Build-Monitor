# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `rsoc6a.fa9d956b` · analyzed 2026-11-29T13:25:40+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.1d81c5844df1f8d98613.wasm
> 4,934,167 bytes (4.7 MB) · sha256 `643e9fa9f5b3b829…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `3726a2919517c96c.10828` → `4842b4fa69156575.10828` (numeric version suffix unchanged — same module version, re-randomized prefix)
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
| name-section module id | `4842b4fa69156575.10828` |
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
| 0 | `STPK.evd7` | memory | `[128..14648]` |
| 0 | `STPK.OBYV` | func | `(i32) -> (f64)` |
| 1 | `STPK.rCBp` | func | `() -> (i32)` |
| 2 | `STPK.YXOt` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `STPK.sJIT` | func | `(i32) -> ()` |
| 4 | `STPK.Pcrv` | func | `(i32 i32) -> (i32)` |
| 5 | `STPK.p9uQ` | func | `(i32) -> (i32)` |
| 6 | `STPK.NpzQ` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `STPK.KWJB` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `STPK.ky8v` | func | `(i32) -> (i32)` |
| 9 | `STPK.YmOo` | func | `(i32 i32) -> ()` |
| 10 | `STPK.vj3X` | func | `(i32 i32) -> ()` |
| 11 | `STPK.POZI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `STPK.DnAg` | func | `(i32 i32) -> (i32)` |
| 13 | `STPK.jf5j` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `STPK.Q4xw` | func | `(i32) -> (i32)` |
| 15 | `STPK.Ebz5` | func | `(i32 i32) -> (i32)` |
| 16 | `STPK.V7h2` | func | `(i32 i32) -> (i32)` |
| 17 | `STPK.yK3v` | func | `(i32 i32) -> ()` |
| 18 | `STPK.wYlo` | func | `(i32) -> (i32)` |
| 19 | `STPK.DGCs` | func | `(i32) -> (i32)` |
| 20 | `STPK.kDAt` | func | `(i32) -> (i32)` |
| 21 | `STPK.Y0XW` | func | `(i32) -> ()` |
| 22 | `STPK.rFmD` | func | `(i32 i32) -> ()` |
| 23 | `STPK.sjjy` | func | `(i32 i32) -> ()` |
| 24 | `STPK.qvTg` | func | `(i32) -> (i32)` |
| 25 | `STPK.xIii` | func | `(i32 i32) -> ()` |
| 26 | `STPK.Fcd3` | func | `(i32 i32) -> (i32)` |
| 27 | `STPK.XjTk` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `STPK.KFmA` | func | `(i32 i32) -> (i32)` |
| 29 | `STPK.Ym4G` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `STPK.GXme` | func | `(i32) -> (i32)` |
| 31 | `STPK.ncWZ` | func | `() -> (f64)` |
| 32 | `STPK.oujw` | func | `(i32 i32) -> ()` |
| 33 | `STPK.aIjS` | func | `(i32) -> (i32)` |
| 34 | `STPK.SRcb` | func | `(i32) -> (i32)` |
| 35 | `STPK.o4nD` | func | `(i32) -> ()` |
| 36 | `STPK.wJKW` | func | `(i32 i32 i32) -> (i32)` |
| 37 | `STPK.uJYc` | func | `(i32) -> (i32)` |
| 38 | `STPK.uG5R` | func | `(i32) -> (i32)` |
| 39 | `STPK.d11C` | func | `(i32) -> (i32)` |
| 40 | `STPK.rbao` | func | `(i32 i32) -> (i32)` |
| 41 | `STPK.v9Tu` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `STPK.Y3sl` | func | `(i32) -> (i32)` |
| 43 | `STPK.gtyH` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `STPK.nlzz` | func | `(i32) -> (i32)` |
| 45 | `STPK.RGcD` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `STPK.Nuzw` | func | `(i32 i32 i32) -> (i32)` |
| 47 | `STPK.dQ0u` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 48 | `STPK.St39` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 49 | `STPK.yLE8` | func | `(i32 i32 i32) -> ()` |
| 50 | `STPK.JtPY` | func | `(i32 i32 i32) -> ()` |
| 51 | `STPK.i8Tv` | func | `(i32 i32 i32) -> ()` |
| 52 | `STPK.GbXs` | func | `(i32 i32) -> ()` |
| 53 | `STPK.KCl6` | func | `(i32 i32) -> ()` |
| 54 | `STPK.iDKe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `STPK.kwR5` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `STPK.kZac` | func | `(i32 f32 f32) -> ()` |
| 57 | `STPK.YzZd` | func | `(i32 f32 f32) -> ()` |
| 58 | `STPK.PhVu` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `STPK.DNrK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `STPK.PKE0` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `STPK.JwCo` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `STPK.BABO` | func | `(i32 i32 i32) -> ()` |
| 63 | `STPK.Vqc6` | func | `(i32 i32 i32) -> ()` |
| 64 | `STPK.OgDD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `STPK.jgIJ` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 66 | `STPK.UY0D` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `STPK.dTUS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `STPK.owfl` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 69 | `STPK.pmDi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `STPK.bLWC` | func | `(i32) -> (i32)` |
| 71 | `STPK.AF6n` | func | `(i32) -> ()` |
| 72 | `STPK.FtFY` | func | `(i32) -> (i32)` |
| 73 | `STPK.Kwmy` | func | `(i32 i32) -> (i32)` |
| 74 | `STPK.vLmn` | func | `(i32 i32 i32) -> (i32)` |
| 75 | `STPK.ahUG` | func | `(i32 i32 i32) -> ()` |
| 76 | `STPK.Ymmg` | func | `(i32 i32 i32 i32) -> (i32)` |
| 77 | `STPK.ny1t` | func | `() -> (f64)` |
| 78 | `STPK.ZxYw` | func | `() -> (f64)` |
| 79 | `STPK.FQ9F` | func | `(i32 i32) -> ()` |
| 80 | `STPK.uNXU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 81 | `STPK.My3u` | func | `(i32 i32 i32) -> ()` |
| 82 | `STPK.oVLy` | func | `(i32 i32 i32) -> ()` |
| 83 | `STPK.Gw2v` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 84 | `STPK.s8iy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `STPK.uapS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `STPK.igYF` | func | `(i32 i32) -> ()` |
| 87 | `STPK.tTt9` | func | `(i32 i32) -> ()` |
| 88 | `STPK.eb8A` | func | `(i32) -> (i32)` |
| 89 | `STPK.CMj4` | func | `(i32 i32) -> ()` |
| 90 | `STPK.Q3GS` | func | `(i32 i32) -> ()` |
| 91 | `STPK.jkSX` | func | `(i32 i32 i32) -> ()` |
| 92 | `STPK.ifPd` | func | `(i32 i32 i32) -> ()` |
| 93 | `STPK.V507` | func | `(i32) -> (i32)` |
| 94 | `STPK.Advn` | func | `(i32) -> (i32)` |
| 95 | `STPK.CN0P` | func | `(i32 i32) -> (i32)` |
| 96 | `STPK.Zo2h` | func | `(i32 i32) -> (i32)` |
| 97 | `STPK.JYff` | func | `(i32 i32) -> ()` |
| 98 | `STPK.sfHJ` | func | `(i32 i32) -> ()` |
| 99 | `STPK.gmgp` | func | `(i32 i32 i32) -> ()` |
| 100 | `STPK.EGLW` | func | `(i32 i32 i32) -> ()` |
| 101 | `STPK.EH9e` | func | `(i32 i32 i32 i32) -> ()` |
| 102 | `STPK.gBch` | func | `(i32 i32 i32 i32) -> ()` |
| 103 | `STPK.ZIIj` | func | `(i32 i32 f32) -> ()` |
| 104 | `STPK.NfXA` | func | `(i32 i32 f32) -> ()` |
| 105 | `STPK.kIhT` | func | `(i32 i32 i32) -> ()` |
| 106 | `STPK.x45S` | func | `(i32 i32 i32) -> ()` |
| 107 | `STPK.W22A` | func | `(i32 i32 i32) -> ()` |
| 108 | `STPK.gtAB` | func | `(i32 i32 f32 f32) -> ()` |
| 109 | `STPK.dKsP` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `STPK.a9hZ` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 111 | `STPK.pOMi` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 112 | `STPK.aEnO` | func | `(i32 i32) -> ()` |
| 113 | `STPK.PVWg` | func | `(i32 i32) -> ()` |
| 114 | `STPK.dKlW` | func | `(i32 i32) -> ()` |
| 115 | `STPK.ScCq` | func | `(i32 i32) -> ()` |
| 116 | `STPK.WohR` | func | `(i32) -> (i32)` |
| 117 | `STPK.JWDH` | func | `(i32) -> (i32)` |
| 118 | `STPK.O11O` | func | `(i32) -> (i32)` |
| 119 | `STPK.lFHv` | func | `(i32) -> (i32)` |
| 120 | `STPK.N5gU` | func | `(i32 i32) -> ()` |
| 121 | `STPK.BHpQ` | func | `(i32 i32) -> ()` |
| 122 | `STPK.WPbn` | func | `(i32 i32) -> ()` |
| 123 | `STPK.eBeO` | func | `(i32 i32) -> ()` |
| 124 | `STPK.O90q` | func | `(i32 i32) -> ()` |
| 125 | `STPK.Mw6e` | func | `(i32 i32) -> ()` |
| 126 | `STPK.C4ZS` | func | `(i32 i32) -> (i32)` |
| 127 | `STPK.Zjd6` | func | `(i32 i32) -> (i32)` |
| 128 | `STPK.Pb1c` | func | `(i32 i32 i32 i32) -> ()` |
| 129 | `STPK.AYt9` | func | `(i32 i32 i32 i32) -> ()` |
| 130 | `STPK.Y9Yc` | func | `(i32 i32) -> ()` |
| 131 | `STPK.aw2G` | func | `(i32 i32) -> ()` |
| 132 | `STPK.WDEE` | func | `(i32) -> (i32)` |
| 133 | `STPK.fBxW` | func | `(i32 i32) -> ()` |
| 134 | `STPK.J5Mh` | func | `(i32 i32) -> ()` |
| 135 | `STPK.GrCa` | func | `(i32 i32 i32) -> ()` |
| 136 | `STPK.PuRk` | func | `(i32 i32 i32) -> ()` |
| 137 | `STPK.PwVV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 138 | `STPK.j5qq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 139 | `STPK.yYEL` | func | `(i32 i32) -> ()` |
| 140 | `STPK.Yyz8` | func | `(i32 i32 i32) -> ()` |
| 141 | `STPK.wR44` | func | `(i32 i32 i32) -> ()` |
| 142 | `STPK.BiIV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 143 | `STPK.ykMq` | func | `(i32 i32 i32 i32) -> (i32)` |
| 144 | `STPK.DTtz` | func | `(i32 i32 i32) -> ()` |
| 145 | `STPK.JVK1` | func | `(i32 i32 i32) -> ()` |
| 146 | `STPK.hGdF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 147 | `STPK.EOck` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `STPK.E6VU` | func | `(i32 i32 i32) -> (i32)` |
| 149 | `STPK.tcsQ` | func | `(i32 i32 i32) -> (i32)` |
| 150 | `STPK.rKUo` | func | `(i32 i32 i32) -> (i32)` |
| 151 | `STPK.TOug` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 152 | `STPK.PRnK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 153 | `STPK.xBVa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 154 | `STPK.QfPy` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 155 | `STPK.xFQM` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 156 | `STPK.e6go` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `STPK.nSeq` | func | `(i32) -> (i32)` |
| 158 | `STPK.zluV` | func | `(i32) -> (i32)` |
| 159 | `STPK.rsPD` | func | `(i32) -> (i32)` |
| 160 | `STPK.sPwY` | func | `(i32) -> (i32)` |
| 161 | `STPK.f5wn` | func | `() -> (i32)` |
| 162 | `STPK.rWvI` | func | `() -> (i32)` |
| 163 | `STPK.wuuM` | func | `() -> (i32)` |
| 164 | `STPK.exK2` | func | `() -> (i32)` |
| 165 | `STPK.zEcN` | func | `(i32 i32) -> (i32)` |
| 166 | `STPK.Ar3I` | func | `(i32) -> ()` |
| 167 | `STPK.k7WF` | func | `(i32 i32) -> (i32)` |
| 168 | `STPK.lEZy` | func | `(i32) -> (i32)` |
| 169 | `STPK.C97j` | func | `(i32) -> (i32)` |
| 170 | `STPK.FfIo` | func | `(i32) -> (i32)` |
| 171 | `STPK.fIiv` | func | `(i32) -> ()` |
| 172 | `STPK.BGgY` | func | `(i32 i32 i32) -> (i32)` |
| 173 | `STPK.ckyA` | func | `(i32) -> (i32)` |
| 174 | `STPK.WY1m` | func | `(i32) -> (i32)` |
| 175 | `STPK.ai9K` | func | `(i32 i32) -> (i32)` |
| 176 | `STPK.JG8a` | func | `(i32 i32 i32) -> (i32)` |
| 177 | `STPK.HD1i` | func | `(i32 i32 i32) -> (i32)` |
| 178 | `STPK.PPgS` | func | `(i32) -> (i32)` |
| 179 | `STPK.nE89` | func | `(i32) -> (i32)` |
| 180 | `STPK.UwsA` | func | `(i32) -> (i32)` |
| 181 | `STPK.ZCJx` | func | `(i32 i32 i32 i32) -> ()` |
| 182 | `STPK.X07B` | func | `(i32 i32 i32 i32) -> ()` |
| 183 | `STPK.ZJ6C` | func | `(i32 i32) -> ()` |
| 184 | `STPK.aUKb` | func | `(i32 i32 i32) -> ()` |
| 185 | `STPK.xWTY` | func | `(i32 i32) -> ()` |
| 186 | `STPK.XE13` | func | `(i32 i32 i32) -> ()` |
| 187 | `STPK.JK7w` | func | `(i32 i32) -> ()` |
| 188 | `STPK.g4OX` | func | `(i32 i32) -> ()` |
| 189 | `STPK.GsG4` | func | `(i32) -> (i32)` |
| 190 | `STPK.f5TU` | func | `(i32 i32) -> (i32)` |
| 191 | `STPK.r6Rn` | func | `(i32) -> ()` |
| 192 | `STPK.un7I` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `STPK.yNKc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `STPK.bSaZ` | func | `(i32 i32) -> ()` |
| 195 | `STPK.VaPV` | func | `(i32 i32) -> ()` |
| 196 | `STPK.hJ59` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `STPK.e8c5` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `STPK.N3B4` | func | `(i32 f32) -> ()` |
| 199 | `STPK.pLY3` | func | `(i32 f32) -> ()` |
| 200 | `STPK.bzS0` | func | `(i32 i32) -> ()` |
| 201 | `STPK.o0AI` | func | `(i32 i32) -> ()` |
| 202 | `STPK.Go2v` | func | `(i32) -> (i32)` |
| 203 | `STPK.w8EM` | func | `(i32) -> (i32)` |
| 204 | `STPK.dkPl` | func | `(i32) -> (i32)` |
| 205 | `STPK.hBYV` | func | `(i32) -> (i32)` |
| 206 | `STPK.IxbD` | func | `(i32 i32 i32) -> ()` |
| 207 | `STPK.kGY7` | func | `(i32 i32 i32) -> ()` |
| 208 | `STPK.bmxF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 209 | `STPK.iYxo` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 210 | `STPK.RxD9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 211 | `STPK.uMbd` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `STPK.L6p5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 213 | `STPK.gzMm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `STPK.qoA9` | func | `(i32 i32) -> ()` |
| 215 | `STPK.ETRK` | func | `(i32 i32) -> ()` |
| 216 | `STPK.KTXI` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `STPK.vd8Y` | func | `(i32 i32 i32 f32) -> ()` |
| 218 | `STPK.nacd` | func | `(i32 i32 i32 f32) -> ()` |
| 219 | `STPK.kZCE` | func | `(i32) -> (i32)` |
| 220 | `STPK.TRB8` | func | `(i32) -> (i32)` |
| 221 | `STPK.xgg1` | func | `(i32 i32) -> ()` |
| 222 | `STPK.JZo9` | func | `(i32 i32) -> ()` |
| 223 | `STPK.dJgO` | func | `(i32 i32 i32) -> (i32)` |
| 224 | `STPK.QdvT` | func | `(i32) -> (i32)` |
| 225 | `STPK.x6dK` | func | `(i32) -> (i32)` |
| 226 | `STPK.SuHC` | func | `(i32 i32) -> ()` |
| 227 | `STPK.AwVo` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `STPK.yZ8i` | func | `(i32 i32) -> ()` |
| 229 | `STPK.sEkc` | func | `(i32 i32) -> ()` |
| 230 | `STPK.B8LI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 231 | `STPK.b9PQ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 232 | `STPK.u0QN` | func | `(i32 i32 i32) -> ()` |
| 233 | `STPK.vIaK` | func | `(i32 i32 i32) -> ()` |
| 234 | `STPK.sUfL` | func | `(i32 i32) -> ()` |
| 235 | `STPK.Dh9m` | func | `(i32 i32) -> ()` |
| 236 | `STPK.HcZj` | func | `(i32 i32) -> ()` |
| 237 | `STPK.PSft` | func | `(i32 i32) -> ()` |
| 238 | `STPK.Wo2c` | func | `(i32 i32) -> ()` |
| 239 | `STPK.JXOp` | func | `(i32 i32) -> ()` |
| 240 | `STPK.uUHW` | func | `(i32 f32 f32) -> ()` |
| 241 | `STPK.m64T` | func | `(i32 f32 f32) -> ()` |
| 242 | `STPK.twhg` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `STPK.mppk` | func | `(i32 i32 i32 i32) -> ()` |
| 244 | `STPK.BQp9` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 245 | `STPK.ofw4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 246 | `STPK.nsDU` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 247 | `STPK.b4Bs` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 248 | `STPK.miBK` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 249 | `STPK.fb3v` | func | `(i32 i32 i32 i32) -> ()` |
| 250 | `STPK.T44V` | func | `(i32 i32 i32 i32) -> ()` |
| 251 | `STPK.iUYS` | func | `(i32) -> ()` |
| 252 | `STPK.jy48` | func | `(i32 i32) -> ()` |
| 253 | `STPK.o3UW` | func | `(i32 i32) -> ()` |
| 254 | `STPK.clg1` | func | `(i32 i32) -> ()` |
| 255 | `STPK.fT8t` | func | `(i32 i32) -> ()` |
| 256 | `STPK.SOCn` | func | `(i32 i32) -> ()` |
| 257 | `STPK.VTKb` | func | `(i32 i32) -> ()` |
| 258 | `STPK.ynuk` | func | `(i32 i32) -> ()` |
| 259 | `STPK.Fj57` | func | `(i32 i32) -> ()` |
| 260 | `STPK.zG5K` | func | `(i32) -> (i32)` |
| 261 | `STPK.UIu2` | func | `(i32) -> (i32)` |
| 262 | `STPK.esbr` | func | `(i32) -> (i32)` |
| 263 | `STPK.khPX` | func | `(i32) -> (i32)` |
| 264 | `STPK.oSWi` | func | `(i32) -> ()` |
| 265 | `STPK.mKtx` | func | `(i32 i32 i32 i32) -> ()` |
| 266 | `STPK.s16Q` | func | `(i32) -> ()` |
| 267 | `STPK.K4GJ` | func | `(i32) -> (i32)` |
| 268 | `STPK.GjXV` | func | `(i32) -> (i32)` |
| 269 | `STPK.bx9X` | func | `(i32) -> (i32)` |
| 270 | `STPK.u3tc` | func | `(i32) -> (i32)` |
| 271 | `STPK.ALLw` | func | `(i32 i32) -> ()` |
| 272 | `STPK.Qaf8` | func | `(i32) -> ()` |
| 273 | `STPK.dMax` | func | `(i32 i32) -> ()` |
| 274 | `STPK.sQN7` | func | `(i32) -> (i32)` |
| 275 | `STPK.odSw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 276 | `STPK.aOBX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 277 | `STPK.nAfd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `STPK.mluI` | func | `(i32 i32) -> (i32)` |
| 279 | `STPK.grTR` | func | `(i32 i32) -> (i32)` |
| 280 | `STPK.mwOI` | func | `(i32 i32) -> (i32)` |
| 281 | `STPK.EWAb` | func | `(f64) -> (i32)` |
| 282 | `STPK.eEuc` | func | `(i32 i32) -> (i32)` |
| 283 | `STPK.gPgs` | func | `(i32 i32) -> (i32)` |

## Exports

167 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `sfag` | func | 1523 | `(i32 i32) -> (i32)` |
| `R9xe` | func | 1605 | `(i32 f64 f64 f64) -> (i32)` |
| `OXEJ` | func | 1491 | `(i32 i32 i32 i32) -> (i32)` |
| `ZE4Q` | func | 907 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Hauw` | func | 2162 | `(i32 i32) -> (i32)` |
| `MUPV` | func | 1115 | `(i32 i32) -> (i32)` |
| `ovs8` | func | 3127 | `(i32 i32 i32) -> ()` |
| `WvVX` | func | 2992 | `(i32 i32) -> ()` |
| `quuN` | func | 1959 | `(i32 i32 i32 i32) -> ()` |
| `s0HF` | func | 1499 | `(i32 i32) -> (i32)` |
| `PKjX` | func | 3025 | `(i32) -> (i32 i32)` |
| `KeRN` | func | 2019 | `(i32 f64) -> (i32)` |
| `o8fE` | func | 3063 | `(i32 i32 i32 i32) -> ()` |
| `pn4X` | func | 2352 | `(i32 i32) -> (i32)` |
| `rS0W` | func | 3204 | `() -> (i32)` |
| `TV2V` | func | 1815 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `I79f` | func | 1558 | `(i32 i32 i32 i32) -> (i32)` |
| `HM1T` | func | 661 | `(i32 i32) -> (i32)` |
| `g6Jh` | func | 1890 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `fzfN` | func | 2436 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `DbBK` | global | 2 | `` |
| `B6Cm` | func | 3134 | `() -> ()` |
| `OZND` | func | 2354 | `(i32 i32) -> (i32)` |
| `XxSB` | func | 1331 | `(i32 i32) -> (i32)` |
| `qPTb` | func | 3040 | `() -> (i32 i32)` |
| `fbpH` | func | 3015 | `(i32 i32) -> (i32 i32)` |
| `K5k1` | func | 1250 | `(i32 i32) -> (i32)` |
| `pevu` | func | 3176 | `() -> (f64)` |
| `QGCC` | func | 1898 | `(i32) -> ()` |
| `gfMx` | func | 3029 | `(i32) -> (i32 i32)` |
| `LUW1` | func | 2486 | `(i32) -> (i32)` |
| `gHKO` | func | 2478 | `(i32) -> (f64)` |
| `xZje` | func | 1843 | `(i32 i32 i32 i32) -> (i32)` |
| `GGKj` | func | 850 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `fLHA` | func | 1537 | `(i32 i32 i32) -> (i32)` |
| `Kryn` | func | 757 | `(i32 i32 i32) -> (i32)` |
| `U4eM` | func | 1448 | `() -> (i32)` |
| `C3iH` | func | 1511 | `(i32 i32) -> (i32)` |
| `zIrE` | func | 1872 | `(i32 i32) -> ()` |
| `bRkY` | func | 1730 | `(i32) -> (i32)` |
| `ANz3` | func | 3020 | `(i32 i32) -> (i32 i32)` |
| `rvSO` | func | 693 | `(f64) -> (f64)` |
| `kYaN` | func | 1398 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `kmxZ` | func | 2465 | `(i32 i32) -> ()` |
| `vKhu` | func | 1823 | `() -> (i32)` |
| `puLw` | func | 3181 | `(i32) -> ()` |
| `tqkw` | func | 2665 | `(i32 i32) -> ()` |
| `G3Ay` | func | 3072 | `(i32 i32) -> ()` |
| `Wh3K` | func | 919 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `aXNa` | func | 1883 | `(i32 i32) -> (i32)` |
| `Ch3A` | func | 3026 | `(i32) -> (i32 i32)` |
| `a0NF` | func | 2055 | `(i32 i32) -> ()` |
| `K7lV` | func | 2303 | `(i32 i32) -> ()` |
| `O1gy` | func | 1451 | `(i32) -> (i32)` |
| `foro` | func | 2485 | `(i32) -> ()` |
| `iRg2` | func | 2497 | `(i32) -> (i32)` |
| `xQC0` | func | 3041 | `() -> (i32 i32)` |
| `nAoD` | func | 1397 | `(i32 f64 f64) -> (i32)` |
| `i8XU` | func | 1709 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `YjFE` | func | 672 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GCUK` | func | 3042 | `() -> (i32 i32)` |
| `d6yS` | func | 2598 | `() -> (i32)` |
| `fe93` | func | 3100 | `() -> (i32)` |
| `uFj0` | func | 1469 | `(i32 i32 i32 i32) -> ()` |
| `Mvur` | func | 2395 | `(i32 i32 i32 i32) -> (i32)` |
| `otND` | func | 2980 | `(i32 i32) -> (i32)` |
| `RD2C` | func | 2272 | `(i32 i32) -> ()` |
| `aboR` | func | 1492 | `(i32) -> (i32)` |
| `p7TU` | func | 2580 | `(i32) -> ()` |
| `J7Jy` | func | 2488 | `(i32) -> (i32)` |
| `IgIe` | func | 676 | `(i32 i32) -> (i32)` |
| `CwBH` | func | 2986 | `(i32 i32 i32 i32) -> (i32)` |
| `Xiq9` | func | 2382 | `(i32 i32) -> (i32)` |
| `IFfl` | func | 1526 | `(i32 f64) -> (f64)` |
| `kxK1` | func | 2507 | `(i32) -> (i32)` |
| `aJWa` | func | 3027 | `(i32) -> (i32 i32)` |
| `AsHd` | func | 2080 | `(i32 i32) -> (i32)` |
| `AOMn` | func | 1116 | `(i32 i32) -> ()` |
| `T8G9` | func | 1828 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `NoD4` | func | 3011 | `(i32 i32 i32) -> (i32 i32)` |
| `zO01` | func | 2508 | `(i32 i32) -> (i32)` |
| `xuGd` | func | 2330 | `(i32 i32 i32 i32) -> ()` |
| `Hckr` | func | 2498 | `(i32) -> (i32)` |
| `DNpa` | func | 3030 | `(i32) -> (i32 i32)` |
| `sjXG` | func | 1219 | `(i32 i32 i32 i32) -> (i32)` |
| `kYoG` | func | 1347 | `(i32 i32 i32) -> (i32)` |
| `kyUp` | func | 1218 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `N94s` | func | 3018 | `(i32 i32) -> (i32 i32)` |
| `Gp71` | func | 2563 | `() -> (i32)` |
| `yHBF` | func | 886 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KoxQ` | func | 1419 | `(i32 i32) -> (i32)` |
| `qYcV` | func | 2517 | `(i32) -> (i32)` |
| `ziYw` | func | 1642 | `(i32 i32 i32 i32) -> (i32)` |
| `ySYC` | func | 1522 | `(i32 i32) -> (i32)` |
| `Srct` | func | 1942 | `(i32) -> (i32)` |
| `trMN` | func | 1396 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hlF4` | func | 2550 | `(i32 i32) -> ()` |
| `v5ld` | func | 2495 | `(i32 i32) -> ()` |
| `kdX8` | func | 1486 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `dqCp` | func | 887 | `(i32 i32) -> (i32)` |
| `Gw2k` | func | 3180 | `(i32) -> (i32)` |
| `Knx8` | func | 2483 | `(i32) -> (i32)` |
| `BnQz` | func | 1174 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `NR7u` | func | 1590 | `(i32 i32) -> (i32)` |
| `GBk0` | func | 1672 | `(i32) -> ()` |
| `xQ5z` | func | 561 | `(i32 i32 i32) -> (i32)` |
| `V7we` | func | 1993 | `(i32 i32) -> ()` |
| `guXM` | func | 610 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `wnDs` | func | 2678 | `(i32 i32) -> ()` |
| `clAr` | func | 700 | `(i32 i32) -> (i32)` |
| `G50e` | func | 1225 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `mzU0` | func | 735 | `(i32) -> (i32)` |
| `pD4R` | func | 2819 | `(i32) -> ()` |
| `eaKM` | func | 732 | `(i32 i32 i32 i32) -> (i32)` |
| `Segd` | func | 1303 | `(i32 i32) -> (i32)` |
| `ahCl` | func | 738 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `De1A` | func | 3028 | `(i32) -> (i32 i32)` |
| `mNWp` | func | 1764 | `(i32 i32) -> (i32)` |
| `OAWJ` | func | 1274 | `(i32 i32 i32) -> ()` |
| `osyS` | func | 3140 | `(i32) -> ()` |
| `omFC` | func | 2273 | `(i32 f64) -> (i32)` |
| `mNg7` | func | 2809 | `(i32) -> (i32)` |
| `HAno` | func | 2481 | `(i32) -> (i32)` |
| `vwMg` | func | 3203 | `() -> (i32)` |
| `D4ZG` | func | 3010 | `(i32 i32 i32) -> (i32 i32)` |
| `Pbi7` | func | 2841 | `(i32) -> (i32)` |
| `D8Of` | func | 2217 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qLah` | func | 1269 | `(i32 i32 i32) -> (i32)` |
| `dlxI` | func | 2509 | `(i32 i32) -> (i32)` |
| `gsTv` | func | 1601 | `(i32 i32) -> ()` |
| `wqQx` | func | 2466 | `(i32) -> (i32)` |
| `a0e4` | func | 3071 | `(i32 i32 i32) -> ()` |
| `HIBq` | func | 2437 | `(i32) -> (i32)` |
| `vCd7` | func | 2480 | `(i32) -> (i32)` |
| `OdyG` | func | 2500 | `(i32) -> (i32)` |
| `lYtt` | func | 2518 | `(i32) -> (i32)` |
| `QMIY` | func | 2562 | `(i32) -> ()` |
| `Rfpm` | func | 2039 | `(i32 f64 f64 f64) -> (i32)` |
| `jUJs` | func | 2482 | `(i32) -> (i32)` |
| `p59q` | func | 2961 | `() -> ()` |
| `IzVB` | func | 3019 | `(i32 i32) -> (i32 i32)` |
| `oKLq` | func | 3021 | `(i32 i32) -> (i32 i32)` |
| `RxiX` | func | 2353 | `(i32 i32) -> (i32)` |
| `zDUo` | func | 2194 | `(i32 i32) -> (i32)` |
| `nxI5` | func | 2516 | `(i32) -> (i32)` |
| `LwQU` | func | 1957 | `(i32) -> (i32)` |
| `MhyX` | func | 2420 | `(i32) -> (i32)` |
| `orl9` | func | 1746 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `FMeq` | func | 2351 | `(i32 i32) -> (i32)` |
| `HIHT` | func | 3016 | `(i32 i32) -> (i32 i32)` |
| `CUFz` | func | 2778 | `(i32) -> (i32)` |
| `Nrhp` | func | 1864 | `(i32 i32 f64 f64 f64) -> ()` |
| `GojG` | func | 3017 | `(i32 i32) -> (i32 i32)` |
| `Kam8` | func | 2597 | `(i32 i32) -> ()` |
| `ARIz` | global | 1 | `` |
| `A4jc` | func | 2799 | `(i32) -> (i32)` |
| `owJj` | func | 3133 | `(i32) -> ()` |
| `MedZ` | func | 2484 | `(i32) -> (i32)` |
| `Oyb6` | func | 1753 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eSHT` | func | 2785 | `(i32) -> (i32)` |
| `Qvbw` | func | 2487 | `(i32) -> (i32)` |
| `NZcK` | func | 1328 | `(i32) -> ()` |
| `yNMx` | func | 2499 | `(i32 i32) -> ()` |
| `wyIg` | func | 1293 | `(i32) -> (i32)` |
| `iujU` | func | 2479 | `(i32) -> (i32)` |
| `IKC9` | func | 1443 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |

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
