# WASM module: `bloxd_wasm_webgl1_bg`

> environment **staging.bloxd.io** · build `31brog.767ccb17` · analyzed 2026-12-02T03:48:32+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_webgl1_bg.2976613995ca7dba2272.wasm
> 5,165,270 bytes (4.9 MB) · sha256 `4265a117e891996e…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- name-section module id `71f64d8ad716e2e1.11045` → `077dfcc637a25db2.11045` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/169 names kept (identifier names are randomly assigned per build; compare signatures instead)

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 3,034 / 287 |
| Exports / imports | 169 / 288 |
| Code bytes (function bodies) | 4,296,824 (4.1 MB) |
| Total local variables | 33,082 |
| Instructions (scanable bodies) | 2,016,584 |
| Data segments / bytes | 3,846 / 820,690 |
| Element segments / entries | 1 / 752 |
| Memories / tables / globals | 0 / 1 / 3 |
| name-section module id | `077dfcc637a25db2.11045` |
| Sections | 11 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 1,560 | 183 |
| 2 | import | 3,462 | 288 |
| 3 | function | 3,091 | 3034 |
| 4 | table | 7 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 1,353 | 169 |
| 9 | element | 1,511 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 4,302,414 | 3034 |
| 11 | data | 851,775 | 3846 |
| 0 | custom:name | 30 | — |

## Types

183 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

288 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `ZjFW.xdG6` | memory | `[128..14648]` |
| 0 | `ZjFW.UbxR` | func | `(i32) -> (f64)` |
| 1 | `ZjFW.ohOx` | func | `() -> (i32)` |
| 2 | `ZjFW.IXQX` | func | `(i32 i32 i32) -> (i32)` |
| 3 | `ZjFW.nQtU` | func | `(i32) -> ()` |
| 4 | `ZjFW.fdHm` | func | `(i32 i32) -> (i32)` |
| 5 | `ZjFW.W6iS` | func | `(i32) -> (i32)` |
| 6 | `ZjFW.YGyG` | func | `(i32 i32 i32) -> (i32)` |
| 7 | `ZjFW.TKAR` | func | `(i32 i32 i32 i32) -> (i32)` |
| 8 | `ZjFW.bF1r` | func | `(i32) -> (i32)` |
| 9 | `ZjFW.tkW7` | func | `(i32 i32) -> ()` |
| 10 | `ZjFW.ItYL` | func | `(i32 i32) -> ()` |
| 11 | `ZjFW.LIBS` | func | `(i32 i32 i32 i32) -> (i32)` |
| 12 | `ZjFW.fefg` | func | `(i32 i32) -> (i32)` |
| 13 | `ZjFW.qrav` | func | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| 14 | `ZjFW.mTJU` | func | `(i32) -> (i32)` |
| 15 | `ZjFW.cEZc` | func | `(i32 i32) -> (i32)` |
| 16 | `ZjFW.R8af` | func | `(i32 i32) -> (i32)` |
| 17 | `ZjFW.KTbr` | func | `(i32 i32) -> ()` |
| 18 | `ZjFW.fCmI` | func | `(i32) -> (i32)` |
| 19 | `ZjFW.onbl` | func | `(i32) -> (i32)` |
| 20 | `ZjFW.DNDv` | func | `(i32) -> (i32)` |
| 21 | `ZjFW.YbMF` | func | `(i32) -> ()` |
| 22 | `ZjFW.GznU` | func | `(i32 i32) -> ()` |
| 23 | `ZjFW.d2de` | func | `(i32 i32) -> ()` |
| 24 | `ZjFW.Ahs6` | func | `(i32 i32) -> (i32)` |
| 25 | `ZjFW.DfQh` | func | `(i32 i32) -> ()` |
| 26 | `ZjFW.J9Ud` | func | `(i32 i32) -> (i32)` |
| 27 | `ZjFW.HNJu` | func | `(i32 i32 i32) -> (i32)` |
| 28 | `ZjFW.NXD2` | func | `(i32) -> (i32)` |
| 29 | `ZjFW.s7x4` | func | `() -> (f64)` |
| 30 | `ZjFW.XZrp` | func | `(i32 i32) -> ()` |
| 31 | `ZjFW.yNjW` | func | `(i32) -> (i32)` |
| 32 | `ZjFW.A9Vb` | func | `(i32) -> (i32)` |
| 33 | `ZjFW.FJty` | func | `(i32) -> ()` |
| 34 | `ZjFW.lMJX` | func | `(i32 i32 i32) -> (i32)` |
| 35 | `ZjFW.VDOa` | func | `(i32) -> (i32)` |
| 36 | `ZjFW.cnxk` | func | `(i32) -> (i32)` |
| 37 | `ZjFW.OdKZ` | func | `(i32) -> (i32)` |
| 38 | `ZjFW.TR3C` | func | `(i32 i32) -> (i32)` |
| 39 | `ZjFW.LEKe` | func | `(i32 i32 i32 i32) -> ()` |
| 40 | `ZjFW.C2Wq` | func | `(i32) -> (i32)` |
| 41 | `ZjFW.szU1` | func | `(i32 i32) -> ()` |
| 42 | `ZjFW.V7ir` | func | `(i32 i32) -> (i32)` |
| 43 | `ZjFW.rRJy` | func | `(i32 i32 i32 i32) -> ()` |
| 44 | `ZjFW.Q12e` | func | `(i32) -> (i32)` |
| 45 | `ZjFW.k68r` | func | `(i32 i32 i32 i32) -> ()` |
| 46 | `ZjFW.oK82` | func | `(i32) -> (i32)` |
| 47 | `ZjFW.udgj` | func | `(i32 i32 i32) -> (i32)` |
| 48 | `ZjFW.Sdzp` | func | `(i32 f64 f64 f64 f64) -> ()` |
| 49 | `ZjFW.o4gl` | func | `(i32 i32 f64 f64 f64 f64 f64 f64 f64 f64) -> ()` |
| 50 | `ZjFW.NRyY` | func | `(i32) -> (i32)` |
| 51 | `ZjFW.OeG9` | func | `(i32 i32 i32 i32) -> (i32)` |
| 52 | `ZjFW.igEz` | func | `(i32 i32 i32) -> ()` |
| 53 | `ZjFW.ExJE` | func | `(i32 i32 i32) -> ()` |
| 54 | `ZjFW.bKFu` | func | `(i32 i32 i32) -> ()` |
| 55 | `ZjFW.pJae` | func | `(i32 i32) -> ()` |
| 56 | `ZjFW.oFMK` | func | `(i32 i32) -> ()` |
| 57 | `ZjFW.jJRc` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 58 | `ZjFW.ioaT` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 59 | `ZjFW.Dssz` | func | `(i32 f32 f32) -> ()` |
| 60 | `ZjFW.ULWs` | func | `(i32 f32 f32) -> ()` |
| 61 | `ZjFW.Fi6x` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 62 | `ZjFW.nIn3` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 63 | `ZjFW.CWMa` | func | `(i32 i32 i32 i32) -> ()` |
| 64 | `ZjFW.ffFE` | func | `(i32 i32 i32 i32) -> ()` |
| 65 | `ZjFW.Awu4` | func | `(i32 i32 i32) -> ()` |
| 66 | `ZjFW.VjAR` | func | `(i32 i32 i32) -> ()` |
| 67 | `ZjFW.JP1a` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 68 | `ZjFW.arnl` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 69 | `ZjFW.EQVQ` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 70 | `ZjFW.pipz` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 71 | `ZjFW.uKjs` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 72 | `ZjFW.KvaF` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 73 | `ZjFW.zQRX` | func | `(i32) -> (i32)` |
| 74 | `ZjFW.oNyh` | func | `(i32) -> ()` |
| 75 | `ZjFW.lBMB` | func | `(i32) -> (i32)` |
| 76 | `ZjFW.Jbca` | func | `(i32 i32) -> (i32)` |
| 77 | `ZjFW.ahfd` | func | `(i32 i32 i32) -> (i32)` |
| 78 | `ZjFW.WwWS` | func | `(i32 i32 i32) -> ()` |
| 79 | `ZjFW.Vm9p` | func | `(i32 i32 i32 i32) -> (i32)` |
| 80 | `ZjFW.NcHF` | func | `() -> (f64)` |
| 81 | `ZjFW.XHkU` | func | `() -> (f64)` |
| 82 | `ZjFW.Y6Hs` | func | `(i32 i32) -> ()` |
| 83 | `ZjFW.lN74` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| 84 | `ZjFW.f9QM` | func | `(i32 i32 i32) -> ()` |
| 85 | `ZjFW.Rcic` | func | `(i32 i32 i32) -> ()` |
| 86 | `ZjFW.O37n` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 87 | `ZjFW.MXlA` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 88 | `ZjFW.syDy` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 89 | `ZjFW.Rk2x` | func | `(i32 i32) -> ()` |
| 90 | `ZjFW.p232` | func | `(i32 i32) -> ()` |
| 91 | `ZjFW.PTZZ` | func | `(i32) -> (i32)` |
| 92 | `ZjFW.CZdq` | func | `(i32 i32) -> ()` |
| 93 | `ZjFW.O0w5` | func | `(i32 i32) -> ()` |
| 94 | `ZjFW.f8Sy` | func | `(i32 i32 i32) -> ()` |
| 95 | `ZjFW.vd8q` | func | `(i32 i32 i32) -> ()` |
| 96 | `ZjFW.CzY6` | func | `(i32) -> (i32)` |
| 97 | `ZjFW.UBLt` | func | `(i32) -> (i32)` |
| 98 | `ZjFW.gqQN` | func | `(i32 i32) -> (i32)` |
| 99 | `ZjFW.aeVZ` | func | `(i32 i32) -> (i32)` |
| 100 | `ZjFW.x69r` | func | `(i32 i32) -> ()` |
| 101 | `ZjFW.Pdni` | func | `(i32 i32) -> ()` |
| 102 | `ZjFW.fI55` | func | `(i32 i32 i32) -> ()` |
| 103 | `ZjFW.bo9U` | func | `(i32 i32 i32) -> ()` |
| 104 | `ZjFW.rrdr` | func | `(i32 i32 i32 i32) -> ()` |
| 105 | `ZjFW.wsuV` | func | `(i32 i32 i32 i32) -> ()` |
| 106 | `ZjFW.vWlZ` | func | `(i32 i32 f32) -> ()` |
| 107 | `ZjFW.ZkLl` | func | `(i32 i32 f32) -> ()` |
| 108 | `ZjFW.gF49` | func | `(i32 i32 i32) -> ()` |
| 109 | `ZjFW.WUNk` | func | `(i32 i32 i32) -> ()` |
| 110 | `ZjFW.OP5J` | func | `(i32 i32 i32) -> ()` |
| 111 | `ZjFW.JWxJ` | func | `(i32 i32 f32 f32) -> ()` |
| 112 | `ZjFW.u1r3` | func | `(i32 i32 f32 f32) -> ()` |
| 113 | `ZjFW.fAdP` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 114 | `ZjFW.dNYg` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 115 | `ZjFW.a3r7` | func | `(i32 i32) -> ()` |
| 116 | `ZjFW.JWJV` | func | `(i32 i32) -> ()` |
| 117 | `ZjFW.ncLf` | func | `(i32 i32) -> ()` |
| 118 | `ZjFW.Lczq` | func | `(i32 i32) -> ()` |
| 119 | `ZjFW.jstG` | func | `(i32) -> (i32)` |
| 120 | `ZjFW.e5ZT` | func | `(i32) -> (i32)` |
| 121 | `ZjFW.nvfM` | func | `(i32) -> (i32)` |
| 122 | `ZjFW.ftcT` | func | `(i32) -> (i32)` |
| 123 | `ZjFW.jrl5` | func | `(i32 i32) -> ()` |
| 124 | `ZjFW.L5eX` | func | `(i32 i32) -> ()` |
| 125 | `ZjFW.lxoM` | func | `(i32 i32) -> ()` |
| 126 | `ZjFW.SObp` | func | `(i32 i32) -> ()` |
| 127 | `ZjFW.I3TJ` | func | `(i32 i32) -> ()` |
| 128 | `ZjFW.ojGI` | func | `(i32 i32) -> ()` |
| 129 | `ZjFW.WmNw` | func | `(i32 i32) -> (i32)` |
| 130 | `ZjFW.zBX9` | func | `(i32 i32) -> (i32)` |
| 131 | `ZjFW.ffrJ` | func | `(i32 i32 i32 i32) -> ()` |
| 132 | `ZjFW.n4mn` | func | `(i32 i32 i32 i32) -> ()` |
| 133 | `ZjFW.dTU8` | func | `(i32 i32) -> ()` |
| 134 | `ZjFW.vw9O` | func | `(i32 i32) -> ()` |
| 135 | `ZjFW.rXwy` | func | `(i32) -> (i32)` |
| 136 | `ZjFW.jgss` | func | `(i32) -> (i32)` |
| 137 | `ZjFW.t5nr` | func | `(i32) -> (i32)` |
| 138 | `ZjFW.IxMW` | func | `(i32 i32) -> ()` |
| 139 | `ZjFW.H40H` | func | `(i32 i32) -> ()` |
| 140 | `ZjFW.LAwD` | func | `(i32 i32 i32) -> ()` |
| 141 | `ZjFW.vdMn` | func | `(i32 i32 i32) -> ()` |
| 142 | `ZjFW.EvWA` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 143 | `ZjFW.CbFt` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 144 | `ZjFW.iARW` | func | `(i32 i32 i32) -> ()` |
| 145 | `ZjFW.bfjL` | func | `(i32 i32 i32) -> ()` |
| 146 | `ZjFW.GMiZ` | func | `(i32 i32 i32 i32) -> (i32)` |
| 147 | `ZjFW.bbCN` | func | `(i32 i32 i32 i32) -> (i32)` |
| 148 | `ZjFW.Rf7h` | func | `(i32 i32 i32) -> ()` |
| 149 | `ZjFW.wzqV` | func | `(i32 i32 i32) -> ()` |
| 150 | `ZjFW.SrRn` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 151 | `ZjFW.EywB` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 152 | `ZjFW.YHQU` | func | `(i32 i32 i32) -> (i32)` |
| 153 | `ZjFW.uyS3` | func | `(i32 i32 i32) -> (i32)` |
| 154 | `ZjFW.DVnC` | func | `(i32 i32 i32) -> (i32)` |
| 155 | `ZjFW.TPkr` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 156 | `ZjFW.F87j` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 157 | `ZjFW.Wobb` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 158 | `ZjFW.f0BY` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 159 | `ZjFW.PMPz` | func | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 160 | `ZjFW.V9W4` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 161 | `ZjFW.burD` | func | `(i32) -> (i32)` |
| 162 | `ZjFW.nlwh` | func | `(i32) -> (i32)` |
| 163 | `ZjFW.WTxX` | func | `(i32) -> (i32)` |
| 164 | `ZjFW.ir3p` | func | `() -> (i32)` |
| 165 | `ZjFW.CrNE` | func | `() -> (i32)` |
| 166 | `ZjFW.dkqz` | func | `() -> (i32)` |
| 167 | `ZjFW.vXtM` | func | `() -> (i32)` |
| 168 | `ZjFW.R9ox` | func | `(i32 i32) -> (i32)` |
| 169 | `ZjFW.RKg3` | func | `(i32) -> ()` |
| 170 | `ZjFW.JuCK` | func | `(i32) -> (i32)` |
| 171 | `ZjFW.UR4c` | func | `(i32) -> (i32)` |
| 172 | `ZjFW.zBob` | func | `(i32 i32) -> ()` |
| 173 | `ZjFW.kTgP` | func | `(i32) -> (i32)` |
| 174 | `ZjFW.VV3N` | func | `(i32 i32) -> ()` |
| 175 | `ZjFW.c7lg` | func | `(i32) -> (i32)` |
| 176 | `ZjFW.u7c3` | func | `(i32) -> (i32)` |
| 177 | `ZjFW.aVsn` | func | `(i32) -> ()` |
| 178 | `ZjFW.C1FT` | func | `(i32 i32 i32) -> (i32)` |
| 179 | `ZjFW.Sjd1` | func | `(i32) -> (i32)` |
| 180 | `ZjFW.hCuT` | func | `(i32) -> (i32)` |
| 181 | `ZjFW.Do7w` | func | `(i32 i32) -> (i32)` |
| 182 | `ZjFW.EAn2` | func | `(i32 i32 i32) -> (i32)` |
| 183 | `ZjFW.krLB` | func | `(i32 i32 i32) -> (i32)` |
| 184 | `ZjFW.BH3r` | func | `(i32) -> (i32)` |
| 185 | `ZjFW.DLaj` | func | `(i32) -> (i32)` |
| 186 | `ZjFW.oQ0O` | func | `(i32) -> (i32)` |
| 187 | `ZjFW.LyLt` | func | `(i32 i32 i32 i32) -> ()` |
| 188 | `ZjFW.WGv1` | func | `(i32 i32 i32 i32) -> ()` |
| 189 | `ZjFW.cOCv` | func | `(i32 i32) -> ()` |
| 190 | `ZjFW.yag3` | func | `(i32 i32 i32) -> ()` |
| 191 | `ZjFW.DoHi` | func | `(i32 i32) -> ()` |
| 192 | `ZjFW.Oh7d` | func | `(i32 i32 i32) -> ()` |
| 193 | `ZjFW.WbV3` | func | `(i32 i32) -> ()` |
| 194 | `ZjFW.fUkm` | func | `(i32 i32) -> ()` |
| 195 | `ZjFW.sE8K` | func | `(i32) -> (i32)` |
| 196 | `ZjFW.UfKm` | func | `(i32 i32) -> (i32)` |
| 197 | `ZjFW.w0pn` | func | `(i32) -> ()` |
| 198 | `ZjFW.pPB1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 199 | `ZjFW.x2bO` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 200 | `ZjFW.e989` | func | `(i32 i32) -> ()` |
| 201 | `ZjFW.nmoZ` | func | `(i32 i32) -> ()` |
| 202 | `ZjFW.HhUJ` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 203 | `ZjFW.aHBl` | func | `(i32 f32 f32 f32 f32) -> ()` |
| 204 | `ZjFW.RhtT` | func | `(i32 f32) -> ()` |
| 205 | `ZjFW.srtt` | func | `(i32 f32) -> ()` |
| 206 | `ZjFW.KO5G` | func | `(i32 i32) -> ()` |
| 207 | `ZjFW.hbyW` | func | `(i32 i32) -> ()` |
| 208 | `ZjFW.I0ku` | func | `(i32) -> (i32)` |
| 209 | `ZjFW.Nojs` | func | `(i32) -> (i32)` |
| 210 | `ZjFW.S2Hn` | func | `(i32) -> (i32)` |
| 211 | `ZjFW.Zmd8` | func | `(i32) -> (i32)` |
| 212 | `ZjFW.Ml2n` | func | `(i32 i32 i32) -> ()` |
| 213 | `ZjFW.UD5W` | func | `(i32 i32 i32) -> ()` |
| 214 | `ZjFW.FXN1` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 215 | `ZjFW.Vmpw` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 216 | `ZjFW.niwW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 217 | `ZjFW.q1pY` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 218 | `ZjFW.QeCn` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 219 | `ZjFW.ARw5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 220 | `ZjFW.glxj` | func | `(i32 i32) -> ()` |
| 221 | `ZjFW.NxNJ` | func | `(i32 i32) -> ()` |
| 222 | `ZjFW.jOFV` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 223 | `ZjFW.nqCL` | func | `(i32 i32 i32 f32) -> ()` |
| 224 | `ZjFW.KBKY` | func | `(i32 i32 i32 f32) -> ()` |
| 225 | `ZjFW.dnMN` | func | `(i32 i32) -> ()` |
| 226 | `ZjFW.W2Im` | func | `(i32 i32) -> ()` |
| 227 | `ZjFW.N29v` | func | `(i32 i32 i32) -> (i32)` |
| 228 | `ZjFW.pyzI` | func | `(i32) -> (i32)` |
| 229 | `ZjFW.LGnv` | func | `(i32) -> (i32)` |
| 230 | `ZjFW.qX1n` | func | `(i32 i32) -> ()` |
| 231 | `ZjFW.kAFi` | func | `(i32 i32 i32) -> (i32)` |
| 232 | `ZjFW.FiQc` | func | `(i32 i32) -> ()` |
| 233 | `ZjFW.kndg` | func | `(i32 i32) -> ()` |
| 234 | `ZjFW.eYwW` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 235 | `ZjFW.tGxp` | func | `(i32 i32 i32 i32 i32) -> ()` |
| 236 | `ZjFW.wypa` | func | `(i32 i32 i32) -> ()` |
| 237 | `ZjFW.Izwq` | func | `(i32 i32 i32) -> ()` |
| 238 | `ZjFW.dcRu` | func | `(i32 i32) -> ()` |
| 239 | `ZjFW.IU1W` | func | `(i32 i32) -> ()` |
| 240 | `ZjFW.iHc4` | func | `(i32 i32) -> ()` |
| 241 | `ZjFW.Ds46` | func | `(i32 i32) -> ()` |
| 242 | `ZjFW.QmHY` | func | `(i32 i32) -> ()` |
| 243 | `ZjFW.BAm8` | func | `(i32 i32) -> ()` |
| 244 | `ZjFW.bS2y` | func | `(i32 f32 f32) -> ()` |
| 245 | `ZjFW.EpJ8` | func | `(i32 f32 f32) -> ()` |
| 246 | `ZjFW.h1dN` | func | `(i32 i32 i32 i32) -> ()` |
| 247 | `ZjFW.agLd` | func | `(i32 i32 i32 i32) -> ()` |
| 248 | `ZjFW.yqo5` | func | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 249 | `ZjFW.II92` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 250 | `ZjFW.pVaa` | func | `(i32 i32 i32 i32 i32 i32) -> ()` |
| 251 | `ZjFW.GjB0` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 252 | `ZjFW.Mjg5` | func | `(i32 i32 f32 f32 f32 f32) -> ()` |
| 253 | `ZjFW.f2VS` | func | `(i32 i32 i32 i32) -> ()` |
| 254 | `ZjFW.c1Qp` | func | `(i32 i32 i32 i32) -> ()` |
| 255 | `ZjFW.jExB` | func | `(i32) -> ()` |
| 256 | `ZjFW.YF0O` | func | `(i32 i32) -> ()` |
| 257 | `ZjFW.fcIq` | func | `(i32 i32) -> ()` |
| 258 | `ZjFW.LziH` | func | `(i32 i32) -> ()` |
| 259 | `ZjFW.kYih` | func | `(i32 i32) -> ()` |
| 260 | `ZjFW.a5ZH` | func | `(i32 i32) -> ()` |
| 261 | `ZjFW.IXMV` | func | `(i32 i32) -> ()` |
| 262 | `ZjFW.iSQJ` | func | `(i32 i32) -> ()` |
| 263 | `ZjFW.mQXm` | func | `(i32 i32) -> ()` |
| 264 | `ZjFW.O082` | func | `(i32) -> (i32)` |
| 265 | `ZjFW.amU8` | func | `(i32) -> (i32)` |
| 266 | `ZjFW.juNv` | func | `(i32) -> (i32)` |
| 267 | `ZjFW.AHpO` | func | `(i32) -> (i32)` |
| 268 | `ZjFW.E706` | func | `(i32) -> ()` |
| 269 | `ZjFW.RV7g` | func | `(i32 i32 i32 i32) -> ()` |
| 270 | `ZjFW.kBKc` | func | `(i32) -> ()` |
| 271 | `ZjFW.sLhE` | func | `(i32) -> (i32)` |
| 272 | `ZjFW.BlQX` | func | `(i32) -> (i32)` |
| 273 | `ZjFW.dciV` | func | `(i32 i32) -> ()` |
| 274 | `ZjFW.FusT` | func | `(i32) -> ()` |
| 275 | `ZjFW.HLgN` | func | `(i32 i32) -> ()` |
| 276 | `ZjFW.b584` | func | `(i32) -> (i32)` |
| 277 | `ZjFW.hB8v` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 278 | `ZjFW.Q6ZW` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 279 | `ZjFW.F4gs` | func | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| 280 | `ZjFW.pvL2` | func | `(i32 i32 i32 i32) -> ()` |
| 281 | `ZjFW.EOuX` | func | `(i32 i32) -> (i32)` |
| 282 | `ZjFW.vTBx` | func | `(i32 i32) -> (i32)` |
| 283 | `ZjFW.xyb9` | func | `(i32 i32) -> (i32)` |
| 284 | `ZjFW.rlaI` | func | `(f64) -> (i32)` |
| 285 | `ZjFW.ZuNn` | func | `(i32 i32) -> (i32)` |
| 286 | `ZjFW.aV4u` | func | `(i32 i32) -> (i32)` |

