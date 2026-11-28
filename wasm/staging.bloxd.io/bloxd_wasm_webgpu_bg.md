# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `2ftl9.b431fc5e` · analyzed 2026-11-29T02:01:39+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.5adb7e2aedb51bb4a2ed.wasm
> 5,238,928 bytes (5.0 MB) · sha256 `995d22dd3af3a850…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `22a4833504a3b62b.12491` → `2a88867bb06292d6.12491` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/170 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,025 / 394 |
| Exports / imports | 170 / 395 |
| Code bytes (function bodies) | 4,142,840 (4.0 MB) |
| Total local variables | 31,921 |
| Instructions (scanable bodies) | 1,938,528 |
| Data segments / bytes | 3,552 / 1,049,293 |
| Element segments / entries | 1 / 844 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `2a88867bb06292d6.12491` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,542 | 180 |
| 2 | import | 4,746 | 395 |
| 3 | function | 3,079 | 3025 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,361 | 170 |
| 9 | element | 1,695 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,148,372 | 3025 |
| 11 | data | 1,078,029 | 3552 |
| 0 | custom:name | 30 | — |

## Types

180 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

395 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `qFMe.dCLl` | memory | `[128..14648]` |
| 0 | `qFMe.DmKa` | func | `(i32) -> (i32)` |
| 1 | `qFMe.zWbG` | func | `(i32) -> (f64)` |
| 2 | `qFMe.XIgP` | func | `() -> (i32)` |
| 3 | `qFMe.LRAh` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `qFMe.Gr0T` | func | `(i32) -> ()` |
| 5 | `qFMe.mzbe` | func | `(i32 i32) -> (i32)` |
| 6 | `qFMe.QHDQ` | func | `(i32) -> (i32)` |
| 7 | `qFMe.FPAU` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `qFMe.e0Xl` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `qFMe.t964` | func | `(i32) -> (i32)` |
| 10 | `qFMe.dGys` | func | `(i32 i32) -> ()` |
| 11 | `qFMe.CzCm` | func | `(i32 i32) -> ()` |
| 12 | `qFMe.pu6K` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `qFMe.IER8` | func | `(i32 i32) -> (i32)` |
| 14 | `qFMe.YYoC` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `qFMe.jPXv` | func | `(i32) -> (i32)` |
| 16 | `qFMe.Dyew` | func | `(i32 i32) -> (i32)` |
| 17 | `qFMe.yI1T` | func | `(i32 i32) -> (i32)` |
| 18 | `qFMe.FE3j` | func | `(i32 i32) -> ()` |
| 19 | `qFMe.zqBS` | func | `(i32) -> (i32)` |
| 20 | `qFMe.q0g1` | func | `(i32) -> (i32)` |
| 21 | `qFMe.teDR` | func | `(i32 i32 i32) -> ()` |
| 22 | `qFMe.QSOO` | func | `(i32 i32 i32) -> (i32)` |
| 23 | `qFMe.yWQt` | func | `(i32) -> (i32)` |
| 24 | `qFMe.wbGq` | func | `(i32) -> (i32)` |
| 25 | `qFMe.HPhi` | func | `(i32 i32) -> ()` |
| 26 | `qFMe.ZHH7` | func | `(i32 i32) -> (i32)` |
| 27 | `qFMe.njVk` | func | `(i32 i32 i32 i32) -> ()` |
| 28 | `qFMe.dnus` | func | `(i32) -> (i32)` |
| 29 | `qFMe.Bp1o` | func | `(i32) -> (i32)` |
| 30 | `qFMe.TCCk` | func | `(i32) -> (i32)` |
| 31 | `qFMe.TN0C` | func | `(i32) -> (i32)` |
| 32 | `qFMe.cOc4` | func | `(i32) -> (i32)` |
| 33 | `qFMe.JBGC` | func | `(i32 i32 i32) -> ()` |
| 34 | `qFMe.QRgE` | func | `(i32 i32) -> (i32)` |
| 35 | `qFMe.gvoE` | func | `(i32) -> (i32)` |
| 36 | `qFMe.Qapb` | func | `(i32) -> ()` |
| 37 | `qFMe.Rnbx` | func | `(i32) -> (i32)` |
| 38 | `qFMe.tusd` | func | `(i32) -> (i32)` |
| 39 | `qFMe.oVkn` | func | `(i32) -> ()` |
| 40 | `qFMe.pGCJ` | func | `(i32 i32) -> (i32)` |
| 41 | `qFMe.Rd1t` | func | `(i32) -> ()` |
| 42 | `qFMe.wgZO` | func | `(i32 i32) -> ()` |
| 43 | `qFMe.gzkQ` | func | `(i32 i32 i32) -> (i32)` |
| 44 | `qFMe.LhPy` | func | `(i32) -> ()` |
| 45 | `qFMe.SU64` | func | `(i32) -> ()` |
| 46 | `qFMe.f95C` | func | `() -> (i32)` |
| 47 | `qFMe.V79a` | func | `(i32 i32) -> (i32)` |
| 48 | `qFMe.dqCF` | func | `(i32 i32) -> (i32)` |
| 49 | `qFMe.CWBY` | func | `(i32) -> (i32)` |
| 50 | `qFMe.VEBR` | func | `(i32) -> (i32)` |
| 51 | `qFMe.IGrH` | func | `(i32) -> (i32)` |
| 52 | `qFMe.eX5r` | func | `(i32 i32) -> ()` |
| 53 | `qFMe.NBXn` | func | `(i32) -> (i32)` |
| 54 | `qFMe.hIqe` | func | `(i32) -> ()` |
| 55 | `qFMe.ZW76` | func | `(i32 i32) -> (i32)` |
| 56 | `qFMe.ruJi` | func | `(i32 i32 i32) -> (i32)` |
| 57 | `qFMe.TiY7` | func | `(i32) -> (i32)` |
| 58 | `qFMe.e3kQ` | func | `(i32 i32 i32) -> ()` |
| 59 | `qFMe.zj1Z` | func | `(i32 i32) -> ()` |
| 60 | `qFMe.f5ID` | func | `(i32) -> (i32)` |
| 61 | `qFMe.B5WQ` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 62 | `qFMe.pcF7` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 63 | `qFMe.M4Ed` | func | `(i32) -> ()` |
| 64 | `qFMe.vfr6` | func | `(i32 i32 i32) -> ()` |
| 65 | `qFMe.xFN0` | func | `(i32 i32) -> ()` |
| 66 | `qFMe.QhYD` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 67 | `qFMe.ioVz` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 68 | `qFMe.FReh` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 69 | `qFMe.U8HG` | func | `(i32 i32 f64) -> ()` |
| 70 | `qFMe.EzwG` | func | `(i32) -> (i32)` |
| 71 | `qFMe.qDEC` | func | `(i32 i32) -> ()` |
| 72 | `qFMe.QoYD` | func | `(i32 i32 i32) -> ()` |
| 73 | `qFMe.AARi` | func | `(i32 i32 i32 i32) -> ()` |
| 74 | `qFMe.aOjO` | func | `(i32) -> ()` |
| 75 | `qFMe.grbY` | func | `(i32 i32 i32) -> ()` |
| 76 | `qFMe.DYL1` | func | `(i32 i32) -> ()` |
| 77 | `qFMe.nkPk` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 78 | `qFMe.jytE` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 79 | `qFMe.Oxg5` | func | `(i32 i32 i32) -> ()` |
| 80 | `qFMe.crnS` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 81 | `qFMe.nMJz` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 82 | `qFMe.Gp53` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 83 | `qFMe.aiBv` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 84 | `qFMe.UmcC` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 85 | `qFMe.Sh4w` | func | `(i32 i32 i32) -> ()` |
| 86 | `qFMe.PCC6` | func | `(i32 i32) -> (i32)` |
| 87 | `qFMe.XGMq` | func | `(i32) -> (i32)` |
| 88 | `qFMe.CFJU` | func | `(i32) -> (i32)` |
| 89 | `qFMe.AJgL` | func | `(i32) -> (i32)` |
| 90 | `qFMe.dDYH` | func | `(i32 i32) -> (i32)` |
| 91 | `qFMe.naqm` | func | `(i32) -> ()` |
| 92 | `qFMe.i1eY` | func | `(i32) -> (i32)` |
| 93 | `qFMe.Np0H` | func | `(i32 i32) -> (i32)` |
| 94 | `qFMe.kxlM` | func | `(i32 i32 i32) -> (i32)` |
| 95 | `qFMe.noMp` | func | `(i32 i32 i32) -> ()` |
| 96 | `qFMe.rgJI` | func | `(i32 i32 i32 i32) -> (i32)` |
| 97 | `qFMe.q0AZ` | func | `() -> (f64)` |
| 98 | `qFMe.HYQ3` | func | `() -> (f64)` |
| 99 | `qFMe.D3eG` | func | `(i32 i32) -> ()` |
| 100 | `qFMe.QeSA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 101 | `qFMe.D49P` | func | `(i32) -> (i32)` |
| 102 | `qFMe.mRdY` | func | `(i32) -> (i32)` |
| 103 | `qFMe.gXbW` | func | `(i32) -> (i32)` |
| 104 | `qFMe.Jyko` | func | `() -> (i32)` |
| 105 | `qFMe.BCkP` | func | `() -> (i32)` |
| 106 | `qFMe.MzHN` | func | `() -> (i32)` |
| 107 | `qFMe.ePig` | func | `() -> (i32)` |
| 108 | `qFMe.jyEg` | func | `(i32 i32) -> (i32)` |
| 109 | `qFMe.hZay` | func | `(i32) -> ()` |
| 110 | `qFMe.b1u4` | func | `(i32 i32) -> (i32)` |
| 111 | `qFMe.NMX6` | func | `(i32) -> (i32)` |
| 112 | `qFMe.QFbA` | func | `() -> (f64)` |
| 113 | `qFMe.mp2g` | func | `(i32) -> (i32)` |
| 114 | `qFMe.S7B9` | func | `(i32 i32) -> ()` |
| 115 | `qFMe.tSI4` | func | `(i32 i32) -> ()` |
| 116 | `qFMe.lve5` | func | `(i32 i32) -> ()` |
| 117 | `qFMe.zCIc` | func | `(i32 f32) -> ()` |
| 118 | `qFMe.TWLT` | func | `(i32 f32) -> ()` |
| 119 | `qFMe.Pjau` | func | `(i32 i32) -> ()` |
| 120 | `qFMe.Cx2e` | func | `(i32 i32) -> ()` |
| 121 | `qFMe.Fmfn` | func | `(i32 i32) -> ()` |
| 122 | `qFMe.jAb2` | func | `(i32 i32) -> ()` |
| 123 | `qFMe.IEBm` | func | `(i32 i32 i32) -> ()` |
| 124 | `qFMe.pT2x` | func | `(i32 i32) -> (i32)` |
| 125 | `qFMe.eUU4` | func | `(i32 i32) -> ()` |
| 126 | `qFMe.dZHY` | func | `(i32 i32) -> ()` |
| 127 | `qFMe.DFYg` | func | `(i32 i32) -> ()` |
| 128 | `qFMe.z0AA` | func | `(i32 i32) -> ()` |
| 129 | `qFMe.VKJF` | func | `(i32 f64) -> ()` |
| 130 | `qFMe.kcId` | func | `(i32 f64) -> ()` |
| 131 | `qFMe.c44p` | func | `(i32 i32) -> ()` |
| 132 | `qFMe.b8om` | func | `(i32 i32 i32) -> ()` |
| 133 | `qFMe.zKGI` | func | `(i32 i32) -> ()` |
| 134 | `qFMe.pp1i` | func | `(i32 i32) -> (i32)` |
| 135 | `qFMe.CG4c` | func | `(i32 i32 i32) -> ()` |
| 136 | `qFMe.nntb` | func | `(i32 i32 i32) -> ()` |
| 137 | `qFMe.GJbz` | func | `(i32 i32) -> (i32)` |
| 138 | `qFMe.XSU9` | func | `(i32 i32) -> (i32)` |
| 139 | `qFMe.D1kp` | func | `(i32 i32 i32) -> ()` |
| 140 | `qFMe.bwFD` | func | `(i32 i32 i32) -> ()` |
| 141 | `qFMe.JUf0` | func | `(i32 i32) -> (i32)` |
| 142 | `qFMe.cz4b` | func | `(i32 i32) -> ()` |
| 143 | `qFMe.QK96` | func | `(i32 i32) -> ()` |
| 144 | `qFMe.mwwY` | func | `(i32 i32) -> ()` |
| 145 | `qFMe.VdV3` | func | `(i32 i32) -> ()` |
| 146 | `qFMe.FYPw` | func | `(i32 i32) -> ()` |
| 147 | `qFMe.C1P8` | func | `(i32 i32) -> ()` |
| 148 | `qFMe.pbng` | func | `(i32 i32) -> ()` |
| 149 | `qFMe.iZwh` | func | `(i32 f64) -> ()` |
| 150 | `qFMe.ylMy` | func | `(i32 i32) -> ()` |
| 151 | `qFMe.qQpY` | func | `(i32 i32) -> ()` |
| 152 | `qFMe.C7VO` | func | `(i32 i32) -> ()` |
| 153 | `qFMe.wfpG` | func | `(i32 i32) -> ()` |
| 154 | `qFMe.lCdW` | func | `(i32 i32) -> ()` |
| 155 | `qFMe.eNXk` | func | `(i32 i32) -> ()` |
| 156 | `qFMe.BUzc` | func | `(i32 i32) -> ()` |
| 157 | `qFMe.YOZ5` | func | `(i32 i32) -> ()` |
| 158 | `qFMe.JzUq` | func | `(i32 i32) -> ()` |
| 159 | `qFMe.GqjQ` | func | `(i32 i32 i32) -> ()` |
| 160 | `qFMe.sv7H` | func | `(i32 i32 i32) -> ()` |
| 161 | `qFMe.oWCp` | func | `(i32 i32) -> (i32)` |
| 162 | `qFMe.MrGl` | func | `(i32 i32) -> (i32)` |
| 163 | `qFMe.RVhr` | func | `(i32 i32) -> ()` |
| 164 | `qFMe.VCss` | func | `(i32 i32) -> ()` |
| 165 | `qFMe.j3O5` | func | `(i32 f64) -> ()` |
| 166 | `qFMe.XV1O` | func | `(i32 i32) -> ()` |
| 167 | `qFMe.tAMu` | func | `(i32 i32) -> ()` |
| 168 | `qFMe.z6oX` | func | `(i32 i32) -> ()` |
| 169 | `qFMe.sAiP` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 170 | `qFMe.okBU` | func | `(i32 f64) -> ()` |
| 171 | `qFMe.hwPn` | func | `(i32 f64) -> ()` |
| 172 | `qFMe.MCgj` | func | `(i32 f64) -> ()` |
| 173 | `qFMe.DWOg` | func | `(i32 f64) -> ()` |
| 174 | `qFMe.MW3X` | func | `(i32 i32) -> ()` |
| 175 | `qFMe.wKYT` | func | `(i32 i32) -> ()` |
| 176 | `qFMe.kEga` | func | `(i32 i32) -> ()` |
| 177 | `qFMe.O2cX` | func | `(i32 i32) -> ()` |
| 178 | `qFMe.jI9s` | func | `(i32 i32) -> ()` |
| 179 | `qFMe.ksNL` | func | `(i32 i32 i32) -> ()` |
| 180 | `qFMe.WNgR` | func | `(i32 i32) -> ()` |
| 181 | `qFMe.DPQI` | func | `(i32 f32) -> ()` |
| 182 | `qFMe.WtBp` | func | `(i32 i32) -> ()` |
| 183 | `qFMe.hk0a` | func | `(i32 i32) -> ()` |
| 184 | `qFMe.RGH8` | func | `(i32 i32) -> ()` |
| 185 | `qFMe.aniW` | func | `(i32 i32) -> ()` |
| 186 | `qFMe.Bc0b` | func | `(i32 i32) -> ()` |
| 187 | `qFMe.Jj22` | func | `(i32 i32) -> ()` |
| 188 | `qFMe.jVFh` | func | `(i32 i32) -> ()` |
| 189 | `qFMe.LT7H` | func | `(i32 i32) -> ()` |
| 190 | `qFMe.ss8v` | func | `(i32 i32) -> ()` |
| 191 | `qFMe.rvF2` | func | `(i32 i32) -> ()` |
| 192 | `qFMe.nY69` | func | `(i32 i32) -> ()` |
| 193 | `qFMe.aaNH` | func | `(i32 i32) -> ()` |
| 194 | `qFMe.PTda` | func | `(i32 i32) -> (i32)` |
| 195 | `qFMe.Ml4C` | func | `(i32 i32 i32 i32) -> ()` |
| 196 | `qFMe.rRny` | func | `(i32 i32) -> ()` |
| 197 | `qFMe.MkrE` | func | `(i32 i32 i32) -> ()` |
| 198 | `qFMe.ULOV` | func | `(i32 i32) -> (i32)` |
| 199 | `qFMe.w5DO` | func | `(i32) -> (i32)` |
| 200 | `qFMe.rIxt` | func | `(i32 i32) -> ()` |
| 201 | `qFMe.vNfh` | func | `(i32 i32) -> ()` |
| 202 | `qFMe.oolq` | func | `(i32 i32) -> ()` |
| 203 | `qFMe.rjEL` | func | `(i32 i32) -> ()` |
| 204 | `qFMe.Wfie` | func | `(i32 i32) -> ()` |
| 205 | `qFMe.DyUf` | func | `(i32 i32) -> ()` |
| 206 | `qFMe.NHC4` | func | `(i32 i32) -> ()` |
| 207 | `qFMe.X77m` | func | `(i32 i32) -> ()` |
| 208 | `qFMe.dpsT` | func | `(i32) -> (i32)` |
| 209 | `qFMe.cVjB` | func | `(i32 i32 i32) -> ()` |
| 210 | `qFMe.dbFS` | func | `(i32 i32) -> ()` |
| 211 | `qFMe.AGJO` | func | `(i32 i32 i32 i32) -> ()` |
| 212 | `qFMe.okG7` | func | `(i32 i32) -> ()` |
| 213 | `qFMe.usql` | func | `(i32) -> ()` |
| 214 | `qFMe.UUYF` | func | `(i32 i32) -> ()` |
| 215 | `qFMe.vISD` | func | `(i32) -> (i32)` |
| 216 | `qFMe.AzbV` | func | `(i32 i32 i32) -> ()` |
| 217 | `qFMe.ES1L` | func | `(i32 i32) -> ()` |
| 218 | `qFMe.UvL9` | func | `(i32 i32) -> ()` |
| 219 | `qFMe.VSHx` | func | `(i32 i32) -> ()` |
| 220 | `qFMe.WfSF` | func | `(i32 i32) -> ()` |
| 221 | `qFMe.bEsu` | func | `(i32 i32) -> (i32)` |
| 222 | `qFMe.RsCL` | func | `(i32 i32) -> ()` |
| 223 | `qFMe.FBfs` | func | `(i32 i32) -> ()` |
| 224 | `qFMe.VFvm` | func | `(i32 i32) -> ()` |
| 225 | `qFMe.msdf` | func | `(i32 i32) -> ()` |
| 226 | `qFMe.ir1Y` | func | `(i32 i32) -> ()` |
| 227 | `qFMe.Y0Wj` | func | `(i32 i32) -> ()` |
| 228 | `qFMe.Dgqk` | func | `(i32 i32) -> ()` |
| 229 | `qFMe.w8yR` | func | `(i32 i32 f64 f64) -> (i32)` |
| 230 | `qFMe.tEPK` | func | `(i32) -> (i32)` |
| 231 | `qFMe.TNK7` | func | `(i32) -> ()` |
| 232 | `qFMe.y1Be` | func | `(i32 f64) -> ()` |
| 233 | `qFMe.xQ6H` | func | `(i32 i32) -> ()` |
| 234 | `qFMe.fUUG` | func | `(i32 i32) -> ()` |
| 235 | `qFMe.FdOf` | func | `(i32 i32 i32) -> ()` |
| 236 | `qFMe.ylTy` | func | `(i32 i32) -> (i32)` |
| 237 | `qFMe.qfya` | func | `(i32 i32) -> ()` |
| 238 | `qFMe.iNa5` | func | `(i32 i32) -> ()` |
| 239 | `qFMe.KOMD` | func | `(i32 i32) -> ()` |
| 240 | `qFMe.Yu4x` | func | `(i32 i32 i32) -> ()` |
| 241 | `qFMe.cF8V` | func | `(i32 i32) -> ()` |
| 242 | `qFMe.K2PA` | func | `(i32 i32) -> ()` |
| 243 | `qFMe.eVe4` | func | `(i32 i32) -> ()` |
| 244 | `qFMe.nH2Z` | func | `(i32 i32 i32) -> ()` |
| 245 | `qFMe.noT8` | func | `(i32 i32) -> ()` |
| 246 | `qFMe.a2kv` | func | `(i32 i32) -> ()` |
| 247 | `qFMe.l6iP` | func | `(i32 i32 i32) -> ()` |
| 248 | `qFMe.Lb9k` | func | `(i32 i32) -> (i32)` |
| 249 | `qFMe.ALE3` | func | `(i32 i32) -> ()` |
| 250 | `qFMe.QGX0` | func | `(i32 i32 i32) -> ()` |
| 251 | `qFMe.XnK3` | func | `(i32 i32) -> ()` |
| 252 | `qFMe.FAaU` | func | `(i32 f64) -> ()` |
| 253 | `qFMe.XEnb` | func | `(i32 i32) -> ()` |
| 254 | `qFMe.ns1G` | func | `(i32 f64) -> ()` |
| 255 | `qFMe.Ff4L` | func | `(i32 i32 i32) -> ()` |
| 256 | `qFMe.EP6o` | func | `(i32 i32) -> ()` |
| 257 | `qFMe.HuhH` | func | `(i32 i32 i32) -> ()` |
| 258 | `qFMe.of25` | func | `(i32 i32) -> ()` |
| 259 | `qFMe.seOA` | func | `(i32 i32) -> ()` |
| 260 | `qFMe.Hw0c` | func | `(i32 i32) -> ()` |
| 261 | `qFMe.uD9u` | func | `(i32 i32 i32) -> ()` |
| 262 | `qFMe.LTJT` | func | `(i32 i32) -> ()` |
| 263 | `qFMe.qKcq` | func | `(i32 i32) -> ()` |
| 264 | `qFMe.Pody` | func | `(i32 i32) -> ()` |
| 265 | `qFMe.KTOP` | func | `(i32 i32) -> ()` |
| 266 | `qFMe.RSGm` | func | `(i32 f32) -> ()` |
| 267 | `qFMe.jkQq` | func | `(i32 f32) -> ()` |
| 268 | `qFMe.QFKw` | func | `(i32 i32) -> ()` |
| 269 | `qFMe.Fpxx` | func | `(i32 i32) -> ()` |
| 270 | `qFMe.GtFX` | func | `(i32 i32) -> ()` |
| 271 | `qFMe.H3f3` | func | `(i32 i32) -> ()` |
| 272 | `qFMe.ijGE` | func | `(i32 i32) -> ()` |
| 273 | `qFMe.ZDmC` | func | `(i32 i32) -> ()` |
| 274 | `qFMe.Q3Oy` | func | `(i32 i32) -> ()` |
| 275 | `qFMe.uP0w` | func | `(i32 i32) -> ()` |
| 276 | `qFMe.n1c5` | func | `(i32 i32) -> ()` |
| 277 | `qFMe.c8hp` | func | `(i32 i32) -> ()` |
| 278 | `qFMe.aueb` | func | `(i32 i32) -> ()` |
| 279 | `qFMe.Qet8` | func | `(i32 i32) -> ()` |
| 280 | `qFMe.GtUy` | func | `(i32 i32) -> ()` |
| 281 | `qFMe.GSUM` | func | `(i32 i32) -> ()` |
| 282 | `qFMe.gc8T` | func | `(i32 i32) -> ()` |
| 283 | `qFMe.VFNv` | func | `(i32 i32) -> ()` |
| 284 | `qFMe.zL2r` | func | `(i32 i32) -> ()` |
| 285 | `qFMe.vE6m` | func | `(i32 i32) -> ()` |
| 286 | `qFMe.XCNa` | func | `(i32 i32 i32) -> ()` |
| 287 | `qFMe.GYCW` | func | `(i32 i32 i32) -> ()` |
| 288 | `qFMe.spJR` | func | `(i32 i32) -> ()` |
| 289 | `qFMe.dhaz` | func | `(i32 i32) -> ()` |
| 290 | `qFMe.e3PF` | func | `(i32 i32) -> ()` |
| 291 | `qFMe.GySX` | func | `(i32 i32) -> ()` |
| 292 | `qFMe.o390` | func | `(i32 i32) -> ()` |
| 293 | `qFMe.eW0t` | func | `(i32 i32) -> ()` |
| 294 | `qFMe.IZLy` | func | `(i32 i32) -> ()` |
| 295 | `qFMe.uxYX` | func | `(i32 i32) -> ()` |
| 296 | `qFMe.Rc07` | func | `(i32 i32) -> ()` |
| 297 | `qFMe.I5Ji` | func | `(i32 i32) -> ()` |
| 298 | `qFMe.TlgJ` | func | `(i32 i32) -> ()` |
| 299 | `qFMe.os0u` | func | `(i32 i32) -> (i32)` |
| 300 | `qFMe.LIr7` | func | `(i32 i32) -> ()` |
| 301 | `qFMe.b0uV` | func | `(i32 i32 i32) -> ()` |
| 302 | `qFMe.oGYE` | func | `(i32 i32) -> ()` |
| 303 | `qFMe.p4eA` | func | `(i32 i32) -> ()` |
| 304 | `qFMe.zG7j` | func | `(i32 i32) -> ()` |
| 305 | `qFMe.ifO2` | func | `(i32 i32 i32) -> ()` |
| 306 | `qFMe.rMEW` | func | `(i32 i32) -> (i32)` |
| 307 | `qFMe.WHrM` | func | `(i32 i32 i32) -> ()` |
| 308 | `qFMe.Ts8T` | func | `(i32 i32 i32) -> ()` |
| 309 | `qFMe.z33t` | func | `(i32 i32) -> ()` |
| 310 | `qFMe.DMnF` | func | `(i32 i32) -> ()` |
| 311 | `qFMe.N7qn` | func | `(i32 i32) -> ()` |
| 312 | `qFMe.VdbG` | func | `(i32 i32) -> ()` |
| 313 | `qFMe.i9x2` | func | `(i32 i32) -> (i32)` |
| 314 | `qFMe.a0Q6` | func | `(i32) -> (i32)` |
| 315 | `qFMe.KyrC` | func | `(i32) -> (i32)` |
| 316 | `qFMe.hN9L` | func | `(i32) -> (i32)` |
| 317 | `qFMe.ds1b` | func | `(i32) -> (i32)` |
| 318 | `qFMe.LlET` | func | `(i32) -> (i32)` |
| 319 | `qFMe.YKMF` | func | `(i32) -> (i32)` |
| 320 | `qFMe.zWiZ` | func | `(i32) -> (i32)` |
| 321 | `qFMe.Y17U` | func | `(i32) -> (i32)` |
| 322 | `qFMe.EYlM` | func | `(i32) -> (i32)` |
| 323 | `qFMe.J33F` | func | `(i32) -> (i32)` |
| 324 | `qFMe.gHvN` | func | `(i32) -> (i32)` |
| 325 | `qFMe.koCz` | func | `(i32) -> (i32)` |
| 326 | `qFMe.N9vO` | func | `(i32) -> (i32)` |
| 327 | `qFMe.Uumj` | func | `(i32) -> (i32)` |
| 328 | `qFMe.QwZS` | func | `(i32) -> (f64)` |
| 329 | `qFMe.a43O` | func | `(i32) -> (f64)` |
| 330 | `qFMe.UTRz` | func | `(i32) -> (i32)` |
| 331 | `qFMe.XK1j` | func | `(i32) -> (f64)` |
| 332 | `qFMe.XoeQ` | func | `(i32) -> (i32)` |
| 333 | `qFMe.XORp` | func | `(i32) -> (i32)` |
| 334 | `qFMe.ie5Q` | func | `(i32) -> (i32)` |
| 335 | `qFMe.b9UR` | func | `(i32) -> (i32)` |
| 336 | `qFMe.dGKs` | func | `(i32) -> (i32)` |
| 337 | `qFMe.fJQX` | func | `(i32) -> (i32)` |
| 338 | `qFMe.GF3J` | func | `(i32) -> (i32)` |
| 339 | `qFMe.KqwZ` | func | `(i32) -> (i32)` |
| 340 | `qFMe.SQj5` | func | `(i32) -> (i32)` |
| 341 | `qFMe.oil9` | func | `(i32) -> (i32)` |
| 342 | `qFMe.n0QL` | func | `(i32) -> (i32)` |
| 343 | `qFMe.sH8Q` | func | `(i32) -> (i32)` |
| 344 | `qFMe.zAXo` | func | `(i32) -> (i32)` |
| 345 | `qFMe.uJ8h` | func | `(i32 i32 i32) -> (i32)` |
| 346 | `qFMe.LEBd` | func | `() -> (i32)` |
| 347 | `qFMe.wMDA` | func | `(i32 i32) -> ()` |
| 348 | `qFMe.iE03` | func | `(i32 i32 i32) -> ()` |
| 349 | `qFMe.uaMg` | func | `(i32 i32 i32) -> ()` |
| 350 | `qFMe.FVzI` | func | `(i32 i32) -> (i32)` |
| 351 | `qFMe.eOg6` | func | `(i32) -> (i32)` |
| 352 | `qFMe.cCVQ` | func | `(i32 i32 i32) -> (i32)` |
| 353 | `qFMe.lz8l` | func | `(i32) -> ()` |
| 354 | `qFMe.BYHK` | func | `(i32) -> (i32)` |
| 355 | `qFMe.AQ0d` | func | `(i32 i32) -> ()` |
| 356 | `qFMe.gIUB` | func | `(i32) -> (i32)` |
| 357 | `qFMe.m7zo` | func | `(i32) -> (i32)` |
| 358 | `qFMe.bDto` | func | `(i32) -> (i32)` |
| 359 | `qFMe.G7zV` | func | `(i32) -> (i32)` |
| 360 | `qFMe.QEyz` | func | `(i32) -> (i32)` |
| 361 | `qFMe.UDk6` | func | `(i32 i32) -> ()` |
| 362 | `qFMe.xUH5` | func | `(i32 i32) -> ()` |
| 363 | `qFMe.rCEv` | func | `(i32 i32) -> ()` |
| 364 | `qFMe.EdRM` | func | `(i32 i32) -> ()` |
| 365 | `qFMe.rPjB` | func | `(i32 i32) -> ()` |
| 366 | `qFMe.xPvQ` | func | `(i32 i32) -> ()` |
| 367 | `qFMe.ozrG` | func | `(i32 i32) -> ()` |
| 368 | `qFMe.rgrQ` | func | `(i32 i32 i32) -> ()` |
| 369 | `qFMe.An8C` | func | `(i32 i32) -> ()` |
| 370 | `qFMe.FBqt` | func | `(i32 i32) -> (i32)` |
| 371 | `qFMe.O7R8` | func | `(i32) -> (i32)` |
| 372 | `qFMe.DJCx` | func | `(i32) -> (i32)` |
| 373 | `qFMe.noMy` | func | `(i32 i32) -> ()` |
| 374 | `qFMe.p6fW` | func | `(i32) -> (i32)` |
| 375 | `qFMe.d2pJ` | func | `(i32 f64 f64) -> (i32)` |
| 376 | `qFMe.AHeK` | func | `(i32 i32 i32) -> (i32)` |
| 377 | `qFMe.ihZV` | func | `(i32 i32) -> ()` |
| 378 | `qFMe.hkRf` | func | `(i32) -> (i32)` |
| 379 | `qFMe.OsfV` | func | `(i32) -> (i32)` |
| 380 | `qFMe.omTQ` | func | `(i32) -> (i32)` |
| 381 | `qFMe.UqKz` | func | `(i32) -> (i32)` |
| 382 | `qFMe.sX1P` | func | `(i32) -> (i32)` |
| 383 | `qFMe.OkDm` | func | `(i32) -> (i32)` |
| 384 | `qFMe.dX7F` | func | `(i32 i32) -> ()` |
| 385 | `qFMe.Cmqn` | func | `(i32 i32) -> (i32)` |
| 386 | `qFMe.DSeH` | func | `(i32 i32) -> (i32)` |
| 387 | `qFMe.yqOD` | func | `(i32 i32) -> (i32)` |
| 388 | `qFMe.skwX` | func | `(i32 i32) -> (i32)` |
| 389 | `qFMe.y1Re` | func | `(i32 i32) -> (i32)` |
| 390 | `qFMe.bym0` | func | `(i32 i32) -> (i32)` |
| 391 | `qFMe.U9uq` | func | `(f64) -> (i32)` |
| 392 | `qFMe.TaLe` | func | `(i32 i32) -> (i32)` |
| 393 | `qFMe.NrRz` | func | `(i32 i32) -> (i32)` |

