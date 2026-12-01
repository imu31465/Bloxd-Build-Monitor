# WASM module: `bloxd_wasm_shader_pack_bg`

> environment **staging.bloxd.io** · build `1zrnn8.1a81ae0c` · analyzed 2026-12-02T00:56:55+09:00
> source: https://staging.bloxd.io/static/media/bloxd_wasm_shader_pack_bg.25c7f4c17e704be53ffc.wasm
> 349,759 bytes (341.6 KB) · sha256 `4ef604d31c8c09b5…` · parser: `scripts/wasm_inspect.py` (clean-room W3C binary format)

## Changes since the previous archived build

- size 303,820 → 349,759 bytes (+45,939)
- defined functions 265 → 269
- code bytes 256,592 → 282,183
- data bytes 44,569 → 64,838
- name-section module id `0febeb073e8b6442.1190` → `f773d4db80edd94c.1201`
- export identifiers rotated by the obfuscator: 1/29 names kept (identifier names are randomly assigned per build; compare signatures instead)
- new embedded strings: `${SHADER_PACK_API_VERSION}${SHADER_PACK_INPUTS_VAR}// Smooth`; `, BLOXD_LIGHTING was removed in apiVersion 5; test bloxdLit(`; `@compute @workgroup_size(1)fn bloxdValidateSkyCells(@builtin`; `BloxdOpaqueBehindThe mean of bloxdAirShadow((i + offset) / c`; `BloxdSkyInThe Earth sky's colour at sky.position, as the eng`; `BloxdSurfaceTexel width and height of the textures bloxdTexe`
- removed embedded strings: `    rg8unorm rg8snorm rg8uint rg8sint rg16unorm rg16snorm rg`; `    texture_depth_2d texture_depth_2d_array texture_depth_cu`; `    texture_storage_1d texture_storage_2d texture_storage_2d`; `${SHADER_PACK_API_VERSION}${SHADER_PACK_INPUTS_VAR}bloxdPack`; `, BLOXD_LIGHTING was removed in apiVersion 5; test bloxdLit(`; `/rustc/b940084d7eb6a299eb4bfeb8e34901bc051e7ac4/library/core`

## Overview

| Metric | Value |
|---|---|
| Functions defined / imported | 269 / 10 |
| Exports / imports | 29 / 10 |
| Code bytes (function bodies) | 282,183 (275.6 KB) |
| Total local variables | 1,955 |
| Instructions (scanable bodies) | 139,244 |
| Data segments / bytes | 128 / 64,838 |
| Element segments / entries | 1 / 94 |
| Memories / tables / globals | 1 / 1 / 3 |
| name-section module id | `f773d4db80edd94c.1201` |
| Sections | 12 |

## Sections

| id | Section | Bytes | Items |
|---|---|---:|---:|
| 1 | type | 318 | 38 |
| 2 | import | 121 | 10 |
| 3 | function | 271 | 269 |
| 4 | table | 5 | 1 |
| 5 | memory | 3 | 1 |
| 6 | global | 25 | 3 |
| 7 | export | 232 | 29 |
| 9 | element | 190 | 1 |
| 12 | datacount | 2 | — |
| 10 | code | 282,632 | 269 |
| 11 | data | 65,891 | 128 |
| 0 | custom:name | 29 | — |

## Types

38 function types; top shapes: `(i32 i32) -> ()` ×1, `(i32 i32) -> (i32)` ×1, `(i32 i32 i32) -> ()` ×1, `(i32) -> ()` ×1, `(i32 i32 i32) -> (i32)` ×1, `() -> (i32 i32)` ×1, `(i32 i32 i32 i32) -> ()` ×1, `() -> ()` ×1

## Imports

10 imported items (JS callbacks and shared state):

| # | module.name | kind | type |
|---:|---|---|---|
| 0 | `NXb4.iqUq` | func | `(i32 i32) -> ()` |
| 1 | `NXb4.Dpob` | func | `(i32) -> ()` |
| 2 | `NXb4.JFtE` | func | `(i32) -> (i32)` |
| 3 | `NXb4.gNgu` | func | `(i32 i32) -> (f64)` |
| 4 | `NXb4.vrF1` | func | `(i32 i32) -> ()` |
| 5 | `NXb4.j3Xw` | func | `(i32) -> (i32)` |
| 6 | `NXb4.aCcZ` | func | `(i32 i32) -> (i32)` |
| 7 | `NXb4.Iz8K` | func | `(i32) -> (i32)` |
| 8 | `NXb4.FYCf` | func | `(i32 i32) -> ()` |
| 9 | `NXb4.VkGs` | func | `(i32 i32) -> (i32)` |

## Exports

29 exported items — the API surface consumed by the JS glue:

