# Changed — Bundle Modifications Report (Part 100 / 154)

- **Updated at**: `2026-11-29T02:01 JST`
- **Part**: `100 / 154` (**421** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 099](part-099.md) · [Part 101 →](part-101.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/90.js` (welxxc.ffac0572 → 2ftl9.b431fc5e · continued)

- **File**: `bundles/bloxd.io/chunks/js/90.js` (4845 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20)

#### 3446. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26106-L26110` → after: `L26019-L26023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26019-L26023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26019-L26023) · [Before (L26106-L26110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26106-L26110)

```diff
-       const Mb = (0, eb.sb)(bb, "uHeldLightColour"),
-         Hb = (0, eb.sb)(bb, "uHeldLightPos"),
-         Vb = (0, eb.R)(bb, "vPositionW"),
-         gb = (0, eb.B)(bb);
-       return `{\n        ${(0,eb.u)(bb,"float","maxComponent",`max(${Mb}.r, max(${Mb}.g, ${Mb}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,eb.u)(bb,"float","coneCos",`${Hb}.w`)}\n            ${(0,eb.u)(bb,"float","rangeOverride",`${Mb}.a`)}\n\n            ${(0,eb. … [truncated]
+       const bt = (0, dt.Cb)(tt, "uHeldLightColour"),
+         qt = (0, dt.Cb)(tt, "uHeldLightPos"),
+         Wt = (0, dt.Q)(tt, "vPositionW"),
+         Dt = (0, dt.I)(tt);
+       return `{\n        ${(0,dt.E)(tt,"float","maxComponent",`max(${bt}.r, max(${bt}.g, ${bt}.b))`)}\n        if (maxComponent > 0.0) {\n            ${(0,dt.E)(tt,"float","coneCos",`${qt}.w`)}\n            ${(0,dt.E)(tt,"float","rangeOverride",`${bt}.a`)}\n\n            ${(0,dt. … [truncated]
```

#### 3447. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26114` → after: `L26027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26027) · [Before (L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26114)

```diff
-       return (0, eb.Y)(bb) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
+       return (0, dt.Z)(tt) ? "!var finalDiffuse: vec3f=clamp\\(" : "!vec3 finalDiffuse=clamp\\("
```

#### 3448. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26118` → after: `L26031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26031) · [Before (L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26118)

```diff
-       return (0, eb.Y)(bb) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
+       return (0, dt.Z)(tt) ? "var finalDiffuse: vec3f=clamp(" : "vec3 finalDiffuse=clamp("
```

#### 3449. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26131` → after: `L26044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26044) · [Before (L26131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26131)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,eb.vb)(bb,"vTerrainLambert","float","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    ${(0,dt.Eb)(tt,"vTerrainLambert","float","mediump")}\n    #endif\n`
```

#### 3450. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26135-L26137` → after: `L26048-L26050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26048-L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26048-L26050) · [Before (L26135-L26137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26135-L26137)

```diff
-       const Mb = (0, eb.Db)(bb, "vNormalW"),
-         Hb = (0, eb.sb)(bb, "uDirLights");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,eb.Db)(bb,"vTerrainLambert")} = ${wb>0?Array.from({length:wb},((bb,wb)=>`
+       const bt = (0, dt.Nb)(tt, "vNormalW"),
+         qt = (0, dt.Cb)(tt, "uDirLights");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,dt.Nb)(tt,"vTerrainLambert")} = ${jt>0?Array.from({length:jt},((tt,jt)=>`
```

#### 3451. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26152` → after: `L26065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26065) · [Before (L26152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26152)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,eb.j)(bb,"vec3",(0,eb.R)(bb,"vTerrainLambert"))};\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,dt.r)(tt,"vec3",(0,dt.Q)(tt,"vTerrainLambert"))};\n    #endif\n`
```

#### 3452. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26156-L26158` → after: `L26069-L26071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26069-L26071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26069-L26071) · [Before (L26156-L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26156-L26158)

```diff
-       const wb = (0, eb.d)(bb, "aPackedLightLevels", "float", "highp"),
-         Mb = (0, eb.vb)(bb, "vLightLevels", "vec4", "mediump");
-       return (0, eb.Y)(bb) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${wb}\n    #endif\n    ${Mb}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${wb}\n    ${Mb}\n    #end … [truncated]
+       const jt = (0, dt.h)(tt, "aPackedLightLevels", "float", "highp"),
+         bt = (0, dt.Eb)(tt, "vLightLevels", "vec4", "mediump");
+       return (0, dt.Z)(tt) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${jt}\n    #endif\n    ${bt}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${jt}\n    ${bt}\n    #end … [truncated]
```

#### 3453. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26164-L26165` → after: `L26077-L26078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26077-L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26077-L26078) · [Before (L26164-L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26164-L26165)

```diff
-             const Hb = 1 === Mb ? wb : `floor(${wb} / ${pb(Mb)})`;
-             return `${(0,eb._)(bb,Hb,"16.0")} / 15.0`
+             const qt = 1 === bt ? jt : `floor(${jt} / ${Kt(bt)})`;
+             return `${(0,dt.cb)(tt,qt,"16.0")} / 15.0`
```

#### 3454. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26167` → after: `L26080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26080) · [Before (L26167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26167)

```diff
-           return `{\n        ${(0,eb.u)(bb,"vec4","lightLevels",(0,eb.j)(bb,"vec4",Mb(1),Mb(16),Mb(256),`floor(${wb} / 4096.0) / 15.0`))}\n\n        ${(0,eb.u)(bb,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,eb.u)(bb,"vec3","block … [truncated]
+           return `{\n        ${(0,dt.E)(tt,"vec4","lightLevels",(0,dt.r)(tt,"vec4",bt(1),bt(16),bt(256),`floor(${jt} / 4096.0) / 15.0`))}\n\n        ${(0,dt.E)(tt,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,dt.E)(tt,"vec3","block … [truncated]
```

#### 3455. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26169-L26170` → after: `L26082-L26083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26082-L26083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26082-L26083) · [Before (L26169-L26170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26169-L26170)

```diff
-         Mb = (0, eb.zb)(bb, "aPackedLightLevels");
-       return (0, eb.Y)(bb) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${wb(`f32(${Mb} & 0xffffu)`)}\n    #else\n    ${wb(Mb)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${wb(Mb)}\n    #endif\n`
+         bt = (0, dt.Lb)(tt, "aPackedLightLevels");
+       return (0, dt.Z)(tt) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${jt(`f32(${bt} & 0xffffu)`)}\n    #else\n    ${jt(bt)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${jt(bt)}\n    #endif\n`
```

#### 3456. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26174` → after: `L26087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26087) · [Before (L26174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26174)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,eb.vb)(bb,"vLightLevels","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,dt.Eb)(tt,"vLightLevels","vec4","mediump")}\n    #endif\n`
```

#### 3457. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26178` → after: `L26091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26091) · [Before (L26178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26178)

```diff
-       return (0, eb.ab)(bb, "color", wb)
+       return (0, dt.gb)(tt, "color", jt)
```

#### 3458. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26182` → after: `L26095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26095) · [Before (L26182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26182)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,eb.u)(bb,"vec4","lightLevels",(0,eb.R)(bb,"vLightLevels"))}\n        ${Lb(bb,"vec4","lightLevels")}\n        ${(0,eb.u)(bb,"vec3","blockLightContrib",tb(bb,"lightLevels.rgb"))}\n        ${(0,eb.u)(bb,"vec3","skyLightC … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,dt.E)(tt,"vec4","lightLevels",(0,dt.Q)(tt,"vLightLevels"))}\n        ${Ct(tt,"vec4","lightLevels")}\n        ${(0,dt.E)(tt,"vec3","blockLightContrib",It(tt,"lightLevels.rgb"))}\n        ${(0,dt.E)(tt,"vec3","skyLightC … [truncated]
```

#### 3459. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26186` → after: `L26099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26099) · [Before (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26186)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,eb.u)(bb,"vec3","lightResult",`${(0,eb.R)(bb,"vLightAndOpacity")}.xyz`)}\n        ${sb(bb,"lightResult")}\n        ${Yb(bb,"lightResult")}\n    }\n    #endif\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,dt.E)(tt,"vec3","lightResult",`${(0,dt.Q)(tt,"vLightAndOpacity")}.xyz`)}\n        ${it(tt,"lightResult")}\n        ${ct(tt,"lightResult")}\n    }\n    #endif\n    #endif\n`
```

#### 3460. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26192` → after: `L26105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26105) · [Before (L26192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26192)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,eb.u)(bb,"vec4",Ab,(0,eb.R)(bb,"vLightLevels"))}\n    ${Lb(bb,"vec4",Ab)}\n    ${(0,eb.u)(bb,"vec3",Wb,(0,eb.j)(bb,"vec3","0.0"))}\n    {\n        ${(0,eb.u)(bb,"vec3","blockLightContrib",tb(bb,`${Ab}.rgb`))}\n        ${(0,eb.u) … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,dt.E)(tt,"vec4",et,(0,dt.Q)(tt,"vLightLevels"))}\n    ${Ct(tt,"vec4",et)}\n    ${(0,dt.E)(tt,"vec3",Ut,(0,dt.r)(tt,"vec3","0.0"))}\n    {\n        ${(0,dt.E)(tt,"vec3","blockLightContrib",It(tt,`${et}.rgb`))}\n        ${(0,dt.E) … [truncated]
```

#### 3461. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26197` → after: `L26110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26110) · [Before (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26197)

```diff
-       return `${(0,eb.u)(bb,"float","maxComponent",`max(${wb}.r, max(${wb}.g, ${wb}.b))`)}\n        ${(0,eb.u)(bb,"vec4","lightLevels",(0,eb.j)(bb,"vec4",Ob(bb,`${wb}.rgb`,"maxComponent"),`${wb}.w`))}\n        ${Lb(bb,"vec4","lightLevels")}`
+       return `${(0,dt.E)(tt,"float","maxComponent",`max(${jt}.r, max(${jt}.g, ${jt}.b))`)}\n        ${(0,dt.E)(tt,"vec4","lightLevels",(0,dt.r)(tt,"vec4",Vt(tt,`${jt}.rgb`,"maxComponent"),`${jt}.w`))}\n        ${Ct(tt,"vec4","lightLevels")}`
```

#### 3462. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26201` → after: `L26114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26114) · [Before (L26201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26201)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${Nb(bb,wb)}\n        ${(0,eb.Db)(bb,Sb)} = lightLevels;\n    }\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${ht(tt,jt)}\n        ${(0,dt.Nb)(tt,xt)} = lightLevels;\n    }\n    #endif\n`
```

#### 3463. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26205` → after: `L26118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26118) · [Before (L26205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26205)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,eb.u)(bb,"vec4",Ab,(0,eb.R)(bb,Sb))}\n    ${(0,eb.u)(bb,"vec3",Wb,(0,eb.j)(bb,"vec3","0.0"))}\n    {\n        ${(0,eb.u)(bb,"vec3","lightResult",`${(0,eb.R)(bb,"vLightAndOpacity")}.xyz`)}\n        ${mb(b … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    ${(0,dt.E)(tt,"vec4",et,(0,dt.Q)(tt,xt))}\n    ${(0,dt.E)(tt,"vec3",Ut,(0,dt.r)(tt,"vec3","0.0"))}\n    {\n        ${(0,dt.E)(tt,"vec3","lightResult",`${(0,dt.Q)(tt,"vLightAndOpacity")}.xyz`)}\n        ${Rt(t … [truncated]
```

#### 3464. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26209` → after: `L26122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26122) · [Before (L26209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26209)

```diff
-       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,eb.vb)(bb,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,dt.Eb)(tt,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
```

#### 3465. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26215` → after: `L26128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26128) · [Before (L26215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26215)

```diff
-       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${Mb}.a\n    #else\n        ${Gb(bb)}\n        #define BLOXD_OPACITY ${eb}.w\n    #endif\n`
+       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${bt}.a\n    #else\n        ${ut(tt)}\n        #define BLOXD_OPACITY ${dt}.w\n    #endif\n`
```

#### 3466. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26219` → after: `L26132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26132) · [Before (L26219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26219)

```diff
-       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,eb.vb)(bb,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
+       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,dt.Eb)(tt,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
```

#### 3467. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26223-L26224` → after: `L26136-L26137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26136-L26137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26136-L26137) · [Before (L26223-L26224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26223-L26224)

```diff
-       const wb = `\n            ${(0,eb.u)(bb,"vec2","pos",`floor(${(0,eb._)(bb,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                 … [truncated]
-       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,eb.r)(bb,"float","bayerDither",[{name:"position",type:"vec2"}],wb)}\n    #endif\n`
+       const jt = `\n            ${(0,dt.E)(tt,"vec2","pos",`floor(${(0,dt.cb)(tt,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                … [truncated]
+       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,dt.z)(tt,"float","bayerDither",[{name:"position",type:"vec2"}],jt)}\n    #endif\n`
```

#### 3468. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26227` → after: `L26140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26140) · [Before (L26227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26227)

```diff
-   38552: (bb, wb, Mb) => {
+   38808: (tt, jt, bt) => {
```

#### 3469. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26231-L26233` → after: `L26143-L26147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26143-L26147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26143-L26147) · [Before (L26231-L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26231-L26233)

```diff
-       g: () => tb,
-       h: () => Ob,
-       l: () => Ub,
+       e: () => qt,
+       i: () => It,
+       k: () => Vt,
+       m: () => pt,
+       n: () => nt,
```

#### 3470. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26235-L26237` → after: `L26149-L26150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26149-L26150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26149-L26150) · [Before (L26235-L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26235-L26237)

```diff
-       t: () => Lb,
-       u: () => lb,
-       y: () => Bb
+       q: () => Qt,
+       s: () => rt
```

#### 3471. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26239` → after: `L26152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26152) · [Before (L26239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26239)

```diff
-     var eb = Mb(38560);
+     var dt = bt(38816);
```

#### 3472. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26258` → after: `L26171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26171) · [Before (L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26258)

```diff
-         const wb = bb.useUbo ? bb : bb.currentEffect;
+         const jt = tt.useUbo ? tt : tt.currentEffect;
```

#### 3473. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26285` → after: `L26198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26198) · [Before (L26285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26285)

```diff
-       for (let Mb = 0; Mb < bb.lightCount * eb.c; Mb += eb.c) wb += bb.lights[Mb + eb.h.kind] === eb.f.directional ? 1 : 0;
+       for (let bt = 0; bt < tt.lightCount * dt.b; bt += dt.b) jt += tt.lights[bt + dt.e.kind] === dt.d.directional ? 1 : 0;
```

#### 3474. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26293` → after: `L26206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26206) · [Before (L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26293)

```diff
-       } = bb, pb = eb.h;
+       } = tt, Kt = dt.e;
```

#### 3475. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26295-L26296` → after: `L26208-L26209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26208-L26209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26208-L26209) · [Before (L26295-L26296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26295-L26296)

```diff
-       for (let gb = 0; gb < bb.lightCount * eb.c && Vb < 4 * wb; gb += eb.c) {
-         if (Hb[gb + pb.kind] !== eb.f.directional) continue;
+       for (let Dt = 0; Dt < tt.lightCount * dt.b && Wt < 4 * jt; Dt += dt.b) {
+         if (qt[Dt + Kt.kind] !== dt.d.directional) continue;
```

#### 3476. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26301` → after: `L26214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26214) · [Before (L26301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26301)

```diff
-           Ib = Lb > 0 ? -1 / Lb : 0;
+           Jt = Ct > 0 ? -1 / Ct : 0;
```

#### 3477. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26316` → after: `L26229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26229) · [Before (L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26316)

```diff
-         this.FO = bb, this.dedup = new pb
+         this.zJ = tt, this.dedup = new Kt
```

#### 3478. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26319` → after: `L26232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26232) · [Before (L26319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26319)

```diff
-         this.FO.YE && this.dedup.shouldWrite(bb) && function(bb, wb) {
+         this.zJ.sT && this.dedup.shouldWrite(tt) && function(tt, jt) {
```

#### 3479. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26322` → after: `L26235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26235) · [Before (L26322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26322)

```diff
-         }(bb, this.FO)
+         }(tt, this.zJ)
```

#### 3480. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26329` → after: `L26242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26242) · [Before (L26329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26329)

```diff
-       return wb || (wb = new Vb(new Float32Array(17)), Cb.set(bb, wb)), wb.due() && (Bb(bb, wb.values), wb.values[16] = bb.YE ? 1 : 0, wb.settle()), wb.version
+       return jt || (jt = new Wt(new Float32Array(17)), Tt.set(tt, jt)), jt.due() && (rt(tt, jt.values), jt.values[16] = tt.sT ? 1 : 0, jt.settle()), jt.version
```

#### 3481. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26335-L26337` → after: `L26248-L26250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26248-L26250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26248-L26250) · [Before (L26335-L26337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26335-L26337)

```diff
-       wb[0] = bb.upb[0], wb[1] = bb.upb[1], wb[2] = bb.upb[2], wb[3] = bb.sLb, wb[4] = bb.dpb[0], wb[5] = bb.dpb[1], wb[6] = bb.dpb[2], wb[7] = bb.FLb;
-       const Hb = null !== (Mb = bb.skyLightColourOverride) && void 0 !== Mb ? Mb : bb.Ppb,
-         pb = null !== (eb = bb.ambientLightColourOverride) && void 0 !== eb ? eb : bb.npb,
+       jt[0] = tt.DWt[0], jt[1] = tt.DWt[1], jt[2] = tt.DWt[2], jt[3] = tt.AQt, jt[4] = tt.aWt[0], jt[5] = tt.aWt[1], jt[6] = tt.aWt[2], jt[7] = tt.fQt;
+       const qt = null !== (bt = tt.skyLightColourOverride) && void 0 !== bt ? bt : tt.QWt,
+         Kt = null !== (dt = tt.ambientLightColourOverride) && void 0 !== dt ? dt : tt.CWt,
```

#### 3482. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26345` → after: `L26258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26258) · [Before (L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26345)

```diff
-   38414: (bb, wb, Mb) => {
+   38673: (tt, jt, bt) => {
```

#### 3483. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26348` → after: `L26261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26261) · [Before (L26348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26348)

```diff
-         [`BLOXD_PLUGIN_${bb}`]: !0
+         [`BLOXD_PLUGIN_${tt}`]: !0
```

#### 3484. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26352` → after: `L26265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26265) · [Before (L26352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26352)

```diff
-       e: () => eb
+       d: () => dt
```

#### 3485. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26355` → after: `L26268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26268) · [Before (L26355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26355)

```diff
-   38516: (bb, wb, Mb) => {
+   38775: (tt, jt, bt) => {
```

#### 3486. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26357` → after: `L26270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26270) · [Before (L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26357)

```diff
-       e: () => lb
+       d: () => Qt
```

#### 3487. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26359` → after: `L26272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26272) · [Before (L26359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26359)

```diff
-     var eb = Mb(38419);
+     var dt = bt(38681);
```

#### 3488. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26382` → after: `L26295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26295) · [Before (L26382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26382)

```diff
-           if (void 0 === wb) throw new Error(`Cannot size uniform of type "${bb}" - add it to UNIFORM_COMPONENTS`);
+           if (void 0 === jt) throw new Error(`Cannot size uniform of type "${tt}" - add it to UNIFORM_COMPONENTS`);
```

#### 3489. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26385-L26386` → after: `L26298-L26299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26298-L26299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26298-L26299) · [Before (L26385-L26386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26385-L26386)

```diff
-         if (bb.arraySize && Mb > 4 && 16 !== Mb) throw new Error(`Uniform "${bb.name}" cannot be an array of "${bb.type}"`);
-         const gb = (0, eb.Y)(wb) ? function(bb) {
+         if (tt.arraySize && bt > 4 && 16 !== bt) throw new Error(`Uniform "${tt.name}" cannot be an array of "${tt.type}"`);
+         const Dt = (0, dt.Z)(jt) ? function(tt) {
```

#### 3490. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26388` → after: `L26301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26301) · [Before (L26388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26388)

```diff
-           if (!pb.has(wb)) throw new Error(`Uniform type "${bb}" has no WGSL form - MaterialPluginManager would emit "${wb}f"`);
+           if (!Kt.has(jt)) throw new Error(`Uniform type "${tt}" has no WGSL form - MaterialPluginManager would emit "${jt}f"`);
```

#### 3491. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26401` → after: `L26314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26314) · [Before (L26401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26401)

```diff
-       if ((0, eb.Y)(Mb)) return {
+       if ((0, dt.Z)(bt)) return {
```

#### 3492. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26406-L26407` → after: `L26319-L26320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26319-L26320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26319-L26320) · [Before (L26406-L26407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26406-L26407)

```diff
-           const wb = bb.arraySize ? `[${bb.arraySize}]` : "";
-           return `uniform ${bb.type} ${bb.name}${wb};`
+           const jt = tt.arraySize ? `[${tt.arraySize}]` : "";
+           return `uniform ${tt.type} ${tt.name}${jt};`
```

#### 3493. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26412` → after: `L26325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26325) · [Before (L26412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26412)

```diff
-         if (wb) throw new Error(`Fragment uniform "${wb.name}" must not be highp`)
+         if (jt) throw new Error(`Fragment uniform "${jt.name}" must not be highp`)
```

#### 3494. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26427` → after: `L26340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26340) · [Before (L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26427)

```diff
-   38473: (bb, wb, Mb) => {
+   38739: (tt, jt, bt) => {
```

#### 3495. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26429-L26431` → after: `L26342-L26343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26342-L26343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26342-L26343) · [Before (L26429-L26431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26429-L26431)

```diff
-       B: () => tb,
-       D: () => sb,
-       F: () => zb,
+       C: () => lt,
+       E: () => St,
```

#### 3496. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26435` → after: `L26349-L26350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26349-L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26349-L26350) · [Before (L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26435)

```diff
-       S: () => Ab,
+       R: () => ct,
+       U: () => Ut,
```

#### 3497. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26437-L26440` → after: `L26352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26352) · [Before (L26437-L26440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26437-L26440)

```diff
-       Z: () => cb,
-       bb: () => Yb,
-       cb: () => Wb,
-       d: () => Zb,
+       b: () => st,
```

#### 3498. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26442` → after: `L26354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26354) · [Before (L26442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26442)

```diff
-       fb: () => rb,
+       g: () => Rt,
```

#### 3499. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26444` → after: `L26356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26356) · [Before (L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26444)

```diff
-       k: () => Bb,
+       j: () => mt,
```

#### 3500. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26447` → after: `L26359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26359) · [Before (L26447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26447)

```diff
-       r: () => Cb,
+       s: () => ot,
```

#### 3501. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26449` → after: `L26361-L26362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26361-L26362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26361-L26362) · [Before (L26449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26449)

```diff
-       x: () => Eb
+       x: () => It,
+       z: () => it
```

#### 3502. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26451-L26459` → after: `L26364-L26372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26364-L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26364-L26372) · [Before (L26451-L26459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26451-L26459)

```diff
-     var eb = Mb(38401),
-       Hb = Mb(38281),
-       pb = Mb(38432),
-       Vb = Mb(38479),
-       gb = Mb(38449),
-       lb = Mb(38468),
-       Lb = Mb(38462),
-       Ib = Mb(38458),
-       Ob = Mb(38486);
+     var dt = bt(38660),
+       qt = bt(38543),
+       Kt = bt(38694),
+       Wt = bt(38742),
+       Dt = bt(38715),
+       Qt = bt(38736),
+       Ct = bt(38729),
+       Jt = bt(38723),
+       Vt = bt(38749);
```

#### 3503. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26464` → after: `L26377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26377) · [Before (L26464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26464)

```diff
-       const Mb = new gb.o(bb.name);
+       const bt = new Dt.n(tt.name);
```

#### 3504. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26466` → after: `L26379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26379) · [Before (L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26466)

```diff
-         for (const eb of gb.e) {
+         for (const dt of Dt.h) {
```

#### 3505. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26470` → after: `L26383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26383) · [Before (L26470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26470)

```diff
-         for (const eb of gb.l) bb[eb] = wb[eb];
+         for (const dt of Dt.m) tt[dt] = jt[dt];
```

#### 3506. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26473-L26474` → after: `L26386-L26387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26386-L26387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26386-L26387) · [Before (L26473-L26474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26473-L26474)

```diff
-         if (Mb) throw new Error(`${wb.name} has textures adopt does not take`);
-         (0, gb.db)(bb, "diffuseTexture", wb.diffuseTexture ? tb(wb.diffuseTexture) : null), (0, gb.db)(bb, "opacityTexture", wb.opacityTexture ? tb(wb.opacityTexture) : null), (0, gb.db)(bb, "emissiveTexture", wb.emissiveTexture ? tb(wb.emissiveTexture) : null),
+         if (bt) throw new Error(`${jt.name} has textures adopt does not take`);
+         (0, Dt.fb)(tt, "diffuseTexture", jt.diffuseTexture ? It(jt.diffuseTexture) : null), (0, Dt.fb)(tt, "opacityTexture", jt.opacityTexture ? It(jt.opacityTexture) : null), (0, Dt.fb)(tt, "emissiveTexture", jt.emissiveTexture ? It(jt.emissiveTexture) : null),
```

#### 3507. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26478-L26479` → after: `L26391-L26392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26391-L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26391-L26392) · [Before (L26478-L26479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26478-L26479)

```diff
-             const Hb = eb.getClassName() === Ib.e.className,
-               Vb = Hb ? Ib.e : (0, pb.g)(eb.name),
+             const qt = dt.getClassName() === Jt.d.className,
+               Wt = qt ? Jt.d : (0, Kt.m)(dt.name),
```

#### 3508. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26481` → after: `L26394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26394) · [Before (L26481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26481)

```diff
-             if (!Vb || Hb && gb) throw new Error(`${wb.name}'s plugin ${eb.name} has no model feature`);
+             if (!Wt || qt && Dt) throw new Error(`${jt.name}'s plugin ${dt.name} has no model feature`);
```

#### 3509. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26496` → after: `L26409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26409) · [Before (L26496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26496)

```diff
-       const eb = (0, lb.Q)(bb);
+       const dt = (0, Qt.cb)(tt);
```

#### 3510. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26499` → after: `L26412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26412) · [Before (L26499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26499)

```diff
-         pb = null !== (wb = Hb.url) && void 0 !== wb ? wb : "",
+         Kt = null !== (jt = qt.url) && void 0 !== jt ? jt : "",
```

#### 3511. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26504` → after: `L26417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26417) · [Before (L26504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26504)

```diff
-           data: ArrayBuffer.isView(Vb) ? Vb : null
+           data: ArrayBuffer.isView(Wt) ? Wt : null
```

#### 3512. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26509` → after: `L26422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26422) · [Before (L26509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26509)

```diff
-         Lb = new lb.n(bb.isCube ? "cube" : bb.is2DArray ? "2d-array" : "2d", gb, {
+         Ct = new Qt.h(tt.isCube ? "cube" : tt.is2DArray ? "2d-array" : "2d", Dt, {
```

#### 3513. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26514` → after: `L26427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26427) · [Before (L26514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26514)

```diff
-           invertY: null !== (Mb = bb.invertY) && void 0 !== Mb ? Mb : null
+           invertY: null !== (bt = tt.invertY) && void 0 !== bt ? bt : null
```

#### 3514. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26516` → after: `L26429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26429) · [Before (L26516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26516)

```diff
-       return Lb.hasAlpha = bb.hasAlpha, Lb.level = bb.level, Lb.uvSet = bb.coordinatesIndex, Lb.getAlphaFromRGB = bb.getAlphaFromRGB, Lb.optimizeUVAllocation = bb.optimizeUVAllocation, Lb.invertZ = bb.invertZ, Lb.matrix.set(xb(bb)), (0, lb.G)(Lb, bb), Lb
+       return Ct.hasAlpha = tt.hasAlpha, Ct.level = tt.level, Ct.uvSet = tt.coordinatesIndex, Ct.getAlphaFromRGB = tt.getAlphaFromRGB, Ct.optimizeUVAllocation = tt.optimizeUVAllocation, Ct.invertZ = tt.invertZ, Ct.matrix.set(Yt(tt)), (0, Qt.M)(Ct, tt), Ct
```

#### 3515. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26522` → after: `L26435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26435) · [Before (L26522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26522)

```diff
-       return null !== (wb = (0, lb.P)(bb)) && void 0 !== wb ? wb : Fb(bb)
+       return null !== (jt = (0, Qt._)(tt)) && void 0 !== jt ? jt : ot(tt)
```

#### 3516. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26552` → after: `L26465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26465) · [Before (L26552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26552)

```diff
-       bb.released || ((0, Vb.d)(bb.source.canvas), null === (eb = bb.mirror) || void 0 === eb || eb.update(wb, Mb), (0, lb.o)(bb, wb, Mb))
+       tt.released || ((0, Wt.g)(tt.source.canvas), null === (dt = tt.mirror) || void 0 === dt || dt.update(jt, bt), (0, Qt.k)(tt, jt, bt))
```

#### 3517. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26569-L26570` → after: `L26482-L26483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26482-L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26482-L26483) · [Before (L26569-L26570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26569-L26570)

```diff
-       null === Mb || void 0 === Mb || Mb.DC().updateTextureSamplingMode(wb, Mb, !1);
-       const eb = (0, lb.Q)(bb);
+       null === bt || void 0 === bt || bt.HI().updateTextureSamplingMode(jt, bt, !1);
+       const dt = (0, Qt.cb)(tt);
```

#### 3518. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26580` → after: `L26493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26493) · [Before (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26580)

```diff
-       return wb._cachedTextureMatrix = void 0, wb._rowGenerationMatrix = void 0, wb._cachedUOffset = Number.NaN, wb.RJ = () => null, wb.getTextureMatrix().m
+       return jt._cachedTextureMatrix = void 0, jt._rowGenerationMatrix = void 0, jt._cachedUOffset = Number.NaN, jt.Hx = () => null, jt.getTextureMatrix().m
```

#### 3519. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26583` → after: `L26496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26496) · [Before (L26583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26583)

```diff
-       Kb = [Hb.YC.Zero(), Hb.YC.Zero(), Hb.YC.Zero()];
+       vt = [qt.sI.Zero(), qt.sI.Zero(), qt.sI.Zero()];
```

#### 3520. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26601-L26602` → after: `L26514-L26515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26514-L26515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26514-L26515) · [Before (L26601-L26602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26601-L26602)

```diff
-         ]) Hb.YC.TransformCoordinatesFromFloatsToRef(tb * pb - lb * pb, Cb * Vb - Lb * Vb, -.5, jb, Eb), Eb.x += lb * pb + Mb, Eb.y += Lb * Vb + eb, Eb.z += .5;
-       Ob.zpb(Ib), Ub.zpb(Ib), bb.set([Ob.x, Ob.y, Ob.z, 0, Ub.x, Ub.y, Ub.z, 0, Ib.x, Ib.y, Ib.z, 0, 0, 0, 0, 1])
+         ]) qt.sI.TransformCoordinatesFromFloatsToRef(It * Kt - Qt * Kt, Tt * Wt - Ct * Wt, -.5, Nt, nt), nt.x += Qt * Kt + bt, nt.y += Ct * Wt + dt, nt.z += .5;
+       Vt.GKt(Jt), pt.GKt(Jt), tt.set([Vt.x, Vt.y, Vt.z, 0, pt.x, pt.y, pt.z, 0, Jt.x, Jt.y, Jt.z, 0, 0, 0, 0, 1])
```

#### 3521. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26610` → after: `L26523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26523) · [Before (L26610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26610)

```diff
-         const bb = (0, lb.D)(eb.matrix);
+         const tt = (0, Qt.I)(dt.matrix);
```

#### 3522. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26612` → after: `L26525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26525) · [Before (L26612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26612)

```diff
-         if (eb.optimizeUVAllocation = !1, Hb && (Hb.optimizeUVAllocation = !1), bb)(0, gb.Z)(Mb), null === Hb || void 0 === Hb || null === (pb = Hb.RJ()) || void 0 === pb || pb.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(Hb)))
+         if (dt.optimizeUVAllocation = !1, qt && (qt.optimizeUVAllocation = !1), tt)(0, Dt.$)(bt), null === qt || void 0 === qt || null === (Kt = qt.Hx()) || void 0 === Kt || Kt.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(qt)))
```

#### 3523. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26620-L26621` → after: `L26533-L26534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26533-L26534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26533-L26534) · [Before (L26620-L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26620-L26621)

```diff
-       (0, gb.C)(bb, wb), wb.vJ.addOnce((() => {
-         (0, gb.V)(bb)
+       (0, Dt.F)(tt, jt), jt.Zx.addOnce((() => {
+         (0, Dt._)(tt)
```

#### 3524. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26638` → after: `L26551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26551) · [Before (L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26638)

```diff
-           bb[wb] = null !== (Hb = null === Mb || void 0 === Mb ? void 0 : Mb.mirror) && void 0 !== Hb ? Hb : null;
+           tt[jt] = null !== (qt = null === bt || void 0 === bt ? void 0 : bt.mirror) && void 0 !== qt ? qt : null;
```

#### 3525. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26647` → after: `L26560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26560) · [Before (L26647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26647)

```diff
-         eb = !Mb || Mb instanceof lb.n ? wb : {
+         dt = !bt || bt instanceof Qt.h ? jt : {
```

#### 3526. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26649` → after: `L26562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26562) · [Before (L26649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26649)

```diff
-           diffuseTexture: (0, lb.v)(bb.RJ(), Mb)
+           diffuseTexture: (0, Qt.s)(tt.Hx(), bt)
```

#### 3527. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26652` → after: `L26565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26565) · [Before (L26652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26652)

```diff
-       if (Hb)(0, gb.ib)(Hb, eb);
+       if (qt)(0, Dt.kb)(qt, dt);
```

#### 3528. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26674` → after: `L26587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26587) · [Before (L26674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26674)

```diff
-       const eb = null !== (Mb = (0, Ob.f)(bb)) && void 0 !== Mb ? Mb : new Ob.d(bb),
+       const dt = null !== (bt = (0, Vt.f)(tt)) && void 0 !== bt ? bt : new Vt.b(tt),
```

#### 3529. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26684` → after: `L26597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26597) · [Before (L26684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26684)

```diff
-   38649: (bb, wb, Mb) => {
+   38905: (tt, jt, bt) => {
```

#### 3530. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26686` → after: `L26599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26599) · [Before (L26686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26686)

```diff
-       return bb instanceof Float32Array ? bb : new Float32Array(bb)
+       return tt instanceof Float32Array ? tt : new Float32Array(tt)
```

#### 3531. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26690` → after: `L26603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26603) · [Before (L26690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26690)

```diff
-       return bb instanceof Uint16Array ? bb : new Uint16Array(bb)
+       return tt instanceof Uint16Array ? tt : new Uint16Array(tt)
```

#### 3532. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26695` → after: `L26608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26608) · [Before (L26695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26695)

```diff
-         UC: wb
+         II: jt
```

#### 3533. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26699` → after: `L26612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26612) · [Before (L26699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26699)

```diff
-         UC: Hb(wb)
+         II: qt(jt)
```

#### 3534. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26704-L26705` → after: `L26618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26618) · [Before (L26704-L26705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26704-L26705)

```diff
-       f: () => pb,
-       g: () => Hb
+       f: () => qt
```

#### 3535. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26708` → after: `L26621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26621) · [Before (L26708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26708)

```diff
-   39268: (bb, wb, Mb) => {
+   39544: (tt, jt, bt) => {
```

#### 3536. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26710-L26711` → after: `L26623-L26624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26623-L26624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26623-L26624) · [Before (L26710-L26711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26710-L26711)

```diff
-       b: () => tb,
-       c: () => Cb
+       d: () => It,
+       f: () => Tt
```

#### 3537. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26713-L26717` → after: `L26626-L26630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26626-L26630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26626-L26630) · [Before (L26713-L26717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26713-L26717)

```diff
-     var eb = Mb(38281),
-       Hb = Mb(38571),
-       pb = Mb(38576),
-       Vb = Mb(38397),
-       gb = Mb(38613);
+     var dt = bt(38543),
+       qt = bt(38836),
+       Kt = bt(38841),
+       Wt = bt(38654),
+       Dt = bt(38862);
```

#### 3538. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26723` → after: `L26636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26636) · [Before (L26723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26723)

```diff
-       return bb.NE && bb.isEnabled() && !bb.uMb
+       return tt.ZT && tt.isEnabled() && !tt.adt
```

#### 3539. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26730-L26731` → after: `L26643-L26644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26643-L26644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26643-L26644) · [Before (L26730-L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26730-L26731)

```diff
-       } = bb.model, lb = null === (Hb = gb.parts[Mb]) || void 0 === Hb ? void 0 : Hb.geometry, Lb = lb && (0, pb.p)(lb), Ib = gb.parts[Mb].gF;
-       if (null === lb || void 0 === lb || !lb.live || !Lb || (null === (Vb = wb.material) || void 0 === Vb ? void 0 : Vb.fillMode) > 2) throw new Error(`${wb.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
+       } = tt.model, Qt = null === (qt = Dt.parts[bt]) || void 0 === qt ? void 0 : qt.geometry, Ct = Qt && (0, Kt.n)(Qt), Jt = Dt.parts[bt].Dn;
+       if (null === Qt || void 0 === Qt || !Qt.live || !Ct || (null === (Wt = jt.material) || void 0 === Wt ? void 0 : Wt.fillMode) > 2) throw new Error(`${jt.name} is a handle without live parts in a triangle fill mode, which a pick needs`);
```

#### 3540. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26735` → after: `L26648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26648) · [Before (L26735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26735)

```diff
-         eb.gF[2 * pb] = Ib[4 * pb], eb.gF[2 * pb + 1] = Ib[4 * pb] + Ib[4 * pb + 1], eb.boxes.set(null !== (Ob = null === (Ub = wb.partBoxes) || void 0 === Ub ? void 0 : Ub.subarray(6 * pb, 6 * pb + 6)) && void 0 !== Ob ? Ob : [...lb.boundsMin, ...lb.boundsMax], 6 * pb)
+         dt.Dn[2 * Kt] = Jt[4 * Kt], dt.Dn[2 * Kt + 1] = Jt[4 * Kt] + Jt[4 * Kt + 1], dt.boxes.set(null !== (Vt = null === (pt = jt.partBoxes) || void 0 === pt ? void 0 : pt.subarray(6 * Kt, 6 * Kt + 6)) && void 0 !== Vt ? Vt : [...Qt.boundsMin, ...Qt.boundsMax], 6 * Kt)
```

#### 3541. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26741` → after: `L26654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26654) · [Before (L26741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26741)

```diff
-       if (!bb.oC) return bb.JE.pickWithRay(wb, Ob);
+       if (!tt.AI) return tt.xT.pickWithRay(jt, Vt);
```

#### 3542. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26756` → after: `L26669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26669) · [Before (L26756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26756)

```diff
-         if (!Mb.pickable(pb) || !Ob(Cb) || null === (tb = Cb.metadata) || void 0 === tb || !tb[gb.h] || Cb.metadata[gb.l]) continue;
+         if (!bt.pickable(Kt) || !Vt(Tt) || null === (It = Tt.metadata) || void 0 === It || !It[Dt.f] || Tt.metadata[Dt.m]) continue;
```

#### 3543. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26760` → after: `L26673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26673) · [Before (L26760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26760)

```diff
-           pickedPoint: new eb.YC(Ib[0], Ib[1], Ib[2]),
+           pickedPoint: new dt.sI(Jt[0], Jt[1], Jt[2]),
```

#### 3544. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26772-L26774` → after: `L26685-L26687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26685-L26687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26685-L26687) · [Before (L26772-L26774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26772-L26774)

```diff
-         lb = eb.YC.TransformCoordinatesFromFloatsToRef(pb, gb, -1, Hb, new eb.YC),
-         Lb = eb.YC.TransformCoordinatesFromFloatsToRef(pb, gb, 1 - 1e-8, Hb, new eb.YC);
-       return new Vb.f(lb, Lb.zpb(lb).normalize())
+         Qt = dt.sI.TransformCoordinatesFromFloatsToRef(Kt, Dt, -1, qt, new dt.sI),
+         Ct = dt.sI.TransformCoordinatesFromFloatsToRef(Kt, Dt, 1 - 1e-8, qt, new dt.sI);
+       return new Wt.f(Qt, Ct.GKt(Qt).normalize())
```

#### 3545. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26777` → after: `L26690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26690) · [Before (L26777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26777)

```diff
-   38734: (bb, wb, Mb) => {
+   38983: (tt, jt, bt) => {
```

#### 3546. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26779` → after: `L26692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26692) · [Before (L26779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26779)

```diff
-       d: () => Hb
+       e: () => qt
```

#### 3547. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26781` → after: `L26694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26694) · [Before (L26781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26781)

```diff
-     var eb = Mb(38566);
+     var dt = bt(38831);
```

#### 3548. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26784` → after: `L26697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26697) · [Before (L26784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26784)

```diff
-       (0, eb.q)(bb, wb, Mb, Hb), pb && bb.CO.set(pb[0], pb[1], pb[2]), Vb && bb.rotation.set(Vb[0], Vb[1], Vb[2])
+       (0, dt.p)(tt, jt, bt, qt), Kt && tt.iJ.set(Kt[0], Kt[1], Kt[2]), Wt && tt.rotation.set(Wt[0], Wt[1], Wt[2])
```

#### 3549. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26787` → after: `L26700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26700) · [Before (L26787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26787)

```diff
-   38743: (bb, wb, Mb) => {
+   38989: (tt, jt, bt) => {
```

#### 3550. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26791-L26794` → after: `L26706-L26707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26706-L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26706-L26707) · [Before (L26791-L26794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26791-L26794)

```diff
-       i: () => Ub,
-       l: () => Ob,
-       n: () => gb,
-       r: () => Ib
+       j: () => Dt,
+       m: () => Jt
```

#### 3551. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26796-L26799` → after: `L26709-L26712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26709-L26712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26709-L26712) · [Before (L26796-L26799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26796-L26799)

```diff
-     var eb = Mb(38560),
-       Hb = Mb(38752),
-       pb = Mb(38449);
-     var Vb = Mb(38473);
+     var dt = bt(38816),
+       qt = bt(38991),
+       Kt = bt(38715);
+     var Wt = bt(38739);
```

#### 3552. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26803` → after: `L26716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26716) · [Before (L26803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26803)

```diff
-         hU: wb
+         BV: jt
```

#### 3553. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26807-L26809` → after: `L26720-L26722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26720-L26722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26720-L26722) · [Before (L26807-L26809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26807-L26809)

```diff
-         k_: pb
-       } = bb.model.T_, Vb = Mb.m_();
-       eb[0] = Vb[0], eb[1] = Vb[1], eb[2] = Vb[2], 0 !== Mb.U1 ? (Hb[0] = Mb.pitch + Mb.pF[0] + Mb.cameraRotationOffset[0], Hb[1] = Mb.heading + Mb.pF[1] + Mb.cameraRotationOffset[1], Hb[2] = Mb.HO + Mb.pF[2] + Mb.cameraRotationOffset[2]) : (Hb[0] = Mb.pitch + Mb.pF[0], Hb[1] = M … [truncated]
+         J9: Kt
+       } = tt.model.W9, Wt = bt.B_();
+       dt[0] = Wt[0], dt[1] = Wt[1], dt[2] = Wt[2], 0 !== bt.j_ ? (qt[0] = bt.pitch + bt.Kn[0] + bt.cameraRotationOffset[0], qt[1] = bt.heading + bt.Kn[1] + bt.cameraRotationOffset[1], qt[2] = bt.QJ + bt.Kn[2] + bt.cameraRotationOffset[2]) : (qt[0] = bt.pitch + bt.Kn[0], qt[1] = b … [truncated]
```

#### 3554. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26818` → after: `L26731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26731) · [Before (L26818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26818)

```diff
-       Hb.fogMode = 3, Hb.fogStart = wb, Hb.fogEnd = Mb, Hb.fogColour.set(eb), bb.Spb.setBabylonFog(bb, wb, Mb, eb)
+       qt.fogMode = 3, qt.fogStart = jt, qt.fogEnd = bt, qt.fogColour.set(dt), tt.AKt.setBabylonFog(tt, jt, bt, dt)
```

#### 3555. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26826` → after: `L26739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26739) · [Before (L26826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26826)

```diff
-         pb = eb.h;
+         Kt = dt.e;
```

#### 3556. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26828-L26829` → after: `L26741-L26742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26741-L26742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26741-L26742) · [Before (L26828-L26829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26828-L26829)

```diff
-         const bb = Vb * eb.c;
-         Hb.lights[bb + pb.kind] = eb.f.directional, Hb.lights[bb + pb.vector] = Mb[Vb][0], Hb.lights[bb + pb.vector + 1] = Mb[Vb][1], Hb.lights[bb + pb.vector + 2] = Mb[Vb][2], Hb.lights.fill(Lb[Vb], bb + pb.diffuse, bb + pb.specular + 3), Hb.lights[bb + pb.range] = Number.MAX_VA … [truncated]
+         const tt = Wt * dt.b;
+         qt.lights[tt + Kt.kind] = dt.d.directional, qt.lights[tt + Kt.vector] = bt[Wt][0], qt.lights[tt + Kt.vector + 1] = bt[Wt][1], qt.lights[tt + Kt.vector + 2] = bt[Wt][2], qt.lights.fill(Ct[Wt], tt + Kt.diffuse, tt + Kt.specular + 3), qt.lights[tt + Kt.range] = Number.MAX_VA … [truncated]
```

#### 3557. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26835` → after: `L26748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26748) · [Before (L26835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26835)

```diff
-       bb.ULb = wb(bb, "camScreen", (0, Hb.j)({
+       tt.FQt = jt(tt, "camScreen", (0, qt.h)({
```

#### 3558. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26838-L26839` → after: `L26751-L26752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26751-L26752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26751-L26752) · [Before (L26838-L26839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26838-L26839)

```diff
-       })), bb.ULb.cC = !0, bb.ULb.position.set(0, 0, bb.model.T_.near + 1 / 512), bb.ULb.parent = bb.camera, bb.QE(bb.ULb);
-       const Mb = (0, pb.u)("camera_screen_mat", bb.JE);
+       })), tt.FQt.cI = !0, tt.FQt.position.set(0, 0, tt.model.W9.near + 1 / 512), tt.FQt.parent = tt.camera, tt.uT(tt.FQt);
+       const bt = (0, Kt.x)("camera_screen_mat", tt.xT);
```

#### 3559. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26841` → after: `L26754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26754) · [Before (L26841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26841)

```diff
-       bb.tLb = Mb.mirror, (eb = bb.tLb).uniqueId = Number.MAX_SAFE_INTEGER, (0, pb.ab)(eb).uniqueId = Number.MAX_SAFE_INTEGER, (0, pb.ib)(Mb, {
+       tt.yQt = bt.mirror, (dt = tt.yQt).uniqueId = Number.MAX_SAFE_INTEGER, (0, Kt.ab)(dt).uniqueId = Number.MAX_SAFE_INTEGER, (0, Kt.kb)(bt, {
```

#### 3560. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26846` → after: `L26759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26759) · [Before (L26846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26846)

```diff
-       }), bb.ULb.Bx(!1), (0, Vb.m)(bb.tLb), bb.ULb.material = bb.tLb
+       }), tt.FQt.TY(!1), (0, Wt.j)(tt.yQt), tt.FQt.material = tt.yQt
```

#### 3561. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26849` → after: `L26762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26762) · [Before (L26849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26849)

```diff
-   38566: (bb, wb, Mb) => {
+   38831: (tt, jt, bt) => {
```

#### 3562. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26855-L26857` → after: `L26768-L26770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26768-L26770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26768-L26770) · [Before (L26855-L26857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26855-L26857)

```diff
-       o: () => hb,
-       q: () => sb,
-       t: () => mb
+       n: () => zt,
+       p: () => it,
+       r: () => Rt
```

#### 3563. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26859-L26863` → after: `L26772-L26776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26772-L26776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26772-L26776) · [Before (L26859-L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26859-L26863)

```diff
-     var eb = Mb(38281),
-       Hb = Mb(38563),
-       pb = Mb(38593),
-       Vb = Mb(38571),
-       gb = Mb(38606);
+     var dt = bt(38543),
+       qt = bt(38822),
+       Kt = bt(38848),
+       Wt = bt(38836),
+       Dt = bt(38855);
```

#### 3564. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26866` → after: `L26779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26779) · [Before (L26866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26866)

```diff
-         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.k_ = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
+         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.J9 = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
```

#### 3565. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26869-L26872` → after: `L26782-L26785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26782-L26785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26782-L26785) · [Before (L26869-L26872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26869-L26872)

```diff
-     var Lb = Mb(38560),
-       Ib = Mb(38599),
-       Ob = Mb(38449),
-       Ub = Mb(38468);
+     var Ct = bt(38816),
+       Jt = bt(38853),
+       Vt = bt(38715),
+       pt = bt(38736);
```

#### 3566. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26875` → after: `L26788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26788) · [Before (L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26875)

```diff
-         this.view = new Lb.l, this.T_ = new lb, this.earthSky = null, this.nodes = new pb.i, this.meshes = new Vb.l(this.nodes)
+         this.view = new Ct.h, this.W9 = new Qt, this.earthSky = null, this.nodes = new Kt.g, this.meshes = new Wt.l(this.nodes)
```

#### 3567. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26882-L26885` → after: `L26795-L26798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26795-L26798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26795-L26798) · [Before (L26882-L26885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26882-L26885)

```diff
-           materials: (0, Ob.D)(),
-           textures: (0, Ub.I)(),
-           geometries: (0, Ib.k)(),
-           batches: (0, gb.h)(),
+           materials: (0, Vt.H)(),
+           textures: (0, pt.Q)(),
+           geometries: (0, Jt.u)(),
+           batches: (0, Dt.g)(),
```

#### 3568. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26891` → after: `L26804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26804) · [Before (L26891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26891)

```diff
-     var Cb = Mb(38613);
+     var Tt = bt(38862);
```

#### 3569. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26898-L26900` → after: `L26811-L26813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26811-L26813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26811-L26813) · [Before (L26898-L26900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26898-L26900)

```diff
-       7: pb.d.all,
-       2: pb.d.y,
-       135: pb.d.usePosition
+       7: Kt.b.all,
+       2: Kt.b.y,
+       135: Kt.b.usePosition
```

#### 3570. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26905` → after: `L26818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26818) · [Before (L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26905)

```diff
-       eb && (0, Hb.e)(eb) && bb.model.nodes.setParent(Mb, eb.row)
+       dt && (0, qt.g)(dt) && tt.model.nodes.setParent(bt, dt.row)
```

#### 3571. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26909` → after: `L26822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26822) · [Before (L26909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26909)

```diff
-       bb.position.Flb(wb, Mb, eb) || bb.position.set(wb, Mb, eb)
+       tt.position.Aat(jt, bt, dt) || tt.position.set(jt, bt, dt)
```

#### 3572. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26927` → after: `L26840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26840) · [Before (L26927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26927)

```diff
-       eb.setListed(wb.row, Mb && (0 === (Hb.flags[wb.row] & pb.f.mesh) || Number.isNaN(eb.radius[wb.row]))), eb.setFlag(wb.row, Vb.c.visible, Mb)
+       dt.setListed(jt.row, bt && (0 === (qt.flags[jt.row] & Kt.e.mesh) || Number.isNaN(dt.radius[jt.row]))), dt.setFlag(jt.row, Wt.c.visible, bt)
```

#### 3573. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26934-L26935` → after: `L26847-L26848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26847-L26848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26847-L26848) · [Before (L26934-L26935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26934-L26935)

```diff
-       } = bb, Hb = wb.row, Vb = 0 !== (Mb.nodes.flags[Hb] & pb.f.mesh);
-       Mb.meshes.setListed(Hb, !1, Vb), eb.nodes[Hb] = null, Vb && Mb.meshes.setParts(Hb, null), Mb.nodes.dispose(Hb), wb.metadata && (wb.metadata[Cb.A] = void 0)
+       } = tt, qt = jt.row, Wt = 0 !== (bt.nodes.flags[qt] & Kt.e.mesh);
+       bt.meshes.setListed(qt, !1, Wt), dt.nodes[qt] = null, Wt && bt.meshes.setParts(qt, null), bt.nodes.dispose(qt), jt.metadata && (jt.metadata[Tt.C] = void 0)
```

#### 3574. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26941-L26945` → after: `L26854-L26858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26854-L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26854-L26858) · [Before (L26941-L26945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26941-L26945)

```diff
-       MHb: bb => bb.model.view,
-       T_: bb => bb.model.T_,
-       iJ: Hb.e,
-       lpb(bb, wb) {
-         (0, Hb.e)(wb) && function(bb, wb) {
+       nqt: tt => tt.model.view,
+       W9: tt => tt.model.W9,
+       HZ: qt.g,
+       YKt(tt, jt) {
+         (0, qt.g)(jt) && function(tt, jt) {
```

#### 3575. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26952` → after: `L26865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26865) · [Before (L26952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26952)

```diff
-           if (null !== Hb && void 0 !== Hb && Hb[Cb.z] && !wb.parent) {
+           if (null !== qt && void 0 !== qt && qt[Tt.B] && !jt.parent) {
```

#### 3576. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26956` → after: `L26869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26869) · [Before (L26956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26956)

```diff
-             Hb[Cb.A] = pb, Mb.setRadius(eb, pb), Mb.setFlag(eb, Vb.c.textPlane | Vb.c.alwaysSelect, !0)
+             qt[Tt.C] = Kt, bt.setRadius(dt, Kt), bt.setFlag(dt, Wt.c.textPlane | Wt.c.alwaysSelect, !0)
```

#### 3577. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26961-L26962` → after: `L26874-L26875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26874-L26875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26874-L26875) · [Before (L26961-L26962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26961-L26962)

```diff
-       Pbb(bb, wb, Mb) {
-         (0, Hb.e)(wb) && zb(bb, wb, Mb)
+       bjt(tt, jt, bt) {
+         (0, qt.g)(jt) && lt(tt, jt, bt)
```

#### 3578. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26964` → after: `L26877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26877) · [Before (L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26964)

```diff
-       Uwb(bb, wb) {
+       zjt(tt, jt) {
```

#### 3579. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26973` → after: `L26886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26886) · [Before (L26973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26973)

```diff
-           if (0 !== (eb.flags[Vb] & pb.f.mesh) && !(0, Cb.y)(bb)) {
+           if (0 !== (dt.flags[Wt] & Kt.e.mesh) && !(0, Tt.A)(tt)) {
```

#### 3580. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26981` → after: `L26894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26894) · [Before (L26981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26981)

```diff
-   39139: (bb, wb, Mb) => {
+   39401: (tt, jt, bt) => {
```

#### 3581. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26985` → after: `L26901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26901) · [Before (L26985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26985)

```diff
-       k: () => mb,
+       j: () => Ct,
```

#### 3582. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26987-L26990` → after: `L26903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26903) · [Before (L26987-L26990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26987-L26990)

```diff
-       o: () => sb,
-       q: () => Lb,
-       r: () => Cb,
-       v: () => Ib
+       q: () => Jt
```

#### 3583. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L26992-L26997` → after: `L26905-L26910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26905-L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26905-L26910) · [Before (L26992-L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L26992-L26997)

```diff
-     var eb = Mb(39148),
-       Hb = Mb(39153),
-       pb = Mb(38563),
-       Vb = Mb(38599),
-       gb = Mb(39133),
-       lb = Mb(38714);
+     var dt = bt(39409),
+       qt = bt(39414),
+       Kt = bt(38822),
+       Wt = bt(38853),
+       Dt = bt(39398),
+       Qt = bt(38965);
```

#### 3584. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27000` → after: `L26913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26913) · [Before (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27000)

```diff
-       return bb.oC ? mb(bb, wb, Mb, Hb.d) : (0, lb.b)().meshFromArrays(wb, Mb, bb.RJ())
+       return tt.AI ? Rt(tt, jt, bt, qt.b) : (0, Qt.e)().meshFromArrays(jt, bt, tt.Hx())
```

#### 3585. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27004` → after: `L26917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26917) · [Before (L27004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27004)

```diff
-       return bb.oC ? Lb(bb, wb, Mb) : (0, lb.b)().plainMeshFromArrays(wb, Mb, bb.RJ(), !0)
+       return tt.AI ? Ct(tt, jt, bt) : (0, Qt.e)().plainMeshFromArrays(jt, bt, tt.Hx(), !0)
```

#### 3586. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27008-L27009` → after: `L26921-L26922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26921-L26922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26921-L26922) · [Before (L27008-L27009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27008-L27009)

```diff
-       if ((0, pb.e)(bb)) {
-         const Mb = (0, Vb.i)(wb);
+       if ((0, Kt.g)(tt)) {
+         const bt = (0, Wt.o)(jt);
```

#### 3587. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27011` → after: `L26924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26924) · [Before (L27011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27011)

```diff
-       } else Object.assign(new((0, lb.b)().VertexData), wb).applyToMesh(bb, !0)
+       } else Object.assign(new((0, Qt.e)().VertexData), jt).applyToMesh(tt, !0)
```

#### 3588. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27015` → after: `L26928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26928) · [Before (L27015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27015)

```diff
-       return bb.Spb.linesFromArrays(bb, wb, Mb)
+       return tt.AKt.linesFromArrays(tt, jt, bt)
```

#### 3589. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27019` → after: `L26932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26932) · [Before (L27019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27019)

```diff
-       return bb.oC ? new Hb.d(bb, wb, bb.RJ().getUniqueId(), null, !1, new Int32Array(0)) : new((0, lb.b)().Mesh)(wb, bb.RJ())
+       return tt.AI ? new qt.b(tt, jt, tt.Hx().getUniqueId(), null, !1, new Int32Array(0)) : new((0, Qt.e)().Mesh)(jt, tt.Hx())
```

#### 3590. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27023` → after: `L26936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26936) · [Before (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27023)

```diff
-       return bb.oC ? (0, pb.f)(bb, wb) : new((0, lb.b)().TransformNode)(wb, bb.RJ())
+       return tt.AI ? (0, Kt.j)(tt, jt) : new((0, Qt.e)().TransformNode)(jt, tt.Hx())
```

#### 3591. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27048` → after: `L26961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26961) · [Before (L27048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27048)

```diff
-         indices: null !== (wb = bb.ipb()) && void 0 !== wb ? wb : [],
+         indices: null !== (jt = tt.WWt()) && void 0 !== jt ? jt : [],
```

#### 3592. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27059` → after: `L26972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26972) · [Before (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27059)

```diff
-       if (!(0, pb.e)(bb[0])) return (0, lb.b)().MirroredGeometry.mergeMeshes(bb, !0, Mb, null, !1, wb);
+       if (!(0, Kt.g)(tt[0])) return (0, Qt.e)().MirroredGeometry.mergeMeshes(tt, !0, bt, null, !1, jt);
```

#### 3593. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27063` → after: `L26976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26976) · [Before (L27063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27063)

```diff
-         Ob = eb.some((bb => bb.QJ || bb.sideOrientation !== Lb.sideOrientation));
+         Vt = dt.some((tt => tt.Xx || tt.sideOrientation !== Ct.sideOrientation));
```

#### 3594. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27070` → after: `L26983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26983) · [Before (L27070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27070)

```diff
-           return (null !== (Mb = null === (eb = bb.material) || void 0 === eb ? void 0 : eb.uniqueId) && void 0 !== Mb ? Mb : -1) - (null !== (Hb = null === (pb = wb.material) || void 0 === pb ? void 0 : pb.uniqueId) && void 0 !== Hb ? Hb : -1)
+           return (null !== (bt = null === (dt = tt.material) || void 0 === dt ? void 0 : dt.uniqueId) && void 0 !== bt ? bt : -1) - (null !== (qt = null === (Kt = jt.material) || void 0 === Kt ? void 0 : Kt.uniqueId) && void 0 !== qt ? qt : -1)
```

#### 3595. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27081-L27083` → after: `L26994-L26996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R26994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L26994-L26996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L26994-L26996) · [Before (L27081-L27083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27081-L27083)

```diff
-           for (let wb = 0; wb < Mb.gF.length; wb += 4) {
-             const [pb, Vb] = [Hb + Mb.gF[wb], Mb.gF[wb + 1]], gb = tb.length - 4;
-             gb >= 0 && tb[gb + 2] === eb && tb[gb] + tb[gb + 1] === pb ? tb[gb + 1] += Vb : tb.push(pb, Vb, eb, 0), bb = Math.max(bb, pb + Vb)
+           for (let jt = 0; jt < bt.Dn.length; jt += 4) {
+             const [Kt, Wt] = [qt + bt.Dn[jt], bt.Dn[jt + 1]], Dt = It.length - 4;
+             Dt >= 0 && It[Dt + 2] === dt && It[Dt] + It[Dt + 1] === Kt ? It[Dt + 1] += Wt : It.push(Kt, Wt, dt, 0), tt = Math.max(tt, Kt + Wt)
```

#### 3596. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27088` → after: `L27001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27001) · [Before (L27088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27088)

```diff
-         Eb = `${Lb.name}_merged`,
+         nt = `${Ct.name}_merged`,
```

#### 3597. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27090-L27091` → after: `L27003-L27004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27003-L27004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27003-L27004) · [Before (L27090-L27091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27090-L27091)

```diff
-         hb = Int32Array.from(tb, ((bb, wb) => wb % 4 === 2 ? 0 : wb % 4 === 3 ? sb : bb)),
-         zb = mb(Lb.FO, Eb, Cb, Hb.d, wb ? hb : void 0);
+         zt = Int32Array.from(It, ((tt, jt) => jt % 4 === 2 ? 0 : jt % 4 === 3 ? it : tt)),
+         lt = Rt(Ct.zJ, nt, Tt, qt.b, jt ? zt : void 0);
```

#### 3598. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27097` → after: `L27010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27010) · [Before (L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27097)

```diff
-         const [bb, wb] = (0, Vb.m)(tb[Hb + 1], ((bb, wb) => Cb.positions[3 * Cb.indices[tb[Hb] + bb] + wb]));
+         const [tt, jt] = (0, Wt.v)(It[qt + 1], ((tt, jt) => Tt.positions[3 * Tt.indices[It[qt] + tt] + jt]));
```

#### 3599. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27102-L27103` → after: `L27015-L27016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27015-L27016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27015-L27016) · [Before (L27102-L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27102-L27103)

```diff
-         uniqueId: Lb.RJ().getUniqueId(),
-         Lwb: Ub,
+         uniqueId: Ct.Hx().getUniqueId(),
+         rjt: pt,
```

#### 3600. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27111-L27114` → after: `L27024-L27027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27024-L27027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27024-L27027) · [Before (L27111-L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27111-L27114)

```diff
-       const gb = (0, Vb.i)(Mb);
-       (0, Vb.j)(gb);
-       const lb = new Hb(bb, wb, bb.RJ().getUniqueId(), gb, !0, pb);
-       return (0, eb.c)(), lb
+       const Dt = (0, Wt.o)(bt);
+       (0, Wt.r)(Dt);
+       const Qt = new qt(tt, jt, tt.Hx().getUniqueId(), Dt, !0, Kt);
+       return (0, dt.d)(), Qt
```

#### 3601. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27117` → after: `L27030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27030) · [Before (L27117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27117)

```diff
-   38419: (bb, wb, Mb) => {
+   38681: (tt, jt, bt) => {
```

#### 3602. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27119-L27121` → after: `L27032-L27036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27032-L27036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27032-L27036) · [Before (L27119-L27121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27119-L27121)

```diff
-       B: () => Zb,
-       D: () => pb,
-       Db: () => Rb,
+       Ab: () => rt,
+       C: () => Vt,
+       Cb: () => Ht,
+       E: () => Jt,
+       Eb: () => ot,
```

#### 3603. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27124-L27125` → after: `L27042-L27046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27042-L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27042-L27046) · [Before (L27124-L27125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27124-L27125)

```diff
-       N: () => hb,
-       R: () => Db,
+       Lb: () => Ot,
+       M: () => et,
+       Nb: () => St,
+       P: () => zt,
+       Q: () => Mt,
```

#### 3604. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27127-L27128` → after: `L27048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27048) · [Before (L27127-L27128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27127-L27128)

```diff
-       X: () => Nb,
-       Y: () => Hb,
+       W: () => ht,
```

#### 3605. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27140-L27141` → after: `L27054-L27055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27054-L27055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27054-L27055) · [Before (L27140-L27141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27140-L27141)

```diff
-       ib: () => vb,
-       j: () => lb,
+       h: () => nt,
+       k: () => vt,
```

#### 3606. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27147` → after: `L27059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27059) · [Before (L27147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27147)

```diff
-       pb: () => Bb,
+       qb: () => ut,
```

#### 3607. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27152` → after: `L27066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27066) · [Before (L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27152)

```diff
-       vb: () => Fb,
+       xb: () => Ct,
```

#### 3608. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27154-L27155` → after: `L27068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27068) · [Before (L27154-L27155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27154-L27155)

```diff
-       yb: () => mb,
-       zb: () => rb
+       z: () => It
```

#### 3609. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27167` → after: `L27080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27080) · [Before (L27167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27167)

```diff
-       return Hb(bb) ? Mb : wb
+       return qt(tt) ? bt : jt
```

#### 3610. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27183` → after: `L27096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27096) · [Before (L27183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27183)

```diff
-       if (!Mb) throw new Error(`No WGSL name for shader type "${wb}"`);
+       if (!bt) throw new Error(`No WGSL name for shader type "${jt}"`);
```

#### 3611. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27189` → after: `L27102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27102) · [Before (L27189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27189)

```diff
-       return `${gb(bb,wb)}(${eb.join(", ")})`
+       return `${Dt(tt,jt)}(${dt.join(", ")})`
```

#### 3612. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27197` → after: `L27110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27110) · [Before (L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27197)

```diff
-       return Hb(bb) ? `var ${Mb}: ${gb(bb,wb)} = ${eb};` : `${Cb(bb,pb)}${wb} ${Mb} = ${eb};`
+       return qt(tt) ? `var ${bt}: ${Dt(tt,jt)} = ${dt};` : `${Tt(tt,Kt)}${jt} ${bt} = ${dt};`
```

#### 3613. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27201` → after: `L27114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27114) · [Before (L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27201)

```diff
-       return Hb(bb) ? `var ${Mb}: ${gb(bb,wb)};` : `${wb} ${Mb};`
+       return qt(tt) ? `var ${bt}: ${Dt(tt,jt)};` : `${jt} ${bt};`
```

#### 3614. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27205` → after: `L27118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27118) · [Before (L27205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27205)

```diff
-       return Hb(bb) ? `const ${Mb}: ${gb(bb,wb)} = ${eb};` : `const ${wb} ${Mb} = ${eb};`
+       return qt(tt) ? `const ${bt}: ${Dt(tt,jt)} = ${dt};` : `const ${jt} ${bt} = ${dt};`
```

#### 3615. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27210` → after: `L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27123) · [Before (L27210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27210)

```diff
-         return `fn ${Mb}(${eb.map((wb=>`${wb.name}: ${gb(bb,wb.type)}`)).join(", ")}) -> ${gb(bb,wb)} {${pb}}`
+         return `fn ${bt}(${dt.map((jt=>`${jt.name}: ${Dt(tt,jt.type)}`)).join(", ")}) -> ${Dt(tt,jt)} {${Kt}}`
```

#### 3616. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27212` → after: `L27125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27125) · [Before (L27212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27212)

```diff
-       return `${wb} ${Mb}(${eb.map((bb=>`${bb.type} ${bb.name}`)).join(", ")}) {${pb}}`
+       return `${jt} ${bt}(${dt.map((tt=>`${tt.type} ${tt.name}`)).join(", ")}) {${Kt}}`
```

#### 3617. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27216` → after: `L27129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27129) · [Before (L27216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27216)

```diff
-       return !wb || Hb(bb) ? "" : `${wb} `
+       return !jt || qt(tt) ? "" : `${jt} `
```

#### 3618. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27220` → after: `L27133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27133) · [Before (L27220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27220)

```diff
-       return Hb(bb) ? `attribute ${wb}: ${gb(bb,Mb)};` : `attribute ${Cb(bb,eb)}${Mb} ${wb};`
+       return qt(tt) ? `attribute ${jt}: ${Dt(tt,bt)};` : `attribute ${Tt(tt,dt)}${bt} ${jt};`
```

#### 3619. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27224` → after: `L27137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27137) · [Before (L27224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27224)

```diff
-       return Hb(bb) ? `varying ${wb}: ${gb(bb,Mb)};` : `varying ${Cb(bb,eb)}${Mb} ${wb};`
+       return qt(tt) ? `varying ${jt}: ${Dt(tt,bt)};` : `varying ${Tt(tt,dt)}${bt} ${jt};`
```

#### 3620. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27228` → after: `L27141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27141) · [Before (L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27228)

```diff
-       return Hb(bb) ? `uniform ${wb}: ${gb(bb,Mb)};` : `uniform ${Mb} ${wb};`
+       return qt(tt) ? `uniform ${jt}: ${Dt(tt,bt)};` : `uniform ${bt} ${jt};`
```

#### 3621. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27236` → after: `L27149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27149) · [Before (L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27236)

```diff
-       return Hb(bb) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${wb}}` : `void main() {${wb}}`
+       return qt(tt) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${jt}}` : `void main() {${jt}}`
```

#### 3622. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27240` → after: `L27153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27153) · [Before (L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27240)

```diff
-       return Hb(bb) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${wb}}` : `void main() {${wb}}`
+       return qt(tt) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${jt}}` : `void main() {${jt}}`
```

#### 3623. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27245` → after: `L27158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27158) · [Before (L27245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27245)

```diff
-         return [`var ${wb}Sampler: sampler;`, `var ${wb}: ${"2dArray"===Mb?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+         return [`var ${jt}Sampler: sampler;`, `var ${jt}: ${"2dArray"===bt?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 3624. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27247` → after: `L27160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27160) · [Before (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27247)

```diff
-       return `uniform highp ${"2dArray"===Mb?"sampler2DArray":"sampler2D"} ${wb};`
+       return `uniform highp ${"2dArray"===bt?"sampler2DArray":"sampler2D"} ${jt};`
```

#### 3625. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27251` → after: `L27164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27164) · [Before (L27251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27251)

```diff
-       return Hb(bb) ? `textureSample(${wb}, ${wb}Sampler, ${Mb})` : `texture2D(${wb}, ${Mb})`
+       return qt(tt) ? `textureSample(${jt}, ${jt}Sampler, ${bt})` : `texture2D(${jt}, ${bt})`
```

#### 3626. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27256` → after: `L27169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27169) · [Before (L27256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27256)

```diff
-         return `${pb?"textureSampleLevel":"textureSample"}(${wb}, ${wb}Sampler, ${Mb}, ${Lb(bb,`round(${eb})`)}${pb?`, ${pb}`:""})`
+         return `${Kt?"textureSampleLevel":"textureSample"}(${jt}, ${jt}Sampler, ${bt}, ${Ct(tt,`round(${dt})`)}${Kt?`, ${Kt}`:""})`
```

#### 3627. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27259` → after: `L27172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27172) · [Before (L27259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27259)

```diff
-       return pb ? `textureLod(${wb}, ${Vb}, ${pb})` : `texture(${wb}, ${Vb})`
+       return Kt ? `textureLod(${jt}, ${Wt}, ${Kt})` : `texture(${jt}, ${Wt})`
```

#### 3628. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27275` → after: `L27188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27188) · [Before (L27275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27275)

```diff
-       return Hb(bb) ? `vertexInputs.${wb}` : wb
+       return qt(tt) ? `vertexInputs.${jt}` : jt
```

#### 3629. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27279` → after: `L27192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27192) · [Before (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27279)

```diff
-       return Hb(bb) ? `vertexOutputs.${wb}` : wb
+       return qt(tt) ? `vertexOutputs.${jt}` : jt
```

#### 3630. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27283` → after: `L27196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27196) · [Before (L27283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27283)

```diff
-       return Hb(bb) ? `fragmentInputs.${wb}` : wb
+       return qt(tt) ? `fragmentInputs.${jt}` : jt
```

#### 3631. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27287` → after: `L27200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27200) · [Before (L27287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27287)

```diff
-       return Hb(bb) ? `uniforms.${wb}` : wb
+       return qt(tt) ? `uniforms.${jt}` : jt
```

#### 3632. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27291` → after: `L27204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27204) · [Before (L27291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27291)

```diff
-       return Hb(bb) ? `frame.${wb}` : Mb
+       return qt(tt) ? `frame.${jt}` : bt
```

#### 3633. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27311` → after: `L27224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27224) · [Before (L27311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27311)

```diff
-       return Hb(bb) ? `dpdx(${wb})` : `dFdx(${wb})`
+       return qt(tt) ? `dpdx(${jt})` : `dFdx(${jt})`
```

#### 3634. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27315` → after: `L27228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27228) · [Before (L27315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27315)

```diff
-       return Hb(bb) ? `dpdy(${wb})` : `dFdy(${wb})`
+       return qt(tt) ? `dpdy(${jt})` : `dFdy(${jt})`
```

#### 3635. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27319` → after: `L27232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27232) · [Before (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27319)

```diff
-       return Hb(bb) ? `inverseSqrt(${wb})` : `inversesqrt(${wb})`
+       return qt(tt) ? `inverseSqrt(${jt})` : `inversesqrt(${jt})`
```

#### 3636. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27323` → after: `L27236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27236) · [Before (L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27323)

```diff
-       return Hb(bb) ? `select(${eb}, ${Mb}, ${wb})` : `((${wb}) ? (${Mb}) : (${eb}))`
+       return qt(tt) ? `select(${dt}, ${bt}, ${jt})` : `((${jt}) ? (${bt}) : (${dt}))`
```

#### 3637. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27327` → after: `L27240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27240) · [Before (L27327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27327)

```diff
-       return Hb(bb) ? `((${wb}) - (${Mb}) * floor((${wb}) / (${Mb})))` : `mod(${wb}, ${Mb})`
+       return qt(tt) ? `((${jt}) - (${bt}) * floor((${jt}) / (${bt})))` : `mod(${jt}, ${bt})`
```

#### 3638. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27331` → after: `L27244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27244) · [Before (L27331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27331)

```diff
-       return Hb(bb) ? `${wb} = vec4f(${Mb}, ${wb}.a);` : `${wb}.rgb = ${Mb};`
+       return qt(tt) ? `${jt} = vec4f(${bt}, ${jt}.a);` : `${jt}.rgb = ${bt};`
```

#### 3639. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27335` → after: `L27248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27248) · [Before (L27335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27335)

```diff
-       return Hb(bb) ? `${wb} = vec4f(${wb}.rgb * (${Mb}), ${wb}.a);` : `${wb}.rgb *= ${Mb};`
+       return qt(tt) ? `${jt} = vec4f(${jt}.rgb * (${bt}), ${jt}.a);` : `${jt}.rgb *= ${bt};`
```

#### 3640. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27339` → after: `L27252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27252) · [Before (L27339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27339)

```diff
-       return Hb(bb) ? `${wb} = vec4f(${Mb}, ${wb}.w);` : `${wb}.xyz = ${Mb};`
+       return qt(tt) ? `${jt} = vec4f(${bt}, ${jt}.w);` : `${jt}.xyz = ${bt};`
```

#### 3641. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27342` → after: `L27255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27255) · [Before (L27342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27342)

```diff
-   38663: (bb, wb, Mb) => {
+   38915: (tt, jt, bt) => {
```

#### 3642. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27344-L27345` → after: `L27257-L27258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27257-L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27257-L27258) · [Before (L27344-L27345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27344-L27345)

```diff
-       d: () => pb,
-       h: () => Hb,
+       c: () => Kt,
+       e: () => qt,
```

#### 3643. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27348` → after: `L27261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27261) · [Before (L27348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27348)

```diff
-     var eb = Mb(38637);
+     var dt = bt(38892);
```

#### 3644. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27353` → after: `L27266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27266) · [Before (L27353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27353)

```diff
-       return null !== (wb = bb.vertexCount) && void 0 !== wb ? wb : bb.vertices.byteLength / (0, eb.g)(bb.usesAtlas)
+       return null !== (jt = tt.vertexCount) && void 0 !== jt ? jt : tt.vertices.byteLength / (0, dt.h)(tt.usesAtlas)
```

#### 3645. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27361` → after: `L27274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27274) · [Before (L27361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27361)

```diff
-   38657: (bb, wb, Mb) => {
+   38913: (tt, jt, bt) => {
```

#### 3646. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27363-L27364` → after: `L27276-L27277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27276-L27277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27276-L27277) · [Before (L27363-L27364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27363-L27364)

```diff
-       b: () => lb,
-       d: () => gb
+       d: () => Qt,
+       h: () => Dt
```

#### 3647. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27376` → after: `L27289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27289) · [Before (L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27376)

```diff
-       (null !== (wb = null === (Mb = bb.getBuffer()) || void 0 === Mb ? void 0 : Mb.qO) && void 0 !== wb ? wb : 0) > 0 && (eb.add(bb), 0 === Hb ? Vb(bb, null) : pb.add(bb))
+       (null !== (jt = null === (bt = tt.getBuffer()) || void 0 === bt ? void 0 : bt.EJ) && void 0 !== jt ? jt : 0) > 0 && (dt.add(tt), 0 === qt ? Wt(tt, null) : Kt.add(tt))
```

#### 3648. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27385` → after: `L27298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27298) · [Before (L27385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27385)

```diff
-             for (const Hb of Object.values(null !== (Mb = null === bb || void 0 === bb ? void 0 : bb.getVertexBuffers()) && void 0 !== Mb ? Mb : {})) {
+             for (const qt of Object.values(null !== (bt = null === tt || void 0 === tt ? void 0 : tt.getVertexBuffers()) && void 0 !== bt ? bt : {})) {
```

#### 3649. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27404` → after: `L27317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27317) · [Before (L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27404)

```diff
-       if (!wb || !(wb.qO > 0)) return;
+       if (!jt || !(jt.EJ > 0)) return;
```

#### 3650. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27406` → after: `L27319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27319) · [Before (L27406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27406)

```diff
-         eb = new Uint8Array(wb.qO);
+         dt = new Uint8Array(jt.EJ);
```

#### 3651. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27410` → after: `L27323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27323) · [Before (L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27410)

```diff
-   38668: (bb, wb, Mb) => {
+   38917: (tt, jt, bt) => {
```

#### 3652. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27413-L27414` → after: `L27326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27326) · [Before (L27413-L27414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27413-L27414)

```diff
-       c: () => pb,
-       d: () => lb,
+       e: () => Kt,
```

#### 3653. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27416-L27418` → after: `L27328-L27331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27328-L27331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27328-L27331) · [Before (L27416-L27418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27416-L27418)

```diff
-       l: () => gb,
-       m: () => Hb,
-       o: () => Lb
+       i: () => dt,
+       j: () => Dt,
+       k: () => qt,
+       n: () => Ct
```

#### 3654. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27437` → after: `L27350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27350) · [Before (L27437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27437)

```diff
-   38728: (bb, wb, Mb) => {
+   38974: (tt, jt, bt) => {
```

#### 3655. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27439-L27440` → after: `L27352-L27353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27352-L27353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27352-L27353) · [Before (L27439-L27440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27439-L27440)

```diff
-       e: () => gb,
-       f: () => eb
+       d: () => Dt,
+       g: () => dt
```

#### 3656. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27445` → after: `L27358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27358) · [Before (L27445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27445)

```diff
-       for (const Hb of null !== (wb = bb._drawWrappers) && void 0 !== wb ? wb : []) {
+       for (const qt of null !== (jt = tt._drawWrappers) && void 0 !== jt ? jt : []) {
```

#### 3657. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27452` → after: `L27365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27365) · [Before (L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27452)

```diff
-       for (const Mb of null !== (wb = bb.oR) && void 0 !== wb ? wb : []) {
+       for (const bt of null !== (jt = tt.kN) && void 0 !== jt ? jt : []) {
```

#### 3658. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27454` → after: `L27367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27367) · [Before (L27454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27454)

```diff
-         const bb = Mb.AC();
+         const tt = bt.UI();
```

#### 3659. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27469` → after: `L27382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27382) · [Before (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27469)

```diff
-           if (wb.RD()) {
+           if (jt.bM()) {
```

#### 3660. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27484` → after: `L27397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27397) · [Before (L27484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27484)

```diff
-   39052: (bb, wb, Mb) => {
+   39306: (tt, jt, bt) => {
```

#### 3661. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27489` → after: `L27401-L27402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27401-L27402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27401-L27402) · [Before (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27489)

```diff
-       h: () => Eb
+       i: () => rt,
+       l: () => nt
```

#### 3662. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27491-L27499` → after: `L27404-L27412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27404-L27412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27404-L27412) · [Before (L27491-L27499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27491-L27499)

```diff
-     var eb = Mb(39054),
-       Hb = Mb(39056),
-       pb = Mb(39059),
-       Vb = Mb(39068),
-       gb = Mb(38449),
-       lb = Mb(38468),
-       Lb = Mb(38702),
-       Ib = Mb(39072),
-       Ob = Mb(38473);
+     var dt = bt(39315),
+       qt = bt(39324),
+       Kt = bt(39332),
+       Wt = bt(39336),
+       Dt = bt(38715),
+       Qt = bt(38736),
+       Ct = bt(38956),
+       Jt = bt(39345),
+       Vt = bt(38739);
```

#### 3663. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27502` → after: `L27415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27415) · [Before (L27502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27502)

```diff
-         this.hU = bb, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = mb(bb, "base … [truncated]
+         this.BV = tt, this._defaultMat = void 0, this.allMaterials = void 0, this._blockMatIDtoTerrainID = void 0, this._idCounter = void 0, this._terrainIDtoMatObject = void 0, this._texURLtoTerrainID = void 0, this._renderMatToTerrainID = void 0, this._defaultMat = Rt(tt, "base … [truncated]
```

#### 3664. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27504` → after: `L27417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27417) · [Before (L27504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27504)

```diff
-       f6(bb) {
+       Jtt(tt) {
```

#### 3665. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27507-L27509` → after: `L27420-L27422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27420-L27422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27420-L27422) · [Before (L27507-L27509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27507-L27509)

```diff
-           var Mb = bb.hU.MO.LE(wb);
-           if (Mb.IE) {
-             var eb = Mb.IE;
+           var bt = tt.BV.DJ.JT(jt);
+           if (bt.VT) {
+             var dt = bt.VT;
```

#### 3666. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27512-L27514` → after: `L27425-L27427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27425-L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27425-L27427) · [Before (L27512-L27514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27512-L27514)

```diff
-           if (Mb.O4.length) {
-             var Hb = Mb.O4[0];
-             return (Hb = (0, Lb.d)(bb.hU, Mb, Hb)) in bb._texURLtoTerrainID || (bb._texURLtoTerrainID[Hb] = bb._idCounter++), bb._texURLtoTerrainID[Hb]
+           if (bt.w6.length) {
+             var qt = bt.w6[0];
+             return (qt = (0, Ct.i)(tt.BV, bt, qt)) in tt._texURLtoTerrainID || (tt._texURLtoTerrainID[qt] = tt._idCounter++), tt._texURLtoTerrainID[qt]
```

#### 3667. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27521` → after: `L27434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27434) · [Before (L27521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27521)

```diff
-               hU: Mb
+               BV: bt
```

#### 3668. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27523-L27525` → after: `L27436-L27438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27436-L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27436-L27438) · [Before (L27523-L27525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27523-L27525)

```diff
-             var pb = Mb.MO.LE(wb);
-             if (pb.IE) return pb.IE;
-             if (0 === pb.O4.length) {
+             var Kt = bt.DJ.JT(jt);
+             if (Kt.VT) return Kt.VT;
+             if (0 === Kt.w6.length) {
```

#### 3669. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27528` → after: `L27441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27441) · [Before (L27528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27528)

```diff
-                 (0, gb.ib)(bb, {
+                 (0, Dt.kb)(tt, {
```

#### 3670. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27535-L27541` → after: `L27448-L27454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27448-L27454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27448-L27454) · [Before (L27535-L27541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27535-L27541)

```diff
-               const wb = pb.O4,
-                 Vb = pb.f4 >= 0,
-                 lb = Vb && (0, Lb.f)(Mb, pb),
-                 Ob = !lb && (pb.K4 || Vb && wb.some((bb => Mb.MO.pbb(bb)))),
-                 Ub = wb.map((bb => sb(bb, Mb.FO.JE, Ob))),
-                 tb = lb ? gb.s.opaque : Ob ? gb.s.alphaTest : null;
-               (0, gb.ib)(bb, {
+               const jt = Kt.w6,
+                 Wt = Kt.btt >= 0,
+                 Qt = Wt && (0, Ct.l)(bt, Kt),
+                 Vt = !Qt && (Kt.jtt || Wt && jt.some((tt => bt.DJ.ott(tt)))),
+                 pt = jt.map((tt => it(tt, bt.zJ.xT, Vt))),
+                 It = Qt ? Dt.q.opaque : Vt ? Dt.q.alphaTest : null;
+               (0, Dt.kb)(tt, {
```

#### 3671. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27547` → after: `L27460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27460) · [Before (L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27547)

```diff
-                 IF: Cb
+                 Jn: Tt
```

#### 3672. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27553-L27554` → after: `L27466-L27467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27466-L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27466-L27467) · [Before (L27553-L27554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27553-L27554)

```diff
-                   pixels: null !== (Eb = pb.A4) && void 0 !== Eb ? Eb : null,
-                   layerWidth: null !== (Fb = pb.W4) && void 0 !== Fb ? Fb : null
+                   pixels: null !== (nt = Kt.dtt) && void 0 !== nt ? nt : null,
+                   layerWidth: null !== (ot = Kt.qtt) && void 0 !== ot ? ot : null
```

#### 3673. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27556-L27557` → after: `L27469-L27470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27469-L27470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27469-L27470) · [Before (L27556-L27557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27556-L27557)

```diff
-                 (0, gb.t)(bb, Hb.i, (0, Ib.f)(eb, Ub, Cb, Mb.FO.eE(), !0))
-               } else Cb && (0, gb.t)(bb, eb.c, (0, eb.i)(Cb[0] + 1, Cb[2]))
+                 (0, Dt.t)(tt, qt.g, (0, Jt.h)(dt, pt, Tt, bt.zJ.KT(), !0))
+               } else Tt && (0, Dt.t)(tt, dt.b, (0, dt.f)(Tt[0] + 1, Tt[2]))
```

#### 3674. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27573-L27574` → after: `L27486-L27487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27486-L27487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27486-L27487) · [Before (L27573-L27574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27573-L27574)

```diff
-         wb.mirror && (wb.mirror.hasAlpha = !0), wb.hasAlpha = !0, (0, Ob.bb)(bb, {
-           transparencyMode: gb.s.alphaTest,
+         jt.mirror && (jt.mirror.hasAlpha = !0), jt.hasAlpha = !0, (0, Vt.R)(tt, {
+           transparencyMode: Dt.q.alphaTest,
```

#### 3675. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27581` → after: `L27494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27494) · [Before (L27581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27581)

```diff
-       return !bb.IE && 0 === bb.O4.length && bb.alpha > 0 && bb.alpha < 1
+       return !tt.VT && 0 === tt.w6.length && tt.alpha > 0 && tt.alpha < 1
```

#### 3676. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27595` → after: `L27508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27508) · [Before (L27595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27595)

```diff
-       return (0, lb.v)(wb, {
+       return (0, Qt.s)(jt, {
```

#### 3677. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27599` → after: `L27512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27512) · [Before (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27599)

```diff
-         samplingMode: lb.j.nearestNearestMipLinear,
+         samplingMode: Qt.g.nearestNearestMipLinear,
```

#### 3678. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27608-L27610` → after: `L27521-L27523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27521-L27523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27521-L27523) · [Before (L27608-L27610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27608-L27610)

```diff
-         FO: eb
-       } = bb, Hb = (0, gb.u)(wb, eb.JE);
-       (0, gb.ib)(Hb, Ob.d), null === Mb || void 0 === Mb || Mb(Hb);
+         zJ: dt
+       } = tt, qt = (0, Dt.x)(jt, dt.xT);
+       (0, Dt.kb)(qt, Vt.b), null === bt || void 0 === bt || bt(qt);
```

#### 3679. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27612` → after: `L27525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27525) · [Before (L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27612)

```diff
-       return (0, gb.t)(Hb, Vb.g, (0, Vb.i)(eb, lb)), (0, pb.i)(Hb, (0, Lb.c)(bb)), (0, Ob.m)(lb), lb
+       return (0, Dt.t)(qt, Wt.j, (0, Wt.n)(dt, Qt)), (0, Kt.f)(qt, (0, Ct.e)(tt)), (0, Vt.j)(Qt), Qt
```

#### 3680. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27615` → after: `L27528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27528) · [Before (L27615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27615)

```diff
-   38631: (bb, wb, Mb) => {
+   38886: (tt, jt, bt) => {
```

#### 3681. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27618` → after: `L27531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27531) · [Before (L27618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27618)

```diff
-       g: () => lb
+       e: () => Qt
```

#### 3682. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27620-L27624` → after: `L27533-L27537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27533-L27537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27533-L27537) · [Before (L27620-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27620-L27624)

```diff
-     var eb = Mb(4120),
-       Hb = Mb(38637),
-       pb = Mb(38643),
-       Vb = Mb(38649),
-       gb = Mb(38657);
+     var dt = bt(3992),
+       qt = bt(38892),
+       Kt = bt(38898),
+       Wt = bt(38905),
+       Dt = bt(38913);
```

#### 3683. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27632` → after: `L27545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27545) · [Before (L27632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27632)

```diff
-       const eb = bb.DC(),
+       const dt = tt.HI(),
```

#### 3684. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27640` → after: `L27553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27553) · [Before (L27640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27640)

```diff
-             Hb = (0, pb.e)(new Uint32Array(6 * eb), eb),
+             qt = (0, Kt.f)(new Uint32Array(6 * dt), dt),
```

#### 3685. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27645` → after: `L27558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27558) · [Before (L27645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27645)

```diff
-           return Mb ? bb._releaseBuffer(Mb.buffer) : bb.RC.addOnce((() => {
+           return bt ? tt._releaseBuffer(bt.buffer) : tt.MI.addOnce((() => {
```

#### 3686. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27659` → after: `L27572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27572) · [Before (L27659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27659)

```diff
-       return !!bb && wb <= bb.qO && bb.qO <= 2 * wb + 64 * Mb
+       return !!tt && jt <= tt.EJ && tt.EJ <= 2 * jt + 64 * bt
```

#### 3687. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27672` → after: `L27585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27585) · [Before (L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27672)

```diff
-         this.terrainMatManager = bb, this.babylon = wb, this.gO = Mb, this.releasesCpuCopies = eb
+         this.terrainMatManager = tt, this.babylon = jt, this.VJ = bt, this.releasesCpuCopies = dt
```

#### 3688. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27678` → after: `L27591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27591) · [Before (L27678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27678)

```diff
-             Mb && (0, gb.d)(Mb.getWrapperBuffer())
+             bt && (0, Dt.h)(bt.getWrapperBuffer())
```

#### 3689. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27684` → after: `L27597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27597) · [Before (L27684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27684)

```diff
-           YC: wb
+           sI: jt
```

#### 3690. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27686` → after: `L27599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27599) · [Before (L27686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27686)

```diff
-           gO: Mb
+           VJ: bt
```

#### 3691. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27695` → after: `L27608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27608) · [Before (L27695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27695)

```diff
-           ZC: Ib,
+           mI: Jt,
```

#### 3692. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27699-L27700` → after: `L27612-L27613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27612-L27613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27612-L27613) · [Before (L27699-L27700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27699-L27700)

```diff
-         bb.fC || console.warn(`assignMeshData: chunk mesh "${bb.name}" missing doNotSyncBoundingInfo`), bb.name = `chunk_${Ib}_${Ob}`;
-         const tb = (0, Hb.g)(gb),
+         tt.eI || console.warn(`assignMeshData: chunk mesh "${tt.name}" missing doNotSyncBoundingInfo`), tt.name = `chunk_${Jt}_${Vt}`;
+         const It = (0, qt.h)(Dt),
```

#### 3693. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27702-L27703` → after: `L27615-L27616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27615-L27616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27615-L27616) · [Before (L27702-L27703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27702-L27703)

```diff
-           Eb = wb.UC ? (0, Vb.d)(wb.UC) : Cb > 0 ? function(bb) {
-             return (!Lb || Lb.length < bb) && (Lb = new Float32Array(bb).fill(eb.j)), Lb.subarray(0, bb)
+           nt = jt.II ? (0, Wt.c)(jt.II) : Tt > 0 ? function(tt) {
+             return (!Ct || Ct.length < tt) && (Ct = new Float32Array(tt).fill(dt.e)), Ct.subarray(0, tt)
```

#### 3694. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27707` → after: `L27620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27620) · [Before (L27707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27707)

```diff
-         bb.material = null !== Fb && void 0 !== Fb ? Fb : this.terrainMatManager.AC(Ob)
+         tt.material = null !== ot && void 0 !== ot ? ot : this.terrainMatManager.UI(Vt)
```

#### 3695. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27718` → after: `L27631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27631) · [Before (L27718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27718)

```diff
-             return eb ? eb.getWrapperBuffer() === lb : !Mb
+             return dt ? dt.getWrapperBuffer() === Qt : !bt
```

#### 3696. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27730` → after: `L27643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27643) · [Before (L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27730)

```diff
-           uI: lb,
+           fC: Qt,
```

#### 3697. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27732` → after: `L27645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27645) · [Before (L27732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27732)

```diff
-         } = this.babylon, Ob = bb.DC(), Ub = function(bb) {
+         } = this.babylon, Vt = tt.HI(), pt = function(tt) {
```

#### 3698. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27744` → after: `L27657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27657) · [Before (L27744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27744)

```diff
-           pH: Bb,
+           Wq: rt,
```

#### 3699. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27749` → after: `L27662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27662) · [Before (L27749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27749)

```diff
-         } = Hb.f;
+         } = qt.d;
```

#### 3700. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27754` → after: `L27667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27667) · [Before (L27754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27754)

```diff
-         Xb.useBoundingInfoFromGeometry || (Xb.useBoundingInfoFromGeometry = !0, Xb._boundingInfo = this.newChunkBoundingInfo()), bb.setVerticesBuffer(Eb("position", Bb, 3, Lb.FLOAT, !1), !0, eb), tb(bb, eb, Vb.length), bb.WC(), gb && bb.setVerticesData("aPackedLightLevels", Fb(gb … [truncated]
+         Bt.useBoundingInfoFromGeometry || (Bt.useBoundingInfoFromGeometry = !0, Bt._boundingInfo = this.newChunkBoundingInfo()), tt.setVerticesBuffer(nt("position", rt, 3, Ct.FLOAT, !1), !0, dt), It(tt, dt, Wt.length), tt.GI(), Dt && tt.setVerticesData("aPackedLightLevels", ot(Dt … [truncated]
```

#### 3701. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27758` → after: `L27671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27671) · [Before (L27758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27758)

```diff
-   38618: (bb, wb, Mb) => {
+   38872: (tt, jt, bt) => {
```

#### 3702. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27761-L27763` → after: `L27675-L27676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27675-L27676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27675-L27676) · [Before (L27761-L27763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27761-L27763)

```diff
-       f: () => Yb,
-       g: () => Zb,
-       i: () => cb
+       d: () => st,
+       h: () => Ht
```

#### 3703. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27767` → after: `L27680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27680) · [Before (L27767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27767)

```diff
-         this.GU = new Float64Array(54), this.useSeed = !1, this.seed = null
+         this.XV = new Float64Array(54), this.useSeed = !1, this.seed = null
```

#### 3704. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27779` → after: `L27692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27692) · [Before (L27779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27779)

```diff
-         GU: bb.GU,
+         XV: tt.XV,
```

#### 3705. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27786` → after: `L27699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27699) · [Before (L27786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27786)

```diff
-         this.enabled = !0, this.nI = new WeakMap, this.inFlight = new WeakMap
+         this.enabled = !0, this.tJ = new WeakMap, this.inFlight = new WeakMap
```

#### 3706. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27789-L27792` → after: `L27702-L27705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27702-L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27702-L27705) · [Before (L27789-L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27789-L27792)

```diff
-         const eb = this.nI.get(bb);
-         return !!eb && (eb.UC !== wb ? (this.nI.delete(bb), !1) : this.enabled && function(bb, wb) {
-           const Mb = bb.GU,
-             eb = wb.GU;
+         const dt = this.tJ.get(tt);
+         return !!dt && (dt.II !== jt ? (this.tJ.delete(tt), !1) : this.enabled && function(tt, jt) {
+           const bt = tt.XV,
+             dt = jt.XV;
```

#### 3707. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27805-L27806` → after: `L27718-L27719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27718-L27719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27718-L27719) · [Before (L27805-L27806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27805-L27806)

```diff
-         const Mb = this.nI.get(bb);
-         if (Mb && Mb.UC === wb) return Mb.inputs.seed
+         const bt = this.tJ.get(tt);
+         if (bt && bt.II === jt) return bt.inputs.seed
```

#### 3708. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27817` → after: `L27730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27730) · [Before (L27817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27817)

```diff
-           if (this.inFlight.delete(bb), "clientBfs" === Mb) return void this.nI.set(bb, {
+           if (this.inFlight.delete(tt), "clientBfs" === bt) return void this.tJ.set(tt, {
```

#### 3709. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27819` → after: `L27732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27732) · [Before (L27819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27819)

```diff
-             UC: eb
+             II: dt
```

#### 3710. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27821-L27822` → after: `L27734-L27735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27734-L27735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27734-L27735) · [Before (L27821-L27822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27821-L27822)

```diff
-           const wb = this.nI.get(bb);
-           if ("reused" === Mb && wb) return void this.nI.set(bb, {
+           const jt = this.tJ.get(tt);
+           if ("reused" === bt && jt) return void this.tJ.set(tt, {
```

#### 3711. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27824` → after: `L27737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27737) · [Before (L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27824)

```diff
-             UC: eb
+             II: dt
```

#### 3712. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27827` → after: `L27740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27740) · [Before (L27827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27827)

```diff
-         this.nI.delete(bb)
+         this.tJ.delete(tt)
```

#### 3713. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27830-L27832` → after: `L27743-L27745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27743-L27745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27743-L27745) · [Before (L27830-L27832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27830-L27832)

```diff
-     var Vb = Mb(4118),
-       gb = Mb(4120),
-       lb = Mb(38625);
+     var Wt = bt(3990),
+       Dt = bt(3992),
+       Qt = bt(38877);
```

#### 3714. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27845-L27847` → after: `L27758-L27760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27758-L27760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27758-L27760) · [Before (L27845-L27847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27845-L27847)

```diff
-     var Ib = Mb(38631),
-       Ob = Mb(38649),
-       Ub = Mb(38663);
+     var Jt = bt(38886),
+       Vt = bt(38905),
+       pt = bt(38915);
```

#### 3715. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27851` → after: `L27764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27764) · [Before (L27851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27851)

```diff
-         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.oR = tb, this.BC = !1
+         this.material = null, this.visibility = 1, this.vertexCount = 0, this.metadata = {}, this.kN = It, this.iI = !1
```

#### 3716. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27854` → after: `L27767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27767) · [Before (L27854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27854)

```diff
-         return this.BC
+         return this.iI
```

#### 3717. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27857` → after: `L27770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27770) · [Before (L27857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27857)

```diff
-         this.BC = !0
+         this.iI = !0
```

#### 3718. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27860-L27861` → after: `L27773-L27774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27773-L27774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27773-L27774) · [Before (L27860-L27861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27860-L27861)

```diff
-     var Eb = Mb(38668),
-       Fb = Mb(38675);
+     var nt = bt(38917),
+       ot = bt(38923);
```

#### 3719. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27935-L27938` → after: `L27848-L27851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27848-L27851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27848-L27851) · [Before (L27935-L27938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27935-L27938)

```diff
-     var sb = Mb(38687),
-       mb = Mb(38690);
-     var hb = Mb(38698),
-       zb = Mb(38702);
+     var it = bt(38931),
+       Rt = bt(38938);
+     var zt = bt(38947),
+       lt = bt(38956);
```

#### 3720. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27943` → after: `L27856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27856) · [Before (L27943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27943)

```diff
-         this.budget = bb, this.dg = new Map, this.heldBytes = 0, this.jobs = 0, this.forgotten = [], this.forgetAll = !1
+         this.budget = tt, this.ED = new Map, this.heldBytes = 0, this.jobs = 0, this.forgotten = [], this.forgetAll = !1
```

#### 3721. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27959-L27960` → after: `L27872-L27873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27872-L27873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27872-L27873) · [Before (L27959-L27960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27959-L27960)

```diff
-           const Ob = lb.dC;
-           let Ub = this.dg.get(Ib);
+           const Vt = Qt.LI;
+           let pt = this.ED.get(Jt);
```

#### 3722. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27970` → after: `L27883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27883) · [Before (L27970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27970)

```diff
-           }, this.dg.set(Ib, Ub)), Ub.version = Ob, Ub.bytes = tb.byteLength, Ub.used = eb, this.heldBytes += tb.byteLength, pb.push(Ib), Vb.push(tb)
+           }, this.ED.set(Jt, pt)), pt.version = Vt, pt.bytes = It.byteLength, pt.used = dt, this.heldBytes += It.byteLength, Kt.push(Jt), Wt.push(It)
```

#### 3723. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27972` → after: `L27885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27885) · [Before (L27972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27972)

```diff
-         this.heldBytes > this.budget && this.dg.size > Xb && this.forgetOldest(eb);
+         this.heldBytes > this.budget && this.ED.size > Bt && this.forgetOldest(dt);
```

#### 3724. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27983` → after: `L27896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27896) · [Before (L27983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27983)

```diff
-         const wb = [...this.dg].sort(((bb, wb) => {
+         const jt = [...this.ED].sort(((tt, jt) => {
```

#### 3725. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27992` → after: `L27905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27905) · [Before (L27992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27992)

```diff
-           this.dg.delete(Mb), this.heldBytes -= eb, this.forgotten.push(Mb)
+           this.ED.delete(bt), this.heldBytes -= dt, this.forgotten.push(bt)
```

#### 3726. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L27996-L27997` → after: `L27909-L27910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27909-L27910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27909-L27910) · [Before (L27996-L27997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L27996-L27997)

```diff
-         const wb = this.dg.get(bb);
-         wb && (this.dg.delete(bb), this.heldBytes -= wb.bytes, this.forgotten.push(bb))
+         const jt = this.ED.get(tt);
+         jt && (this.ED.delete(tt), this.heldBytes -= jt.bytes, this.forgotten.push(tt))
```

#### 3727. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28000` → after: `L27913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27913) · [Before (L28000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28000)

```diff
-         this.dg.clear(), this.heldBytes = 0, this.forgotten = [], this.forgetAll = !0
+         this.ED.clear(), this.heldBytes = 0, this.forgotten = [], this.forgetAll = !0
```

#### 3728. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28003` → after: `L27916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27916) · [Before (L28003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28003)

```diff
-         return this.dg.size
+         return this.ED.size
```

#### 3729. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28012` → after: `L27925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27925) · [Before (L28012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28012)

```diff
-         this.qO = bb, this.dg = new Map, this.job = 1, this.forgotten = [], this.forgetAll = !1
+         this.EJ = tt, this.ED = new Map, this.job = 1, this.forgotten = [], this.forgetAll = !1
```

#### 3730. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28015` → after: `L27928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27928) · [Before (L28015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28015)

```diff
-         const Mb = this.dg.get(bb);
+         const bt = this.ED.get(tt);
```

#### 3731. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28025-L28027` → after: `L27938-L27940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27938-L27940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27938-L27940) · [Before (L28025-L28027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28025-L28027)

```diff
-           }] of this.dg) {
-           if (this.dg.size <= this.qO) break;
-           Hb !== this.job && (this.dg.delete(eb), this.forgotten.push(eb))
+           }] of this.ED) {
+           if (this.ED.size <= this.EJ) break;
+           qt !== this.job && (this.ED.delete(dt), this.forgotten.push(dt))
```

#### 3732. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28036` → after: `L27949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27949) · [Before (L28036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28036)

```diff
-         wb.job = this.job, this.dg.delete(bb), this.dg.set(bb, wb)
+         jt.job = this.job, this.ED.delete(tt), this.ED.set(tt, jt)
```

#### 3733. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28039` → after: `L27952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27952) · [Before (L28039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28039)

```diff
-         this.dg.delete(bb) && this.forgotten.push(bb)
+         this.ED.delete(tt) && this.forgotten.push(tt)
```

#### 3734. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28043` → after: `L27956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27956) · [Before (L28043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28043)

```diff
-         (null === (Mb = this.dg.get(bb)) || void 0 === Mb ? void 0 : Mb.tag) === wb && this.drop(bb)
+         (null === (bt = this.ED.get(tt)) || void 0 === bt ? void 0 : bt.tag) === jt && this.drop(tt)
```

#### 3735. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28046` → after: `L27959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27959) · [Before (L28046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28046)

```diff
-         this.dg.clear(), this.forgotten = [], this.forgetAll = !0
+         this.ED.clear(), this.forgotten = [], this.forgetAll = !0
```

#### 3736. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28049` → after: `L27962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R27962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L27962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L27962) · [Before (L28049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28049)

```diff
-         return this.dg.size
+         return this.ED.size
```

#### 3737. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28095` → after: `L28008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28008) · [Before (L28095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28095)

```diff
-         return null !== (bb = null === (wb = this.busynessTracker) || void 0 === wb ? void 0 : wb.totalInFlightCount) && void 0 !== bb ? bb : 0
+         return null !== (tt = null === (jt = this.busynessTracker) || void 0 === jt ? void 0 : jt.totalInFlightCount) && void 0 !== tt ? tt : 0
```

#### 3738. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28111` → after: `L28024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28024) · [Before (L28111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28111)

```diff
-         this.hU = bb, this.terrainMatManager = wb, this.babylon = Mb, this.opts = eb, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
+         this.BV = tt, this.terrainMatManager = jt, this.babylon = bt, this.opts = dt, this.allTerrainMaterials = void 0, this._defaultMaterial = void 0, this.meshBuilder = void 0, this.workers = [], this.busynessTracker = null, this.workersStopped = !1, this.workerScanStartIndex  … [truncated]
```

#### 3739. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28114` → after: `L28027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28027) · [Before (L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28114)

```diff
-             return !(null === (wb = this.currentChunkOf(bb)) || void 0 === wb || !wb.PC)
+             return !(null === (jt = this.currentChunkOf(tt)) || void 0 === jt || !jt.kI)
```

#### 3740. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28127` → after: `L28040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28040) · [Before (L28127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28127)

```diff
-           ZC: null,
+           mI: null,
```

#### 3741. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28129-L28132` → after: `L28042-L28045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28042-L28045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28042-L28045) · [Before (L28129-L28132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28129-L28132)

```diff
-           CC: !1,
-           IC: !1,
-           vt: null,
-           sC: null
+           nI: !1,
+           VI: !1,
+           Zp: null,
+           RI: null
```

#### 3742. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28136-L28138` → after: `L28049-L28051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28049-L28051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28049-L28051) · [Before (L28136-L28138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28136-L28138)

```diff
-           return (null === (wb = Mb) || void 0 === wb ? void 0 : wb.version) !== bb.dC && (Mb = {
-             version: bb.dC,
-             runs: this.hU.XO.yC.encode(bb.GU)
+           return (null === (jt = bt) || void 0 === jt ? void 0 : jt.version) !== tt.LI && (bt = {
+             version: tt.LI,
+             runs: this.BV.OJ.wI.encode(tt.XV)
```

#### 3743. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28140` → after: `L28053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28053) · [Before (L28140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28140)

```diff
-         }, this.allTerrainMaterials = wb.allMaterials, this._defaultMaterial = wb._defaultMat, this.gO = null !== (Hb = eb.gO) && void 0 !== Hb ? Hb : 32
+         }, this.allTerrainMaterials = jt.allMaterials, this._defaultMaterial = jt._defaultMat, this.VJ = null !== (qt = dt.VJ) && void 0 !== qt ? qt : 32
```

#### 3744. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28146-L28154` → after: `L28059-L28067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28059-L28067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28059-L28067) · [Before (L28146-L28154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28146-L28154)

```diff
-           MO: Hb,
-           FO: pb
-         } = this.hU;
-         this.chunkStandIns = !(null === (bb = pb.oC) || void 0 === bb || !bb.terrain);
-         const Vb = Hb.zt,
-           gb = pb.TC,
-           lb = pb.KC === pb.jC[0],
-           Lb = Hb.kC,
-           Ob = Hb.bE,
+           DJ: qt,
+           zJ: Kt
+         } = this.BV;
+         this.chunkStandIns = !(null === (tt = Kt.AI) || void 0 === tt || !tt.terrain);
+         const Wt = qt.lp,
+           Dt = Kt.tT,
+           Qt = Kt.OI === Kt.vI[0],
+           Ct = qt.jT,
+           Vt = qt.bT,
```

#### 3745. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28156-L28160` → after: `L28069-L28073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28069-L28073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28069-L28073) · [Before (L28156-L28160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28156-L28160)

```diff
-           tb = pb.jC,
-           Cb = pb.KC,
-           Fb = Hb.wE,
-           Bb = Hb.ME,
-           sb = this.hU.LC ? function(bb, wb) {
+           It = Kt.vI,
+           Tt = Kt.OI,
+           ot = qt.dT,
+           rt = qt.qT,
+           it = this.BV.JI ? function(tt, jt) {
```

#### 3746. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28169-L28171` → after: `L28082-L28084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28082-L28084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28082-L28084) · [Before (L28169-L28171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28169-L28171)

```diff
-           }(Ob, Hb.vC) : null,
-           hb = (pb.oC ? !(null === (wb = pb.oC.terrain) || void 0 === wb || !wb.faceGroups) : pb.eE()) ? this.listFaceGroupTerrainIds(Ub) : [],
-           zb = pb.oC ? Eb.m : Eb.b;
+           }(Vt, qt.uI) : null,
+           zt = (Kt.AI ? !(null === (jt = Kt.AI.terrain) || void 0 === jt || !jt.faceGroups) : Kt.KT()) ? this.listFaceGroupTerrainIds(pt) : [],
+           lt = Kt.AI ? nt.k : nt.b;
```

#### 3747. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28173-L28175` → after: `L28086-L28088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28086-L28088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28086-L28088) · [Before (L28173-L28175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28173-L28175)

```diff
-         (pb.oC ? !(null === (Mb = pb.oC.terrain) || void 0 === Mb || !Mb.visibilityGraph) : pb.eE()) && (Xb = this.listVisOccluders(Lb, Ob, Ub), this.visibility = new mb.c(Xb, Lb, ((bb, wb, Mb, eb) => this.settledAirStamp(bb, wb, Mb, eb)), this.visAirSource()), this.visibility.bu … [truncated]
-         const xb = pb.oC ? null : pb.engine,
-           jb = !!xb && (null !== (eb = xb.HE) && void 0 !== eb ? eb : 0) >= 2;
+         (Kt.AI ? !(null === (bt = Kt.AI.terrain) || void 0 === bt || !bt.visibilityGraph) : Kt.KT()) && (Bt = this.listVisOccluders(Ct, Vt, pt), this.visibility = new Rt.c(Bt, Ct, ((tt, jt, bt, dt) => this.settledAirStamp(tt, jt, bt, dt)), this.visAirSource()), this.visibility.bu … [truncated]
+         const Yt = Kt.AI ? null : Kt.engine,
+           Nt = !!Yt && (null !== (dt = Yt.WT) && void 0 !== dt ? dt : 0) >= 2;
```

#### 3748. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28187` → after: `L28100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28100) · [Before (L28187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28187)

```diff
-         this.meshBuilder = new Ib.d(this.terrainMatManager, this.babylon, this.gO, jb);
+         this.meshBuilder = new Jt.d(this.terrainMatManager, this.babylon, this.VJ, Nt);
```

#### 3749. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28189-L28191` → after: `L28102-L28104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28102-L28104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28102-L28104) · [Before (L28189-L28191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28189-L28191)

```diff
-           pE: Kb,
-           VE: rb,
-           gE: Rb
+           DT: vt,
+           aT: Ot,
+           QT: St
```

#### 3750. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28193` → after: `L28106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28106) · [Before (L28193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28193)

```diff
-           gO: this.gO,
+           VJ: this.VJ,
```

#### 3751. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28200-L28201` → after: `L28113-L28114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28113-L28114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28113-L28114) · [Before (L28200-L28201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28200-L28201)

```diff
-           jC: tb,
-           KC: Cb,
+           vI: It,
+           OI: Tt,
```

#### 3752. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28222-L28223` → after: `L28135-L28136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28135-L28136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28135-L28136) · [Before (L28222-L28223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28222-L28223)

```diff
-         const wb = null !== (bb = this.opts.meshingWorkerCount) && void 0 !== bb ? bb : 1;
-         this.busynessTracker = new lb.e(wb), this.busynessTracker.markWindowStart(), this.endWorkers();
+         const jt = null !== (tt = this.opts.meshingWorkerCount) && void 0 !== tt ? tt : 1;
+         this.busynessTracker = new Qt.c(jt), this.busynessTracker.markWindowStart(), this.endWorkers();
```

#### 3753. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28233` → after: `L28146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28146) · [Before (L28233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28233)

```diff
-         null !== this.busynessTracker && (this.endWorkers(), this.workersStopped || (this.resultQueue.drainAll(), this.lostWorkers.clear(), this.retiredWorkers.clear(), this.workerReplacements.length = 0, this.jobsTowardRefill.length = 0, this.lostCauses.length = 0, this.workerSc … [truncated]
+         null !== this.busynessTracker && (this.endWorkers(), this.workersStopped || (this.resultQueue.drainAll(), this.lostWorkers.clear(), this.retiredWorkers.clear(), this.workerReplacements.length = 0, this.jobsTowardRefill.length = 0, this.lostCauses.length = 0, this.workerSc … [truncated]
```

#### 3754. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28237` → after: `L28150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28150) · [Before (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28237)

```diff
-         for (const Mb of new Set(Object.values(bb)))(0, Eb.o)(this.terrainMatManager.getModel(Mb)) && wb.push(Mb);
+         for (const bt of new Set(Object.values(tt)))(0, nt.n)(this.terrainMatManager.getModel(bt)) && jt.push(bt);
```

#### 3755. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28250` → after: `L28163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28163) · [Before (L28250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28250)

```diff
-               const bb = this.hU.MO.LE(eb),
+               const tt = this.BV.DJ.JT(dt),
```

#### 3756. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28253` → after: `L28166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28166) · [Before (L28253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28253)

```diff
-               gb = !!bb && (0, sb.l)(pb, (0, zb.n)(bb), !!bb.IE), Hb.set(eb, gb)
+               Dt = !!tt && (0, it.m)(Kt, (0, lt.p)(tt), !!tt.VT), qt.set(dt, Dt)
```

#### 3757. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28265-L28266` → after: `L28178-L28179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28178-L28179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28178-L28179) · [Before (L28265-L28266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28265-L28266)

```diff
-         const pb = bb.sC,
-           Vb = (null !== (wb = pb.get(-1, 0, 0)) && void 0 !== wb && wb.GU ? 1 : 0) | (null !== (Mb = pb.get(0, -1, 0)) && void 0 !== Mb && Mb.GU ? 2 : 0) | (null !== (eb = pb.get(0, 0, -1)) && void 0 !== eb && eb.GU ? 4 : 0),
+         const Kt = tt.RI,
+           Wt = (null !== (jt = Kt.get(-1, 0, 0)) && void 0 !== jt && jt.XV ? 1 : 0) | (null !== (bt = Kt.get(0, -1, 0)) && void 0 !== bt && bt.XV ? 2 : 0) | (null !== (dt = Kt.get(0, 0, -1)) && void 0 !== dt && dt.XV ? 4 : 0),
```

#### 3758. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28270-L28272` → after: `L28183-L28185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28183-L28185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28183-L28185) · [Before (L28270-L28272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28270-L28272)

```diff
-           const wb = bb.GU.data;
-           lb = (0, sb.p)(wb, bb.CC, bb.size, Hb.occluders, this.visScratch, bb.vt), this.visKept.set(bb, {
-             voxelVersion: bb.dC,
+           const jt = tt.XV.data;
+           Qt = (0, it.n)(jt, tt.nI, tt.size, qt.occluders, this.visScratch, tt.Zp), this.visKept.set(tt, {
+             voxelVersion: tt.LI,
```

#### 3759. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28280` → after: `L28193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28193) · [Before (L28280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28280)

```diff
-         return wb && wb.voxelVersion === bb.dC ? wb.graphs : void 0
+         return jt && jt.voxelVersion === tt.LI ? jt.graphs : void 0
```

#### 3760. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28287` → after: `L28200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28200) · [Before (L28287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28287)

```diff
-         void 0 === pb ? pb = Hb && null !== (Vb = Hb.graphs) && void 0 !== Vb ? Vb : null : Hb && this.visKept.set(bb, {
+         void 0 === Kt ? Kt = qt && null !== (Wt = qt.graphs) && void 0 !== Wt ? Wt : null : qt && this.visKept.set(tt, {
```

#### 3761. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28291` → after: `L28204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28204) · [Before (L28291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28291)

```diff
-         this.visibility.setChunk(bb.i, bb.j, bb.k, pb, Mb, null !== (eb = null === Hb || void 0 === Hb ? void 0 : Hb.stamps) && void 0 !== eb ? eb : Db)
+         this.visibility.setChunk(tt.i, tt.j, tt.k, Kt, bt, null !== (dt = null === qt || void 0 === qt ? void 0 : qt.stamps) && void 0 !== dt ? dt : Mt)
```

#### 3762. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28294` → after: `L28207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28207) · [Before (L28294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28294)

```diff
-         return this.chunkObjectId(bb) * 2 ** 24 + bb.OE[wb] % 2 ** 24
+         return this.chunkObjectId(tt) * 2 ** 24 + tt.pT[jt] % 2 ** 24
```

#### 3763. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28302` → after: `L28215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28215) · [Before (L28302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28302)

```diff
-           Mb = bb.sC,
+           bt = tt.RI,
```

#### 3764. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28307` → after: `L28220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28220) · [Before (L28307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28307)

```diff
-           wb[3 + Hb] = null !== Mb && void 0 !== Mb && Mb.GU ? this.visStamp(Mb, Hb) : -1
+           jt[3 + qt] = null !== bt && void 0 !== bt && bt.XV ? this.visStamp(bt, qt) : -1
```

#### 3765. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28314` → after: `L28227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28227) · [Before (L28314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28314)

```diff
-         null !== Mb && (bb.CC || wb) && Mb(bb.i, bb.j, bb.k)
+         null !== bt && (tt.nI || jt) && bt(tt.i, tt.j, tt.k)
```

#### 3766. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28317-L28318` → after: `L28230-L28231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28230-L28231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28230-L28231) · [Before (L28317-L28318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28317-L28318)

```diff
-         const Hb = this.hU.XO.CE.EE(bb, wb, Mb);
-         return !Hb || !Hb.CC || Hb.UE || Hb.aC ? -1 : this.visStamp(Hb, eb)
+         const qt = this.BV.OJ.nT.oT(tt, jt, bt);
+         return !qt || !qt.nI || qt.IT || qt.EI ? -1 : this.visStamp(qt, dt)
```

#### 3767. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28321` → after: `L28234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28234) · [Before (L28321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28321)

```diff
-         const bb = this.hU.XO.CE;
+         const tt = this.BV.OJ.nT;
```

#### 3768. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28324` → after: `L28237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28237) · [Before (L28324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28324)

```diff
-           chunkAt: (wb, Mb, eb) => bb.EE(wb, Mb, eb),
+           chunkAt: (jt, bt, dt) => tt.oT(jt, bt, dt),
```

#### 3769. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28328` → after: `L28241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28241) · [Before (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28328)

```diff
-             if (!eb.CC || eb.UE || eb.aC) Mb[0] = Mb[1] = Mb[2] = -1;
+             if (!dt.nI || dt.IT || dt.EI) bt[0] = bt[1] = bt[2] = -1;
```

#### 3770. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28330` → after: `L28243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28243) · [Before (L28330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28330)

```diff
-               for (let Hb = 0; Hb < 3; Hb++) Mb[Hb] = wb * 2 ** 24 + eb.OE[Hb] % 2 ** 24
+               for (let qt = 0; qt < 3; qt++) bt[qt] = jt * 2 ** 24 + dt.pT[qt] % 2 ** 24
```

#### 3771. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28355` → after: `L28268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28268) · [Before (L28355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28355)

```diff
-           null === (eb = this.meshProbe) || void 0 === eb || eb.received(Hb), this.busynessTracker.onJobCompleted(bb), this.jobsInFlight[bb].delete(Hb.meshJobId), this._meshJobsDone++, this.queueBudget.jobDone(Hb.jobMs), this.refillReplacements(bb), !1 === Hb.lightOnlyUpdate && ( … [truncated]
+           null === (dt = this.meshProbe) || void 0 === dt || dt.received(qt), this.busynessTracker.onJobCompleted(tt), this.jobsInFlight[tt].delete(qt.meshJobId), this._meshJobsDone++, this.queueBudget.jobDone(qt.jobMs), this.refillReplacements(tt), !1 === qt.lightOnlyUpdate && ( … [truncated]
```

#### 3772. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28371` → after: `L28284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28284) · [Before (L28371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28371)

```diff
-         return ++this.workerScanStartIndex >= Mb && (this.workerScanStartIndex = 0), bb >= 0 && bb < Mb && eb(bb) === Vb ? bb : pb
+         return ++this.workerScanStartIndex >= bt && (this.workerScanStartIndex = 0), tt >= 0 && tt < bt && dt(tt) === Wt ? tt : Kt
```

#### 3773. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28376` → after: `L28289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28289) · [Before (L28376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28376)

```diff
-         console.warn(`Meshing worker ${bb} was lost (${Mb}): queueing its ${eb.size} jobs in flight again`);
+         console.warn(`Meshing worker ${tt} was lost (${bt}): queueing its ${dt.size} jobs in flight again`);
```

#### 3774. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28379` → after: `L28292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28292) · [Before (L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28379)

```diff
-           this.busynessTracker.onJobCancelled(bb), null === (Hb = this.meshProbe) || void 0 === Hb || Hb.failed(pb), Vb.aC === pb && this.hU.XO.CE.EE(Vb.i, Vb.j, Vb.k) === Vb && (Vb.aC = 0, Vb.UE = !0, Vb.BE = !0, this.hU.XO.tE(Vb, !0))
+           this.busynessTracker.onJobCancelled(tt), null === (qt = this.meshProbe) || void 0 === qt || qt.failed(Kt), Wt.EI === Kt && this.BV.OJ.nT.oT(Wt.i, Wt.j, Wt.k) === Wt && (Wt.EI = 0, Wt.IT = !0, Wt.iT = !0, this.BV.OJ.TT(Wt, !0))
```

#### 3775. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28390-L28391` → after: `L28303-L28304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28303-L28304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28303-L28304) · [Before (L28390-L28391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28390-L28391)

```diff
-           eb = null !== (wb = this.workerReplacements[bb]) && void 0 !== wb ? wb : 0;
-         if (eb >= 3) this.retireWorker(bb, `3 replacements used: ${Mb}`);
+           dt = null !== (jt = this.workerReplacements[tt]) && void 0 !== jt ? jt : 0;
+         if (dt >= 3) this.retireWorker(tt, `3 replacements used: ${bt}`);
```

#### 3776. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28397` → after: `L28310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28310) · [Before (L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28397)

```diff
-             return void this.retireWorker(bb, `no new worker (${Hb instanceof Error?Hb.message:String(Hb)}): ${Mb}`)
+             return void this.retireWorker(tt, `no new worker (${qt instanceof Error?qt.message:String(qt)}): ${bt}`)
```

#### 3777. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28399` → after: `L28312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28312) · [Before (L28399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28399)

```diff
-           this.lostWorkers.delete(bb), this.hU.sE(`Meshing worker ${bb} replaced (${eb+1} of 3): ${Mb}`)
+           this.lostWorkers.delete(tt), this.BV.RT(`Meshing worker ${tt} replaced (${dt+1} of 3): ${bt}`)
```

#### 3778. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28405-L28406` → after: `L28318-L28319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28318-L28319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28318-L28319) · [Before (L28405-L28406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28405-L28406)

```diff
-         const Mb = (null !== (wb = this.jobsTowardRefill[bb]) && void 0 !== wb ? wb : 0) + 1;
-         Mb < 1e3 ? this.jobsTowardRefill[bb] = Mb : (this.jobsTowardRefill[bb] = 0, this.workerReplacements[bb]--)
+         const bt = (null !== (jt = this.jobsTowardRefill[tt]) && void 0 !== jt ? jt : 0) + 1;
+         bt < 1e3 ? this.jobsTowardRefill[tt] = bt : (this.jobsTowardRefill[tt] = 0, this.workerReplacements[tt]--)
```

#### 3779. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28409` → after: `L28322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28322) · [Before (L28409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28409)

```diff
-         if (this.workers[bb].terminate(), this.retiredWorkers.add(bb), this.hU.sE(`Meshing worker ${bb} is out for good, ${wb}`), this.retiredWorkers.size === this.workers.length) {
+         if (this.workers[tt].terminate(), this.retiredWorkers.add(tt), this.BV.RT(`Meshing worker ${tt} is out for good, ${jt}`), this.retiredWorkers.size === this.workers.length) {
```

#### 3780. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28415` → after: `L28328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28328) · [Before (L28415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28415)

```diff
-         null !== wb.message && this.hU.sE(`Meshing worker ${bb}: ${wb.message}`);
+         null !== jt.message && this.BV.RT(`Meshing worker ${tt}: ${jt.message}`);
```

#### 3781. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28420` → after: `L28333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28333) · [Before (L28420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28420)

```diff
-           const bb = null !== (eb = wb.message) && void 0 !== eb ? eb : `Wasm light failure: ${Mb}`,
+           const tt = null !== (dt = jt.message) && void 0 !== dt ? dt : `Wasm light failure: ${bt}`,
```

#### 3782. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28422` → after: `L28335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28335) · [Before (L28422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28422)

```diff
-           this.hU.mE(new Error(bb), {
+           this.BV.zT(new Error(tt), {
```

#### 3783. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28425` → after: `L28338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28338) · [Before (L28425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28425)

```diff
-             deviceMemory: String(null !== Vb && void 0 !== Vb ? Vb : "unreported")
+             deviceMemory: String(null !== Wt && void 0 !== Wt ? Wt : "unreported")
```

#### 3784. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28432` → after: `L28345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28345) · [Before (L28432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28432)

```diff
-         wb.lost && this.markLost(bb, null !== (Vb = wb.message) && void 0 !== Vb ? Vb : "no message")
+         jt.lost && this.markLost(tt, null !== (Wt = jt.message) && void 0 !== Wt ? Wt : "no message")
```

#### 3785. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28446-L28450` → after: `L28359-L28363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28359-L28363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28359-L28363) · [Before (L28446-L28450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28446-L28450)

```diff
-         this.hU.sE(`Meshing worker ${bb} failed chunk (${Hb}, ${pb}, ${gb}): ${Lb}`), this.jobEnded(bb, lb), null === (Mb = this.meshProbe) || void 0 === Mb || Mb.failed(lb), Ib ? this.lightUnused(Hb, pb, gb, lb) : (this.chunkMirrors[bb].reset(), this.lightMirrors[bb].reset()), O … [truncated]
-         const Cb = this.hU.XO.CE.EE(Hb, pb, gb);
-         if (!Cb || Cb.aC !== lb) return;
-         Cb.aC = 0, Cb.UE = !0, Cb.BE = !0;
-         const Eb = null !== (eb = this.meshFailures.get(Cb)) && void 0 !== eb ? eb : {
+         this.BV.RT(`Meshing worker ${tt} failed chunk (${qt}, ${Kt}, ${Dt}): ${Ct}`), this.jobEnded(tt, Qt), null === (bt = this.meshProbe) || void 0 === bt || bt.failed(Qt), Jt ? this.lightUnused(qt, Kt, Dt, Qt) : (this.chunkMirrors[tt].reset(), this.lightMirrors[tt].reset()), V … [truncated]
+         const Tt = this.BV.OJ.nT.oT(qt, Kt, Dt);
+         if (!Tt || Tt.EI !== Qt) return;
+         Tt.EI = 0, Tt.IT = !0, Tt.iT = !0;
+         const nt = null !== (dt = this.meshFailures.get(Tt)) && void 0 !== dt ? dt : {
```

#### 3786. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28457-L28459` → after: `L28370-L28372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28370-L28372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28370-L28372) · [Before (L28457-L28459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28457-L28459)

```diff
-           const bb = Eb.lostMesher >= 2 ? `lost its worker's mesher ${Eb.lostMesher} times` : Eb.refused >= 6 ? `was refused memory ${Eb.refused} times` : `failed ${Eb.failed} times in a row`;
-           this.hU.sE(`Meshing chunk (${Hb}, ${pb}, ${gb}) ${bb}, so it is dropped until it reloads: ${Lb}`)
-         } else this.meshFailures.set(Cb, Eb), this.hU.XO.tE(Cb, !0)
+           const tt = nt.lostMesher >= 2 ? `lost its worker's mesher ${nt.lostMesher} times` : nt.refused >= 6 ? `was refused memory ${nt.refused} times` : `failed ${nt.failed} times in a row`;
+           this.BV.RT(`Meshing chunk (${qt}, ${Kt}, ${Dt}) ${tt}, so it is dropped until it reloads: ${Ct}`)
+         } else this.meshFailures.set(Tt, nt), this.BV.OJ.TT(Tt, !0)
```

#### 3787. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28462` → after: `L28375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28375) · [Before (L28462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28462)

```diff
-         this.droppedChunks.add(bb), bb.UE = !1, bb.BE = !1, this.uC(bb)
+         this.droppedChunks.add(tt), tt.IT = !1, tt.iT = !1, this.yI(tt)
```

#### 3788. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28478-L28479` → after: `L28391-L28392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28391-L28392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28391-L28392) · [Before (L28478-L28479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28478-L28479)

```diff
-           XO: wb
-         } = this.hU, {
+           OJ: jt
+         } = this.BV, {
```

#### 3789. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28483-L28484` → after: `L28396-L28397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28396-L28397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28396-L28397) · [Before (L28483-L28484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28483-L28484)

```diff
-         } = bb, pb = wb.CE.EE(Mb, eb, Hb);
-         return pb && pb.aC === bb.meshJobId ? wb.zE.includes(Mb, eb, Hb) || wb.XE.includes(Mb, eb, Hb) ? null : pb : null
+         } = tt, Kt = jt.nT.oT(bt, dt, qt);
+         return Kt && Kt.EI === tt.meshJobId ? jt.BT.includes(bt, dt, qt) || jt.YT.includes(bt, dt, qt) ? null : Kt : null
```

#### 3790. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28487` → after: `L28400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28400) · [Before (L28487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28487)

```diff
-         bb.computedLightData && (0, Vb.x)(bb.computedLightData), this.lightUnused(bb.i, bb.j, bb.k, bb.meshJobId)
+         tt.computedLightData && (0, Wt.y)(tt.computedLightData), this.lightUnused(tt.i, tt.j, tt.k, tt.meshJobId)
```

#### 3791. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28490` → after: `L28403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28403) · [Before (L28490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28490)

```diff
-         const Hb = this.hU.XO.CE.EE(bb, wb, Mb);
+         const qt = this.BV.OJ.nT.oT(tt, jt, bt);
```

#### 3792. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28498` → after: `L28411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28411) · [Before (L28498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28498)

```diff
-           if (this.remeshesLostContext && (0, hb.d)(this.hU.FO.engine)) return this.dropResult(bb), wb.aC = 0, void this.chunksToRemeshOnRestore.add(wb);
+           if (this.remeshesLostContext && (0, zt.c)(this.BV.zJ.engine)) return this.dropResult(tt), jt.EI = 0, void this.chunksToRemeshOnRestore.add(jt);
```

#### 3793. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28502` → after: `L28415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28415) · [Before (L28502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28502)

```diff
-             this.hU.sE(`Applying the mesh of chunk (${bb.i}, ${bb.j}, ${bb.k}) failed`, Mb)
+             this.BV.RT(`Applying the mesh of chunk (${tt.i}, ${tt.j}, ${tt.k}) failed`, bt)
```

#### 3794. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28511` → after: `L28424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28424) · [Before (L28511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28511)

```diff
-         if (bb.aC = 0, this.meshFailures.delete(bb), bb.xE = !!Hb || bb.IC || bb.CC, !0 === wb.lightOnlyUpdate) this.assignLightOnlyData(bb, wb.lightDataArrays) || (bb.UE = !0, bb.BE = !0);
+         if (tt.EI = 0, this.meshFailures.delete(tt), tt.NT = !!qt || tt.VI || tt.nI, !0 === jt.lightOnlyUpdate) this.assignLightOnlyData(tt, jt.lightDataArrays) || (tt.IT = !0, tt.iT = !0);
```

#### 3795. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28514-L28515` → after: `L28427-L28428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28427-L28428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28427-L28428) · [Before (L28514-L28515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28514-L28515)

```diff
-           const Mb = this.hU.XO;
-           !Mb.jE && wb.vertexDataInfo.length > 0 && (Mb.jE = !0, Mb.emit("jE")), this.visibility && void 0 !== wb.visNegNeighbours && this.setVisibilityFromWorker(bb, wb.visGraphs, wb.visNegNeighbours)
+           const bt = this.BV.OJ;
+           !bt.vT && jt.vertexDataInfo.length > 0 && (bt.vT = !0, bt.emit("vT")), this.visibility && void 0 !== jt.visNegNeighbours && this.setVisibilityFromWorker(tt, jt.visGraphs, jt.visNegNeighbours)
```

#### 3796. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28517` → after: `L28430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28430) · [Before (L28517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28517)

```diff
-         if (bb.KE = null !== (Mb = wb.faceLayout) && void 0 !== Mb ? Mb : null, Hb && "clientBfs" === wb.lightSource || this.lightUnused(wb.i, wb.j, wb.k, wb.meshJobId), Hb) {
+         if (tt.OT = null !== (bt = jt.faceLayout) && void 0 !== bt ? bt : null, qt && "clientBfs" === jt.lightSource || this.lightUnused(jt.i, jt.j, jt.k, jt.meshJobId), qt) {
```

#### 3797. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28523-L28525` → after: `L28436-L28438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28436-L28438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28436-L28438) · [Before (L28523-L28525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28523-L28525)

```diff
-           this.storeAndPropagateLight(bb, Hb, wb.Mp, "server" === wb.lightSource), this.lightReuse.lightStored(bb, wb.meshJobId, wb.lightSource, Hb, wb.lightSeedColumnsRead), wb.lightSeedColumnsRead && (0, Vb.z)(wb.lightSeedColumnsRead)
-         } else this.hU.rE.RE(bb);
-         bb.UE ? this.hU.XO.tE(bb, !0) : bb.PC = !1, this.checkSkySeedAtReply(bb, !bb.UE), this.uC(bb), null === (eb = this.meshProbe) || void 0 === eb || eb.applied(bb, wb.meshJobId)
+           this.storeAndPropagateLight(tt, qt, jt.dK, "server" === jt.lightSource), this.lightReuse.lightStored(tt, jt.meshJobId, jt.lightSource, qt, jt.lightSeedColumnsRead), jt.lightSeedColumnsRead && (0, Wt.B)(jt.lightSeedColumnsRead)
+         } else this.BV.ST.MT(tt);
+         tt.IT ? this.BV.OJ.TT(tt, !0) : tt.kI = !1, this.checkSkySeedAtReply(tt, !tt.IT), this.yI(tt), null === (dt = this.meshProbe) || void 0 === dt || dt.applied(tt, jt.meshJobId)
```

#### 3798. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28528` → after: `L28441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28441) · [Before (L28528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28528)

```diff
-         bb.cE.length = 0
+         tt.cT.length = 0
```

#### 3799. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28532-L28535` → after: `L28445-L28448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28445-L28448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28445-L28448) · [Before (L28532-L28535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28532-L28535)

```diff
-         const Mb = null === (wb = this.hU.FO.oC) || void 0 === wb ? void 0 : wb.terrain;
-         bb.cE.forEach((bb => {
-           this.hU.emit("removingTerrainMesh", bb), null === Mb || void 0 === Mb || Mb.removeChunkMesh(bb), bb.dispose()
-         })), bb.cE.length = 0, bb.KE = null
+         const bt = null === (jt = this.BV.zJ.AI) || void 0 === jt ? void 0 : jt.terrain;
+         tt.cT.forEach((tt => {
+           this.BV.emit("removingTerrainMesh", tt), null === bt || void 0 === bt || bt.removeChunkMesh(tt), tt.dispose()
+         })), tt.cT.length = 0, tt.OT = null
```

#### 3800. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28549` → after: `L28462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28462) · [Before (L28549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28549)

```diff
-         if (this.lazyInitMeshingObjs(), bb.aC) return !1;
+         if (this.lazyInitMeshingObjs(), tt.EI) return !1;
```

#### 3801. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28552-L28553` → after: `L28465-L28466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28465-L28466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28465-L28466) · [Before (L28552-L28553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28552-L28553)

```diff
-             if (!bb.IC) return !1;
-             const wb = bb.sC,
+             if (!tt.VI) return !1;
+             const jt = tt.RI,
```

#### 3802. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28555` → after: `L28468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28468) · [Before (L28555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28555)

```diff
-             if (Mb && !Mb.IC) return !1;
+             if (bt && !bt.VI) return !1;
```

#### 3803. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28557` → after: `L28470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28470) · [Before (L28557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28557)

```diff
-             if (eb && !eb.IC) return !1;
+             if (dt && !dt.VI) return !1;
```

#### 3804. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28559` → after: `L28472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28472) · [Before (L28559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28559)

```diff
-             if (Hb && !Hb.IC) return !1;
+             if (qt && !qt.VI) return !1;
```

#### 3805. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28561-L28562` → after: `L28474-L28475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28474-L28475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28474-L28475) · [Before (L28561-L28562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28561-L28562)

```diff
-           }(bb)) return this.meshFailures.delete(bb), this.assignMeshDataToChunk(bb, []), this.setVisibilityOnThisThread(bb), bb.xE = !0, this.hU.rE.RE(bb), this.checkHeldSkySeedReaders(bb), !0;
-         const Hb = this.hU.FO.YE;
+           }(tt)) return this.meshFailures.delete(tt), this.assignMeshDataToChunk(tt, []), this.setVisibilityOnThisThread(tt), tt.NT = !0, this.BV.ST.MT(tt), this.checkHeldSkySeedReaders(tt), !0;
+         const qt = this.BV.zJ.sT;
```

#### 3806. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28565` → after: `L28478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28478) · [Before (L28565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28565)

```diff
-         Hb && (pb = this.hU.XO.mC(bb.i, bb.k), lb = (0, gb.F)(bb.CC, bb.j, pb));
+         qt && (Kt = this.BV.OJ.zI(tt.i, tt.k), Qt = (0, Dt.s)(tt.nI, tt.j, Kt));
```

#### 3807. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28568` → after: `L28481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28481) · [Before (L28568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28568)

```diff
-         this.providedLightEligible(bb, pb) && bb.ZE && bb.UC && (Lb = bb.UC, Ib = bb.EC);
+         this.providedLightEligible(tt, Kt) && tt.mT && tt.II && (Ct = tt.II, Jt = tt.oI);
```

#### 3808. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28572` → after: `L28485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28485) · [Before (L28572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28572)

```diff
-         !Hb || lb || bb.IC || Lb || (tb = (0, Vb.k)(bb, gb.k), Ob = function(bb, wb, Mb, Hb) {
+         !qt || Qt || tt.VI || Ct || (It = (0, Wt.m)(tt, Dt.g), Vt = function(tt, jt, bt, qt) {
```

#### 3809. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28574` → after: `L28487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28487) · [Before (L28574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28574)

```diff
-             Vb = pb.GU;
+             Wt = Kt.XV;
```

#### 3810. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28580` → after: `L28493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28493) · [Before (L28580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28580)

```diff
-                 !pb || pb.CC && 0 !== (eb | Mb | Hb) ? (Vb[gb] = -1, Vb[gb + 1] = -1) : (Vb[gb] = wb(pb), Vb[gb + 1] = pb.dC)
+                 !Kt || Kt.nI && 0 !== (dt | bt | qt) ? (Wt[Dt] = -1, Wt[Dt + 1] = -1) : (Wt[Dt] = jt(Kt), Wt[Dt + 1] = Kt.LI)
```

#### 3811. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28583` → after: `L28496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28496) · [Before (L28583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28583)

```diff
-         }(bb.sC, this.chunkObjectIdOf, (0, gb.P)(bb.j, pb), tb), this.lightReuse.canReuse(bb, bb.UC, Ob) && (Lb = bb.UC, Ib = bb.EC, Ub = !0, (0, Vb.z)(tb), tb = null));
+         }(tt.RI, this.chunkObjectIdOf, (0, Dt.A)(tt.j, Kt), It), this.lightReuse.canReuse(tt, tt.II, Vt) && (Ct = tt.II, Jt = tt.oI, pt = !0, (0, Wt.B)(It), It = null));
```

#### 3812. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28585` → after: `L28498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28498) · [Before (L28585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28585)

```diff
-           Eb = null === Lb && bb.fE;
+           nt = null === Ct && tt.eT;
```

#### 3813. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28587-L28588` → after: `L28500-L28501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28500-L28501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28500-L28501) · [Before (L28587-L28588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28587-L28588)

```diff
-             if (!bb.CC) return !1;
-             const wb = bb.sC,
+             if (!tt.nI) return !1;
+             const jt = tt.RI,
```

#### 3814. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28592` → after: `L28505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28505) · [Before (L28592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28592)

```diff
-             if (Hb && !Hb.CC && 0 !== Hb.vt[Mb - 1]) return !1;
+             if (qt && !qt.nI && 0 !== qt.Zp[bt - 1]) return !1;
```

#### 3815. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28594` → after: `L28507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28507) · [Before (L28594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28594)

```diff
-             if (pb && !pb.CC && vb(pb.GU.data, (Mb - 1) * eb, 1, eb)) return !1;
+             if (Kt && !Kt.nI && Zt(Kt.XV.data, (bt - 1) * dt, 1, dt)) return !1;
```

#### 3816. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28596` → after: `L28509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28509) · [Before (L28596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28596)

```diff
-             if (Vb && !Vb.CC && vb(Vb.GU.data, Mb - 1, Mb, eb)) return !1;
+             if (Wt && !Wt.nI && Zt(Wt.XV.data, bt - 1, bt, dt)) return !1;
```

#### 3817. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28598-L28599` → after: `L28511-L28512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28511-L28512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28511-L28512) · [Before (L28598-L28599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28598-L28599)

```diff
-           }(bb)) return this.meshFailures.delete(bb), this.assignMeshDataToChunk(bb, []), this.setVisibilityOnThisThread(bb), bb.xE = !0, bb.KE = null, this.hU.rE.RE(bb), this.checkHeldSkySeedReaders(bb), !0;
-         const Fb = this.getLeastLoadedWorkerIndex(null !== (wb = this.stateWorkerOf.get(bb)) && void 0 !== wb ? wb : -1),
+           }(tt)) return this.meshFailures.delete(tt), this.assignMeshDataToChunk(tt, []), this.setVisibilityOnThisThread(tt), tt.NT = !0, tt.OT = null, this.BV.ST.MT(tt), this.checkHeldSkySeedReaders(tt), !0;
+         const ot = this.getLeastLoadedWorkerIndex(null !== (jt = this.stateWorkerOf.get(tt)) && void 0 !== jt ? jt : -1),
```

#### 3818. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28605` → after: `L28518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28518) · [Before (L28605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28605)

```diff
-             ZC: zb,
+             mI: lt,
```

#### 3819. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28607-L28609` → after: `L28520-L28522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28520-L28522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28520-L28522) · [Before (L28607-L28609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28607-L28609)

```diff
-             CC: xb,
-             IC: jb,
-             vt: Kb
+             nI: Yt,
+             VI: Nt,
+             Zp: vt
```

#### 3820. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28611` → after: `L28524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28524) · [Before (L28611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28611)

```diff
-         this.tempChunk.i = sb, this.tempChunk.j = mb, this.tempChunk.k = hb, this.tempChunk.ZC = zb, this.tempChunk.size = Xb, this.tempChunk.CC = xb, this.tempChunk.IC = jb, this.tempChunk.vt = Kb, this.tempChunk.sC = null;
+         this.tempChunk.i = it, this.tempChunk.j = Rt, this.tempChunk.k = zt, this.tempChunk.mI = lt, this.tempChunk.size = Bt, this.tempChunk.nI = Yt, this.tempChunk.VI = Nt, this.tempChunk.Zp = vt, this.tempChunk.RI = null;
```

#### 3821. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28621-L28623` → after: `L28534-L28536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28534-L28536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28534-L28536) · [Before (L28621-L28623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28621-L28623)

```diff
-               Mb = (0, Vb.h)(bb, this.hU.XO, (bb => {
-                 const Mb = this.lightTags.get(bb.UC);
-                 return wb.holds(this.chunkObjectId(bb), Mb) ? Mb : 0
+               bt = (0, Wt.j)(tt, this.BV.OJ, (tt => {
+                 const bt = this.lightTags.get(tt.II);
+                 return jt.holds(this.chunkObjectId(tt), bt) ? bt : 0
```

#### 3822. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28629` → after: `L28542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28542) · [Before (L28629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28629)

```diff
-           Zb = (0, Vb.b)();
+           st = (0, Wt.d)();
```

#### 3823. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28632-L28633` → after: `L28545-L28546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28545-L28546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28545-L28546) · [Before (L28632-L28633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28632-L28633)

```diff
-         let fb = bb.KE;
-         const Ab = Hb && !bb.BE && bb.xE && bb.cE.length > 0 && !!fb;
+         let mt = tt.OT;
+         const et = qt && !tt.iT && tt.NT && tt.cT.length > 0 && !!mt;
```

#### 3824. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28635` → after: `L28548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28548) · [Before (L28635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28635)

```diff
-           for (const Mb of wb) bb.push(Mb.is.buffer), bb.push(Mb.js.buffer), bb.push(Mb.ks.buffer), bb.push(Mb.wids.buffer), bb.push(Mb.hts.buffer), bb.push(Mb.wb.buffer), bb.push(Mb.diagonals.buffer)
+           for (const bt of jt) tt.push(bt.is.buffer), tt.push(bt.js.buffer), tt.push(bt.ks.buffer), tt.push(bt.wids.buffer), tt.push(bt.hts.buffer), tt.push(bt.jt.buffer), tt.push(bt.diagonals.buffer)
```

#### 3825. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28639` → after: `L28552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28552) · [Before (L28639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28639)

```diff
-         if (bb.aC = Wb, this.jobsInFlight[Fb].set(Wb, bb), Ob && this.lightReuse.dispatched(bb, Wb, Ob), this.visibility) {
+         if (tt.EI = Ut, this.jobsInFlight[ot].set(Ut, tt), Vt && this.lightReuse.dispatched(tt, Ut, Vt), this.visibility) {
```

#### 3826. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28643` → after: `L28556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28556) · [Before (L28643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28643)

```diff
-             voxelVersion: bb.dC,
+             voxelVersion: tt.LI,
```

#### 3827. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28679` → after: `L28592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28592) · [Before (L28679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28679)

```diff
-             type: "QC",
+             type: "gI",
```

#### 3828. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28683` → after: `L28596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28596) · [Before (L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28683)

```diff
-           return this.hU.sE(`Meshing worker ${Fb} postMessage failed`, qb), bb.aC = 0, this.jobEnded(Fb, Wb), this.chunkMirrors[Fb].reset(), this.lightMirrors[Fb].reset(), (0, Vb.q)(Zb), Yb && (0, Vb.z)(Yb), bb.UE = !0, this.hU.XO.tE(bb, !0), !1
+           return this.BV.RT(`Meshing worker ${ot} postMessage failed`, gt), tt.EI = 0, this.jobEnded(ot, Ut), this.chunkMirrors[ot].reset(), this.lightMirrors[ot].reset(), (0, Wt.u)(st), ct && (0, Wt.B)(ct), tt.IT = !0, this.BV.OJ.TT(tt, !0), !1
```

#### 3829. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28685` → after: `L28598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28598) · [Before (L28685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28685)

```diff
-         return Ab && (bb.KE = null), null === (Mb = this.meshProbe) || void 0 === Mb || Mb.sent(bb, Wb, this.busynessTracker.inFlightCounts[Fb] - 1, this.workerInFlightCount, this.jobCapacity()), !0
+         return et && (tt.OT = null), null === (bt = this.meshProbe) || void 0 === bt || bt.sent(tt, Ut, this.busynessTracker.inFlightCounts[ot] - 1, this.workerInFlightCount, this.jobCapacity()), !0
```

#### 3830. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28691` → after: `L28604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28604) · [Before (L28691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28691)

```diff
-           const [wb, Hb, Vb] = Rb(pb), gb = bb.sC.get(wb, Hb, Vb);
+           const [jt, qt, Wt] = St(Kt), Dt = tt.RI.get(jt, qt, Wt);
```

#### 3831. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28704` → after: `L28617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28617) · [Before (L28704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28704)

```diff
-         const Lb = Hb ? this.lightTags.get(bb.UC) : void 0;
+         const Ct = qt ? this.lightTags.get(tt.II) : void 0;
```

#### 3832. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28712` → after: `L28625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28625) · [Before (L28712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28712)

```diff
-         } = Vb.dispatched(eb ? gb : -1, Mb);
+         } = Wt.dispatched(dt ? Dt : -1, bt);
```

#### 3833. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28723-L28725` → after: `L28636-L28638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28636-L28638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28636-L28638) · [Before (L28723-L28725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28723-L28725)

```diff
-         const eb = !bb.AE && this.hU.FO.WE() ? performance.now() : 0;
-         bb.AE = !0;
-         const Hb = null === (Mb = this.hU.FO.oC) || void 0 === Mb ? void 0 : Mb.terrain;
+         const dt = !tt.UT && this.BV.zJ.GT() ? performance.now() : 0;
+         tt.UT = !0;
+         const qt = null === (bt = this.BV.zJ.AI) || void 0 === bt ? void 0 : bt.terrain;
```

#### 3834. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28727` → after: `L28640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28640) · [Before (L28727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28727)

```diff
-         const pb = bb.cE;
+         const Kt = tt.cT;
```

#### 3835. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28731` → after: `L28644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28644) · [Before (L28731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28731)

```diff
-           Mb && (gb = new this.babylon.Mesh("TEMP_CHUNK_NAME", this.hU.FO.JE), gb.fC = !0, gb._updateBoundingInfo = fb, gb._refreshBoundingInfo = fb, pb.push(gb)), this.meshBuilder.assignMeshData(gb, wb[Vb]), Hb || (0, Fb.k)(gb, wb[Vb].faceGroups), Mb || this.hU.FO.SE(gb), null = … [truncated]
+           bt && (Dt = new this.babylon.Mesh("TEMP_CHUNK_NAME", this.BV.zJ.xT), Dt.eI = !0, Dt._updateBoundingInfo = mt, Dt._refreshBoundingInfo = mt, Kt.push(Dt)), this.meshBuilder.assignMeshData(Dt, jt[Wt]), qt || (0, ot.f)(Dt, jt[Wt].faceGroups), bt || this.BV.zJ.hT(Dt), null = … [truncated]
```

#### 3836. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28735` → after: `L28648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28648) · [Before (L28735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28735)

```diff
-           this.hU.emit("removingTerrainMesh", bb), null === Hb || void 0 === Hb || Hb.removeChunkMesh(bb), bb.dispose()
+           this.BV.emit("removingTerrainMesh", tt), null === qt || void 0 === qt || qt.removeChunkMesh(tt), tt.dispose()
```

#### 3837. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28739` → after: `L28652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28652) · [Before (L28739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28739)

```diff
-         const Hb = bb.cE;
+         const qt = tt.cT;
```

#### 3838. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28743-L28746` → after: `L28656-L28659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28656-L28659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28656-L28659) · [Before (L28743-L28746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28743-L28746)

```diff
-             lb = gb ? new Cb : Hb[pb];
-           gb && Hb.push(lb), lb.vertexCount = (0, Ub.h)(Vb);
-           const Lb = lb.metadata[Ib.g];
-           lb.material = null !== Lb && void 0 !== Lb ? Lb : this.terrainMatManager.AC(Vb.terrainID), Mb.setChunkMesh(lb, (0, Ob.f)(Vb), bb.pos), gb && (lb.metadata[Yb] = bb.i, lb.metadata[Zb] = bb.k, lb.metadata[cb] = !0, eb && this.hU.FO.GE(lb, eb), this.hU.emit("addingTerrainMe … [truncated]
+             Qt = Dt ? new Tt : qt[Kt];
+           Dt && qt.push(Qt), Qt.vertexCount = (0, pt.e)(Wt);
+           const Ct = Qt.metadata[Jt.e];
+           Qt.material = null !== Ct && void 0 !== Ct ? Ct : this.terrainMatManager.UI(Wt.terrainID), bt.setChunkMesh(Qt, (0, Vt.d)(Wt), tt.pos), Dt && (Qt.metadata[ct] = tt.i, Qt.metadata[st] = tt.k, Qt.metadata[Ht] = !0, dt && this.BV.zJ.gT(Qt, dt), this.BV.emit("addingTerrainMe … [truncated]
```

#### 3839. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28750` → after: `L28663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28663) · [Before (L28750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28750)

```diff
-           this.hU.emit("removingTerrainMesh", bb), Mb.removeChunkMesh(bb), bb.dispose()
+           this.BV.emit("removingTerrainMesh", tt), bt.removeChunkMesh(tt), tt.dispose()
```

#### 3840. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28754-L28755` → after: `L28667-L28668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28667-L28668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28667-L28668) · [Before (L28754-L28755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28754-L28755)

```diff
-         const Mb = bb.cE;
-         if (wb.length !== Mb.length) return console.warn(`Light-only update submesh count mismatch: ${wb.length} light arrays vs ${Mb.length} meshes`), !1;
+         const bt = tt.cT;
+         if (jt.length !== bt.length) return console.warn(`Light-only update submesh count mismatch: ${jt.length} light arrays vs ${bt.length} meshes`), !1;
```

#### 3841. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28760` → after: `L28673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28673) · [Before (L28760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28760)

```diff
-           if (lb.length !== Lb) return console.warn(`Light-only update vertex count mismatch on submesh ${gb}: ${lb.length} vs ${Lb}`), !1;
+           if (Qt.length !== Ct) return console.warn(`Light-only update vertex count mismatch on submesh ${Dt}: ${Qt.length} vs ${Ct}`), !1;
```

#### 3842. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28762` → after: `L28675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28675) · [Before (L28762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28762)

```diff
-           if (bb instanceof Cb) lb.length > 0 && (null === (eb = this.hU.FO.oC) || void 0 === eb || null === (Hb = eb.terrain) || void 0 === Hb || Hb.setChunkMeshLight(bb, (0, Ob.g)(lb)));
+           if (tt instanceof Tt) Qt.length > 0 && (null === (dt = this.BV.zJ.AI) || void 0 === dt || null === (qt = dt.terrain) || void 0 === qt || qt.setChunkMeshLight(tt, (0, Vt.f)(Qt)));
```

#### 3843. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28765` → after: `L28678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28678) · [Before (L28765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28765)

```diff
-             const wb = (0, Ob.d)(lb),
+             const jt = (0, Vt.c)(Qt),
```

#### 3844. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28767` → after: `L28680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28680) · [Before (L28767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28767)

```diff
-             Mb && Mb.isUpdatable() ? Mb.updateDirectly(wb, 0) : bb.setVerticesData("aPackedLightLevels", wb, !0, 1), this.meshBuilder.releaseCpuCopies(bb), null === (pb = this.hU.FO.oC) || void 0 === pb || null === (Vb = pb.terrain) || void 0 === Vb || Vb.setChunkMeshLight(bb, (0 … [truncated]
+             bt && bt.isUpdatable() ? bt.updateDirectly(jt, 0) : tt.setVerticesData("aPackedLightLevels", jt, !0, 1), this.meshBuilder.releaseCpuCopies(tt), null === (Kt = this.BV.zJ.AI) || void 0 === Kt || null === (Wt = Kt.terrain) || void 0 === Wt || Wt.setChunkMeshLight(tt, (0 … [truncated]
```

#### 3845. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28773` → after: `L28686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28686) · [Before (L28773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28773)

```diff
-         return this.hU.FO.YE && !bb.IC && !(0, gb.F)(bb.CC, bb.j, wb)
+         return this.BV.zJ.sT && !tt.VI && !(0, Dt.s)(tt.nI, tt.j, jt)
```

#### 3846. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28776` → after: `L28689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28689) · [Before (L28776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28776)

```diff
-         this.providedLightEligible(bb, this.hU.XO.mC(bb.i, bb.k)) && (bb.fE = !0, this.storeAndPropagateLight(bb, wb, Mb, !0), bb.ZE = !0)
+         this.providedLightEligible(tt, this.BV.OJ.zI(tt.i, tt.k)) && (tt.eT = !0, this.storeAndPropagateLight(tt, jt, bt, !0), tt.mT = !0)
```

#### 3847. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28780-L28782` → after: `L28693-L28695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28693-L28695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28693-L28695) · [Before (L28780-L28782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28780-L28782)

```diff
-         const Hb = bb.UC,
-           pb = bb.EC;
-         if ((0, Vb.u)(bb, wb, Mb), !bb.IC) {
+         const qt = tt.II,
+           Kt = tt.oI;
+         if ((0, Wt.x)(tt, jt, bt), !tt.VI) {
```

#### 3848. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28786` → after: `L28699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28699) · [Before (L28786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28786)

```diff
-             const [Mb, Hb, pb] = gb.f[wb], Lb = bb.sC.get(Mb, Hb, pb);
+             const [bt, qt, Kt] = Dt.c[jt], Ct = tt.RI.get(bt, qt, Kt);
```

#### 3849. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28789-L28790` → after: `L28702-L28703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28702-L28703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28702-L28703) · [Before (L28789-L28790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28789-L28790)

```diff
-             Lb.iE > 0 && (Lb.UE ? this.hU.XO.tE(Lb) : Ib = !0);
-             const Ob = !eb && Lb.ZE;
+             Ct.FT > 0 && (Ct.IT ? this.BV.OJ.TT(Ct) : Jt = !0);
+             const Vt = !dt && Ct.mT;
```

#### 3850. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28794` → after: `L28707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28707) · [Before (L28794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28794)

```diff
-             const Lb = (0, gb.t)(bb.size, Hb, pb, wb, Mb, Vb);
+             const Ct = (0, Dt.l)(tt.size, qt, Kt, jt, bt, Wt);
```

#### 3851. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28798` → after: `L28711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28711) · [Before (L28798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28798)

```diff
-               Mb && (eb || this.invalidateProvidedLightFrom(bb, Mb), Mb.iE > 0 && (Mb.UE = !0, bb.PC && (Mb.PC = !0), this.hU.XO.tE(Mb, bb.PC)))
+               bt && (dt || this.invalidateProvidedLightFrom(tt, bt), bt.FT > 0 && (bt.IT = !0, tt.kI && (bt.kI = !0), this.BV.OJ.TT(bt, tt.kI)))
```

#### 3852. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28802-L28803` → after: `L28715-L28716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28715-L28716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28715-L28716) · [Before (L28802-L28803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28802-L28803)

```diff
-         const lb = (0, gb.I)(bb.size, gb.k, Hb, pb, wb, Mb);
-         this.requeueSkySeedReaders(bb, lb, !eb, !bb.UE), Hb && (0, Vb.x)(Hb), this.hU.rE.RE(bb)
+         const Qt = (0, Dt.u)(tt.size, Dt.g, qt, Kt, jt, bt);
+         this.requeueSkySeedReaders(tt, Qt, !dt, !tt.IT), qt && (0, Wt.y)(qt), this.BV.ST.MT(tt)
```

#### 3853. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28806` → after: `L28719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28719) · [Before (L28806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28806)

```diff
-         wb.ZE = !1, bb.fE || (wb.fE = !1)
+         jt.mT = !1, tt.eT || (jt.eT = !1)
```

#### 3854. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28812-L28813` → after: `L28725-L28726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28725-L28726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28725-L28726) · [Before (L28812-L28813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28812-L28813)

```diff
-               const eb = wb >> 3 * (pb + 1) + Mb + 1 & 1 ? bb.sC.get(pb, -1, Mb) : null;
-               null !== eb && void 0 !== eb && eb.ZE && this.invalidateProvidedLightFrom(bb, eb)
+               const dt = jt >> 3 * (Kt + 1) + bt + 1 & 1 ? tt.RI.get(Kt, -1, bt) : null;
+               null !== dt && void 0 !== dt && dt.mT && this.invalidateProvidedLightFrom(tt, dt)
```

#### 3855. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28822-L28823` → after: `L28735-L28736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28735-L28736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28735-L28736) · [Before (L28822-L28823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28822-L28823)

```diff
-                 const Hb = bb.sC.get(Mb, -1, eb);
-                 Hb && 0 !== Hb.iE && !Hb.UE && (Hb.aC ? this.skySeedRecheck.add(Hb) : this.skySeedStale(Hb, bb) && (Hb.UE = !0, this.hU.XO.tE(Hb)))
+                 const qt = tt.RI.get(bt, -1, dt);
+                 qt && 0 !== qt.FT && !qt.IT && (qt.EI ? this.skySeedRecheck.add(qt) : this.skySeedStale(qt, tt) && (qt.IT = !0, this.BV.OJ.TT(qt)))
```

#### 3856. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28832` → after: `L28745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28745) · [Before (L28832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28832)

```diff
-         this.skySeedRecheck.delete(bb), wb && (this.checkHeldSkySeedReaders(bb), Mb && this.skySeedStale(bb, null) && (bb.UE = !0, this.hU.XO.tE(bb)))
+         this.skySeedRecheck.delete(tt), jt && (this.checkHeldSkySeedReaders(tt), bt && this.skySeedStale(tt, null) && (tt.IT = !0, this.BV.OJ.TT(tt)))
```

#### 3857. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28835` → after: `L28748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28748) · [Before (L28835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28835)

```diff
-         this.requeueSkySeedReaders(bb, gb.b, !1, !bb.UE)
+         this.requeueSkySeedReaders(tt, Dt.b, !1, !tt.IT)
```

#### 3858. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28838-L28839` → after: `L28751-L28752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28751-L28752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28751-L28752) · [Before (L28838-L28839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28838-L28839)

```diff
-         const Mb = bb.UC;
-         if (!Mb || bb.IC) return !1;
+         const bt = tt.II;
+         if (!bt || tt.VI) return !1;
```

#### 3859. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28841` → after: `L28754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28754) · [Before (L28841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28841)

```diff
-         if (void 0 === eb) return !bb.ZE;
+         if (void 0 === dt) return !tt.mT;
```

#### 3860. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28847-L28848` → after: `L28760-L28761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28760-L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28760-L28761) · [Before (L28847-L28848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28847-L28848)

```diff
-             const lb = bb.sC.get(Vb, 1, Mb);
-             if ((!wb || lb === wb) && (0, gb.G)(eb, null !== (pb = null === lb || void 0 === lb ? void 0 : lb.UC) && void 0 !== pb ? pb : null, !(null === lb || void 0 === lb || !lb.EC), Vb, Mb, Hb, gb.k, 255)) return !0
+             const Qt = tt.RI.get(Wt, 1, bt);
+             if ((!jt || Qt === jt) && (0, Dt.t)(dt, null !== (Kt = null === Qt || void 0 === Qt ? void 0 : Qt.II) && void 0 !== Kt ? Kt : null, !(null === Qt || void 0 === Qt || !Qt.oI), Wt, bt, qt, Dt.g, 255)) return !0
```

#### 3861. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28858` → after: `L28771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28771) · [Before (L28858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28858)

```diff
-         const Mb = null !== (bb = null === (wb = this.busynessTracker) || void 0 === wb ? void 0 : wb.sample()) && void 0 !== bb ? bb : null,
+         const bt = null !== (tt = null === (jt = this.busynessTracker) || void 0 === jt ? void 0 : jt.sample()) && void 0 !== tt ? tt : null,
```

#### 3862. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28886` → after: `L28799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28799) · [Before (L28886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28886)

```diff
-         return this.queueBudget.qO(this.liveWorkerCount)
+         return this.queueBudget.EJ(this.liveWorkerCount)
```

#### 3863. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28889-L28891` → after: `L28802-L28804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28802-L28804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28802-L28804) · [Before (L28889-L28891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28889-L28891)

```diff
-         this.hU.XO.dE.TI.forEach((bb => {
-           const wb = this.hU.XO.CE.EE(bb[0], bb[1], bb[2]);
-           wb && wb.cE.length > 0 && (this.disposeChunkMeshes(wb), this.chunksToRemeshOnRestore.add(wb))
+         this.BV.OJ.LT.dJ.forEach((tt => {
+           const jt = this.BV.OJ.nT.oT(tt[0], tt[1], tt[2]);
+           jt && jt.cT.length > 0 && (this.disposeChunkMeshes(jt), this.chunksToRemeshOnRestore.add(jt))
```

#### 3864. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28896` → after: `L28809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28809) · [Before (L28896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28896)

```diff
-         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((wb => !(!bb.has(wb) && 0 === wb.cE.length) && (this.retryDroppedChunk(wb), !0)), !0)
+         this.chunksToRemeshOnRestore.clear(), this.requeueKnownChunks((jt => !(!tt.has(jt) && 0 === jt.cT.length) && (this.retryDroppedChunk(jt), !0)), !0)
```

#### 3865. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28899` → after: `L28812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28812) · [Before (L28899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28899)

```diff
-         this.requeueKnownChunks((bb => 0 !== bb.cE.length && (this.retryDroppedChunk(bb), !0)), !0)
+         this.requeueKnownChunks((tt => 0 !== tt.cT.length && (this.retryDroppedChunk(tt), !0)), !0)
```

#### 3866. `bundles/bloxd.io/chunks/js/90.js` (Changed code · before: `L28909` → after: `L28822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20R28822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-9015aa23eb3e7a893a664a64af2a4c33e45f94f796f85bbc77098966ccf34b20) · [After (L28822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/90.js#L28822) · [Before (L28909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/90.js#L28909)

```diff
-         this.requeueKnownChunks((bb => !bb.xE && bb.iE > 0), !1)
+         this.requeueKnownChunks((tt => !tt.NT && tt.FT > 0), !1)
```
