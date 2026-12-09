# WASM module: `bloxd_wasm_workers_bg`

> environment **staging.bloxd.io** · build `pj3onf.6e808522` · analyzed 2026-12-09T10:25:53+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_workers_bg.10fdbec08d8c6aa27343.wasm
> 222,048 bytes (216.8 KB) · sha256 `0cd2fd7b0943cff0…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 222,024 → 222,048 bytes (+24)
- data bytes 10,248 → 10,272
- name-section module id `a996ed1b47742f7e.833` → `bcde09a31cc8e7a9.833` (numeric version suffix unchanged — same module version, re-randomized prefix)
- export identifiers rotated by the obfuscator: 1/33 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `cannot modify the panic hook from a panicking thread`; `h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rus`
- removed embedded strings: `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/allo`; `cannot modify the panic hook from a panicking thread|`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 173 / 5 |
| Exports / imports | 33 / 5 |
| Code bytes (function bodies) | 210,536 (205.6 KB) |
| Total local variables | 1,600 |
| Instructions (scanable bodies) | 104,858 |
| Data segments / bytes | 10 / 10,272 |
| Element segments / entries | 1 / 44 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `bcde09a31cc8e7a9.833` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 204 | 25 |
| 2 | import | 61 | 5 |
| 3 | function | 175 | 173 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 251 | 33 |
| 9 | element | 75 | 1 |
| 12 | datacount | 1 | — |
| 10 | code | 210,820 | 173 |
| 11 | data | 10,362 | 10 |
| 0 | custom:name | 28 | — |

## Types

25 function types; top shapes: `(i32 i32 i32) -> (i32)` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> (i32)` ×1, `() -> (i32)` ×1, `(i32 i32 i32 i32 i32) -> ()` ×1

## Imports

5 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `Ltz2.ItYJ` | func | `(i32) -> ()` |
| 1 | `Ltz2.ot5t` | func | `(i32) -> ()` |
| 2 | `Ltz2.qV1h` | func | `(i32 i32) -> ()` |
| 3 | `Ltz2.Pgj5` | func | `(i32 i32) -> (i32)` |
| 4 | `Ltz2.huH6` | func | `(i32 i32) -> ()` |

## Exports

33 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `xH4b` | func | 132 | `(i32) -> (i32)` |
| `iXUw` | func | 98 | `(i32 i32) -> ()` |
| `KS7x` | func | 146 | `() -> (i32 i32)` |
| `sA6r` | func | 157 | `(i32 i32 i32) -> ()` |
| `E8hY` | func | 110 | `(i32 i32) -> (i32)` |
| `LQax` | func | 135 | `(i32) -> (i32)` |
| `C08F` | func | 106 | `() -> (i32)` |
| `qoMF` | func | 55 | `() -> (i32)` |
| `Im6Q` | func | 144 | `(i32 i32 i32 i32) -> (i32)` |
| `XHO8` | func | 143 | `(i32 i32) -> (i32)` |
| `OaTX` | func | 121 | `(i32) -> ()` |
| `vysg` | func | 176 | `() -> (i32)` |
| `RbvQ` | func | 77 | `(i32 i32) -> ()` |
| `ZXL8` | func | 174 | `(i32) -> ()` |
| `RIzs` | func | 15 | `(i32 i32 i32) -> ()` |
| `qKxr` | func | 134 | `(i32) -> (i32)` |
| `ggmq` | func | 151 | `() -> (i32)` |
| `akY7` | func | 118 | `(i32) -> (i32)` |
| `iW0G` | func | 142 | `() -> ()` |
| `DdTU` | func | 145 | `(i32 i32 i32) -> (i32 i32)` |
| `pQIM` | func | 173 | `(i32) -> (i32)` |
| `bn4I` | global | 1 | `` |
| `ANKL` | func | 130 | `(i32) -> (i32)` |
| `Z4qa` | global | 2 | `` |
| `thnI` | func | 133 | `(i32) -> (i32)` |
| `FSER` | func | 142 | `() -> ()` |
| `nXDA` | func | 62 | `(i32 i32) -> (i32)` |
| `sIxU` | func | 5 | `(i32 i32) -> (i32)` |
| `ALJO` | func | 123 | `(f64) -> (i32)` |
| `memory` | memory | 0 | `` |
| `o3tG` | func | 44 | `() -> (i32)` |
| `LiBJ` | func | 131 | `(i32) -> (i32)` |
| `sZjT` | func | 102 | `() -> (i32)` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 17 pages · max ∞ · shared=False
- table 0: funcref · min 45 · max 45
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1059512, `i32` = i32.const 1059728