| name | kind | index | type |
|---|---|---:|---|
| `Jfxm` | func | 213 | `(i32) -> (i32 i32 i32 i32)` |
| `KOv1` | func | 223 | `(i32) -> (i32 i32)` |
| `JRE6` | func | 226 | `(i32) -> (i32 i32)` |
| `ca8K` | func | 227 | `(i32) -> (i32 i32)` |
| `dN61` | func | 225 | `(i32) -> (i32 i32)` |
| `c3qh` | func | 277 | `() -> (i32)` |
| `Q6M8` | func | 195 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` |
| `zw6E` | func | 274 | `() -> ()` |
| `bN54` | func | 231 | `() -> (i32 i32)` |
| `BtdB` | func | 222 | `(i32) -> (i32 i32)` |
| `AQE4` | func | 214 | `(i32) -> (i32 i32 i32 i32)` |
| `Iont` | func | 274 | `() -> ()` |
| `Mfnq` | func | 228 | `(i32) -> (i32 i32)` |
| `nLHN` | func | 221 | `(i32) -> (i32 i32)` |
| `IlJ2` | func | 205 | `(i32 i32) -> (i32)` |
| `aqDG` | func | 152 | `(i32 i32) -> ()` |
| `v2uo` | func | 232 | `() -> (i32 i32)` |
| `BUgU` | func | 206 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `pEvH` | global | 1 | `` |
| `v6Bd` | func | 249 | `(i32 i32 i32) -> ()` |
| `XNDX` | func | 198 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32 i32)` |
| `sFJ6` | func | 233 | `() -> (i32 i32)` |
| `R9lO` | global | 2 | `` |
| `naTP` | func | 207 | `(i32 i32 i32 i32) -> (i32)` |
| `nK0A` | func | 230 | `() -> (i32 i32)` |
| `S0vr` | func | 224 | `(i32) -> (i32 i32)` |
| `siQg` | func | 203 | `(i32 i32 f64 f64 i32 i32) -> (i32 i32 i32 i32)` |
| `RB1W` | func | 220 | `(i32) -> (i32 i32)` |
| `memory` | memory | 0 | `` |

> Note: export identifiers in Bloxd wasm builds are randomly re-assigned each build; use signatures and counts for comparisons.

## Memory, tables, globals

- memory 0: min 18 pages · max ∞ · shared=False
- table 0: funcref · min 95 · max 95
- globals: 3 (1 mutable); sample: `i32` = i32.const 1048576, `i32` = i32.const 1117760, `i32` = i32.const 1118340

## Functions

- 269 bodies · 282,183 code bytes · avg 1.0 KB
- instruction scan: 269 bodies fully decoded, 0 degraded (unknown/extension opcodes)

| Body size | Functions |
|---|---:|
| <= 32 bytes | 48 |
| <= 64 bytes | 18 |
| <= 128 bytes | 26 |
| <= 256 bytes | 28 |
| <= 512 bytes | 66 |
| <= 1024 bytes | 42 |
| <= 2048 bytes | 16 |
| <= 4096 bytes | 14 |
| <= 8192 bytes | 5 |
| <= 16384 bytes | 5 |
| > 16384 bytes | 1 |

Largest functions:

