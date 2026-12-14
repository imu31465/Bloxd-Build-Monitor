# WASM module: `bloxd_wasm_webgl_bg`

> environment **preprod.bloxd.io** · build `li2brt.08939313` · analyzed 2026-12-14T23:24:00+09:00
> source: https://preprod.bloxd.io/static/media/bloxd_wasm_webgl_bg.8de13ac7309131351e3f.wasm
> 6,407,032 bytes (6.1 MB) · sha256 `0b5d18fd4315d103…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 6,375,528 → 6,407,032 bytes (+31,504)
- defined functions 3,176 → 3,186
- code bytes 4,401,190 → 4,423,245
- data bytes 1,909,578 → 1,918,747
- name-section module id `9d5cf78dd7f9a86e.11571` → `9f68b52667427215.11613`
- export signatures: +1 × `(i32) -> (f64)`; +1 × `(i32 i32 i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/174 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `HovercraftYellow KartWhite KartRed KartPurple KartPink KartO`; `render-gpu (gl): AMD on Apple's OpenGL driver: terrain draws`; `the flipped image's scratch cannot be readthe texture cannot`
- removed embedded strings: `                                                            `; `  !!""##$$%%&&''(())**++,,--.#/#############################`; `render-gpu (gl): AMD on Apple's OpenGL driver: terrain draws`; `the flipped image's scratch cannot be readthe texture cannot`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,186 / 304 |
| Exports / imports | 174 / 305 |
| Code bytes (function bodies) | 4,423,245 (4.2 MB) |
| Total local variables | 33,829 |
| Instructions (scanable bodies) | 2,071,890 |
| Data segments / bytes | 5,894 / 1,918,747 |
| Element segments / entries | 1 / 797 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `9f68b52667427215.11613` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,635 | 190 |
| 2 | import | 3,666 | 305 |
| 3 | function | 3,250 | 3186 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,393 | 174 |
| 9 | element | 1,601 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,429,109 | 3186 |
| 11 | data | 1,966,274 | 5894 |
| 0 | custom:name | 30 | — |

## Types

190 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

305 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ETLi.okfx` | memory | `[128..14648]` |
| 0 | `ETLi.RuRd` | func | `(i32) -> (f64)` |
| 1 | `ETLi.aebe` | func | `(i32) -> (i32)` |
| 2 | `ETLi.JenP` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `ETLi.G33f` | func | `(i32) -> (i32)` |
| 4 | `ETLi.zUG2` | func | `(i32) -> ()` |
| 5 | `ETLi.pDBu` | func | `(i32 i32) -> ()` |
| 6 | `ETLi.qqOK` | func | `(i32 i32) -> ()` |
| 7 | `ETLi.o2tA` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `ETLi.uNpK` | func | `(i32 i32) -> (i32)` |
| 9 | `ETLi.Vwrq` | func | `(i32 i32 i32 i32) -> (i32)` |
| 10 | `ETLi.JNsw` | func | `(i32 i32) -> (i32)` |
| 11 | `ETLi.sx99` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 12 | `ETLi.rstS` | func | `(i32) -> (i32)` |
| 13 | `ETLi.BKg7` | func | `(i32 i32) -> (i32)` |
| 14 | `ETLi.IeTR` | func | `(i32 i32) -> (i32)` |
| 15 | `ETLi.Wu89` | func | `(i32 i32) -> ()` |
| 16 | `ETLi.a1ux` | func | `(i32) -> (i32)` |
| 17 | `ETLi.K2VU` | func | `(i32) -> (i32)` |
| 18 | `ETLi.Ra8i` | func | `(i32) -> (i32)` |
| 19 | `ETLi.qwUp` | func | `(i32) -> ()` |
| 20 | `ETLi.yIQe` | func | `(i32 i32 i32) -> (i32)` |
| 21 | `ETLi.dIAd` | func | `(i32) -> ()` |
| 22 | `ETLi.Q657` | func | `(i32 i32) -> ()` |
| 23 | `ETLi.D94i` | func | `(i32 i32) -> ()` |
| 24 | `ETLi.THZa` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 25 | `ETLi.VzPd` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 26 | `ETLi.hsKc` | func | `(i32 i32) -> (i32)` |
| 27 | `ETLi.qqcf` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `ETLi.gKu9` | func | `(i32) -> (i32)` |
| 29 | `ETLi.sVJA` | func | `(i32 i32) -> ()` |
| 30 | `ETLi.ooT4` | func | `(i32 i32 i32) -> (i32)` |
| 31 | `ETLi.XUAk` | func | `(i32) -> (i32)` |
| 32 | `ETLi.tMZB` | func | `(i32) -> (i32)` |
| 33 | `ETLi.chPQ` | func | `(i32) -> (i32)` |
| 34 | `ETLi.TOLm` | func | `(i32 i32) -> (i32)` |
| 35 | `ETLi.XKD5` | func | `(i32 i32 i32 i32) -> ()` |
| 36 | `ETLi.yL2Z` | func | `(i32) -> (i32)` |
| 37 | `ETLi.Lxqf` | func | `(i32 i32 i32 i32) -> ()` |
| 38 | `ETLi.v3I7` | func | `(i32) -> (i32)` |
| 39 | `ETLi.SAro` | func | `(i32 i32) -> ()` |
| 40 | `ETLi.QmUL` | func | `(i32 i32) -> (i32)` |
| 41 | `ETLi.tc0p` | func | `(i32 i32 i32 i32) -> ()` |
| 42 | `ETLi.tAqe` | func | `(i32) -> (i32)` |
| 43 | `ETLi.gNf5` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `ETLi.Q7Mx` | func | `() -> (f64)` |
| 45 | `ETLi.Ky4P` | func | `(i32 i32 i32) -> (i32)` |
| 46 | `ETLi.L1qL` | func | `() -> (i32)` |
| 47 | `ETLi.Vhqe` | func | `(i32) -> ()` |
| 48 | `ETLi.QSW7` | func | `(i32) -> (i32)` |
| 49 | `ETLi.KesJ` | func | `(i32 i32 i32) -> ()` |
| 50 | `ETLi.brOp` | func | `(i32 i32 i32 i32) -> ()` |
| 51 | `ETLi.QOs3` | func | `(i32 i32 i32 i32) -> ()` |
| 52 | `ETLi.OyhE` | func | `(i32 i32) -> ()` |
| 53 | `ETLi.lzdn` | func | `(i32 i32) -> ()` |
| 54 | `ETLi.oUjS` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 55 | `ETLi.ghvC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 56 | `ETLi.u3gQ` | func | `(i32 f32 f32) -> ()` |
| 57 | `ETLi.F7FG` | func | `(i32 f32 f32) -> ()` |
| 58 | `ETLi.HCzZ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `ETLi.ZbOT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 60 | `ETLi.KPaV` | func | `(i32 i32 i32 i32) -> ()` |
| 61 | `ETLi.xGZ5` | func | `(i32 i32 i32 i32) -> ()` |
| 62 | `ETLi.c5fL` | func | `(i32 i32 i32) -> ()` |
| 63 | `ETLi.aOTc` | func | `(i32 i32 i32) -> ()` |
| 64 | `ETLi.NCHU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 65 | `ETLi.ZRPs` | func | `(i32 i32 i32) -> ()` |
| 66 | `ETLi.Qb6l` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `ETLi.Z1gD` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `ETLi.SDus` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `ETLi.urAb` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `ETLi.Swss` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `ETLi.GLT9` | func | `(i32) -> (i32)` |
| 72 | `ETLi.uvsm` | func | `(i32) -> ()` |
| 73 | `ETLi.WShr` | func | `(i32) -> ()` |
| 74 | `ETLi.S3l6` | func | `(i32) -> ()` |
| 75 | `ETLi.Ebgx` | func | `(i32 i32) -> (i32)` |
| 76 | `ETLi.HCHQ` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `ETLi.WH1Y` | func | `(i32 i32 i32) -> ()` |
| 78 | `ETLi.s164` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `ETLi.Ctwb` | func | `() -> (f64)` |
| 80 | `ETLi.lcJR` | func | `() -> (f64)` |
| 81 | `ETLi.byOV` | func | `(i32 i32) -> ()` |
| 82 | `ETLi.QIHn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `ETLi.ecy0` | func | `(i32 i32 i32) -> (i32)` |
| 84 | `ETLi.kBN0` | func | `(i32 i32 i32) -> ()` |
| 85 | `ETLi.rwqD` | func | `(i32 i32 i32) -> ()` |
| 86 | `ETLi.CY5d` | func | `(i32 i32) -> ()` |
| 87 | `ETLi.zrox` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `ETLi.U85G` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `ETLi.Womb` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `ETLi.TaFE` | func | `(i32 i32) -> ()` |
| 91 | `ETLi.a534` | func | `(i32 i32) -> ()` |
| 92 | `ETLi.HkNi` | func | `(i32) -> (i32)` |
| 93 | `ETLi.oCiD` | func | `(i32 i32 i32) -> ()` |
| 94 | `ETLi.Iei5` | func | `(i32 i32 i32) -> ()` |
| 95 | `ETLi.o6n9` | func | `(i32) -> (i32)` |
| 96 | `ETLi.lONs` | func | `(i32) -> (i32)` |
| 97 | `ETLi.cGaC` | func | `(i32 i32) -> ()` |
| 98 | `ETLi.EyaD` | func | `(i32 i32) -> ()` |
| 99 | `ETLi.NZpo` | func | `(i32 i32) -> ()` |
| 100 | `ETLi.nWIN` | func | `(i32 i32) -> ()` |
| 101 | `ETLi.BFb2` | func | `(i32 i32 i32) -> ()` |
| 102 | `ETLi.DYCj` | func | `(i32 i32 i32) -> ()` |
| 103 | `ETLi.btrJ` | func | `(i32 i32 f32) -> ()` |
| 104 | `ETLi.GFKC` | func | `(i32 i32 f32) -> ()` |
| 105 | `ETLi.z384` | func | `(i32 i32 i32) -> ()` |
| 106 | `ETLi.f5EI` | func | `(i32 i32 f32 f32) -> ()` |
| 107 | `ETLi.LTG2` | func | `(i32 i32 f32 f32) -> ()` |
| 108 | `ETLi.GZAf` | func | `(i32 i32) -> ()` |
| 109 | `ETLi.gjXK` | func | `(i32 i32) -> ()` |
| 110 | `ETLi.a5Rz` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 111 | `ETLi.IPSG` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 112 | `ETLi.NiZb` | func | `(i32 i32 i32) -> ()` |
| 113 | `ETLi.RjrG` | func | `(i32 i32 i32) -> ()` |
| 114 | `ETLi.b1uT` | func | `(i32 i32 i32 i32) -> ()` |
| 115 | `ETLi.vvRq` | func | `(i32 i32 i32 i32) -> ()` |
| 116 | `ETLi.gtRF` | func | `(i32 i32 i32 i32) -> ()` |
| 117 | `ETLi.cKk3` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 118 | `ETLi.V0EE` | func | `(i32 i32) -> ()` |
| 119 | `ETLi.pPys` | func | `(i32 i32) -> ()` |
| 120 | `ETLi.OLi1` | func | `(i32 i32) -> (i32)` |
| 121 | `ETLi.w7ES` | func | `(i32 i32) -> (i32)` |
| 122 | `ETLi.ixAd` | func | `(i32) -> (i32)` |
| 123 | `ETLi.Ushk` | func | `(i32) -> (i32)` |
| 124 | `ETLi.Atj4` | func | `(i32 i32) -> ()` |
| 125 | `ETLi.Q8ob` | func | `(i32 i32) -> ()` |
| 126 | `ETLi.wBln` | func | `(i32) -> (i32)` |
| 127 | `ETLi.cvoy` | func | `(i32) -> (i32)` |
| 128 | `ETLi.NfxE` | func | `(i32) -> (i32)` |
| 129 | `ETLi.GDO3` | func | `(i32 i32) -> ()` |
| 130 | `ETLi.umLS` | func | `(i32 i32) -> ()` |
| 131 | `ETLi.EG2E` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `ETLi.xkUZ` | func | `(i32 i32 i32) -> ()` |
| 133 | `ETLi.t5yp` | func | `(i32 i32 i32) -> ()` |
| 134 | `ETLi.Yt42` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 135 | `ETLi.oO9e` | func | `(i32 i32) -> ()` |
| 136 | `ETLi.dgat` | func | `(i32 i32 i32 i32) -> (i32)` |
| 137 | `ETLi.KnGz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 138 | `ETLi.DlKU` | func | `(i32) -> ()` |
| 139 | `ETLi.srhE` | func | `(i32 i32 i32) -> (i32)` |
| 140 | `ETLi.aJmL` | func | `(i32 i32 i32) -> ()` |
| 141 | `ETLi.PC8k` | func | `(i32 i32 i32) -> (i32)` |
| 142 | `ETLi.MQf4` | func | `(i32 i32 i32) -> (i32)` |
| 143 | `ETLi.OhS3` | func | `(i32 i32 i32) -> (i32)` |
| 144 | `ETLi.CMn0` | func | `(i32 i32) -> ()` |
| 145 | `ETLi.RCzr` | func | `(i32) -> (i32)` |
| 146 | `ETLi.bw7H` | func | `(i32 i32) -> ()` |
| 147 | `ETLi.CkdI` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 148 | `ETLi.RRCU` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 149 | `ETLi.qU3r` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `ETLi.hC5j` | func | `(i32 i32) -> ()` |
| 151 | `ETLi.C3GD` | func | `(i32 i32) -> ()` |
| 152 | `ETLi.fKni` | func | `(i32 i32) -> ()` |
| 153 | `ETLi.J0ZM` | func | `(i32 i32) -> ()` |
| 154 | `ETLi.HvJz` | func | `(i32) -> (i32)` |
| 155 | `ETLi.mVkh` | func | `(i32) -> (i32)` |
| 156 | `ETLi.HN77` | func | `(i32) -> (i32)` |
| 157 | `ETLi.RmOD` | func | `(i32) -> (i32)` |
| 158 | `ETLi.yUCN` | func | `(i32) -> (i32)` |
| 159 | `ETLi.nTC4` | func | `(i32) -> (i32)` |
| 160 | `ETLi.mTWr` | func | `() -> (i32)` |
| 161 | `ETLi.Apqq` | func | `() -> (i32)` |
| 162 | `ETLi.axGr` | func | `() -> (i32)` |
| 163 | `ETLi.gbyR` | func | `() -> (i32)` |
| 164 | `ETLi.pBi6` | func | `(i32 i32) -> (i32)` |
| 165 | `ETLi.kGuE` | func | `(i32) -> ()` |
| 166 | `ETLi.QeBA` | func | `(i32 i32) -> (i32)` |
| 167 | `ETLi.Smhh` | func | `(i32) -> (i32)` |
| 168 | `ETLi.j8f8` | func | `(i32) -> (i32)` |
| 169 | `ETLi.KvIx` | func | `(i32 i32) -> ()` |
| 170 | `ETLi.g2ks` | func | `(i32) -> (i32)` |
| 171 | `ETLi.Y4vC` | func | `(i32 i32) -> ()` |
| 172 | `ETLi.ihAb` | func | `(i32) -> (i32)` |
| 173 | `ETLi.UIK9` | func | `(i32) -> (i32)` |
| 174 | `ETLi.HQcW` | func | `(i32) -> ()` |
| 175 | `ETLi.sR9f` | func | `(i32 i32 i32) -> (i32)` |
| 176 | `ETLi.feFy` | func | `(i32) -> (i32)` |
| 177 | `ETLi.tmyA` | func | `(i32) -> (i32)` |
| 178 | `ETLi.dcVY` | func | `(i32 i32) -> (i32)` |
| 179 | `ETLi.B0S3` | func | `(i32) -> ()` |
| 180 | `ETLi.h2HV` | func | `(i32) -> (i32)` |
| 181 | `ETLi.hzA9` | func | `(i32 i32) -> (i32)` |
| 182 | `ETLi.wpXy` | func | `() -> (i32)` |
| 183 | `ETLi.gLpo` | func | `(i32 i32) -> (i32)` |
| 184 | `ETLi.zNdK` | func | `(i32 i32) -> ()` |
| 185 | `ETLi.u9cV` | func | `(i32 i32) -> ()` |
| 186 | `ETLi.mUqi` | func | `(i32 i32) -> ()` |
| 187 | `ETLi.k5gv` | func | `(i32 i32) -> ()` |
| 188 | `ETLi.mRvI` | func | `(i32 i32 i32) -> ()` |
| 189 | `ETLi.NuoL` | func | `(i32 i32 i32) -> ()` |
| 190 | `ETLi.WJxT` | func | `(i32 i32) -> ()` |
| 191 | `ETLi.NRdv` | func | `(i32 i32) -> ()` |
| 192 | `ETLi.oeWV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 193 | `ETLi.FVRI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 194 | `ETLi.vEQo` | func | `(i32 i32) -> ()` |
| 195 | `ETLi.Lfcx` | func | `(i32 i32) -> ()` |
| 196 | `ETLi.eE9C` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 197 | `ETLi.nKMS` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 198 | `ETLi.YXud` | func | `(i32 f32) -> ()` |
| 199 | `ETLi.WH35` | func | `(i32 f32) -> ()` |
| 200 | `ETLi.tncK` | func | `(i32 i32) -> ()` |
| 201 | `ETLi.pVHV` | func | `(i32 i32) -> ()` |
| 202 | `ETLi.yLFC` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 203 | `ETLi.FtPe` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 204 | `ETLi.WFL0` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 205 | `ETLi.hd7i` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 206 | `ETLi.b5OF` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 207 | `ETLi.jans` | func | `(i32) -> (i32)` |
| 208 | `ETLi.O7lJ` | func | `(i32) -> (i32)` |
| 209 | `ETLi.DvkJ` | func | `(i32 i32 i32) -> ()` |
| 210 | `ETLi.Lux5` | func | `(i32 i32 i32) -> ()` |
| 211 | `ETLi.M1a9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 212 | `ETLi.R7QW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 213 | `ETLi.fqFL` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 214 | `ETLi.Pfr2` | func | `(i32) -> (i32)` |
| 215 | `ETLi.LNFw` | func | `(i32) -> (i32)` |
| 216 | `ETLi.xWpK` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 217 | `ETLi.Yark` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 218 | `ETLi.j11T` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `ETLi.sVul` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `ETLi.cleD` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 221 | `ETLi.Fq9z` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 222 | `ETLi.hNml` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 223 | `ETLi.uboV` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 224 | `ETLi.vvkM` | func | `(i32 i32 i32) -> ()` |
| 225 | `ETLi.KpUM` | func | `(i32 i32 i32) -> ()` |
| 226 | `ETLi.rsXx` | func | `(i32 i32) -> ()` |
| 227 | `ETLi.xIX6` | func | `(i32 i32) -> ()` |
| 228 | `ETLi.WCux` | func | `(i32 i32) -> ()` |
| 229 | `ETLi.GUkd` | func | `(i32 i32) -> ()` |
| 230 | `ETLi.qigT` | func | `(i32 i32) -> ()` |
| 231 | `ETLi.D1Bb` | func | `(i32 i32) -> ()` |
| 232 | `ETLi.Rhzm` | func | `(i32 f32 f32) -> ()` |
| 233 | `ETLi.WcXr` | func | `(i32 f32 f32) -> ()` |
| 234 | `ETLi.d2T0` | func | `(i32 i32 i32 f32) -> ()` |
| 235 | `ETLi.ZnCf` | func | `(i32 i32 i32 f32) -> ()` |
| 236 | `ETLi.bqo2` | func | `(i32 i32 i32) -> ()` |
| 237 | `ETLi.KXpi` | func | `(i32 i32) -> ()` |
| 238 | `ETLi.Vd9o` | func | `(i32 i32) -> ()` |
| 239 | `ETLi.jSp8` | func | `(i32 i32 i32) -> ()` |
| 240 | `ETLi.GpiZ` | func | `(i32 i32 i32) -> ()` |
| 241 | `ETLi.MdZU` | func | `(i32 i32 i32) -> ()` |
| 242 | `ETLi.S7Fw` | func | `(i32 i32 i32) -> ()` |
| 243 | `ETLi.gUWU` | func | `(i32 i32 i32 i32) -> (i32)` |
| 244 | `ETLi.pDgW` | func | `(i32 i32 i32 i32) -> ()` |
| 245 | `ETLi.ysJB` | func | `(i32 i32 i32 i32) -> (i32)` |
| 246 | `ETLi.znjM` | func | `(i32 i32 i32) -> ()` |
| 247 | `ETLi.RlAY` | func | `(i32 i32 i32) -> ()` |
| 248 | `ETLi.r6kH` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `ETLi.xjtB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `ETLi.Jjo7` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 251 | `ETLi.DXuL` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `ETLi.sDuZ` | func | `(i32) -> (i32)` |
| 253 | `ETLi.UVkW` | func | `(i32) -> (i32)` |
| 254 | `ETLi.ujMk` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `ETLi.PZVi` | func | `(i32 i32) -> ()` |
| 256 | `ETLi.ixnz` | func | `(i32 i32) -> ()` |
| 257 | `ETLi.B6Pl` | func | `(i32 i32) -> (i32)` |
| 258 | `ETLi.ddVs` | func | `(i32 i32) -> (i32)` |
| 259 | `ETLi.nURe` | func | `(i32 i32 i32 i32) -> ()` |
| 260 | `ETLi.Gh5s` | func | `(i32 i32 i32 i32) -> ()` |
| 261 | `ETLi.nHu0` | func | `(i32 i32) -> ()` |
| 262 | `ETLi.H6Xb` | func | `(i32 i32) -> ()` |
| 263 | `ETLi.BxDz` | func | `(i32) -> (i32)` |
| 264 | `ETLi.tCoe` | func | `(i32 i32 i32 i32) -> ()` |
| 265 | `ETLi.mpfi` | func | `(i32 i32 i32 f32) -> ()` |
| 266 | `ETLi.Zoq9` | func | `(i32) -> ()` |
| 267 | `ETLi.JVJB` | func | `(i32 i32) -> ()` |
| 268 | `ETLi.NfOQ` | func | `(i32 i32) -> ()` |
| 269 | `ETLi.Wve4` | func | `(i32 i32) -> ()` |
| 270 | `ETLi.lsNa` | func | `(i32 i32) -> ()` |
| 271 | `ETLi.ENJQ` | func | `(i32 i32) -> ()` |
| 272 | `ETLi.YvNz` | func | `(i32 i32) -> ()` |
| 273 | `ETLi.Kihu` | func | `(i32 i32) -> ()` |
| 274 | `ETLi.W5U6` | func | `(i32 i32) -> ()` |
| 275 | `ETLi.lqX6` | func | `(i32) -> (i32)` |
| 276 | `ETLi.pBJn` | func | `(i32) -> (i32)` |
| 277 | `ETLi.Obzw` | func | `(i32) -> (i32)` |
| 278 | `ETLi.itye` | func | `(i32) -> (i32)` |
| 279 | `ETLi.W0TK` | func | `(i32 i32 i32 i32) -> ()` |
| 280 | `ETLi.BdhP` | func | `(i32) -> ()` |
| 281 | `ETLi.eKhi` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 282 | `ETLi.SxXX` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 283 | `ETLi.FHBm` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 284 | `ETLi.o1yj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 285 | `ETLi.ZrKM` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 286 | `ETLi.nt5H` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 287 | `ETLi.OR1V` | func | `(i32) -> (i32)` |
| 288 | `ETLi.mh9G` | func | `(i32) -> (i32)` |
| 289 | `ETLi.Os9f` | func | `(i32 i32) -> ()` |
| 290 | `ETLi.PZ8Y` | func | `(i32) -> ()` |
| 291 | `ETLi.JBxW` | func | `(i32 i32) -> ()` |
| 292 | `ETLi.d5AN` | func | `(i32) -> (i32)` |
| 293 | `ETLi.g1SF` | func | `(i32 i32) -> (i32)` |
| 294 | `ETLi.aR0i` | func | `(i32 i32) -> (i32)` |
| 295 | `ETLi.qd4i` | func | `(i32 i32) -> (i32)` |
| 296 | `ETLi.tnEC` | func | `(f64) -> (i32)` |
| 297 | `ETLi.kbaJ` | func | `(i32 i32) -> (i32)` |
| 298 | `ETLi.Gze4` | func | `(i32 i32) -> (i32)` |
| 299 | `ETLi.gurp` | func | `(i32 i32) -> (i32)` |
| 300 | `ETLi.c8O5` | func | `(i32 i32) -> (i32)` |
| 301 | `ETLi.ZiMx` | func | `(i32 i32) -> (i32)` |
| 302 | `ETLi.Pl2r` | func | `(i32 i32) -> (i32)` |
| 303 | `ETLi.XrYk` | func | `(i32 i32) -> (i32)` |

## Exports

174 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `W09U` | func | 1843 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `wvKe` | func | 2686 | `(i32) -> (i32)` |
| `Y6kS` | func | 3479 | `() -> (i32)` |
| `POGZ` | func | 3366 | `() -> (i32)` |
| `TN4o` | func | 3043 | `(i32) -> (i32)` |
| `rcnv` | func | 2700 | `(i32) -> (f64)` |
| `ufCx` | func | 2707 | `(i32) -> (i32)` |
| `mbMU` | func | 2721 | `(i32 i32) -> ()` |
| `hWxn` | func | 3290 | `(i32) -> (i32 i32)` |
| `MymB` | func | 3306 | `() -> (i32 i32)` |
| `mHZn` | func | 1558 | `() -> (i32)` |
| `S1C4` | func | 2193 | `(i32 f64) -> (i32)` |
| `hVaP` | func | 2723 | `(i32) -> (i32)` |
| `ASpp` | func | 1654 | `(i32 i32 i32) -> (i32)` |
| `DI08` | func | 2056 | `(i32) -> ()` |
| `BLBA` | func | 1979 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `NoOP` | func | 1425 | `(i32 i32) -> (i32)` |
| `keub` | func | 2724 | `(i32 i32) -> ()` |
| `B8EX` | func | 2604 | `(i32 i32 i32 i32) -> (i32)` |
| `WQbw` | func | 2634 | `(i32) -> (i32)` |
| `Hm7N` | func | 757 | `(i32 i32) -> (i32)` |
| `t4D4` | func | 1490 | `(i32 f64 f64) -> (i32)` |
| `bSlC` | func | 1780 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZZ8B` | func | 2233 | `(i32 i32) -> ()` |
| `zt8G` | func | 2028 | `(i32 i32) -> ()` |
| `oBTR` | func | 2725 | `(i32) -> (i32)` |
| `Y7P6` | func | 1440 | `(i32 i32 i32) -> (i32)` |
| `hYzc` | func | 2169 | `(i32 i32) -> ()` |
| `uU89` | func | 720 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ym3F` | func | 2703 | `(i32) -> (i32)` |
| `cZBS` | func | 1518 | `(i32 i32) -> (i32)` |
| `vyYa` | func | 1907 | `(i32 i32) -> (i32)` |
| `TNeF` | func | 1302 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `kSm1` | func | 950 | `(i32 i32) -> (i32)` |
| `LMHK` | func | 1489 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `cg4F` | func | 3305 | `() -> (i32 i32)` |
| `m4SB` | global | 2 | `` |
| `Z5gB` | func | 1601 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `pb5p` | func | 2468 | `(i32 i32) -> ()` |
| `BEaB` | func | 2040 | `(i32 i32) -> (i32)` |
| `Ftdu` | func | 1303 | `(i32 i32 i32 i32) -> (i32)` |
| `XnkT` | func | 1677 | `(i32 i32 i32 i32) -> (i32)` |
| `tJAN` | func | 2685 | `(i32 i32) -> ()` |
| `Pmh5` | func | 2592 | `(i32 i32) -> (i32)` |
| `tkXF` | func | 2734 | `(i32) -> (i32)` |
| `a2x0` | func | 3276 | `(i32 i32) -> (i32 i32)` |
| `VInY` | func | 3340 | `(i32 i32) -> ()` |
| `L6QV` | func | 666 | `(i32 i32) -> (i32)` |
| `g5Cb` | global | 1 | `` |
| `LjCs` | func | 2793 | `(i32) -> ()` |
| `YAvY` | func | 2718 | `(i32 i32 i32) -> (i32)` |
| `V5PN` | func | 786 | `(i32 i32 i32 i32) -> (i32)` |
| `lL2Z` | func | 1192 | `(i32 i32) -> (i32)` |
| `W8EK` | func | 2812 | `(i32) -> ()` |
| `bUSK` | func | 2258 | `(i32 i32) -> (i32)` |
| `TxW9` | func | 3401 | `(i32) -> ()` |
| `PAhd` | func | 1769 | `(i32 i32 i32 i32) -> (i32)` |
| `VcTa` | func | 1377 | `(i32) -> (i32)` |
| `g4O8` | func | 2735 | `(i32 i32) -> (i32)` |
| `x3CM` | func | 2210 | `(i32 f64 f64 f64) -> (i32)` |
| `MC2q` | func | 3410 | `(i32) -> ()` |
| `XcZq` | func | 2610 | `(i32) -> (f64)` |
| `hKNr` | func | 2379 | `(i32 i32) -> (i32)` |
| `W3Rw` | func | 2554 | `(i32 i32) -> (i32)` |
| `YUw5` | func | 2832 | `(i32 i32) -> ()` |
| `fj2T` | func | 2314 | `(i32) -> (i32)` |
| `V7mB` | func | 745 | `(f64) -> (f64)` |
| `TM8s` | func | 3269 | `(i32 i32 i32) -> (i32 i32)` |
| `lraE` | func | 2744 | `(i32) -> (i32)` |
| `VCz1` | func | 3402 | `() -> ()` |
| `VuSs` | func | 1385 | `(i32) -> (i32)` |
| `mwcJ` | func | 1754 | `(i32) -> ()` |
| `NTWY` | func | 1726 | `(i32 f64 f64 f64) -> (i32)` |
| `JgvQ` | func | 3307 | `() -> (i32 i32)` |
| `rhlq` | func | 1644 | `(i32 f64) -> (f64)` |
| `vkq7` | func | 3293 | `(i32) -> (i32 i32)` |
| `RAkx` | func | 2126 | `(i32) -> (i32)` |
| `NgNx` | func | 3331 | `(i32 i32 i32 i32) -> ()` |
| `lYwM` | func | 3339 | `(i32 i32 i32) -> ()` |
| `YWB9` | func | 3281 | `(i32 i32) -> (i32 i32)` |
| `S0dF` | func | 1972 | `() -> (i32)` |
| `dlil` | func | 3279 | `(i32 i32) -> (i32 i32)` |
| `BRu9` | func | 2779 | `(i32 i32) -> ()` |
| `UYbw` | func | 3294 | `(i32) -> (i32 i32)` |
| `m0aJ` | func | 1613 | `(i32 i32) -> (i32)` |
| `D02u` | func | 3243 | `(i32 i32 i32 i32) -> (i32)` |
| `GUms` | func | 2048 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `xXmX` | func | 2127 | `(i32 i32 i32 i32) -> ()` |
| `i1OT` | func | 457 | `(i32 f64 i32) -> (i32)` |
| `RCDa` | func | 709 | `(i32 i32) -> (i32)` |
| `Yrhr` | func | 3449 | `() -> (f64)` |
| `t2sA` | func | 1422 | `(i32) -> ()` |
| `vquy` | func | 2497 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64 i32 i32 i32 i32) -> (i32)` |
| `wXex` | func | 1554 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `l56R` | func | 1643 | `(i32 i32 i32 i32) -> ()` |
| `gIcI` | func | 2350 | `(i32 i32) -> (i32)` |
| `lIKn` | func | 2709 | `(i32) -> (i32)` |
| `ZO1f` | func | 3065 | `(i32) -> ()` |
| `viXl` | func | 3394 | `(i32 i32 i32) -> ()` |
| `CZnD` | func | 906 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `naV8` | func | 3250 | `(i32 i32) -> ()` |
| `rZaN` | func | 1585 | `(i32 i32 i32 i32) -> ()` |
| `D6rG` | func | 2720 | `(i32 i32) -> ()` |
| `rY0Z` | func | 2530 | `(i32 i32 i32 i32) -> ()` |
| `ZOvJ` | func | 949 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `P7nT` | func | 2021 | `(i32 i32 f64 f64 f64) -> ()` |
| `o9rV` | func | 1886 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `JGNV` | func | 810 | `(i32 i32 i32) -> (i32)` |
| `RRH2` | func | 1698 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `fq1C` | func | 1359 | `(i32 i32 i32) -> (i32)` |
| `kfuc` | func | 3454 | `(i32) -> (i32)` |
| `Enfp` | func | 3280 | `(i32 i32) -> (i32 i32)` |
| `isfL` | func | 3278 | `(i32 i32) -> (i32 i32)` |
| `Bx5r` | func | 1892 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `PdYD` | func | 2722 | `(i32) -> (i32)` |
| `aneB` | func | 2501 | `(i32 i32) -> ()` |
| `qPAA` | func | 1722 | `(i32 i32) -> ()` |
| `h4UN` | func | 2736 | `(i32 i32) -> (i32)` |
| `xiJn` | func | 923 | `(i32 i32) -> (i32)` |
| `sWbO` | func | 1710 | `(i32 i32) -> (i32)` |
| `AXmM` | func | 2717 | `(i32) -> ()` |
| `xhk4` | func | 1399 | `(i32 i32) -> (i32)` |
| `ZL6M` | func | 3054 | `(i32) -> (i32)` |
| `wrvM` | func | 2705 | `(i32) -> (i32)` |
| `TjRU` | func | 2915 | `(i32 i32 i32) -> (i32)` |
| `rHH6` | func | 3292 | `(i32) -> (i32 i32)` |
| `Y9yU` | func | 3480 | `() -> (i32)` |
| `QdbK` | func | 1996 | `(i32 i32 i32 i32) -> (i32)` |
| `waif` | func | 1496 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `hy76` | func | 2704 | `(i32) -> (i32)` |
| `fLd1` | func | 1339 | `(i32 i32 i32) -> ()` |
| `PKRL` | func | 2702 | `(i32) -> (i32)` |
| `LbGP` | func | 2716 | `(i32 i32) -> ()` |
| `CSzw` | func | 1963 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `o9pb` | func | 1627 | `(i32 i32) -> (i32)` |
| `NqVf` | func | 2745 | `(i32) -> (i32)` |
| `Sz39` | func | 3023 | `(i32) -> (i32)` |
| `rXz2` | func | 2556 | `(i32 i32) -> (i32)` |
| `St0r` | func | 1193 | `(i32 i32) -> ()` |
| `LkkJ` | func | 746 | `(i32) -> (i32)` |
| `ktyn` | func | 3293 | `(i32) -> (i32 i32)` |
| `qoN2` | func | 3089 | `(i32) -> (i32)` |
| `fCai` | func | 2549 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `VXtU` | func | 2404 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Gdoh` | func | 2701 | `(i32) -> (i32)` |
| `ZiUH` | func | 2833 | `() -> (i32)` |
| `nLvu` | func | 992 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `cYLp` | func | 966 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `HNSv` | func | 3277 | `(i32 i32) -> (i32 i32)` |
| `Z8a0` | func | 1562 | `(i32) -> (i32)` |
| `KydE` | func | 1513 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `LCDt` | func | 3217 | `() -> ()` |
| `KPDf` | func | 3455 | `(i32) -> ()` |
| `w9iJ` | func | 2339 | `(i32 f64) -> (i32)` |
| `CQsa` | func | 3270 | `(i32 i32 i32) -> (i32 i32)` |
| `GFsr` | func | 3237 | `(i32 i32) -> (i32)` |
| `Z0J7` | func | 1607 | `(i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `Fmhe` | func | 611 | `(i32 i32 i32) -> (i32)` |
| `SdUk` | func | 2469 | `(i32 f64) -> (i32)` |
| `mwxR` | func | 2654 | `(i32) -> (i32)` |
| `FZj1` | func | 3282 | `(i32 i32) -> (i32 i32)` |
| `brTw` | func | 2557 | `(i32 i32) -> (i32)` |
| `eUX9` | func | 3030 | `(i32) -> (i32)` |
| `sVHA` | func | 2746 | `(i32 i32) -> ()` |
| `WRAh` | func | 1640 | `(i32 i32) -> (i32)` |
| `YdVj` | func | 2555 | `(i32 i32) -> (i32)` |
| `g3yd` | func | 2706 | `(i32) -> (i32)` |
| `t2BU` | func | 2107 | `(i32) -> (i32)` |
| `Tk2N` | func | 2708 | `(i32) -> (i32)` |
| `CelO` | func | 2794 | `() -> (i32)` |
| `twUV` | func | 2743 | `(i32) -> (i32)` |
| `AnwQ` | func | 3291 | `(i32) -> (i32 i32)` |
| `VqGl` | func | 1641 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 798 · max 798
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 3157312, `i32` = i32.const 3157972

## Functions

- 3,186 bodies · 4,423,245 code bytes · avg 1.4 KB
- instruction scan: 3,186 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 165 |
| <= 64 bytes | 117 |
| <= 128 bytes | 268 |
| <= 256 bytes | 413 |
| <= 512 bytes | 752 |
| <= 1024 bytes | 647 |
| <= 2048 bytes | 454 |
| <= 4096 bytes | 194 |
| <= 8192 bytes | 103 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 208 | 199,457 | 90,256 | local.get×26577, i32.const×9951, i32.load×5687, local.set×4940, local.tee×4660 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 144 | 109,346 | 52,868 | local.get×14850, i32.const×6253, i32.add×3112, local.set×2988, i32.load×2960 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 137 | 64,844 | 29,414 | local.get×8555, i32.const×3701, local.set×1620, i32.add×1431, i32.load×1344 |
| 3 | `(i32 i32) -> ()` | 104 | 34,286 | 15,796 | local.get×4386, i32.const×1522, local.set×936, local.tee×840, i32.load×793 |
| 4 | `(i32 i32) -> ()` | 69 | 36,716 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,693 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,476 | 16,107 | local.get×4552, i32.const×2201, local.set×1138, i32.add×1064, local.tee×799 |
| 7 | `(i32) -> ()` | 15 | 20,590 | 9,733 | local.get×2427, i32.load×1261, local.tee×1024, i32.const×947, end×688 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,686 | 10,619 | local.get×2926, i32.const×1502, local.set×729, i32.add×597, local.tee×509 |
| 9 | `(i32 i32 i32) -> (i32)` | 72 | 24,353 | 11,369 | local.get×3277, i32.const×1291, i32.load×884, local.set×563, br_if×489 |
| 10 | `(i32 i32 i32) -> ()` | 65 | 20,609 | 9,300 | local.get×2595, i32.const×1232, i32.load×535, local.tee×435, i32.add×428 |
| 11 | `(i32 i32) -> ()` | 97 | 18,948 | 9,118 | local.get×2637, i32.const×1005, local.tee×548, local.set×539, i32.load×522 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,899 | 8,924 | local.get×2500, i32.const×1122, local.set×435, local.tee×386, i32.load×382 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,929 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 19 | `(i32 i32) -> ()` | 96 | 32,216 | 15,039 | local.get×4541, i32.const×1928, i32.add×770, local.set×694, i32.load×682 |
| 21 | `(i32 i32) -> ()` | 77 | 20,191 | 9,397 | local.get×2606, i32.const×1112, i32.add×573, local.tee×515, local.set×493 |
| 23 | `(i32 i32 i32 i32) -> (i32)` | 157 | 40,519 | 18,608 | local.get×5283, i32.const×2077, local.set×1022, br_if×987, i32.load×977 |
| 24 | `(i32 i32) -> ()` | 83 | 31,373 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 29 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,440 | 11,260 | local.get×2691, i32.const×1725, local.set×825, end×667, block×466 |
| 56 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 29,640 | 13,934 | local.get×4089, i32.const×1816, i32.load×918, local.set×809, i32.add×700 |
| 212 | `(i32 i32) -> ()` | 10 | 36,471 | 17,617 | local.get×6249, i32.load×1725, i32.const×1303, end×1118, i32.add×997 |
| 235 | `(i32) -> ()` | 17 | 24,116 | 11,304 | local.get×2824, i32.load×1540, i32.const×1235, local.tee×1041, end×884 |
| 779 | `(i32 i32 i32 i32) -> ()` | 73 | 31,282 | 14,692 | local.get×4329, i32.const×1836, i32.load×1038, i32.add×860, local.set×826 |
| 1736 | `(i32 i32) -> (i32)` | 178 | 55,539 | 20,109 | local.get×6694, i32.const×2601, i64.store×1982, i64.const×1101, i64.load×1096 |
| 2184 | `(i32 i32) -> ()` | 111 | 40,321 | 17,849 | local.get×5221, i32.const×1697, local.set×924, local.tee×757, end×684 |
| 2847 | `(i32 i32) -> ()` | 404 | 144,253 | 64,823 | local.get×18594, i32.const×8104, local.set×3861, i32.load×3157, end×2814 |
| 3133 | `(i32 i32 i32 i32) -> ()` | 135 | 27,214 | 12,368 | local.get×3650, i32.const×1374, local.tee×636, br_if×594, local.set×578 |
| 3154 | `(i32 i32) -> ()` | 146 | 34,286 | 15,288 | local.get×4292, i32.const×1996, local.set×811, local.tee×743, i32.add×690 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
atlasSamplerfs_atlas1CANVAS_ALPHA_ONELIGHTINGfs_atlas1_restfs_atlasnfs_atlasn_restfs_nonefs_none_restfs_singlefs_single_restvs_packedSINGLE_ANIMATEDSINGLE_TEXTUREvs_packed_animvs_unpackedvs_unpacked_l
                                                                                                                                                                skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
mesh-000000403c2-underwatermesh-00000040801-underwatermesh-00000041801-underwatermesh-00000060000-underwatermesh-0000006000c-underwatermesh-00000060042-underwatermesh-00000060801-underwatermesh-000000
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
 !"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSAirtargetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCamer
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
terrain-atlasn-anim-lit-packed-tex-underwaterterrain-atlasn-anim-lit-packed-rest-inst-underwaterterrain-atlasn-anim-lit-packed-inst-underwaterterrain-atlasn-anim-lit-packed-cells-rest-tex-underwaterte
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
mesh-020089f0053-underwatermesh-020181f0043-underwatermesh-020189f0043-underwatermesh-020289f0052-underwatermesh-020381f0042-underwatermesh-020389f0042-underwatermesh-020489f0053-underwatermesh-020581
terrain-single-lit-packed-tex-underwaterterrain-single-lit-packed-rest-inst-underwaterterrain-single-lit-packed-inst-underwaterterrain-single-test-packed-tex-underwaterterrain-single-test-packed-inst-
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
terrain-atlasn-anim-lit-packed-texterrain-atlasn-anim-lit-packed-rest-instterrain-atlasn-anim-lit-packed-instterrain-atlasn-anim-lit-packed-cells-rest-texterrain-atlasn-anim-lit-packed-cells-texterrai
R8UnormR32FloatRgba8UnormBgra8UnormDepth24PlusDepth24PlusStencil8Rgba16UintRgba32UintRgba32FloatRg32FloatRgba16FloatSomeD2D2ArrayCubeD3..TextureUsagesUV2VERTEXCOLORVERTEXALPHAOPACITYRGBEMISSIVELITE_RE
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 590,606 |
| `i32.const` | 248,183 |
| `local.tee` | 107,345 |
| `local.set` | 104,379 |
| `i32.load` | 102,283 |
| `i32.add` | 95,063 |
| `end` | 87,401 |
| `br_if` | 71,394 |
| `i32.store` | 50,691 |
| `block` | 41,027 |
| `i64.store` | 35,834 |
| `i64.const` | 35,142 |
| `if` | 33,501 |
| `call` | 32,811 |
| `i64.load` | 26,635 |
| `i32.sub` | 26,304 |
| `br` | 25,665 |
| `i32.eqz` | 21,914 |
| `i32.and` | 18,369 |
| `select` | 18,280 |
| `i32.shl` | 17,729 |
| `i32.load8_u` | 17,725 |
| `i32.ne` | 17,659 |
| `i32.eq` | 15,742 |
| `i32.store8` | 14,103 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,186/3,186 (degraded: 0)
