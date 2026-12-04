# WASM module: `bloxd_wasm_webgl_bg`

> environment **staging.bloxd.io** · build `03psyh.04fd175c` · analyzed 2026-12-05T02:36:52+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl_bg.5cb9dc56dd395acacc5e.wasm
> 5,870,844 bytes (5.6 MB) · sha256 `2aa42a672f99462e…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `2b0554e0b2954f32.11391` → `781ba9020671b2e6.11391` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,084 / 304 |
| Exports / imports | 169 / 305 |
| Code bytes (function bodies) | 4,283,329 (4.1 MB) |
| Total local variables | 32,982 |
| Instructions (scanable bodies) | 2,005,767 |
| Data segments / bytes | 4,440 / 1,534,586 |
| Element segments / entries | 1 / 771 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `781ba9020671b2e6.11391` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,609 | 188 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,146 | 3084 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,549 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,288,994 | 3084 |
| 11 | data | 1,570,423 | 4440 |
| 0 | custom:name | 30 | — |

## Types

188 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `RTiV.d8a3` | memory | `[128..14648]` |
| 0 | `RTiV.fDVD` | func | `(i32) -> (f64)` |
| 1 | `RTiV.G3F9` | func | `() -> (i32)` |
| 2 | `RTiV.d3p4` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `RTiV.uxfw` | func | `(i32) -> ()` |
| 4 | `RTiV.voF7` | func | `(i32 i32) -> (i32)` |
| 5 | `RTiV.qxMi` | func | `(i32) -> (i32)` |
| 6 | `RTiV.t3uY` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `RTiV.yDXy` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `RTiV.JbYl` | func | `(i32) -> (i32)` |
| 9 | `RTiV.OV0A` | func | `(i32 i32) -> ()` |
| 10 | `RTiV.GTgL` | func | `(i32 i32) -> ()` |
| 11 | `RTiV.HWGk` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `RTiV.nZza` | func | `(i32 i32) -> (i32)` |
| 13 | `RTiV.UUUo` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `RTiV.GsLw` | func | `(i32) -> (i32)` |
| 15 | `RTiV.CLkT` | func | `(i32 i32) -> (i32)` |
| 16 | `RTiV.UZbq` | func | `(i32 i32) -> (i32)` |
| 17 | `RTiV.nAuz` | func | `(i32 i32) -> ()` |
| 18 | `RTiV.A4Jo` | func | `(i32) -> (i32)` |
| 19 | `RTiV.Ebol` | func | `(i32) -> (i32)` |
| 20 | `RTiV.Lcvr` | func | `(i32) -> (i32)` |
| 21 | `RTiV.Yt3x` | func | `(i32) -> ()` |
| 22 | `RTiV.UjDV` | func | `(i32 i32) -> ()` |
| 23 | `RTiV.urp8` | func | `(i32 i32) -> ()` |
| 24 | `RTiV.Q1N3` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `RTiV.urUy` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `RTiV.Ptt7` | func | `(i32 i32) -> (i32)` |
| 27 | `RTiV.dKuZ` | func | `(i32 i32) -> ()` |
| 28 | `RTiV.hKY4` | func | `(i32 i32) -> (i32)` |
| 29 | `RTiV.yOF1` | func | `(i32 i32 i32) -> (i32)` |
| 30 | `RTiV.thIr` | func | `(i32) -> (i32)` |
| 31 | `RTiV.hsip` | func | `() -> (f64)` |
| 32 | `RTiV.mUsu` | func | `(i32 i32) -> ()` |
| 33 | `RTiV.Rvhi` | func | `(i32) -> ()` |
| 34 | `RTiV.Agk3` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `RTiV.ssQ0` | func | `(i32) -> (i32)` |
| 36 | `RTiV.N2Ia` | func | `(i32) -> (i32)` |
| 37 | `RTiV.D4UV` | func | `(i32) -> (i32)` |
| 38 | `RTiV.D58M` | func | `(i32 i32) -> (i32)` |
| 39 | `RTiV.AdCW` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `RTiV.wDh9` | func | `(i32) -> (i32)` |
| 41 | `RTiV.vTMG` | func | `(i32 i32) -> ()` |
| 42 | `RTiV.I89g` | func | `(i32 i32) -> (i32)` |
| 43 | `RTiV.gjQW` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `RTiV.XTX2` | func | `(i32) -> (i32)` |
| 45 | `RTiV.KtQx` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `RTiV.QoZn` | func | `(i32) -> (i32)` |
| 47 | `RTiV.Ouzu` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `RTiV.IBH7` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `RTiV.h7YI` | func | `(i32 i32 i32) -> ()` |
| 50 | `RTiV.yBgq` | func | `(i32 i32 i32) -> ()` |
| 51 | `RTiV.bwFh` | func | `(i32 i32 i32) -> ()` |
| 52 | `RTiV.AZ41` | func | `(i32 i32 i32 i32) -> ()` |
| 53 | `RTiV.oASH` | func | `(i32 i32 i32 i32) -> ()` |
| 54 | `RTiV.h9Ct` | func | `(i32 i32) -> ()` |
| 55 | `RTiV.kMYl` | func | `(i32 i32) -> ()` |
| 56 | `RTiV.gWdc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `RTiV.ZisV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `RTiV.AOTd` | func | `(i32 f32 f32) -> ()` |
| 59 | `RTiV.u8dJ` | func | `(i32 f32 f32) -> ()` |
| 60 | `RTiV.ldVN` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `RTiV.cEv4` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `RTiV.u4Ax` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `RTiV.nwid` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `RTiV.uh1a` | func | `(i32 i32 i32) -> ()` |
| 65 | `RTiV.jCWX` | func | `(i32 i32 i32) -> ()` |
| 66 | `RTiV.G4O4` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `RTiV.nuEE` | func | `(i32 i32 i32) -> ()` |
| 68 | `RTiV.QWGO` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `RTiV.xUNk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `RTiV.Ugfk` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 71 | `RTiV.FbOU` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `RTiV.Bppr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 73 | `RTiV.TjQr` | func | `(i32) -> (i32)` |
| 74 | `RTiV.Fym6` | func | `(i32) -> ()` |
| 75 | `RTiV.XL6y` | func | `(i32) -> ()` |
| 76 | `RTiV.vron` | func | `(i32) -> ()` |
| 77 | `RTiV.Pa9C` | func | `(i32) -> (i32)` |
| 78 | `RTiV.CcYP` | func | `(i32 i32) -> (i32)` |
| 79 | `RTiV.DSRP` | func | `(i32 i32 i32) -> (i32)` |
| 80 | `RTiV.CC4W` | func | `(i32 i32 i32) -> ()` |
| 81 | `RTiV.aWi9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 82 | `RTiV.WEFK` | func | `() -> (f64)` |
| 83 | `RTiV.YQn9` | func | `() -> (f64)` |
| 84 | `RTiV.kMMP` | func | `(i32 i32) -> ()` |
| 85 | `RTiV.XRSc` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 86 | `RTiV.kyBG` | func | `(i32 i32 i32) -> (i32)` |
| 87 | `RTiV.cQ2r` | func | `(i32 i32 i32) -> ()` |
| 88 | `RTiV.HPjG` | func | `(i32 i32 i32) -> ()` |
| 89 | `RTiV.QBsa` | func | `(i32 i32) -> ()` |
| 90 | `RTiV.WdsV` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 91 | `RTiV.gDAl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 92 | `RTiV.LUJN` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 93 | `RTiV.ZK7w` | func | `(i32 i32) -> ()` |
| 94 | `RTiV.tQgv` | func | `(i32 i32) -> ()` |
| 95 | `RTiV.niOu` | func | `(i32) -> (i32)` |
| 96 | `RTiV.L12d` | func | `(i32 i32 i32) -> ()` |
| 97 | `RTiV.h1G5` | func | `(i32 i32 i32) -> ()` |
| 98 | `RTiV.aXLH` | func | `(i32) -> (i32)` |
| 99 | `RTiV.eoLN` | func | `(i32) -> (i32)` |
| 100 | `RTiV.IDWa` | func | `(i32 i32) -> ()` |
| 101 | `RTiV.E3hq` | func | `(i32 i32) -> ()` |
| 102 | `RTiV.hnCQ` | func | `(i32 i32) -> ()` |
| 103 | `RTiV.yZTH` | func | `(i32 i32) -> ()` |
| 104 | `RTiV.Rl4P` | func | `(i32 i32 i32) -> ()` |
| 105 | `RTiV.ftvh` | func | `(i32 i32 i32) -> ()` |
| 106 | `RTiV.j49n` | func | `(i32 i32 f32) -> ()` |
| 107 | `RTiV.JfKZ` | func | `(i32 i32 f32) -> ()` |
| 108 | `RTiV.eiUj` | func | `(i32 i32 i32) -> ()` |
| 109 | `RTiV.ne77` | func | `(i32 i32 f32 f32) -> ()` |
| 110 | `RTiV.z8nD` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `RTiV.xZRb` | func | `(i32 i32) -> ()` |
| 112 | `RTiV.AjNk` | func | `(i32 i32) -> ()` |
| 113 | `RTiV.KXFD` | func | `(i32 i32) -> ()` |
| 114 | `RTiV.u402` | func | `(i32 i32) -> ()` |
| 115 | `RTiV.rGVL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 116 | `RTiV.kRqj` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 117 | `RTiV.be2D` | func | `(i32 i32 i32) -> ()` |
| 118 | `RTiV.W4VV` | func | `(i32 i32 i32) -> ()` |
| 119 | `RTiV.C5dB` | func | `(i32 i32 i32 i32) -> ()` |
| 120 | `RTiV.YYG7` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 121 | `RTiV.j16W` | func | `(i32 i32) -> ()` |
| 122 | `RTiV.uuCH` | func | `(i32 i32) -> ()` |
| 123 | `RTiV.fpMV` | func | `(i32 i32) -> (i32)` |
| 124 | `RTiV.Rp3E` | func | `(i32 i32) -> (i32)` |
| 125 | `RTiV.d6mA` | func | `(i32 i32) -> ()` |
| 126 | `RTiV.LoTF` | func | `(i32 i32) -> ()` |
| 127 | `RTiV.fgSo` | func | `(i32) -> (i32)` |
| 128 | `RTiV.NyzT` | func | `(i32 i32) -> ()` |
| 129 | `RTiV.bFJm` | func | `(i32 i32) -> ()` |
| 130 | `RTiV.sBuR` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `RTiV.HFC0` | func | `(i32 i32 i32) -> ()` |
| 132 | `RTiV.nw9F` | func | `(i32 i32 i32) -> ()` |
| 133 | `RTiV.BMY6` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 134 | `RTiV.zfZ7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 135 | `RTiV.sleV` | func | `(i32 i32 i32 i32) -> (i32)` |
| 136 | `RTiV.Fkdz` | func | `(i32 i32 i32) -> ()` |
| 137 | `RTiV.uYH9` | func | `(i32 i32 i32) -> ()` |
| 138 | `RTiV.JqlY` | func | `(i32) -> ()` |
| 139 | `RTiV.drtc` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `RTiV.F3B2` | func | `(i32 i32 i32) -> ()` |
| 141 | `RTiV.y9Q8` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `RTiV.MHvM` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `RTiV.SBsh` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `RTiV.eAgg` | func | `(i32 i32) -> ()` |
| 145 | `RTiV.QJiF` | func | `(i32) -> (i32)` |
| 146 | `RTiV.UicD` | func | `(i32 i32) -> ()` |
| 147 | `RTiV.I5tG` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `RTiV.nzK6` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `RTiV.EtII` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `RTiV.iHt4` | func | `(i32 i32) -> ()` |
| 151 | `RTiV.PMtJ` | func | `(i32 i32) -> ()` |
| 152 | `RTiV.YQ1n` | func | `(i32 i32) -> ()` |
| 153 | `RTiV.VcEm` | func | `(i32 i32) -> ()` |
| 154 | `RTiV.K6K1` | func | `(i32) -> (i32)` |
| 155 | `RTiV.gfH4` | func | `(i32) -> (i32)` |
| 156 | `RTiV.cML8` | func | `(i32) -> (i32)` |
| 157 | `RTiV.u65S` | func | `(i32) -> (i32)` |
| 158 | `RTiV.JHJm` | func | `(i32) -> (i32)` |
| 159 | `RTiV.InRF` | func | `(i32) -> (i32)` |
| 160 | `RTiV.Ru1C` | func | `() -> (i32)` |
| 161 | `RTiV.MklH` | func | `() -> (i32)` |
| 162 | `RTiV.jaxy` | func | `() -> (i32)` |
| 163 | `RTiV.fc5q` | func | `() -> (i32)` |
| 164 | `RTiV.ZZLj` | func | `(i32 i32) -> (i32)` |
| 165 | `RTiV.rTqx` | func | `(i32) -> ()` |
| 166 | `RTiV.pZh5` | func | `(i32) -> (i32)` |
| 167 | `RTiV.XubX` | func | `(i32) -> (i32)` |
| 168 | `RTiV.ftQa` | func | `(i32 i32) -> ()` |
| 169 | `RTiV.EP78` | func | `(i32) -> (i32)` |
| 170 | `RTiV.Xkhz` | func | `(i32 i32) -> ()` |
| 171 | `RTiV.pWPf` | func | `(i32) -> (i32)` |
| 172 | `RTiV.ef4e` | func | `(i32) -> (i32)` |
| 173 | `RTiV.XBCk` | func | `(i32) -> ()` |
| 174 | `RTiV.MSwW` | func | `(i32 i32 i32) -> (i32)` |
| 175 | `RTiV.xODA` | func | `(i32) -> (i32)` |
| 176 | `RTiV.z62v` | func | `(i32) -> (i32)` |
| 177 | `RTiV.Ui7v` | func | `(i32 i32) -> (i32)` |
| 178 | `RTiV.NCHn` | func | `(i32) -> ()` |
| 179 | `RTiV.syXx` | func | `() -> (i32)` |
| 180 | `RTiV.y0oC` | func | `(i32 i32) -> (i32)` |
| 181 | `RTiV.iVfx` | func | `(i32 i32) -> ()` |
| 182 | `RTiV.IcnR` | func | `(i32 i32) -> ()` |
| 183 | `RTiV.hhQF` | func | `(i32) -> (i32)` |
| 184 | `RTiV.kzV1` | func | `(i32 i32) -> (i32)` |
| 185 | `RTiV.zu20` | func | `(i32) -> ()` |
| 186 | `RTiV.PN6i` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 187 | `RTiV.zmfq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 188 | `RTiV.b0mC` | func | `(i32 i32) -> ()` |
| 189 | `RTiV.YcF4` | func | `(i32 i32) -> ()` |
| 190 | `RTiV.eMXK` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 191 | `RTiV.odJp` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 192 | `RTiV.ighF` | func | `(i32 f32) -> ()` |
| 193 | `RTiV.DcZC` | func | `(i32 f32) -> ()` |
| 194 | `RTiV.KHRo` | func | `(i32 i32) -> ()` |
| 195 | `RTiV.iGhX` | func | `(i32 i32) -> ()` |
| 196 | `RTiV.EXQF` | func | `(i32) -> (i32)` |
| 197 | `RTiV.gMhk` | func | `(i32) -> (i32)` |
| 198 | `RTiV.VpPH` | func | `(i32) -> (i32)` |
| 199 | `RTiV.z1iT` | func | `(i32) -> (i32)` |
| 200 | `RTiV.fILd` | func | `(i32 i32 i32) -> ()` |
| 201 | `RTiV.bkaM` | func | `(i32 i32 i32) -> ()` |
| 202 | `RTiV.WtCi` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `RTiV.a4WW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `RTiV.bJCC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `RTiV.eO0z` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 206 | `RTiV.LEuv` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 207 | `RTiV.wLU4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 208 | `RTiV.bvNh` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 209 | `RTiV.AERq` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 210 | `RTiV.U5fe` | func | `(i32) -> (i32)` |
| 211 | `RTiV.BrfB` | func | `(i32) -> (i32)` |
| 212 | `RTiV.ZhYV` | func | `(i32 i32 i32 i32) -> ()` |
| 213 | `RTiV.Kxca` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `RTiV.Igao` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `RTiV.c4vj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 216 | `RTiV.AHJy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `RTiV.IZ4U` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `RTiV.s4Zb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `RTiV.tLeE` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `RTiV.OXAX` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 221 | `RTiV.Ew8E` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 222 | `RTiV.S6F7` | func | `(i32 i32 i32) -> ()` |
| 223 | `RTiV.QNYi` | func | `(i32 i32 i32) -> ()` |
| 224 | `RTiV.ERgH` | func | `(i32 i32) -> ()` |
| 225 | `RTiV.Iazf` | func | `(i32 i32) -> ()` |
| 226 | `RTiV.U9nF` | func | `(i32 i32) -> ()` |
| 227 | `RTiV.D7wC` | func | `(i32 i32) -> ()` |
| 228 | `RTiV.dCdJ` | func | `(i32 i32) -> ()` |
| 229 | `RTiV.PPc4` | func | `(i32 i32) -> ()` |
| 230 | `RTiV.NpqO` | func | `(i32 f32 f32) -> ()` |
| 231 | `RTiV.DRBv` | func | `(i32 f32 f32) -> ()` |
| 232 | `RTiV.XnJX` | func | `(i32 i32) -> ()` |
| 233 | `RTiV.drMK` | func | `(i32 i32) -> ()` |
| 234 | `RTiV.cI0O` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `RTiV.MASm` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `RTiV.br3W` | func | `(i32 i32 i32) -> ()` |
| 237 | `RTiV.uinC` | func | `(i32) -> (i32)` |
| 238 | `RTiV.qk2P` | func | `(i32) -> (i32)` |
| 239 | `RTiV.wTwT` | func | `(i32 i32) -> ()` |
| 240 | `RTiV.fkvV` | func | `(i32 i32) -> ()` |
| 241 | `RTiV.q2zh` | func | `(i32 i32 i32 i32) -> (i32)` |
| 242 | `RTiV.tXNo` | func | `(i32 i32 i32 i32) -> ()` |
| 243 | `RTiV.BCQ1` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `RTiV.c2X8` | func | `(i32 i32 i32) -> ()` |
| 245 | `RTiV.f8b8` | func | `(i32 i32 i32) -> ()` |
| 246 | `RTiV.TJNG` | func | `(i32 i32 i32) -> ()` |
| 247 | `RTiV.NVxt` | func | `(i32 i32 i32) -> ()` |
| 248 | `RTiV.zFCz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `RTiV.yPUr` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `RTiV.Gsgj` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `RTiV.jhOM` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `RTiV.lQwN` | func | `(i32) -> (i32)` |
| 253 | `RTiV.fg0B` | func | `(i32) -> (i32)` |
| 254 | `RTiV.tV8w` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `RTiV.R3Vs` | func | `(i32 i32) -> ()` |
| 256 | `RTiV.dgvN` | func | `(i32 i32) -> ()` |
| 257 | `RTiV.aGDP` | func | `(i32 i32) -> (i32)` |
| 258 | `RTiV.XtYd` | func | `(i32 i32) -> (i32)` |
| 259 | `RTiV.sdU0` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `RTiV.KiAE` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `RTiV.J7lw` | func | `(i32 i32) -> ()` |
| 262 | `RTiV.KVwb` | func | `(i32 i32) -> ()` |
| 263 | `RTiV.C3v2` | func | `(i32) -> (i32)` |
| 264 | `RTiV.LSTK` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `RTiV.nOeK` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `RTiV.ZECz` | func | `(i32) -> ()` |
| 267 | `RTiV.w27j` | func | `(i32 i32) -> ()` |
| 268 | `RTiV.MixI` | func | `(i32 i32) -> ()` |
| 269 | `RTiV.BvBM` | func | `(i32 i32) -> ()` |
| 270 | `RTiV.XOYV` | func | `(i32 i32) -> ()` |
| 271 | `RTiV.r9Kh` | func | `(i32 i32) -> ()` |
| 272 | `RTiV.Zyll` | func | `(i32 i32) -> ()` |
| 273 | `RTiV.P31P` | func | `(i32 i32) -> ()` |
| 274 | `RTiV.j12h` | func | `(i32 i32) -> ()` |
| 275 | `RTiV.PciC` | func | `(i32) -> (i32)` |
| 276 | `RTiV.xyAS` | func | `(i32) -> (i32)` |
| 277 | `RTiV.aPbE` | func | `(i32) -> (i32)` |
| 278 | `RTiV.XvR6` | func | `(i32) -> (i32)` |
| 279 | `RTiV.PuLp` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `RTiV.XznP` | func | `(i32) -> ()` |
| 281 | `RTiV.R6Yz` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `RTiV.qEq8` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `RTiV.MPov` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `RTiV.zzaF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `RTiV.CeYo` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `RTiV.NUYM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `RTiV.boOr` | func | `(i32) -> (i32)` |
| 288 | `RTiV.xSOW` | func | `(i32) -> (i32)` |
| 289 | `RTiV.jkGn` | func | `(i32 i32) -> ()` |
| 290 | `RTiV.lWYP` | func | `(i32) -> ()` |
| 291 | `RTiV.RybM` | func | `(i32 i32) -> ()` |
| 292 | `RTiV.MBIb` | func | `(i32) -> (i32)` |
| 293 | `RTiV.QhRS` | func | `(i32 i32) -> (i32)` |
| 294 | `RTiV.MDr7` | func | `(i32 i32) -> (i32)` |
| 295 | `RTiV.Exib` | func | `(i32 i32) -> (i32)` |
| 296 | `RTiV.V5Sv` | func | `(f64) -> (i32)` |
| 297 | `RTiV.Cu1C` | func | `(i32 i32) -> (i32)` |
| 298 | `RTiV.N8I6` | func | `(i32 i32) -> (i32)` |
| 299 | `RTiV.G6Hq` | func | `(i32 i32) -> (i32)` |
| 300 | `RTiV.V7SR` | func | `(i32 i32) -> (i32)` |
| 301 | `RTiV.u9oT` | func | `(i32 i32) -> (i32)` |
| 302 | `RTiV.eevm` | func | `(i32 i32) -> (i32)` |
| 303 | `RTiV.c2V5` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `pCax` | func | 3185 | `(i32 i32) -> (i32 i32)` |
| `eL1X` | func | 2644 | `(i32) -> (i32)` |
| `cKb0` | func | 738 | `(f64) -> (f64)` |
| `JoCp` | func | 3351 | `(i32) -> (i32)` |
| `SaEb` | func | 2599 | `(i32) -> (i32)` |
| `BLhl` | func | 800 | `(i32 i32 i32) -> (i32)` |
| `s3RM` | func | 451 | `(i32 f64 i32) -> (i32)` |
| `pBFX` | func | 2718 | `(i32) -> ()` |
| `m39c` | func | 3173 | `(i32 i32 i32) -> (i32 i32)` |
| `w3J3` | func | 1782 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `WcYx` | func | 2645 | `(i32 i32) -> (i32)` |
| `ZUSj` | func | 704 | `(i32 i32) -> (i32)` |
| `xA4a` | func | 1606 | `(i32 i32 i32) -> (i32)` |
| `URge` | func | 3119 | `() -> ()` |
| `AAtn` | func | 1595 | `(i32 f64) -> (f64)` |
| `cWaT` | global | 1 | `` |
| `fftp` | func | 3196 | `(i32) -> (i32 i32)` |
| `xLAd` | func | 1540 | `(i32 i32 i32 i32) -> ()` |
| `OF7G` | func | 2819 | `(i32 i32) -> ()` |
| `yJEc` | func | 3183 | `(i32 i32) -> (i32 i32)` |
| `wadg` | func | 2508 | `(i32 i32) -> (i32)` |
| `UneZ` | func | 2687 | `(i32 i32) -> ()` |
| `hnFU` | func | 2630 | `(i32) -> ()` |
| `MMYK` | func | 2702 | `() -> (i32)` |
| `vQTw` | func | 1403 | `(i32 i32 i32) -> (i32)` |
| `dn8t` | func | 1453 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `KWNW` | func | 2054 | `(i32) -> (i32)` |
| `ijD9` | func | 3193 | `(i32) -> (i32 i32)` |
| `dmLL` | func | 2233 | `(i32) -> (i32)` |
| `AYex` | func | 1279 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `QXIW` | func | 1558 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `uBF6` | func | 1908 | `() -> (i32)` |
| `bMGX` | func | 2617 | `(i32) -> (i32)` |
| `bwsR` | func | 2635 | `(i32) -> (i32)` |
| `uTxH` | func | 1273 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `ayRW` | func | 1626 | `(i32 i32 i32 i32) -> (i32)` |
| `QOPm` | func | 1973 | `(i32 i32) -> (i32)` |
| `HDyl` | func | 2991 | `(i32) -> (i32)` |
| `VvRJ` | func | 2180 | `(i32 i32) -> (i32)` |
| `y7t4` | func | 2055 | `(i32 i32 i32 i32) -> ()` |
| `Rnbp` | func | 2093 | `(i32 i32) -> ()` |
| `oPXr` | func | 3376 | `() -> (i32)` |
| `NPg8` | func | 1159 | `(i32 i32) -> (i32)` |
| `xi2G` | func | 2701 | `(i32) -> ()` |
| `sUQQ` | func | 1389 | `(i32 i32) -> (i32)` |
| `YgkW` | func | 930 | `(i32 i32) -> (i32)` |
| `Peka` | func | 2946 | `(i32) -> (i32)` |
| `qVao` | func | 2629 | `(i32 i32) -> ()` |
| `Uz4V` | func | 3139 | `(i32 i32) -> (i32)` |
| `PCUG` | func | 1987 | `(i32) -> ()` |
| `KEIb` | func | 3295 | `(i32 i32 i32) -> ()` |
| `F3Aw` | func | 2969 | `(i32) -> ()` |
| `B8Wm` | func | 1962 | `(i32 i32) -> ()` |
| `NaHV` | func | 1160 | `(i32 i32) -> ()` |
| `WAvK` | func | 1352 | `(i32) -> (i32)` |
| `hvww` | func | 2615 | `(i32) -> (i32)` |
| `dRSi` | func | 2614 | `(i32) -> (i32)` |
| `hEJK` | func | 1592 | `(i32 i32) -> (i32)` |
| `XMaV` | func | 961 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `eKOS` | func | 3209 | `() -> (i32 i32)` |
| `ONyU` | func | 740 | `(i32) -> (i32)` |
| `NnmF` | func | 1654 | `(i32 i32) -> (i32)` |
| `eVZn` | func | 1825 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gPTL` | func | 2618 | `(i32) -> (i32)` |
| `XMdf` | func | 2654 | `(i32) -> (i32)` |
| `CrHY` | func | 2135 | `(i32 f64 f64 f64) -> (i32)` |
| `oQ43` | func | 1480 | `(i32 i32) -> (i32)` |
| `xLlR` | func | 2808 | `(i32 i32) -> ()` |
| `qg9y` | func | 2386 | `(i32 i32) -> ()` |
| `heW7` | func | 1980 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `wioi` | func | 1274 | `(i32 i32 i32 i32) -> (i32)` |
| `Cm1n` | func | 1830 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `KR6a` | func | 1562 | `(i32 i32 i32 i32) -> (i32)` |
| `I8sZ` | func | 1223 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ccJV` | func | 3309 | `(i32) -> ()` |
| `KjCP` | func | 1517 | `(i32) -> (i32)` |
| `K6TD` | func | 3153 | `(i32 i32) -> ()` |
| `ke61` | func | 2633 | `(i32) -> (i32)` |
| `eflc` | func | 1328 | `(i32 i32 i32) -> ()` |
| `d1yc` | func | 2387 | `(i32 f64) -> (i32)` |
| `uJju` | func | 1514 | `() -> (i32)` |
| `iL7c` | func | 2934 | `(i32) -> (i32)` |
| `fVoq` | func | 3195 | `(i32) -> (i32 i32)` |
| `Zorp` | func | 3180 | `(i32 i32) -> (i32 i32)` |
| `pVaq` | func | 3197 | `(i32) -> (i32 i32)` |
| `Qcqd` | func | 3179 | `(i32 i32) -> (i32 i32)` |
| `otKY` | func | 749 | `(i32 i32) -> (i32)` |
| `dvL6` | func | 3352 | `(i32) -> ()` |
| `wnq7` | func | 3347 | `() -> (f64)` |
| `iQgp` | func | 1593 | `(i32 i32) -> (i32)` |
| `NL7m` | func | 2472 | `(i32 i32) -> (i32)` |
| `xCgq` | func | 3377 | `() -> (i32)` |
| `jHgF` | func | 1306 | `(i32 i32) -> (i32)` |
| `UTJl` | func | 1898 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `KEqg` | func | 1345 | `(i32) -> (i32)` |
| `D3iw` | func | 2632 | `(i32) -> (i32)` |
| `u76F` | func | 1327 | `(i32 i32 i32) -> (i32)` |
| `pLew` | func | 1509 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `e0dT` | func | 1930 | `(i32 i32 i32 i32) -> (i32)` |
| `oOwG` | func | 2621 | `(i32) -> (i32)` |
| `L2rC` | func | 776 | `(i32 i32 i32 i32) -> (i32)` |
| `RNHi` | func | 3174 | `(i32 i32 i32) -> (i32 i32)` |
| `Al2s` | func | 3232 | `(i32 i32 i32 i32) -> ()` |
| `rACS` | func | 3146 | `(i32 i32 i32 i32) -> (i32)` |
| `KgM4` | func | 2464 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `jAMn` | func | 2598 | `(i32 i32) -> ()` |
| `rJid` | func | 3196 | `(i32) -> (i32 i32)` |
| `K7P5` | func | 1742 | `(i32) -> ()` |
| `ZRw9` | func | 3268 | `() -> (i32)` |
| `MLPc` | func | 716 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `qaVS` | func | 3208 | `() -> (i32 i32)` |
| `mlrZ` | func | 2328 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UlcR` | func | 3241 | `(i32 i32) -> ()` |
| `pa6s` | func | 1709 | `(i32 i32 i32 i32) -> (i32)` |
| `durb` | func | 1667 | `(i32 i32) -> ()` |
| `wER3` | func | 3194 | `(i32) -> (i32 i32)` |
| `H9M9` | func | 2926 | `(i32) -> (i32)` |
| `FUns` | func | 1460 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ha4s` | func | 2258 | `(i32 f64) -> (i32)` |
| `wZyG` | func | 2620 | `(i32) -> (i32)` |
| `hO2L` | func | 1913 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `uSbs` | func | 2653 | `(i32) -> (i32)` |
| `A8jK` | func | 2958 | `(i32) -> (i32)` |
| `kpV1` | func | 663 | `(i32 i32) -> (i32)` |
| `zPdY` | func | 2470 | `(i32 i32) -> (i32)` |
| `nPWT` | func | 1454 | `(i32 f64 f64) -> (i32)` |
| `z2kD` | func | 2303 | `(i32 i32) -> (i32)` |
| `f0fx` | func | 3210 | `() -> (i32 i32)` |
| `WcGV` | func | 625 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `m8ER` | func | 2444 | `(i32 i32 i32 i32) -> ()` |
| `jVIi` | global | 2 | `` |
| `g2ff` | func | 3302 | `(i32) -> ()` |
| `OQHu` | func | 929 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `k55r` | func | 1671 | `(i32 f64 f64 f64) -> (i32)` |
| `xAXR` | func | 1386 | `(i32) -> ()` |
| `KBqG` | func | 2569 | `(i32) -> (i32)` |
| `Ha7z` | func | 2460 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32) -> (i32)` |
| `Qjjb` | func | 2612 | `(i32) -> (f64)` |
| `ZEP7` | func | 2118 | `(i32 f64) -> (i32)` |
| `BIzN` | func | 950 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `e5vp` | func | 3240 | `(i32 i32 i32) -> ()` |
| `PtsU` | func | 1954 | `(i32 i32 f64 f64 f64) -> ()` |
| `ttj5` | func | 3181 | `(i32 i32) -> (i32 i32)` |
| `nvuR` | func | 2154 | `(i32 i32) -> ()` |
| `D2cl` | func | 3303 | `() -> ()` |
| `Bhdf` | func | 1365 | `(i32 i32) -> (i32)` |
| `FFmg` | func | 890 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `gANR` | func | 3182 | `(i32 i32) -> (i32 i32)` |
| `oaJZ` | func | 2646 | `(i32 i32) -> (i32)` |
| `UvSC` | func | 597 | `(i32 i32 i32) -> (i32)` |
| `ye8L` | func | 2739 | `(i32 i32) -> ()` |
| `TxA8` | func | 2271 | `(i32 i32) -> (i32)` |
| `muxS` | func | 3184 | `(i32 i32) -> (i32 i32)` |
| `i6aS` | func | 2655 | `(i32) -> (i32)` |
| `sV1i` | func | 2740 | `() -> (i32)` |
| `GSDR` | func | 2634 | `(i32 i32) -> ()` |
| `jaMF` | func | 2473 | `(i32 i32) -> (i32)` |
| `Yess` | func | 1568 | `(i32 i32) -> (i32)` |
| `Z9H1` | func | 2519 | `(i32 i32 i32 i32) -> (i32)` |
| `sv0T` | func | 2035 | `(i32) -> (i32)` |
| `gWzC` | func | 2613 | `(i32) -> (i32)` |
| `Dnrk` | func | 2616 | `(i32) -> (i32)` |
| `aKBb` | func | 2619 | `(i32) -> (i32)` |
| `CbUI` | func | 2471 | `(i32 i32) -> (i32)` |
| `rfQW` | func | 1843 | `(i32 i32) -> (i32)` |
| `xOQq` | func | 2417 | `(i32 i32) -> ()` |
| `KSt5` | func | 1580 | `(i32 i32) -> (i32)` |
| `GfMd` | func | 2549 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 772 · max 772
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2755256, `i32` = i32.const 2755908