## Exports

169 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `nHta` | func | 1812 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yJVq` | func | 2888 | `(i32) -> (i32)` |
| `tvxp` | func | 2486 | `(i32 i32 i32 i32) -> (i32)` |
| `bj4G` | func | 2095 | `(i32 f64) -> (i32)` |
| `OxII` | func | 1500 | `() -> (i32)` |
| `KfKB` | func | 2299 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `L290` | func | 2678 | `(i32) -> ()` |
| `v7qx` | func | 922 | `(i32 i32) -> (i32)` |
| `LITM` | func | 2615 | `(i32) -> (i32)` |
| `dISy` | func | 1582 | `(i32 f64) -> (f64)` |
| `XQnD` | func | 1341 | `(i32) -> (i32)` |
| `Y2iO` | func | 2516 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `pvi4` | func | 3125 | `(i32 i32) -> (i32 i32)` |
| `uW9V` | func | 2596 | `(i32 i32) -> ()` |
| `OmUk` | func | 2129 | `(i32 i32) -> ()` |
| `oGBQ` | func | 2697 | `() -> (i32)` |
| `JZvF` | func | 1661 | `(i32 f64 f64 f64) -> (i32)` |
| `Exk7` | func | 2563 | `(i32) -> (i32)` |
| `ObLy` | func | 2389 | `(i32 i32) -> ()` |
| `Tv2i` | func | 2607 | `(i32 i32) -> (i32)` |
| `ZjEh` | func | 3288 | `(i32) -> ()` |
| `GFZv` | func | 1825 | `(i32 i32) -> (i32)` |
| `zuX9` | func | 3133 | `(i32) -> (i32 i32)` |
| `KnSL` | func | 3236 | `(i32) -> ()` |
| `JaZ6` | func | 2442 | `(i32 i32) -> (i32)` |
| `Q7jY` | func | 1447 | `(i32 f64 f64) -> (i32)` |
| `yc0E` | func | 1578 | `(i32 i32) -> (i32)` |
| `kWL6` | func | 3166 | `(i32 i32 i32 i32) -> ()` |
| `v4RX` | func | 584 | `(i32 i32 i32) -> (i32)` |
| `oxxW` | func | 2578 | `(i32) -> (i32)` |
| `OgB2` | func | 2765 | `(i32 i32) -> ()` |
| `E1mY` | func | 647 | `(i32 i32) -> (i32)` |
| `l7cr` | func | 3146 | `() -> (i32 i32)` |
| `K8w2` | func | 955 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `oXh1` | func | 2880 | `(i32) -> (i32)` |
| `M96d` | func | 2660 | `(i32) -> ()` |
| `mhwQ` | func | 1934 | `(i32 i32 f64 f64 f64) -> ()` |
| `P7pn` | func | 1495 | `(i32 f64 f64 f64 f64 f64 f64 f64) -> (f64)` |
| `yxkT` | func | 2647 | `(i32 i32) -> ()` |
| `G0oC` | func | 2777 | `(i32 i32) -> ()` |
| `krJl` | func | 1334 | `(i32) -> (i32)` |
| `KmHW` | func | 3175 | `(i32 i32) -> ()` |
| `boHq` | func | 2591 | `(i32 i32) -> ()` |
| `vqpt` | func | 3283 | `() -> (f64)` |
| `aaiQ` | func | 438 | `(i32 f64 i32) -> (i32)` |
| `PwYn` | func | 1657 | `(i32 i32) -> ()` |
| `Ef9T` | func | 2585 | `(i32) -> (i32)` |
| `P6GI` | func | 2616 | `(i32) -> (i32)` |
| `leRd` | func | 3174 | `(i32 i32 i32) -> ()` |
| `gwAY` | func | 1911 | `(i32 i32 i32 i32) -> (i32)` |
| `I5pe` | func | 1356 | `(i32 i32) -> (i32)` |
| `CmYy` | func | 2066 | `(i32 i32) -> ()` |
| `T42T` | func | 1889 | `() -> (i32)` |
| `ZrSy` | func | 1698 | `(i32 i32 i32 i32) -> (i32)` |
| `DI5O` | func | 2010 | `(i32) -> (i32)` |
| `zZ5Y` | func | 2358 | `(i32 f64) -> (i32)` |
| `ouDi` | func | 3120 | `(i32 i32) -> (i32 i32)` |
| `fkmX` | func | 2614 | `(i32) -> (i32)` |
| `fhNj` | func | 1155 | `(i32 i32) -> (i32)` |
| `OYco` | func | 2597 | `(i32) -> (i32)` |
| `KaFo` | func | 2583 | `(i32) -> (i32)` |
| `hIgx` | func | 3230 | `(i32 i32 i32) -> ()` |
| `ViEv` | func | 1399 | `(i32 i32 i32) -> (i32)` |
| `BeXw` | func | 1894 | `(i32 f64 i32 i32 i32 i32 i32) -> (i32)` |
| `jhnH` | func | 3144 | `() -> (i32 i32)` |
| `Kg8R` | func | 3132 | `(i32) -> (i32 i32)` |
| `q4vk` | func | 1728 | `(i32) -> ()` |
| `kEKS` | func | 1565 | `(i32 i32) -> (i32)` |
| `bAeU` | func | 3130 | `(i32) -> (i32 i32)` |
| `g28a` | func | 733 | `(i32 i32) -> (i32)` |
| `u8Qf` | func | 1543 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `gLVt` | func | 2901 | `(i32) -> (i32)` |
| `VH8T` | func | 2595 | `(i32) -> (i32)` |
| `uAKn` | func | 2944 | `(i32) -> (i32)` |
| `rVe1` | func | 3129 | `(i32) -> (i32 i32)` |
| `MU6i` | func | 2243 | `(i32 i32) -> (i32)` |
| `Zyhc` | func | 1296 | `(i32 i32) -> (i32)` |
| `g6Ia` | func | 1645 | `(i32 i32) -> (i32)` |
| `z1zu` | func | 704 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `yhO6` | func | 2207 | `(i32) -> (i32)` |
| `lfVm` | func | 2532 | `(i32) -> (i32)` |
| `in5f` | func | 3237 | `() -> ()` |
| `ZCsD` | func | 2443 | `(i32 i32) -> (i32)` |
| `BDUC` | func | 3114 | `(i32 i32 i32) -> (i32 i32)` |
| `Hk8e` | func | 1593 | `(i32 i32 i32) -> (i32)` |
| `h8Z1` | func | 771 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `mnYu` | func | 3311 | `() -> (i32)` |
| `VpSd` | func | 2582 | `(i32) -> (i32)` |
| `TX7B` | func | 2922 | `(i32) -> ()` |
| `FTX8` | func | 1942 | `(i32 i32) -> ()` |
| `uFMx` | func | 1473 | `(i32 i32) -> (i32)` |
| `hS7c` | global | 2 | `` |
| `rBX5` | func | 2580 | `(i32) -> (i32)` |
| `v2Ru` | func | 2584 | `(i32) -> (i32)` |
| `Lwic` | func | 2112 | `(i32 f64 f64 f64) -> (i32)` |
| `h0S9` | func | 1953 | `(i32 i32) -> (i32)` |
| `wQ0p` | func | 1383 | `(i32 i32) -> (i32)` |
| `ZjkP` | func | 2661 | `() -> (i32)` |
| `icZm` | func | 2029 | `(i32 i32 i32 i32) -> ()` |
| `Whk7` | func | 693 | `(i32 i32) -> (i32)` |
| `GSIE` | func | 1546 | `(i32 i32 i32 i32) -> (i32)` |
| `kXBZ` | func | 1614 | `(i32 i32 i32 i32) -> (i32)` |
| `zyvc` | func | 921 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `axdk` | func | 1579 | `(i32 i32) -> (i32)` |
| `Z7zk` | func | 1959 | `(i32 f64 f64 f64 f32 f32 f32) -> (i32)` |
| `qJwk` | func | 2444 | `(i32 i32) -> (i32)` |
| `BeN3` | func | 2028 | `(i32) -> (i32)` |
| `JJG2` | func | 1221 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `GaT8` | func | 2513 | `(i32) -> (i32)` |
| `UEdl` | func | 2696 | `(i32 i32) -> ()` |
| `tWtO` | func | 3131 | `(i32) -> (i32 i32)` |
| `G0ZB` | func | 2441 | `(i32 i32) -> (i32)` |
| `XhQ9` | func | 1319 | `(i32 i32 i32) -> ()` |
| `l6fv` | func | 724 | `(f64) -> (f64)` |
| `memory` | memory | 0 | `` |
| `D2zY` | func | 2357 | `(i32 i32) -> ()` |
| `ZSIj` | func | 3121 | `(i32 i32) -> (i32 i32)` |
| `UwmK` | func | 2606 | `(i32 i32) -> (i32)` |
| `FA48` | func | 3243 | `(i32) -> ()` |
| `GRXg` | func | 1156 | `(i32 i32) -> ()` |
| `YfM3` | func | 2594 | `(i32) -> (i32)` |
| `fUE7` | func | 2155 | `(i32 i32) -> (i32)` |
| `n6y1` | func | 3310 | `() -> (i32)` |
| `zGgc` | func | 788 | `(i32 i32 i32) -> (i32)` |
| `Xkck` | func | 3287 | `(i32) -> (i32)` |
| `dM2q` | func | 3085 | `(i32 i32) -> (i32)` |
| `WvR3` | func | 2232 | `(i32 f64) -> (i32)` |
| `pjUb` | func | 1504 | `(i32) -> (i32)` |
| `dsmM` | func | 2579 | `(i32) -> (i32)` |
| `n4B9` | func | 3115 | `(i32 i32 i32) -> (i32 i32)` |
| `W08T` | func | 3134 | `(i32) -> (i32 i32)` |
| `RRub` | func | 1370 | `(i32) -> ()` |
| `FQPW` | func | 1274 | `(i32 i32 i32 i32 i32 i32 f64) -> (i32)` |
| `N0qj` | func | 2274 | `(i32 i32) -> (i32)` |
| `A0GN` | func | 763 | `(i32 i32 i32 i32) -> (i32)` |
| `GyYy` | func | 1967 | `(i32) -> ()` |
| `Orkj` | func | 1880 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `wZ03` | func | 3119 | `(i32 i32) -> (i32 i32)` |
| `fspN` | func | 3203 | `() -> (i32)` |
| `uu2k` | func | 3066 | `() -> ()` |
| `bkEV` | func | 2474 | `(i32 i32) -> (i32)` |
| `FYAd` | func | 3097 | `(i32 i32) -> ()` |
| `i0U7` | func | 2605 | `(i32) -> (i32)` |
| `YgL5` | func | 3123 | `(i32 i32) -> (i32 i32)` |
| `XzEe` | func | 943 | `(i32 i32 f64 f64 f64 i32) -> (i32)` |
| `dUg6` | func | 884 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` |
| `ALcQ` | func | 1452 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `jb3i` | global | 1 | `` |
| `GoAw` | func | 1268 | `(i32 i32 f64 f64 f64) -> (i32)` |
| `HLrH` | func | 1446 | `(i32 i32 i32 i32 i32) -> (i32)` |
| `cZ8D` | func | 1552 | `(i32 i32) -> (i32)` |
| `puAJ` | func | 2576 | `(i32) -> (f64)` |
| `a30O` | func | 635 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` |
| `RRUp` | func | 3091 | `(i32 i32 i32 i32) -> (i32)` |
| `Yt7z` | func | 2418 | `(i32 i32 i32 i32) -> ()` |
| `u5e9` | func | 1523 | `(i32 i32 i32 i32) -> ()` |
| `wlCv` | func | 2592 | `(i32) -> ()` |
| `WvBQ` | func | 3145 | `() -> (i32 i32)` |
| `BSpk` | func | 3124 | `(i32 i32) -> (i32 i32)` |
| `Qecn` | func | 3122 | `(i32 i32) -> (i32 i32)` |
| `zaUS` | func | 1315 | `(i32 i32 i32) -> (i32)` |
| `bXbZ` | func | 2581 | `(i32) -> (i32)` |
| `z716` | func | 2562 | `(i32 i32) -> ()` |
| `XVGs` | func | 767 | `(i32) -> (i32)` |
| `JIfb` | func | 1766 | `(i32 i32 i32 i32 i32 f32 i32) -> (i32)` |
| `jEIr` | func | 1269 | `(i32 i32 i32 i32) -> (i32)` |
| `d2CQ` | func | 2577 | `(i32) -> (i32)` |
| `vKpY` | func | 2911 | `(i32) -> (i32)` |
| `vguA` | func | 1806 | `(i32 i32 i32 i32 i32 i32) -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- table 0: funcref · min 753 · max 753
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 2034896, `i32` = i32.const 2035556

