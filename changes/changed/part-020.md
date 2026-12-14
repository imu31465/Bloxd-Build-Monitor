# Changed — Bundle Modifications Report (Part 020 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `20 / 119` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (2890 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 2092. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18324-L18326` → after: `L18938-L18940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18938-L18940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18938-L18940) · [Before (L18324-L18326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18324-L18326)

```diff
-       const Hx = (0, Kx.Cb)(xx, "vNormalW"),
-         rx = (0, Kx.tb)(xx, "uDirLights");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,Kx.Cb)(xx,"vTerrainLambert")} = ${Ex>0?Array.from({length:Ex},((xx,Ex)=>`
+       const NT = (0, dT.vb)(TT, "vNormalW"),
+         yT = (0, dT.nb)(TT, "uDirLights");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n        ${(0,dT.vb)(TT,"vTerrainLambert")} = ${wT>0?Array.from({length:wT},((TT,wT)=>`
```

#### 2093. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18345-L18348` → after: `L18959-L18962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18959-L18962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18959-L18962) · [Before (L18345-L18348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18345-L18348)

```diff
-       const Ex = (0, Kx.Cb)(xx, "vTerrainLambert"),
-         Hx = `abs(${(0,Kx.tb)(xx,"uUnshadedLayers")} - ${(0,Kx.h)(xx,"vec4","atlasIdxIn")})`,
-         rx = (0, Kx.h)(xx, "vec4", "0.5");
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${Ex} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,Kx.C)(xx,`any(lessThan(${Hx}, ${rx}))`,`any(${Hx} < ${rx})`)}) {\n            ${Ex} = 1.0;\n        }\ … [truncated]
+       const wT = (0, dT.vb)(TT, "vTerrainLambert"),
+         NT = `abs(${(0,dT.nb)(TT,"uUnshadedLayers")} - ${(0,dT.j)(TT,"vec4","atlasIdxIn")})`,
+         yT = (0, dT.j)(TT, "vec4", "0.5");
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    #ifdef BLOXD_TERRAIN_UNSHADED\n        ${wT} = 1.0;\n    #else\n    #ifdef BLOXD_PLUGIN_ATLAS_TEXTURE\n        if (${(0,dT.C)(TT,`any(lessThan(${NT}, ${yT}))`,`any(${NT} < ${yT})`)}) {\n            ${wT} = 1.0;\n        }\ … [truncated]
```

#### 2094. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18352` → after: `L18966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18966) · [Before (L18352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18352)

```diff
-       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,Kx.h)(xx,"vec3",(0,Kx.F)(xx,"vTerrainLambert"))};\n    #endif\n`
+       return `\n    #ifdef BLOXD_TERRAIN_DIRECTIONAL\n    diffuseBase += ${(0,dT.j)(TT,"vec3",(0,dT.G)(TT,"vTerrainLambert"))};\n    #endif\n`
```

#### 2095. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18356-L18358` → after: `L18970-L18972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18970-L18972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18970-L18972) · [Before (L18356-L18358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18356-L18358)

```diff
-       const Ex = (0, Kx.c)(xx, "aPackedLightLevels", "float", "highp"),
-         Hx = (0, Kx.vb)(xx, "vLightLevels", "vec4", "mediump");
-       return (0, Kx.P)(xx) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${Ex}\n    #endif\n    ${Hx}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Ex}\n    ${Hx}\n    #end … [truncated]
+       const wT = (0, dT.h)(TT, "aPackedLightLevels", "float", "highp"),
+         NT = (0, dT.ob)(TT, "vLightLevels", "vec4", "mediump");
+       return (0, dT.P)(TT) ? `\n    #ifdef BLOXD_LIGHT_WORD\n    attribute aPackedLightLevels: u32;\n    #endif\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_LIGHT_WORD\n    ${wT}\n    #endif\n    ${NT}\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${wT}\n    ${NT}\n    #end … [truncated]
```

#### 2096. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18364-L18365` → after: `L18978-L18979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18978-L18979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18978-L18979) · [Before (L18364-L18365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18364-L18365)

```diff
-             const rx = 1 === Hx ? Ex : `floor(${Ex} / ${vx(Hx)})`;
-             return `${(0,Kx.U)(xx,rx,"16.0")} / 15.0`
+             const yT = 1 === NT ? wT : `floor(${wT} / ${rT(NT)})`;
+             return `${(0,dT.T)(TT,yT,"16.0")} / 15.0`
```

#### 2097. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18367` → after: `L18981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18981) · [Before (L18367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18367)

```diff
-           return `{\n        ${(0,Kx.w)(xx,"vec4","lightLevels",(0,Kx.h)(xx,"vec4",Hx(1),Hx(16),Hx(256),`floor(${Ex} / 4096.0) / 15.0`))}\n\n        ${(0,Kx.w)(xx,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,Kx.w)(xx,"vec3","block … [truncated]
+           return `{\n        ${(0,dT.v)(TT,"vec4","lightLevels",(0,dT.j)(TT,"vec4",NT(1),NT(16),NT(256),`floor(${wT} / 4096.0) / 15.0`))}\n\n        ${(0,dT.v)(TT,"float","maxComponent","max(lightLevels.r, max(lightLevels.g, lightLevels.b))")}\n        ${(0,dT.v)(TT,"vec3","block … [truncated]
```

#### 2098. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18369-L18370` → after: `L18983-L18984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18983-L18984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18983-L18984) · [Before (L18369-L18370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18369-L18370)

```diff
-         Hx = (0, Kx.zb)(xx, "aPackedLightLevels");
-       return (0, Kx.P)(xx) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${Ex(`f32(${Hx} & 0xffffu)`)}\n    #else\n    ${Ex(Hx)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${Ex(Hx)}\n    #endif\n`
+         NT = (0, dT.rb)(TT, "aPackedLightLevels");
+       return (0, dT.P)(TT) ? `\n    #ifdef BLOXD_LIGHTING\n    #ifdef BLOXD_LIGHT_WORD\n    ${wT(`f32(${NT} & 0xffffu)`)}\n    #else\n    ${wT(NT)}\n    #endif\n    #endif\n` : `\n    #ifdef BLOXD_LIGHTING\n    ${wT(NT)}\n    #endif\n`
```

#### 2099. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18374` → after: `L18988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18988) · [Before (L18374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18374)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,Kx.vb)(xx,"vLightLevels","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    ${(0,dT.ob)(TT,"vLightLevels","vec4","mediump")}\n    #endif\n`
```

#### 2100. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18378` → after: `L18992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18992) · [Before (L18378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18378)

```diff
-       return (0, Kx.Y)(xx, "color", Ex)
+       return (0, dT.X)(TT, "color", wT)
```

#### 2101. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18382` → after: `L18996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R18996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L18996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L18996) · [Before (L18382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18382)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,Kx.w)(xx,"vec4","lightLevels",(0,Kx.F)(xx,"vLightLevels"))}\n        ${cx(xx,"vec4","lightLevels")}\n        ${(0,Kx.w)(xx,"vec3","blockLightContrib",Px(xx,"lightLevels.rgb"))}\n        ${(0,Kx.w)(xx,"vec3","skyLightC … [truncated]
+       return `\n    #ifdef BLOXD_LIGHTING\n    {\n        ${(0,dT.v)(TT,"vec4","lightLevels",(0,dT.G)(TT,"vLightLevels"))}\n        ${oT(TT,"vec4","lightLevels")}\n        ${(0,dT.v)(TT,"vec3","blockLightContrib",WT(TT,"lightLevels.rgb"))}\n        ${(0,dT.v)(TT,"vec3","skyLightC … [truncated]
```

#### 2102. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18386` → after: `L19000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19000) · [Before (L18386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18386)

```diff
-       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,Kx.w)(xx,"vec3","lightResult",`${(0,Kx.F)(xx,"vLightAndOpacity")}.xyz`)}\n        ${dx(xx,"lightResult")}\n        ${Xx(xx,"lightResult")}\n    }\n    #endif\n    #endif\n`
+       return `\n    #ifdef BLOXD_LIGHTING\n    #ifndef BLOXD_UNLIT\n    {\n        ${(0,dT.v)(TT,"vec3","lightResult",`${(0,dT.G)(TT,"vLightAndOpacity")}.xyz`)}\n        ${AT(TT,"lightResult")}\n        ${ET(TT,"lightResult")}\n    }\n    #endif\n    #endif\n`
```

#### 2103. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18390` → after: `L19004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19004) · [Before (L18390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18390)

```diff
-       return `${(0,Kx.w)(xx,"float","maxComponent",`max(${Ex}.r, max(${Ex}.g, ${Ex}.b))`)}\n        ${(0,Kx.w)(xx,"vec4","lightLevels",(0,Kx.h)(xx,"vec4",px(xx,`${Ex}.rgb`,"maxComponent"),`${Ex}.w`))}\n        ${cx(xx,"vec4","lightLevels")}`
+       return `${(0,dT.v)(TT,"float","maxComponent",`max(${wT}.r, max(${wT}.g, ${wT}.b))`)}\n        ${(0,dT.v)(TT,"vec4","lightLevels",(0,dT.j)(TT,"vec4",hT(TT,`${wT}.rgb`,"maxComponent"),`${wT}.w`))}\n        ${oT(TT,"vec4","lightLevels")}`
```

#### 2104. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18394` → after: `L19008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19008) · [Before (L18394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18394)

```diff
-       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,Kx.vb)(xx,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
+       return `\n    #ifndef V_LIGHT_AND_OPACITY\n        #define V_LIGHT_AND_OPACITY\n        ${(0,dT.ob)(TT,"vLightAndOpacity","vec4","mediump")}\n    #endif\n`
```

#### 2105. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18400` → after: `L19014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19014) · [Before (L18400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18400)

```diff
-       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${Hx}.a\n    #else\n        ${Ix(xx)}\n        #define BLOXD_OPACITY ${Kx}.w\n    #endif\n`
+       return `\n    #ifdef V_TINT_AND_OPACITY\n        #define BLOXD_OPACITY ${NT}.a\n    #else\n        ${jT(TT)}\n        #define BLOXD_OPACITY ${dT}.w\n    #endif\n`
```

#### 2106. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18404` → after: `L19018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19018) · [Before (L18404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18404)

```diff
-       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,Kx.vb)(xx,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
+       return `\n    #ifndef V_TINT_AND_OPACITY\n        #define V_TINT_AND_OPACITY\n        ${(0,dT.ob)(TT,"vTintAndOpacity","vec4","lowp")}\n    #endif\n`
```

#### 2107. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18408-L18409` → after: `L19022-L19023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19022-L19023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19022-L19023) · [Before (L18408-L18409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18408-L18409)

```diff
-       const Ex = `\n            ${(0,Kx.w)(xx,"vec2","pos",`floor(${(0,Kx.U)(xx,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                 … [truncated]
-       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,Kx.r)(xx,"float","bayerDither",[{name:"position",type:"vec2"}],Ex)}\n    #endif\n`
+       const wT = `\n            ${(0,dT.v)(TT,"vec2","pos",`floor(${(0,dT.T)(TT,"position","4.0")})`)}\n            if (pos.y < 0.5) {\n                     if (pos.x < 0.5) { return  1.0 / 16.0; } \n                else if (pos.x < 1.5) { return  9.0 / 16.0; } \n                 … [truncated]
+       return `\n    #ifndef BAYER_DITHER_FN\n        #define BAYER_DITHER_FN\n        ${(0,dT.t)(TT,"float","bayerDither",[{name:"position",type:"vec2"}],wT)}\n    #endif\n`
```

#### 2108. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18412` → after: `L19026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19026) · [Before (L18412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18412)

```diff
-   42863: (xx, Ex, Hx) => {
+   42627: (TT, wT, NT) => {
```

#### 2109. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18414-L18416` → after: `L19028-L19029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19028-L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19028-L19029) · [Before (L18414-L18416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18414-L18416)

```diff
-       d: () => Kx,
-       e: () => px,
-       i: () => Tx,
+       c: () => dT,
+       g: () => hT,
```

#### 2110. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18418` → after: `L19031-L19032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19031-L19032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19031-L19032) · [Before (L18418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18418)

```diff
-       k: () => fx
+       n: () => WT,
+       p: () => GT
```

#### 2111. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18438` → after: `L19052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19052) · [Before (L18438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18438)

```diff
-         const Ex = xx.useUbo ? xx : xx.currentEffect;
+         const wT = TT.useUbo ? TT : TT.currentEffect;
```

#### 2112. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18461` → after: `L19075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19075) · [Before (L18461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18461)

```diff
-         Ex < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${xx}'s faces stay shaded`) : (this.values[Ex] = xx, this.version++)
+         wT < 0 ? console.warn(`Terrain unshades 4 atlas layers at most: layer ${TT}'s faces stay shaded`) : (this.values[wT] = TT, this.version++)
```

#### 2113. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18477` → after: `L19091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19091) · [Before (L18477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18477)

```diff
-         this.Op = xx, this.dedup = new rx
+         this.Hh = TT, this.dedup = new yT
```

#### 2114. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18480` → after: `L19094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19094) · [Before (L18480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18480)

```diff
-         this.Op.lX && this.dedup.shouldWrite(xx) && function(xx, Ex) {
+         this.Hh.Yq && this.dedup.shouldWrite(TT) && function(TT, wT) {
```

#### 2115. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18483` → after: `L19097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19097) · [Before (L18483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18483)

```diff
-         }(xx, this.Op)
+         }(TT, this.Hh)
```

#### 2116. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18490` → after: `L19104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19104) · [Before (L18490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18490)

```diff
-       return Ex || (Ex = new vx(new Float32Array(17)), hx.set(xx, Ex)), Ex.due() && (jx(xx, Ex.values), Ex.values[16] = xx.lX ? 1 : 0, Ex.settle()), Ex.version
+       return wT || (wT = new rT(new Float32Array(17)), mT.set(TT, wT)), wT.due() && (FT(TT, wT.values), wT.values[16] = TT.Yq ? 1 : 0, wT.settle()), wT.version
```

#### 2117. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18495` → after: `L19109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19109) · [Before (L18495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18495)

```diff
-       Ex[0] = xx.nvx[0], Ex[1] = xx.nvx[1], Ex[2] = xx.nvx[2], Ex[3] = xx.Xvx, Ex[4] = xx.Fvx[0], Ex[5] = xx.Fvx[1], Ex[6] = xx.Fvx[2], Ex[7] = xx.wvx,
+       wT[0] = TT.jxT[0], wT[1] = TT.jxT[1], wT[2] = TT.jxT[2], wT[3] = TT.JxT, wT[4] = TT.pxT[0], wT[5] = TT.pxT[1], wT[6] = TT.pxT[2], wT[7] = TT.sxT,
```

#### 2118. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18498-L18499` → after: `L19112-L19113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19112-L19113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19112-L19113) · [Before (L18498-L18499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18498-L18499)

```diff
-           const ox = null !== (vx = xx.skyLightColourOverride) && void 0 !== vx ? vx : xx.skyLightColour,
-             fx = null !== (Bx = xx.ambientLightColourOverride) && void 0 !== Bx ? Bx : xx.ambientLightColour,
+           const YT = null !== (rT = TT.skyLightColourOverride) && void 0 !== rT ? rT : TT.skyLightColour,
+             GT = null !== (xT = TT.ambientLightColourOverride) && void 0 !== xT ? xT : TT.ambientLightColour,
```

#### 2119. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18508` → after: `L19122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19122) · [Before (L18508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18508)

```diff
-   43278: (xx, Ex, Hx) => {
+   43038: (TT, wT, NT) => {
```

#### 2120. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18510-L18511` → after: `L19124-L19125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19124-L19125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19124-L19125) · [Before (L18510-L18511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18510-L18511)

```diff
-       c: () => vx,
-       f: () => rx
+       b: () => rT,
+       c: () => yT
```

#### 2121. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18521-L18522` → after: `L19135-L19136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19135-L19136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19135-L19136) · [Before (L18521-L18522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18521-L18522)

```diff
-       xx.jV && (Ex = xx.jV, ox.length < Bx && ox.push(Ex.buffer), function(xx, Ex, Hx) {
-         xx.jV = Ex, xx.pfx = Hx, Kx++
+       TT.Cp && (wT = TT.Cp, YT.length < xT && YT.push(wT.buffer), function(TT, wT, NT) {
+         TT.Cp = wT, TT.AoT = NT, dT++
```

#### 2122. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18528` → after: `L19142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19142) · [Before (L18528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18528)

```diff
-   42739: (xx, Ex, Hx) => {
+   42512: (TT, wT, NT) => {
```

#### 2123. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18531` → after: `L19145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19145) · [Before (L18531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18531)

```diff
-         [`BLOXD_PLUGIN_${xx}`]: !0
+         [`BLOXD_PLUGIN_${TT}`]: !0
```

#### 2124. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18535` → after: `L19149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19149) · [Before (L18535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18535)

```diff
-       e: () => Kx
+       c: () => dT
```

#### 2125. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18538` → after: `L19152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19152) · [Before (L18538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18538)

```diff
-   42824: (xx, Ex, Hx) => {
+   42594: (TT, wT, NT) => {
```

#### 2126. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18542` → after: `L19156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19156) · [Before (L18542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18542)

```diff
-     var Kx = Hx(42745);
+     var dT = NT(42517);
```

#### 2127. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18565` → after: `L19179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19179) · [Before (L18565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18565)

```diff
-           if (void 0 === Ex) throw new Error(`Cannot size uniform of type "${xx}" - add it to UNIFORM_COMPONENTS`);
+           if (void 0 === wT) throw new Error(`Cannot size uniform of type "${TT}" - add it to UNIFORM_COMPONENTS`);
```

#### 2128. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18568` → after: `L19182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19182) · [Before (L18568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18568)

```diff
-         if (xx.arraySize && Hx > 4 && 16 !== Hx) throw new Error(`Uniform "${xx.name}" cannot be an array of "${xx.type}"`);
+         if (TT.arraySize && NT > 4 && 16 !== NT) throw new Error(`Uniform "${TT.name}" cannot be an array of "${TT.type}"`);
```

#### 2129. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18571` → after: `L19185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19185) · [Before (L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18571)

```diff
-           if (!vx.has(Ex)) throw new Error(`Uniform type "${xx}" has no WGSL form - MaterialPluginManager would emit "${Ex}f"`);
+           if (!rT.has(wT)) throw new Error(`Uniform type "${TT}" has no WGSL form - MaterialPluginManager would emit "${wT}f"`);
```

#### 2130. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18589-L18590` → after: `L19203-L19204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19203-L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19203-L19204) · [Before (L18589-L18590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18589-L18590)

```diff
-           const Ex = xx.arraySize ? `[${xx.arraySize}]` : "";
-           return `uniform ${xx.type} ${xx.name}${Ex};`
+           const wT = TT.arraySize ? `[${TT.arraySize}]` : "";
+           return `uniform ${TT.type} ${TT.name}${wT};`
```

#### 2131. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18595` → after: `L19209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19209) · [Before (L18595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18595)

```diff
-         if (Ex) throw new Error(`Fragment uniform "${Ex.name}" must not be highp`)
+         if (wT) throw new Error(`Fragment uniform "${wT.name}" must not be highp`)
```

#### 2132. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18610` → after: `L19224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19224) · [Before (L18610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18610)

```diff
-   42790: (xx, Ex, Hx) => {
+   42562: (TT, wT, NT) => {
```

#### 2133. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18612-L18613` → after: `L19226-L19228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19226-L19228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19226-L19228) · [Before (L18612-L18613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18612-L18613)

```diff
-       C: () => jx,
-       D: () => Yx,
+       B: () => FT,
+       F: () => RT,
+       b: () => ST,
```

#### 2134. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18616-L18617` → after: `L19231-L19232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19231-L19232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19231-L19232) · [Before (L18616-L18617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18616-L18617)

```diff
-       j: () => Zx,
-       l: () => fx,
+       i: () => GT,
+       m: () => VT,
```

#### 2135. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18621-L18622` → after: `L19235-L19236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19235-L19236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19235-L19236) · [Before (L18621-L18622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18621-L18622)

```diff
-       t: () => px,
-       u: () => hx,
+       s: () => hT,
+       v: () => mT,
```

#### 2136. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18625-L18629` → after: `L19239-L19243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19239-L19243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19239-L19243) · [Before (L18625-L18629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18625-L18629)

```diff
-     var Kx = Hx(41937),
-       rx = Hx(41945),
-       vx = Hx(42783),
-       Bx = Hx(42773);
-     Hx(42779);
+     var dT = NT(41695),
+       yT = NT(41699),
+       rT = NT(42559),
+       xT = NT(42548);
+     NT(42557);
```

#### 2137. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18633` → after: `L19247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19247) · [Before (L18633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18633)

```diff
-       const Kx = (0, vx.N)(xx);
+       const dT = (0, rT.K)(TT);
```

#### 2138. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18636` → after: `L19250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19250) · [Before (L18636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18636)

```diff
-         Bx = null !== (Ex = rx.url) && void 0 !== Ex ? Ex : "",
+         xT = null !== (wT = yT.url) && void 0 !== wT ? wT : "",
```

#### 2139. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18641` → after: `L19255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19255) · [Before (L18641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18641)

```diff
-           data: ArrayBuffer.isView(ox) ? ox : null
+           data: ArrayBuffer.isView(YT) ? YT : null
```

#### 2140. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18646` → after: `L19260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19260) · [Before (L18646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18646)

```diff
-         cx = new vx.i(xx.isCube ? "cube" : xx.is2DArray ? "2d-array" : "2d", fx, {
+         oT = new rT.e(TT.isCube ? "cube" : TT.is2DArray ? "2d-array" : "2d", GT, {
```

#### 2141. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18651` → after: `L19265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19265) · [Before (L18651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18651)

```diff
-           invertY: null !== (Hx = xx.invertY) && void 0 !== Hx ? Hx : null
+           invertY: null !== (NT = TT.invertY) && void 0 !== NT ? NT : null
```

#### 2142. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18653` → after: `L19267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19267) · [Before (L18653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18653)

```diff
-       return cx.hasAlpha = xx.hasAlpha, cx.level = xx.level, cx.uvSet = xx.coordinatesIndex, cx.getAlphaFromRGB = xx.getAlphaFromRGB, cx.optimizeUVAllocation = xx.optimizeUVAllocation, cx.invertZ = xx.invertZ, cx.matrix.set(Px(xx)), (0, vx.v)(cx, xx), cx
+       return oT.hasAlpha = TT.hasAlpha, oT.level = TT.level, oT.uvSet = TT.coordinatesIndex, oT.getAlphaFromRGB = TT.getAlphaFromRGB, oT.optimizeUVAllocation = TT.optimizeUVAllocation, oT.invertZ = TT.invertZ, oT.matrix.set(WT(TT)), (0, rT.t)(oT, TT), oT
```

#### 2143. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18659` → after: `L19273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19273) · [Before (L18659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18659)

```diff
-       return null !== (Ex = (0, vx.L)(xx)) && void 0 !== Ex ? Ex : Tx(xx)
+       return null !== (wT = (0, rT.H)(TT)) && void 0 !== wT ? wT : VT(TT)
```

#### 2144. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18682` → after: `L19296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19296) · [Before (L18682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18682)

```diff
-       const Kx = (0, vx.N)(xx);
+       const dT = (0, rT.K)(TT);
```

#### 2145. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18692` → after: `L19306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19306) · [Before (L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18692)

```diff
-       return Ex._cachedTextureMatrix = void 0, Ex._rowGenerationMatrix = void 0, Ex._cachedUOffset = Number.NaN, Ex.r_ = () => null, Ex.getTextureMatrix().m
+       return wT._cachedTextureMatrix = void 0, wT._rowGenerationMatrix = void 0, wT._cachedUOffset = Number.NaN, wT.dTT = () => null, wT.getTextureMatrix().m
```

#### 2146. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18694` → after: `L19308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19308) · [Before (L18694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18694)

```diff
-     new rx.d, rx.l.Zero(), rx.l.Zero(), rx.l.Zero();
+     new yT.e, yT.m.Zero(), yT.m.Zero(), yT.m.Zero();
```

#### 2147. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18697-L18698` → after: `L19311-L19312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19311-L19312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19311-L19312) · [Before (L18697-L18698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18697-L18698)

```diff
-       (0, Bx.D)(xx, Ex), Ex.h_.addOnce((() => {
-         (0, Bx.N)(xx)
+       (0, xT.v)(TT, wT), wT.hTT.addOnce((() => {
+         (0, xT.G)(TT)
```

#### 2148. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18715` → after: `L19329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19329) · [Before (L18715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18715)

```diff
-           xx[Ex] = null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx.mirror) && void 0 !== rx ? rx : null;
+           TT[wT] = null !== (yT = null === NT || void 0 === NT ? void 0 : NT.mirror) && void 0 !== yT ? yT : null;
```

#### 2149. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18724` → after: `L19338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19338) · [Before (L18724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18724)

```diff
-         Kx = !Hx || Hx instanceof vx.i ? Ex : {
+         dT = !NT || NT instanceof rT.e ? wT : {
```

#### 2150. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18726` → after: `L19340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19340) · [Before (L18726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18726)

```diff
-           diffuseTexture: (0, vx.l)(xx.r_(), Hx)
+           diffuseTexture: (0, rT.i)(TT.dTT(), NT)
```

#### 2151. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18728-L18729` → after: `L19342-L19343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19342-L19343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19342-L19343) · [Before (L18728-L18729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18728-L18729)

```diff
-         rx = (0, Bx.S)(xx);
-       if (rx)(0, Bx.U)(rx, Kx);
+         yT = (0, xT.M)(TT);
+       if (yT)(0, xT.T)(yT, dT);
```

#### 2152. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18742` → after: `L19356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19356) · [Before (L18742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18742)

```diff
-       xx.freeze(), (0, Bx.T)(xx, !0)
+       TT.freeze(), (0, xT.Q)(TT, !0)
```

#### 2153. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18745` → after: `L19359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19359) · [Before (L18745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18745)

```diff
-   42960: (xx, Ex, Hx) => {
+   42722: (TT, wT, NT) => {
```

#### 2154. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18749` → after: `L19363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19363) · [Before (L18749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18749)

```diff
-     var Kx = Hx(42872);
+     var dT = NT(42634);
```

#### 2155. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18752` → after: `L19366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19366) · [Before (L18752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18752)

```diff
-       (0, Kx.p)(xx, Ex, Hx, rx), vx && xx.mp.set(vx[0], vx[1], vx[2]), Bx && xx.rotation.set(Bx[0], Bx[1], Bx[2])
+       (0, dT.o)(TT, wT, NT, yT), rT && TT.Ih.set(rT[0], rT[1], rT[2]), xT && TT.rotation.set(xT[0], xT[1], xT[2])
```

#### 2156. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18755` → after: `L19369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19369) · [Before (L18755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18755)

```diff
-   42967: (xx, Ex, Hx) => {
+   42728: (TT, wT, NT) => {
```

#### 2157. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18761` → after: `L19375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19375) · [Before (L18761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18761)

```diff
-       l: () => ox
+       k: () => YT
```

#### 2158. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18763-L18766` → after: `L19377-L19380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19377-L19380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19377-L19380) · [Before (L18763-L18766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18763-L18766)

```diff
-     var Kx = Hx(42878),
-       rx = Hx(42974),
-       vx = Hx(42773);
-     var Bx = Hx(42790);
+     var dT = NT(42637),
+       yT = NT(42737),
+       rT = NT(42548);
+     var xT = NT(42562);
```

#### 2159. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18770` → after: `L19384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19384) · [Before (L18770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18770)

```diff
-         Oh: Ex
+         Hm: wT
```

#### 2160. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18774-L18776` → after: `L19388-L19390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19388-L19390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19388-L19390) · [Before (L18774-L18776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18774-L18776)

```diff
-         B5: vx
-       } = xx.model.Z2, Bx = Hx.N7();
-       Kx[0] = Bx[0], Kx[1] = Bx[1], Kx[2] = Bx[2], 0 !== Hx.J9 ? (rx[0] = Hx.pitch + Hx.AP[0] + Hx.cameraRotationOffset[0], rx[1] = Hx.heading + Hx.AP[1] + Hx.cameraRotationOffset[1], rx[2] = Hx.gp + Hx.AP[2] + Hx.cameraRotationOffset[2]) : (rx[0] = Hx.pitch + Hx.AP[0], rx[1] = H … [truncated]
+         TTT: rT
+       } = TT.model.H0, xT = NT.K4();
+       dT[0] = xT[0], dT[1] = xT[1], dT[2] = xT[2], 0 !== NT.o4 ? (yT[0] = NT.pitch + NT.EW[0] + NT.cameraRotationOffset[0], yT[1] = NT.heading + NT.EW[1] + NT.cameraRotationOffset[1], yT[2] = NT.zh + NT.EW[2] + NT.cameraRotationOffset[2]) : (yT[0] = NT.pitch + NT.EW[0], yT[1] = N … [truncated]
```

#### 2161. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18786` → after: `L19400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19400) · [Before (L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18786)

```diff
-         vx = Kx.g;
+         rT = dT.k;
```

#### 2162. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18788-L18789` → after: `L19402-L19403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19402-L19403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19402-L19403) · [Before (L18788-L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18788-L18789)

```diff
-         const xx = Bx * Kx.e;
-         rx.lights[xx + vx.kind] = Kx.f.directional, rx.lights[xx + vx.vector] = Hx[Bx][0], rx.lights[xx + vx.vector + 1] = Hx[Bx][1], rx.lights[xx + vx.vector + 2] = Hx[Bx][2], rx.lights.fill(cx[Bx], xx + vx.diffuse, xx + vx.specular + 3), rx.lights[xx + vx.range] = Number.MAX_VA … [truncated]
+         const TT = xT * dT.d;
+         yT.lights[TT + rT.kind] = dT.h.directional, yT.lights[TT + rT.vector] = NT[xT][0], yT.lights[TT + rT.vector + 1] = NT[xT][1], yT.lights[TT + rT.vector + 2] = NT[xT][2], yT.lights.fill(oT[xT], TT + rT.diffuse, TT + rT.specular + 3), yT.lights[TT + rT.range] = Number.MAX_VA … [truncated]
```

#### 2163. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18795` → after: `L19409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19409) · [Before (L18795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18795)

```diff
-       xx.avx = Ex(xx, "camScreen", (0, rx.f)({
+       TT.bxT = wT(TT, "camScreen", (0, yT.h)({
```

#### 2164. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18798-L18799` → after: `L19412-L19413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19412-L19413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19412-L19413) · [Before (L18798-L18799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18798-L18799)

```diff
-       })), xx.avx.PJ = !0, xx.avx.position.set(0, 0, xx.model.Z2.near + 1 / 512), xx.avx.parent = xx.camera, xx.UHx(xx.avx);
-       const Hx = (0, vx.t)("camera_screen_mat", xx.xx);
+       })), TT.bxT.RH = !0, TT.bxT.position.set(0, 0, TT.model.H0.near + 1 / 512), TT.bxT.parent = TT.camera, TT.idT(TT.bxT);
+       const NT = (0, rT.l)("camera_screen_mat", TT.AN);
```

#### 2165. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18801` → after: `L19415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19415) · [Before (L18801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18801)

```diff
-       xx.Rvx = Hx.mirror, (Kx = xx.Rvx).uniqueId = Number.MAX_SAFE_INTEGER, (0, vx.S)(Kx).uniqueId = Number.MAX_SAFE_INTEGER, (0, vx.U)(Hx, {
+       TT.gxT = NT.mirror, (dT = TT.gxT).uniqueId = Number.MAX_SAFE_INTEGER, (0, rT.M)(dT).uniqueId = Number.MAX_SAFE_INTEGER, (0, rT.T)(NT, {
```

#### 2166. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18806` → after: `L19420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19420) · [Before (L18806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18806)

```diff
-       }), xx.avx.JQ(!1), (0, Bx.g)(xx.Rvx), xx.avx.material = xx.Rvx
+       }), TT.bxT.PU(!1), (0, xT.e)(TT.gxT), TT.bxT.material = TT.gxT
```

#### 2167. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18809` → after: `L19423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19423) · [Before (L18809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18809)

```diff
-   42872: (xx, Ex, Hx) => {
+   42634: (TT, wT, NT) => {
```

#### 2168. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18814` → after: `L19428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19428) · [Before (L18814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18814)

```diff
-       j: () => Rx,
+       k: () => fT,
```

#### 2169. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18816-L18817` → after: `L19430-L19431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19430-L19431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19430-L19431) · [Before (L18816-L18817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18816-L18817)

```diff
-       p: () => dx,
-       q: () => Gx
+       o: () => AT,
+       s: () => DT
```

#### 2170. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18819-L18823` → after: `L19433-L19437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19433-L19437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19433-L19437) · [Before (L18819-L18823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18819-L18823)

```diff
-     var Kx = Hx(41945),
-       rx = Hx(42866),
-       vx = Hx(42906),
-       Bx = Hx(42883),
-       ox = Hx(42924);
+     var dT = NT(41699),
+       yT = NT(42632),
+       rT = NT(42660),
+       xT = NT(42645),
+       YT = NT(42673);
```

#### 2171. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18826` → after: `L19440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19440) · [Before (L18826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18826)

```diff
-         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.B5 = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
+         this.holderPosition = new Float64Array(3), this.holderRotation = new Float64Array(3), this.TTT = new Float64Array(3), this.fov = .8, this.near = 1 / 32, this.far = 1e4
```

#### 2172. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18829-L18832` → after: `L19443-L19446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19443-L19446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19443-L19446) · [Before (L18829-L18832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18829-L18832)

```diff
-     var cx = Hx(42878),
-       Tx = Hx(42915),
-       px = Hx(42773),
-       hx = Hx(42783);
+     var oT = NT(42637),
+       VT = NT(42668),
+       hT = NT(42548),
+       mT = NT(42559);
```

#### 2173. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18835` → after: `L19449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19449) · [Before (L18835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18835)

```diff
-         this.view = new cx.h, this.Z2 = new fx, this.earthSky = null, this.skyCube = null, this.nodes = new vx.g, this.meshes = new Bx.i(this.nodes)
+         this.view = new oT.n, this.H0 = new GT, this.earthSky = null, this.skyCube = null, this.nodes = new rT.h, this.meshes = new xT.i(this.nodes)
```

#### 2174. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18842-L18845` → after: `L19456-L19459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19456-L19459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19456-L19459) · [Before (L18842-L18845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18842-L18845)

```diff
-           materials: (0, px.G)(),
-           textures: (0, hx.y)(),
-           geometries: (0, Tx.m)(),
-           batches: (0, ox.e)(),
+           materials: (0, hT.z)(),
+           textures: (0, mT.v)(),
+           geometries: (0, VT.l)(),
+           batches: (0, YT.g)(),
```

#### 2175. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18851` → after: `L19465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19465) · [Before (L18851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18851)

```diff
-     var Zx = Hx(42928);
+     var BT = NT(42681);
```

#### 2176. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18865` → after: `L19479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19479) · [Before (L18865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18865)

```diff
-       Kx && (0, rx.e)(Kx) && xx.model.nodes.setParent(Hx, Kx.row)
+       dT && (0, yT.f)(dT) && TT.model.nodes.setParent(NT, dT.row)
```

#### 2177. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18869` → after: `L19483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19483) · [Before (L18869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18869)

```diff
-       xx.position.yKx(Ex, Hx, Kx) || xx.position.set(Ex, Hx, Kx)
+       TT.position.ayT(wT, NT, dT) || TT.position.set(wT, NT, dT)
```

#### 2178. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18873` → after: `L19487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19487) · [Before (L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18873)

```diff
-       xx.rotationQuaternion ? xx.rotationQuaternion.set(Ex, Hx, rx, vx) : xx.rotationQuaternion = new Kx.e(Ex, Hx, rx, vx)
+       TT.rotationQuaternion ? TT.rotationQuaternion.set(wT, NT, yT, rT) : TT.rotationQuaternion = new dT.h(wT, NT, yT, rT)
```

#### 2179. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18887` → after: `L19501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19501) · [Before (L18887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18887)

```diff
-       Kx.setListed(Ex.row, Hx && (0 === (rx.flags[Ex.row] & vx.e.mesh) || Number.isNaN(Kx.radius[Ex.row]))), Kx.setFlag(Ex.row, Bx.b.visible, Hx)
+       dT.setListed(wT.row, NT && (0 === (yT.flags[wT.row] & rT.f.mesh) || Number.isNaN(dT.radius[wT.row]))), dT.setFlag(wT.row, xT.d.visible, NT)
```

#### 2180. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18894-L18895` → after: `L19508-L19509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19508-L19509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19508-L19509) · [Before (L18894-L18895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18894-L18895)

```diff
-       } = xx, rx = Ex.row, Bx = 0 !== (Hx.nodes.flags[rx] & vx.e.mesh);
-       Hx.meshes.setListed(rx, !1, Bx), Kx.nodes[rx] = null, Bx && Hx.meshes.setParts(rx, null), Hx.nodes.dispose(rx), Ex.metadata && (Ex.metadata[Zx.A] = void 0)
+       } = TT, yT = wT.row, xT = 0 !== (NT.nodes.flags[yT] & rT.f.mesh);
+       NT.meshes.setListed(yT, !1, xT), dT.nodes[yT] = null, xT && NT.meshes.setParts(yT, null), NT.nodes.dispose(yT), wT.metadata && (wT.metadata[BT.s] = void 0)
```

#### 2181. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18901-L18905` → after: `L19515-L19519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19515-L19519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19515-L19519) · [Before (L18901-L18905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18901-L18905)

```diff
-       Wvx: xx => xx.model.view,
-       Z2: xx => xx.model.Z2,
-       gC: rx.e,
-       tHx(xx, Ex) {
-         (0, rx.e)(Ex) && function(xx, Ex) {
+       oYT: TT => TT.model.view,
+       H0: TT => TT.model.H0,
+       U3: yT.f,
+       AdT(TT, wT) {
+         (0, yT.f)(wT) && function(TT, wT) {
```

#### 2182. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18912` → after: `L19526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19526) · [Before (L18912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18912)

```diff
-           if (null !== rx && void 0 !== rx && rx[Zx.w] && !Ex.parent) {
+           if (null !== yT && void 0 !== yT && yT[BT.r] && !wT.parent) {
```

#### 2183. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18916` → after: `L19530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19530) · [Before (L18916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18916)

```diff
-             rx[Zx.A] = vx, Hx.setRadius(Kx, vx), Hx.setFlag(Kx, Bx.b.textPlane | Bx.b.alwaysSelect, !0)
+             yT[BT.s] = rT, NT.setRadius(dT, rT), NT.setFlag(dT, xT.d.textPlane | xT.d.alwaysSelect, !0)
```

#### 2184. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18921-L18922` → after: `L19535-L19536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19535-L19536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19535-L19536) · [Before (L18921-L18922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18921-L18922)

```diff
-       rKx(xx, Ex, Hx) {
-         (0, rx.e)(Ex) && ax(xx, Ex, Hx)
+       QdT(TT, wT, NT) {
+         (0, yT.f)(wT) && uT(TT, wT, NT)
```

#### 2185. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18924` → after: `L19538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19538) · [Before (L18924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18924)

```diff
-       bHx(xx, Ex) {
+       MdT(TT, wT) {
```

#### 2186. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18933` → after: `L19547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19547) · [Before (L18933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18933)

```diff
-           if (0 !== (Kx.flags[Bx] & vx.e.mesh) && !(0, Zx.u)(xx)) {
+           if (0 !== (dT.flags[xT] & rT.f.mesh) && !(0, BT.p)(TT)) {
```

#### 2187. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18941` → after: `L19555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19555) · [Before (L18941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18941)

```diff
-   43127: (xx, Ex, Hx) => {
+   42887: (TT, wT, NT) => {
```

#### 2188. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18945-L18946` → after: `L19559-L19560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19559-L19560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19559-L19560) · [Before (L18945-L18946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18945-L18946)

```diff
-       h: () => Yx,
-       j: () => dx
+       e: () => RT,
+       h: () => AT
```

#### 2189. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18948-L18953` → after: `L19562-L19567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19562-L19567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19562-L19567) · [Before (L18948-L18953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18948-L18953)

```diff
-     var Kx = Hx(41574),
-       rx = Hx(41945),
-       vx = Hx(42883),
-       Bx = Hx(42773),
-       ox = Hx(42915),
-       fx = Hx(43130);
+     var dT = NT(41328),
+       yT = NT(41699),
+       rT = NT(42645),
+       xT = NT(42548),
+       YT = NT(42668),
+       GT = NT(42896);
```

#### 2190. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18955` → after: `L19569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19569) · [Before (L18955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18955)

```diff
-     var Tx = Hx(42866);
+     var VT = NT(42632);
```

#### 2191. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18958` → after: `L19572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19572) · [Before (L18958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18958)

```diff
-         super(xx, Ex, Hx), this.model = Kx, this.owned = rx, this.Ph = Bx, this.sideOrientation = void 0, this.kKx = {}, this._userInstancedBuffersStorage = void 0, this.SHx = !1, this.dHx = null, this.instances = [], this._thinInstanceDataStorage = {
+         super(TT, wT, NT), this.model = dT, this.owned = yT, this.Am = xT, this.sideOrientation = void 0, this.nyT = {}, this._userInstancedBuffersStorage = void 0, this.mdT = !1, this.WdT = null, this.instances = [], this._thinInstanceDataStorage = {
```

#### 2192. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18963` → after: `L19577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19577) · [Before (L18963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18963)

```diff
-         }, this.WKx = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.gHx = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometr … [truncated]
+         }, this.QyT = !1, this.forcedInstanceCount = 0, this.isUnIndexed = !1, this.hasVertexAlpha = !1, this.applyFog = !0, this.useVertexColors = !0, this.bdT = !1, this.receiveShadows = !1, this.skeleton = null, this.morphTargetManager = null, this.isBlocked = !1, this.geometr … [truncated]
```

#### 2193. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18967` → after: `L19581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19581) · [Before (L18967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18967)

```diff
-         ox.create(this.row, 0, vx.b.isVisible), Kx && ox.setBounds(this.row, Kx.boundsMin, Kx.boundsMax), this.materialIndices = new Array(Bx.length / 4).fill(0), this.sideOrientation = xx.r_().useRightHandedSystem ? 0 : 1, this.material = null
+         YT.create(this.row, 0, rT.d.isVisible), dT && YT.setBounds(this.row, dT.boundsMin, dT.boundsMax), this.materialIndices = new Array(xT.length / 4).fill(0), this.sideOrientation = TT.dTT().useRightHandedSystem ? 0 : 1, this.material = null
```

#### 2194. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18970` → after: `L19584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19584) · [Before (L18970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18970)

```diff
-         return this.meshFlag(vx.b.alwaysSelect)
+         return this.meshFlag(rT.d.alwaysSelect)
```

#### 2195. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18973` → after: `L19587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19587) · [Before (L18973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18973)

```diff
-         this.Op.model.meshes.setFlag(this.row, vx.b.alwaysSelect, xx)
+         this.Hh.model.meshes.setFlag(this.row, rT.d.alwaysSelect, TT)
```

#### 2196. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18976` → after: `L19590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19590) · [Before (L18976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18976)

```diff
-         return this.meshFlag(vx.b.isVisible)
+         return this.meshFlag(rT.d.isVisible)
```

#### 2197. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18979` → after: `L19593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19593) · [Before (L18979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18979)

```diff
-         this.Op.model.meshes.setFlag(this.row, vx.b.isVisible, xx)
+         this.Hh.model.meshes.setFlag(this.row, rT.d.isVisible, TT)
```

#### 2198. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18981` → after: `L19595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19595) · [Before (L18981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18981)

```diff
-       get GHx() {
+       get BdT() {
```

#### 2199. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18985` → after: `L19599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19599) · [Before (L18985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18985)

```diff
-         return this.Op.model.meshes.visibility[this.row]
+         return this.Hh.model.meshes.visibility[this.row]
```

#### 2200. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18988` → after: `L19602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19602) · [Before (L18988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18988)

```diff
-         for (const Ex of [this, ...this.instances]) this.Op.model.meshes.setVisibility(Ex.row, xx)
+         for (const wT of [this, ...this.instances]) this.Hh.model.meshes.setVisibility(wT.row, TT)
```

#### 2201. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18991` → after: `L19605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19605) · [Before (L18991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18991)

```diff
-         return this.Op.model.meshes.layer[this.row]
+         return this.Hh.model.meshes.layer[this.row]
```

#### 2202. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18994` → after: `L19608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19608) · [Before (L18994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18994)

```diff
-         for (const Ex of [this, ...this.instances]) this.Op.model.meshes.setLayer(Ex.row, xx)
+         for (const wT of [this, ...this.instances]) this.Hh.model.meshes.setLayer(wT.row, TT)
```

#### 2203. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L18997` → after: `L19611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19611) · [Before (L18997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L18997)

```diff
-         return this.meshFlag(vx.b.pickable)
+         return this.meshFlag(rT.d.pickable)
```

#### 2204. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19000` → after: `L19614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19614) · [Before (L19000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19000)

```diff
-         this.Op.model.meshes.setFlag(this.row, vx.b.pickable, xx)
+         this.Hh.model.meshes.setFlag(this.row, rT.d.pickable, TT)
```

#### 2205. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19007` → after: `L19621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19621) · [Before (L19007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19007)

```diff
-         const Ex = "MultiMaterial" === (null === xx || void 0 === xx ? void 0 : xx.getClassName()) ? xx.LKx : null,
+         const wT = "MultiMaterial" === (null === TT || void 0 === TT ? void 0 : TT.getClassName()) ? TT.IyT : null,
```

#### 2206. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19011` → after: `L19625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19625) · [Before (L19011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19011)

```diff
-             return null !== (Kx = rx && (0, Bx.S)(rx)) && void 0 !== Kx ? Kx : null
+             return null !== (dT = yT && (0, xT.M)(yT)) && void 0 !== dT ? dT : null
```

#### 2207. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19013-L19014` → after: `L19627-L19628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19627-L19628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19627-L19628) · [Before (L19013-L19014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19013-L19014)

```diff
-           Kx = new vx.f(this, this.model, this.Ph, Hx);
-         for (const rx of [this, ...this.instances]) this.Op.model.meshes.setParts(rx.row, Kx)
+           dT = new rT.g(this, this.model, this.Am, NT);
+         for (const yT of [this, ...this.instances]) this.Hh.model.meshes.setParts(yT.row, dT)
```

#### 2208. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19016` → after: `L19630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19630) · [Before (L19016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19016)

```diff
-       get zKx() {
+       get wrT() {
```

#### 2209. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19019` → after: `L19633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19633) · [Before (L19019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19019)

```diff
-       set zKx(xx) {
+       set wrT(TT) {
```

#### 2210. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19026` → after: `L19640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19640) · [Before (L19026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19026)

```diff
-         return (this.forcedInstanceCount || this.zKx) > 0
+         return (this.forcedInstanceCount || this.wrT) > 0
```

#### 2211. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19028` → after: `L19642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19642) · [Before (L19028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19028)

```diff
-       IHx() {}
+       edT() {}
```

#### 2212. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19030` → after: `L19644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19644) · [Before (L19030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19030)

```diff
-         return this.Op.r_().bS()
+         return this.Hh.dTT().bS()
```

#### 2213. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19033` → after: `L19647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19647) · [Before (L19033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19033)

```diff
-         return this.Op.model.meshes.parts[this.row]
+         return this.Hh.model.meshes.parts[this.row]
```

#### 2214. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19035` → after: `L19649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19649) · [Before (L19035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19035)

```diff
-       v_() {
+       yTT() {
```

#### 2215. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19040` → after: `L19654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19654) · [Before (L19040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19040)

```diff
-         } = null !== (xx = this.model) && void 0 !== xx ? xx : {
+         } = null !== (TT = this.model) && void 0 !== TT ? TT : {
```

#### 2216. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19049` → after: `L19663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19663) · [Before (L19049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19049)

```diff
-             fx = .5 * rx.l.Distance(xx, Ex);
+             GT = .5 * yT.m.Distance(TT, wT);
```

#### 2217. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19051` → after: `L19665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19665) · [Before (L19051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19051)

```diff
-             vx.mC(Number.MAX_VALUE), Bx.mC(-Number.MAX_VALUE);
+             rT.I3(Number.MAX_VALUE), xT.I3(-Number.MAX_VALUE);
```

#### 2218. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19056` → after: `L19670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19670) · [Before (L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19056)

```diff
-               rx.l.CheckExtends(rx.l.TransformCoordinatesFromFloatsToRef(ox, fx, cx, Hx, new rx.l), vx, Bx)
+               yT.m.CheckExtends(yT.m.TransformCoordinatesFromFloatsToRef(YT, GT, oT, NT, new yT.m), rT, xT)
```

#### 2219. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19058-L19059` → after: `L19672-L19673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19672-L19673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19672-L19673) · [Before (L19058-L19059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19058-L19059)

```diff
-             ox = rx.l.TransformCoordinates(Kx, Hx);
-             const Tx = rx.l.TransformNormalFromFloatsToRef(1, 1, 1, Hx, new rx.l);
+             YT = yT.m.TransformCoordinates(dT, NT);
+             const VT = yT.m.TransformNormalFromFloatsToRef(1, 1, 1, NT, new yT.m);
```

#### 2220. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19073` → after: `L19687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19687) · [Before (L19073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19073)

```diff
-             BKx: {
+             TyT: {
```

#### 2221. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19081` → after: `L19695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19695) · [Before (L19081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19081)

```diff
-         }(rx.l.FromArray(Ex), rx.l.FromArray(Hx), this.getWorldMatrix())
+         }(yT.m.FromArray(wT), yT.m.FromArray(NT), this.getWorldMatrix())
```

#### 2222. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19084` → after: `L19698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19698) · [Before (L19084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19084)

```diff
-         return this.v_().BKx.isInFrustum(xx)
+         return this.yTT().TyT.isInFrustum(TT)
```

#### 2223. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19088` → after: `L19702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19702) · [Before (L19088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19088)

```diff
-         return null !== (xx = null === (Ex = this.model) || void 0 === Ex ? void 0 : Ex.vertexCount) && void 0 !== xx ? xx : 0
+         return null !== (TT = null === (wT = this.model) || void 0 === wT ? void 0 : wT.vertexCount) && void 0 !== TT ? TT : 0
```

#### 2224. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19107` → after: `L19721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19721) · [Before (L19107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19107)

```diff
-         return Bx === ox.c && 0 === Kx && rx === 4 * vx && (Array.isArray(Hx) || Hx instanceof Float32Array) && Hx.length === this.model.vertexCount * vx ? Hx : (0, ox.g)(Ex, this.model.vertexCount)
+         return xT === YT.e && 0 === dT && yT === 4 * rT && (Array.isArray(NT) || NT instanceof Float32Array) && NT.length === this.model.vertexCount * rT ? NT : (0, YT.i)(wT, this.model.vertexCount)
```

#### 2225. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19116` → after: `L19730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19730) · [Before (L19116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19116)

```diff
-         }))) && void 0 !== xx ? xx : []
+         }))) && void 0 !== TT ? TT : []
```

#### 2226. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19118` → after: `L19732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19732) · [Before (L19118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19118)

```diff
-       gKx() {
+       jyT() {
```

#### 2227. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19120` → after: `L19734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19734) · [Before (L19120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19120)

```diff
-         return null !== (xx = null === (Ex = this.model) || void 0 === Ex ? void 0 : Ex.indexData) && void 0 !== xx ? xx : []
+         return null !== (TT = null === (wT = this.model) || void 0 === wT ? void 0 : wT.indexData) && void 0 !== TT ? TT : []
```

#### 2228. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19132` → after: `L19746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19746) · [Before (L19132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19132)

```diff
-           return null !== (Ex = this.getVerticesData(xx)) && void 0 !== Ex ? Ex : void 0
+           return null !== (wT = this.getVerticesData(TT)) && void 0 !== wT ? wT : void 0
```

#### 2229. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19138` → after: `L19752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19752) · [Before (L19138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19138)

```diff
-         return (0, fx.i)({
+         return (0, GT.f)({
```

#### 2230. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19141` → after: `L19755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19755) · [Before (L19141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19141)

```diff
-           indices: null !== (Ex = this.model.indexData) && void 0 !== Ex ? Ex : [],
+           indices: null !== (wT = this.model.indexData) && void 0 !== wT ? wT : [],
```

#### 2231. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19154` → after: `L19768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19768) · [Before (L19154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19154)

```diff
-         return this.position = rx.l.ZeroReadOnly, this.rotation = rx.l.ZeroReadOnly, this.mp = rx.l.OneReadOnly, xx && (this.rotationQuaternion = {
+         return this.position = yT.m.ZeroReadOnly, this.rotation = yT.m.ZeroReadOnly, this.Ih = yT.m.OneReadOnly, TT && (this.rotationQuaternion = {
```

#### 2232. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19163` → after: `L19777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19777) · [Before (L19163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19163)

```diff
-         Hx.set(Ex), (0, ox.s)(this.model, Hx)
+         NT.set(wT), (0, YT.w)(this.model, NT)
```

#### 2233. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19166` → after: `L19780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19780) · [Before (L19166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19166)

```diff
-         (0, ox.l)(xx), this.owned && (0, ox.r)(this.model), this.model = xx, this.owned = !0, Ex !== this.Ph && (this.Ph = Ex, this.materialIndices = new Array(Ex.length / 4).fill(0), this.partBoxes = null), this.Op.model.meshes.setBounds(this.row, xx.boundsMin, xx.boundsMax), th … [truncated]
+         (0, YT.k)(TT), this.owned && (0, YT.t)(this.model), this.model = TT, this.owned = !0, wT !== this.Am && (this.Am = wT, this.materialIndices = new Array(wT.length / 4).fill(0), this.partBoxes = null), this.Hh.model.meshes.setBounds(this.row, TT.boundsMin, TT.boundsMax), th … [truncated]
```

#### 2234. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19169` → after: `L19783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19783) · [Before (L19169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19169)

```diff
-         return new Zx(this, this.Op, xx, this.Op.r_().getUniqueId(), this.model, !1, this.Ph)
+         return new BT(this, this.Hh, TT, this.Hh.dTT().getUniqueId(), this.model, !1, this.Am)
```

#### 2235. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19172` → after: `L19786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19786) · [Before (L19172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19172)

```diff
-         const Ex = new px(this.Op, xx, this.Op.r_().getUniqueId(), this.model, !1, this.Ph);
+         const wT = new hT(this.Hh, TT, this.Hh.dTT().getUniqueId(), this.model, !1, this.Am);
```

#### 2236. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19174` → after: `L19788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19788) · [Before (L19174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19174)

```diff
-         return Px(Hx = this, Kx = Ex), Kx.parent = Hx.parent, Kx.JQ(Hx.isEnabled(!1)),
+         return WT(NT = this, dT = wT), dT.parent = NT.parent, dT.PU(NT.isEnabled(!1)),
```

#### 2237. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19184` → after: `L19798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19798) · [Before (L19184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19184)

```diff
-       mKx(xx, Ex) {
+       ZyT(TT, wT) {
```

#### 2238. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19190` → after: `L19804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19804) · [Before (L19190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19190)

```diff
-         for (const vx of [this, ...this.instances]) vx.kKx[xx] = null;
+         for (const rT of [this, ...this.instances]) rT.nyT[TT] = null;
```

#### 2239. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19213-L19214` → after: `L19827-L19828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19827-L19828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19827-L19828) · [Before (L19213-L19214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19213-L19214)

```diff
-         const Ex = null === (xx = this.dHx) || void 0 === xx ? void 0 : xx.instances;
-         null === Ex || void 0 === Ex || Ex.splice(Ex.indexOf(this), 1), this.owned && (0, ox.r)(this.model)
+         const wT = null === (TT = this.WdT) || void 0 === TT ? void 0 : TT.instances;
+         null === wT || void 0 === wT || wT.splice(wT.indexOf(this), 1), this.owned && (0, YT.t)(this.model)
```

#### 2240. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19230` → after: `L19844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19844) · [Before (L19230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19230)

```diff
-           const xx = null !== Ex && void 0 !== Ex ? Ex : hx.length / rx;
+           const TT = null !== wT && void 0 !== wT ? wT : mT.length / yT;
```

#### 2241. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19237` → after: `L19851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19851) · [Before (L19237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19237)

```diff
-             glType: ox.c,
+             glType: YT.e,
```

#### 2242. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19243-L19244` → after: `L19857-L19858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19857-L19858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19857-L19858) · [Before (L19243-L19244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19243-L19244)

```diff
-         } = xx, Tx = cx ? (0, ox.n)(rx, ((xx, Ex) => cx[3 * xx + Ex])) : [vx, Bx];
-         this.replaceModel(new ox.e(fx, Kx, rx, Tx[0], Tx[1]), this.Ph)
+         } = TT, VT = oT ? (0, YT.p)(yT, ((TT, wT) => oT[3 * TT + wT])) : [rT, xT];
+         this.replaceModel(new YT.h(GT, dT, yT, VT[0], VT[1]), this.Am)
```

#### 2243. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19251` → after: `L19865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19865) · [Before (L19251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19251)

```diff
-         return 0 !== (this.Op.model.meshes.flags[this.row] & xx)
+         return 0 !== (this.Hh.model.meshes.flags[this.row] & TT)
```

#### 2244. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19254` → after: `L19868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19868) · [Before (L19254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19254)

```diff
-     const hx = ["billboardMode", "infiniteDistance", "isVisible", "KJ", "PJ", "visibility", "renderingGroupId", "sideOrientation", "WKx", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "gHx", "metadata"];
+     const mT = ["billboardMode", "infiniteDistance", "isVisible", "WH", "RH", "visibility", "renderingGroupId", "sideOrientation", "QyT", "hasVertexAlpha", "applyFog", "useVertexColors", "layerMask", "isUnIndexed", "receiveShadows", "bdT", "metadata"];
```

#### 2245. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19257` → after: `L19871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19871) · [Before (L19257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19257)

```diff
-       Ex.position = xx.position, Ex.rotation = xx.rotation, xx.rotationQuaternion && (Ex.rotationQuaternion = xx.rotationQuaternion), Ex.mp = xx.mp
+       wT.position = TT.position, wT.rotation = TT.rotation, TT.rotationQuaternion && (wT.rotationQuaternion = TT.rotationQuaternion), wT.Ih = TT.Ih
```

#### 2246. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19262` → after: `L19876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19876) · [Before (L19262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19262)

```diff
-         super(...Hx), this.dHx = xx, this.SHx = !0, xx.instances.push(this);
+         super(...NT), this.WdT = TT, this.mdT = !0, TT.instances.push(this);
```

#### 2247. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19265-L19266` → after: `L19879-L19880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19879-L19880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19879-L19880) · [Before (L19265-L19266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19265-L19266)

```diff
-         } = this.Op.model;
-         rx.setParts(this.row, rx.parts[xx.row]), this.partBoxes = xx.partBoxes, rx.setVisibility(this.row, xx.visibility), rx.setLayer(this.row, xx.renderingGroupId), Px(xx, this), this.infiniteDistance = xx.infiniteDistance, Object.assign(this.kKx, xx.kKx), this.parent = xx.pare … [truncated]
+         } = this.Hh.model;
+         yT.setParts(this.row, yT.parts[TT.row]), this.partBoxes = TT.partBoxes, yT.setVisibility(this.row, TT.visibility), yT.setLayer(this.row, TT.renderingGroupId), WT(TT, this), this.infiniteDistance = TT.infiniteDistance, Object.assign(this.nyT, TT.nyT), this.parent = TT.pare … [truncated]
```

#### 2248. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19269` → after: `L19883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19883) · [Before (L19269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19269)

```diff
-         return this.dHx.visibility
+         return this.WdT.visibility
```

#### 2249. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19273` → after: `L19887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19887) · [Before (L19273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19273)

```diff
-         return this.dHx.renderingGroupId
+         return this.WdT.renderingGroupId
```

#### 2250. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19277` → after: `L19891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19891) · [Before (L19277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19277)

```diff
-         return this.dHx.material
+         return this.WdT.material
```

#### 2251. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19281` → after: `L19895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19895) · [Before (L19281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19281)

```diff
-     var jx = Hx(42952);
+     var FT = NT(42712);
```

#### 2252. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19284` → after: `L19898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19898) · [Before (L19284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19284)

```diff
-       return xx.oq ? tx(xx, Ex, Hx, px) : (0, jx.c)().meshFromArrays(Ex, Hx, xx.r_())
+       return TT.oq ? kT(TT, wT, NT, hT) : (0, FT.c)().meshFromArrays(wT, NT, TT.dTT())
```

#### 2253. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19288` → after: `L19902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19902) · [Before (L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19288)

```diff
-       return xx.oq ? new px(xx, Ex, xx.r_().getUniqueId(), null, !1, new Int32Array(0)) : new((0, jx.c)().Mesh)(Ex, xx.r_())
+       return TT.oq ? new hT(TT, wT, TT.dTT().getUniqueId(), null, !1, new Int32Array(0)) : new((0, FT.c)().Mesh)(wT, TT.dTT())
```

#### 2254. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19292` → after: `L19906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19906) · [Before (L19292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19292)

```diff
-       return xx.oq ? (0, Tx.i)(xx, Ex) : new((0, jx.c)().TransformNode)(Ex, xx.r_())
+       return TT.oq ? (0, VT.j)(TT, wT) : new((0, FT.c)().TransformNode)(wT, TT.dTT())
```

#### 2255. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19317` → after: `L19931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19931) · [Before (L19317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19317)

```diff
-         indices: null !== (Ex = xx.gKx()) && void 0 !== Ex ? Ex : [],
+         indices: null !== (wT = TT.jyT()) && void 0 !== wT ? wT : [],
```

#### 2256. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19328` → after: `L19942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19942) · [Before (L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19328)

```diff
-       if (!(0, Tx.e)(xx[0])) return (0, jx.c)().MirroredGeometry.mergeMeshes(xx, !0, Hx, null, !1, Ex);
+       if (!(0, VT.f)(TT[0])) return (0, FT.c)().MirroredGeometry.mergeMeshes(TT, !0, NT, null, !1, wT);
```

#### 2257. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19332` → after: `L19946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19946) · [Before (L19332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19332)

```diff
-         Bx = Kx.some((xx => xx.SHx || xx.sideOrientation !== rx.sideOrientation));
+         xT = dT.some((TT => TT.mdT || TT.sideOrientation !== yT.sideOrientation));
```

#### 2258. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19339` → after: `L19953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19953) · [Before (L19339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19339)

```diff
-           return (null !== (Hx = null === (Kx = xx.material) || void 0 === Kx ? void 0 : Kx.uniqueId) && void 0 !== Hx ? Hx : -1) - (null !== (rx = null === (vx = Ex.material) || void 0 === vx ? void 0 : vx.uniqueId) && void 0 !== rx ? rx : -1)
+           return (null !== (NT = null === (dT = TT.material) || void 0 === dT ? void 0 : dT.uniqueId) && void 0 !== NT ? NT : -1) - (null !== (yT = null === (rT = wT.material) || void 0 === rT ? void 0 : rT.uniqueId) && void 0 !== yT ? yT : -1)
```

#### 2259. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19350-L19352` → after: `L19964-L19966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19964-L19966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19964-L19966) · [Before (L19350-L19352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19350-L19352)

```diff
-           for (let Ex = 0; Ex < Hx.Ph.length; Ex += 4) {
-             const [vx, Bx] = [rx + Hx.Ph[Ex], Hx.Ph[Ex + 1]], ox = hx.length - 4;
-             ox >= 0 && hx[ox + 2] === Kx && hx[ox] + hx[ox + 1] === vx ? hx[ox + 1] += Bx : hx.push(vx, Bx, Kx, 0), xx = Math.max(xx, vx + Bx)
+           for (let wT = 0; wT < NT.Am.length; wT += 4) {
+             const [rT, xT] = [yT + NT.Am[wT], NT.Am[wT + 1]], YT = mT.length - 4;
+             YT >= 0 && mT[YT + 2] === dT && mT[YT] + mT[YT + 1] === rT ? mT[YT + 1] += xT : mT.push(rT, xT, dT, 0), TT = Math.max(TT, rT + xT)
```

#### 2260. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19356-L19357` → after: `L19970-L19971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19970-L19971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19970-L19971) · [Before (L19356-L19357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19356-L19357)

```diff
-       const Px = (0, fx.g)(Kx.map((xx => [ux(xx), xx.getWorldMatrix().m]))),
-         Zx = `${rx.name}_merged`,
+       const WT = (0, GT.e)(dT.map((TT => [MT(TT), TT.getWorldMatrix().m]))),
+         BT = `${yT.name}_merged`,
```

#### 2261. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19359-L19360` → after: `L19973-L19974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19973-L19974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19973-L19974) · [Before (L19359-L19360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19359-L19360)

```diff
-         Sx = Int32Array.from(hx, ((xx, Ex) => Ex % 4 === 2 ? 0 : Ex % 4 === 3 ? Yx : xx)),
-         dx = tx(rx.Op, Zx, Px, px, Ex ? Sx : void 0);
+         ST = Int32Array.from(mT, ((TT, wT) => wT % 4 === 2 ? 0 : wT % 4 === 3 ? RT : TT)),
+         AT = kT(yT.Hh, BT, WT, hT, wT ? ST : void 0);
```

#### 2262. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19366` → after: `L19980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19980) · [Before (L19366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19366)

```diff
-         const [xx, Ex] = (0, ox.n)(hx[fx + 1], ((xx, Ex) => Px.positions[3 * Px.indices[hx[fx] + xx] + Ex]));
+         const [TT, wT] = (0, YT.p)(mT[GT + 1], ((TT, wT) => WT.positions[3 * WT.indices[mT[GT] + TT] + wT]));
```

#### 2263. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19371-L19372` → after: `L19985-L19986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19985-L19986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19985-L19986) · [Before (L19371-L19372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19371-L19372)

```diff
-         uniqueId: rx.r_().getUniqueId(),
-         LKx: cx,
+         uniqueId: yT.dTT().getUniqueId(),
+         IyT: oT,
```

#### 2264. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19380-L19382` → after: `L19994-L19996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R19994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L19994-L19996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L19994-L19996) · [Before (L19380-L19382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19380-L19382)

```diff
-       const Bx = (0, ox.h)(Hx);
-       (0, ox.l)(Bx);
-       const fx = new rx(xx, Ex, xx.r_().getUniqueId(), Bx, !0, vx);
+       const xT = (0, YT.j)(NT);
+       (0, YT.k)(xT);
+       const GT = new yT(TT, wT, TT.dTT().getUniqueId(), xT, !0, rT);
```

#### 2265. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19386` → after: `L20000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20000) · [Before (L19386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19386)

```diff
-   42745: (xx, Ex, Hx) => {
+   42517: (TT, wT, NT) => {
```

#### 2266. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19388` → after: `L20002-L20003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20002-L20003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20002-L20003) · [Before (L19388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19388)

```diff
-       A: () => nx,
+       $: () => AT,
+       B: () => bT,
```

#### 2267. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19392-L19394` → after: `L20006-L20008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20006-L20008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20006-L20008) · [Before (L19392-L19394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19392-L19394)

```diff
-       F: () => Ax,
-       I: () => Qx,
-       M: () => qx,
+       G: () => XT,
+       J: () => lT,
+       N: () => iT,
```

#### 2268. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19396-L19404` → after: `L20010-L20016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20010-L20016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20010-L20016) · [Before (L19396-L19404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19396-L19404)

```diff
-       S: () => wx,
-       U: () => Vx,
-       Y: () => lx,
-       ab: () => Gx,
-       b: () => Kx,
-       c: () => jx,
-       eb: () => dx,
-       f: () => ax,
-       fb: () => Ix,
+       Q: () => gT,
+       T: () => KT,
+       X: () => PT,
+       Z: () => DT,
+       cb: () => jT,
+       db: () => qT,
+       e: () => dT,
```

#### 2269. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19406-L19407` → after: `L20018-L20021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20018-L20021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20018-L20021) · [Before (L19406-L19407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19406-L19407)

```diff
-       ib: () => yx,
-       kb: () => gx,
+       hb: () => cT,
+       i: () => uT,
+       j: () => GT,
+       jb: () => ST,
```

#### 2270. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19409` → after: `L20023-L20024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20023-L20024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20023-L20024) · [Before (L19409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19409)

```diff
-       m: () => Xx,
+       lb: () => oT,
+       nb: () => UT,
```

#### 2271. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19412-L19414` → after: `L20027-L20029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20027-L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20027-L20029) · [Before (L19412-L19414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19412-L19414)

```diff
-       r: () => Px,
-       sb: () => cx,
-       tb: () => bx,
+       rb: () => fT,
+       s: () => mT,
+       t: () => WT,
```

#### 2272. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19417-L19419` → after: `L20033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20033) · [Before (L19417-L19419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19417-L19419)

```diff
-       w: () => Tx,
-       y: () => ux,
-       zb: () => Rx
+       z: () => MT
```

#### 2273. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19431` → after: `L20045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20045) · [Before (L19431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19431)

```diff
-       return rx(xx) ? Hx : Ex
+       return yT(TT) ? NT : wT
```

#### 2274. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19447` → after: `L20061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20061) · [Before (L19447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19447)

```diff
-       if (!Hx) throw new Error(`No WGSL name for shader type "${Ex}"`);
+       if (!NT) throw new Error(`No WGSL name for shader type "${wT}"`);
```

#### 2275. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19453` → after: `L20067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20067) · [Before (L19453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19453)

```diff
-       return `${ox(xx,Ex)}(${Kx.join(", ")})`
+       return `${YT(TT,wT)}(${dT.join(", ")})`
```

#### 2276. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19461` → after: `L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20075) · [Before (L19461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19461)

```diff
-       return rx(xx) ? `var ${Hx}: ${ox(xx,Ex)} = ${Kx};` : `${Zx(xx,vx)}${Ex} ${Hx} = ${Kx};`
+       return yT(TT) ? `var ${NT}: ${YT(TT,wT)} = ${dT};` : `${BT(TT,rT)}${wT} ${NT} = ${dT};`
```

#### 2277. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19465` → after: `L20079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20079) · [Before (L19465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19465)

```diff
-       return rx(xx) ? `var ${Hx}: ${ox(xx,Ex)};` : `${Ex} ${Hx};`
+       return yT(TT) ? `var ${NT}: ${YT(TT,wT)};` : `${wT} ${NT};`
```

#### 2278. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19469` → after: `L20083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20083) · [Before (L19469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19469)

```diff
-       return rx(xx) ? `const ${Hx}: ${ox(xx,Ex)} = ${Kx};` : `const ${Ex} ${Hx} = ${Kx};`
+       return yT(TT) ? `const ${NT}: ${YT(TT,wT)} = ${dT};` : `const ${wT} ${NT} = ${dT};`
```

#### 2279. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19474` → after: `L20088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20088) · [Before (L19474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19474)

```diff
-         return `fn ${Hx}(${Kx.map((Ex=>`${Ex.name}: ${ox(xx,Ex.type)}`)).join(", ")}) -> ${ox(xx,Ex)} {${vx}}`
+         return `fn ${NT}(${dT.map((wT=>`${wT.name}: ${YT(TT,wT.type)}`)).join(", ")}) -> ${YT(TT,wT)} {${rT}}`
```

#### 2280. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19476` → after: `L20090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20090) · [Before (L19476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19476)

```diff
-       return `${Ex} ${Hx}(${Kx.map((xx=>`${xx.type} ${xx.name}`)).join(", ")}) {${vx}}`
+       return `${wT} ${NT}(${dT.map((TT=>`${TT.type} ${TT.name}`)).join(", ")}) {${rT}}`
```

#### 2281. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19480` → after: `L20094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20094) · [Before (L19480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19480)

```diff
-       return !Ex || rx(xx) ? "" : `${Ex} `
+       return !wT || yT(TT) ? "" : `${wT} `
```

#### 2282. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19484` → after: `L20098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20098) · [Before (L19484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19484)

```diff
-       return rx(xx) ? `attribute ${Ex}: ${ox(xx,Hx)};` : `attribute ${Zx(xx,Kx)}${Hx} ${Ex};`
+       return yT(TT) ? `attribute ${wT}: ${YT(TT,NT)};` : `attribute ${BT(TT,dT)}${NT} ${wT};`
```

#### 2283. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19488` → after: `L20102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20102) · [Before (L19488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19488)

```diff
-       return rx(xx) ? `varying ${Ex}: ${ox(xx,Hx)};` : `varying ${Zx(xx,Kx)}${Hx} ${Ex};`
+       return yT(TT) ? `varying ${wT}: ${YT(TT,NT)};` : `varying ${BT(TT,dT)}${NT} ${wT};`
```

#### 2284. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19493` → after: `L20107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20107) · [Before (L19493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19493)

```diff
-         return [`var ${Ex}Sampler: sampler;`, `var ${Ex}: ${"2dArray"===Hx?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+         return [`var ${wT}Sampler: sampler;`, `var ${wT}: ${"2dArray"===NT?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
```

#### 2285. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19495` → after: `L20109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20109) · [Before (L19495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19495)

```diff
-       return `uniform highp ${"2dArray"===Hx?"sampler2DArray":"sampler2D"} ${Ex};`
+       return `uniform highp ${"2dArray"===NT?"sampler2DArray":"sampler2D"} ${wT};`
```

#### 2286. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19499` → after: `L20113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20113) · [Before (L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19499)

```diff
-       return rx(xx) ? `textureSample(${Ex}, ${Ex}Sampler, ${Hx})` : `texture2D(${Ex}, ${Hx})`
+       return yT(TT) ? `textureSample(${wT}, ${wT}Sampler, ${NT})` : `texture2D(${wT}, ${NT})`
```

#### 2287. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19504` → after: `L20118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20118) · [Before (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19504)

```diff
-         return `${vx?"textureSampleLevel":"textureSample"}(${Ex}, ${Ex}Sampler, ${Hx}, ${cx(xx,`round(${Kx})`)}${vx?`, ${vx}`:""})`
+         return `${rT?"textureSampleLevel":"textureSample"}(${wT}, ${wT}Sampler, ${NT}, ${oT(TT,`round(${dT})`)}${rT?`, ${rT}`:""})`
```

#### 2288. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19507` → after: `L20121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20121) · [Before (L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19507)

```diff
-       return vx ? `textureLod(${Ex}, ${Bx}, ${vx})` : `texture(${Ex}, ${Bx})`
+       return rT ? `textureLod(${wT}, ${xT}, ${rT})` : `texture(${wT}, ${xT})`
```

#### 2289. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19523` → after: `L20137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20137) · [Before (L19523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19523)

```diff
-       return rx(xx) ? `vertexInputs.${Ex}` : Ex
+       return yT(TT) ? `vertexInputs.${wT}` : wT
```

#### 2290. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19527` → after: `L20141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20141) · [Before (L19527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19527)

```diff
-       return rx(xx) ? `vertexOutputs.${Ex}` : Ex
+       return yT(TT) ? `vertexOutputs.${wT}` : wT
```

#### 2291. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19531` → after: `L20145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20145) · [Before (L19531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19531)

```diff
-       return rx(xx) ? `fragmentInputs.${Ex}` : Ex
+       return yT(TT) ? `fragmentInputs.${wT}` : wT
```

#### 2292. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19535` → after: `L20149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20149) · [Before (L19535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19535)

```diff
-       return rx(xx) ? `uniforms.${Ex}` : Ex
+       return yT(TT) ? `uniforms.${wT}` : wT
```

#### 2293. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19539` → after: `L20153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20153) · [Before (L19539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19539)

```diff
-       return rx(xx) ? `frame.${Ex}` : Hx
+       return yT(TT) ? `frame.${wT}` : NT
```

#### 2294. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19555` → after: `L20169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20169) · [Before (L19555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19555)

```diff
-       return rx(xx) ? `dpdx(${Ex})` : `dFdx(${Ex})`
+       return yT(TT) ? `dpdx(${wT})` : `dFdx(${wT})`
```

#### 2295. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19559` → after: `L20173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20173) · [Before (L19559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19559)

```diff
-       return rx(xx) ? `dpdy(${Ex})` : `dFdy(${Ex})`
+       return yT(TT) ? `dpdy(${wT})` : `dFdy(${wT})`
```

#### 2296. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19563` → after: `L20177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20177) · [Before (L19563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19563)

```diff
-       return rx(xx) ? `inverseSqrt(${Ex})` : `inversesqrt(${Ex})`
+       return yT(TT) ? `inverseSqrt(${wT})` : `inversesqrt(${wT})`
```

#### 2297. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19567` → after: `L20181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20181) · [Before (L19567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19567)

```diff
-       return rx(xx) ? `select(${Kx}, ${Hx}, ${Ex})` : `((${Ex}) ? (${Hx}) : (${Kx}))`
+       return yT(TT) ? `select(${dT}, ${NT}, ${wT})` : `((${wT}) ? (${NT}) : (${dT}))`
```

#### 2298. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19571` → after: `L20185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20185) · [Before (L19571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19571)

```diff
-       return rx(xx) ? `((${Ex}) - (${Hx}) * floor((${Ex}) / (${Hx})))` : `mod(${Ex}, ${Hx})`
+       return yT(TT) ? `((${wT}) - (${NT}) * floor((${wT}) / (${NT})))` : `mod(${wT}, ${NT})`
```

#### 2299. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19575` → after: `L20189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20189) · [Before (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19575)

```diff
-       return rx(xx) ? `${Ex} = vec4f(${Hx}, ${Ex}.a);` : `${Ex}.rgb = ${Hx};`
+       return yT(TT) ? `${wT} = vec4f(${NT}, ${wT}.a);` : `${wT}.rgb = ${NT};`
```

#### 2300. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19579` → after: `L20193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20193) · [Before (L19579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19579)

```diff
-       return rx(xx) ? `${Ex} = vec4f(${Ex}.rgb * (${Hx}), ${Ex}.a);` : `${Ex}.rgb *= ${Hx};`
+       return yT(TT) ? `${wT} = vec4f(${wT}.rgb * (${NT}), ${wT}.a);` : `${wT}.rgb *= ${NT};`
```

#### 2301. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19583` → after: `L20197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20197) · [Before (L19583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19583)

```diff
-       return rx(xx) ? `${Ex} = vec4f(${Hx}, ${Ex}.w);` : `${Ex}.xyz = ${Hx};`
+       return yT(TT) ? `${wT} = vec4f(${NT}, ${wT}.w);` : `${wT}.xyz = ${NT};`
```

#### 2302. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19586` → after: `L20200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20200) · [Before (L19586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19586)

```diff
-   42954: (xx, Ex, Hx) => {
+   42720: (TT, wT, NT) => {
```

#### 2303. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19588-L19589` → after: `L20202-L20203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20202-L20203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20202-L20203) · [Before (L19588-L19589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19588-L19589)

```diff
-       b: () => ox,
-       e: () => Kx
+       d: () => YT,
+       h: () => dT
```

#### 2304. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19594` → after: `L20208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20208) · [Before (L19594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19594)

```diff
-       for (const rx of null !== (Ex = xx._drawWrappers) && void 0 !== Ex ? Ex : []) {
+       for (const yT of null !== (wT = TT._drawWrappers) && void 0 !== wT ? wT : []) {
```

#### 2305. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19601` → after: `L20215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20215) · [Before (L19601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19601)

```diff
-       for (const Hx of null !== (Ex = xx.lD) && void 0 !== Ex ? Ex : []) {
+       for (const NT of null !== (wT = TT.rK) && void 0 !== wT ? wT : []) {
```

#### 2306. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19603` → after: `L20217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20217) · [Before (L19603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19603)

```diff
-         const xx = Hx.VHx();
+         const TT = NT.gdT();
```

#### 2307. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19618` → after: `L20232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20232) · [Before (L19618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19618)

```diff
-           if (Ex.JC()) {
+           if (wT.K3()) {
```

#### 2308. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19633` → after: `L20247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20247) · [Before (L19633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19633)

```diff
-   42941: (xx, Ex, Hx) => {
+   42700: (TT, wT, NT) => {
```

#### 2309. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19635` → after: `L20249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20249) · [Before (L19635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19635)

```diff
-       d: () => Kx
+       e: () => dT
```

#### 2310. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19640` → after: `L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20254) · [Before (L19640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19640)

```diff
-   42866: (xx, Ex, Hx) => {
+   42632: (TT, wT, NT) => {
```

#### 2311. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19643-L19644` → after: `L20257-L20258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20257-L20258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20257-L20258) · [Before (L19643-L19644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19643-L19644)

```diff
-       e: () => cx,
-       i: () => hx
+       f: () => oT,
+       j: () => mT
```

#### 2312. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19646-L19648` → after: `L20260-L20262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20260-L20262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20260-L20262) · [Before (L19646-L19648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19646-L19648)

```diff
-     var Kx = Hx(41945),
-       rx = Hx(42872),
-       vx = Hx(42906);
+     var dT = NT(41699),
+       yT = NT(42634),
+       rT = NT(42660);
```

#### 2313. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19650` → after: `L20264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20264) · [Before (L19650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19650)

```diff
-       ox = new Kx.l;
+       YT = new dT.m;
```

#### 2314. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19677` → after: `L20291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20291) · [Before (L19677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19677)

```diff
-       yKx(xx, Ex, Hx) {
+       ayT(TT, wT, NT) {
```

#### 2315. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19680` → after: `L20294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20294) · [Before (L19680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19680)

```diff
-       THx() {
+       xdT() {
```

#### 2316. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19688` → after: `L20302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20302) · [Before (L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19688)

```diff
-         return new Kx.l(this.x, this.y, this.z)
+         return new dT.m(this.x, this.y, this.z)
```

#### 2317. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19691` → after: `L20305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20305) · [Before (L19691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19691)

```diff
-         return new Kx.l(this.x * xx, this.y * xx, this.z * xx)
+         return new dT.m(this.x * TT, this.y * TT, this.z * TT)
```

#### 2318. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19731` → after: `L20345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20345) · [Before (L19731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19731)

```diff
-         this.Op = xx, this.name = Ex, this.uniqueId = Hx, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.h_ = new Tx, this.onEffectiveEnabledStateChangedObservable = new Tx, this.JKx = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowRo … [truncated]
+         this.Hh = TT, this.name = wT, this.uniqueId = NT, this.row = void 0, this.metadata = null, this.scalingDeterminant = 1, this.hTT = new VT, this.onEffectiveEnabledStateChangedObservable = new VT, this.OyT = !1, this.rowPosition = void 0, this.rowScaling = void 0, this.rowR … [truncated]
```

#### 2319. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19739` → after: `L20353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20353) · [Before (L19739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19739)

```diff
-         })), this.rowScaling = new fx((() => rx.mp), 3 * vx, ((xx, Ex, Hx) => {
+         })), this.rowScaling = new GT((() => yT.Ih), 3 * rT, ((TT, wT, NT) => {
```

#### 2320. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19774` → after: `L20388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20388) · [Before (L19774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19774)

```diff
-         } = this.Op.model, Hx = this.row;
+         } = this.Hh.model, NT = this.row;
```

#### 2321. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19792` → after: `L20406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20406) · [Before (L19792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19792)

```diff
-         return 0 !== (this.Op.model.nodes.flags[this.row] & vx.e.infiniteDistance)
+         return 0 !== (this.Hh.model.nodes.flags[this.row] & rT.f.infiniteDistance)
```

#### 2322. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19795` → after: `L20409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20409) · [Before (L19795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19795)

```diff
-         this.Op.model.nodes.setInfiniteDistance(this.row, xx)
+         this.Hh.model.nodes.setInfiniteDistance(this.row, TT)
```

#### 2323. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19802` → after: `L20416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20416) · [Before (L19802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19802)

```diff
-         this.billboard = xx, this.Op.model.nodes.setBillboard(this.row, null !== (Ex = rx.e[xx]) && void 0 !== Ex ? Ex : vx.b.none)
+         this.billboard = TT, this.Hh.model.nodes.setBillboard(this.row, null !== (wT = yT.b[TT]) && void 0 !== wT ? wT : rT.b.none)
```

#### 2324. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19808` → after: `L20422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20422) · [Before (L19808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19808)

```diff
-         if (xx === this.parentNode || this.hP) return;
+         if (TT === this.parentNode || this.kW) return;
```

#### 2325. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19810` → after: `L20424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20424) · [Before (L19810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19810)

```diff
-         this.leaveParent(), this.parentNode = xx, xx && cx(xx) && xx.children.push(this), this.Op.model.nodes.setParent(this.row, -1), (0, rx.i)(this.Op, this, this.row), this.syncEnabled(Ex)
+         this.leaveParent(), this.parentNode = TT, TT && oT(TT) && TT.children.push(this), this.Hh.model.nodes.setParent(this.row, -1), (0, yT.i)(this.Hh, this, this.row), this.syncEnabled(wT)
```

#### 2326. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19818` → after: `L20432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20432) · [Before (L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19818)

```diff
-         return 0 !== (this.Op.model.nodes.flags[this.row] & vx.e.enabled) && (!xx || null === this.parentNode || this.parentNode.isEnabled())
+         return 0 !== (this.Hh.model.nodes.flags[this.row] & rT.f.enabled) && (!TT || null === this.parentNode || this.parentNode.isEnabled())
```

#### 2327. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19823` → after: `L20437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20437) · [Before (L19823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19823)

```diff
-           this.Op.model.nodes.JQ(this.row, xx), this.syncEnabled(Ex)
+           this.Hh.model.nodes.PU(this.row, TT), this.syncEnabled(wT)
```

#### 2328. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19827` → after: `L20441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20441) · [Before (L19827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19827)

```diff
-         return this.Op.model.nodes.worldNow(this.row, this.Op.model.view, Bx), Kx.d.FromArrayToRef(Bx, 0, this.xh)
+         return this.Hh.model.nodes.worldNow(this.row, this.Hh.model.view, xT), dT.e.FromArrayToRef(xT, 0, this.rm)
```

#### 2329. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19834-L19837` → after: `L20448-L20451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20448-L20451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20448-L20451) · [Before (L19834-L19837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19834-L19837)

```diff
-           rx = Hx ? new Kx.e(Hx.x, Hx.y, Hx.z, Hx.w) : Kx.e.RotationYawPitchRoll(this.euler[1], this.euler[0], this.euler[2]),
-           vx = Kx.d.Compose(this.rowScaling.clone(), rx, this.rowPosition.clone()),
-           Bx = Kx.l.TransformNormal(this.rowPosition.clone(), vx.clone().invert()).add(xx.scale(Ex));
-         return this.position = Kx.l.TransformNormal(Bx, vx), this
+           yT = NT ? new dT.h(NT.x, NT.y, NT.z, NT.w) : dT.h.RotationYawPitchRoll(this.euler[1], this.euler[0], this.euler[2]),
+           rT = dT.e.Compose(this.rowScaling.clone(), yT, this.rowPosition.clone()),
+           xT = dT.m.TransformNormal(this.rowPosition.clone(), rT.clone().invert()).add(TT.scale(wT));
+         return this.position = dT.m.TransformNormal(xT, rT), this
```

#### 2330. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19845-L19846` → after: `L20459-L20460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20459-L20460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20459-L20460) · [Before (L19845-L19846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19845-L19846)

```diff
-       wKx() {}
-       UKx() {}
+       gyT() {}
+       pyT() {}
```

#### 2331. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19848-L19849` → after: `L20462-L20463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20462-L20463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20462-L20463) · [Before (L19848-L19849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19848-L19849)

```diff
-         const Hx = hx(this.Op, xx);
-         return this.Op.model.nodes.setWorldSource(Hx.row, Ex), Hx
+         const NT = mT(this.Hh, TT);
+         return this.Hh.model.nodes.setWorldSource(NT.row, wT), NT
```

#### 2332. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19861` → after: `L20475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20475) · [Before (L19861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19861)

```diff
-         const xx = new Kx.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+         const TT = new dT.m(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
```

#### 2333. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19869-L19870` → after: `L20483-L20484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20483-L20484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20483-L20484) · [Before (L19869-L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19869-L19870)

```diff
-             } = rx.v_();
-             Kx.l.CheckExtends(Hx.minimumWorld, xx, Ex), Kx.l.CheckExtends(Hx.maximumWorld, xx, Ex)
+             } = yT.yTT();
+             dT.m.CheckExtends(NT.minimumWorld, TT, wT), dT.m.CheckExtends(NT.maximumWorld, TT, wT)
```

#### 2334. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19882-L19883` → after: `L20496-L20497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20496-L20497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20496-L20497) · [Before (L19882-L19883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19882-L19883)

```diff
-       r_() {
-         return this.Op.r_()
+       dTT() {
+         return this.Hh.dTT()
```

#### 2335. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19889` → after: `L20503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20503) · [Before (L19889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19889)

```diff
-         return this.hP
+         return this.kW
```

#### 2336. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19894` → after: `L20508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20508) · [Before (L19894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19894)

```diff
-         if (!this.hP) {
+         if (!this.kW) {
```

#### 2337. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19896` → after: `L20510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20510) · [Before (L19896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19896)

```diff
-           this.hP = !0, (0, rx.j)(this.Op, this), this.leaveParent(), this.release(), this.h_.notify(), this.h_.clear()
+           this.kW = !0, (0, yT.k)(this.Hh, this), this.leaveParent(), this.release(), this.hTT.notify(), this.hTT.clear()
```

#### 2338. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19916` → after: `L20530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20530) · [Before (L19916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19916)

```diff
-       return new px(xx, Ex, xx.r_().getUniqueId())
+       return new hT(TT, wT, TT.dTT().getUniqueId())
```

#### 2339. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19919` → after: `L20533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20533) · [Before (L19919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19919)

```diff
-   42924: (xx, Ex, Hx) => {
+   42673: (TT, wT, NT) => {
```

#### 2340. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19922-L19923` → after: `L20536-L20537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20536-L20537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20536-L20537) · [Before (L19922-L19923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19922-L19923)

```diff
-       e: () => cx,
-       h: () => fx
+       g: () => oT,
+       i: () => GT
```

#### 2341. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19964` → after: `L20578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20578) · [Before (L19964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19964)

```diff
-         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.QV = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
+         this.capacity = void 0, this.count = 0, this.enabled = 0, this.matrices = void 0, this.attributes = void 0, this.rowStride = void 0, this.kinds = void 0, this.xJ = void 0, this.stale = void 0, this.released = !1, this.matrixRow = new Float32Array(16), this.attributeRow =  … [truncated]
```

#### 2342. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19972` → after: `L20586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20586) · [Before (L19972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19972)

```diff
-         this.capacity = xx, this.kinds = Hx, this.rowStride = Bx, this.matrices = new Float32Array(16 * xx), this.attributes = Bx > 0 ? new Float32Array(xx * Bx) : null, this.attributeRow = new Float32Array(Bx), this.QV = new Kx(xx), this.stale = new rx(xx), vx++
+         this.capacity = TT, this.kinds = NT, this.rowStride = xT, this.matrices = new Float32Array(16 * TT), this.attributes = xT > 0 ? new Float32Array(TT * xT) : null, this.attributeRow = new Float32Array(xT), this.xJ = new dT(TT), this.stale = new yT(TT), rT++
```

#### 2343. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L19975` → after: `L20589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20589) · [Before (L19975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L19975)

```diff
-         this.QV.grow(this.capacity, xx), this.stale.grow(xx);
+         this.xJ.grow(this.capacity, TT), this.stale.grow(TT);
```

#### 2344. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20008` → after: `L20622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20622) · [Before (L20008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20008)

```diff
-   43210: (xx, Ex, Hx) => {
+   42972: (TT, wT, NT) => {
```

#### 2345. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20010-L20011` → after: `L20624-L20625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20624-L20625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20624-L20625) · [Before (L20010-L20011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20010-L20011)

```diff
-       b: () => hx,
-       e: () => Tx
+       d: () => mT,
+       f: () => VT
```

#### 2346. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20013-L20017` → after: `L20627-L20631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20627-L20631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20627-L20631) · [Before (L20013-L20017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20013-L20017)

```diff
-     var Kx = Hx(42816),
-       rx = Hx(42739),
-       vx = Hx(42824),
-       Bx = Hx(42745),
-       ox = Hx(42753);
+     var dT = NT(42591),
+       yT = NT(42512),
+       rT = NT(42594),
+       xT = NT(42517),
+       YT = NT(42530);
```

#### 2347. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20033` → after: `L20647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20647) · [Before (L20033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20033)

```diff
-         ticksPerAnimState: Math.max(1, Ex / Kx.d)
+         ticksPerAnimState: Math.max(1, wT / dT.b)
```

#### 2348. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20038` → after: `L20652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20652) · [Before (L20038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20038)

```diff
-       return `floor(${(0,Bx.I)(xx,"animTick","uAnimTick")} / ${(0,Bx.tb)(xx,"uTicksPerAnimState")})`
+       return `floor(${(0,xT.J)(TT,"animTick","uAnimTick")} / ${(0,xT.nb)(TT,"uTicksPerAnimState")})`
```

#### 2349. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20044-L20045` → after: `L20658-L20659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20658-L20659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20658-L20659) · [Before (L20044-L20045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20044-L20045)

```diff
-       defines: () => (0, rx.e)("ANIMATED"),
-       getUniforms: xx => (0, vx.c)((0, Bx.P)(xx) ? cx : fx, "vertex", xx),
+       defines: () => (0, yT.c)("ANIMATED"),
+       getUniforms: TT => (0, rT.c)((0, xT.P)(TT) ? oT : GT, "vertex", TT),
```

#### 2350. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20047` → after: `L20661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20661) · [Before (L20047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20047)

```diff
-         xx.updateFloat("uAnimTick", (0, Kx.g)(Ex)), xx.updateFloat("uAnimStatesNum", this.numAnimStates), xx.updateFloat("uTicksPerAnimState", this.ticksPerAnimState)
+         TT.updateFloat("uAnimTick", (0, dT.c)(wT)), TT.updateFloat("uAnimStatesNum", this.numAnimStates), TT.updateFloat("uTicksPerAnimState", this.ticksPerAnimState)
```

#### 2351. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20051-L20052` → after: `L20665-L20666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20665-L20666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20665-L20666) · [Before (L20051-L20052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20051-L20052)

```diff
-         const Hx = (0, Bx.tb)(Ex, "uAnimStatesNum"),
-           Kx = (0, Bx.Cb)(Ex, "vMainUV1");
+         const NT = (0, xT.nb)(wT, "uAnimStatesNum"),
+           dT = (0, xT.vb)(wT, "vMainUV1");
```

#### 2352. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20054` → after: `L20668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20668) · [Before (L20054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20054)

```diff
-           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,Bx.w)(Ex,"float","frameTick",px(Ex))}\n                ${(0,Bx.w)(Ex,"float","animTexIndex",(0,Bx.U)(Ex,"frameTick",Hx))}\n                ${Kx}.y = (${Kx}.y + animTexIndex) / ${Hx};\n            `
+           CUSTOM_VERTEX_MAIN_END: `\n                ${(0,xT.v)(wT,"float","frameTick",hT(wT))}\n                ${(0,xT.v)(wT,"float","animTexIndex",(0,xT.T)(wT,"frameTick",NT))}\n                ${dT}.y = (${dT}.y + animTexIndex) / ${NT};\n            `
```

#### 2353. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20056` → after: `L20670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20670) · [Before (L20056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20056)

```diff
-           [(0, Bx.y)(Ex)]: `baseColor = ${(0,Bx.eb)(Ex,"diffuseSampler",(0,Bx.F)(Ex,"vMainUV1"))};`
+           [(0, xT.z)(wT)]: `baseColor = ${(0,xT.$)(wT,"diffuseSampler",(0,xT.G)(wT,"vMainUV1"))};`
```

#### 2354. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20060` → after: `L20674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20674) · [Before (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20060)

```diff
-     (0, ox.m)(hx)
+     (0, YT.k)(mT)
```

#### 2355. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20062` → after: `L20676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20676) · [Before (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20062)

```diff
-   43250: (xx, Ex, Hx) => {
+   43012: (TT, wT, NT) => {
```

#### 2356. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20064` → after: `L20678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20678) · [Before (L20064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20064)

```diff
-       d: () => cx
+       e: () => oT
```

#### 2357. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20066-L20070` → after: `L20680-L20684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20680-L20684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20680-L20684) · [Before (L20066-L20070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20066-L20070)

```diff
-     var Kx = Hx(42843),
-       rx = Hx(42739),
-       vx = Hx(42824),
-       Bx = Hx(42745),
-       ox = Hx(42753);
+     var dT = NT(42607),
+       yT = NT(42512),
+       rT = NT(42594),
+       xT = NT(42517),
+       YT = NT(42530);
```

#### 2358. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20079` → after: `L20693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20693) · [Before (L20079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20079)

```diff
-         defines: () => (0, rx.e)("ARMOUR"),
+         defines: () => (0, yT.c)("ARMOUR"),
```

#### 2359. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20090` → after: `L20704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20704) · [Before (L20090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20090)

```diff
-             const xx = (0, Bx.Cb)(Ex, "vMainUV1");
+             const TT = (0, xT.vb)(wT, "vMainUV1");
```

#### 2360. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20092-L20093` → after: `L20706-L20707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20706-L20707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20706-L20707) · [Before (L20092-L20093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20092-L20093)

```diff
-               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Bx.c)(Ex,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,Bx.c)(Ex,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,Kx.fb)(Ex)}\n\t\t\t\t`,
-               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${xx}.x = (${xx}.x + ${(0,Bx.zb)(Ex,"aAtlasIdx1")}) / ${(0,Bx.tb)(Ex,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,Bx.ib)(Ex,(0,Bx.Cb)(Ex,"vTintAndOpacity"),`${(0,Bx.zb)(Ex,"aArmourTint")}.xyz`)}\n\t\t\t\t`
+               CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,xT.h)(wT,"aAtlasIdx1","float","highp")}\n\t\t\t\t\t${(0,xT.h)(wT,"aArmourTint","vec4","lowp")}\n\n\t\t\t\t\t${(0,dT.U)(wT)}\n\t\t\t\t`,
+               CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t${TT}.x = (${TT}.x + ${(0,xT.rb)(wT,"aAtlasIdx1")}) / ${(0,xT.nb)(wT,"uArmourAtlasTexNum")};\n\t\t\t\t\t${(0,xT.db)(wT,(0,xT.vb)(wT,"vTintAndOpacity"),`${(0,xT.rb)(wT,"aArmourTint")}.xyz`)}\n\t\t\t\t`
```

#### 2361. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20097-L20098` → after: `L20711-L20712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20711-L20712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20711-L20712) · [Before (L20097-L20098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20097-L20098)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Kx.fb)(Ex)}\n\t\t\t\t`,
-             [(0, Bx.y)(Ex)]: `\n\t\t\t\t\t${(0,Bx.w)(Ex,"vec4","col1",(0,Bx.eb)(Ex,"diffuseSampler",(0,Bx.F)(Ex,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,Bx.h)(Ex,"vec4",`col1.rgb * ${(0,Bx.F)(Ex,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,dT.U)(wT)}\n\t\t\t\t`,
+             [(0, xT.z)(wT)]: `\n\t\t\t\t\t${(0,xT.v)(wT,"vec4","col1",(0,xT.$)(wT,"diffuseSampler",(0,xT.G)(wT,"vMainUV1")))}\n\t\t\t\t\tbaseColor = ${(0,xT.j)(wT,"vec4",`col1.rgb * ${(0,xT.G)(wT,"vTintAndOpacity")}.xyz`,"col1.a")};\n\t\t\t\t`
```

#### 2362. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20101-L20105` → after: `L20715-L20719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20715-L20719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20715-L20719) · [Before (L20101-L20105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20101-L20105)

```diff
-         qh() {
-           const xx = Bx.b.WGSL,
-             Ex = (0, Bx.tb)(xx, "uArmourAtlasTexNum"),
-             Hx = (0, Bx.F)(xx, "vMainUV1"),
-             Kx = `${Hx}.x * ${Ex}`;
+         zm() {
+           const TT = xT.e.WGSL,
+             wT = (0, xT.nb)(TT, "uArmourAtlasTexNum"),
+             NT = (0, xT.G)(TT, "vMainUV1"),
+             dT = `${NT}.x * ${wT}`;
```

#### 2363. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20108-L20110` → after: `L20722-L20724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20722-L20724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20722-L20724) · [Before (L20108-L20110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20108-L20110)

```diff
-               cells: `vec2f(${Ex}, 1.0)`,
-               layers: [`floor(${Kx})`],
-               uv: `vec2f(fract(${Kx}), ${Hx}.y)`,
+               cells: `vec2f(${wT}, 1.0)`,
+               layers: [`floor(${dT})`],
+               uv: `vec2f(fract(${dT}), ${NT}.y)`,
```

#### 2364. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20113` → after: `L20727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20727) · [Before (L20113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20113)

```diff
-             enchantTier: `${(0,Bx.zb)(xx,"aArmourTint")}.w`
+             enchantTier: `${(0,xT.rb)(TT,"aArmourTint")}.w`
```

#### 2365. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20117` → after: `L20731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20731) · [Before (L20117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20117)

```diff
-     (0, ox.m)(cx)
+     (0, YT.k)(oT)
```

#### 2366. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20119` → after: `L20733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20733) · [Before (L20119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20119)

```diff
-   43164: (xx, Ex, Hx) => {
+   42932: (TT, wT, NT) => {
```

#### 2367. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20121-L20122` → after: `L20735-L20736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20735-L20736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20735-L20736) · [Before (L20121-L20122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20121-L20122)

```diff
-       d: () => hx,
-       h: () => Gx
+       b: () => mT,
+       c: () => DT
```

#### 2368. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20124-L20129` → after: `L20738-L20743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20738-L20743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20738-L20743) · [Before (L20124-L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20124-L20129)

```diff
-     var Kx = Hx(42843),
-       rx = Hx(42739),
-       vx = Hx(42824),
-       Bx = Hx(42745),
-       ox = Hx(42816),
-       fx = Hx(42753);
+     var dT = NT(42607),
+       yT = NT(42512),
+       rT = NT(42594),
+       xT = NT(42517),
+       YT = NT(42591),
+       GT = NT(42530);
```

#### 2369. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20134` → after: `L20748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20748) · [Before (L20134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20134)

```diff
-       const Ex = (0, Bx.h)(xx, "vec3", (0, Bx.zb)(xx, "texAtlasIndices")),
+       const wT = (0, xT.j)(TT, "vec3", (0, xT.rb)(TT, "texAtlasIndices")),
```

#### 2370. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20137-L20138` → after: `L20751-L20752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20751-L20752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20751-L20752) · [Before (L20137-L20138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20137-L20138)

```diff
-           const vx = (0, Bx.h)(xx, "vec3", ...Kx);
-           return (0, Bx.h)(xx, "vec3", (0, Bx.C)(xx, `equal(${Ex}, ${vx})`, `${Ex} == ${vx}`))
+           const rT = (0, xT.j)(TT, "vec3", ...dT);
+           return (0, xT.j)(TT, "vec3", (0, xT.C)(TT, `equal(${wT}, ${rT})`, `${wT} == ${rT}`))
```

#### 2371. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20140-L20141` → after: `L20754-L20755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20754-L20755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20754-L20755) · [Before (L20140-L20141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20140-L20141)

```diff
-         Kx = [`dot(${(0,Bx.zb)(xx,"aAtlasIdxFaces012")}, ${Hx("0.0","1.0","2.0")})`, `dot(${(0,Bx.zb)(xx,"aAtlasIdxFaces345")}, ${Hx("3.0","4.0","5.0")})`].join(" + ");
-       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,Bx.w)(xx,"float","atlasIdxIn",Kx,"highp")}\n                    #else\n                        ${(0,Bx.w)(xx,"float","atlasIdxIn",(0,Bx.zb)(xx,"texAtlasIndices"),"highp")}\n          … [truncated]
+         dT = [`dot(${(0,xT.rb)(TT,"aAtlasIdxFaces012")}, ${NT("0.0","1.0","2.0")})`, `dot(${(0,xT.rb)(TT,"aAtlasIdxFaces345")}, ${NT("3.0","4.0","5.0")})`].join(" + ");
+       return `\n                    #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                        ${(0,xT.v)(TT,"float","atlasIdxIn",dT,"highp")}\n                    #else\n                        ${(0,xT.v)(TT,"float","atlasIdxIn",(0,xT.rb)(TT,"texAtlasIndices"),"highp")}\n          … [truncated]
```

#### 2372. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20147-L20148` → after: `L20761-L20762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20761-L20762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20761-L20762) · [Before (L20147-L20148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20147-L20148)

```diff
-         layers: null !== (Ex = xx.imagesPerAtlas[0]) && void 0 !== Ex ? Ex : Tx,
-         width: null !== (Hx = xx.atlasTexelWidth) && void 0 !== Hx ? Hx : cx
+         layers: null !== (wT = TT.imagesPerAtlas[0]) && void 0 !== wT ? wT : VT,
+         width: null !== (NT = TT.atlasTexelWidth) && void 0 !== NT ? NT : oT
```

#### 2373. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20163-L20165` → after: `L20777-L20779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20777-L20779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20777-L20779) · [Before (L20163-L20165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20163-L20165)

```diff
-       const rx = (0, Kx.hb)(null !== (Hx = xx.atlasTexelWidth) && void 0 !== Hx ? Hx : cx),
-         vx = (0, Bx.F)(Ex, "vDiffuseUV");
-       return `\n                        ${(0,Bx.w)(Ex,"vec2","atlasTexelUV",`${vx} * ${rx}`)}\n                        ${(0,Bx.w)(Ex,"vec2","atlasDdx",(0,Bx.l)(Ex,"atlasTexelUV"))}\n                        ${(0,Bx.w)(Ex,"vec2","atlasDdy",(0,Bx.m)(Ex,"atlasTexelUV"))}\n            … [truncated]
+       const yT = (0, dT.V)(null !== (NT = TT.atlasTexelWidth) && void 0 !== NT ? NT : oT),
+         rT = (0, xT.G)(wT, "vDiffuseUV");
+       return `\n                        ${(0,xT.v)(wT,"vec2","atlasTexelUV",`${rT} * ${yT}`)}\n                        ${(0,xT.v)(wT,"vec2","atlasDdx",(0,xT.l)(wT,"atlasTexelUV"))}\n                        ${(0,xT.v)(wT,"vec2","atlasDdy",(0,xT.o)(wT,"atlasTexelUV"))}\n            … [truncated]
```

#### 2374. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20169-L20170` → after: `L20783-L20784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20783-L20784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20783-L20784) · [Before (L20169-L20170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20169-L20170)

```diff
-       const ox = `textureAtlas${Hx}`,
-         fx = (0, Bx.F)(Ex, "vDiffuseUV"),
+       const YT = `textureAtlas${NT}`,
+         GT = (0, xT.G)(wT, "vDiffuseUV"),
```

#### 2375. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20172-L20175` → after: `L20786-L20789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20786-L20789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20786-L20789) · [Before (L20172-L20175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20172-L20175)

```diff
-         Tx = Hx > 0 ? `${vx} - ${Kx[0].toFixed(1)} * ${Hx.toFixed(1)}` : vx;
-       if (xx.useWebGL2) return (0, Bx.ab)(Ex, ox, fx, Tx, cx);
-       const px = xx.greedyMeshed ? `vec2(${fx}.x, (fract(${fx}.y) + floor(${Tx} + 0.5)) / ${Kx[Hx].toFixed(1)})` : rx > 1 ? `${fx} - vec2(0.0, ${Hx.toFixed(1)})` : fx;
-       return (0, Bx.eb)(Ex, ox, px)
+         VT = NT > 0 ? `${rT} - ${dT[0].toFixed(1)} * ${NT.toFixed(1)}` : rT;
+       if (TT.useWebGL2) return (0, xT.Z)(wT, YT, GT, VT, oT);
+       const hT = TT.greedyMeshed ? `vec2(${GT}.x, (fract(${GT}.y) + floor(${VT} + 0.5)) / ${dT[NT].toFixed(1)})` : yT > 1 ? `${GT} - vec2(0.0, ${NT.toFixed(1)})` : GT;
+       return (0, xT.$)(wT, YT, hT)
```

#### 2376. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20180` → after: `L20794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20794) · [Before (L20180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20180)

```diff
-       return 1 === rx ? `baseColor = ${Yx(xx,Ex,0,Kx,1,Hx)};` : Kx.map(((vx, Bx) => `\n                        if (${Hx} < ${Kx[0]*(Bx+1)-.5}) {\n                            baseColor = ${Yx(xx,Ex,Bx,Kx,rx,Hx)};\n                        }${Bx+1<rx?" else ":""}`)).join("")
+       return 1 === yT ? `baseColor = ${RT(TT,wT,0,dT,1,NT)};` : dT.map(((rT, xT) => `\n                        if (${NT} < ${dT[0]*(xT+1)-.5}) {\n                            baseColor = ${RT(TT,wT,xT,dT,yT,NT)};\n                        }${xT+1<yT?" else ":""}`)).join("")
```

#### 2377. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20184` → after: `L20798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20798) · [Before (L20184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20184)

```diff
-       return `\n                    ${(0,Bx.w)(xx,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,Bx.w)(xx,"float","animStateMask",Ex((0,Bx.sb)(xx,"animParamIndex")))}\n                    ${(0,Bx.w)(xx,"float","animTexIndexSta … [truncated]
+       return `\n                    ${(0,xT.v)(TT,"float","animParamIndex","3.0 * min(numAnimTextures, floor(atlasIdxIn))")}\n                    ${(0,xT.v)(TT,"float","animStateMask",wT((0,xT.lb)(TT,"animParamIndex")))}\n                    ${(0,xT.v)(TT,"float","animTexIndexSta … [truncated]
```

#### 2378. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20191` → after: `L20805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20805) · [Before (L20191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20191)

```diff
-         ...(0, rx.e)("ATLAS_TEXTURE"),
+         ...(0, yT.c)("ATLAS_TEXTURE"),
```

#### 2379. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20199` → after: `L20813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20813) · [Before (L20199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20199)

```diff
-         for (let Ex = 0; Ex < this.textureAtlases.length; Ex++) xx.push(`textureAtlas${Ex}`)
+         for (let wT = 0; wT < this.textureAtlases.length; wT++) TT.push(`textureAtlas${wT}`)
```

#### 2380. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20221-L20222` → after: `L20835-L20836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20835-L20836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20835-L20836) · [Before (L20221-L20222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20221-L20222)

```diff
-           if (this.textureAtlases[Kx]) xx.setTexture(`textureAtlas${Kx}`, this.textureAtlases[Kx]);
-           else null === (Hx = xx.expectTexture) || void 0 === Hx || Hx.call(xx, `textureAtlas${Kx}`)
+           if (this.textureAtlases[dT]) TT.setTexture(`textureAtlas${dT}`, this.textureAtlases[dT]);
+           else null === (NT = TT.expectTexture) || void 0 === NT || NT.call(TT, `textureAtlas${dT}`)
```

#### 2381. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20224` → after: `L20838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20838) · [Before (L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20224)

```diff
-         this.animDataPerTex && (this.animData.x = (0, ox.g)(Ex), xx.updateVector3("uAnimData", this.animData))
+         this.animDataPerTex && (this.animData.x = (0, YT.c)(wT), TT.updateVector3("uAnimData", this.animData))
```

#### 2382. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20233` → after: `L20847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20847) · [Before (L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20233)

```diff
-             return null !== (Hx = this.imagesPerAtlas[Ex]) && void 0 !== Hx ? Hx : Tx
+             return null !== (NT = this.imagesPerAtlas[wT]) && void 0 !== NT ? NT : VT
```

#### 2383. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20235-L20238` → after: `L20849-L20852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20849-L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20849-L20852) · [Before (L20235-L20238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20235-L20238)

```diff
-           rx = Hx.map(((xx, Hx) => (0, Bx.ob)(Ex, `textureAtlas${Hx}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
-           vx = (0, Bx.tb)(Ex, "uAnimData"),
-           ox = (0, Bx.tb)(Ex, "uAnimDataPerTex"),
-           fx = (0, Bx.f)(Ex),
+           yT = NT.map(((TT, NT) => (0, xT.jb)(wT, `textureAtlas${NT}`, this.useWebGL2 ? "2dArray" : "2d"))).join("\n"),
+           rT = (0, xT.nb)(wT, "uAnimData"),
+           YT = (0, xT.nb)(wT, "uAnimDataPerTex"),
+           GT = (0, xT.i)(wT),
```

#### 2384. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20240-L20241` → after: `L20854-L20855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20854-L20855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20854-L20855) · [Before (L20240-L20241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20240-L20241)

```diff
-             const Ex = (0, Bx.vb)(xx, "texAtlasIndex", "float", "mediump");
-             return (0, Bx.P)(xx) ? Ex : `#ifdef WEBGL2\nflat ${(0,Bx.vb)(xx,"texAtlasIndex","float","highp")}\n#else\n${Ex}\n#endif`
+             const wT = (0, xT.ob)(TT, "texAtlasIndex", "float", "mediump");
+             return (0, xT.P)(TT) ? wT : `#ifdef WEBGL2\nflat ${(0,xT.ob)(TT,"texAtlasIndex","float","highp")}\n#else\n${wT}\n#endif`
```

#### 2385. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20243` → after: `L20857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20857) · [Before (L20243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20243)

```diff
-           hx = (0, Bx.F)(Ex, "texAtlasIndex");
+           mT = (0, xT.G)(wT, "texAtlasIndex");
```

#### 2386. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20246-L20247` → after: `L20860-L20861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20860-L20861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20860-L20861) · [Before (L20246-L20247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20246-L20247)

```diff
-           CUSTOM_VERTEX_MAIN_BEGIN: px(Ex) + (this.animDataPerTex ? `\n                    ${(0,Bx.w)(Ex,"float","animTick",(0,Bx.I)(Ex,"animTick",`${vx}.x`))}\n                    ${(0,Bx.w)(Ex,"float","animTickStride",`${vx}.y`)}\n                    ${(0,Bx.w)(Ex,"float","numA … [truncated]
-           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,Bx.P)(Ex)?"":rx}\n                ${(0,Bx.c)(Ex,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,Bx.c)(Ex,"aAtlasIdxFaces012","vec3","highp")}\n            … [truncated]
+           CUSTOM_VERTEX_MAIN_BEGIN: hT(wT) + (this.animDataPerTex ? `\n                    ${(0,xT.v)(wT,"float","animTick",(0,xT.J)(wT,"animTick",`${rT}.x`))}\n                    ${(0,xT.v)(wT,"float","animTickStride",`${rT}.y`)}\n                    ${(0,xT.v)(wT,"float","numA … [truncated]
+           CUSTOM_VERTEX_DEFINITIONS: `\n                ${(0,xT.P)(wT)?"":yT}\n                ${(0,xT.h)(wT,"texAtlasIndices","float","mediump")}\n                #ifdef BLOXD_PER_FACE_ATLAS_IDX\n                    ${(0,xT.h)(wT,"aAtlasIdxFaces012","vec3","highp")}\n            … [truncated]
```

#### 2387. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20250-L20251` → after: `L20864-L20865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20864-L20865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20864-L20865) · [Before (L20250-L20251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20250-L20251)

```diff
-           [(0, Bx.y)(Ex)]: `${jx(this,Ex)}${Sx(this,Ex,hx,Kx)}`,
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${rx}\n                ${cx}\n            `
+           [(0, xT.z)(wT)]: `${FT(this,wT)}${ST(this,wT,mT,dT)}`,
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n                ${yT}\n                ${oT}\n            `
```

#### 2388. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20255` → after: `L20869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20869) · [Before (L20255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20255)

```diff
-     (0, fx.m)(Gx)
+     (0, GT.k)(DT)
```

#### 2389. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20257` → after: `L20871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20871) · [Before (L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20257)

```diff
-   43182: (xx, Ex, Hx) => {
+   42939: (TT, wT, NT) => {
```

#### 2390. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20259-L20260` → after: `L20873-L20874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20873-L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20873-L20874) · [Before (L20259-L20260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20259-L20260)

```diff
-       e: () => Yx,
-       h: () => px
+       d: () => RT,
+       f: () => hT
```

#### 2391. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20262-L20267` → after: `L20876-L20881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20876-L20881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20876-L20881) · [Before (L20262-L20267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20262-L20267)

```diff
-     var Kx = Hx(42843),
-       rx = Hx(42739),
-       vx = Hx(42824),
-       Bx = Hx(42745),
-       ox = Hx(42753),
-       fx = Hx(42749);
+     var dT = NT(42607),
+       yT = NT(42512),
+       rT = NT(42594),
+       xT = NT(42517),
+       YT = NT(42530),
+       GT = NT(42526);
```

#### 2392. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20283` → after: `L20897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20897) · [Before (L20283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20283)

```diff
-       return `${xx}.r > 0.0 || ${xx}.g > 0.0 || ${xx}.b > 0.0`
+       return `${TT}.r > 0.0 || ${TT}.g > 0.0 || ${TT}.b > 0.0`
```

#### 2393. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20287-L20289` → after: `L20901-L20903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20901-L20903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20901-L20903) · [Before (L20287-L20289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20287-L20289)

```diff
-       const rx = (Ex, Hx) => (0, Bx.w)(xx, "float", Ex, Hx),
-         vx = (Ex, Hx) => (0, Bx.w)(xx, "vec3", Ex, Hx);
-       return `\n\t\t${vx("localPos",`rotationY(${Ex}.w) * ${Hx}.xyz`)}\n\t\t${rx("tickVal",`${Hx}.w / 1000.0`)}\n\t\t${rx("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${rx("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${rx("totalMix","mix1 * 0.7 … [truncated]
+       const yT = (wT, NT) => (0, xT.v)(TT, "float", wT, NT),
+         rT = (wT, NT) => (0, xT.v)(TT, "vec3", wT, NT);
+       return `\n\t\t${rT("localPos",`rotationY(${wT}.w) * ${NT}.xyz`)}\n\t\t${yT("tickVal",`${NT}.w / 1000.0`)}\n\t\t${yT("mix1","addLine(localPos, tickVal, 1.1)")}\n\t\t${yT("mix2","addLine(localPos / GOLDEN_RATIO, tickVal / GOLDEN_RATIO, 2.4)")}\n\t\t${yT("totalMix","mix1 * 0.7 … [truncated]
```

#### 2394. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20293-L20295` → after: `L20907-L20909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20907-L20909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20907-L20909) · [Before (L20293-L20295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20293-L20295)

```diff
-       const Ex = (0, Bx.F)(xx, "vEnchantRgbAndRotY"),
-         Hx = (0, Bx.F)(xx, "vPositionAndAnimTick");
-       return `\n\t\t\n\t\tif (${Px(Ex)}) {\n\t\t\t${Zx(xx,Ex,Hx,"baseColor.xyz")}\n\t\t\t${(0,Bx.ib)(xx,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
+       const wT = (0, xT.G)(TT, "vEnchantRgbAndRotY"),
+         NT = (0, xT.G)(TT, "vPositionAndAnimTick");
+       return `\n\t\t\n\t\tif (${WT(wT)}) {\n\t\t\t${BT(TT,wT,NT,"baseColor.xyz")}\n\t\t\t${(0,xT.db)(TT,"color","mix(color.xyz, newColor, totalMix)")}\n\t\t}\n\t`
```

#### 2395. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20302` → after: `L20916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20916) · [Before (L20302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20302)

```diff
-         ...(0, rx.e)("ENCHANTMENT"),
+         ...(0, yT.c)("ENCHANTMENT"),
```

#### 2396. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20313` → after: `L20927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20927) · [Before (L20313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20313)

```diff
-         if (!Tx.zD()) {
+         if (!VT.hK()) {
```

#### 2397. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20323-L20327` → after: `L20937-L20941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20937-L20941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20937-L20941) · [Before (L20323-L20327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20323-L20327)

```diff
-           const xx = (0, Bx.I)(Ex, "timeMs", "uAnimTick"),
-             Hx = (0, Bx.zb)(Ex, "aEnchantmentSpeed"),
-             Kx = (0, Bx.zb)(Ex, "aEnchantmentColour"),
-             rx = (0, Bx.Cb)(Ex, "vEnchantRgbAndRotY"),
-             vx = (0, Bx.Cb)(Ex, "vPositionAndAnimTick");
+           const TT = (0, xT.J)(wT, "timeMs", "uAnimTick"),
+             NT = (0, xT.rb)(wT, "aEnchantmentSpeed"),
+             dT = (0, xT.rb)(wT, "aEnchantmentColour"),
+             yT = (0, xT.vb)(wT, "vEnchantRgbAndRotY"),
+             rT = (0, xT.vb)(wT, "vPositionAndAnimTick");
```

#### 2398. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20329-L20330` → after: `L20943-L20944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20943-L20944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20943-L20944) · [Before (L20329-L20330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20329-L20330)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,Bx.c)(Ex,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,Bx.c)(Ex,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,Bx.c)(Ex,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,Bx. … [truncated]
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${rx} = ${(0,Bx.h)(Ex,"vec4",Kx,`${(0,Bx.zb)(Ex,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,Bx.ib)(Ex,vx,`worldPos.xyz - ${(0,Bx.zb)(Ex,"aPosition")} + ${(0,Bx.zb)(Ex,"aOffset")}`) … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t${(0,xT.h)(wT,"aEnchantmentColour","vec3","lowp")}\n\t\t\t\t\t${(0,xT.h)(wT,"aEnchantmentSpeed","float","lowp")}\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${(0,xT.h)(wT,"aPosition","vec3","lowp")}\n\t\t\t\t\t\t${(0,xT. … [truncated]
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_NODE_TRANSFORM\n\t\t\t\t\t\t${yT} = ${(0,xT.j)(wT,"vec4",dT,`${(0,xT.rb)(wT,"aRotation")}.y`)};\n\n\t\t\t\t\t\t\n\t\t\t\t\t\t${(0,xT.db)(wT,rT,`worldPos.xyz - ${(0,xT.rb)(wT,"aPosition")} + ${(0,xT.rb)(wT,"aOffset")}`) … [truncated]
```

#### 2399. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20334-L20336` → after: `L20948-L20950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20948-L20950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20948-L20950) · [Before (L20334-L20336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20334-L20336)

```diff
-           const xx = (xx, Hx) => (0, Bx.w)(Ex, "float", xx, Hx),
-             Hx = (xx, Hx) => (0, Bx.w)(Ex, "vec3", xx, Hx),
-             rx = (xx, Hx) => (0, Bx.w)(Ex, "vec4", xx, Hx);
+           const TT = (TT, NT) => (0, xT.v)(wT, "float", TT, NT),
+             NT = (TT, NT) => (0, xT.v)(wT, "vec3", TT, NT),
+             yT = (TT, NT) => (0, xT.v)(wT, "vec4", TT, NT);
```

#### 2400. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20338` → after: `L20952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20952) · [Before (L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20338)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,Bx.vb)(Ex,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,Bx.vb)(Ex,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,Bx.o)(Ex,"float","GOLDEN_RATIO",(0,Kx.hb)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,Bx.o)(Ex," … [truncated]
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t${(0,xT.ob)(wT,"vEnchantRgbAndRotY","vec4","lowp")}\n\t\t\t\t\t${(0,xT.ob)(wT,"vPositionAndAnimTick","vec4","highp")}\n\n\t\t\t\t\t${(0,xT.s)(wT,"float","GOLDEN_RATIO",(0,dT.V)((1+Math.sqrt(5))/2))}\n\t\t\t\t\t${(0,xT.s)(wT,"f … [truncated]
```

#### 2401. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20343` → after: `L20957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20957) · [Before (L20343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20343)

```diff
-               (0, Bx.kb)(Ex, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
+               (0, xT.hb)(wT, "P.x == 0.0 && P.y == 0.0 && P.z == 0.0", "0.00001", "P.x")
```

#### 2402. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20345` → after: `L20959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20959) · [Before (L20345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20345)

```diff
-               Hx("Pi", `floor(P + dot(P, ${(0,Bx.h)(Ex,"vec3","SKEWFACTOR")}))`)
+               NT("Pi", `floor(P + dot(P, ${(0,xT.j)(wT,"vec3","SKEWFACTOR")}))`)
```

#### 2403. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20348` → after: `L20962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20962) · [Before (L20348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20348)

```diff
-               Hx("x0", `P - Pi + dot(Pi, ${(0,Bx.h)(Ex,"vec3","UNSKEWFACTOR")})`)
+               NT("x0", `P - Pi + dot(Pi, ${(0,xT.j)(wT,"vec3","UNSKEWFACTOR")})`)
```

#### 2404. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20372` → after: `L20986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20986) · [Before (L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20372)

```diff
-               rx("v1234_x", (0, Bx.h)(Ex, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
+               yT("v1234_x", (0, xT.j)(wT, "vec4", "x0.x", "x1.x", "x2.x", "x3.x"))
```

#### 2405. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20375` → after: `L20989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20989) · [Before (L20375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20375)

```diff
-               rx("v1234_y", (0, Bx.h)(Ex, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
+               yT("v1234_y", (0, xT.j)(wT, "vec4", "x0.y", "x1.y", "x2.y", "x3.y"))
```

#### 2406. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20378` → after: `L20992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20992) · [Before (L20378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20378)

```diff
-               rx("v1234_z", (0, Bx.h)(Ex, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
+               yT("v1234_z", (0, xT.j)(wT, "vec4", "x0.z", "x1.z", "x2.z", "x3.z"))
```

#### 2407. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20381` → after: `L20995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20995) · [Before (L20381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20381)

```diff
-               Hx("Pi_inc1", `step(Pi, ${(0,Bx.h)(Ex,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
+               NT("Pi_inc1", `step(Pi, ${(0,xT.j)(wT,"vec3","69.0 - 1.5")}) * (Pi + 1.0)`)
```

#### 2408. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20384` → after: `L20998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R20998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L20998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L20998) · [Before (L20384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20384)

```diff
-               rx("Pt", `${(0,Bx.h)(Ex,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,Bx.h)(Ex,"vec2","50.0","161.0")}.xyxy`)
+               yT("Pt", `${(0,xT.j)(wT,"vec4","Pi.xy","Pi_inc1.xy")} + ${(0,xT.j)(wT,"vec2","50.0","161.0")}.xyxy`)
```

#### 2409. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20387` → after: `L21001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21001) · [Before (L20387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20387)

```diff
-               rx("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,Bx.h)(Ex,"vec4","Pi_1.xy","Pi_2.xy")})`)
+               yT("V1xy_V2xy", `mix(Pt.xyxy, Pt.zwzw, ${(0,xT.j)(wT,"vec4","Pi_1.xy","Pi_2.xy")})`)
```

#### 2410. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20390` → after: `L21004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21004) · [Before (L20390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20390)

```diff
-               (0, Bx.h)(Ex, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
+               (0, xT.j)(wT, "vec4", "Pt.x", "V1xy_V2xy.xz", "Pt.z")
```

#### 2411. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20392` → after: `L21006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21006) · [Before (L20392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20392)

```diff
-               (0, Bx.h)(Ex, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
+               (0, xT.j)(wT, "vec4", "Pt.y", "V1xy_V2xy.yw", "Pt.w")
```

#### 2412. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20394` → after: `L21008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21008) · [Before (L20394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20394)

```diff
-               (0, Bx.o)(Ex, "vec3", "SOMELARGEFLOATS", (0, Bx.h)(Ex, "vec3", "635.298681", "682.357502", "668.926525"))
+               (0, xT.s)(wT, "vec3", "SOMELARGEFLOATS", (0, xT.j)(wT, "vec3", "635.298681", "682.357502", "668.926525"))
```

#### 2413. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20397` → after: `L21011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21011) · [Before (L20397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20397)

```diff
-               (0, Bx.o)(Ex, "vec3", "ZINC", (0, Bx.h)(Ex, "vec3", "48.500388", "65.294118", "63.934599"))
+               (0, xT.s)(wT, "vec3", "ZINC", (0, xT.j)(wT, "vec3", "48.500388", "65.294118", "63.934599"))
```

#### 2414. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20406` → after: `L21020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21020) · [Before (L20406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20406)

```diff
-               (0, Bx.kb)(Ex, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
+               (0, xT.hb)(wT, "Pi_1.z < 0.5", "lowz_mods", "highz_mods")
```

#### 2415. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20408` → after: `L21022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21022) · [Before (L20408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20408)

```diff
-               (0, Bx.kb)(Ex, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
+               (0, xT.hb)(wT, "Pi_2.z < 0.5", "lowz_mods", "highz_mods")
```

#### 2416. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20410` → after: `L21024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21024) · [Before (L20410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20410)

```diff
-               rx("hash_0", `fract( Pt * ${(0,Bx.h)(Ex,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
+               yT("hash_0", `fract( Pt * ${(0,xT.j)(wT,"vec4","lowz_mods.x","Pi_1.x","Pi_2.x","highz_mods.x")} ) - 0.49999`)
```

#### 2417. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20413` → after: `L21027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21027) · [Before (L20413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20413)

```diff
-               rx("hash_1", `fract( Pt * ${(0,Bx.h)(Ex,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
+               yT("hash_1", `fract( Pt * ${(0,xT.j)(wT,"vec4","lowz_mods.y","Pi_1.y","Pi_2.y","highz_mods.y")} ) - 0.49999`)
```

#### 2418. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20416` → after: `L21030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21030) · [Before (L20416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20416)

```diff
-               rx("hash_2", `fract( Pt * ${(0,Bx.h)(Ex,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
+               yT("hash_2", `fract( Pt * ${(0,xT.j)(wT,"vec4","lowz_mods.z","Pi_1.z","Pi_2.z","highz_mods.z")} ) - 0.49999`)
```

#### 2419. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20419` → after: `L21033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21033) · [Before (L20419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20419)

```diff
-               rx("grad_results", `${(0,Bx.M)(Ex,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
+               yT("grad_results", `${(0,xT.N)(wT,"hash_0 * hash_0 + hash_1 * hash_1 + hash_2 * hash_2")} * ( hash_0 * v1234_x + hash_1 * v1234_y + hash_2 * v1234_z )`)
```

#### 2420. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20422` → after: `L21036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21036) · [Before (L20422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20422)

```diff
-               (0, Bx.o)(Ex, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
+               (0, xT.s)(wT, "float", "FINAL_NORMALIZATION", "37.837227241611314102871574478976")
```

#### 2421. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20428-L20429` → after: `L21042-L21043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21042-L21043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21042-L21043) · [Before (L20428-L20429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20428-L20429)

```diff
-               (0, Bx.h)(Ex, "vec4", "0.0")
-             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,Bx.r)(Ex,"mat3","rotationY",[{name:"y",type:" … [truncated]
+               (0, xT.j)(wT, "vec4", "0.0")
+             });\n\ t\ t\ t\ t\ t\ tkernel_weights = kernel_weights * kernel_weights * kernel_weights;\n\ t\ t\ t\ t\ t\ treturn dot(kernel_weights, grad_results) * FINAL_NORMALIZATION;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t${(0,xT.t)(wT,"mat3","rotationY",[{name:"y",type:" … [truncated]
```

#### 2422. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20431-L20432` → after: `L21045-L21046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21045-L21046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21045-L21046) · [Before (L20431-L20432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20431-L20432)

```diff
-               (0, Bx.h)(Ex, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
-             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,Bx.r)(Ex,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
+               (0, xT.j)(wT, "mat3", "-cos(y)", "0.0", "-sin(y)", "0.0", "1.0", "0.0", "sin(y)", "0.0", "-cos(y)")
+             };\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t\n\t\t\t\t\t\n\t\t\t\t\t${(0,xT.t)(wT,"float","pcurve",[{name:"x",type:"float"},{name:"a",type:"float"},{name:"b",type:"float"}],`\
```

#### 2423. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20436` → after: `L21050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21050) · [Before (L20436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20436)

```diff
-             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,Bx.r)(Ex,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
+             n\ t\ t\ t\ t\ t\ treturn k * pow(x, a) * pow(1.0 - x, b);\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,xT.t)(wT,"float","addLine",[{name:"localPos",type:"vec3"},{name:"tickVal",type:"float"},{name:"tiltScale",type:"float"}],`\
```

#### 2424. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20444` → after: `L21058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21058) · [Before (L20444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20444)

```diff
-               xx("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,Bx.h)(Ex,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,Bx.h)(Ex,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
+               TT("intersection", `dot(\n\t\t\t\t\t\t\tlocalPos * ${(0,xT.j)(wT,"vec3","tiltScale","1.0","tiltScale")},\n\t\t\t\t\t\t\tnormalize(${(0,xT.j)(wT,"vec3","sin(planeAnim) * PLANE_TILT_AMOUNT","1.0","cos(planeAnim) * PLANE_TILT_AMOUNT")})\n\t\t\t\t\t\t)`)
```

#### 2425. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20447` → after: `L21061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21061) · [Before (L20447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20447)

```diff
-               xx("sawtooth", (0, Bx.U)(Ex, "intersection - loopedTickVal", "1.0"))
+               TT("sawtooth", (0, xT.T)(wT, "intersection - loopedTickVal", "1.0"))
```

#### 2426. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20450` → after: `L21064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21064) · [Before (L20450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20450)

```diff
-               Hx("noisePos", `localPos * 4.0 - ${(0,Bx.h)(Ex,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
+               NT("noisePos", `localPos * 4.0 - ${(0,xT.j)(wT,"vec3","0.0","tickVal * GOLDEN_RATIO * GOLDEN_RATIO","0.0")}`)
```

#### 2427. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20461` → after: `L21075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21075) · [Before (L20461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20461)

```diff
-             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,fx.c)(Ex,"enchantment")}\n\t\t\t\t`,
+             n\ n\ t\ t\ t\ t\ t\ treturn ramp;\n\ t\ t\ t\ t\ t`)}\n\n\t\t\t\t\t${(0,GT.e)(wT,"enchantment")}\n\t\t\t\t`,
```

#### 2428. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20468` → after: `L21082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21082) · [Before (L20468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20468)

```diff
-     (0, ox.m)(Yx)
+     (0, YT.k)(RT)
```

#### 2429. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20470` → after: `L21084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21084) · [Before (L20470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20470)

```diff
-   42851: (xx, Ex, Hx) => {
+   42618: (TT, wT, NT) => {
```

#### 2430. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20472-L20473` → after: `L21086-L21087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21086-L21087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21086-L21087) · [Before (L20472-L20473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20472-L20473)

```diff
-       d: () => px,
-       h: () => Zx,
+       e: () => hT,
+       i: () => BT,
```

#### 2431. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20476-L20483` → after: `L21090-L21097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21090-L21097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21090-L21097) · [Before (L20476-L20483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20476-L20483)

```diff
-     var Kx = Hx(42843),
-       rx = Hx(42859),
-       vx = Hx(42863),
-       Bx = Hx(42739),
-       ox = Hx(42824),
-       fx = Hx(42745),
-       cx = Hx(42773),
-       Tx = Hx(42753);
+     var dT = NT(42607),
+       yT = NT(42620),
+       rT = NT(42627),
+       xT = NT(42512),
+       YT = NT(42594),
+       GT = NT(42517),
+       oT = NT(42548),
+       VT = NT(42530);
```

#### 2432. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20486` → after: `L21100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21100) · [Before (L20486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20486)

```diff
-       const Kx = (0, cx.p)(xx, Zx, function(xx, Ex, Hx, Kx) {
+       const dT = (0, oT.k)(TT, BT, function(TT, wT, NT, dT) {
```

#### 2433. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20488-L20489` → after: `L21102-L21103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21102-L21103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21102-L21103) · [Before (L20488-L20489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20488-L20489)

```diff
-           Op: xx,
-           uniformWriter: new vx.e(xx),
+           Hh: TT,
+           uniformWriter: new rT.g(TT),
```

#### 2434. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20509` → after: `L21123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21123) · [Before (L20509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20509)

```diff
-         ...(0, Bx.e)("ENTITY_LIGHT"),
+         ...(0, xT.c)("ENTITY_LIGHT"),
```

#### 2435. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20516` → after: `L21130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21130) · [Before (L20516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20516)

```diff
-         (0, rx.b)(xx, this.Op.lX);
+         (0, yT.d)(TT, this.Hh.Yq);
```

#### 2436. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20518` → after: `L21132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21132) · [Before (L20518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20518)

```diff
-         Kx ? (0, Tx.f)(xx, Kx) : hx.disableUnusedSpecularTerm(xx, vx);
+         dT ? (0, VT.g)(TT, dT) : mT.disableUnusedSpecularTerm(TT, rT);
```

#### 2437. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20523` → after: `L21137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21137) · [Before (L20523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20523)

```diff
-         return (0, ox.c)(this.uniformLevels ? [...vx.d, {
+         return (0, YT.c)(this.uniformLevels ? [...rT.c, {
```

#### 2438. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20526` → after: `L21140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21140) · [Before (L20526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20526)

```diff
-         }] : vx.d, "both", xx)
+         }] : rT.c, "both", TT)
```

#### 2439. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20532` → after: `L21146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21146) · [Before (L20532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20532)

```diff
-         return (0, vx.j)(this.Op) + this.uniformLightVersion
+         return (0, rT.n)(this.Hh) + this.uniformLightVersion
```

#### 2440. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20535` → after: `L21149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21149) · [Before (L20535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20535)

```diff
-         this.Op.lX && !this.uniformLevels && xx.push("aLightLevels")
+         this.Hh.Yq && !this.uniformLevels && TT.push("aLightLevels")
```

#### 2441. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20539` → after: `L21153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21153) · [Before (L20539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20539)

```diff
-           const xx = this.uniformLevels ? (0, fx.tb)(Ex, "uEntityLightLevels") : (0, fx.zb)(Ex, "aLightLevels");
+           const TT = this.uniformLevels ? (0, GT.nb)(wT, "uEntityLightLevels") : (0, GT.rb)(wT, "aLightLevels");
```

#### 2442. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20541-L20542` → after: `L21155-L21156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21155-L21156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21155-L21156) · [Before (L20541-L20542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20541-L20542)

```diff
-             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,fx.c)(Ex,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,Kx.Q)(Ex)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,Kx.N)(Ex,xx)}\n\t\t\t\t\t\t${(0,fx.w)(Ex,"vec3","blockLightContrib",(0,Kx.k)(Ex,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,fx.w)(Ex,"vec3","skyContrib",`mix(${(0,fx.tb)(Ex,"uAmbientL … [truncated]
+             CUSTOM_VERTEX_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${this.uniformLevels?"":(0,GT.h)(wT,"aLightLevels","vec4","mediump")}\n\t\t\t\t\t\t${(0,dT.G)(wT)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+             CUSTOM_VERTEX_MAIN_END: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t{\n\t\t\t\t\t\t${(0,dT.D)(wT,TT)}\n\t\t\t\t\t\t${(0,GT.v)(wT,"vec3","blockLightContrib",(0,dT.f)(wT,"lightLevels.rgb"))}\n\t\t\t\t\t\t${(0,GT.v)(wT,"vec3","skyContrib",`mix(${(0,GT.nb)(wT,"uAmbientL … [truncated]
```

#### 2443. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20546-L20547` → after: `L21160-L21161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21160-L21161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21160-L21161) · [Before (L20546-L20547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20546-L20547)

```diff
-           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,Kx.Q)(Ex)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
-           CUSTOM_FRAGMENT_BEFORE_FOG: (0, Kx.K)(Ex)
+           CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t\t#ifdef BLOXD_LIGHTING\n\t\t\t\t\t\t${(0,dT.G)(wT)}\n\t\t\t\t\t#endif\n\t\t\t\t`,
+           CUSTOM_FRAGMENT_BEFORE_FOG: (0, dT.C)(wT)
```

#### 2444. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20551` → after: `L21165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21165) · [Before (L20551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20551)

```diff
-     (0, Tx.m)(Zx)
+     (0, VT.k)(BT)
```

#### 2445. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20553` → after: `L21167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21167) · [Before (L20553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20553)

```diff
-   42753: (xx, Ex, Hx) => {
+   42530: (TT, wT, NT) => {
```

#### 2446. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20559-L20562` → after: `L21173-L21176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21173-L21176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21173-L21176) · [Before (L20559-L20562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20559-L20562)

```diff
-       b: () => Bx,
-       f: () => Kx,
-       j: () => vx,
-       m: () => fx
+       e: () => xT,
+       g: () => dT,
+       i: () => rT,
+       k: () => GT
```

#### 2447. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20591` → after: `L21205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21205) · [Before (L20591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20591)

```diff
-   42749: (xx, Ex, Hx) => {
+   42526: (TT, wT, NT) => {
```

#### 2448. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20593` → after: `L21207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21207) · [Before (L20593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20593)

```diff
-       c: () => rx
+       e: () => yT
```

#### 2449. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20595` → after: `L21209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21209) · [Before (L20595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20595)

```diff
-     var Kx = Hx(42745);
+     var dT = NT(42517);
```

#### 2450. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20598` → after: `L21212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21212) · [Before (L20598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20598)

```diff
-       return `\n\t\t${(0,Kx.r)(xx,"vec3",`${Ex}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
+       return `\n\t\t${(0,dT.t)(TT,"vec3",`${wT}Rgb2hsv`,[{name:"c",type:"vec3"}],`\
```

#### 2451. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20600` → after: `L21214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21214) · [Before (L20600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20600)

```diff
-         (0, Kx.w)(xx, "vec4", "K", (0, Kx.h)(xx, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
+         (0, dT.v)(TT, "vec4", "K", (0, dT.j)(TT, "vec4", "0.0", "-1.0 / 3.0", "2.0 / 3.0", "-1.0"))
```

#### 2452. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20603` → after: `L21217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21217) · [Before (L20603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20603)

```diff
-         (0, Kx.w)(xx, "vec4", "p", `mix(${(0,Kx.h)(xx,"vec4","c.bg","K.wz")}, ${(0,Kx.h)(xx,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
+         (0, dT.v)(TT, "vec4", "p", `mix(${(0,dT.j)(TT,"vec4","c.bg","K.wz")}, ${(0,dT.j)(TT,"vec4","c.gb","K.xy")}, step(c.b, c.g))`)
```

#### 2453. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20606` → after: `L21220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21220) · [Before (L20606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20606)

```diff
-         (0, Kx.w)(xx, "vec4", "q", `mix(${(0,Kx.h)(xx,"vec4","p.xyw","c.r")}, ${(0,Kx.h)(xx,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
+         (0, dT.v)(TT, "vec4", "q", `mix(${(0,dT.j)(TT,"vec4","p.xyw","c.r")}, ${(0,dT.j)(TT,"vec4","c.r","p.yzx")}, step(p.x, c.r))`)
```

#### 2454. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20609` → after: `L21223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21223) · [Before (L20609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20609)

```diff
-         (0, Kx.w)(xx, "float", "d", "q.x - min(q.w, q.y)")
+         (0, dT.v)(TT, "float", "d", "q.x - min(q.w, q.y)")
```

#### 2455. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20612` → after: `L21226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21226) · [Before (L20612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20612)

```diff
-         (0, Kx.w)(xx, "float", "e", "1.0e-10")
+         (0, dT.v)(TT, "float", "e", "1.0e-10")
```

#### 2456. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20615` → after: `L21229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21229) · [Before (L20615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20615)

```diff
-         (0, Kx.h)(xx, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
+         (0, dT.j)(TT, "vec3", "abs(q.z + (q.w - q.y) / (6.0 * d + e))", "d / (q.x + e)", "q.x")
```

#### 2457. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20617` → after: `L21231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21231) · [Before (L20617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20617)

```diff
-       n\ t\ t`)}\n\n\t\t${(0,Kx.r)(xx,"vec3",`${Ex}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
+       n\ t\ t`)}\n\n\t\t${(0,dT.t)(TT,"vec3",`${wT}Hsv2rgb`,[{name:"c",type:"vec3"}],`\
```

#### 2458. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20619` → after: `L21233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21233) · [Before (L20619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20619)

```diff
-         (0, Kx.w)(xx, "vec4", "K", (0, Kx.h)(xx, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
+         (0, dT.v)(TT, "vec4", "K", (0, dT.j)(TT, "vec4", "1.0", "2.0 / 3.0", "1.0 / 3.0", "3.0"))
```

#### 2459. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20622` → after: `L21236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21236) · [Before (L20622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20622)

```diff
-         (0, Kx.w)(xx, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
+         (0, dT.v)(TT, "vec3", "p", "abs(fract(c.xxx + K.xyz) * 6.0 - K.www)")
```

#### 2460. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20625` → after: `L21239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21239) · [Before (L20625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20625)

```diff
-         (0, Kx.h)(xx, "vec3", "0.0")
+         (0, dT.j)(TT, "vec3", "0.0")
```

#### 2461. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20627` → after: `L21241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21241) · [Before (L20627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20627)

```diff
-         (0, Kx.h)(xx, "vec3", "1.0")
+         (0, dT.j)(TT, "vec3", "1.0")
```

#### 2462. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20632` → after: `L21246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21246) · [Before (L20632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20632)

```diff
-   42813: (xx, Ex, Hx) => {
+   42588: (TT, wT, NT) => {
```

#### 2463. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20634-L20635` → after: `L21248-L21249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21248-L21249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21248-L21249) · [Before (L20634-L20635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20634-L20635)

```diff
-       d: () => Yx,
-       h: () => Tx
+       c: () => RT,
+       d: () => VT
```

#### 2464. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20637-L20641` → after: `L21251-L21255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21251-L21255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21251-L21255) · [Before (L20637-L20641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20637-L20641)

```diff
-     var Kx = Hx(42816),
-       rx = Hx(42739),
-       vx = Hx(42824),
-       Bx = Hx(42745),
-       ox = Hx(42753);
+     var dT = NT(42591),
+       yT = NT(42512),
+       rT = NT(42594),
+       xT = NT(42517),
+       YT = NT(42530);
```

#### 2465. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20677` → after: `L21291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21291) · [Before (L20677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20677)

```diff
-       return xx > 0 ? xx / Kx.d : 1
+       return TT > 0 ? TT / dT.b : 1
```

#### 2466. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20681-L20684` → after: `L21295-L21298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21295-L21298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21295-L21298) · [Before (L20681-L20684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20681-L20684)

```diff
-       const Ex = `floor(${(0,Bx.I)(xx,"animTick","uStripTick")} / ${(0,Bx.tb)(xx,"uStripTicksPerFrame")})`,
-         Hx = (0, Bx.tb)(xx, "uStripFrames"),
-         Kx = `(${Ex} - ${Hx} * floor(${Ex} / ${Hx}))`;
-       return `clamp(${Kx} - ${Hx} * step(${Hx}, ${Kx}) + ${Hx} * step(${Kx}, -0.5), 0.0, ${Hx} - 1.0)`
+       const wT = `floor(${(0,xT.J)(TT,"animTick","uStripTick")} / ${(0,xT.nb)(TT,"uStripTicksPerFrame")})`,
+         NT = (0, xT.nb)(TT, "uStripFrames"),
+         dT = `(${wT} - ${NT} * floor(${wT} / ${NT}))`;
+       return `clamp(${dT} - ${NT} * step(${NT}, ${dT}) + ${NT} * step(${dT}, -0.5), 0.0, ${NT} - 1.0)`
```

#### 2467. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20688` → after: `L21302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21302) · [Before (L20688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20688)

```diff
-       return `clamp(${Ex}, ${(0,Bx.h)(xx,"vec2","0.0")}, ${(0,Bx.h)(xx,"vec2","1.0 - 1.0 / 2048.0")})`
+       return `clamp(${wT}, ${(0,xT.j)(TT,"vec2","0.0")}, ${(0,xT.j)(TT,"vec2","1.0 - 1.0 / 2048.0")})`
```

#### 2468. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20692` → after: `L21306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21306) · [Before (L20692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20692)

```diff
-       return (0, Bx.h)(xx, "vec2", `${Ex}.x / ${(0,Bx.tb)(xx,"uStripColumns")}`, `(${Ex}.y + ${Hx}) / ${(0,Bx.tb)(xx,"uStripRows")}`)
+       return (0, xT.j)(TT, "vec2", `${wT}.x / ${(0,xT.nb)(TT,"uStripColumns")}`, `(${wT}.y + ${NT}) / ${(0,xT.nb)(TT,"uStripRows")}`)
```

#### 2469. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20699-L20700` → after: `L21313-L21314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21313-L21314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21313-L21314) · [Before (L20699-L20700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20699-L20700)

```diff
-         defines: () => (0, rx.e)("TEXTURE_STRIP"),
-         getUniforms: xx => (0, vx.c)((0, Bx.P)(xx) ? cx : fx, "fragment", xx),
+         defines: () => (0, yT.c)("TEXTURE_STRIP"),
+         getUniforms: TT => (0, rT.c)((0, xT.P)(TT) ? oT : GT, "fragment", TT),
```

#### 2470. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20702` → after: `L21316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21316) · [Before (L20702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20702)

```diff
-           xx.updateFloat("uStripTick", (0, Kx.g)(Ex) % (this.frames * this.ticksPerFrame)), xx.updateFloat("uStripFrames", this.frames), xx.updateFloat("uStripRows", this.rows), xx.updateFloat("uStripColumns", this.columns), xx.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
+           TT.updateFloat("uStripTick", (0, dT.c)(wT) % (this.frames * this.ticksPerFrame)), TT.updateFloat("uStripFrames", this.frames), TT.updateFloat("uStripRows", this.rows), TT.updateFloat("uStripColumns", this.columns), TT.updateFloat("uStripTicksPerFrame", this.ticksPerFram … [truncated]
```

#### 2471. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20709-L20711` → after: `L21323-L21325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21323-L21325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21323-L21325) · [Before (L20709-L20711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20709-L20711)

```diff
-           const Hx = (0, Bx.tb)(Ex, "uStripColumns"),
-             Kx = Zx(Ex, Px(Ex, (0, Bx.F)(Ex, "vMainUV1")), "stripFrame"),
-             rx = `(${Hx} - 1.0) * ${(0,Bx.eb)(Ex,"diffuseSampler",`stripUv + ${(0,Bx.h)(Ex,"vec2",`1.0 / ${Hx}`,"0.0")}`)}.r`;
+           const NT = (0, xT.nb)(wT, "uStripColumns"),
+             dT = BT(wT, WT(wT, (0, xT.G)(wT, "vMainUV1")), "stripFrame"),
+             yT = `(${NT} - 1.0) * ${(0,xT.$)(wT,"diffuseSampler",`stripUv + ${(0,xT.j)(wT,"vec2",`1.0 / ${NT}`,"0.0")}`)}.r`;
```

#### 2472. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20713-L20714` → after: `L21327-L21328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21327-L21328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21327-L21328) · [Before (L20713-L20714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20713-L20714)

```diff
-             [(0, Bx.y)(Ex)]: `\n                ${(0,Bx.w)(Ex,"float","stripFrame",hx(Ex))}\n                ${(0,Bx.w)(Ex,"vec2","stripUv",Kx)}\n                baseColor = ${(0,Bx.eb)(Ex,"diffuseSampler","stripUv")};\n                ${(0,Bx.w)(Ex,"float",jx,rx)}\n            ` … [truncated]
-             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,Bx.fb)(Ex,"color",`mix(color.rgb, baseColor.rgb, ${jx})`)}\n            `
+             [(0, xT.z)(wT)]: `\n                ${(0,xT.v)(wT,"float","stripFrame",mT(wT))}\n                ${(0,xT.v)(wT,"vec2","stripUv",dT)}\n                baseColor = ${(0,xT.$)(wT,"diffuseSampler","stripUv")};\n                ${(0,xT.v)(wT,"float",FT,yT)}\n            `,
+             CUSTOM_FRAGMENT_BEFORE_FOG: `\n                ${(0,xT.cb)(wT,"color",`mix(color.rgb, baseColor.rgb, ${FT})`)}\n            `
```

#### 2473. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20717-L20719` → after: `L21331-L21333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21331-L21333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21331-L21333) · [Before (L20717-L20719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20717-L20719)

```diff
-         qh() {
-           const xx = Bx.b.WGSL,
-             Ex = (0, Bx.tb)(xx, "uStripColumns"),
+         zm() {
+           const TT = xT.e.WGSL,
+             wT = (0, xT.nb)(TT, "uStripColumns"),
```

#### 2474. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20721` → after: `L21335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21335) · [Before (L20721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20721)

```diff
-             Kx = (0, Bx.F)(xx, "vMainUV1");
+             dT = (0, xT.G)(TT, "vMainUV1");
```

#### 2475. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20724-L20725` → after: `L21338-L21339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21338-L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21338-L21339) · [Before (L20724-L20725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20724-L20725)

```diff
-               cells: `vec2f(${Ex}, ${(0,Bx.tb)(xx,"uStripRows")})`,
-               layers: [`${Hx} * ${Ex}`],
+               cells: `vec2f(${wT}, ${(0,xT.nb)(TT,"uStripRows")})`,
+               layers: [`${NT} * ${wT}`],
```

#### 2476. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20727` → after: `L21341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21341) · [Before (L20727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20727)

```diff
-               levelUv: Zx(xx, Kx, `(${Hx})`)
+               levelUv: BT(TT, dT, `(${NT})`)
```

#### 2477. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20733` → after: `L21347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21347) · [Before (L20733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20733)

```diff
-     (0, ox.m)(Yx)
+     (0, YT.k)(RT)
```

#### 2478. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20735` → after: `L21349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21349) · [Before (L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20735)

```diff
-   42878: (xx, Ex, Hx) => {
+   42637: (TT, wT, NT) => {
```

#### 2479. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20737-L20740` → after: `L21351-L21354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21351-L21354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21351-L21354) · [Before (L20737-L20740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20737-L20740)

```diff
-       e: () => vx,
-       f: () => Kx,
-       g: () => rx,
-       h: () => Bx
+       d: () => rT,
+       h: () => dT,
+       k: () => yT,
+       n: () => xT
```

#### 2480. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20756` → after: `L21370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21370) · [Before (L20756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20756)

```diff
-         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
+         this.matrices = new Float32Array(64), this.worldMatrix = this.matrices.subarray(0, 16), this.viewMatrix = this.matrices.subarray(16, 32), this.projectionMatrix = this.matrices.subarray(32, 48), this.viewProjectionMatrix = this.matrices.subarray(48, 64), this.eye = new Flo … [truncated]
```

#### 2481. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20760` → after: `L21374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21374) · [Before (L20760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20760)

```diff
-   43130: (xx, Ex, Hx) => {
+   42896: (TT, wT, NT) => {
```

#### 2482. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20762-L20764` → after: `L21376-L21378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21376-L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21376-L21378) · [Before (L20762-L20764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20762-L20764)

```diff
-       c: () => px,
-       g: () => Px,
-       i: () => hx
+       d: () => hT,
+       e: () => WT,
+       f: () => mT
```

#### 2483. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20766` → after: `L21380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21380) · [Before (L20766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20766)

```diff
-     var Kx = Hx(42898);
+     var dT = NT(42658);
```

#### 2484. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20771` → after: `L21385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21385) · [Before (L20771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20771)

```diff
-       const fx = "position" === Ex ? Kx.t : Kx.u;
+       const GT = "position" === wT ? dT.x : dT.A;
```

#### 2485. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20775` → after: `L21389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21389) · [Before (L20775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20775)

```diff
-           Bx = ox && "position" !== Ex && 0 !== rx && 1 !== rx ? 1 / rx : 1;
+           xT = YT && "position" !== wT && 0 !== yT && 1 !== yT ? 1 / yT : 1;
```

#### 2486. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20851` → after: `L21465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21465) · [Before (L20851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20851)

```diff
-             return null !== (Ex = fx(Hx)[ox]) && void 0 !== Ex ? Ex : []
+             return null !== (wT = GT(NT)[YT]) && void 0 !== wT ? wT : []
```

#### 2487. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20887` → after: `L21501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21501) · [Before (L20887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20887)

```diff
-   42974: (xx, Ex, Hx) => {
+   42737: (TT, wT, NT) => {
```

#### 2488. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20966` → after: `L21580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21580) · [Before (L20966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20966)

```diff
-         const [Ex, Hx, Kx, Bx] = null !== (hx = null === vx || void 0 === vx ? void 0 : vx[xx / 4]) && void 0 !== hx ? hx : [0, 0, 1, 1];
+         const [wT, NT, dT, xT] = null !== (mT = null === rT || void 0 === rT ? void 0 : rT[TT / 4]) && void 0 !== mT ? mT : [0, 0, 1, 1];
```

#### 2489. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20978-L20979` → after: `L21592-L21593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21592-L21593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21592-L21593) · [Before (L20978-L20979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20978-L20979)

```diff
-       c: () => Kx,
-       f: () => rx
+       e: () => dT,
+       h: () => yT
```

#### 2490. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20982` → after: `L21596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21596) · [Before (L20982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20982)

```diff
-   42892: (xx, Ex, Hx) => {
+   42653: (TT, wT, NT) => {
```

#### 2491. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L20984-L20989` → after: `L21598-L21603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21598-L21603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21598-L21603) · [Before (L20984-L20989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L20984-L20989)

```diff
-       b: () => Tx,
-       d: () => cx,
-       g: () => fx,
-       k: () => ox,
-       o: () => Bx,
-       s: () => vx
+       e: () => VT,
+       f: () => oT,
+       j: () => GT,
+       n: () => YT,
+       q: () => xT,
+       t: () => rT
```

#### 2492. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L21051` → after: `L21665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/121.js#L21665) · [Before (L21051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/121.js#L21051)

```diff
-       return (ArrayBuffer.isView(Hx) ? (Hx.byteOffset + Kx) % 4 === 0 && rx % 4 === 0 : 12 === rx && Kx % 4 === 0) ? Ex : null
+       return (ArrayBuffer.isView(NT) ? (NT.byteOffset + dT) % 4 === 0 && yT % 4 === 0 : 12 === yT && dT % 4 === 0) ? wT : null
```
