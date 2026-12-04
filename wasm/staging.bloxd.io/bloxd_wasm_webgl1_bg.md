# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `tjvbl.ddc90569` · analyzed 2026-12-05T01:44:58+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.3936a19e220fb5d50027.wasm
> 5,090,481 bytes (4.9 MB) · sha256 `9aafc3b5e8ee90ed…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,085,286 → 5,090,481 bytes (+5,195)
- defined functions 3,007 → 3,008
- code bytes 4,210,847 → 4,212,789
- data bytes 826,384 → 829,617
- name-section module id `24af4298cd0efee2.11022` → `0f8596fdaf0d1d65.11023`
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `HeadOrbHeadMesh_finsEyesHeadMesh_hairTailPonytailLegLeft|Att`; `animation.cosmetic.bubbles_eyesanimation.cosmetic.bubbles_ta`
- removed embedded strings: `HeadMesh_hairTailLegLeft|AttachableLegRight|AttachableArmLef`; `animation.cosmetic.furry_kitsune_tail_singleanimation.cosmet`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,008 / 286 |
| Exports / imports | 169 / 287 |
| Code bytes (function bodies) | 4,212,789 (4.0 MB) |
| Total local variables | 32,385 |
| Instructions (scanable bodies) | 1,974,478 |
| Data segments / bytes | 3,896 / 829,617 |
| Element segments / entries | 1 / 750 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `0f8596fdaf0d1d65.11023` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,578 | 185 |
| 2 | import | 3,450 | 287 |
| 3 | function | 3,067 | 3008 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,507 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,218,321 | 3008 |
| 11 | data | 861,101 | 3896 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

287 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `VEMP.vaZT` | memory | `[128..14648]` |
| 0 | `VEMP.AbOr` | func | `(i32) -> (f64)` |
| 1 | `VEMP.Qubg` | func | `() -> (i32)` |
| 2 | `VEMP.UcO2` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `VEMP.GAlm` | func | `(i32) -> ()` |
| 4 | `VEMP.Rakq` | func | `(i32 i32) -> (i32)` |
| 5 | `VEMP.uK5l` | func | `(i32) -> (i32)` |
| 6 | `VEMP.NYmF` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `VEMP.ZRLz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `VEMP.Ux7s` | func | `(i32) -> (i32)` |
| 9 | `VEMP.O6Tf` | func | `(i32 i32) -> ()` |
| 10 | `VEMP.iPo8` | func | `(i32 i32) -> ()` |
| 11 | `VEMP.XlAc` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `VEMP.v4T3` | func | `(i32 i32) -> (i32)` |
| 13 | `VEMP.nqzr` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `VEMP.ho7n` | func | `(i32) -> (i32)` |
| 15 | `VEMP.EQpy` | func | `(i32 i32) -> (i32)` |
| 16 | `VEMP.uoQV` | func | `(i32 i32) -> (i32)` |
| 17 | `VEMP.hWHv` | func | `(i32 i32) -> ()` |
| 18 | `VEMP.Oid3` | func | `(i32) -> (i32)` |
| 19 | `VEMP.Mk91` | func | `(i32) -> (i32)` |
| 20 | `VEMP.XKwh` | func | `(i32) -> (i32)` |
| 21 | `VEMP.tvQf` | func | `(i32) -> ()` |
| 22 | `VEMP.J2CF` | func | `(i32 i32) -> ()` |
| 23 | `VEMP.HeOx` | func | `(i32 i32) -> ()` |
| 24 | `VEMP.YE51` | func | `(i32 i32) -> (i32)` |
| 25 | `VEMP.r8kj` | func | `(i32 i32) -> ()` |
| 26 | `VEMP.Nlkq` | func | `(i32 i32) -> (i32)` |
| 27 | `VEMP.oPfd` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `VEMP.MGPl` | func | `(i32) -> (i32)` |
| 29 | `VEMP.IPB7` | func | `() -> (f64)` |
| 30 | `VEMP.nJkd` | func | `(i32 i32) -> ()` |
| 31 | `VEMP.TwF9` | func | `(i32) -> (i32)` |
| 32 | `VEMP.XCVY` | func | `(i32) -> (i32)` |
| 33 | `VEMP.JKGf` | func | `(i32) -> ()` |
| 34 | `VEMP.x71w` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `VEMP.W8uL` | func | `(i32) -> (i32)` |
| 36 | `VEMP.mFii` | func | `(i32) -> (i32)` |
| 37 | `VEMP.ar1R` | func | `(i32) -> (i32)` |
| 38 | `VEMP.Gb6M` | func | `(i32 i32) -> (i32)` |
| 39 | `VEMP.WfXO` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `VEMP.EMqz` | func | `(i32) -> (i32)` |
| 41 | `VEMP.LBbe` | func | `(i32 i32) -> ()` |
| 42 | `VEMP.Y6Uc` | func | `(i32 i32) -> (i32)` |
| 43 | `VEMP.Y2Js` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `VEMP.fj50` | func | `(i32) -> (i32)` |
| 45 | `VEMP.hZ5x` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `VEMP.eXWu` | func | `(i32) -> (i32)` |
| 47 | `VEMP.rYHQ` | func | `(i32 i32 i32 i32) -> ()` |
| 48 | `VEMP.F8tl` | func | `(i32 i32 i32) -> (i32)` |
| 49 | `VEMP.yF7q` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 50 | `VEMP.S6vf` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 51 | `VEMP.HDha` | func | `(i32 i32 i32) -> ()` |
| 52 | `VEMP.lssg` | func | `(i32 i32 i32) -> ()` |
| 53 | `VEMP.Ts2L` | func | `(i32 i32 i32) -> ()` |
| 54 | `VEMP.NxX2` | func | `(i32 i32) -> ()` |
| 55 | `VEMP.el9J` | func | `(i32 i32) -> ()` |
| 56 | `VEMP.CZGh` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 57 | `VEMP.y6It` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `VEMP.dQOy` | func | `(i32 f32 f32) -> ()` |
| 59 | `VEMP.ih8o` | func | `(i32 f32 f32) -> ()` |
| 60 | `VEMP.Ja4A` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 61 | `VEMP.PKTJ` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `VEMP.bpM6` | func | `(i32 i32 i32 i32) -> ()` |
| 63 | `VEMP.QfmM` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `VEMP.obAV` | func | `(i32 i32 i32) -> ()` |
| 65 | `VEMP.cxh3` | func | `(i32 i32 i32) -> ()` |
| 66 | `VEMP.v2uU` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 67 | `VEMP.ku4o` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `VEMP.o35y` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `VEMP.vRYs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 70 | `VEMP.USD7` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `VEMP.zbis` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 72 | `VEMP.JF79` | func | `(i32) -> (i32)` |
| 73 | `VEMP.SZIz` | func | `(i32) -> ()` |
| 74 | `VEMP.EcSx` | func | `(i32) -> (i32)` |
| 75 | `VEMP.A5Fy` | func | `(i32 i32) -> (i32)` |
| 76 | `VEMP.WyfY` | func | `(i32 i32 i32) -> (i32)` |
| 77 | `VEMP.yHGi` | func | `(i32 i32 i32) -> ()` |
| 78 | `VEMP.DNr6` | func | `(i32 i32 i32 i32) -> (i32)` |
| 79 | `VEMP.KCqD` | func | `() -> (f64)` |
| 80 | `VEMP.zID2` | func | `() -> (f64)` |
| 81 | `VEMP.hbHX` | func | `(i32 i32) -> ()` |
| 82 | `VEMP.INd7` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 83 | `VEMP.QT0D` | func | `(i32 i32 i32) -> ()` |
| 84 | `VEMP.WTaj` | func | `(i32 i32 i32) -> ()` |
| 85 | `VEMP.BCWk` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `VEMP.A3oj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `VEMP.reJP` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `VEMP.pYBM` | func | `(i32 i32) -> ()` |
| 89 | `VEMP.grUT` | func | `(i32 i32) -> ()` |
| 90 | `VEMP.p5YT` | func | `(i32) -> (i32)` |
| 91 | `VEMP.XW6a` | func | `(i32 i32) -> ()` |
| 92 | `VEMP.YV7y` | func | `(i32 i32) -> ()` |
| 93 | `VEMP.A0ok` | func | `(i32 i32 i32) -> ()` |
| 94 | `VEMP.o7Vz` | func | `(i32 i32 i32) -> ()` |
| 95 | `VEMP.vQpG` | func | `(i32) -> (i32)` |
| 96 | `VEMP.YrVW` | func | `(i32) -> (i32)` |
| 97 | `VEMP.F8xM` | func | `(i32 i32) -> (i32)` |
| 98 | `VEMP.P39H` | func | `(i32 i32) -> (i32)` |
| 99 | `VEMP.V6cC` | func | `(i32 i32) -> ()` |
| 100 | `VEMP.mKBY` | func | `(i32 i32) -> ()` |
| 101 | `VEMP.aDXC` | func | `(i32 i32 i32) -> ()` |
| 102 | `VEMP.NBA4` | func | `(i32 i32 i32) -> ()` |
| 103 | `VEMP.Nxwk` | func | `(i32 i32 i32 i32) -> ()` |
| 104 | `VEMP.LUzR` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `VEMP.Vfpf` | func | `(i32 i32 f32) -> ()` |
| 106 | `VEMP.Pf8W` | func | `(i32 i32 f32) -> ()` |
| 107 | `VEMP.oaOc` | func | `(i32 i32 i32) -> ()` |
| 108 | `VEMP.XDvo` | func | `(i32 i32 i32) -> ()` |
| 109 | `VEMP.sCZR` | func | `(i32 i32 i32) -> ()` |
| 110 | `VEMP.e6mr` | func | `(i32 i32 f32 f32) -> ()` |
| 111 | `VEMP.vpTN` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `VEMP.tGvz` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 113 | `VEMP.ORwG` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `VEMP.nmhF` | func | `(i32 i32) -> ()` |
| 115 | `VEMP.QyIH` | func | `(i32 i32) -> ()` |
| 116 | `VEMP.AcW0` | func | `(i32 i32) -> ()` |
| 117 | `VEMP.r8Zb` | func | `(i32 i32) -> ()` |
| 118 | `VEMP.nA33` | func | `(i32) -> (i32)` |
| 119 | `VEMP.uVb9` | func | `(i32) -> (i32)` |
| 120 | `VEMP.Yamw` | func | `(i32) -> (i32)` |
| 121 | `VEMP.CNqT` | func | `(i32) -> (i32)` |
| 122 | `VEMP.DmsZ` | func | `(i32 i32) -> ()` |
| 123 | `VEMP.E8UR` | func | `(i32 i32) -> ()` |
| 124 | `VEMP.ZfLe` | func | `(i32 i32) -> ()` |
| 125 | `VEMP.wQQP` | func | `(i32 i32) -> ()` |
| 126 | `VEMP.itjv` | func | `(i32 i32) -> ()` |
| 127 | `VEMP.SNE8` | func | `(i32 i32) -> ()` |
| 128 | `VEMP.Rjhr` | func | `(i32 i32) -> (i32)` |
| 129 | `VEMP.Mudo` | func | `(i32 i32) -> (i32)` |
| 130 | `VEMP.Q02i` | func | `(i32 i32 i32 i32) -> ()` |
| 131 | `VEMP.F1sF` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `VEMP.V4mU` | func | `(i32 i32) -> ()` |
| 133 | `VEMP.JabR` | func | `(i32 i32) -> ()` |
| 134 | `VEMP.qa2S` | func | `(i32) -> (i32)` |
| 135 | `VEMP.wlRy` | func | `(i32) -> (i32)` |
| 136 | `VEMP.aMQR` | func | `(i32) -> (i32)` |
| 137 | `VEMP.Ui93` | func | `(i32 i32) -> ()` |
| 138 | `VEMP.ivNU` | func | `(i32 i32) -> ()` |
| 139 | `VEMP.iXBQ` | func | `(i32 i32 i32) -> ()` |
| 140 | `VEMP.tOa0` | func | `(i32 i32 i32) -> ()` |
| 141 | `VEMP.sZl9` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 142 | `VEMP.zvZc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `VEMP.t8Va` | func | `(i32 i32 i32) -> ()` |
| 144 | `VEMP.PszS` | func | `(i32 i32 i32) -> ()` |
| 145 | `VEMP.JLIK` | func | `(i32 i32 i32 i32) -> (i32)` |
| 146 | `VEMP.xuF9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `VEMP.uUfy` | func | `(i32 i32 i32) -> ()` |
| 148 | `VEMP.pIh2` | func | `(i32 i32 i32) -> ()` |
| 149 | `VEMP.Itkp` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 150 | `VEMP.qbvZ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `VEMP.CR7n` | func | `(i32 i32 i32) -> (i32)` |
| 152 | `VEMP.fmuR` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `VEMP.E3AF` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `VEMP.emew` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 155 | `VEMP.vXlp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `VEMP.jp1z` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 157 | `VEMP.CBVw` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `VEMP.LVrb` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `VEMP.Iw9M` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `VEMP.Qpvl` | func | `(i32) -> (i32)` |
| 161 | `VEMP.Onpr` | func | `(i32) -> (i32)` |
| 162 | `VEMP.ImWQ` | func | `(i32) -> (i32)` |
| 163 | `VEMP.qk69` | func | `(i32) -> (i32)` |
| 164 | `VEMP.CUeR` | func | `() -> (i32)` |
| 165 | `VEMP.EKke` | func | `() -> (i32)` |
| 166 | `VEMP.Bdtd` | func | `() -> (i32)` |
| 167 | `VEMP.bffk` | func | `() -> (i32)` |
| 168 | `VEMP.GRdY` | func | `(i32 i32) -> (i32)` |
| 169 | `VEMP.vsN8` | func | `(i32) -> ()` |
| 170 | `VEMP.WlWb` | func | `(i32) -> (i32)` |
| 171 | `VEMP.pnJY` | func | `(i32) -> (i32)` |
| 172 | `VEMP.PMnp` | func | `(i32 i32) -> ()` |
| 173 | `VEMP.LZB0` | func | `(i32) -> (i32)` |
| 174 | `VEMP.Urk2` | func | `(i32 i32) -> ()` |
| 175 | `VEMP.S4th` | func | `(i32) -> (i32)` |
| 176 | `VEMP.dRau` | func | `(i32) -> (i32)` |
| 177 | `VEMP.LJnx` | func | `(i32) -> ()` |
| 178 | `VEMP.mzD3` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `VEMP.UFlC` | func | `(i32) -> (i32)` |
| 180 | `VEMP.QQSN` | func | `(i32) -> (i32)` |
| 181 | `VEMP.OB0d` | func | `(i32 i32) -> (i32)` |
| 182 | `VEMP.lclN` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `VEMP.yUzE` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `VEMP.DPkl` | func | `(i32) -> (i32)` |
| 185 | `VEMP.RvuX` | func | `(i32) -> (i32)` |
| 186 | `VEMP.D9E5` | func | `(i32) -> (i32)` |
| 187 | `VEMP.whXO` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `VEMP.FMvm` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `VEMP.tbqb` | func | `(i32 i32) -> ()` |
| 190 | `VEMP.qt2r` | func | `(i32 i32 i32) -> ()` |
| 191 | `VEMP.TIpV` | func | `(i32 i32) -> ()` |
| 192 | `VEMP.J6Ud` | func | `(i32 i32 i32) -> ()` |
| 193 | `VEMP.u0pI` | func | `(i32 i32) -> ()` |
| 194 | `VEMP.YOKy` | func | `(i32 i32) -> ()` |
| 195 | `VEMP.Nsj9` | func | `(i32) -> (i32)` |
| 196 | `VEMP.oYEr` | func | `(i32 i32) -> (i32)` |
| 197 | `VEMP.RJzU` | func | `(i32) -> ()` |
| 198 | `VEMP.okFA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `VEMP.w4m1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `VEMP.Gnfo` | func | `(i32 i32) -> ()` |
| 201 | `VEMP.ZkLm` | func | `(i32 i32) -> ()` |
| 202 | `VEMP.DWla` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `VEMP.UHa1` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `VEMP.SfOU` | func | `(i32 f32) -> ()` |
| 205 | `VEMP.gn68` | func | `(i32 f32) -> ()` |
| 206 | `VEMP.xEDV` | func | `(i32 i32) -> ()` |
| 207 | `VEMP.qqCH` | func | `(i32 i32) -> ()` |
| 208 | `VEMP.nwYN` | func | `(i32) -> (i32)` |
| 209 | `VEMP.YdIT` | func | `(i32) -> (i32)` |
| 210 | `VEMP.Mtjk` | func | `(i32) -> (i32)` |
| 211 | `VEMP.s3JY` | func | `(i32) -> (i32)` |
| 212 | `VEMP.pACd` | func | `(i32 i32 i32) -> ()` |
| 213 | `VEMP.xx1w` | func | `(i32 i32 i32) -> ()` |
| 214 | `VEMP.hyDq` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `VEMP.T4p2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `VEMP.ugep` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `VEMP.Xt2F` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `VEMP.fVgl` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `VEMP.xAwg` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `VEMP.NZzg` | func | `(i32 i32) -> ()` |
| 221 | `VEMP.WVFx` | func | `(i32 i32) -> ()` |
| 222 | `VEMP.EfwA` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `VEMP.Piby` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `VEMP.gQh4` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `VEMP.ts0n` | func | `(i32 i32) -> ()` |
| 226 | `VEMP.qMVW` | func | `(i32 i32) -> ()` |
| 227 | `VEMP.zMX9` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `VEMP.B0YP` | func | `(i32) -> (i32)` |
| 229 | `VEMP.Txv9` | func | `(i32) -> (i32)` |
| 230 | `VEMP.b10r` | func | `(i32 i32) -> ()` |
| 231 | `VEMP.xQCb` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `VEMP.xi3y` | func | `(i32 i32) -> ()` |
| 233 | `VEMP.XpPT` | func | `(i32 i32) -> ()` |
| 234 | `VEMP.UGJ0` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `VEMP.Iot2` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `VEMP.GGyp` | func | `(i32 i32 i32) -> ()` |
| 237 | `VEMP.gcAq` | func | `(i32 i32 i32) -> ()` |
| 238 | `VEMP.KxXS` | func | `(i32 i32) -> ()` |
| 239 | `VEMP.jxyu` | func | `(i32 i32) -> ()` |
| 240 | `VEMP.lmF8` | func | `(i32 i32) -> ()` |
| 241 | `VEMP.F2bq` | func | `(i32 i32) -> ()` |
| 242 | `VEMP.SVAD` | func | `(i32 i32) -> ()` |
| 243 | `VEMP.x5RC` | func | `(i32 i32) -> ()` |
| 244 | `VEMP.Nnuz` | func | `(i32 f32 f32) -> ()` |
| 245 | `VEMP.MZC0` | func | `(i32 f32 f32) -> ()` |
| 246 | `VEMP.B5ce` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `VEMP.F2r3` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `VEMP.lLQj` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `VEMP.VBah` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `VEMP.gILl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `VEMP.m53o` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `VEMP.iMV9` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `VEMP.A1Db` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `VEMP.SCNy` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `VEMP.cSmT` | func | `(i32) -> ()` |
| 256 | `VEMP.MWhV` | func | `(i32 i32) -> ()` |
| 257 | `VEMP.TPJ6` | func | `(i32 i32) -> ()` |
| 258 | `VEMP.Qlz9` | func | `(i32 i32) -> ()` |
| 259 | `VEMP.g2VO` | func | `(i32 i32) -> ()` |
| 260 | `VEMP.LCLz` | func | `(i32 i32) -> ()` |
| 261 | `VEMP.dwLX` | func | `(i32 i32) -> ()` |
| 262 | `VEMP.XatA` | func | `(i32 i32) -> ()` |
| 263 | `VEMP.VUto` | func | `(i32 i32) -> ()` |
| 264 | `VEMP.jCc0` | func | `(i32) -> (i32)` |
| 265 | `VEMP.E4gK` | func | `(i32) -> (i32)` |
| 266 | `VEMP.flgh` | func | `(i32) -> (i32)` |
| 267 | `VEMP.LOm1` | func | `(i32) -> (i32)` |
| 268 | `VEMP.cjxe` | func | `(i32) -> ()` |
| 269 | `VEMP.ZqUM` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `VEMP.mv1a` | func | `(i32) -> ()` |
| 271 | `VEMP.yGVM` | func | `(i32) -> (i32)` |
| 272 | `VEMP.xOb9` | func | `(i32) -> (i32)` |
| 273 | `VEMP.sGz6` | func | `(i32 i32) -> ()` |
| 274 | `VEMP.UySH` | func | `(i32) -> ()` |
| 275 | `VEMP.LslI` | func | `(i32 i32) -> ()` |
| 276 | `VEMP.YfUO` | func | `(i32) -> (i32)` |
| 277 | `VEMP.N7ty` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `VEMP.B93M` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `VEMP.TDqa` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `VEMP.ojre` | func | `(i32 i32) -> (i32)` |
| 281 | `VEMP.eK4g` | func | `(i32 i32) -> (i32)` |
| 282 | `VEMP.Ah3r` | func | `(i32 i32) -> (i32)` |
| 283 | `VEMP.sJOc` | func | `(f64) -> (i32)` |
| 284 | `VEMP.zRkU` | func | `(i32 i32) -> (i32)` |
| 285 | `VEMP.Pfn4` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `UtGB` | func | 1984 | `(i32) -> (i32)` |
| `G48x` | func | 1555 | `(i32 f64) -> (f64)` |
| `LvQE` | func | 2588 | `(i32) -> (i32)` |
| `oKpV` | func | 3217 | `(i32) -> ()` |
| `lOVl` | func | 2668 | `() -> (i32)` |
| `gTxl` | func | 1312 | `(i32) -> (i32)` |
| `udyh` | func | 1277 | `(i32 i32) -> (i32)` |
| `PCwQ` | func | 3090 | `(i32 i32 i32) -> (i32 i32)` |
| `mPId` | func | 2040 | `(i32 i32) -> ()` |
| `Fpn3` | func | 2630 | `(i32) -> ()` |
| `gXrq` | func | 431 | `(i32 f64 i32) -> (i32)` |
| `Drbw` | func | 3118 | `() -> (i32 i32)` |
| `gJId` | func | 2488 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `Iihl` | func | 2631 | `() -> (i32)` |
| `HOXe` | func | 2067 | `(i32 f64) -> (i32)` |
| `mpC3` | func | 2409 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `T2cr` | func | 2861 | `(i32) -> (i32)` |
| `GG30` | func | 638 | `(i32 i32) -> (i32)` |
| `ivfZ` | func | 2103 | `(i32 i32) -> ()` |
| `gdXk` | func | 3065 | `(i32 i32 i32 i32) -> (i32)` |
| `X85y` | func | 1479 | `(i32) -> (i32)` |
| `cxuF` | func | 3211 | `() -> ()` |
| `n3eE` | func | 3261 | `(i32) -> ()` |
| `ujmB` | func | 1319 | `(i32) -> (i32)` |
| `Gtm1` | func | 2548 | `(i32) -> (i32)` |
| `qDuJ` | func | 2549 | `(i32) -> (i32)` |
| `OwuO` | func | 2084 | `(i32 f64 f64 f64) -> (i32)` |
| `bTNe` | func | 2207 | `(i32 f64) -> (i32)` |
| `PNUs` | func | 2617 | `(i32 i32) -> ()` |
| `r0DB` | func | 1332 | `(i32 i32) -> (i32)` |
| `nbr8` | func | 3120 | `() -> (i32 i32)` |
| `rZHP` | func | 2565 | `(i32) -> (i32)` |
| `X66U` | func | 1566 | `(i32 i32 i32) -> (i32)` |
| `QMQ8` | func | 1498 | `(i32 i32 i32 i32) -> ()` |
| `fwL0` | func | 1925 | `(i32 i32) -> (i32)` |
| `Hl4C` | func | 1778 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SCTE` | func | 2550 | `(i32) -> (i32)` |
| `EJEt` | func | 3176 | `() -> (i32)` |
| `Bdoi` | func | 2002 | `(i32 i32 i32 i32) -> ()` |
| `jixq` | func | 3100 | `(i32 i32) -> (i32 i32)` |
| `rI0q` | func | 2552 | `(i32) -> (i32)` |
| `RRAk` | func | 3039 | `() -> ()` |
| `VI6i` | func | 3149 | `(i32 i32) -> ()` |
| `qL7y` | func | 716 | `(i32) -> (i32)` |
| `MDBc` | func | 2446 | `(i32 i32) -> (i32)` |
| `x4tW` | func | 2181 | `(i32) -> (i32)` |
| `kwIP` | func | 2577 | `(i32) -> (i32)` |
| `Nea2` | func | 574 | `(i32 i32 i32) -> (i32)` |
| `LkiT` | func | 3094 | `(i32 i32) -> (i32 i32)` |
| `v3YK` | func | 1938 | `(i32) -> ()` |
| `If3s` | func | 752 | `(i32 i32 i32 i32) -> (i32)` |
| `C7vy` | func | 3256 | `() -> (f64)` |
| `e4eD` | func | 1196 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `k5oK` | func | 870 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `BGgF` | func | 2250 | `(i32 i32) -> (i32)` |
| `oXSi` | func | 1252 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `AAvo` | func | 2551 | `(i32) -> (i32)` |
| `EsoM` | func | 2485 | `(i32) -> (i32)` |
| `E8O0` | func | 2579 | `(i32 i32) -> (i32)` |
| `bv3V` | func | 3059 | `(i32 i32) -> (i32)` |
| `CaqF` | func | 2667 | `(i32 i32) -> ()` |
| `QZCt` | func | 1859 | `() -> (i32)` |
| `wXaS` | func | 1418 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `T144` | func | 2391 | `(i32 i32 i32 i32) -> ()` |
| `HWaV` | func | 2504 | `(i32) -> (i32)` |
| `QlTI` | func | 1669 | `(i32 i32 i32 i32) -> (i32)` |
| `vYfb` | func | 935 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `YTfc` | func | 907 | `(i32 i32) -> (i32)` |
| `HJ1E` | func | 3119 | `() -> (i32 i32)` |
| `W4GQ` | func | 2874 | `(i32) -> (i32)` |
| `hw91` | func | 2414 | `(i32 i32) -> (i32)` |
| `UmFS` | func | 1616 | `(i32 i32) -> (i32)` |
| `NtJP` | func | 3210 | `(i32) -> ()` |
| `pUEd` | func | 1931 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `Wrd5` | func | 681 | `(i32 i32) -> (i32)` |
| `Rfzd` | func | 2854 | `(i32) -> (i32)` |
| `ksUo` | func | 1739 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `poHL` | func | 906 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `kf02` | func | 3107 | `(i32) -> (i32 i32)` |
| `sllp` | func | 2568 | `(i32) -> (i32)` |
| `KzDs` | func | 1357 | `(i32 i32) -> (i32)` |
| `DLiT` | func | 2546 | `(i32) -> (f64)` |
| `H0jq` | func | 1476 | `() -> (i32)` |
| `OTEI` | func | 1132 | `(i32 i32) -> (i32)` |
| `KJgM` | func | 605 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Z6se` | func | 2532 | `(i32 i32) -> ()` |
| `gGco` | func | 3260 | `(i32) -> (i32)` |
| `PTBe` | func | 3203 | `(i32 i32 i32) -> ()` |
| `CjjP` | func | 2562 | `(i32 i32) -> ()` |
| `MQoH` | func | 1133 | `(i32 i32) -> ()` |
| `Rrfv` | func | 1881 | `(i32 i32 i32 i32) -> (i32)` |
| `qfrL` | func | 2332 | `(i32 i32) -> ()` |
| `sL9c` | func | 3106 | `(i32) -> (i32 i32)` |
| `G9pf` | func | 3098 | `(i32 i32) -> (i32 i32)` |
| `BtWT` | func | 693 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `iroL` | func | 1586 | `(i32 i32 i32 i32) -> (i32)` |
| `j8vX` | func | 2555 | `(i32) -> (i32)` |
| `ian9` | func | 1419 | `(i32 f64 f64) -> (i32)` |
| `Qtsf` | func | 2586 | `(i32) -> (i32)` |
| `G96x` | func | 3104 | `(i32) -> (i32 i32)` |
| `s8Fp` | func | 3108 | `(i32) -> (i32 i32)` |
| `dax1` | func | 1355 | `(i32) -> ()` |
| `rvYR` | func | 1527 | `(i32 i32) -> (i32)` |
| `jpQH` | func | 1906 | `(i32 i32 f64 f64 f64) -> ()` |
| `H5Qm` | func | 3095 | `(i32 i32) -> (i32 i32)` |
| `xWuB` | func | 3097 | `(i32 i32) -> (i32 i32)` |
| `mUGA` | func | 1373 | `(i32 i32 i32) -> (i32)` |
| `Ixk7` | func | 2884 | `(i32) -> (i32)` |
| `uMiH` | func | 776 | `(i32 i32 i32) -> (i32)` |
| `GyXH` | func | 2275 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `eUhp` | func | 2415 | `(i32 i32) -> (i32)` |
| `cjQx` | func | 2363 | `(i32 i32) -> ()` |
| `QgyP` | global | 1 | `` |
| `fz1V` | func | 3071 | `(i32 i32) -> ()` |
| `m44c` | func | 2553 | `(i32) -> (i32)` |
| `vCR0` | func | 2218 | `(i32 i32) -> (i32)` |
| `gBUY` | func | 713 | `(f64) -> (f64)` |
| `WIna` | func | 1471 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `WWjZ` | func | 3148 | `(i32 i32 i32) -> ()` |
| `Krvz` | func | 1914 | `(i32 i32) -> ()` |
| `mZau` | func | 1246 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `xUEV` | func | 3284 | `() -> (i32)` |
| `J0k6` | func | 1796 | `(i32 i32) -> (i32)` |
| `kfF9` | func | 2533 | `(i32) -> (i32)` |
| `YByU` | func | 1517 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `rDPF` | func | 2917 | `(i32) -> (i32)` |
| `lvNk` | func | 1297 | `(i32 i32 i32) -> ()` |
| `WLVB` | func | 2547 | `(i32) -> (i32)` |
| `RDDO` | func | 1539 | `(i32 i32) -> (i32)` |
| `ALmT` | func | 2567 | `(i32 i32) -> ()` |
| `Eceg` | func | 2128 | `(i32 i32) -> (i32)` |
| `k0JX` | func | 2001 | `(i32) -> (i32)` |
| `xC7a` | func | 2566 | `(i32) -> (i32)` |
| `swSS` | func | 1699 | `(i32) -> ()` |
| `UlUx` | func | 1783 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gLeW` | func | 3105 | `(i32) -> (i32 i32)` |
| `Qlgp` | func | 1849 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `memory` | memory | 0 | `` |
| `aare` | func | 3099 | `(i32 i32) -> (i32 i32)` |
| `Iw9l` | global | 2 | `` |
| `hawa` | func | 2648 | `(i32) -> ()` |
| `pvqA` | func | 725 | `(i32 i32) -> (i32)` |
| `hCR0` | func | 1521 | `(i32 i32 i32 i32) -> (i32)` |
| `RHXo` | func | 2895 | `(i32) -> ()` |
| `EXze` | func | 1445 | `(i32 i32) -> (i32)` |
| `HEWL` | func | 3096 | `(i32 i32) -> (i32 i32)` |
| `AGaw` | func | 2416 | `(i32 i32) -> (i32)` |
| `J1MG` | func | 2563 | `(i32) -> ()` |
| `hP7L` | func | 1551 | `(i32 i32) -> (i32)` |
| `Ap7F` | func | 2417 | `(i32 i32) -> (i32)` |
| `PJNA` | func | 3107 | `(i32) -> (i32 i32)` |
| `bQ7P` | func | 1247 | `(i32 i32 i32 i32) -> (i32)` |
| `aWaP` | func | 2747 | `(i32 i32) -> ()` |
| `uMXs` | func | 926 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `zFOs` | func | 1632 | `(i32 f64 f64 f64) -> (i32)` |
| `jlrL` | func | 3283 | `() -> (i32)` |
| `wgxQ` | func | 3089 | `(i32 i32 i32) -> (i32 i32)` |
| `b2lI` | func | 2735 | `(i32 i32) -> ()` |
| `h5d5` | func | 1552 | `(i32 i32) -> (i32)` |
| `yfHt` | func | 3140 | `(i32 i32 i32 i32) -> ()` |
| `Qkwk` | func | 2458 | `(i32 i32 i32 i32) -> (i32)` |
| `iuCL` | func | 1425 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `I7Ew` | func | 2333 | `(i32 f64) -> (i32)` |
| `OrNB` | func | 1864 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `FBNv` | func | 1296 | `(i32 i32 i32) -> (i32)` |
| `IwMO` | func | 1628 | `(i32 i32) -> ()` |
| `zayM` | func | 2587 | `(i32) -> (i32)` |
| `SIlt` | func | 2578 | `(i32 i32) -> (i32)` |
| `F8Ed` | func | 2554 | `(i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 751 · max 751
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2045272, `i32` = i32.const 2045908

## Functions

- 3,008 bodies · 4,212,789 code bytes · avg 1.4 KB
- instruction scan: 3,008 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 102 |
| <= 128 bytes | 260 |
| <= 256 bytes | 384 |
| <= 512 bytes | 717 |
| <= 1024 bytes | 600 |
| <= 2048 bytes | 428 |
| <= 4096 bytes | 189 |
| <= 8192 bytes | 98 |
| <= 16384 bytes | 37 |
| > 16384 bytes | 33 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 206 | 195,633 | 88,862 | local.get×26190, i32.const×9893, i32.load×5647, local.set×4876, local.tee×4580 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 147 | 110,592 | 53,600 | local.get×14997, i32.const×6406, i32.add×3145, local.set×3043, i32.load×2963 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 57,079 | 25,967 | local.get×7604, i32.const×3375, local.set×1420, i32.add×1326, i32.load×1296 |
| 3 | `(i32 i32) -> ()` | 105 | 36,497 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,740 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 i32) -> ()` | 92 | 25,700 | 12,427 | local.get×3674, i32.const×1362, local.set×772, i32.load×712, local.tee×693 |
| 6 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,406 | 16,069 | local.get×4544, i32.const×2194, local.set×1135, i32.add×1060, local.tee×797 |
| 7 | `(i32 i32 i32) -> (i32)` | 72 | 24,499 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 9 | `(i32) -> ()` | 15 | 19,041 | 9,074 | local.get×2257, i32.load×1171, local.tee×951, i32.const×889, end×645 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 11 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 13 | `(i32 i32 i32) -> ()` | 66 | 18,783 | 8,539 | local.get×2421, i32.const×1119, i32.load×508, i32.add×391, local.tee×390 |
| 14 | `(i32 i32 i32) -> (i32)` | 77 | 18,928 | 8,937 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×524 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,837 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 20 | `(i32 i32) -> ()` | 83 | 31,395 | 14,207 | local.get×4958, i32.const×1533, local.tee×739, i32.add×727, i32.store×715 |
| 24 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,863 | 10,654 | local.get×3354, i32.const×1249, local.tee×739, i32.add×431, local.set×341 |
| 31 | `(i32 i32 i32 i32) -> (i32)` | 58 | 18,714 | 8,619 | local.get×2429, i32.const×1098, i32.add×490, i32.load×484, local.set×442 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,599 | 13,059 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×672 |
| 208 | `(i32 i32) -> ()` | 10 | 32,947 | 15,900 | local.get×5626, i32.load×1542, i32.const×1203, end×1003, i32.add×902 |
| 231 | `(i32) -> ()` | 19 | 22,612 | 10,598 | local.get×2654, i32.load×1439, i32.const×1159, local.tee×973, end×832 |
| 748 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1639 | `(i32 i32) -> (i32)` | 180 | 54,721 | 19,871 | local.get×6589, i32.const×2602, i64.store×1921, i64.const×1076, i64.load×1060 |
| 2067 | `(i32 i32) -> ()` | 111 | 40,002 | 17,682 | local.get×5188, i32.const×1662, local.set×908, local.tee×748, end×678 |
| 2689 | `(i32 i32) -> ()` | 402 | 143,499 | 64,551 | local.get×18517, i32.const×8067, local.set×3849, i32.load×3148, end×2806 |
| 2959 | `(i32 i32 i32 i32) -> ()` | 135 | 27,279 | 12,394 | local.get×3646, i32.const×1371, local.tee×632, br_if×589, local.set×578 |
| 2978 | `(i32 i32) -> ()` | 146 | 34,395 | 15,285 | local.get×4287, i32.const×1996, local.set×814, local.tee×744, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2ha
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
schema23canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshowP
one-time initialization may not be performed recursivelyAspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBar
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
a draw with a base vertex: WebGL2 has none, so it is skippedan indexed draw without an index buffer is skippeda draw's pipeline has no GL program: it is skippeda draw's program failed to link: it is s
EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEJJJJJJJJEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEJJJJEEEEEEEEEEEEEEJJJJJJ
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123,-./0123
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 563,006 |
| `i32.const` | 236,311 |
| `local.tee` | 102,636 |
| `local.set` | 99,442 |
| `i32.load` | 97,853 |
| `i32.add` | 90,712 |
| `end` | 83,210 |
| `br_if` | 67,865 |
| `i32.store` | 48,555 |
| `block` | 39,129 |
| `i64.store` | 33,663 |
| `i64.const` | 33,522 |
| `if` | 31,891 |
| `call` | 30,833 |
| `i32.sub` | 25,322 |
| `i64.load` | 24,940 |
| `br` | 24,642 |
| `i32.eqz` | 20,607 |
| `i32.and` | 17,507 |
| `i32.shl` | 17,081 |
| `select` | 16,981 |
| `i32.ne` | 16,712 |
| `i32.load8_u` | 16,431 |
| `i32.eq` | 14,903 |
| `i32.store8` | 13,308 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,008/3,008 (degraded: 0)
