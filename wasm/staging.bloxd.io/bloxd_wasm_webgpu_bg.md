# WASM module: `bloxd_wasm_webgpu_bg`

> environment **staging.bloxd.io** · build `1zrnn8.1a81ae0c` · analyzed 2026-12-02T00:56:55+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgpu_bg.59673f4eea76ac823c00.wasm
> 5,569,701 bytes (5.3 MB) · sha256 `297feab5cf8db4f4…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 5,391,444 → 5,569,701 bytes (+178,257)
- defined functions 3,102 → 3,178
- imported functions 394 → 396
- code bytes 4,284,300 → 4,433,064
- data bytes 1,059,596 → 1,088,741
- name-section module id `e9ae8e5b3a1b7913.12644` → `1e968298eefba643.12782`
- import signatures: +1 × `(i32 i32 i32 i32) -> (i32)`; +1 × `(i32 i32 i32 i32 i32) -> ()`
- export identifiers rotated by the obfuscator: 1/172 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `                                                            `; `bloxd-client-wasm: the WebGPU device after the loss is on a `; `bloxdFragmentBlockPositionposition: vec3f, normal: vec3fblox`; `if (CANVAS_ALPHA_ONE) { colour.a = select(1.0, clamp(bloxdSp`; `return vec4f(vec3f(earthSkyStars(input.worldPosition - sky.v`; `targetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientm`
- removed embedded strings: `                                                            `; `DEEJJJJJJHHHHEEEHHHHHHEDDDDDDDDDDDEEEEEEEEEEEEEEEEEEEEEEEEEE`; `fn vs_mesh_004c8020053(@location(0) position: vec3f, @locati`; `fn vs_mesh_004c8020073(@location(0) position: vec3f, @locati`; `packLightLevels.rgb, packLightLevels.w, frame.uAmbientLightC`; `targetcolourmaxUpSpeedforceinclinationazimuthturbiditylumina`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,178 / 396 |
| Exports / imports | 172 / 397 |
| Code bytes (function bodies) | 4,433,064 (4.2 MB) |
| Total local variables | 33,958 |
| Instructions (scanable bodies) | 2,072,614 |
| Data segments / bytes | 3,616 / 1,088,741 |
| Element segments / entries | 1 / 862 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `1e968298eefba643.12782` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,599 | 185 |
| 2 | import | 4,770 | 397 |
| 3 | function | 3,237 | 3178 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,377 | 172 |
| 9 | element | 1,731 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,438,885 | 3178 |
| 11 | data | 1,117,998 | 3616 |
| 0 | custom:name | 30 | — |

## Types

185 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

397 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `lVyj.iFEt` | memory | `[128..14648]` |
| 0 | `lVyj.q5HN` | func | `(i32) -> (i32)` |
| 1 | `lVyj.tUhd` | func | `(i32) -> (f64)` |
| 2 | `lVyj.lIwk` | func | `() -> (i32)` |
| 3 | `lVyj.HzHt` | func | `(i32 i32 i32) -> (i32)` |
| 4 | `lVyj.uwyE` | func | `(i32) -> ()` |
| 5 | `lVyj.tcIN` | func | `(i32 i32) -> (i32)` |
| 6 | `lVyj.R39S` | func | `(i32) -> (i32)` |
| 7 | `lVyj.b8KN` | func | `(i32 i32 i32) -> (i32)` |
| 8 | `lVyj.H4k7` | func | `(i32 i32 i32 i32) -> (i32)` |
| 9 | `lVyj.sWgr` | func | `(i32) -> (i32)` |
| 10 | `lVyj.QO0P` | func | `(i32 i32) -> ()` |
| 11 | `lVyj.aiN5` | func | `(i32 i32) -> ()` |
| 12 | `lVyj.MbqS` | func | `(i32 i32 i32 i32) -> (i32)` |
| 13 | `lVyj.QNNh` | func | `(i32 i32) -> (i32)` |
| 14 | `lVyj.ocw8` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 15 | `lVyj.XhVJ` | func | `(i32) -> (i32)` |
| 16 | `lVyj.Hxpb` | func | `(i32 i32) -> (i32)` |
| 17 | `lVyj.jsvC` | func | `(i32 i32) -> (i32)` |
| 18 | `lVyj.oVsQ` | func | `(i32 i32) -> ()` |
| 19 | `lVyj.b437` | func | `(i32) -> (i32)` |
| 20 | `lVyj.bqy8` | func | `(i32) -> (i32)` |
| 21 | `lVyj.F22q` | func | `(i32) -> (i32)` |
| 22 | `lVyj.hASi` | func | `(i32 i32) -> (i32)` |
| 23 | `lVyj.tl2Y` | func | `(i32 i32 i32) -> ()` |
| 24 | `lVyj.E0Qq` | func | `(i32 i32 i32) -> (i32)` |
| 25 | `lVyj.C2oD` | func | `(i32) -> (i32)` |
| 26 | `lVyj.s8Gb` | func | `(i32 i32) -> (i32)` |
| 27 | `lVyj.AIm9` | func | `(i32 i32) -> ()` |
| 28 | `lVyj.Gn2J` | func | `(i32) -> (i32)` |
| 29 | `lVyj.ZH0k` | func | `(i32) -> (i32)` |
| 30 | `lVyj.lDY0` | func | `(i32) -> (i32)` |
| 31 | `lVyj.joz8` | func | `(i32) -> (i32)` |
| 32 | `lVyj.SAVU` | func | `(i32) -> (i32)` |
| 33 | `lVyj.nFFB` | func | `(i32 i32 i32) -> ()` |
| 34 | `lVyj.BAGw` | func | `(i32 i32) -> (i32)` |
| 35 | `lVyj.jH2h` | func | `(i32) -> (i32)` |
| 36 | `lVyj.U7Ic` | func | `(i32) -> (i32)` |
| 37 | `lVyj.hKAh` | func | `(i32) -> ()` |
| 38 | `lVyj.j6DF` | func | `(i32) -> (i32)` |
| 39 | `lVyj.C3zF` | func | `(i32) -> (i32)` |
| 40 | `lVyj.CK9o` | func | `(i32) -> ()` |
| 41 | `lVyj.waYc` | func | `(i32 i32) -> (i32)` |
| 42 | `lVyj.i1Ew` | func | `(i32) -> ()` |
| 43 | `lVyj.eg58` | func | `(i32 i32) -> ()` |
| 44 | `lVyj.KuOA` | func | `(i32 i32 i32) -> (i32)` |
| 45 | `lVyj.Q5OM` | func | `(i32) -> ()` |
| 46 | `lVyj.IbDq` | func | `(i32) -> ()` |
| 47 | `lVyj.KlDC` | func | `() -> (i32)` |
| 48 | `lVyj.ULxP` | func | `(i32 i32) -> (i32)` |
| 49 | `lVyj.CSF7` | func | `(i32 i32) -> (i32)` |
| 50 | `lVyj.RrL9` | func | `(i32) -> (i32)` |
| 51 | `lVyj.TPUl` | func | `(i32) -> (i32)` |
| 52 | `lVyj.o363` | func | `(i32) -> (i32)` |
| 53 | `lVyj.ZrN3` | func | `(i32) -> (i32)` |
| 54 | `lVyj.HMUc` | func | `(i32) -> ()` |
| 55 | `lVyj.O8LS` | func | `(i32 i32) -> (i32)` |
| 56 | `lVyj.G1os` | func | `(i32) -> (i32)` |
| 57 | `lVyj.TAb3` | func | `(i32 i32) -> ()` |
| 58 | `lVyj.Qife` | func | `(i32 i32) -> (i32)` |
| 59 | `lVyj.beSJ` | func | `(i32 i32 i32 i32) -> ()` |
| 60 | `lVyj.caYB` | func | `(i32 i32 i32) -> (i32)` |
| 61 | `lVyj.YHdJ` | func | `(i32) -> (i32)` |
| 62 | `lVyj.Drut` | func | `(i32 i32 i32 i32) -> (i32)` |
| 63 | `lVyj.UB5v` | func | `(i32 i32 i32) -> ()` |
| 64 | `lVyj.S513` | func | `(i32 i32) -> ()` |
| 65 | `lVyj.bcuv` | func | `(i32) -> (i32)` |
| 66 | `lVyj.iYlY` | func | `(i32 i32 f64 i32 i32 f64 f64) -> ()` |
| 67 | `lVyj.M8zL` | func | `(i32 i32 f64 i32 f64 f64) -> ()` |
| 68 | `lVyj.iRnP` | func | `(i32) -> ()` |
| 69 | `lVyj.oIzL` | func | `(i32 i32 i32) -> ()` |
| 70 | `lVyj.U4Y1` | func | `(i32 i32) -> ()` |
| 71 | `lVyj.nSZz` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 72 | `lVyj.D904` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 73 | `lVyj.wVYe` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 74 | `lVyj.Z1vq` | func | `(i32 i32 f64) -> ()` |
| 75 | `lVyj.jh9s` | func | `(i32) -> (i32)` |
| 76 | `lVyj.LItH` | func | `(i32 i32) -> ()` |
| 77 | `lVyj.UhCD` | func | `(i32 i32 i32) -> ()` |
| 78 | `lVyj.TlOU` | func | `(i32 i32 i32 i32) -> ()` |
| 79 | `lVyj.Ym26` | func | `(i32 i32) -> ()` |
| 80 | `lVyj.l3vd` | func | `(i32 i32 i32) -> ()` |
| 81 | `lVyj.rjzI` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 82 | `lVyj.OHFm` | func | `(i32) -> ()` |
| 83 | `lVyj.HLCg` | func | `(i32 f32 f32 f32 f32 f32 f32) -> ()` |
| 84 | `lVyj.zCh8` | func | `(i32 i32 i32) -> ()` |
| 85 | `lVyj.ppab` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 86 | `lVyj.tLaY` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 87 | `lVyj.jVpA` | func | `(i32 i32 i32 i32 i32 f64 i32) -> ()` |
| 88 | `lVyj.oJl0` | func | `(i32 i32 i32 f64 f64) -> ()` |
| 89 | `lVyj.Pm88` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 90 | `lVyj.xhxR` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 91 | `lVyj.tsUg` | func | `(i32 i32 i32) -> ()` |
| 92 | `lVyj.Z6PT` | func | `(i32) -> ()` |
| 93 | `lVyj.Hoo2` | func | `(i32) -> (i32)` |
| 94 | `lVyj.BJ4m` | func | `(i32 i32) -> (i32)` |
| 95 | `lVyj.sku7` | func | `(i32 i32 i32) -> (i32)` |
| 96 | `lVyj.HXkU` | func | `(i32 i32 i32) -> ()` |
| 97 | `lVyj.ejfz` | func | `(i32 i32 i32 i32) -> (i32)` |
| 98 | `lVyj.TeMF` | func | `() -> (f64)` |
| 99 | `lVyj.xHFI` | func | `() -> (f64)` |
| 100 | `lVyj.BYAk` | func | `(i32 i32) -> ()` |
| 101 | `lVyj.Y2zw` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 102 | `lVyj.ezjZ` | func | `(i32) -> (i32)` |
| 103 | `lVyj.tTdX` | func | `(i32) -> (i32)` |
| 104 | `lVyj.mA2k` | func | `() -> (i32)` |
| 105 | `lVyj.HLeU` | func | `() -> (i32)` |
| 106 | `lVyj.E0hX` | func | `() -> (i32)` |
| 107 | `lVyj.qa3Y` | func | `() -> (i32)` |
| 108 | `lVyj.RgGm` | func | `(i32 i32) -> (i32)` |
| 109 | `lVyj.z2c8` | func | `(i32) -> ()` |
| 110 | `lVyj.mN9u` | func | `(i32) -> (i32)` |
| 111 | `lVyj.A4eS` | func | `(i32 i32) -> (i32)` |
| 112 | `lVyj.W1SR` | func | `() -> (f64)` |
| 113 | `lVyj.w5tA` | func | `(i32) -> (i32)` |
| 114 | `lVyj.AqYc` | func | `(i32 i32) -> ()` |
| 115 | `lVyj.kxoB` | func | `(i32 i32) -> ()` |
| 116 | `lVyj.kb16` | func | `(i32 i32) -> ()` |
| 117 | `lVyj.f5Sh` | func | `(i32 f32) -> ()` |
| 118 | `lVyj.W8ms` | func | `(i32 f32) -> ()` |
| 119 | `lVyj.hJGF` | func | `(i32 i32) -> ()` |
| 120 | `lVyj.qO5R` | func | `(i32 i32) -> ()` |
| 121 | `lVyj.scUO` | func | `(i32 i32) -> ()` |
| 122 | `lVyj.dsve` | func | `(i32 i32) -> ()` |
| 123 | `lVyj.VSr4` | func | `(i32 i32 i32) -> ()` |
| 124 | `lVyj.WlsW` | func | `(i32 i32) -> (i32)` |
| 125 | `lVyj.DdnV` | func | `(i32 i32) -> ()` |
| 126 | `lVyj.yqrk` | func | `(i32 i32) -> ()` |
| 127 | `lVyj.R51h` | func | `(i32 i32) -> ()` |
| 128 | `lVyj.vjAB` | func | `(i32 i32) -> ()` |
| 129 | `lVyj.XLfv` | func | `(i32 f64) -> ()` |
| 130 | `lVyj.EuBR` | func | `(i32 f64) -> ()` |
| 131 | `lVyj.zKhi` | func | `(i32 i32) -> ()` |
| 132 | `lVyj.Hs1i` | func | `(i32 i32 i32) -> ()` |
| 133 | `lVyj.EfWJ` | func | `(i32 i32) -> ()` |
| 134 | `lVyj.gWOH` | func | `(i32 i32) -> (i32)` |
| 135 | `lVyj.PVz9` | func | `(i32 i32 i32) -> ()` |
| 136 | `lVyj.nQvR` | func | `(i32 i32 i32) -> ()` |
| 137 | `lVyj.sdYi` | func | `(i32 i32) -> (i32)` |
| 138 | `lVyj.Sgpw` | func | `(i32 i32) -> (i32)` |
| 139 | `lVyj.LDg9` | func | `(i32 i32 i32) -> ()` |
| 140 | `lVyj.QVn7` | func | `(i32 i32 i32) -> ()` |
| 141 | `lVyj.QOXW` | func | `(i32 i32) -> (i32)` |
| 142 | `lVyj.g7jF` | func | `(i32) -> (i32)` |
| 143 | `lVyj.wH5G` | func | `(i32) -> (i32)` |
| 144 | `lVyj.StfF` | func | `(i32 i32) -> ()` |
| 145 | `lVyj.VqGW` | func | `(i32 i32) -> ()` |
| 146 | `lVyj.mJFj` | func | `(i32 i32) -> ()` |
| 147 | `lVyj.DuVR` | func | `(i32 i32) -> ()` |
| 148 | `lVyj.IU5A` | func | `(i32 i32) -> ()` |
| 149 | `lVyj.dSkE` | func | `(i32 i32) -> ()` |
| 150 | `lVyj.YXtp` | func | `(i32 i32) -> ()` |
| 151 | `lVyj.fG5x` | func | `(i32 f64) -> ()` |
| 152 | `lVyj.vwqR` | func | `(i32 i32) -> ()` |
| 153 | `lVyj.kvpH` | func | `(i32 i32) -> ()` |
| 154 | `lVyj.FjRx` | func | `(i32 i32) -> ()` |
| 155 | `lVyj.Vz6A` | func | `(i32 i32) -> ()` |
| 156 | `lVyj.CyMo` | func | `(i32 i32) -> ()` |
| 157 | `lVyj.EAjy` | func | `(i32 i32) -> ()` |
| 158 | `lVyj.vHC9` | func | `(i32 i32) -> ()` |
| 159 | `lVyj.GddF` | func | `(i32 i32) -> ()` |
| 160 | `lVyj.bN0B` | func | `(i32 i32) -> ()` |
| 161 | `lVyj.zUTK` | func | `(i32 i32 i32) -> ()` |
| 162 | `lVyj.hwio` | func | `(i32 i32 i32) -> ()` |
| 163 | `lVyj.iY5q` | func | `(i32 i32) -> (i32)` |
| 164 | `lVyj.p57p` | func | `(i32 i32) -> (i32)` |
| 165 | `lVyj.cQmn` | func | `(i32 i32) -> ()` |
| 166 | `lVyj.iop1` | func | `(i32 i32) -> ()` |
| 167 | `lVyj.BSS7` | func | `(i32 f64) -> ()` |
| 168 | `lVyj.m15Q` | func | `(i32 i32) -> ()` |
| 169 | `lVyj.JnWF` | func | `(i32 i32) -> ()` |
| 170 | `lVyj.klOM` | func | `(i32 i32) -> ()` |
| 171 | `lVyj.x5Pn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 172 | `lVyj.D8tC` | func | `(i32 f64) -> ()` |
| 173 | `lVyj.Awja` | func | `(i32 f64) -> ()` |
| 174 | `lVyj.JTnq` | func | `(i32 f64) -> ()` |
| 175 | `lVyj.KYrQ` | func | `(i32 f64) -> ()` |
| 176 | `lVyj.VEsG` | func | `(i32 i32) -> ()` |
| 177 | `lVyj.qCfi` | func | `(i32 i32) -> ()` |
| 178 | `lVyj.AZio` | func | `(i32 i32) -> ()` |
| 179 | `lVyj.CTze` | func | `(i32 i32) -> ()` |
| 180 | `lVyj.xUj0` | func | `(i32 i32) -> ()` |
| 181 | `lVyj.YAmx` | func | `(i32 i32 i32) -> ()` |
| 182 | `lVyj.uM40` | func | `(i32 i32) -> ()` |
| 183 | `lVyj.G0dA` | func | `(i32 f32) -> ()` |
| 184 | `lVyj.vABo` | func | `(i32 i32) -> ()` |
| 185 | `lVyj.lybU` | func | `(i32 i32) -> ()` |
| 186 | `lVyj.CcG2` | func | `(i32 i32) -> ()` |
| 187 | `lVyj.AJr2` | func | `(i32 i32) -> ()` |
| 188 | `lVyj.jMmw` | func | `(i32 i32) -> ()` |
| 189 | `lVyj.Pgzp` | func | `(i32 i32) -> ()` |
| 190 | `lVyj.mXRw` | func | `(i32 i32) -> ()` |
| 191 | `lVyj.k8TV` | func | `(i32 i32) -> ()` |
| 192 | `lVyj.TXFe` | func | `(i32 i32) -> ()` |
| 193 | `lVyj.JuOn` | func | `(i32 i32) -> ()` |
| 194 | `lVyj.bZ6S` | func | `(i32 i32) -> ()` |
| 195 | `lVyj.S3NP` | func | `(i32 i32) -> ()` |
| 196 | `lVyj.Hu9E` | func | `(i32 i32) -> (i32)` |
| 197 | `lVyj.sSR8` | func | `(i32 i32 i32 i32) -> ()` |
| 198 | `lVyj.K01K` | func | `(i32 i32) -> ()` |
| 199 | `lVyj.SAcc` | func | `(i32 i32 i32) -> ()` |
| 200 | `lVyj.gV1Y` | func | `(i32 i32) -> (i32)` |
| 201 | `lVyj.d7yJ` | func | `(i32) -> (i32)` |
| 202 | `lVyj.rs5b` | func | `(i32 i32) -> ()` |
| 203 | `lVyj.TNBq` | func | `(i32 i32) -> ()` |
| 204 | `lVyj.ngpt` | func | `(i32 i32) -> ()` |
| 205 | `lVyj.DYLg` | func | `(i32 i32) -> ()` |
| 206 | `lVyj.Uyrk` | func | `(i32 i32) -> ()` |
| 207 | `lVyj.wUhQ` | func | `(i32 i32) -> ()` |
| 208 | `lVyj.hg9O` | func | `(i32 i32) -> ()` |
| 209 | `lVyj.x7XN` | func | `(i32 i32) -> ()` |
| 210 | `lVyj.W4LP` | func | `(i32) -> (i32)` |
| 211 | `lVyj.DG1k` | func | `(i32 i32 i32) -> ()` |
| 212 | `lVyj.dQ7M` | func | `(i32 i32) -> ()` |
| 213 | `lVyj.kND1` | func | `(i32 i32 i32 i32) -> ()` |
| 214 | `lVyj.fclm` | func | `(i32 i32) -> ()` |
| 215 | `lVyj.Y7PZ` | func | `(i32) -> ()` |
| 216 | `lVyj.EduN` | func | `(i32 i32) -> ()` |
| 217 | `lVyj.EkeU` | func | `(i32) -> (i32)` |
| 218 | `lVyj.PuQX` | func | `(i32 i32 i32) -> ()` |
| 219 | `lVyj.bmMO` | func | `(i32 i32) -> ()` |
| 220 | `lVyj.Adk4` | func | `(i32 i32) -> ()` |
| 221 | `lVyj.v8rV` | func | `(i32 i32) -> ()` |
| 222 | `lVyj.KeXc` | func | `(i32 i32) -> ()` |
| 223 | `lVyj.hxdd` | func | `(i32 i32) -> (i32)` |
| 224 | `lVyj.Nraj` | func | `(i32 i32) -> ()` |
| 225 | `lVyj.ulun` | func | `(i32 i32) -> ()` |
| 226 | `lVyj.Hk8T` | func | `(i32 i32) -> ()` |
| 227 | `lVyj.j3H7` | func | `(i32 i32) -> ()` |
| 228 | `lVyj.vvo1` | func | `(i32 i32) -> ()` |
| 229 | `lVyj.bpj2` | func | `(i32 i32) -> ()` |
| 230 | `lVyj.TXIv` | func | `(i32 i32) -> ()` |
| 231 | `lVyj.moOZ` | func | `(i32 i32 f64 f64) -> (i32)` |
| 232 | `lVyj.eX7U` | func | `(i32) -> (i32)` |
| 233 | `lVyj.HFyi` | func | `(i32) -> ()` |
| 234 | `lVyj.J3GA` | func | `(i32 f64) -> ()` |
| 235 | `lVyj.zMPy` | func | `(i32 i32) -> ()` |
| 236 | `lVyj.mMkJ` | func | `(i32 i32) -> ()` |
| 237 | `lVyj.x8nf` | func | `(i32 i32 i32) -> ()` |
| 238 | `lVyj.SUhP` | func | `(i32 i32) -> (i32)` |
| 239 | `lVyj.WFKP` | func | `(i32 i32) -> ()` |
| 240 | `lVyj.xEMn` | func | `(i32 i32) -> ()` |
| 241 | `lVyj.Kh6U` | func | `(i32 i32) -> ()` |
| 242 | `lVyj.hcRZ` | func | `(i32 i32 i32) -> ()` |
| 243 | `lVyj.E6IK` | func | `(i32 i32) -> ()` |
| 244 | `lVyj.EVPf` | func | `(i32 i32) -> ()` |
| 245 | `lVyj.q0eN` | func | `(i32 i32) -> ()` |
| 246 | `lVyj.ZG0S` | func | `(i32 i32 i32) -> ()` |
| 247 | `lVyj.UZa3` | func | `(i32 i32) -> ()` |
| 248 | `lVyj.EQl0` | func | `(i32 i32) -> ()` |
| 249 | `lVyj.mqO9` | func | `(i32 i32 i32) -> ()` |
| 250 | `lVyj.qpyN` | func | `(i32 i32) -> (i32)` |
| 251 | `lVyj.qnYT` | func | `(i32 i32) -> ()` |
| 252 | `lVyj.X9Oa` | func | `(i32 i32 i32) -> ()` |
| 253 | `lVyj.w1oo` | func | `(i32 i32) -> ()` |
| 254 | `lVyj.fyN0` | func | `(i32 f64) -> ()` |
| 255 | `lVyj.FFr4` | func | `(i32 i32) -> ()` |
| 256 | `lVyj.KmIb` | func | `(i32 f64) -> ()` |
| 257 | `lVyj.XaHV` | func | `(i32 i32 i32) -> ()` |
| 258 | `lVyj.fBag` | func | `(i32 i32) -> ()` |
| 259 | `lVyj.h3Sd` | func | `(i32 i32 i32) -> ()` |
| 260 | `lVyj.A9eu` | func | `(i32 i32) -> ()` |
| 261 | `lVyj.VZ1e` | func | `(i32 i32) -> ()` |
| 262 | `lVyj.OS4c` | func | `(i32 i32) -> ()` |
| 263 | `lVyj.JPX2` | func | `(i32 i32 i32) -> ()` |
| 264 | `lVyj.EUPo` | func | `(i32 i32) -> ()` |
| 265 | `lVyj.T8D8` | func | `(i32 i32) -> ()` |
| 266 | `lVyj.Tk75` | func | `(i32 i32) -> ()` |
| 267 | `lVyj.JU5H` | func | `(i32 i32) -> ()` |
| 268 | `lVyj.fz49` | func | `(i32 f32) -> ()` |
| 269 | `lVyj.DO8W` | func | `(i32 f32) -> ()` |
| 270 | `lVyj.Nnb8` | func | `(i32 i32) -> ()` |
| 271 | `lVyj.MEL8` | func | `(i32 i32) -> ()` |
| 272 | `lVyj.Snw5` | func | `(i32 i32) -> ()` |
| 273 | `lVyj.E3x8` | func | `(i32 i32) -> ()` |
| 274 | `lVyj.d4w6` | func | `(i32 i32) -> ()` |
| 275 | `lVyj.QWlK` | func | `(i32 i32) -> ()` |
| 276 | `lVyj.IfIz` | func | `(i32 i32) -> ()` |
| 277 | `lVyj.PODm` | func | `(i32 i32) -> ()` |
| 278 | `lVyj.Avda` | func | `(i32 i32) -> ()` |
| 279 | `lVyj.CpgN` | func | `(i32 i32) -> ()` |
| 280 | `lVyj.tIsT` | func | `(i32 i32) -> ()` |
| 281 | `lVyj.G8z6` | func | `(i32 i32) -> ()` |
| 282 | `lVyj.VAUU` | func | `(i32 i32) -> ()` |
| 283 | `lVyj.rfeC` | func | `(i32 i32) -> ()` |
| 284 | `lVyj.wTN2` | func | `(i32 i32) -> ()` |
| 285 | `lVyj.LWBT` | func | `(i32 i32) -> ()` |
| 286 | `lVyj.vnV7` | func | `(i32 i32) -> ()` |
| 287 | `lVyj.Cj8P` | func | `(i32 i32) -> ()` |
| 288 | `lVyj.uS1M` | func | `(i32 i32 i32) -> ()` |
| 289 | `lVyj.qmPy` | func | `(i32 i32 i32) -> ()` |
| 290 | `lVyj.nyvx` | func | `(i32 i32) -> ()` |
| 291 | `lVyj.pDPC` | func | `(i32 i32) -> ()` |
| 292 | `lVyj.ZzgT` | func | `(i32 i32) -> ()` |
| 293 | `lVyj.ZTJv` | func | `(i32 i32) -> ()` |
| 294 | `lVyj.edlQ` | func | `(i32 i32) -> ()` |
| 295 | `lVyj.ocQf` | func | `(i32 i32) -> ()` |
| 296 | `lVyj.ACpt` | func | `(i32 i32) -> ()` |
| 297 | `lVyj.x6Wf` | func | `(i32 i32) -> ()` |
| 298 | `lVyj.Uvbg` | func | `(i32 i32) -> ()` |
| 299 | `lVyj.nVwO` | func | `(i32 i32) -> ()` |
| 300 | `lVyj.Iz3D` | func | `(i32 i32) -> ()` |
| 301 | `lVyj.BHyz` | func | `(i32 i32) -> (i32)` |
| 302 | `lVyj.ZN1a` | func | `(i32 i32) -> ()` |
| 303 | `lVyj.Hwsv` | func | `(i32 i32 i32) -> ()` |
| 304 | `lVyj.E5jN` | func | `(i32 i32) -> ()` |
| 305 | `lVyj.dd3Z` | func | `(i32 i32) -> ()` |
| 306 | `lVyj.Fjos` | func | `(i32 i32) -> ()` |
| 307 | `lVyj.kcFc` | func | `(i32 i32 i32) -> ()` |
| 308 | `lVyj.r2Pi` | func | `(i32 i32) -> (i32)` |
| 309 | `lVyj.w3Z7` | func | `(i32 i32 i32) -> ()` |
| 310 | `lVyj.yeKp` | func | `(i32 i32 i32) -> ()` |
| 311 | `lVyj.dLLK` | func | `(i32 i32) -> ()` |
| 312 | `lVyj.BL8F` | func | `(i32 i32) -> ()` |
| 313 | `lVyj.Yi8Q` | func | `(i32 i32) -> ()` |
| 314 | `lVyj.A8ql` | func | `(i32 i32) -> ()` |
| 315 | `lVyj.eIIq` | func | `(i32 i32) -> (i32)` |
| 316 | `lVyj.cU53` | func | `(i32) -> (i32)` |
| 317 | `lVyj.u0Ga` | func | `(i32) -> (i32)` |
| 318 | `lVyj.e9nw` | func | `(i32) -> (i32)` |
| 319 | `lVyj.mLz6` | func | `(i32) -> (i32)` |
| 320 | `lVyj.Zgrf` | func | `(i32) -> (i32)` |
| 321 | `lVyj.II2y` | func | `(i32) -> (i32)` |
| 322 | `lVyj.bAMH` | func | `(i32) -> (i32)` |
| 323 | `lVyj.arYL` | func | `(i32) -> (i32)` |
| 324 | `lVyj.JkUL` | func | `(i32) -> (i32)` |
| 325 | `lVyj.fal6` | func | `(i32) -> (i32)` |
| 326 | `lVyj.Tg1W` | func | `(i32) -> (i32)` |
| 327 | `lVyj.pTYX` | func | `(i32) -> (i32)` |
| 328 | `lVyj.mizt` | func | `(i32) -> (i32)` |
| 329 | `lVyj.b1DL` | func | `(i32) -> (i32)` |
| 330 | `lVyj.nzaq` | func | `(i32) -> (f64)` |
| 331 | `lVyj.qCKO` | func | `(i32) -> (f64)` |
| 332 | `lVyj.HaiA` | func | `(i32) -> (i32)` |
| 333 | `lVyj.w9mn` | func | `(i32) -> (f64)` |
| 334 | `lVyj.Iwcb` | func | `(i32) -> (i32)` |
| 335 | `lVyj.YUWj` | func | `(i32) -> (i32)` |
| 336 | `lVyj.WwnS` | func | `(i32) -> (i32)` |
| 337 | `lVyj.b2YU` | func | `(i32) -> (i32)` |
| 338 | `lVyj.FHVN` | func | `(i32) -> (i32)` |
| 339 | `lVyj.kwBk` | func | `(i32) -> (i32)` |
| 340 | `lVyj.KK3b` | func | `(i32) -> (i32)` |
| 341 | `lVyj.Vpza` | func | `(i32) -> (i32)` |
| 342 | `lVyj.LpKk` | func | `(i32) -> (i32)` |
| 343 | `lVyj.sqAN` | func | `(i32) -> (i32)` |
| 344 | `lVyj.xYNI` | func | `(i32) -> (i32)` |
| 345 | `lVyj.pG4p` | func | `(i32) -> (i32)` |
| 346 | `lVyj.LhPv` | func | `(i32) -> (i32)` |
| 347 | `lVyj.HWu8` | func | `(i32 i32 i32) -> (i32)` |
| 348 | `lVyj.LoMX` | func | `() -> (i32)` |
| 349 | `lVyj.DA6N` | func | `(i32 i32) -> ()` |
| 350 | `lVyj.J1v5` | func | `(i32 i32 i32) -> ()` |
| 351 | `lVyj.XZY7` | func | `(i32 i32 i32) -> ()` |
| 352 | `lVyj.vvPh` | func | `(i32 i32) -> (i32)` |
| 353 | `lVyj.DEo0` | func | `(i32) -> (i32)` |
| 354 | `lVyj.NBHx` | func | `(i32 i32 i32) -> (i32)` |
| 355 | `lVyj.kgCR` | func | `(i32) -> ()` |
| 356 | `lVyj.rjlB` | func | `(i32) -> (i32)` |
| 357 | `lVyj.bjUx` | func | `(i32 i32) -> ()` |
| 358 | `lVyj.cU6v` | func | `(i32) -> (i32)` |
| 359 | `lVyj.A55y` | func | `(i32) -> (i32)` |
| 360 | `lVyj.qu3d` | func | `(i32) -> (i32)` |
| 361 | `lVyj.o1sO` | func | `(i32) -> (i32)` |
| 362 | `lVyj.vZ0i` | func | `(i32) -> (i32)` |
| 363 | `lVyj.UmOg` | func | `(i32 i32) -> ()` |
| 364 | `lVyj.rHwo` | func | `(i32 i32) -> ()` |
| 365 | `lVyj.FJ60` | func | `(i32 i32) -> ()` |
| 366 | `lVyj.brk7` | func | `(i32 i32) -> ()` |
| 367 | `lVyj.ZGoQ` | func | `(i32 i32) -> ()` |
| 368 | `lVyj.zCFB` | func | `(i32 i32) -> ()` |
| 369 | `lVyj.mC4i` | func | `(i32 i32) -> ()` |
| 370 | `lVyj.PKp1` | func | `(i32 i32 i32) -> ()` |
| 371 | `lVyj.HV1a` | func | `(i32 i32) -> ()` |
| 372 | `lVyj.Mvq0` | func | `(i32 i32) -> (i32)` |
| 373 | `lVyj.a6dH` | func | `(i32) -> (i32)` |
| 374 | `lVyj.lto4` | func | `(i32) -> (i32)` |
| 375 | `lVyj.dYmS` | func | `(i32 i32) -> ()` |
| 376 | `lVyj.U54F` | func | `(i32) -> (i32)` |
| 377 | `lVyj.RWxy` | func | `(i32 f64 f64) -> (i32)` |
| 378 | `lVyj.L2PG` | func | `(i32 i32 i32) -> (i32)` |
| 379 | `lVyj.sMNK` | func | `(i32 i32) -> ()` |
| 380 | `lVyj.hVnr` | func | `(i32) -> (i32)` |
| 381 | `lVyj.Lpmg` | func | `(i32) -> (i32)` |
| 382 | `lVyj.KfxA` | func | `(i32) -> (i32)` |
| 383 | `lVyj.v1ad` | func | `(i32) -> (i32)` |
| 384 | `lVyj.HRqF` | func | `(i32) -> (i32)` |
| 385 | `lVyj.xy2V` | func | `(i32) -> (i32)` |
| 386 | `lVyj.CDlv` | func | `(i32 i32) -> ()` |
| 387 | `lVyj.qVMi` | func | `(i32 i32) -> (i32)` |
| 388 | `lVyj.gTXt` | func | `(i32 i32) -> (i32)` |
| 389 | `lVyj.Kg7W` | func | `(i32 i32) -> (i32)` |
| 390 | `lVyj.HbAg` | func | `(i32 i32) -> (i32)` |
| 391 | `lVyj.BykN` | func | `(i32 i32) -> (i32)` |
| 392 | `lVyj.HKpH` | func | `(i32 i32) -> (i32)` |
| 393 | `lVyj.TqSm` | func | `(f64) -> (i32)` |
| 394 | `lVyj.Ttkh` | func | `(i32 i32) -> (i32)` |
| 395 | `lVyj.RABQ` | func | `(i32 i32) -> (i32)` |

## Exports

172 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `cj1u` | func | 3353 | `(i32 i32) -> (i32 i32)` |
| `uW3m` | func | 736 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `sMYA` | func | 2275 | `(i32 f64 f64 f64) -> (i32)` |
| `QcEN` | func | 2124 | `(i32) -> ()` |
| `C0mA` | func | 2067 | `(i32 i32 i32 i32) -> (i32)` |
| `l16s` | func | 3351 | `(i32 i32) -> (i32 i32)` |
| `fehK` | func | 1736 | `(i32 i32 i32) -> (i32)` |
| `eYGb` | func | 2170 | `(i32) -> (i32)` |
| `dw1z` | func | 1804 | `(i32 f64 f64 f64) -> (i32)` |
| `GXpO` | func | 1284 | `(i32 i32) -> (i32)` |
| `HzDC` | func | 1657 | `(i32 i32 i32 i32) -> ()` |
| `fhnh` | func | 2049 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `e6FR` | func | 2803 | `(i32) -> (i32)` |
| `VefT` | func | 2396 | `(i32 i32) -> (i32)` |
| `BffJ` | func | 1723 | `(i32 i32) -> (i32)` |
| `ms0l` | func | 1064 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `ZKHS` | func | 1029 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `p8Wk` | func | 2802 | `(i32) -> (i32)` |
| `MCpH` | func | 2117 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `H55n` | func | 3482 | `(i32) -> ()` |
| `x8ni` | func | 3156 | `(i32) -> (i32)` |
| `zpiv` | func | 1481 | `(i32 i32) -> (i32)` |
| `lERW` | func | 2868 | `(i32) -> ()` |
| `v3CK` | func | 2436 | `(i32 i32) -> (i32)` |
| `MDrd` | func | 2712 | `(i32) -> (i32)` |
| `yAqj` | func | 3349 | `(i32 i32) -> (i32 i32)` |
| `W5wm` | func | 2610 | `(i32 i32) -> (i32)` |
| `nknI` | func | 1395 | `(i32 i32 i32 i32) -> (i32)` |
| `OPer` | func | 1871 | `(i32) -> ()` |
| `Yzf4` | func | 3109 | `(i32) -> (i32)` |
| `NuOx` | func | 1030 | `(i32 i32) -> (i32)` |
| `PMya` | func | 3364 | `(i32) -> (i32 i32)` |
| `pgl7` | func | 2762 | `(i32) -> (i32)` |
| `XPwm` | func | 2768 | `(i32) -> (i32)` |
| `nTG7` | func | 2783 | `(i32) -> (i32)` |
| `arb7` | func | 1841 | `(i32 i32 i32 i32) -> (i32)` |
| `X3HE` | func | 1954 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `w6Ko` | func | 2793 | `(i32) -> (i32)` |
| `Uy4d` | func | 2761 | `(i32) -> (f64)` |
| `qeYo` | func | 879 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `WR25` | func | 2765 | `(i32) -> (i32)` |
| `xK7d` | func | 1574 | `(i32 f64 f64) -> (i32)` |
| `Q0z3` | func | 1788 | `(i32 i32) -> (i32)` |
| `bBpc` | func | 3367 | `(i32) -> (i32 i32)` |
| `SkZO` | func | 3404 | `(i32 i32 i32 i32) -> ()` |
| `hZRT` | func | 809 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `memory` | memory | 0 | `` |
| `HLQF` | func | 989 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `qFsT` | func | 1633 | `() -> (i32)` |
| `ef5L` | func | 2853 | `() -> (i32)` |
| `qjY3` | func | 2634 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64 i32 i32 f64 f64) -> (i32)` |
| `KLGA` | func | 2748 | `(i32) -> (i32)` |
| `l4YM` | func | 1573 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `NmPw` | func | 2519 | `(i32 i32) -> ()` |
| `liVh` | func | 2385 | `(i32 f64) -> (i32)` |
| `fZW3` | func | 1521 | `(i32 i32 i32) -> (i32)` |
| `KkUH` | func | 840 | `(i32 i32) -> (i32)` |
| `YYRs` | func | 3290 | `() -> ()` |
| `W3VY` | func | 3341 | `(i32 i32 i32) -> (i32 i32)` |
| `z2CF` | func | 876 | `(i32) -> (i32)` |
| `Bvhz` | func | 893 | `(i32 i32 i32) -> (i32)` |
| `fRbl` | func | 1394 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `LuDb` | func | 1678 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `vU7a` | func | 3317 | `(i32 i32 i32 i32) -> (i32)` |
| `tOO8` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `uiIF` | func | 3535 | `(i32) -> ()` |
| `OsFe` | func | 1445 | `(i32 i32 i32) -> ()` |
| `kcMM` | func | 2747 | `(i32 i32) -> ()` |
| `bfUn` | func | 1508 | `(i32 i32) -> (i32)` |
| `Ai3n` | func | 1976 | `(i32 i32) -> (i32)` |
| `DwP7` | func | 1579 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `nRTd` | func | 2784 | `(i32) -> (i32)` |
| `YfTD` | func | 3365 | `(i32) -> (i32 i32)` |
| `mqxj` | func | 2889 | `() -> (i32)` |
| `q4TH` | func | 2032 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `LGni` | func | 3380 | `() -> (i32 i32)` |
| `zu84` | func | 3415 | `(i32 i32 i32) -> ()` |
| `V8NS` | func | 3442 | `() -> (i32)` |
| `NLJ5` | func | 2691 | `(i32) -> (i32)` |
| `PeIB` | func | 2832 | `(i32 i32) -> ()` |
| `S4QR` | func | 3310 | `(i32 i32) -> (i32)` |
| `z7aY` | func | 796 | `(i32 i32) -> (i32)` |
| `Q65c` | func | 3473 | `(i32 i32 i32) -> ()` |
| `rquK` | func | 2767 | `(i32) -> (i32)` |
| `fvoz` | func | 1800 | `(i32 i32) -> ()` |
| `ym2M` | func | 3352 | `(i32 i32) -> (i32 i32)` |
| `IS0h` | func | 2779 | `(i32 i32) -> ()` |
| `HZAn` | func | 2764 | `(i32) -> (i32)` |
| `pSCY` | global | 2 | `` |
| `f4ve` | func | 1285 | `(i32 i32) -> ()` |
| `FyM1` | func | 2293 | `(i32 i32) -> ()` |
| `SGzr` | func | 1496 | `(i32) -> ()` |
| `dzPm` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `cKUz` | func | 3131 | `(i32) -> ()` |
| `Tozy` | func | 3363 | `(i32) -> (i32 i32)` |
| `jpwq` | func | 1350 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `UOGO` | func | 3083 | `(i32) -> (i32)` |
| `CYQh` | func | 3092 | `(i32) -> (i32)` |
| `pJsw` | func | 1962 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `kcsd` | func | 2042 | `() -> (i32)` |
| `Dvl9` | func | 1690 | `(i32 i32) -> (i32)` |
| `Cyj3` | func | 2461 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `SkLl` | func | 2804 | `(i32) -> (i32)` |
| `OIpu` | func | 3381 | `() -> (i32 i32)` |
| `gSUB` | func | 2191 | `(i32 i32 i32 i32) -> ()` |
| `KOXV` | func | 2794 | `(i32 i32) -> (i32)` |
| `Hu7s` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `iCs9` | func | 1705 | `(i32 i32) -> (i32)` |
| `EKam` | func | 2763 | `(i32) -> (i32)` |
| `zbui` | func | 2609 | `(i32 i32) -> (i32)` |
| `Sauh` | func | 3366 | `(i32) -> (i32 i32)` |
| `Syrr` | global | 1 | `` |
| `gjtX` | func | 2585 | `(i32 i32 i32 i32) -> ()` |
| `fYdk` | func | 2662 | `(i32 i32 i32 i32) -> (i32)` |
| `YlO9` | func | 692 | `(i32 i32 i32) -> (i32)` |
| `a408` | func | 2099 | `(i32 i32) -> ()` |
| `BbIv` | func | 3323 | `(i32 i32) -> ()` |
| `S3w4` | func | 3120 | `(i32) -> (i32)` |
| `Kj76` | func | 2520 | `(i32 f64) -> (i32)` |
| `OWF1` | func | 2786 | `(i32) -> (i32)` |
| `aUKb` | func | 1725 | `(i32 f64) -> (f64)` |
| `J1Xe` | func | 546 | `(i32 f64 i32) -> (i32)` |
| `aYuK` | func | 3379 | `() -> (i32 i32)` |
| `F03o` | func | 2258 | `(i32 f64) -> (i32)` |
| `gvTj` | func | 3571 | `(i32) -> ()` |
| `DKtW` | func | 3355 | `(i32 i32) -> (i32 i32)` |
| `xUIL` | func | 3561 | `() -> (i32)` |
| `lSbg` | func | 2608 | `(i32 i32) -> (i32)` |
| `m0Pd` | func | 2975 | `(i32 i32) -> ()` |
| `eqQO` | func | 1422 | `(i32 i32) -> (i32)` |
| `wX1f` | func | 1625 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `VrKX` | func | 2785 | `(i32 i32) -> ()` |
| `NIV3` | func | 2111 | `(i32 i32) -> (i32)` |
| `dWoi` | func | 2960 | `(i32 i32) -> ()` |
| `lKzc` | func | 2780 | `(i32) -> ()` |
| `BIMo` | func | 1637 | `(i32) -> (i32)` |
| `X2na` | func | 2190 | `(i32) -> (i32)` |
| `Uamd` | func | 2852 | `(i32) -> ()` |
| `Qprs` | func | 2795 | `(i32 i32) -> (i32)` |
| `ZbTc` | func | 2550 | `(i32 i32) -> ()` |
| `r5Kp` | func | 3413 | `(i32 i32 i32) -> (i32)` |
| `wFwR` | func | 3362 | `(i32) -> (i32 i32)` |
| `wT5h` | func | 2769 | `(i32) -> (i32)` |
| `Ig3m` | func | 3530 | `() -> (f64)` |
| `NVJ7` | func | 3342 | `(i32 i32 i32) -> (i32 i32)` |
| `D3ej` | func | 1722 | `(i32 i32) -> (i32)` |
| `ZvhY` | func | 2318 | `(i32 i32) -> (i32)` |
| `JDkH` | func | 1051 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `QZb2` | func | 3560 | `() -> (i32)` |
| `YJVL` | func | 1757 | `(i32 i32 i32 i32) -> (i32)` |
| `jJah` | func | 3534 | `(i32) -> (i32)` |
| `DgEz` | func | 1601 | `(i32 i32) -> (i32)` |
| `UycG` | func | 3556 | `(f64) -> (f64)` |
| `hoK3` | func | 2092 | `(i32 i32 f64 f64 f64) -> ()` |
| `sBHF` | func | 1461 | `(i32) -> (i32)` |
| `LkOZ` | func | 1683 | `(i32 i32 i32 i32) -> (i32)` |
| `E26x` | func | 1469 | `(i32) -> (i32)` |
| `QZVg` | func | 3484 | `() -> ()` |
| `j3Up` | func | 2607 | `(i32 i32) -> (i32)` |
| `k6h4` | func | 3354 | `(i32 i32) -> (i32 i32)` |
| `Gbfa` | func | 2648 | `(i32 i32) -> (i32)` |
| `ASBP` | func | 873 | `(i32 i32 i32 i32) -> (i32)` |
| `RN5g` | func | 2888 | `(i32 i32) -> ()` |
| `xZDF` | func | 1441 | `(i32 i32 i32) -> (i32)` |
| `bPtB` | func | 2766 | `(i32) -> (i32)` |
| `tKJm` | func | 2364 | `(i32) -> (i32)` |
| `xSzR` | func | 1400 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `HcRV` | func | 2770 | `(i32) -> (i32)` |
| `el7A` | func | 750 | `(i32 i32) -> (i32)` |
| `Rkvv` | func | 1912 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `H628` | func | 3350 | `(i32 i32) -> (i32 i32)` |
| `MtT2` | func | 2229 | `(i32 i32) -> ()` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 863 · max 863
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2298144, `i32` = i32.const 2298772

## Functions

- 3,178 bodies · 4,433,064 code bytes · avg 1.4 KB
- instruction scan: 3,178 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 175 |
| <= 64 bytes | 113 |
| <= 128 bytes | 289 |
| <= 256 bytes | 415 |
| <= 512 bytes | 735 |
| <= 1024 bytes | 631 |
| <= 2048 bytes | 453 |
| <= 4096 bytes | 192 |
| <= 8192 bytes | 105 |
| <= 16384 bytes | 33 |
| > 16384 bytes | 37 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32) -> ()` | 162 | 122,731 | 58,968 | local.get×16784, i32.const×6990, i32.add×3397, local.set×3352, i32.load×3127 |
| 1 | `(i32 i32 i32 i32) -> ()` | 207 | 197,054 | 89,499 | local.get×26367, i32.const×9950, i32.load×5653, local.set×4918, local.tee×4606 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 176 | 88,001 | 39,123 | local.get×11907, i32.const×4935, local.set×2150, i32.load×1868, i32.add×1828 |
| 3 | `(i32 i32) -> ()` | 105 | 36,507 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,744 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32 i32) -> ()` | 66 | 33,386 | 14,825 | local.get×4286, i32.const×2023, i32.load×927, i32.add×674, local.tee×655 |
| 7 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 8 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 9 | `(i32 i32 i32 i32 i32 i32) -> ()` | 169 | 23,743 | 11,209 | local.get×3269, i32.const×1368, local.set×656, br_if×494, i32.load×486 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 12 | `(i32 i32 i32 i32) -> ()` | 105 | 26,392 | 12,764 | local.get×3784, i32.const×1615, local.set×985, i32.add×682, i32.load×663 |
| 14 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 20 | `(i32 i32 i64 i32 i32 i64 i32 i32) -> ()` | 109 | 22,468 | 8,478 | local.get×3151, i32.const×1021, i64.store×881, i32.store×704, i64.const×516 |
| 21 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 24 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 25 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,318 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,804 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 48 | `(i32 i32 i32 i32 i32) -> ()` | 80 | 27,920 | 13,103 | local.get×3731, i32.const×1900, i32.add×766, local.set×728, end×584 |
| 54 | `(i32 i32 i32 i32) -> (i32)` | 171 | 24,353 | 10,826 | local.get×3280, i32.const×1098, local.set×617, i32.load×541, br_if×489 |
| 73 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 217 | `(i32 i32) -> ()` | 10 | 32,283 | 15,580 | local.get×5508, i32.load×1508, i32.const×1186, end×982, i32.add×885 |
| 239 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 778 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1055 | `(i32 i32) -> (i32)` | 43 | 22,263 | 8,531 | local.get×2719, i32.const×970, i64.store×647, i32.load×411, local.set×391 |
| 1715 | `(i32 i32) -> (i32)` | 179 | 53,758 | 19,435 | local.get×6476, i32.const×2531, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2145 | `(i32 i32) -> ()` | 111 | 39,748 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2826 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 3123 | `(i32 i32 i32 i32) -> ()` | 137 | 31,668 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3143 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;<=>?=>?<@ABCDEFGHIJKIJKH456789:;
vs_mesh_00000020801vs_mesh_00000021801vs_mesh_00000040000vs_mesh_00000040011vs_mesh_00000040030vs_mesh_00000040042vs_mesh_00000040142vs_mesh_000000403c2vs_mesh_00000040801vs_mesh_00000041801vs_mesh_00
alliumaspen_saplingattached_banana_stemattached_banana_stem_wrapperattached_melon_stemattached_melon_stem_wrapperautumn_fernazure_bluetbanana_stembeetroot_plant_stage0beetroot_plant_stage1beetroot_pla
````````````````````````````````^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZYYYYYYYY
fs_mesh_0040d000053_l7fs_mesh_0040d040073_l3fs_mesh_0040d040073_l7fs_mesh_0040d0b0053_l1fs_mesh_0040d0b0073_l1fs_mesh_0042d040072_l3fs_mesh_0044b0b0073fs_mesh_0044d000053_l3fs_mesh_0044d000053_l7fs_me
ue:keydownkeyupmousedownmouseuptouchstarttouchendotherMouse1Mouse2Mouse3Alt+Left ClickF2F4F5F8F9Digit0Digit1Digit2Digit3Digit4Digit5Digit6Digit7Digit8Digit9KeyQKeyWKeyEKeyRKeyTKeyYKeyUKeyIKeyOKeyPKeyA
0x | SHADER_FLOAT32_ATOMICTEXTURE_FORMAT_16BIT_NORMTEXTURE_COMPRESSION_ASTC_HDRTEXTURE_ADAPTER_SPECIFIC_FORMAT_FEATURESPIPELINE_STATISTICS_QUERYTIMESTAMP_QUERY_INSIDE_ENCODERSTIMESTAMP_QUERY_INSIDE_PA
targetcolourmaxUpSpeedforceinclinationazimuthmieCoefficientmieDirectionalGsunPositionupvertexTintxCameraOffsetzCameraOffsetditheringinfiniteDistanceuseSunPositionrgba(transparentaliceblueantiquewhitea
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
| `local.get` | 593,336 |
| `i32.const` | 249,316 |
| `local.tee` | 108,430 |
| `local.set` | 104,239 |
| `i32.load` | 100,902 |
| `i32.add` | 94,768 |
| `end` | 86,523 |
| `br_if` | 69,388 |
| `i32.store` | 50,966 |
| `block` | 40,416 |
| `i64.store` | 36,769 |
| `i64.const` | 34,885 |
| `if` | 33,374 |
| `call` | 33,357 |
| `i64.load` | 27,290 |
| `i32.sub` | 26,298 |
| `br` | 25,358 |
| `i32.eqz` | 20,913 |
| `select` | 18,482 |
| `i32.and` | 17,976 |
| `i32.shl` | 17,576 |
| `i32.load8_u` | 17,336 |
| `i32.ne` | 17,099 |
| `i32.eq` | 15,025 |
| `i32.store8` | 14,600 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,178/3,178 (degraded: 0)
