# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `awn0ps.888c7eee` · analyzed 2026-12-17T02:47:01+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.832243fe757c18d440e6.wasm
> 6,561,268 bytes (6.3 MB) · sha256 `b3c71fe291f2170e…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,560,526 → 6,561,268 bytes (+742)
- data bytes 1,943,870 → 1,944,612
- name-section module id `07ea8d8bd3b151e7.11823` → `e12a170e94f2684f.11823` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/180 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,265 / 304 |
| Exports / imports | 180 / 305 |
| Code bytes (function bodies) | 4,542,524 (4.3 MB) |
| Total local variables | 34,558 |
| Instructions (scanable bodies) | 2,127,253 |
| Data segments / bytes | 6,982 / 1,944,612 |
| Element segments / entries | 1 / 808 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `e12a170e94f2684f.11823` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,690 | 197 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,335 | 3265 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,441 | 180 |
| 9 | element | 1,623 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,548,532 | 3265 |
| 11 | data | 2,000,877 | 6982 |
| 0 | custom:name | 30 | — |

## Types

197 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `e8cx.kGFz` | memory | `[128..14648]` |
| 0 | `e8cx.qQRV` | func | `(i32) -> (f64)` |
| 1 | `e8cx.exdh` | func | `(i32) -> (i32)` |
| 2 | `e8cx.BgoH` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `e8cx.nrRt` | func | `(i32) -> (i32)` |
| 4 | `e8cx.MgnL` | func | `(i32) -> ()` |
| 5 | `e8cx.tdpL` | func | `(i32 i32) -> ()` |
| 6 | `e8cx.cFDa` | func | `(i32 i32) -> ()` |
| 7 | `e8cx.PLdQ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `e8cx.VzIr` | func | `(i32 i32) -> (i32)` |
| 9 | `e8cx.XYdY` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `e8cx.mkRr` | func | `(i32 i32) -> (i32)` |
| 11 | `e8cx.Xh0L` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `e8cx.w9Dw` | func | `(i32) -> (i32)` |
| 13 | `e8cx.BIdJ` | func | `(i32 i32) -> (i32)` |
| 14 | `e8cx.W7uJ` | func | `(i32 i32) -> (i32)` |
| 15 | `e8cx.ceKG` | func | `(i32 i32) -> ()` |
| 16 | `e8cx.m9ef` | func | `(i32) -> (i32)` |
| 17 | `e8cx.JGvC` | func | `(i32) -> (i32)` |
| 18 | `e8cx.p5wE` | func | `(i32) -> (i32)` |
| 19 | `e8cx.Auul` | func | `(i32) -> ()` |
| 20 | `e8cx.fvMW` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `e8cx.BXsC` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 22 | `e8cx.Vaae` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 23 | `e8cx.StBC` | func | `(i32) -> ()` |
| 24 | `e8cx.NOc1` | func | `(i32 i32) -> ()` |
| 25 | `e8cx.ORHH` | func | `(i32 i32) -> ()` |
| 26 | `e8cx.Z8IH` | func | `(i32 i32) -> (i32)` |
| 27 | `e8cx.wTJ5` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `e8cx.QY5E` | func | `(i32) -> (i32)` |
| 29 | `e8cx.kGhm` | func | `(i32 i32) -> ()` |
| 30 | `e8cx.wYQC` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `e8cx.CImy` | func | `(i32) -> (i32)` |
| 32 | `e8cx.EnVT` | func | `(i32) -> (i32)` |
| 33 | `e8cx.mZBl` | func | `(i32) -> (i32)` |
| 34 | `e8cx.WsTh` | func | `(i32 i32) -> (i32)` |
| 35 | `e8cx.ZKux` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `e8cx.jai1` | func | `(i32) -> (i32)` |
| 37 | `e8cx.JJQB` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `e8cx.TOit` | func | `(i32) -> (i32)` |
| 39 | `e8cx.KfDU` | func | `(i32 i32) -> ()` |
| 40 | `e8cx.Ztvb` | func | `(i32 i32) -> (i32)` |
| 41 | `e8cx.F7R3` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `e8cx.FQoX` | func | `(i32) -> (i32)` |
| 43 | `e8cx.fVgn` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `e8cx.y9z6` | func | `() -> (f64)` |
| 45 | `e8cx.FDGQ` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `e8cx.HMmh` | func | `() -> (i32)` |
| 47 | `e8cx.LEeg` | func | `(i32) -> ()` |
| 48 | `e8cx.bJAe` | func | `(i32) -> (i32)` |
| 49 | `e8cx.exfx` | func | `(i32 i32 i32) -> ()` |
| 50 | `e8cx.sCav` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `e8cx.ra2T` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `e8cx.At3N` | func | `(i32 i32) -> ()` |
| 53 | `e8cx.qCTC` | func | `(i32 i32) -> ()` |
| 54 | `e8cx.Tr9S` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `e8cx.KwfR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `e8cx.HhdM` | func | `(i32 f32 f32) -> ()` |
| 57 | `e8cx.hHEx` | func | `(i32 f32 f32) -> ()` |
| 58 | `e8cx.PD7R` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `e8cx.P3So` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `e8cx.rY3Q` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `e8cx.JKQ1` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `e8cx.Urpg` | func | `(i32 i32 i32) -> ()` |
| 63 | `e8cx.UFtR` | func | `(i32 i32 i32) -> ()` |
| 64 | `e8cx.SyMH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `e8cx.qdzU` | func | `(i32 i32 i32) -> ()` |
| 66 | `e8cx.orTx` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `e8cx.R2pF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `e8cx.xmau` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `e8cx.qXya` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `e8cx.OERF` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `e8cx.ykBS` | func | `(i32) -> (i32)` |
| 72 | `e8cx.lnrP` | func | `(i32) -> ()` |
| 73 | `e8cx.HdFh` | func | `(i32) -> ()` |
| 74 | `e8cx.p5gn` | func | `(i32) -> ()` |
| 75 | `e8cx.XmHn` | func | `(i32 i32) -> (i32)` |
| 76 | `e8cx.QRn4` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `e8cx.vpUI` | func | `(i32 i32 i32) -> ()` |
| 78 | `e8cx.bQmV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `e8cx.RUMp` | func | `() -> (f64)` |
| 80 | `e8cx.dCXr` | func | `() -> (f64)` |
| 81 | `e8cx.tMtd` | func | `(i32 i32) -> ()` |
| 82 | `e8cx.GGVd` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `e8cx.t1rW` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `e8cx.X288` | func | `(i32 i32 i32) -> ()` |
| 85 | `e8cx.w7FS` | func | `(i32 i32 i32) -> ()` |
| 86 | `e8cx.wWLH` | func | `(i32 i32) -> ()` |
| 87 | `e8cx.kFug` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `e8cx.T7hO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `e8cx.y5Mp` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `e8cx.cApB` | func | `(i32 i32) -> ()` |
| 91 | `e8cx.hNlr` | func | `(i32 i32) -> ()` |
| 92 | `e8cx.SkKu` | func | `(i32) -> (i32)` |
| 93 | `e8cx.yBlJ` | func | `(i32 i32 i32) -> ()` |
| 94 | `e8cx.L3NW` | func | `(i32 i32 i32) -> ()` |
| 95 | `e8cx.TPGC` | func | `(i32) -> (i32)` |
| 96 | `e8cx.G4VR` | func | `(i32) -> (i32)` |
| 97 | `e8cx.LAE3` | func | `(i32 i32) -> ()` |
| 98 | `e8cx.ji12` | func | `(i32 i32) -> ()` |
| 99 | `e8cx.NCV6` | func | `(i32 i32) -> ()` |
| 100 | `e8cx.v0m4` | func | `(i32 i32) -> ()` |
| 101 | `e8cx.dEH1` | func | `(i32 i32 i32) -> ()` |
| 102 | `e8cx.jBIw` | func | `(i32 i32 i32) -> ()` |
| 103 | `e8cx.PLF4` | func | `(i32 i32 f32) -> ()` |
| 104 | `e8cx.X4pO` | func | `(i32 i32 f32) -> ()` |
| 105 | `e8cx.SeJl` | func | `(i32 i32 i32) -> ()` |
| 106 | `e8cx.GdLH` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `e8cx.SieL` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `e8cx.KNIb` | func | `(i32 i32) -> ()` |
| 109 | `e8cx.Nvd8` | func | `(i32 i32) -> ()` |
| 110 | `e8cx.SK1U` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `e8cx.bYer` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `e8cx.UHfr` | func | `(i32 i32 i32) -> ()` |
| 113 | `e8cx.cWt3` | func | `(i32 i32 i32) -> ()` |
| 114 | `e8cx.h9wF` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `e8cx.KjzN` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `e8cx.mJ3y` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `e8cx.zmwq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `e8cx.gPY7` | func | `(i32 i32) -> ()` |
| 119 | `e8cx.r3g0` | func | `(i32 i32) -> ()` |
| 120 | `e8cx.bitZ` | func | `(i32 i32) -> (i32)` |
| 121 | `e8cx.tAr7` | func | `(i32 i32) -> (i32)` |
| 122 | `e8cx.d2t7` | func | `(i32) -> (i32)` |
| 123 | `e8cx.VOpY` | func | `(i32) -> (i32)` |
| 124 | `e8cx.txvU` | func | `(i32 i32) -> ()` |
| 125 | `e8cx.sQJR` | func | `(i32 i32) -> ()` |
| 126 | `e8cx.oVW7` | func | `(i32) -> (i32)` |
| 127 | `e8cx.bea3` | func | `(i32) -> (i32)` |
| 128 | `e8cx.M05i` | func | `(i32) -> (i32)` |
| 129 | `e8cx.OpiB` | func | `(i32 i32) -> ()` |
| 130 | `e8cx.xv4J` | func | `(i32 i32) -> ()` |
| 131 | `e8cx.FlXj` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `e8cx.pvVY` | func | `(i32 i32 i32) -> ()` |
| 133 | `e8cx.dm3V` | func | `(i32 i32 i32) -> ()` |
| 134 | `e8cx.rpJG` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `e8cx.KMWd` | func | `(i32 i32) -> ()` |
| 136 | `e8cx.QlGo` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `e8cx.YwRu` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `e8cx.UHIO` | func | `(i32) -> ()` |
| 139 | `e8cx.jctf` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `e8cx.s1tG` | func | `(i32 i32 i32) -> ()` |
| 141 | `e8cx.DYRw` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `e8cx.DOg4` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `e8cx.ddhU` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `e8cx.H3Ax` | func | `(i32 i32) -> ()` |
| 145 | `e8cx.kn7g` | func | `(i32) -> (i32)` |
| 146 | `e8cx.HIa8` | func | `(i32 i32) -> ()` |
| 147 | `e8cx.iSQN` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `e8cx.myby` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `e8cx.r51N` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `e8cx.pLsW` | func | `(i32 i32) -> ()` |
| 151 | `e8cx.FbUd` | func | `(i32 i32) -> ()` |
| 152 | `e8cx.MMHe` | func | `(i32 i32) -> ()` |
| 153 | `e8cx.ByAv` | func | `(i32 i32) -> ()` |
| 154 | `e8cx.olhX` | func | `(i32) -> (i32)` |
| 155 | `e8cx.lGYj` | func | `(i32) -> (i32)` |
| 156 | `e8cx.djb7` | func | `(i32) -> (i32)` |
| 157 | `e8cx.ZMui` | func | `(i32) -> (i32)` |
| 158 | `e8cx.sTKb` | func | `(i32) -> (i32)` |
| 159 | `e8cx.nq3a` | func | `(i32) -> (i32)` |
| 160 | `e8cx.IKWh` | func | `() -> (i32)` |
| 161 | `e8cx.Qyrc` | func | `() -> (i32)` |
| 162 | `e8cx.WSzM` | func | `() -> (i32)` |
| 163 | `e8cx.QMDa` | func | `() -> (i32)` |
| 164 | `e8cx.G7sS` | func | `(i32 i32) -> (i32)` |
| 165 | `e8cx.fbPK` | func | `(i32) -> ()` |
| 166 | `e8cx.VI4o` | func | `(i32 i32) -> (i32)` |
| 167 | `e8cx.GSd5` | func | `(i32) -> (i32)` |
| 168 | `e8cx.M6fJ` | func | `(i32) -> (i32)` |
| 169 | `e8cx.Z87t` | func | `(i32 i32) -> ()` |
| 170 | `e8cx.xC1p` | func | `(i32) -> (i32)` |
| 171 | `e8cx.BtO5` | func | `(i32 i32) -> ()` |
| 172 | `e8cx.F5ez` | func | `(i32) -> (i32)` |
| 173 | `e8cx.a7Wa` | func | `(i32) -> (i32)` |
| 174 | `e8cx.ABYa` | func | `(i32) -> ()` |
| 175 | `e8cx.f8aJ` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `e8cx.GzO9` | func | `(i32) -> (i32)` |
| 177 | `e8cx.IJvL` | func | `(i32) -> (i32)` |
| 178 | `e8cx.y1qR` | func | `(i32 i32) -> (i32)` |
| 179 | `e8cx.abCQ` | func | `(i32) -> ()` |
| 180 | `e8cx.qaU0` | func | `(i32) -> (i32)` |
| 181 | `e8cx.c1TW` | func | `(i32 i32) -> (i32)` |
| 182 | `e8cx.HFJp` | func | `() -> (i32)` |
| 183 | `e8cx.ARj2` | func | `(i32 i32) -> (i32)` |
| 184 | `e8cx.Aca1` | func | `(i32 i32) -> ()` |
| 185 | `e8cx.Zlfq` | func | `(i32 i32) -> ()` |
| 186 | `e8cx.Qn0O` | func | `(i32 i32) -> ()` |
| 187 | `e8cx.I4MX` | func | `(i32 i32) -> ()` |
| 188 | `e8cx.f0yB` | func | `(i32 i32 i32) -> ()` |
| 189 | `e8cx.gJoa` | func | `(i32 i32 i32) -> ()` |
| 190 | `e8cx.qUER` | func | `(i32 i32) -> ()` |
| 191 | `e8cx.mXh1` | func | `(i32 i32) -> ()` |
| 192 | `e8cx.vLgG` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `e8cx.sRPk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `e8cx.gNUH` | func | `(i32 i32) -> ()` |
| 195 | `e8cx.t3d1` | func | `(i32 i32) -> ()` |
| 196 | `e8cx.RU1R` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `e8cx.qORT` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `e8cx.XX2T` | func | `(i32 f32) -> ()` |
| 199 | `e8cx.uiGo` | func | `(i32 f32) -> ()` |
| 200 | `e8cx.AuQB` | func | `(i32 i32) -> ()` |
| 201 | `e8cx.T9lW` | func | `(i32 i32) -> ()` |
| 202 | `e8cx.YsZ4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `e8cx.EkzP` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `e8cx.eCIA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `e8cx.YVpr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `e8cx.fkXm` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `e8cx.Kf2Q` | func | `(i32) -> (i32)` |
| 208 | `e8cx.QA8B` | func | `(i32) -> (i32)` |
| 209 | `e8cx.jnuf` | func | `(i32 i32 i32) -> ()` |
| 210 | `e8cx.VHkx` | func | `(i32 i32 i32) -> ()` |
| 211 | `e8cx.ca8z` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `e8cx.cF0X` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `e8cx.jdDk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `e8cx.FtEM` | func | `(i32) -> (i32)` |
| 215 | `e8cx.fPlb` | func | `(i32) -> (i32)` |
| 216 | `e8cx.xZfr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `e8cx.lP3d` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `e8cx.L85Z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `e8cx.HGZr` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `e8cx.G7qV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `e8cx.RWyD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `e8cx.fPmq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `e8cx.qpvD` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `e8cx.RUSZ` | func | `(i32 i32 i32) -> ()` |
| 225 | `e8cx.rUMY` | func | `(i32 i32 i32) -> ()` |
| 226 | `e8cx.MmFE` | func | `(i32 i32) -> ()` |
| 227 | `e8cx.QGNc` | func | `(i32 i32) -> ()` |
| 228 | `e8cx.Cozq` | func | `(i32 i32) -> ()` |
| 229 | `e8cx.wIz4` | func | `(i32 i32) -> ()` |
| 230 | `e8cx.toEQ` | func | `(i32 i32) -> ()` |
| 231 | `e8cx.PMIc` | func | `(i32 i32) -> ()` |
| 232 | `e8cx.i1Qs` | func | `(i32 f32 f32) -> ()` |
| 233 | `e8cx.eOE4` | func | `(i32 f32 f32) -> ()` |
| 234 | `e8cx.oPsp` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `e8cx.McDH` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `e8cx.Gbag` | func | `(i32 i32 i32) -> ()` |
| 237 | `e8cx.OJHe` | func | `(i32 i32) -> ()` |
| 238 | `e8cx.t22x` | func | `(i32 i32) -> ()` |
| 239 | `e8cx.IU2c` | func | `(i32 i32 i32) -> ()` |
| 240 | `e8cx.fv5J` | func | `(i32 i32 i32) -> ()` |
| 241 | `e8cx.BXn0` | func | `(i32 i32 i32) -> ()` |
| 242 | `e8cx.bObx` | func | `(i32 i32 i32) -> ()` |
| 243 | `e8cx.V2r3` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `e8cx.OLAK` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `e8cx.ctPU` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `e8cx.x37F` | func | `(i32 i32 i32) -> ()` |
| 247 | `e8cx.apZF` | func | `(i32 i32 i32) -> ()` |
| 248 | `e8cx.yV4s` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `e8cx.IRl7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `e8cx.FAel` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `e8cx.MZrN` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `e8cx.zrZp` | func | `(i32) -> (i32)` |
| 253 | `e8cx.HyGD` | func | `(i32) -> (i32)` |
| 254 | `e8cx.jUF5` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `e8cx.j78R` | func | `(i32 i32) -> ()` |
| 256 | `e8cx.qZ21` | func | `(i32 i32) -> ()` |
| 257 | `e8cx.XMKc` | func | `(i32 i32) -> (i32)` |
| 258 | `e8cx.zwQi` | func | `(i32 i32) -> (i32)` |
| 259 | `e8cx.LhgD` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `e8cx.xgYY` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `e8cx.rzeb` | func | `(i32 i32) -> ()` |
| 262 | `e8cx.oyWQ` | func | `(i32 i32) -> ()` |
| 263 | `e8cx.lm8U` | func | `(i32) -> (i32)` |
| 264 | `e8cx.MLMZ` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `e8cx.SkKC` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `e8cx.IaOs` | func | `(i32) -> ()` |
| 267 | `e8cx.oNev` | func | `(i32 i32) -> ()` |
| 268 | `e8cx.I8OI` | func | `(i32 i32) -> ()` |
| 269 | `e8cx.LmSJ` | func | `(i32 i32) -> ()` |
| 270 | `e8cx.rUh9` | func | `(i32 i32) -> ()` |
| 271 | `e8cx.bh3K` | func | `(i32 i32) -> ()` |
| 272 | `e8cx.w95l` | func | `(i32 i32) -> ()` |
| 273 | `e8cx.Vpgf` | func | `(i32 i32) -> ()` |
| 274 | `e8cx.PNZf` | func | `(i32 i32) -> ()` |
| 275 | `e8cx.hfzS` | func | `(i32) -> (i32)` |
| 276 | `e8cx.C33t` | func | `(i32) -> (i32)` |
| 277 | `e8cx.qoGF` | func | `(i32) -> (i32)` |
| 278 | `e8cx.zMeN` | func | `(i32) -> (i32)` |
| 279 | `e8cx.GqKa` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `e8cx.shLB` | func | `(i32) -> ()` |
| 281 | `e8cx.nQBY` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `e8cx.fSrH` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `e8cx.jAuz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `e8cx.nTGo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `e8cx.nsSM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `e8cx.xnjS` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `e8cx.g2bP` | func | `(i32) -> (i32)` |
| 288 | `e8cx.g9oP` | func | `(i32) -> (i32)` |
| 289 | `e8cx.Zb9g` | func | `(i32 i32) -> ()` |
| 290 | `e8cx.tgfP` | func | `(i32) -> ()` |
| 291 | `e8cx.OA4C` | func | `(i32 i32) -> ()` |
| 292 | `e8cx.TDyo` | func | `(i32) -> (i32)` |
| 293 | `e8cx.kHEc` | func | `(i32 i32) -> (i32)` |
| 294 | `e8cx.Vjxb` | func | `(i32 i32) -> (i32)` |
| 295 | `e8cx.ZIwa` | func | `(i32 i32) -> (i32)` |
| 296 | `e8cx.jjHX` | func | `(f64) -> (i32)` |
| 297 | `e8cx.Bxh4` | func | `(i32 i32) -> (i32)` |
| 298 | `e8cx.QW50` | func | `(i32 i32) -> (i32)` |
| 299 | `e8cx.rlVX` | func | `(i32 i32) -> (i32)` |
| 300 | `e8cx.SPZF` | func | `(i32 i32) -> (i32)` |
| 301 | `e8cx.Z8z4` | func | `(i32 i32) -> (i32)` |
| 302 | `e8cx.SsDY` | func | `(i32 i32) -> (i32)` |
| 303 | `e8cx.SHi8` | func | `(i32 i32) -> (i32)` |