## Functions

- 3,084 bodies · 4,283,329 code bytes · avg 1.4 KB
- instruction scan: 3,084 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 161 |
| <= 64 bytes | 116 |
| <= 128 bytes | 266 |
| <= 256 bytes | 402 |
| <= 512 bytes | 728 |
| <= 1024 bytes | 613 |
| <= 2048 bytes | 437 |
| <= 4096 bytes | 189 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,651 | 88,862 | local.get×26190, i32.const×9893, i32.load×5647, local.set×4876, local.tee×4580 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 151 | 109,292 | 52,854 | local.get×14838, i32.const×6268, i32.add×3112, local.set×2997, i32.load×2952 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,984 | 25,930 | local.get×7613, i32.const×3363, local.set×1421, i32.add×1326, i32.load×1283 |
| 3 | `(i32 i32) -> ()` | 105 | 36,506 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,746 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 8 | `(i32 i32 i32) -> (i32)` | 70 | 24,103 | 11,249 | local.get×3233, i32.const×1281, i32.load×875, local.set×560, br_if×476 |
| 9 | `(i32) -> ()` | 15 | 19,183 | 9,142 | local.get×2275, i32.load×1181, local.tee×961, i32.const×892, end×648 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,489 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32 i32) -> ()` | 66 | 19,410 | 8,807 | local.get×2497, i32.const×1158, i32.load×532, i32.add×412, local.tee×405 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32) -> ()` | 78 | 20,272 | 9,441 | local.get×2613, i32.const×1124, i32.add×573, local.tee×514, local.set×511 |
| 21 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32) -> (i32)` | 153 | 24,878 | 11,420 | local.get×3361, i32.const×1183, local.set×627, i32.load×601, br_if×556 |
| 31 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,864 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,599 | 13,059 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×672 |
| 210 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 234 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 755 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1669 | `(i32 i32) -> (i32)` | 180 | 54,721 | 19,871 | local.get×6589, i32.const×2602, i64.store×1921, i64.const×1076, i64.load×1060 |
| 2102 | `(i32 i32) -> ()` | 111 | 40,005 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2750 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 3033 | `(i32 i32 i32 i32) -> ()` | 135 | 27,284 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 3051 | `(i32 i32) -> ()` | 146 | 34,395 | 15,285 | local.get×4287, i32.const×1996, local.set×814, local.tee×744, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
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
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
called `Result::unwrap()` on an `Err` valueANGLE_instanced_arraysEXT_blend_minmaxEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_float_blendEXT_frag_depthEXT_shader_texture_lodEXT_sRGBEXT_texture
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 572,219 |
| `i32.const` | 239,860 |
| `local.tee` | 104,059 |
| `local.set` | 100,860 |
| `i32.load` | 99,776 |
| `i32.add` | 92,181 |
| `end` | 84,530 |
| `br_if` | 68,717 |
| `i32.store` | 49,625 |
| `block` | 39,662 |
| `i64.store` | 34,585 |
| `i64.const` | 34,138 |
| `if` | 32,488 |
| `call` | 31,676 |
| `i64.load` | 25,744 |
| `i32.sub` | 25,648 |
| `br` | 24,866 |
| `i32.eqz` | 21,013 |
| `i32.and` | 17,672 |
| `i32.shl` | 17,218 |
| `select` | 17,108 |
| `i32.ne` | 16,929 |
| `i32.load8_u` | 16,794 |
| `i32.eq` | 15,086 |
| `i32.store8` | 13,603 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,084/3,084 (degraded: 0)
