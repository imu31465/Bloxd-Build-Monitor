# WASM module: `bloxd_wasm_replay_bg`

> environment **staging.bloxd.io** · build `pj3onf.6e808522` · analyzed 2026-12-09T10:25:53+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_replay_bg.28c7e3a8247308cc3e37.wasm
> 357,587 bytes (349.2 KB) · sha256 `981d9df32fe52cbb…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 357,523 → 357,587 bytes (+64)
- data bytes 7,314 → 7,378
- name-section module id `e9b9863fcc94939c.1133` → `136a558b79e24118.1133` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/34 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `Hash table capacity overflow?`; `MeshskyBoxfogColourOverridefogChunkDistanceOverridecameraTin`; `cannot modify the panic hook from a panicking thread`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`
- removed embedded strings: `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`; `Hash table capacity overflow%`; `MeshskyBoxfogColourOverridefogChunkDistanceOverridecameraTin`; `cannot modify the panic hook from a panicking thread\`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 362 / 5 |
| Exports / imports | 34 / 5 |
| Code bytes (function bodies) | 348,085 (339.9 KB) |
| Total local variables | 2,906 |
| Instructions (scanable bodies) | 169,952 |
| Data segments / bytes | 38 / 7,378 |
| Element segments / entries | 1 / 40 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `136a558b79e24118.1133` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 283 | 40 |
| 2 | import | 61 | 5 |
| 3 | function | 364 | 362 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 272 | 34 |
| 9 | element | 86 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 348,728 | 362 |
| 11 | data | 7,692 | 38 |
| 0 | custom:name | 29 | — |

## Types

40 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> (i32)` ×1, `(i32) -> ()` ×1, `(i32 i32 i32 i32) -> ()` ×1, `(i32 i32 i32 i32) -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

5 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `XFcl.YLXp` | func | `() -> (f64)` |
| 1 | `XFcl.Z7yW` | func | `(i32 i32) -> ()` |
| 2 | `XFcl.tPR4` | func | `(i32 i32) -> ()` |
| 3 | `XFcl.cvri` | func | `(i32 i32) -> (i32)` |
| 4 | `XFcl.Lq6e` | func | `() -> (i32)` |

## Exports

34 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `MxoO` | func | 205 | `(i32) -> ()` |
| `memory` | memory | 0 | `` |
| `Kl2H` | func | 228 | `(i32 i32) -> ()` |
| `mhaw` | func | 247 | `(i32 i32 i32) -> ()` |
| `fess` | func | 362 | `() -> (i32)` |
| `C4bl` | func | 204 | `(i32) -> ()` |
| `KeOI` | func | 225 | `(i32 f64 f64 f64 f64 f64 f64) -> ()` |
| `FHab` | func | 364 | `() -> ()` |
| `geeM` | func | 307 | `(i32) -> (i32)` |
| `P60Y` | func | 164 | `(i32 i32 i32 i32) -> ()` |
| `bnUK` | func | 326 | `(i32 i32 i32 i32) -> (i32)` |
| `T3nX` | func | 329 | `(i32 i32 i32) -> (i32 i32)` |
| `dC7s` | func | 252 | `(i32 i32 i32) -> ()` |
| `Germ` | func | 281 | `(i32) -> (i32)` |
| `Rig6` | func | 221 | `() -> (i32)` |
| `jLJY` | func | 365 | `() -> (i32)` |
| `tpMZ` | func | 179 | `(i32 i32 i32) -> ()` |
| `psX6` | func | 255 | `(i32) -> ()` |
| `U7zO` | func | 183 | `(i32 f32) -> ()` |
| `rDeF` | func | 236 | `(i32) -> (i32)` |
| `G6We` | global | 1 | `` |
| `mvAS` | func | 256 | `(i32) -> ()` |
| `Xjdl` | func | 254 | `(i32) -> ()` |
| `NcHd` | func | 283 | `(i32) -> (i32)` |
| `XRcr` | func | 180 | `(i32 i32 i32) -> ()` |
| `hjkx` | func | 251 | `(i32) -> (i32)` |
| `xcRl` | func | 250 | `(i32 i32 i32) -> ()` |
| `ZCBO` | func | 364 | `() -> ()` |
| `kfhB` | func | 239 | `(i32) -> (i32)` |
| `YDwT` | func | 198 | `(i32 i32) -> ()` |
| `HhRh` | func | 242 | `(i32 i32) -> (i32)` |
| `xDcC` | func | 233 | `(i32 i32 f32) -> (i32)` |
| `vAn2` | func | 324 | `(i32 i32) -> (i32)` |
| `fQ49` | global | 2 | `` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 41 · max 41
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1056448, `i32` = i32.const 1056932

## Functions

- 362 bodies · 348,085 code bytes · avg 961 B
- instruction scan: 362 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 35 |
| <= 64 bytes | 12 |
| <= 128 bytes | 39 |
| <= 256 bytes | 61 |
| <= 512 bytes | 79 |
| <= 1024 bytes | 69 |
| <= 2048 bytes | 34 |
| <= 4096 bytes | 18 |
| <= 8192 bytes | 11 |
| <= 16384 bytes | 2 |
| > 16384 bytes | 2 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32) -> ()` | 104 | 15,483 | 7,189 | local.get×2109, i32.const×841, i32.load×490, local.set×426, local.tee×376 |
| 1 | `(i32 i32) -> ()` | 51 | 20,542 | 9,940 | local.get×3112, i32.const×1100, local.set×563, local.tee×551, i32.load×542 |
| 2 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 44 | 11,405 | 5,887 | local.get×1677, i32.const×838, local.set×454, i32.add×301, local.tee×289 |
| 3 | `(i32 i32 i32) -> ()` | 40 | 6,280 | 3,229 | local.get×940, i32.const×396, local.set×220, local.tee×198, i32.add×167 |
| 4 | `(i32 i32 i32 i32 i32) -> ()` | 30 | 4,829 | 2,568 | local.get×900, local.tee×285, i32.const×246, i32.add×156, select×143 |
| 5 | `(i32 i32 i32 i32 i32) -> ()` | 22 | 7,171 | 3,841 | local.get×1297, local.tee×483, i32.const×380, i32.add×234, select×226 |
| 6 | `(i32) -> (i32)` | 10 | 4,933 | 2,157 | local.get×505, i32.const×449, i32.store×204, local.tee×154, i32.load×105 |
| 7 | `(i32 i32 i32 i32 i32) -> ()` | 22 | 4,018 | 2,067 | local.get×648, local.tee×207, i32.const×150, i32.load×127, local.set×123 |
| 8 | `(i32 i32 i32 i32) -> ()` | 75 | 40,664 | 19,418 | local.get×5826, i32.const×2588, local.tee×1007, i32.add×995, i32.load×969 |
| 9 | `(i32 i32 i32) -> ()` | 43 | 8,040 | 4,031 | local.get×1172, i32.const×451, local.set×285, i32.load×241, local.tee×217 |
| 10 | `(i32 i32 i32 i32 i32) -> ()` | 28 | 3,290 | 1,838 | local.get×754, local.tee×218, select×149, i32.const×95, i32.lt_s×81 |
| 11 | `(i32 i32 i32 i32 i32) -> ()` | 16 | 3,576 | 1,848 | local.get×665, local.tee×177, i64.load×174, i32.const×133, i64.store×102 |
| 12 | `(i32 i32) -> ()` | 26 | 3,891 | 1,843 | local.get×535, i32.const×261, i32.load×114, i32.add×109, local.tee×107 |
| 13 | `(i32 i32) -> ()` | 33 | 3,616 | 1,597 | local.get×518, i32.const×199, local.set×93, call×90, i32.load×83 |
| 14 | `(i32 i32) -> ()` | 12 | 2,978 | 1,383 | local.get×404, i32.const×120, br_if×95, local.tee×87, i32.load×71 |
| 15 | `(i32 i32 i32) -> ()` | 16 | 3,066 | 1,325 | local.get×433, i32.const×193, i32.load×81, call×77, i32.add×68 |
| 16 | `(i32 i32 i32) -> ()` | 21 | 2,529 | 1,276 | local.get×390, i32.const×130, local.set×85, i32.load×82, local.tee×78 |
| 17 | `(i32 i32 i32) -> ()` | 17 | 2,321 | 1,178 | local.get×343, i32.const×144, local.set×100, i32.add×79, local.tee×75 |
| 18 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 28 | 4,834 | 2,527 | local.get×752, i32.const×327, local.tee×217, i32.add×163, local.set×138 |
| 20 | `(i32 i32) -> ()` | 21 | 3,242 | 1,551 | local.get×496, local.set×151, i32.load×119, i32.const×78, end×74 |
| 23 | `(i32 i32) -> ()` | 38 | 7,482 | 3,960 | local.get×1025, i32.const×383, local.set×296, i64.const×210, end×199 |
| 28 | `(i32 i32 i32 i32 i32) -> ()` | 19 | 4,199 | 2,095 | local.get×679, i32.const×286, i32.add×197, local.tee×147, i64.load×137 |
| 29 | `(i32 i32 i32 i32 i32) -> ()` | 15 | 3,538 | 1,736 | local.get×626, i64.load×189, i64.store×152, i32.const×141, local.tee×122 |
| 30 | `(i32 i32) -> ()` | 30 | 4,302 | 1,904 | local.get×578, i32.const×249, i32.load×110, i32.add×100, local.tee×96 |
| 31 | `(i32 f32 i32 i32) -> ()` | 35 | 6,161 | 2,759 | local.get×841, local.tee×281, f64.mul×242, f64.const×144, i32.const×131 |
| 32 | `(i32 f64) -> ()` | 40 | 5,406 | 2,461 | local.get×614, i32.const×285, local.set×154, local.tee×135, i32.add×117 |
| 108 | `(i32 i32 i32 i32 i32 i64 i32 i64 i32 f32 i32) -> ()` | 10 | 3,056 | 1,494 | local.get×305, i32.const×144, local.set×129, end×117, block×91 |
| 228 | `(i32 i32 f32) -> (i32)` | 24 | 3,717 | 1,737 | local.get×518, i32.const×220, local.tee×97, i32.add×76, local.set×76 |
| 245 | `(i32 i32 i32) -> ()` | 22 | 3,512 | 1,577 | local.get×492, i32.const×184, i64.store×106, i64.const×95, local.tee×83 |
| 250 | `(i32) -> ()` | 42 | 3,030 | 1,405 | local.get×433, i32.const×195, i32.add×86, local.tee×70, local.set×67 |