## Exports

180 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `jSot` | func | 2771 | `(i32 i32 i32) -> (i32)` |
| `IbtO` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `KvfW` | func | 1624 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `xRCj` | func | 2737 | `(i32) -> (i32)` |
| `o3iw` | func | 2280 | `(i32 i32) -> ()` |
| `Epq2` | func | 2452 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZuUK` | func | 1946 | `(i32 i32) -> (i32)` |
| `Kxej` | func | 3353 | `(i32 i32) -> (i32 i32)` |
| `mwFo` | func | 2639 | `(i32 i32) -> (i32)` |
| `hsis` | func | 2770 | `(i32) -> ()` |
| `wZno` | func | 2891 | `(i32 i32) -> ()` |
| `Lcs4` | func | 2652 | `(i32 i32 i32 i32) -> (i32)` |
| `fdyg` | func | 3475 | `(i32) -> ()` |
| `L7Yi` | func | 3348 | `(i32 i32) -> (i32 i32)` |
| `mkzi` | func | 3354 | `(i32 i32) -> (i32 i32)` |
| `QXFN` | func | 2358 | `(i32) -> (i32)` |
| `Bhmt` | func | 2800 | `(i32 i32) -> ()` |
| `O7hx` | func | 675 | `(i32 i32) -> (i32)` |
| `BhJr` | func | 3112 | `(i32) -> (i32)` |
| `i6Dq` | func | 1880 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `Kuou` | func | 3328 | `(i32 i32 i32) -> (i32 i32 i32)` |
| `aKBC` | func | 2576 | `(i32 i32 i32 i32) -> ()` |
| `Eq2b` | func | 3484 | `(i32) -> ()` |
| `xLSi` | func | 2600 | `(i32 i32) -> (i32)` |
| `Hzha` | func | 1707 | `(i32 i32 i32 i32) -> (i32)` |
| `TTkx` | func | 1005 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `bjka` | func | 3476 | `() -> ()` |
| `fJXs` | func | 1637 | `(i32 i32) -> (i32)` |
| `Fj72` | func | 2977 | `(i32 i32 i32) -> (i32)` |
| `O97Q` | func | 3362 | `(i32) -> (i32 i32)` |
| `Z2jY` | func | 2754 | `(i32) -> (i32)` |
| `wExJ` | func | 2803 | `() -> (i32)` |
| `hfK9` | func | 718 | `(i32 i32) -> (i32)` |
| `m2bb` | func | 961 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hAlR` | func | 1356 | `(i32 i32 i32) -> ()` |
| `N9Fo` | func | 817 | `(i32 i32 i32) -> (i32)` |
| `OvJz` | func | 2757 | `(i32) -> (i32)` |
| `ZnD1` | func | 2016 | `() -> (i32)` |
| `dPkU` | func | 3531 | `(i32) -> ()` |
| `OCLv` | func | 1790 | `(i32) -> ()` |
| `WW8J` | func | 1396 | `(i32) -> (i32)` |
| `fkMh` | func | 2257 | `(i32 f64 f64 f64) -> (i32)` |
| `wrz2` | func | 2515 | `(i32 i32) -> ()` |
| `BwOB` | func | 3349 | `(i32 i32) -> (i32 i32)` |
| `tRBS` | func | 2787 | `(i32) -> (i32)` |
| `JIdn` | func | 3363 | `(i32) -> (i32 i32)` |
| `jPRo` | func | 2788 | `(i32 i32) -> (i32)` |
| `Wyxp` | func | 2172 | `(i32) -> (i32)` |
| `i2lR` | func | 2836 | `(i32 i32) -> ()` |
| `preF` | func | 2703 | `(i32) -> (i32)` |
| `jvNP` | func | 463 | `(i32 f64 i32) -> (i32)` |
| `odI1` | func | 1461 | `(i32 i32 i32) -> (i32)` |
| `uwB2` | func | 3381 | `() -> (i32 i32)` |
| `h5Gq` | func | 3352 | `(i32 i32) -> (i32 i32)` |
| `N1uZ` | func | 2092 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `soNb` | func | 2173 | `(i32 i32 i32 i32) -> ()` |
| `dLgS` | func | 1607 | `(i32 i32 i32 i32) -> ()` |
| `lyom` | func | 3091 | `(i32) -> (i32)` |
| `yBWB` | func | 2241 | `(i32 f64) -> (i32)` |
| `mtOy` | func | 2752 | `(i32) -> (f64)` |
| `Pzlm` | func | 1755 | `(i32 i32) -> ()` |
| `qpxH` | func | 2683 | `(i32) -> (i32)` |
| `tjOH` | func | 1671 | `(i32 f64) -> (f64)` |
| `orr3` | func | 2758 | `(i32) -> (i32)` |
| `gRSx` | func | 3321 | `(i32) -> (i32)` |
| `z3xZ` | func | 3440 | `() -> (i32)` |
| `memory` | memory | 0 | `` |
| `nvwd` | func | 2426 | `(i32 i32) -> (i32)` |
| `i8sD` | func | 2755 | `(i32) -> (i32)` |
| `YPc9` | func | 3366 | `(i32) -> (i32 i32)` |
| `PUyw` | func | 3364 | `(i32) -> (i32 i32)` |
| `Ai8K` | func | 3486 | `(i32) -> ()` |
| `KhTw` | func | 3558 | `() -> (i32)` |
| `yjEn` | func | 1680 | `(i32 i32 i32) -> (i32)` |
| `bdMw` | func | 916 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `xmVi` | func | 3351 | `(i32 i32) -> (i32 i32)` |
| `ycgO` | global | 2 | `` |
| `Bj44` | func | 2760 | `(i32) -> (i32)` |
| `cke4` | func | 2547 | `(i32 i32) -> ()` |
| `NoSA` | func | 1532 | `(i32 i32) -> (i32)` |
| `X9kE` | func | 2776 | `(i32) -> (i32)` |
| `jEpC` | func | 795 | `(i32 i32 i32 i32) -> (i32)` |
| `iC9L` | func | 2774 | `(i32 i32) -> ()` |
| `dwnl` | func | 1415 | `(i32) -> ()` |
| `ufkd` | func | 3320 | `(i32 i32) -> ()` |
| `RC45` | func | 1576 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `sxoP` | func | 1512 | `(i32 f64 f64) -> (i32)` |
| `Z9Qi` | func | 3543 | `() -> (i32)` |
| `WWak` | func | 1631 | `(i32 i32 i32 i32) -> (i32)` |
| `DUMk` | func | 2659 | `(i32) -> (f64)` |
| `KQMu` | func | 1805 | `(i32 i32 i32 i32) -> (i32)` |
| `nXk5` | func | 3413 | `(i32 i32 i32) -> ()` |
| `sG2H` | global | 1 | `` |
| `VoBD` | func | 1446 | `(i32 i32) -> (i32)` |
| `nYQa` | func | 3378 | `() -> (i32 i32)` |
| `hRqW` | func | 3287 | `() -> ()` |
| `oiNX` | func | 3365 | `(i32) -> (i32 i32)` |
| `Oyo3` | func | 976 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `Bvxg` | func | 1517 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `U4bi` | func | 2072 | `(i32 i32) -> ()` |
| `jEF6` | func | 1404 | `(i32) -> (i32)` |
| `F12W` | func | 1759 | `(i32 f64 f64 f64) -> (i32)` |
| `lCw7` | func | 1806 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ojpl` | func | 2395 | `(i32 i32) -> (i32)` |
| `Xrt1` | func | 3379 | `() -> (i32 i32)` |
| `ZsW6` | func | 2892 | `() -> (i32)` |
| `Kogw` | func | 2850 | `(i32) -> ()` |
| `Fpxz` | func | 1420 | `(i32 i32) -> (i32)` |
| `ZNdQ` | func | 2773 | `(i32 i32) -> ()` |
| `xwLU` | func | 2602 | `(i32 i32) -> (i32)` |
| `u4hQ` | func | 934 | `(i32 i32) -> (i32)` |
| `UazF` | func | 1668 | `(i32 i32) -> (i32)` |
| `FZQU` | func | 2798 | `(i32) -> (i32)` |
| `OzKr` | func | 2281 | `(i32 i32) -> (i32)` |
| `leoR` | func | 2100 | `(i32) -> ()` |
| `wIcM` | func | 764 | `(i32 i32) -> (i32)` |
| `Wfut` | func | 2040 | `(i32 i32 i32 i32) -> (i32)` |
| `oBLa` | func | 2759 | `(i32) -> (i32)` |
| `nFIf` | func | 1730 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `zeCK` | func | 2603 | `(i32 i32) -> (i32)` |
| `uxqy` | func | 962 | `(i32 i32) -> (i32)` |
| `Ytfs` | func | 1743 | `(i32 i32) -> (i32)` |
| `Jpxg` | func | 2761 | `(i32) -> (i32)` |
| `E5Hz` | func | 1319 | `(i32 i32 i32 i32) -> (i32)` |
| `n0xH` | func | 2736 | `(i32 i32) -> ()` |
| `BXXs` | func | 2152 | `(i32) -> (i32)` |
| `AQg5` | func | 1318 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `Htd6` | func | 3365 | `(i32) -> (i32 i32)` |
| `HG0m` | func | 3350 | `(i32 i32) -> (i32 i32)` |
| `HNZr` | func | 3530 | `(i32) -> (i32)` |
| `GiBn` | func | 2543 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `ZKs1` | func | 3380 | `() -> (i32 i32)` |
| `T62z` | func | 3525 | `() -> (f64)` |
| `y7Nk` | func | 2769 | `(i32 i32) -> ()` |
| `Gg5j` | func | 2085 | `(i32 i32) -> (i32)` |
| `HtDn` | func | 1654 | `(i32 i32) -> (i32)` |
| `j6qJ` | func | 1670 | `(i32 i32 i32 i32) -> ()` |
| `sD7x` | func | 3098 | `(i32) -> (i32)` |
| `pFMI` | func | 616 | `(i32 i32 i32) -> (i32)` |
| `sE7t` | func | 2023 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `hZZZ` | func | 3134 | `(i32) -> ()` |
| `QzJD` | func | 754 | `(i32) -> (i32)` |
| `PwFs` | func | 2869 | `(i32) -> ()` |
| `phz4` | func | 753 | `(f64) -> (f64)` |
| `IWUd` | func | 1208 | `(i32 i32) -> ()` |
| `No2J` | func | 3468 | `(i32 i32 i32) -> ()` |
| `vj7K` | func | 2753 | `(i32) -> (i32)` |
| `ZpMH` | func | 2006 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `IYYI` | func | 2215 | `(i32 i32) -> ()` |
| `thHB` | func | 2065 | `(i32 i32 f64 f64 f64) -> ()` |
| `zesQ` | func | 1535 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `znYZ` | func | 1924 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `VJQj` | func | 2516 | `(i32 f64) -> (i32)` |
| `QnVy` | func | 2775 | `(i32) -> (i32)` |
| `Q0Sv` | func | 1376 | `(i32 i32 i32) -> (i32)` |
| `r7i2` | func | 2797 | `(i32) -> (i32)` |
| `fz9Y` | func | 2595 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `MkG3` | func | 2799 | `(i32) -> (i32)` |
| `BWRD` | func | 3545 | `() -> (i32)` |
| `rs7p` | func | 2384 | `(i32 f64) -> (i32)` |
| `kdOf` | func | 1584 | `(i32) -> (i32)` |
| `Uy3s` | func | 2789 | `(i32 i32) -> (i32)` |
| `UNTR` | func | 1667 | `(i32 i32) -> (i32)` |
| `R3CR` | func | 1207 | `(i32 i32) -> (i32)` |
| `F0df` | func | 2778 | `(i32) -> (i32)` |
| `A9nQ` | func | 3414 | `(i32 i32) -> ()` |
| `KPmX` | func | 1580 | `() -> (i32)` |
| `aYkI` | func | 3123 | `(i32) -> (i32)` |
| `Lv8o` | func | 729 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CRw8` | func | 2756 | `(i32) -> (i32)` |
| `j2EM` | func | 3313 | `(i32 i32 i32 i32) -> (i32)` |
| `Ec0M` | func | 1511 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Ee4N` | func | 1931 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `CMDp` | func | 3405 | `(i32 i32 i32 i32) -> ()` |
| `J4sK` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `NKsC` | func | 3559 | `() -> (i32)` |
| `UwPK` | func | 2601 | `(i32 i32) -> (i32)` |
| `oNgw` | func | 3159 | `(i32) -> (i32)` |
| `Yaxa` | func | 2777 | `(i32 i32) -> ()` |
| `RKWe` | func | 3307 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 809 · max 809
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3197152, `i32` = i32.const 3197924

## Functions

- 3,265 bodies · 4,542,524 code bytes · avg 1.4 KB
- instruction scan: 3,265 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 170 |
| <= 64 bytes | 120 |
| <= 128 bytes | 276 |
| <= 256 bytes | 427 |
| <= 512 bytes | 772 |
| <= 1024 bytes | 658 |
| <= 2048 bytes | 462 |
| <= 4096 bytes | 199 |
| <= 8192 bytes | 107 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 38 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 198,980 | 90,058 | local.get×26522, i32.const×9932, i32.load×5675, local.set×4936, local.tee×4652 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 118,137 | 56,704 | local.get×16043, i32.const×6842, i32.add×3277, local.set×3184, i32.load×3084 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 140 | 75,783 | 34,507 | local.get×9972, i32.const×4307, local.set×1896, i32.add×1727, i32.load×1616 |
| 3 | `(i32 i32) -> ()` | 104 | 35,201 | 16,112 | local.get×4502, i32.const×1528, local.set×958, local.tee×850, i32.load×798 |
| 4 | `(i32 i32) -> ()` | 69 | 36,711 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,695 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 10 | 20,953 | 9,896 | local.get×2469, i32.load×1279, local.tee×1040, i32.const×965, end×700 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,356 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 18 | `(i32 i32 i32 i32) -> (i32)` | 158 | 42,261 | 19,350 | local.get×5487, i32.const×2160, local.set×1040, br_if×1037, i32.load×958 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 23 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 25 | `(i32 i32) -> ()` | 83 | 31,372 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 27 | `(i32 i32 i32 i32 i64 i32 i32) -> ()` | 86 | 18,745 | 7,022 | local.get×2390, i32.const×968, i64.store×700, i32.store×594, i64.const×559 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 57 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,538 | 13,883 | local.get×4076, i32.const×1807, i32.load×912, local.set×808, i32.add×698 |
| 218 | `(i32 i32) -> ()` | 10 | 38,908 | 18,804 | local.get×6670, i32.load×1846, i32.const×1382, end×1197, i32.add×1065 |
| 241 | `(i32) -> ()` | 17 | 24,128 | 11,302 | local.get×2824, i32.load×1539, i32.const×1233, local.tee×1041, end×884 |
| 795 | `(i32 i32 i32 i32) -> ()` | 73 | 31,284 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1781 | `(i32 i32) -> (i32)` | 178 | 56,264 | 20,268 | local.get×6754, i32.const×2621, i64.store×2010, i64.const×1117, i64.load×1108 |
| 2230 | `(i32 i32) -> ()` | 111 | 40,451 | 17,902 | local.get×5238, i32.const×1708, local.set×933, local.tee×757, end×684 |
| 2916 | `(i32 i32) -> ()` | 405 | 144,946 | 65,010 | local.get×18647, i32.const×8129, local.set×3863, i32.load×3159, end×2818 |
| 3210 | `(i32 i32 i32 i32) -> ()` | 135 | 26,946 | 12,233 | local.get×3613, i32.const×1359, local.tee×612, br_if×591, local.set×579 |
| 3230 | `(i32 i32) -> ()` | 157 | 34,761 | 15,470 | local.get×4371, i32.const×1994, local.set×838, local.tee×738, i32.add×688 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
mesh-general-atlasg-low-strict-model-Itemmesh-04408040053-array-free-low-strict-model-Itemmesh-04448040053-array-free-low-strict-model-Itemmesh-general-entity-array-free-low-strict-model-Itemmesh-gene
                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13_1hat_13_2hat_13_3hat_13_4hat_13_5hat_13_6hat_14_0hat_14_1hat_14_
terrain-atlasg-anim-lit-packed-tex-low-strict-terrainterrain-atlasg-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasg-anim-lit-packed-inst-low-strict-terrainterrain-atlasg-anim-test-packed-te
mesh-400040d000053-l7-low-strict-model-Lifeformmesh-400044d000053-l3-low-strict-model-Lifeformmesh-400044d000053-l7-low-strict-model-Lifeformmesh-2000040b000053-low-strict-model-Lifeformmesh-2000042b0
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
terrain-single-lit-packed-tex-low-strict-terrainterrain-single-lit-packed-rest-inst-low-strict-terrainterrain-single-lit-packed-inst-low-strict-terrainterrain-single-test-packed-tex-low-strict-terrain
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
terrain-atlasn-anim-lit-packed-tex-low-strict-terrainterrain-atlasn-anim-lit-packed-rest-inst-low-strict-terrainterrain-atlasn-anim-lit-packed-inst-low-strict-terrainterrain-atlasn-anim-test-packed-te
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020289f0052-underwatermesh-020381f0042-underwatermesh-020389f0042-underwatermesh-020489f0053-underwatermesh-020581
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 606,513 |
| `i32.const` | 255,358 |
| `local.tee` | 109,903 |
| `local.set` | 106,756 |
| `i32.load` | 104,571 |
| `i32.add` | 98,012 |
| `end` | 89,577 |
| `br_if` | 73,137 |
| `i32.store` | 52,249 |
| `block` | 42,035 |
| `i64.store` | 36,762 |
| `i64.const` | 36,042 |
| `if` | 34,360 |
| `call` | 33,708 |
| `i64.load` | 27,307 |
| `i32.sub` | 26,919 |
| `br` | 26,295 |
| `i32.eqz` | 22,462 |
| `i32.and` | 19,118 |
| `select` | 18,622 |
| `i32.load8_u` | 18,437 |
| `i32.ne` | 18,160 |
| `i32.shl` | 18,023 |
| `i32.eq` | 16,145 |
| `i32.store8` | 14,498 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,265/3,265 (degraded: 0)