## Exports

170 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `bt5B` | func | 1874 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `nXp5` | func | 3263 | `(i32 i32 i32) -> (i32)` |
| `fXz2` | func | 3416 | `(i32) -> ()` |
| `BnAu` | func | 713 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `Ybz6` | func | 1405 | `(i32) -> (i32)` |
| `P9Lw` | func | 2331 | `(i32 i32) -> (i32)` |
| `olaJ` | func | 3254 | `(i32 i32 i32 i32) -> ()` |
| `oI2r` | func | 2292 | `(i32 i32) -> (i32)` |
| `Xhng` | func | 2735 | `(i32) -> ()` |
| `EomU` | func | 3322 | `(i32 i32 i32) -> ()` |
| `wFT7` | func | 2637 | `(i32) -> (i32)` |
| `Yrba` | func | 2671 | `(i32) -> (i32)` |
| `cDeo` | func | 2755 | `() -> (i32)` |
| `OZhx` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `xTK1` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `X9yq` | func | 1769 | `(i32 i32 i32 i32) -> (i32)` |
| `NlxC` | func | 2719 | `(i32) -> ()` |
| `PLZa` | func | 3173 | `(i32 i32) -> ()` |
| `HvQU` | func | 2614 | `(i32 i32) -> ()` |
| `rBnn` | func | 2353 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vyzf` | func | 1653 | `(i32 i32) -> (i32)` |
| `uTkX` | func | 2630 | `(i32) -> (i32)` |
| `K1AG` | func | 2942 | `(i32) -> (i32)` |
| `xtZx` | func | 845 | `(i32) -> (i32)` |
| `NBEe` | func | 2652 | `(i32) -> (i32)` |
| `xnsy` | func | 1010 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `bHfr` | func | 1229 | `(i32 i32) -> (i32)` |
| `DZrz` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `quWY` | func | 2638 | `(i32) -> (i32)` |
| `HYM6` | func | 3140 | `() -> ()` |
| `E7FO` | func | 2487 | `(i32 i32) -> (i32)` |
| `NANg` | func | 1438 | `(i32) -> ()` |
| `VYrR` | func | 1360 | `(i32 i32) -> (i32)` |
| `s9pM` | func | 3230 | `() -> (i32 i32)` |
| `SayM` | func | 2405 | `(i32 f64) -> (i32)` |
| `j6ww` | func | 989 | `(i32 i32) -> (i32)` |
| `Smx9` | func | 3406 | `() -> (i32)` |
| `BPrQ` | func | 1955 | `() -> (i32)` |
| `j3fB` | func | 2670 | `(i32) -> (i32)` |
| `VqgU` | func | 1614 | `(i32 i32 i32 i32) -> (i32)` |
| `FviS` | func | 3333 | `() -> ()` |
| `WHBM` | func | 2097 | `(i32) -> (i32)` |
| `du8v` | func | 3228 | `() -> (i32 i32)` |
| `y3Km` | func | 951 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `dmDI` | func | 2634 | `(i32) -> (i32)` |
| `cKg1` | func | 1413 | `(i32 i32) -> (i32)` |
| `hq6O` | func | 2194 | `(i32 i32) -> ()` |
| `GcME` | func | 2432 | `(i32 i32) -> ()` |
| `gHei` | func | 3198 | `(i32 i32) -> (i32 i32)` |
| `rTw5` | func | 3401 | `(f64) -> (f64)` |
| `RcjL` | func | 671 | `(i32 i32 i32) -> (i32)` |
| `kT6C` | func | 1615 | `(i32) -> (i32)` |
| `wnAV` | func | 1507 | `(i32 f64 f64) -> (i32)` |
| `OdZB` | func | 2001 | `(i32 i32 f64 f64 f64) -> ()` |
| `Z049` | func | 3381 | `(i32) -> (i32)` |
| `gXlg` | func | 2099 | `(i32 i32 i32 i32) -> ()` |
| `C5ry` | func | 2836 | `(i32 i32) -> ()` |
| `O5RY` | func | 1288 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SBCB` | func | 3265 | `(i32 i32 i32) -> ()` |
| `NFxK` | func | 1636 | `(i32 i32) -> (i32)` |
| `DcRQ` | func | 1379 | `(i32 i32 i32) -> (i32)` |
| `pJV5` | func | 2488 | `(i32 i32) -> (i32)` |
| `Pp7A` | func | 1727 | `(i32 i32) -> ()` |
| `TWRd` | func | 2635 | `(i32) -> ()` |
| `Db66` | func | 1589 | `(i32 i32 i32 i32) -> ()` |
| `llc9` | func | 2988 | `(i32) -> ()` |
| `c3hn` | func | 1716 | `(i32 i32) -> (i32)` |
| `Evva` | func | 2404 | `(i32 i32) -> ()` |
| `Cn3b` | func | 2160 | `(i32 f64) -> (i32)` |
| `I4YR` | func | 842 | `(i32 i32 i32 i32) -> (i32)` |
| `OFyY` | func | 2018 | `(i32 i32) -> (i32)` |
| `JnTT` | func | 1731 | `(i32 f64 f64 f64) -> (i32)` |
| `CZaL` | func | 2007 | `(i32 i32) -> ()` |
| `eL2V` | func | 1833 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `bnps` | func | 2629 | `(i32) -> (i32)` |
| `QkyD` | func | 1856 | `(i32) -> (i32)` |
| `zrVV` | func | 2565 | `(i32) -> (i32)` |
| `owGF` | func | 2720 | `() -> (i32)` |
| `mUt5` | func | 1566 | `() -> (i32)` |
| `V2kp` | func | 2033 | `(i32) -> ()` |
| `rDIJ` | func | 2079 | `(i32) -> (i32)` |
| `IOUi` | func | 2177 | `(i32 f64 f64 f64) -> (i32)` |
| `Uerr` | func | 1329 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `oTbt` | func | 1623 | `(i32 i32) -> (i32)` |
| `YZVC` | func | 1330 | `(i32 i32 i32 i32) -> (i32)` |
| `L0Ki` | func | 2660 | `(i32) -> (i32)` |
| `frsA` | func | 1880 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `lONw` | func | 1652 | `(i32 i32) -> (i32)` |
| `Sey9` | func | 2631 | `(i32) -> (i32)` |
| `UgvM` | func | 3199 | `(i32 i32) -> (i32 i32)` |
| `xJNo` | func | 2661 | `(i32 i32) -> (i32)` |
| `XvyP` | func | 3215 | `(i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |
| `oPyI` | func | 785 | `(i32 i32) -> (i32)` |
| `d0zL` | func | 2822 | `(i32 i32) -> ()` |
| `nP3s` | func | 2218 | `(i32 i32) -> (i32)` |
| `fWVA` | func | 2615 | `(i32) -> (i32)` |
| `YyH3` | func | 2651 | `(i32) -> (i32)` |
| `lfVf` | func | 809 | `(i32 i32) -> (i32)` |
| `wfrN` | func | 2654 | `(i32) -> (i32)` |
| `lSLd` | func | 1442 | `(i32 i32) -> (i32)` |
| `q07Z` | func | 3405 | `() -> (i32)` |
| `K0R8` | func | 1945 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `CTeg` | func | 2966 | `(i32) -> (i32)` |
| `MxfB` | func | 3212 | `(i32) -> (i32 i32)` |
| `ldjh` | func | 1569 | `(i32) -> (i32)` |
| `mRZ4` | func | 2632 | `(i32) -> (i32)` |
| `uPo3` | func | 1508 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `ogjO` | func | 3292 | `() -> (i32)` |
| `RKW9` | func | 3200 | `(i32 i32) -> (i32 i32)` |
| `DlG6` | func | 3214 | `(i32) -> (i32 i32)` |
| `jmLi` | func | 2628 | `(i32) -> (f64)` |
| `A5AP` | func | 1559 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `xdMh` | func | 2700 | `(i32 i32) -> ()` |
| `UU2H` | func | 862 | `(i32 i32 i32) -> (i32)` |
| `Xa4N` | func | 2583 | `(i32) -> (i32)` |
| `qtTH` | func | 768 | `(i32 i32) -> (i32)` |
| `Dgzr` | func | 3211 | `(i32) -> (i32 i32)` |
| `byjH` | func | 3167 | `(i32 i32 i32 i32) -> (i32)` |
| `NMHV` | func | 3377 | `() -> (f64)` |
| `yS74` | func | 2636 | `(i32) -> (i32)` |
| `T55C` | func | 2538 | `(i32 i32 i32 i32) -> (i32)` |
| `feau` | func | 3190 | `(i32 i32 i32) -> (i32 i32)` |
| `NPIk` | func | 3213 | `(i32) -> (i32 i32)` |
| `PJxz` | func | 2950 | `(i32) -> (i32)` |
| `JFj3` | func | 2133 | `(i32 i32) -> ()` |
| `dJog` | func | 1455 | `(i32 i32 i32) -> (i32)` |
| `r2Gz` | func | 2647 | `(i32 i32) -> ()` |
| `UUPH` | func | 2465 | `(i32 i32 i32 i32) -> ()` |
| `wBbY` | func | 3191 | `(i32 i32 i32) -> (i32 i32)` |
| `hU8C` | func | 2633 | `(i32) -> (i32)` |
| `BzBZ` | func | 2653 | `(i32 i32) -> ()` |
| `cqU9` | global | 2 | `` |
| `EEgd` | func | 1022 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `HCQz` | func | 3160 | `(i32 i32) -> (i32)` |
| `FiaT` | func | 1336 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `YGjl` | func | 1795 | `(i32) -> ()` |
| `OYD0` | func | 3216 | `(i32) -> (i32 i32)` |
| `ZnBd` | func | 3331 | `(i32) -> ()` |
| `DgSI` | func | 2485 | `(i32 i32) -> (i32)` |
| `F9at` | func | 2669 | `(i32) -> (i32)` |
| `przw` | func | 1665 | `(i32 i32 i32) -> (i32)` |
| `eD3r` | func | 1608 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `mBg7` | func | 848 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `iSz9` | global | 1 | `` |
| `TTFf` | func | 3202 | `(i32 i32) -> (i32 i32)` |
| `xwBF` | func | 2025 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `NGr5` | func | 2754 | `(i32 i32) -> ()` |
| `yFVP` | func | 1655 | `(i32 f64) -> (f64)` |
| `y74J` | func | 2977 | `(i32) -> (i32)` |
| `vSdz` | func | 1978 | `(i32 i32 i32 i32) -> (i32)` |
| `xiNN` | func | 1962 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `v3s6` | func | 3382 | `(i32) -> ()` |
| `zE2p` | func | 1893 | `(i32 i32) -> (i32)` |
| `xywW` | func | 2522 | `(i32 i32) -> (i32)` |
| `tluf` | func | 1685 | `(i32 i32 i32 i32) -> (i32)` |
| `ndea` | func | 2533 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32) -> (i32)` |
| `prHe` | func | 3204 | `(i32 i32) -> (i32 i32)` |
| `xgU6` | func | 988 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `Bq9u` | func | 1532 | `(i32 i32) -> (i32)` |
| `MQ6m` | func | 3203 | `(i32 i32) -> (i32 i32)` |
| `M1HT` | func | 1506 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `sjVb` | func | 779 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `laYe` | func | 1230 | `(i32 i32) -> ()` |
| `pWih` | func | 3229 | `() -> (i32 i32)` |
| `VqaY` | func | 3012 | `(i32) -> (i32)` |
| `ZvZF` | func | 1384 | `(i32 i32 i32) -> ()` |
| `q9b4` | func | 3201 | `(i32 i32) -> (i32 i32)` |
| `SjBt` | func | 2662 | `(i32 i32) -> (i32)` |
| `sLZj` | func | 2486 | `(i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 845 · max 845
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2257920, `i32` = i32.const 2258484

## Functions

- 3,025 bodies · 4,142,840 code bytes · avg 1.3 KB
- instruction scan: 3,025 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 170 |
| <= 64 bytes | 113 |
| <= 128 bytes | 277 |
| <= 256 bytes | 399 |
| <= 512 bytes | 687 |
| <= 1024 bytes | 606 |
| <= 2048 bytes | 429 |
| <= 4096 bytes | 184 |
| <= 8192 bytes | 97 |
| <= 16384 bytes | 27 |
| > 16384 bytes | 36 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32) -> ()` | 150 | 117,778 | 56,609 | local.get×16100, i32.const×6734, i32.add×3268, local.set×3248, i32.load×3016 |
| 1 | `(i32 i32 i32 i32) -> ()` | 218 | 195,037 | 88,336 | local.get×25973, i32.const×9814, i32.load×5552, local.set×4795, local.tee×4566 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 132 | 56,258 | 25,605 | local.get×7564, i32.const×3391, local.set×1401, i32.add×1293, i32.load×1168 |
| 3 | `(i32 i32) -> ()` | 105 | 36,615 | 16,581 | local.get×4597, i32.const×1665, local.set×977, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 58 | 29,792 | 14,312 | local.get×4209, i32.const×1738, i32.load×1042, local.set×931, i32.add×820 |
| 5 | `(i32 i32 i32) -> ()` | 66 | 30,661 | 13,617 | local.get×3991, i32.const×1839, i32.load×847, i32.add×623, local.tee×591 |
| 6 | `(i32 i32) -> ()` | 90 | 26,046 | 12,563 | local.get×3702, i32.const×1379, local.set×779, i32.load×721, local.tee×698 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 170 | 23,746 | 11,210 | local.get×3269, i32.const×1369, local.set×657, br_if×494, i32.load×485 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32 i32 i32 i32) -> ()` | 105 | 26,393 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 12 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 125 | 19,810 | 8,875 | local.get×2493, i32.const×1111, local.set×430, local.tee×385, i32.load×382 |
| 18 | `(i32 i32) -> ()` | 96 | 31,835 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 19 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 106 | 20,589 | 7,881 | local.get×2959, i32.const×902, i64.store×835, i32.store×633, i64.const×483 |
| 22 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 23 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 26 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,818 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 43 | `(i32 i32 i32 i32 i32) -> ()` | 82 | 27,582 | 12,950 | local.get×3686, i32.const×1878, i32.add×765, local.set×717, end×580 |
| 66 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,605 | 13,066 | local.get×3810, i32.const×1687, i32.load×857, local.set×788, i32.add×672 |
| 200 | `(i32 i32) -> ()` | 10 | 30,134 | 14,535 | local.get×5127, i32.load×1394, i32.const×1130, end×911, i32.add×829 |
| 220 | `(i32) -> ()` | 19 | 23,308 | 10,931 | local.get×2739, i32.load×1499, i32.const×1189, local.tee×1013, end×857 |
| 730 | `(i32 i32) -> ()` | 139 | 42,975 | 20,266 | local.get×5275, i32.const×2347, local.tee×1198, i32.add×1066, local.set×1006 |
| 731 | `(i32 i32 i32 i32) -> ()` | 54 | 21,809 | 10,215 | local.get×2971, i32.const×1257, i32.load×778, i32.add×634, br_if×536 |
| 1046 | `(i32 i32) -> (i32)` | 40 | 20,198 | 7,815 | local.get×2521, i32.const×859, i64.store×586, i32.load×393, local.set×358 |
| 1624 | `(i32 i32) -> (i32)` | 182 | 55,135 | 19,838 | local.get×6600, i32.const×2596, i64.store×1935, i64.const×1087, i64.load×1068 |
| 2030 | `(i32 i32) -> ()` | 111 | 39,749 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2682 | `(i32 i32) -> ()` | 398 | 142,193 | 64,164 | local.get×18413, i32.const×8006, local.set×3828, i32.load×3150, end×2805 |
| 2973 | `(i32 i32 i32 i32) -> ()` | 137 | 31,379 | 14,285 | local.get×4258, i32.const×1517, local.tee×742, local.set×690, br_if×632 |
| 2992 | `(i32 i32) -> ()` | 143 | 33,660 | 15,072 | local.get×4234, i32.const×1988, local.set×803, local.tee×732, i32.add×689 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                 skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13_0hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
ue:keydownkeyupmousedownmouseuptouchstarttouchendMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyAKeySK
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
targetcolourmaxUpSpeedforceinclinationazimuthturbidityluminancemieCoefficientmieDirectionalGsunPositionvertexTintxCameraOffsetyCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(tran
r8unormr8snormr8uintr8sintr16unormr16snormr16uintr16sintr16floatrg8unormrg8snormrg8uintrg8sintr32uintr32sintr32floatrg16unormrg16snormrg16uintrg16sintrg16floatrgba8unormrgba8unorm-srgbrgba8snormrgba8u
schema023canChangeblockReachezBridgingezBridgingGrowMsezToweringezToweringGrowMscrouchingSpeedwalkingSpeedrunningSpeedjumpAmountairJumpCountjumpHoldThrustbunnyhopMaxMultiplierskyBoxminChunkAddDistshow
Aspen LeavesAspen LogAspen SaplingAspen Wood PlanksBarkless Aspen LogBarkless Cedar LogBarkless Jungle LogBarkless Maple LogBarkless Pine LogBarkless Plum LogBlack PlanksBlue PlanksBookshelfBowl of Cr
Acacia LeavesAcacia LogAcacia SaplingAcacia Wood PlanksAlchemy TableBarkless Acacia LogBarkless Birch LogBarkless Dark Oak LogBarkless Elm LogBarkless Oak LogBarkless Spruce LogBirch LeavesBirch LogBi
maxTextureDimension1DmaxTextureDimension2DmaxTextureDimension3DmaxTextureArrayLayersmaxBindGroupsmaxBindGroupsPlusVertexBuffersmaxBindingsPerBindGroupmaxDynamicUniformBuffersPerPipelineLayoutmaxDynami
flag testalpha * baseColor.abaseColor.adiffuseBase.remissiveColormix(diffuseBase.r, 0.0, texels.stripGlow)mix(emissiveColor, vec3f(1.0), texels.stripGlow)bloxdSpGlintTier(v.vEnchantHsvAndTick.xyz)ench
R8UnormR8SnormR8UintR8SintR16UintR16SintR16UnormR16SnormR16FloatRg8UnormRg8SnormRg8UintRg8SintR32UintR32SintR32FloatRg16UintRg16SintRg16UnormRg16SnormRg16FloatRgba8UnormRgba8UnormSrgbRgba8SnormRgba8Ui
standingsittingzombieglidingdrivingsleepingridingShearedSaddledskyblockHeldBossBoxBloxdBlockPersonLeaderboardParticleEmitterTier 1Tier 2Tier 3Tier 4Tier 5PlayerPigCowSheepHorseCamelIron Goofy GolemGol
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 554,136 |
| `i32.const` | 232,929 |
| `local.tee` | 101,816 |
| `local.set` | 96,628 |
| `i32.load` | 95,577 |
| `i32.add` | 89,145 |
| `end` | 81,079 |
| `br_if` | 65,304 |
| `i32.store` | 47,910 |
| `block` | 38,038 |
| `i64.store` | 33,701 |
| `i64.const` | 32,914 |
| `if` | 31,075 |
| `call` | 30,902 |
| `i64.load` | 24,933 |
| `i32.sub` | 24,708 |
| `br` | 23,650 |
| `i32.eqz` | 19,516 |
| `select` | 17,179 |
| `i32.and` | 16,537 |
| `i32.shl` | 16,500 |
| `i32.ne` | 16,149 |
| `i32.load8_u` | 15,732 |
| `i32.eq` | 14,050 |
| `i32.store8` | 13,661 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,025/3,025 (degraded: 0)