## Embedded strings (data segments)

54 printable strings ≥6 chars; largest:

```
Error000102030405060708091011121314151617181920212223242526272829303132333435363738394041424344454647484950515253545556575859606162636465666768697071727374757677787980818283848586878889909192939495969
timeFractionlerpModeprepostt3_t2pointPrecomputespreGradientpostGradientdeltareplayedClipNamereplayedClipAgeSecondsanimationDurationMsloopModenodeAnimationsrotationpositionscale
Errornull pointer passed to rustrecursive use of an object detected which would lead to unsafe aliasing in rust
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/core/src/slice/index.rs
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/core/src/slice/iter.rs
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/alloc/src/string.rs
attempt to divide by zerouser-provided comparison function does not correctly implement a total order
MeshskyBoxfogColourOverridefogChunkDistanceOverridecameraTintfogOnSkyboxfogBlockDistanceOverridet
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
d/index.crates.io-1949cf8c6b5b557f/miniz_oxide-0.9.1/src/inflate/output_buffer.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/fmt.rs
d/index.crates.io-1949cf8c6b5b557f/miniz_oxide-0.9.1/src/inflate/core.rs
assertion failed: (source_pos + 3) & out_buf_size_mask < out_slice.len()
assertion failed: (source_pos + 1) & out_buf_size_mask < out_slice.len()
assertion failed: (source_pos + 2) & out_buf_size_mask < out_slice.len()
attempted to take ownership of Rust value while it was borrowed
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 50,300 |
| `i32.const` | 20,114 |
| `local.tee` | 10,513 |
| `local.set` | 8,487 |
| `i32.add` | 8,057 |
| `i32.load` | 7,971 |
| `end` | 7,086 |
| `br_if` | 5,321 |
| `i32.store` | 4,422 |
| `block` | 3,367 |
| `call` | 2,985 |
| `i32.sub` | 2,684 |
| `br` | 2,599 |
| `if` | 2,597 |
| `select` | 2,592 |
| `i64.store` | 2,530 |
| `i64.const` | 2,412 |
| `i64.load` | 2,381 |
| `i32.eq` | 1,404 |
| `i32.load8_u` | 1,303 |
| `i32.ne` | 1,263 |
| `i32.gt_u` | 1,261 |
| `i32.shl` | 1,213 |
| `i32.store8` | 1,183 |
| `i32.eqz` | 1,168 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 362/362 (degraded: 0)