## Functions

- 3,034 bodies · 4,296,824 code bytes · avg 1.4 KB
- instruction scan: 3,034 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 160 |
| <= 64 bytes | 101 |
| <= 128 bytes | 257 |
| <= 256 bytes | 388 |
| <= 512 bytes | 716 |
| <= 1024 bytes | 606 |
| <= 2048 bytes | 441 |
| <= 4096 bytes | 193 |
| <= 8192 bytes | 101 |
| <= 16384 bytes | 36 |
| > 16384 bytes | 35 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32) -> ()` | 207 | 197,090 | 89,519 | local.get×26371, i32.const×9958, i32.load×5653, local.set×4918, local.tee×4607 |
| 1 | `(i32 i32 i32 i32 i32) -> ()` | 149 | 111,798 | 54,257 | local.get×15202, i32.const×6393, i32.add×3129, local.set×3000, i32.load×2989 |
| 2 | `(i32 i32 i32 i32 i32 i32) -> ()` | 134 | 56,168 | 25,572 | local.get×7508, i32.const×3326, local.set×1402, i32.add×1309, i32.load×1272 |
| 3 | `(i32 i32) -> ()` | 105 | 36,498 | 16,534 | local.get×4588, i32.const×1655, local.set×975, local.tee×845, i32.load×782 |
| 4 | `(i32 i32) -> ()` | 69 | 36,738 | 17,737 | local.get×5128, i32.const×2230, i32.load×1252, local.set×1154, i32.add×1046 |
| 5 | `(i32 f64 i32 i32) -> ()` | 135 | 41,608 | 19,705 | local.get×5137, i32.const×2289, local.tee×1175, i32.add×1056, local.set×994 |
| 6 | `(i32 i32) -> ()` | 92 | 25,551 | 12,347 | local.get×3648, i32.const×1357, local.set×770, i32.load×706, local.tee×683 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 135 | 32,562 | 16,141 | local.get×4566, i32.const×2205, local.set×1141, i32.add×1062, local.tee×800 |
| 8 | `(i32 i32 i32) -> (i32)` | 72 | 24,500 | 11,602 | local.get×3327, i32.const×1375, i32.load×866, local.set×567, i32.add×488 |
| 9 | `(i32 i32 i32 i32 i32) -> ()` | 58 | 21,491 | 10,529 | local.get×2903, i32.const×1493, local.set×728, i32.add×591, local.tee×504 |
| 10 | `(i32) -> ()` | 15 | 19,619 | 9,342 | local.get×2324, i32.load×1216, local.tee×980, i32.const×914, end×667 |
| 11 | `(i32 i32 i32 i32) -> ()` | 105 | 26,490 | 12,813 | local.get×3796, i32.const×1624, local.set×985, i32.add×684, i32.load×669 |
| 12 | `(i32 i32) -> ()` | 93 | 18,058 | 8,685 | local.get×2524, i32.const×965, local.tee×535, local.set×515, i32.load×504 |
| 13 | `(i32 i32 i32 i32) -> ()` | 53 | 24,505 | 11,634 | local.get×3005, i32.const×1276, local.tee×731, end×592, i32.load×586 |
| 14 | `(i32 i32 i32) -> ()` | 66 | 18,830 | 8,563 | local.get×2426, i32.const×1127, i32.load×514, i32.add×395, local.tee×393 |
| 15 | `(i32 i32 i32) -> (i32)` | 77 | 18,923 | 8,934 | local.get×2485, i32.const×1224, i32.load×559, i32.add×543, local.set×525 |
| 16 | `(i32 i32 i32 i32 i32 i32) -> ()` | 126 | 19,835 | 8,879 | local.get×2494, i32.const×1112, local.set×431, local.tee×385, i32.load×382 |
| 20 | `(i32 i32) -> ()` | 96 | 31,836 | 14,861 | local.get×4482, i32.const×1910, i32.add×763, local.set×692, i32.load×669 |
| 25 | `(i32 i32) -> ()` | 82 | 29,024 | 13,043 | local.get×4618, i32.const×1456, i32.store×702, i32.add×689, local.tee×645 |
| 26 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 64 | 24,312 | 11,211 | local.get×2683, i32.const×1714, local.set×822, end×665, block×466 |
| 30 | `(i32 i32 i32 i32 i32) -> ()` | 68 | 22,803 | 10,630 | local.get×3348, i32.const×1245, local.tee×735, i32.add×431, local.set×341 |
| 76 | `(i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 112 | 27,602 | 13,060 | local.get×3801, i32.const×1687, i32.load×857, local.set×784, i32.add×673 |
| 216 | `(i32 i32) -> ()` | 10 | 32,283 | 15,580 | local.get×5508, i32.load×1508, i32.const×1186, end×982, i32.add×885 |
| 238 | `(i32) -> ()` | 19 | 22,562 | 10,576 | local.get×2648, i32.load×1435, i32.const×1157, local.tee×971, end×830 |
| 768 | `(i32 i32 i32 i32) -> ()` | 73 | 31,253 | 14,678 | local.get×4321, i32.const×1834, i32.load×1038, i32.add×858, local.set×828 |
| 1666 | `(i32 i32) -> (i32)` | 179 | 53,758 | 19,435 | local.get×6476, i32.const×2531, i64.store×1896, i64.load×1058, i64.const×1053 |
| 2092 | `(i32 i32) -> ()` | 111 | 39,745 | 17,590 | local.get×5165, i32.const×1655, local.set×898, local.tee×741, end×677 |
| 2715 | `(i32 i32) -> ()` | 401 | 143,407 | 64,568 | local.get×18512, i32.const×8083, local.set×3856, i32.load×3148, end×2806 |
| 2985 | `(i32 i32 i32 i32) -> ()` | 137 | 31,663 | 14,416 | local.get×4293, i32.const×1541, local.tee×753, local.set×696, br_if×633 |
| 3005 | `(i32 i32) -> ()` | 146 | 34,427 | 15,299 | local.get×4291, i32.const×1998, local.set×814, local.tee×744, i32.add×691 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
beaver_lumberjackchefdwarf_blue_hairdwarf_braided_hairdwarf_childdwarf_forked_bearddwarf_ginger_bearddwarf_grey_bearddwarf_hair_bunsdwarf_purple_bearddwarf_red_hairdwarf_short_beardfarmerfarmer_gillfi
DEEJJJJJJHHHHEEDDDDDDHHEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDEEDEEEEEEDEDEDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH
ZombieGrunt1ZombieGrunt2ZombieGrunt3ZombieHurt1ZombieHurt2ZombieHurt3ZombieHurt4bassbassattackbdbearRoar1bearRoar2bearRoar3bearRoar4bearRoar5beepbigDrumSwish1bigDrumSwish2bigDrumSwish3bowbucketEmpty1b
                                                                                                         skin_1_0skin_1_1skin_1_2skin_1_3skin_1_4hat_0_0hat_0_1hat_0_2hat_0_3hat_0_4hat_0_5hat_0_6hat_13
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
..VERTEXCOLORVERTEXALPHAOPACITYRGBLITE_REFLECTION_LUMINANCEREFLECTIONMAP_OPPOSITEZREFLECTIONOVERALPHAALPHATESTALPHATEST_AFTERALLALPHACOMPUTATIONSALPHABLENDALPHAFROMDIFFUSEPREMULTIPLYALPHAEMISSIVEASILL
called `Result::unwrap()` on an `Err` valueEXT_color_buffer_floatEXT_color_buffer_half_floatEXT_disjoint_timer_queryEXT_disjoint_timer_query_webgl2EXT_float_blendEXT_frag_depthEXT_sRGBEXT_texture_comp
Player_Atlasbee_set_3_attachable_bluebee_set_3_attachable_greenbee_set_3_attachable_redmedieval_set_1_attachable_bluemedieval_set_1_attachable_greenmedieval_set_1_attachable_purplemedieval_set_1_attac
staged overlay bytesmassfluidDragfluidDragHorizontalfluidDragVerticalgravityMultipliercanRunjumpMultiplierupwardImpulseOnUsecanAutoStepcanAutoStepByBlockriderOffseteffectstandingFrictionmaxPushDistanc
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 575,408 |
| `i32.const` | 240,458 |
| `local.tee` | 106,376 |
| `local.set` | 101,247 |
| `i32.load` | 99,535 |
| `i32.add` | 92,497 |
| `end` | 84,521 |
| `br_if` | 68,649 |
| `i32.store` | 49,031 |
| `block` | 39,523 |
| `i64.const` | 34,483 |
| `i64.store` | 34,295 |
| `if` | 32,503 |
| `call` | 31,209 |
| `i32.sub` | 26,166 |
| `i64.load` | 25,581 |
| `br` | 24,825 |
| `i32.eqz` | 20,902 |
| `select` | 18,252 |
| `i32.and` | 17,784 |
| `i32.shl` | 17,540 |
| `i32.ne` | 16,897 |
| `i32.load8_u` | 16,380 |
| `i32.eq` | 14,895 |
| `i32.store8` | 13,415 |

## Custom sections

- `name` · 25 bytes

## Analysis quality

- sections consumed: 11, structural errors: 0
- bodies fully decoded: 3,034/3,034 (degraded: 0)