| # | type | locals | body bytes | instructions | dominant opcodes |
|---:|---|---:|---:|---:|---|
| 0 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 24 | 9,636 | 5,162 | local.get×1194, i32.const×998, local.set×538, i32.add×280, end×258 |
| 1 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 25 | 9,120 | 4,881 | local.get×1117, i32.const×931, local.set×521, end×255, i32.and×236 |
| 2 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 25 | 9,068 | 4,863 | local.get×1115, i32.const×931, local.set×521, end×255, i32.and×236 |
| 3 | `() -> ()` | 46 | 9,793 | 4,624 | local.get×1231, i32.const×736, local.set×251, end×250, i32.add×218 |
| 4 | `(i32 i32 i32 i32 i32) -> ()` | 54 | 8,946 | 4,688 | local.get×1854, local.tee×608, select×392, i32.const×289, i32.load×194 |
| 5 | `(i32 i32 i32 i32 i32 i32 i32) -> ()` | 28 | 6,150 | 3,172 | local.get×886, i32.const×451, local.set×291, end×164, i32.add×120 |
| 6 | `(i32 i32 i32 i32) -> ()` | 22 | 5,621 | 2,763 | local.get×684, i32.const×482, i32.add×158, br_if×157, end×156 |
| 7 | `(i32) -> (i32)` | 10 | 4,929 | 2,157 | local.get×505, i32.const×449, i32.store×204, local.tee×154, i32.load×105 |
| 8 | `(i32 i32 i32 i32 i32 i32) -> ()` | 28 | 3,169 | 1,696 | local.get×424, i32.const×284, local.set×145, end×87, i32.add×85 |
| 9 | `(i32 i32 i32) -> ()` | 23 | 4,241 | 2,242 | local.get×562, i32.const×444, i32.add×106, end×98, local.set×92 |
| 10 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 31 | 3,096 | 1,575 | local.get×410, i32.const×154, local.tee×94, local.set×90, i32.add×86 |
| 11 | `(i32 i32 i32) -> ()` | 3 | 3,236 | 1,462 | i64.const×372, local.get×222, i64.or×161, i64.and×140, i64.shl×92 |
| 12 | `(i32 i32 i32) -> ()` | 4 | 3,201 | 1,434 | i64.const×346, local.get×219, i64.or×150, i64.and×128, i64.shl×84 |
| 13 | `(i32 i32 i32 i32 i32 i32) -> ()` | 28 | 2,629 | 1,426 | local.get×340, i32.const×251, local.set×134, end×74, local.tee×71 |
| 14 | `(i32 i32 i32 i32 i32 i32) -> ()` | 28 | 2,626 | 1,424 | local.get×340, i32.const×249, local.set×133, end×74, local.tee×73 |
| 15 | `(i32 i32 i32 i32 i32 i32) -> ()` | 28 | 2,567 | 1,402 | local.get×332, i32.const×257, local.set×136, end×73, i32.add×69 |
| 16 | `() -> ()` | 21 | 2,386 | 1,085 | local.get×294, i32.const×177, i32.load×85, call×67, local.tee×65 |
| 17 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 12 | 2,684 | 1,366 | local.get×377, i32.const×209, local.set×95, i32.add×91, local.tee×80 |
| 18 | `(i32 i32 i32 i32 i32 i32 i32 i32) -> ()` | 12 | 1,743 | 833 | local.get×262, i32.const×100, local.set×55, i32.add×52, i32.load×50 |
| 19 | `(i32 i32 i32) -> ()` | 28 | 3,486 | 1,722 | local.get×473, i32.const×195, local.tee×107, i32.add×93, local.set×85 |
| 21 | `(i32 i32) -> ()` | 19 | 1,621 | 757 | local.get×186, i32.const×91, local.tee×47, i32.load×42, i32.add×42 |
| 22 | `(i32 i32 i32 i32) -> ()` | 16 | 1,823 | 939 | local.get×260, i32.const×105, i32.add×56, local.set×56, end×50 |
| 30 | `(i32 i32) -> ()` | 27 | 2,061 | 1,051 | local.get×231, i32.const×175, local.set×82, i32.add×60, local.tee×57 |
| 43 | `(i32 i32) -> ()` | 25 | 1,718 | 848 | local.get×208, i32.const×139, local.set×79, local.tee×43, end×42 |
| 65 | `(i32 i32 i32) -> ()` | 5 | 2,108 | 1,015 | i32.const×210, local.get×207, local.tee×66, i32.add×47, local.set×44 |
| 185 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32)` | 110 | 84,070 | 40,173 | local.get×10534, i32.const×5346, local.set×2321, local.tee×2238, i32.add×2163 |
| 188 | `(i32 i32 i32 i32 i32 i32 i32 i32 i32 i32) -> (i32 i32 i32 i32)` | 27 | 3,165 | 1,516 | local.get×473, i32.const×190, local.set×96, i32.store×82, end×80 |
| 193 | `(i32 i32 f64 f64 i32 i32) -> (i32 i32 i32 i32)` | 30 | 3,118 | 1,545 | local.get×433, i32.const×188, local.set×93, end×91, i32.load×70 |
| 196 | `(i32 i32 i32 i32) -> (i32 i32 i32 i32)` | 24 | 1,901 | 949 | local.get×257, i32.const×151, local.set×73, end×49, i32.add×42 |
| 223 | `() -> (i32 i32)` | 39 | 6,225 | 2,760 | local.get×762, i32.const×369, local.set×167, i32.add×152, end×139 |

## Embedded strings (data segments)

60 printable strings ≥6 chars; largest:

```
terrainmodelsundefinedDefined for liquids, enabling bloxdOpaqueBehind().Defined for liquids and non-strict games.Defined in strict games, which enforce visibility.bloxdFragmentBlockPositionbloxdShadow
Each textureId has a name: bloxdTextureId followed by its texture pack filename, e.g. bloxdTextureIdGrassTop for grass_top.png. For animated textures,skip the frame number, e.g. bloxdTextureIdLava for
The 3x3 texels around uv, whole texels apart at round(mipLevel): entry(dy + 1) * 3 + dx + 1 is bloxdTexel(textureId, uv + vec2f(dx, dy) /vec2f(bloxdTextureSize(mipLevel)), mipLevel), dx along u and dy
The sky's colour in a direction, e.g. for reflections: what bloxdSkyLightreturns there, or bloxdDefaultSkyLight in a pack without it, or in gameswith a skybox, its colour. That includes the Earth sky'
Packs can't declare names starting with bloxd, other than the hook functions bloxd<Terrain|Liquid|Model><Vertex|Surface|Light>, bloxdSkyLight and bloxdCloudTexture.WGSL names can't start with two unde
BloxdOpaqueBehindThe mean of bloxdAirShadow((i + offset) / count) for i = 0 to count - 1, inone call: count taps evenly spaced from the camera to the fragment. offset isclamped 0-1 and moves every tap
A line starting with # must be #define, #ifdef, #ifndef, #else or #endif.defineifdefifndefelseendifThis #ifdef or #ifndef already has an #else.#define takes only a flag name; values use const.Names st
pack_var<private> bloxdValidationP: vec4f;    let p = bloxdValidationP;@vertexfn bloxdValidateVertex(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {    let p = vec4f(f32(i));    return ve
BloxdSkyInThe Earth sky's colour at sky.position, as the engine draws it: sunlightscattered by the air, by sky's settings from luminance to tint. Changethose to change it. It reads nothing else of sky
@compute @workgroup_size(1)fn bloxdValidateSkyCells(@builtin(global_invocation_id) g: vec3u) {    bloxdValidationP = vec4f(vec3f(g), 1.0);vec2iparray<vec4f, 9>(p, p, p, p, p, p, p, p, p)vec4u(p)vec3u(
called `Option::unwrap()` on a `None` value0001020304050607080910111213141516171819202122232425262728293031323334353637383940414243444546474849505152535455565758596061626364656667686970717273747576777
bloxdTerrainVertexbloxdTerrainSurfacebloxdTerrainLightbloxdLiquidVertexbloxdLiquidSurfacebloxdLiquidLightbloxdModelVertexbloxdModelSurfacebloxdModelLightbloxdDefaultSurfacebloxdDefaultLightbloxdDefaul
Using a fragment's position and normal, identify the block's world position.Terrain looks half a block behind the face, and models 1/64 behind. Wherethat point is inside a placed block model's own blo
BloxdSurfaceTexel width and height of the textures bloxdTexel reads for round(mipLevel):atlas textures, which all share the same size, or a face's own texture, e.g.one player's skin. 1 by 1 for faces 
pathsourcetexture namealias namealias texturelineNumlinePosmessagemessage typeterrainwatermodelsskylightingmovesGeometryanimatedsceneDepthsunShadowsstrictdiagnostic filediagnostic message
position: vec3f, normal: vec3ft: f32offset: f32, count: u32textureId: u32, uv: vec2f, mipLevel: f32vec4fmipLevel: f32vec2uarray<vec4f, 9>direction: vec3fsky: BloxdSkyInBloxdSkycover: f32
Sunlight or moonlight reaching this fragment, along bloxdShadowDirection():0 in shadow, 1 lit. Falls as the sun or moon sets, and as faces turn away.1 on flags.emissive faces.
, BLOXD_LIGHTING was removed in apiVersion 5; test bloxdLit() in code instead.This conditional isn't closed with #endif before the end of the file.bloxdSkyLight
Like bloxdShadow, but at a point between the camera (t = 0) and the fragment(t = 1), t clamped. Blurred to whole blocks; players, mobs, items cast none.
start from a bloxdDefault* function or copy an inputstart from bloxdDefaultSkyLight, overwriting its colour for a sky of its own0123456789abcdefABCDEF
```

## Opcode histogram (aggregated)

| opcode | count |
|---|---:|
| `local.get` | 36,394 |
| `i32.const` | 19,844 |
| `local.set` | 8,444 |
| `local.tee` | 7,370 |
| `i32.add` | 6,904 |
| `end` | 6,763 |
| `i32.load` | 5,482 |
| `br_if` | 4,005 |
| `i32.store` | 3,139 |
| `block` | 2,916 |
| `i64.const` | 2,763 |
| `if` | 2,722 |
| `call` | 2,503 |
| `i32.and` | 2,312 |
| `br` | 2,305 |
| `i32.sub` | 2,068 |
| `i32.shl` | 1,603 |
| `i64.store` | 1,478 |
| `i64.load` | 1,472 |
| `i32.or` | 1,272 |
| `i32.eqz` | 1,207 |
| `i32.eq` | 1,154 |
| `i32.load8_u` | 1,040 |
| `select` | 941 |
| `loop` | 856 |

## Custom sections

- `name` · 24 bytes

## Analysis quality

- sections consumed: 12, structural errors: 0
- bodies fully decoded: 269/269 (degraded: 0)