## Functions

- 173 bodies · 210,536 code bytes · avg 1.2 KB
- instruction scan: 173 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 31 |
| <= 64 bytes | 4 |
| <= 128 bytes | 33 |
| <= 256 bytes | 34 |
| <= 512 bytes | 24 |
| <= 1024 bytes | 20 |
| <= 2048 bytes | 9 |
| <= 4096 bytes | 9 |
| <= 8192 bytes | 5 |
| <= 16384 bytes | 1 |
| > 16384 bytes | 3 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32) -> (i32)` | 160 | 61,597 | 30,593 | local.get×8803, i32.const×4329, i32.add×2019, local.set×1974, local.tee×1601 |
| 1 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 79 | 18,194 | 9,149 | local.get×2799, i32.const×1192, local.set×661, i32.add×478, end×462 |
| 2 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 100 | 10,273 | 5,391 | local.get×1725, i32.const×519, local.tee×357, i32.add×340, local.set×301 |
| 3 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32)` | 25 | 4,867 | 2,627 | local.get×818, i32.const×314, local.tee×167, i32.add×154, br_if×132 |
| 4 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 93 | 6,775 | 3,578 | local.get×1101, i32.const×418, local.set×285, i32.add×200, br_if×188 |
| 5 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 34 | 4,220 | 2,264 | local.get×700, i32.const×261, i32.add×236, local.set×234, br_if×100 |
| 6 | `(i32) -> (i32)` | 9 | 4,901 | 2,140 | local.get×498, i32.const×447, i32.store×201, local.tee×154, i32.load×103 |
| 7 | `(i32 i32 i32) -> ()` | 65 | 4,027 | 2,080 | local.get×643, i32.const×234, i32.add×173, local.tee×132, local.set×128 |
| 8 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 34 | 3,990 | 2,051 | local.get×619, i32.const×250, local.set×172, i32.add×101, local.tee×99 |
| 9 | `(i32 i32 i32 i32) -> ()` | 29 | 3,272 | 1,826 | local.get×749, local.tee×214, select×149, i32.const×97, i32.lt_s×78 |
| 10 | `(i32 i32 i32) -> ()` | 20 | 3,518 | 1,626 | local.get×475, i32.const×238, i32.add×87, local.set×84, local.tee×80 |
| 11 | `(i32 i32 i32) -> (i32)` | 30 | 2,985 | 1,579 | local.get×405, i32.const×226, local.set×135, i32.add×87, end×87 |
| 12 | `(i32 i32 i32 i32 i32) -> ()` | 30 | 2,782 | 1,478 | local.get×437, i32.const×198, local.set×104, i32.add×82, local.tee×65 |
| 13 | `(i32) -> ()` | 4 | 2,752 | 1,290 | local.get×349, i32.load×205, local.tee×119, end×116, i32.const×115 |
| 14 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 62 | 5,921 | 3,200 | local.get×1033, i32.const×375, local.set×294, i32.add×154, br_if×145 |
| 15 | `(i32 i32 i32) -> ()` | 33 | 2,920 | 1,226 | local.get×313, i32.const×117, f64.const×93, local.tee×74, br_if×65 |
| 16 | `(i32 i32 i32) -> ()` | 24 | 2,117 | 1,186 | local.get×373, i32.add×237, i32.const×168, i32.xor×114, local.tee×85 |
| 17 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 47 | 1,699 | 887 | local.get×246, i32.const×128, local.set×75, i32.add×66, local.tee×51 |
| 18 | `(i32 i32) -> ()` | 28 | 1,422 | 746 | local.get×219, i32.add×87, i32.load×72, i32.const×68, local.set×59 |
| 19 | `(i32 i32) -> ()` | 7 | 1,187 | 655 | local.get×201, i32.const×103, local.tee×46, i32.add×45, i32.sub×40 |
| 20 | `(i32 i32 i32) -> (i32)` | 11 | 1,222 | 656 | local.get×144, i32.const×121, i32.add×55, local.set×50, local.tee×32 |
| 21 | `(i32 i32) -> ()` | 53 | 1,168 | 519 | local.get×189, local.set×81, i32.load×81, i32.store×54, end×29 |
| 22 | `(i32 i32 i32 i32) -> (i32)` | 12 | 1,145 | 571 | local.get×147, i32.const×103, local.tee×38, end×27, i32.store×25 |
| 23 | `(i32 i32 i32 i32 i32 i32) -> ()` | 10 | 1,037 | 556 | local.get×173, i32.const×84, i32.add×42, local.tee×28, br_if×26 |
| 24 | `(i32 i32) -> (i32)` | 2 | 1,168 | 484 | local.get×131, i32.const×83, i32.add×39, i32.load×26, i64.store×26 |
| 25 | `(i32) -> ()` | 5 | 1,171 | 548 | local.get×135, i32.const×94, i32.store×43, i32.load×35, local.tee×32 |
| 26 | `(i32 i32) -> ()` | 27 | 1,008 | 491 | local.get×162, i32.load×54, local.tee×54, i32.store×54, end×29 |
| 27 | `(i32 i32 i32 i32 i32) -> (i32)` | 8 | 898 | 481 | local.get×156, i32.add×57, i32.const×47, local.tee×23, i32.store8×20 |
| 28 | `(i32 i32 i32 i32 i32 i32) -> (i32)` | 15 | 905 | 452 | local.get×161, i32.const×56, local.set×51, i32.store×38, local.tee×22 |
| 105 | `(i32 i32) -> (i32)` | 121 | 21,269 | 9,840 | local.get×3018, i32.const×1239, local.set×579, end×467, i32.add×450 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
00010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899
light borders not of the chunk's sizeface layout direction or diagonal out of rangeruns it does not decodeno runs to decodenull pointer passed to rustrecursive use of an object detected which would le
a reused light without the lightchunk sizeuniform lighthood runs startborder kindsky seed gridcentre lightcentre light kindkeep bitshood entrystore slotopen sky faceskeyed lightneighbour bitmask
resumesteerdepenetrationRisechunkHashmeshLightchunkIngestblockEditsmovementTicknetReadnetSendcoreFramereplaySteplightComputebloxd-wasm debug trap
h/.rustup/toolchains/1.99.0-x86_64-unknown-linux-gnu/lib/rustlib/src/rust/library/alloc/src/string.rs
assertion failed: r.len() == att.len() && gb.len() == att.len() && queue.len().is_power_of_two()
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core/src/slice/sort/shared/smallsort.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/sys/sync/rwlock/no_threads.rs
a formatting trait implementation returned an error when the underlying stream did not
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/raw_vec/mod.rs
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/std/src/panicking.rs
assertion failed: sky.len() == att.len() && queue.len().is_power_of_two() &&
assertion failed: blk.len() == att.len() && queue.len().is_power_of_two() &&
assertion failed: l.len() == att.len() && queue.len().is_power_of_two() &&
/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/alloc/src/fmt.rs
{"a":"","b":""}malformed voxel-crunch runschunk size must be non-zero
Errorpayload truncateda count past its boundpayload not word-aligned
d/index.crates.io-1949cf8c6b5b557f/dlmalloc-0.2.14/src/dlmalloc.rs
A directions is not each direction once, then the first ones again
attempted to take ownership of Rust value while it was borrowed
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 30,806 |
| `i32.const` | 13,995 |
| `local.set` | 6,187 |
| `i32.add` | 6,128 |
| `local.tee` | 5,395 |
| `end` | 4,568 |
| `i32.load` | 3,980 |
| `br_if` | 3,268 |
| `i32.store` | 2,861 |
| `block` | 2,031 |
| `if` | 1,895 |
| `i32.and` | 1,752 |
| `i32.shl` | 1,587 |
| `call` | 1,505 |
| `br` | 1,261 |
| `i32.sub` | 1,202 |
| `i32.eqz` | 994 |
| `i32.load8_u` | 955 |
| `select` | 866 |
| `i64.const` | 860 |
| `i32.or` | 805 |
| `i64.store` | 765 |
| `i32.store8` | 723 |
| `i32.eq` | 638 |
| `i32.gt_u` | 634 |

## Custom sections

- `name` · 23 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 173/173 (degraded: 0)
