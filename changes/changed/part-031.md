# Changed — Bundle Modifications Report (Part 031 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `31 / 82` (**315** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/709.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/709.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9)

#### 13. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L59` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/709.js#L58) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/709.js#L59)

```diff
-       e: () => bx
+       b: () => SP
```

#### 14. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L61-L64` → after: `L60-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L60-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/709.js#L60-L97) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/709.js#L61-L64)

```diff
-     var Zx = gx(43975);
-     const Px = "lightFragment",
-       Ux = "#ifdef LIGHT{X}\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\nvar diffuse{X}: vec4f=light{X}.vLightDiffuse;\n#define CUSTOM_LIGHT{X}_COLOR \n#if defined(PBR) && defined(CLUSTLIGHT{X})\n{let slic … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "logDepthDeclaration",
+       sP = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58446: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "logDepthVertex",
+       sP = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/710.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/710.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f)

#### 1. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L4-L8` → after: `L4-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/710.js#L4-L48) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/710.js#L4-L8)

```diff
-   57917: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx
-     });
-     var Zx = gx(43975);
+   58538: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "bumpFragment",
+       sP = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58520: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+ ... (29 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L11-L21` → after: `L51-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L51-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/710.js#L51-L61) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/710.js#L11-L21)

```diff
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   57911: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => bx
-     });
-     var Zx = gx(43975);
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58525: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
```

#### 3. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L24-L30` → after: `L64-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L64-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/710.js#L64-L96) · [Before (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/710.js#L24-L30)

```diff
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   57949: (xx, px, gx) => {
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58456: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "objectIdFunctions",
+       sP = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+ ... (17 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L34-L56` → after: `L100-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L100-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/710.js#L100-L200) · [Before (L34-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/710.js#L34-L56)

```diff
-     var Zx = gx(43975);
-     const Px = "fogFragment",
-       Ux = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   57914: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "fogFragmentDeclaration",
-       Ux = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
- ... (7 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "openpbrGeometryInfo",
+       sP = "struct geometryInfoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32};struct geometryInfoAnisoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32,\nanisotropy: f32,\nanisotropicTange … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   68789: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "openpbrIblFunctions",
+       sP = "#ifdef REFLECTION\nfn sampleIrradiance(\nsurfaceNormal: vec3f\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,vEnvironmentIrradianceSH: vec3f\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defi … [truncated]
+ ... (85 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L58-L69` → after: `L202-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L202-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/710.js#L202-L227) · [Before (L58-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/710.js#L58-L69)

```diff
-       colorPixelShaderWGSL: () => sx
-     });
-     var Zx = gx(43975),
-       Px = gx(57911),
-       Ux = gx(57914),
-       bx = gx(57917),
-       Fx = gx(57949);
-     const fx = "colorPixelShader",
-       zx = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
-     Zx.e.ShadersStoreWGSL[fx] || (Zx.e.ShadersStoreWGSL[fx] = zx);
-     const kx = [Px.c, Ux.e, bx.e, Fx.c];
-     for (const ax of kx) Zx.e.IncludesShadersStoreWGSL[ax.name] || (Zx.e.IncludesShadersStoreWGSL[ax.name] = ax.shader);
+       geometryPixelShaderWGSL: () => aP
+     });
+     var AP = RP(44399),
+       fP = RP(58456),
+       sP = RP(58525),
+       SP = RP(58518),
+       GP = RP(58498),
+       lP = RP(58520),
+       wP = RP(58304),
+       IP = RP(68632),
+       gP = RP(58291),
+       jP = RP(68611),
+       vP = RP(68775),
+       yP = RP(68685),
+       zP = RP(58501),
+       pP = RP(68784),
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/711.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/711.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2)

#### 1. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/711.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/711.js#L4-L6)

```diff
-   57966: (xx, px, gx) => {
-     function Zx(xx) {
-       return Math.floor(xx / 8)
+   58538: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "bumpFragment",
+       sP = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(BUMP)\nvar normalScale: f32=uniforms.vBumpInfos.y;\n#else\nvar normalScale: f32=1.0;\n#endif\n#if defined(TA … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
```

#### 2. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L8-L10` → after: `L16-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L16-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/711.js#L16-L28) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/711.js#L8-L10)

```diff
- 
-     function Px(xx) {
-       return 1 << xx % 8
+   },
+   58520: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     RP(58498);
+     const fP = "bumpFragmentFunctions",
+       sP = "#if defined(BUMP)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BUMP,_VARYINGNAME_,Bump,_SAMPLERNAME_,bump)\n#endif\n#if defined(DETAIL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,DETAIL,_VARYINGNAME_,Detail,_SAMPLERNAME_,detail)\n#endif\n#if defined(BUMP … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
```

#### 3. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L13` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/711.js#L33) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/711.js#L13)

```diff
-       OptimizeIndices: () => bx
+       b: () => SP
```

#### 4. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L15-L30` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/711.js#L35-L41) · [Before (L15-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/711.js#L15-L30)

```diff
-     class Ux {
-       constructor(xx) {
-         this.size = xx, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
-       }
-       get(xx) {
-         if (xx >= this.size) throw new RangeError("Bit index out of range");
-         const px = Zx(xx),
-           gx = Px(xx);
-         return 0 !== (this._byteArray[px] & gx)
-       }
-       set(xx, px) {
-         if (xx >= this.size) throw new RangeError("Bit index out of range");
-         const gx = Zx(xx),
-           Ux = Px(xx);
-         px ? this._byteArray[gx] |= Ux : this._byteArray[gx] &= ~Ux
-       }
+     var AP = RP(44399);
+     const fP = "bumpFragmentMainFunctions",
+       sP = "#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\n#if defined(BUMP) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(DETAIL)\n#if defined(TANGENT) && defined(N … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
```

#### 5. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L32-L63` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/711.js#L43-L67) · [Before (L32-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/711.js#L32-L63)

```diff
- 
-     function bx(xx) {
-       const px = [],
-         gx = xx.length / 3;
-       for (let Ux = 0; Ux < gx; Ux++) px.push([xx[3 * Ux], xx[3 * Ux + 1], xx[3 * Ux + 2]]);
-       const Zx = new Map;
-       for (let Ux = 0; Ux < px.length; Ux++) {
-         const xx = px[Ux];
-         for (const px of xx) {
-           let xx = Zx.get(px);
-           xx || Zx.set(px, xx = []), xx.push(Ux)
-         }
-       }
-       const Px = new Ux(gx),
-         bx = [],
-         Fx = xx => {
- ... (16 more removed lines; see GitHub link above)
+   },
+   58545: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "decalFragment",
+       sP = "#ifdef DECAL\nvar decalTempColor=decalColor.rgb;var decalTempAlpha=decalColor.a;\n#ifdef GAMMADECAL\ndecalTempColor=toLinearSpaceVec3(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalTempAlpha=decalColor.a*decalColor.a;\n#endif\nsurfaceAlbedo=mix(surfaceAlbedo … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58555: (PP, JP, RP) => {
+     RP.d(JP, {
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/712.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/712.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a)

#### 1. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L4-L5` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/712.js#L4-L56) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/712.js#L4-L5)

```diff
-   67618: (xx, px, gx) => {
-     var Zx;
+   58530: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "clipPlaneFragment",
+       sP = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   58525: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L7-L11` → after: `L58-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/712.js#L58-L73) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/712.js#L7-L11)

```diff
-         ShaderLanguage: () => Zx
-       }),
-       function(xx) {
-         xx[xx.GLSL = 0] = "GLSL", xx[xx.WGSL = 1] = "WGSL"
-       }(Zx || (Zx = {}))
+       colorPixelShaderWGSL: () => gP
+     });
+     var AP = RP(44399),
+       fP = RP(58525),
+       sP = RP(58528),
+       SP = RP(58530),
+       GP = RP(58567);
+     const lP = "colorPixelShader",
+       wP = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vColor: vec4f;\n#else\nuniform color: vec4f;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\ … [truncated]
+     AP.c.ShadersStoreWGSL[lP] || (AP.c.ShadersStoreWGSL[lP] = wP);
+     const IP = [fP.b, sP.d, SP.d, GP.e];
+     for (const jP of IP) AP.c.IncludesShadersStoreWGSL[jP.name] || (AP.c.IncludesShadersStoreWGSL[jP.name] = jP.shader);
+     const gP = {
+       name: lP,
+       shader: wP
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/713.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/713.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d)

#### 1. `bundles/bloxd.io/chunks/js/713.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/713.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/713.js#L4-L6)

```diff
-   67621: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       postprocessVertexShader: () => bx
+   58581: (PP, JP, RP) => {
+     function AP(PP) {
+       return Math.floor(PP / 8)
+     }
+ 
+     function fP(PP) {
+       return 1 << PP % 8
+     }
+     RP.d(JP, {
+       OptimizeIndices: () => SP
```

#### 2. `bundles/bloxd.io/chunks/js/713.js` (Changed code · before: `L8-L14` → after: `L15-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d) · [After (L15-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/713.js#L15-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/713.js#L8-L14)

```diff
-     var Zx = gx(43975);
-     const Px = "postprocessVertexShader",
-       Ux = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
+     class sP {
+       constructor(PP) {
+         this.size = PP, this._byteArray = new Uint8Array(Math.ceil(this.size / 8))
+       }
+       get(PP) {
+         if (PP >= this.size) throw new RangeError("Bit index out of range");
+         const JP = AP(PP),
+           RP = fP(PP);
+         return 0 !== (this._byteArray[JP] & RP)
+       }
+       set(PP, JP) {
+         if (PP >= this.size) throw new RangeError("Bit index out of range");
+         const RP = AP(PP),
+           sP = fP(PP);
+         JP ? this._byteArray[RP] |= sP : this._byteArray[RP] &= ~sP
+       }
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/714.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/714.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a)

#### 1. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L4` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/714.js#L4-L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/714.js#L4)

```diff
-   67653: (xx, px, gx) => {
+   68238: (PP, JP, RP) => {
+     var AP;
```

#### 2. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L6-L321` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/714.js#L7-L12) · [Before (L6-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/714.js#L6-L321)

```diff
-       WorldCodeAiOutOfUsage: () => nx
-     });
-     var Zx = gx(74),
-       Px = gx(1352),
-       Ux = gx.n(Px),
-       bx = gx(1429),
-       Fx = gx(1770),
-       fx = gx(2570),
-       zx = gx(1363),
-       kx = gx(1693),
-       sx = gx(56876),
-       ax = gx(56868),
-       wx = gx(1834),
-       Nx = gx(1376),
-       lx = gx(4191);
-     const Ix = new class {
- ... (300 more removed lines; see GitHub link above)
+         ShaderLanguage: () => AP
+       }),
+       function(PP) {
+         PP[PP.GLSL = 0] = "GLSL", PP[PP.WGSL = 1] = "WGSL"
+       }(AP || (AP = {}))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/715.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/715.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3)

#### 1. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/715.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/715.js#L4)

```diff
-   67662: (xx, px, gx) => {
+   68242: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/715.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/715.js#L6)

```diff
-       WorldCodeAiNotEnoughGems: () => ax
+       postprocessVertexShader: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L8-L64` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/715.js#L8-L14) · [Before (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/715.js#L8-L64)

```diff
-     var Zx = gx(1352),
-       Px = gx.n(Zx),
-       Ux = gx(1429),
-       bx = gx(4191),
-       Fx = gx(1770),
-       fx = gx(1656),
-       zx = gx(3840),
-       kx = (gx(67656), gx(1526));
-     const sx = "\0";
- 
-     function ax(xx) {
-       let {
-         gems: px,
-         onCancel: gx,
-         onGetGems: Zx
-       } = xx;
- ... (41 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "postprocessVertexShader",
+       sP = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
```

#### 4. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L66-L67` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/715.js#L16) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/715.js#L66-L67)

```diff
-   },
-   67656: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/716.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/716.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711)

#### 1. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/716.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/716.js#L4)

```diff
-   67678: (xx, px, gx) => {
+   68278: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/716.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/716.js#L6)

```diff
-       particlesPixelShader: () => qx
+       WorldCodeAiOutOfUsage: () => TP
```

#### 3. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L8-L22` → after: `L8-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L8-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/716.js#L8-L73) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/716.js#L8-L22)

```diff
-     var Zx = gx(43975),
-       Px = gx(57484),
-       Ux = gx(57487),
-       bx = gx(57562),
-       Fx = gx(57536),
-       fx = gx(57403),
-       zx = gx(57338),
-       kx = gx(57542),
-       sx = gx(57571),
-       ax = gx(57580),
-       wx = gx(57612),
-       Nx = gx(57619);
-     const lx = "geometryRenderingFragment",
-       Ix = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
-     Zx.e.IncludesShadersStore[lx] || (Zx.e.IncludesShadersStore[lx] = Ix);
+     var AP = RP(71),
+       fP = RP(1337),
+       sP = RP.n(fP),
+       SP = RP(1442),
+       GP = RP(1784),
+       lP = RP(2563),
+       wP = RP(1348),
+       IP = RP(1706),
+       gP = RP(57481),
+       jP = RP(57479),
+       vP = RP(1843),
+       yP = RP(1364),
+       zP = RP(4214);
+     const pP = new class {
+       constructor() {
+         this.unanswered = new Map
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L24-L34` → after: `L75-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L75-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/716.js#L75-L185) · [Before (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/716.js#L24-L34)

```diff
-         name: lx,
-         shader: Ix
-       },
-       vx = "particlesPixelShader",
-       dx = "#ifdef LOGARITHMICDEPTH\n#extension GL_EXT_frag_depth : enable\n#endif\nvarying vec2 vUV;varying vec4 vColor;uniform vec4 textureMask;uniform sampler2D diffuseSampler;\n#ifdef PREPASS\nuniform float geometryZeroAlphaDiscard;\n#ifdef PREPASS_POSITION\nvarying vec3 vGeo … [truncated]
-     Zx.e.ShadersStore[vx] || (Zx.e.ShadersStore[vx] = dx);
-     const Yx = [Px.e, Ux.b, bx.d, Fx.d, fx.e, zx.e, kx.b, sx.e, ax.e, wx.b, Nx.e, cx];
-     for (const hx of Yx) Zx.e.IncludesShadersStore[hx.name] || (Zx.e.IncludesShadersStore[hx.name] = hx.shader);
-     const qx = {
-       name: vx,
-       shader: dx
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
+ 
+     function DP(PP) {
+       let {
+         title: JP,
+         typedGems: RP,
+         usagePointsPerGem: fP,
+         topUp: lP,
+         extraButton: wP,
+         onToppedUp: IP,
+         onNotEnoughGems: gP
+       } = PP;
+       const {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L36` → after: `L187-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L187-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/716.js#L187-L321) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/716.js#L36)

```diff
-   }
+     RP(68282);
+ 
+     function TP(PP) {
+       var JP;
+       let {
+         kind: RP,
+         typedGems: fP,
+         onGetHyperRank: jP,
+         onNotEnoughGems: vP,
+         onUseBotXd: yP,
+         onAsk: zP
+       } = PP;
+       const {
+         t: LP
+       } = (0, SP.A)(), HP = (0, gP.W)(), {
+         status: nP,
+ ... (119 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/717.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/717.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4)

#### 1. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/717.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/717.js#L4-L6)

```diff
-   67702: (xx, px, gx) => {
-     gx.d(px, {
-       allocateF64Mat4: () => Px
+   68285: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       WorldCodeAiNotEnoughGems: () => jP
```

#### 2. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L8` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/717.js#L8-L16) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/717.js#L8)

```diff
-     var Zx = gx(57155);
+     var AP = RP(1337),
+       fP = RP.n(AP),
+       sP = RP(1442),
+       SP = RP(4214),
+       GP = RP(1784),
+       lP = RP(1664),
+       wP = RP(3825),
+       IP = (RP(68282), RP(1536));
+     const gP = "\0";
```

#### 3. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L10-L11` → after: `L18-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L18-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/717.js#L18-L64) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/717.js#L10-L11)

```diff
-     function Px() {
-       return new Zx.e(16)
+     function jP(PP) {
+       let {
+         gems: JP,
+         onCancel: RP,
+         onGetGems: AP
+       } = PP;
+       const {
+         t: jP
+       } = (0, sP.A)(), vP = (0, SP.usePremiumCurrencyBalance)(), yP = jP("superBotXdTopUp:notEnoughCost", {
+         cost: `${gP}cost${gP}`,
+         balance: `${gP}balance${gP}`
+       });
+       return (0, IP.jsx)(lP.j, {
+         className: "WorldCodeAiNotEnoughGems",
+         title: "homePage:premiumCurrencyNotEnough",
+         subtitle: (0, IP.jsx)(IP.Fragment, {
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L13-L14` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/717.js#L66-L67) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/717.js#L13-L14)

```diff
-     Px["@@MAT4_STORAGE_F64@@"] = !0
-   }
+   },
+   68282: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/718.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/718.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce)

#### 1. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/718.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/718.js#L4)

```diff
-   67710: (xx, px, gx) => {
+   68303: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/718.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/718.js#L6-L9)

```diff
-       applyLightFoOffset: () => bx,
-       getFloatingOriginOffset: () => Px,
-       lightFoVersion: () => Ux,
-       wrapRenderableForFO: () => Fx
+       particlesPixelShader: () => nP
```

#### 3. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L11-L57` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/718.js#L8-L34) · [Before (L11-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/718.js#L11-L57)

```diff
-     var Zx = gx(57162);
- 
-     function Px(xx) {
-       const px = xx.camera;
-       if (!px) return {
-         x: 0,
-         y: 0,
-         z: 0
-       };
-       const gx = px.worldMatrix;
-       return {
-         x: gx[12],
-         y: gx[13],
-         z: gx[14]
-       }
-     }
- ... (31 more removed lines; see GitHub link above)
+     var AP = RP(44399),
+       fP = RP(58148),
+       sP = RP(58156),
+       SP = RP(58226),
+       GP = RP(58201),
+       lP = RP(58038),
+       wP = RP(57957),
+       IP = RP(58205),
+       gP = RP(58231),
+       jP = RP(58235),
+       vP = RP(58268),
+       yP = RP(58274);
+     const zP = "geometryRenderingFragment",
+       pP = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
+     AP.c.IncludesShadersStore[zP] || (AP.c.IncludesShadersStore[zP] = pP);
+     const xP = {
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/719.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/719.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523)

#### 1. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L4-L9` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/719.js#L4-L11) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/719.js#L4-L9)

```diff
-   67714: (xx, px, gx) => {
-     function Zx(xx, px, gx, Zx, Px, Ux, bx) {
-       const Fx = px,
-         fx = Zx,
-         zx = gx;
-       xx[zx + 0] = Fx[fx + 0], xx[zx + 1] = Fx[fx + 1], xx[zx + 2] = Fx[fx + 2], xx[zx + 3] = Fx[fx + 3], xx[zx + 4] = Fx[fx + 4], xx[zx + 5] = Fx[fx + 5], xx[zx + 6] = Fx[fx + 6], xx[zx + 7] = Fx[fx + 7], xx[zx + 8] = Fx[fx + 8], xx[zx + 9] = Fx[fx + 9], xx[zx + 10] = Fx[fx + 10 … [truncated]
+   68333: (PP, JP, RP) => {
+     RP.d(JP, {
+       allocateF64Mat4: () => fP
+     });
+     var AP = RP(57783);
+ 
+     function fP() {
+       return new AP.e(16)
```

#### 2. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L11-L23` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/719.js#L13) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/719.js#L11-L23)

```diff
- 
-     function Px(xx) {
-       return (px, gx, Px, Ux) => {
-         const bx = xx.camera;
-         if (!bx) return void Zx(px, gx, Px, Ux, 0, 0, 0);
-         const Fx = bx.worldMatrix;
-         Zx(px, gx, Px, Ux, Fx[12], Fx[13], Fx[14])
-       }
-     }
-     gx.r(px), gx.d(px, {
-       makePackMeshWorld: () => Px,
-       packMat4IntoF32WithOffset: () => Zx
-     })
+     fP["@@MAT4_STORAGE_F64@@"] = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/720.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/720.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4)

#### 1. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L4` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/720.js#L4-L12) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/720.js#L4)

```diff
-   67719: (xx, px, gx) => {
+   68335: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       applyLightFoOffset: () => SP,
+       getFloatingOriginOffset: () => fP,
+       lightFoVersion: () => sP,
+       wrapRenderableForFO: () => GP
+     });
+     var AP = RP(57790);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L6` → after: `L14-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/720.js#L14-L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/720.js#L6)

```diff
-       return xx.features.has("timestamp-query")
+       const JP = PP.camera;
+       if (!JP) return {
+         x: 0,
+         y: 0,
+         z: 0
+       };
+       const RP = JP.worldMatrix;
+       return {
+         x: RP[12],
+         y: RP[13],
+         z: RP[14]
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L10-L32` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/720.js#L29) · [Before (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/720.js#L10-L32)

```diff
-       return Zx(xx) ? {
-         device: xx,
-         markerPipeline: xx.createComputePipeline({
-           layout: "auto",
-           compute: {
-             module: xx.createShaderModule({
-               code: "@compute @workgroup_size(1) fn main() {}"
-             }),
-             entryPoint: "main"
-           }
-         }),
-         querySet: xx.createQuerySet({
-           type: "timestamp",
-           count: 2
-         }),
-         resolveBuf: xx.createBuffer({
- ... (7 more removed lines; see GitHub link above)
+       return PP.camera ? PP.camera.worldMatrixVersion : 0
```

#### 4. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L36-L39` → after: `L33-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L33-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/720.js#L33-L46) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/720.js#L36-L39)

```diff
-       const gx = px.beginComputePass({
-         timestampWrites: {
-           querySet: xx.querySet,
-           beginningOfPassWriteIndex: 0
+       const RP = JP.camera?.worldMatrix;
+       if (!RP) return;
+       const fP = RP[12],
+         sP = RP[13],
+         SP = RP[14];
+       let GP = 0;
+       for (const lP of JP.lights) {
+         if (GP >= AP.d) break;
+         if (!lP._writeLightUbo) continue;
+         const JP = 4 + 16 * GP,
+           RP = PP[JP + 3];
+         if (0 === RP || 2 === RP) {
+           const RP = lP.worldMatrix;
+           PP[JP] = RP[12] - fP, PP[JP + 1] = RP[13] - sP, PP[JP + 2] = RP[14] - SP
```

#### 5. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L41-L42` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/720.js#L48-L49) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/720.js#L41-L42)

```diff
-       });
-       gx.setPipeline(xx.markerPipeline), gx.dispatchWorkgroups(1), gx.end()
+         GP++
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L45-L52` → after: `L52-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/720.js#L52-L57) · [Before (L45-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/720.js#L45-L52)

```diff
-     function bx(xx, px) {
-       const gx = px.beginComputePass({
-         timestampWrites: {
-           querySet: xx.querySet,
-           endOfPassWriteIndex: 1
-         }
-       });
-       gx.setPipeline(xx.markerPipeline), gx.dispatchWorkgroups(1), gx.end()
+     function GP(PP, JP, RP) {
+       let AP = -1;
+       return () => {
+         const fP = JP.camera ? JP.camera.worldMatrixVersion : -1;
+         fP !== AP && (RP(), AP = fP), PP()
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/721.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/721.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8)

#### 1. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L4-L7` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/721.js#L4-L9) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/721.js#L4-L7)

```diff
-   67724: (xx, px, gx) => {
-     function Zx(xx, px) {
-       for (const gx of xx._frameGraph._tasks)
-         if (gx?._config && gx._colorAttachment && (gx._config.rt === px.scRT || gx._config.rst === px.scRT)) return gx
+   68339: (PP, JP, RP) => {
+     function AP(PP, JP, RP, AP, fP, sP, SP) {
+       const GP = JP,
+         lP = AP,
+         wP = RP;
+       PP[wP + 0] = GP[lP + 0], PP[wP + 1] = GP[lP + 1], PP[wP + 2] = GP[lP + 2], PP[wP + 3] = GP[lP + 3], PP[wP + 4] = GP[lP + 4], PP[wP + 5] = GP[lP + 5], PP[wP + 6] = GP[lP + 6], PP[wP + 7] = GP[lP + 7], PP[wP + 8] = GP[lP + 8], PP[wP + 9] = GP[lP + 9], PP[wP + 10] = GP[lP + 10 … [truncated]
```

#### 2. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L10-L21` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/721.js#L12-L18) · [Before (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/721.js#L10-L21)

```diff
-     function Px(xx, px) {
-       const gx = xx._renderingContexts[xx._renderingContexts.length - 1];
-       if (!gx?._frameGraph) return;
-       const Px = Zx(px, xx);
-       if (!Px) return;
-       if (1 === xx.msaaSamples) return void(Px._config.clr = !1);
-       const Ux = Px.enabled;
-       Px._config.clr = !0, Px.enabled = !1, px._beforeRender.unshift((() => {
-         const px = Zx(gx, xx),
-           bx = px?._config.rst === xx.scRT && px._config.rt._colorView;
-         Px.enabled = !!bx && Ux, Px._config.clr = !bx, bx && (Px._colorAttachment.view = bx)
-       }))
+     function fP(PP) {
+       return (JP, RP, fP, sP) => {
+         const SP = PP.camera;
+         if (!SP) return void AP(JP, RP, fP, sP, 0, 0, 0);
+         const GP = SP.worldMatrix;
+         AP(JP, RP, fP, sP, GP[12], GP[13], GP[14])
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L24` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/721.js#L21-L22) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/721.js#L24)

```diff
-       configureSwapchainOverlayScene: () => Px
+       makePackMeshWorld: () => fP,
+       packMat4IntoF32WithOffset: () => AP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/722.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/722.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d)

#### 1. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/722.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/722.js#L4-L8)

```diff
-   67726: (xx, px, gx) => {
-     gx.d(px, {
-       createShadowTask: () => Ux
-     });
-     var Zx = null;
+   68345: (PP, JP, RP) => {
+     function AP(PP) {
+       return PP.features.has("timestamp-query")
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L11` → after: `L10-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L10-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/722.js#L10-L32) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/722.js#L11)

```diff
-       return Zx?.get(xx)
+       return AP(PP) ? {
+         device: PP,
+         markerPipeline: PP.createComputePipeline({
+           layout: "auto",
+           compute: {
+             module: PP.createShaderModule({
+               code: "@compute @workgroup_size(1) fn main() {}"
+             }),
+             entryPoint: "main"
+           }
+         }),
+         querySet: PP.createQuerySet({
+           type: "timestamp",
+           count: 2
+         }),
+         resolveBuf: PP.createBuffer({
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L15-L68` → after: `L36-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/722.js#L36-L39) · [Before (L15-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/722.js#L15-L68)

```diff
-       const gx = new Set;
-       0;
-       const Zx = {
-         name: "es",
-         engine: xx,
-         Rl: px,
-         _passes: [],
-         async _preload() {
-           const xx = [];
-           for (const gx of px.lights) {
-             const px = gx.shadowGenerator,
-               Zx = px ? Px(px) : null;
-             px?._preloadShadowTask && Zx && xx.push(bx(px, Zx))
-           }
-           await Promise.all(xx)
-         },
- ... (38 more removed lines; see GitHub link above)
+       const RP = JP.beginComputePass({
+         timestampWrites: {
+           querySet: PP.querySet,
+           beginningOfPassWriteIndex: 0
```

#### 4. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L70-L71` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/722.js#L41-L42) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/722.js#L70-L71)

```diff
-       };
-       return Zx
+       });
+       RP.setPipeline(PP.markerPipeline), RP.dispatchWorkgroups(1), RP.end()
```

#### 5. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L73-L74` → after: `L44-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L44-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/722.js#L44-L52) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/722.js#L73-L74)

```diff
-     async function bx(xx, px) {
-       xx._preloadPending = px, await (xx._preloadShadowTask?.(px)), xx._preloadPending === px && (xx._preloadPending = void 0)
+ 
+     function SP(PP, JP) {
+       const RP = JP.beginComputePass({
+         timestampWrites: {
+           querySet: PP.querySet,
+           endOfPassWriteIndex: 1
+         }
+       });
+       RP.setPipeline(PP.markerPipeline), RP.dispatchWorkgroups(1), RP.end()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/723.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/723.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4)

#### 1. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L4-L282` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/723.js#L4-L7) · [Before (L4-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/723.js#L4-L282)

```diff
-   67730: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       A: () => zx,
-       B: () => sx,
-       C: () => kx,
-       X: () => ax
-     });
-     var Zx = gx(57146),
-       Px = (xx, px) => xx.order - px.order;
- 
-     function Ux(xx, px, gx) {
-       xx.pendingDisposers.set(px, gx)
-     }
- 
-     function bx(xx, px, gx) {
-       gx && xx.pendingDisposers.get(px) === gx && xx.pendingDisposers.delete(px)
- ... (263 more removed lines; see GitHub link above)
+   68349: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       for (const RP of PP._frameGraph._tasks)
+         if (RP?._config && RP._colorAttachment && (RP._config.rt === JP.scRT || RP._config.rst === JP.scRT)) return RP
```

#### 2. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L286-L288` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/723.js#L11-L21) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/723.js#L286-L288)

```diff
-       if (!px.DN) return;
-       const gx = xx._disposables.splice(0);
-       for (const Zx of gx) Zx()
+       const RP = PP._renderingContexts[PP._renderingContexts.length - 1];
+       if (!RP?._frameGraph) return;
+       const fP = AP(JP, PP);
+       if (!fP) return;
+       if (1 === PP.msaaSamples) return void(fP._config.clr = !1);
+       const sP = fP.enabled;
+       fP._config.clr = !0, fP.enabled = !1, JP._beforeRender.unshift((() => {
+         const JP = AP(RP, PP),
+           SP = JP?._config.rst === PP.scRT && JP._config.rt._colorView;
+         fP.enabled = !!SP && sP, fP._config.clr = !SP, SP && (fP._colorAttachment.view = SP)
+       }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/724.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/724.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc)

#### 1. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/724.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/724.js#L4-L6)

```diff
-   67752: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       postprocessVertexShaderWGSL: () => bx
+   68354: (PP, JP, RP) => {
+     RP.d(JP, {
+       createShadowTask: () => sP
```

#### 2. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/724.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/724.js#L8-L14)

```diff
-     var Zx = gx(43975);
-     const Px = "postprocessVertexShader",
-       Ux = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
+     var AP = null;
+ 
+     function fP(PP) {
+       return AP?.get(PP)
+     }
+ 
+     function sP(PP, JP) {
+       const RP = new Set;
+       0;
+       const AP = {
+         name: "kg",
+         engine: PP,
+         Rp: JP,
+         _passes: [],
+         async _preload() {
+           const PP = [];
+ ... (51 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/725.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/725.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452)

#### 1. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/725.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/725.js#L4)

```diff
-   67772: (xx, px, gx) => {
+   68360: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/725.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/725.js#L6)

```diff
-       lod3DPixelShader: () => bx
+       A: () => wP,
+       B: () => gP,
+       C: () => IP,
+       X: () => jP
```

#### 3. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L8-L14` → after: `L11-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L11-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/725.js#L11-L288) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/725.js#L8-L14)

```diff
-     var Zx = gx(43975);
-     const Px = "lod3DPixelShader",
-       Ux = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
+     var AP = RP(57775),
+       fP = (PP, JP) => PP.order - JP.order;
+ 
+     function sP(PP, JP, RP) {
+       PP.pendingDisposers.set(JP, RP)
+     }
+ 
+     function SP(PP, JP, RP) {
+       RP && PP.pendingDisposers.get(JP) === RP && PP.pendingDisposers.delete(JP)
+     }
+     var GP = null,
+       lP = null;
+ 
+     function wP(PP, JP, RP, AP) {
+       if (!JP || RP.material !== JP) return AP ?? Promise.resolve();
+       const fP = gP(PP, JP._buildGroup, RP);
+ ... (262 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/726.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/726.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0)

#### 1. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/726.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/726.js#L4)

```diff
-   67775: (xx, px, gx) => {
+   68374: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/726.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/726.js#L6)

```diff
-       lodCubePixelShader: () => bx
+       postprocessVertexShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/726.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/726.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "lodCubePixelShader",
-       Ux = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "postprocessVertexShader",
+       sP = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/727.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/727.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c)

#### 1. `bundles/bloxd.io/chunks/js/727.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/727.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/727.js#L4)

```diff
-   67783: (xx, px, gx) => {
+   68398: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/727.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/727.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/727.js#L6)

```diff
-       lodPixelShader: () => bx
+       lod3DPixelShader: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/727.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/727.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/727.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "lodPixelShader",
-       Ux = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lod3DPixelShader",
+       sP = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/728.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/728.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694)

#### 1. `bundles/bloxd.io/chunks/js/728.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/728.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/728.js#L4)

```diff
-   67792: (xx, px, gx) => {
+   68400: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/728.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/728.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/728.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => bx
+       lodCubePixelShader: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/728.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/728.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/728.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "lod3DPixelShader",
-       Ux = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lodCubePixelShader",
+       sP = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/729.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/729.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2)

#### 1. `bundles/bloxd.io/chunks/js/729.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/729.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/729.js#L4)

```diff
-   67800: (xx, px, gx) => {
+   68408: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/729.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/729.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/729.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => bx
+       lodPixelShader: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/729.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/729.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/729.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "lodCubePixelShader",
-       Ux = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lodPixelShader",
+       sP = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/730.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/730.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a)

#### 1. `bundles/bloxd.io/chunks/js/730.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/730.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/730.js#L4)

```diff
-   67804: (xx, px, gx) => {
+   68417: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/730.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/730.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/730.js#L6)

```diff
-       lodPixelShaderWGSL: () => bx
+       lod3DPixelShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/730.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/730.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/730.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "lodPixelShader",
-       Ux = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lod3DPixelShader",
+       sP = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/731.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/731.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d)

#### 1. `bundles/bloxd.io/chunks/js/731.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/731.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/731.js#L4)

```diff
-   67813: (xx, px, gx) => {
+   68424: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/731.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/731.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/731.js#L6)

```diff
-       passPixelShaderWGSL: () => bx
+       lodCubePixelShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/731.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/731.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/731.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "passPixelShader",
-       Ux = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lodCubePixelShader",
+       sP = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/732.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/732.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479)

#### 1. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/732.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/732.js#L4)

```diff
-   67818: (xx, px, gx) => {
+   68430: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/732.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/732.js#L6)

```diff
-       passPixelShader: () => bx
+       lodPixelShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/732.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/732.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "passPixelShader",
-       Ux = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "lodPixelShader",
+       sP = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/733.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/733.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34)

#### 1. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/733.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/733.js#L4)

```diff
-   67820: (xx, px, gx) => {
+   68435: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/733.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/733.js#L6)

```diff
-       passCubePixelShaderWGSL: () => bx
+       passPixelShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/733.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/733.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "passCubePixelShader",
-       Ux = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "passPixelShader",
+       sP = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/734.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/734.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea)

#### 1. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/734.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/734.js#L4)

```diff
-   67829: (xx, px, gx) => {
+   68444: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/734.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/734.js#L6)

```diff
-       passCubePixelShader: () => bx
+       passPixelShader: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/734.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/734.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "passCubePixelShader",
-       Ux = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "passPixelShader",
+       sP = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/735.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/735.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741)

#### 1. `bundles/bloxd.io/chunks/js/735.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/735.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/735.js#L4)

```diff
-   67847: (xx, px, gx) => {
+   68447: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/735.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/735.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/735.js#L6)

```diff
-       fxaaPixelShaderWGSL: () => bx
+       passCubePixelShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/735.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/735.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/735.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "fxaaPixelShader",
-       Ux = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "passCubePixelShader",
+       sP = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/736.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/736.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f)

#### 1. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/736.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/736.js#L4)

```diff
-   67849: (xx, px, gx) => {
+   68456: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/736.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/736.js#L6)

```diff
-       fxaaVertexShaderWGSL: () => bx
+       passCubePixelShader: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/736.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/736.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "fxaaVertexShader",
-       Ux = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "passCubePixelShader",
+       sP = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/737.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/737.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5)

#### 1. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/737.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/737.js#L4)

```diff
-   67858: (xx, px, gx) => {
+   68476: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/737.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/737.js#L6)

```diff
-       fxaaPixelShader: () => bx
+       fxaaPixelShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/737.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/737.js#L8)

```diff
-     var Zx = gx(43975);
+     var AP = RP(44399);
```

#### 4. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/737.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/737.js#L10-L11)

```diff
-       Ux = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
+       sP = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/738.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/738.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb)

#### 1. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/738.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/738.js#L4)

```diff
-   67860: (xx, px, gx) => {
+   68482: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/738.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/738.js#L6)

```diff
-       fxaaVertexShader: () => bx
+       fxaaVertexShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/738.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/738.js#L8)

```diff
-     var Zx = gx(43975);
+     var AP = RP(44399);
```

#### 4. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/738.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/738.js#L10-L11)

```diff
-       Ux = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
+       sP = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/739.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/739.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0)

#### 1. `bundles/bloxd.io/chunks/js/739.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/739.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/739.js#L4-L18)

```diff
-   67872: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => bx
-     });
-     var Zx = gx(43975);
-     gx(57312), gx(57320);
-     const Px = "pbrUboDeclaration",
-       Ux = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   67892: (xx, px, gx) => {
+   68485: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/739.js` (Changed code · before: `L20` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/739.js#L6) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/739.js#L20)

```diff
-       pbrPixelShader: () => ng
+       fxaaPixelShader: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/739.js` (Changed code · before: `L22-L242` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/739.js#L8-L11) · [Before (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/739.js#L22-L242)

```diff
-     var Zx = gx(43975),
-       Px = gx(57484),
-       Ux = gx(57487),
-       bx = gx(57496),
-       Fx = gx(57480);
-     const fx = "pbrFragmentDeclaration",
-       zx = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
-     Zx.e.IncludesShadersStore[fx] || (Zx.e.IncludesShadersStore[fx] = zx);
-     const kx = {
-       name: fx,
-       shader: zx
-     };
-     var sx = gx(57312),
-       ax = gx(57320),
-       wx = gx(67872),
-       Nx = gx(57358),
- ... (205 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "fxaaPixelShader",
+       sP = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/740.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/740.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361)

#### 1. `bundles/bloxd.io/chunks/js/740.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/740.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/740.js#L4-L6)

```diff
-   67885: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
+   68489: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       fxaaVertexShader: () => SP
```

#### 2. `bundles/bloxd.io/chunks/js/740.js` (Changed code · before: `L8-L195` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/740.js#L8-L11) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/740.js#L8-L195)

```diff
-     var Zx = gx(43975);
-     const Px = "harmonicsFunctions",
-       Ux = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   67939: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "hdrFilteringFunctions",
-       Ux = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
- ... (172 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "fxaaVertexShader",
+       sP = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/741.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/741.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4)

#### 1. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L4)

```diff
-   67885: (xx, px, gx) => {
+   68500: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L6)

```diff
-       b: () => bx
+       c: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "harmonicsFunctions",
-       Ux = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     RP(57942), RP(57945);
+     const fP = "pbrUboDeclaration",
+       sP = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 4. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L17-L19` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L18-L20) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L17-L19)

```diff
-   68095: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx
+   68522: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       pbrPixelShader: () => DR
```

#### 5. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L21-L25` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L22-L29) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L21-L25)

```diff
-     var Zx = gx(43975);
-     gx(57312), gx(57320);
-     const Px = "openpbrUboDeclaration",
-       Ux = "layout(std140,column_major) uniform;uniform Material {vec2 vTangentSpaceParams;vec4 vLightingIntensity;float pointSize;vec2 vDebugMode;vec2 renderTargetSize;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;mat4 backgroundRefractionMatrix;vec3 vBackgroundRefracti … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399),
+       fP = RP(58148),
+       sP = RP(58156),
+       SP = RP(58159),
+       GP = RP(58143);
+     const lP = "pbrFragmentDeclaration",
+       wP = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
+     AP.c.IncludesShadersStore[lP] || (AP.c.IncludesShadersStore[lP] = wP);
```

#### 6. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L29-L38` → after: `L33-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L33-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L33-L44) · [Before (L29-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L29-L38)

```diff
-     }
-   },
-   67876: (xx, px, gx) => {
-     gx.d(px, {
-       c: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "pbrBRDFFunctions",
-       Ux = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     };
+     var gP = RP(57942),
+       jP = RP(57945),
+       vP = RP(68500),
+       yP = RP(57983),
+       zP = RP(68524),
+       pP = RP(58166),
+       xP = RP(58171),
+       LP = RP(58189);
+     const HP = "samplerFragmentAlternateDeclaration",
+       ZP = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     AP.c.IncludesShadersStore[HP] || (AP.c.IncludesShadersStore[HP] = ZP);
```

#### 7. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L42-L51` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L48-L52) · [Before (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L42-L51)

```diff
-     }
-   },
-   68090: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       openpbrVertexShader: () => pp
-     });
-     var Zx = gx(43975);
-     const Px = "sceneVertexDeclaration",
-       Ux = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;\n";
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     };
+     var DP = RP(68532);
+     const TP = "pbrFragmentSamplersDeclaration",
+       hP = "#include<samplerFragmentDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_SAMPLERNAME_,albedo)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BAS … [truncated]
+     AP.c.IncludesShadersStore[TP] || (AP.c.IncludesShadersStore[TP] = hP);
```

#### 8. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L56-L59` → after: `L57-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L57-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L57-L199) · [Before (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L56-L59)

```diff
-     var Fx = gx(57310);
-     const fx = "openpbrVertexDeclaration",
-       zx = "#include<sceneVertexDeclaration>\n#ifdef BASE_COLOR\nuniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;\n#endif\nuniform float vBaseDiffuseRoughness;\n#ifdef BASE_DIFFUSE … [truncated]
-     Zx.e.IncludesShadersStore[fx] || (Zx.e.IncludesShadersStore[fx] = zx);
+     var YP = RP(58201),
+       iP = RP(58226),
+       WP = RP(58038),
+       mP = RP(58231),
+       OP = RP(58213),
+       rP = RP(57957),
+       XP = RP(68538),
+       oP = RP(68546),
+       NP = RP(68550),
+       cP = RP(58205),
+       FP = RP(58185),
+       kP = RP(68516),
+       qP = RP(58177),
+       eP = RP(68554),
+       dP = RP(68562),
+       KP = RP(68509),
+ ... (127 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L64-L79` → after: `L204-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L204-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L204-L221) · [Before (L64-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L64-L79)

```diff
-     var sx = gx(57312),
-       ax = gx(57320),
-       wx = gx(68095),
-       Nx = gx(57331),
-       lx = gx(57358),
-       Ix = gx(57338),
-       cx = gx(67876),
-       vx = gx(57340),
-       dx = gx(57344),
-       Yx = gx(57350),
-       qx = gx(57352),
-       hx = gx(57361),
-       nx = gx(67885);
-     const ox = "openpbrNormalMapVertexDeclaration",
-       Lx = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     Zx.e.IncludesShadersStore[ox] || (Zx.e.IncludesShadersStore[ox] = Lx);
+     var JR = RP(58259);
+     const RR = "pbrBlockFinalLitComponents",
+       AR = "aggShadow=aggShadow/numLights;\n#if defined(ENVIRONMENTBRDF)\n#ifdef MS_BRDF_ENERGY_CONSERVATION\nvec3 baseSpecularEnergyConservationFactor=getEnergyConservationFactor(vec3(reflectanceF0),environmentBrdf);vec3 coloredEnergyConservationFactor=getEnergyConservationFacto … [truncated]
+     AP.c.IncludesShadersStore[RR] || (AP.c.IncludesShadersStore[RR] = AR);
+     const fR = {
+         name: RR,
+         shader: AR
+       },
+       sR = "pbrBlockFinalUnlitComponents",
+       SR = "vec3 finalDiffuse=diffuseBase;finalDiffuse*=surfaceAlbedo;\n#if defined(SS_REFRACTION) && !defined(UNLIT) && !defined(LEGACY_SPECULAR_ENERGY_CONSERVATION)\nfinalDiffuse*=subSurfaceOut.refractionOpacity;\n#endif\n#if defined(SS_TRANSLUCENCY) && !defined(UNLIT)\nfinalDi … [truncated]
+     AP.c.IncludesShadersStore[sR] || (AP.c.IncludesShadersStore[sR] = SR);
+     const GR = {
+         name: sR,
+         shader: SR
+       },
+       lR = "pbrBlockFinalColorComposition",
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L84-L101` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L226-L231) · [Before (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L84-L101)

```diff
-     var Cx = gx(57373),
-       Hx = gx(57377),
-       Bx = gx(57382),
-       ex = gx(57388),
-       Xx = gx(57391),
-       yx = gx(57395),
-       Dx = gx(57403),
-       Jx = gx(57406),
-       Qx = gx(57410),
-       Kx = gx(57413),
-       Wx = gx(57416),
-       tx = gx(57420),
-       Ox = gx(57423),
-       Vx = gx(57432),
-       Mx = gx(57437);
-     const Gx = "openpbrNormalMapVertex",
- ... (2 more removed lines; see GitHub link above)
+     var gR = RP(58268),
+       jR = RP(58274),
+       vR = RP(68585);
+     const yR = "pbrBlockPrePass",
+       zR = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nfloat writeGeometryInfo=1.0;\n#else\nfloat writeGeometryInfo=finalColor.a>ALPHATESTVALUE ? 1.0 : 0.0;\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_INDEX,vec4(vPositionW,writeGeometryInfo));\ … [truncated]
+     AP.c.IncludesShadersStore[yR] || (AP.c.IncludesShadersStore[yR] = zR);
```

#### 11. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L106-L115` → after: `L236-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L236-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/741.js#L236-L242) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/741.js#L106-L115)

```diff
-     var ix = gx(57451),
-       rx = gx(57458),
-       mx = gx(57461),
-       Ex = gx(57469),
-       jx = gx(57476);
-     const Rx = "openpbrVertexShader",
-       Ax = "#define OPENPBR_VERTEX_SHADER\n#define CUSTOM_VERTEX_EXTENSION\nprecision highp float;\n#include<__decl__openpbrVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#end … [truncated]
-     Zx.e.ShadersStore[Rx] || (Zx.e.ShadersStore[Rx] = Ax);
-     const xp = [bx, Fx.d, kx, sx.b, ax.b, wx.d, Nx.b, lx.b, Ix.e, cx.c, vx.e, dx.c, Yx.e, qx.e, hx.d, nx.b, Tx, Cx.e, Hx.c, Bx.c, ex.b, Xx.d, yx.b, Dx.e, Jx.e, Qx.c, Kx.d, Wx.d, tx.e, Ox.c, Vx.e, Mx.e, ux, ix.d, rx.e, mx.b, Ex.e, jx.e];
-     for (const gp of xp) Zx.e.IncludesShadersStore[gp.name] || (Zx.e.IncludesShadersStore[gp.name] = gp.shader);
+     var xR = RP(58281),
+       LR = RP(68592);
+     const HR = "pbrPixelShader",
+       ZR = "#define PBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_EXTENSION\n#if defined(BUMP) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#if … [truncated]
+     AP.c.ShadersStore[HR] || (AP.c.ShadersStore[HR] = ZR);
+     const nR = [fP.c, sP.b, SP.b, GP.b, IP, gP.e, jP.c, vP.c, yP.b, zP.d, pP.b, xP.d, LP.b, nP, DP.e, aP, YP.c, iP.b, WP.b, mP.d, OP.d, rP.c, XP.d, oP.b, NP.c, cP.d, FP.c, kP.d, qP.b, eP.b, dP.b, KP.e, BP.d, QP.d, CP.c, MP.b, UP.d, tP.e, bP.d, uP, RJ, sJ, lJ, gJ, yJ, xJ, ZJ, TJ,  … [truncated]
+     for (const TR of nR) AP.c.IncludesShadersStore[TR.name] || (AP.c.IncludesShadersStore[TR.name] = TR.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/742.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/742.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4)

#### 1. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L4)

```diff
-   67976: (xx, px, gx) => {
+   68516: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L6)

```diff
-       e: () => bx
+       d: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L8-L12` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L8-L11) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L8-L12)

```diff
-     var Zx = gx(43975);
-     gx(57633), gx(57638);
-     const Px = "pbrUboDeclaration",
-       Ux = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "harmonicsFunctions",
+       sP = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 4. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L18-L20` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L17-L19) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L18-L20)

```diff
-   67995: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       pbrPixelShaderWGSL: () => lg
+   68567: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
```

#### 5. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L22-L35` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L21-L24) · [Before (L22-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L22-L35)

```diff
-     var Zx = gx(43975),
-       Px = gx(57831),
-       Ux = gx(57838),
-       bx = gx(57844),
-       Fx = gx(57633),
-       fx = gx(57638),
-       zx = gx(67976),
-       kx = gx(57686),
-       sx = gx(68004),
-       ax = gx(57848),
-       wx = gx(57873);
-     const Nx = "samplerFragmentAlternateDeclaration",
-       lx = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Nx] || (Zx.e.IncludesShadersStoreWGSL[Nx] = lx);
+     var AP = RP(44399);
+     const fP = "hdrFilteringFunctions",
+       sP = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 6. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L39-L43` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L28-L37) · [Before (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L39-L43)

```diff
-     };
-     var cx = gx(68006);
-     const vx = "pbrFragmentSamplersDeclaration",
-       dx = "#include<samplerFragmentDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_SAMPLERNAME_,albedo)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BAS … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[vx] || (Zx.e.IncludesShadersStoreWGSL[vx] = dx);
+     }
+   },
+   68546: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "importanceSampling",
+       sP = "vec3 hemisphereCosSample(vec2 u) {float phi=2.*PI*u.x;float cosTheta2=1.-u.y;float cosTheta=sqrt(cosTheta2);float sinTheta=sqrt(1.-cosTheta2);return vec3(sinTheta*cos(phi),sinTheta*sin(phi),cosTheta);}\nvec3 hemisphereImportanceSampleDggx(vec2 u,float a) {float phi=2. … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 7. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L47-L132` → after: `L41-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L41-L50) · [Before (L47-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L47-L132)

```diff
-     };
-     var qx = gx(57884),
-       hx = gx(57911),
-       nx = gx(57729),
-       ox = gx(57914),
-       Lx = gx(57896),
-       Tx = gx(57656),
-       Cx = gx(68015),
-       Hx = gx(68022),
-       Bx = gx(68024),
-       ex = gx(57893),
-       Xx = gx(57871),
-       yx = gx(67989),
-       Dx = gx(57856),
-       Jx = gx(68033),
-       Qx = gx(68039),
- ... (70 more removed lines; see GitHub link above)
+     }
+   },
+   68509: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrBRDFFunctions",
+       sP = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 8. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L134-L139` → after: `L52-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L52-L63) · [Before (L134-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L134-L139)

```diff
-         name: dp,
-         shader: Yp
-       },
-       hp = "pbrBlockSubSurface",
-       np = "struct subSurfaceOutParams\n{specularEnvironmentReflectance: vec3f,\n#ifdef SS_REFRACTION\nfinalRefraction: vec3f,\nsurfaceAlbedo: vec3f,\n#ifdef SS_LINKREFRACTIONTOTRANSPARENCY\nalpha: f32,\n#endif\nrefractionOpacity: f32,\n#endif\n#ifdef SS_TRANSLUCENCY\ntransmittan … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[hp] || (Zx.e.IncludesShadersStoreWGSL[hp] = np);
+       name: fP,
+       shader: sP
+     }
+   },
+   68585: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrBlockImageProcessing",
+       sP = "#if defined(IMAGEPROCESSINGPOSTPROCESS) || defined(SS_SCATTERING)\n#if !defined(SKIPFINALCOLORCLAMP)\nfinalColor.rgb=clamp(finalColor.rgb,0.,30.0);\n#endif\n#else\nfinalColor=applyImageProcessing(finalColor);\n#endif\nfinalColor.a*=visibility;\n#ifdef PREMULTIPLYALPHA … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 9. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L143-L149` → after: `L67-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L67-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L67-L76) · [Before (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L143-L149)

```diff
-     };
-     var Lp = gx(57917),
-       Tp = gx(68072),
-       Cp = gx(57919);
-     const Hp = "pbrBlockNormalFinal",
-       Bp = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvar faceNormal: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)))*scene.vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=select(-faceNormal,faceNormal,fragmentInputs.fr … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Hp] || (Zx.e.IncludesShadersStoreWGSL[Hp] = Bp);
+     }
+   },
+   68583: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrBlockNormalGeometric",
+       sP = "vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);\n#ifdef NORMAL\nvec3 normalW=normalize(vNormalW);\n#else\nvec3 normalW=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#endif\nvec3 geometricNormalW=normalW;\n#if defined(TWOSIDEDLIGHTING … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 10. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L153-L157` → after: `L80-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L80-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L80-L89) · [Before (L153-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L153-L157)

```diff
-     };
-     var Xp = gx(57933);
-     const yp = "pbrBlockLightmapInit",
-       Dp = "#ifdef LIGHTMAP\nvar lightmapColor: vec4f=TEXRD(lightmapSampler,lightmapSamplerSampler,fragmentInputs.vLightmapUV+uvOffset);\n#ifdef RGBDLIGHTMAP\nlightmapColor=vec4f(fromRGBD(lightmapColor),lightmapColor.a);\n#endif\n#ifdef GAMMALIGHTMAP\nlightmapColor=vec4f(toLinear … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[yp] || (Zx.e.IncludesShadersStoreWGSL[yp] = Dp);
+     }
+   },
+   68592: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrDebug",
+       sP = "#if DEBUGMODE>0\nif (vClipSpacePosition.x/vClipSpacePosition.w>=vDebugMode.x) {\n#if DEBUGMODE==1\ngl_FragColor.rgb=vPositionW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif DEBUGMODE==2 && defined(NORMAL)\ngl_FragColor.rgb=vNormalW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif  … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 11. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L159-L164` → after: `L91-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L91-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L91-L102) · [Before (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L159-L164)

```diff
-         name: yp,
-         shader: Dp
-       },
-       Qp = "pbrBlockGeometryInfo",
-       Kp = "var NdotVUnclamped: f32=dot(normalW,viewDirectionW);var NdotV: f32=absEps(NdotVUnclamped);var alphaG: f32=convertRoughnessToAverageSlope(roughness);var AARoughnessFactors: vec2f=getAARoughnessFactors(normalW.xyz);\n#ifdef SPECULARAA\nalphaG+=AARoughnessFactors.y;\n#en … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Qp] || (Zx.e.IncludesShadersStoreWGSL[Qp] = Kp);
+       name: fP,
+       shader: sP
+     }
+   },
+   68562: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrDirectLightingFalloffFunctions",
+       sP = "float computeDistanceLightFalloff_Standard(vec3 lightOffset,float range)\n{return max(0.,1.0-length(lightOffset)/range);}\nfloat computeDistanceLightFalloff_Physical(float lightDistanceSquared)\n{return 1.0/maxEps(lightDistanceSquared);}\nfloat computeDistanceLightFal … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 12. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L166-L171` → after: `L104-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L104-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L104-L115) · [Before (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L166-L171)

```diff
-         name: Qp,
-         shader: Kp
-       },
-       tp = "pbrBlockReflectance",
-       Op = "#if defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)\nvar baseSpecularEnvironmentReflectance: vec3f=getReflectanceFromBRDFWithEnvLookup(vec3f(reflectanceF0),vec3f(reflectivityOut.reflectanceF90),environmentBrdf);\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPE … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[tp] || (Zx.e.IncludesShadersStoreWGSL[tp] = Op);
+       name: fP,
+       shader: sP
+     }
+   },
+   68569: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrDirectLightingFunctions",
+       sP = "#define CLEARCOATREFLECTANCE90 1.0\nstruct lightingInfo\n{vec3 diffuse;\n#ifdef SS_TRANSLUCENCY\nvec3 diffuseTransmission;\n#endif\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef CLEARCOAT\nvec4 clearCoat;\n#endif\n#ifdef SHEEN\nvec3 sheen;\n#endif\n};float adjus … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 13. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L173-L178` → after: `L117-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L117-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L117-L129) · [Before (L173-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L173-L178)

```diff
-         name: tp,
-         shader: Op
-       },
-       Mp = "pbrBlockDirectLighting",
-       Gp = "var diffuseBase: vec3f=vec3f(0.,0.,0.);\n#ifdef SS_TRANSLUCENCY\nvar diffuseTransmissionBase: vec3f=vec3f(0.,0.,0.);\n#endif\n#ifdef SPECULARTERM\nvar specularBase: vec3f=vec3f(0.,0.,0.);\n#endif\n#ifdef CLEARCOAT\nvar clearCoatBase: vec3f=vec3f(0.,0.,0.);\n#endif\n#i … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Mp] || (Zx.e.IncludesShadersStoreWGSL[Mp] = Gp);
+       name: fP,
+       shader: sP
+     }
+   },
+   68554: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     RP(58177);
+     const fP = "pbrDirectLightingSetupFunctions",
+       sP = "struct preLightingInfo\n{vec3 lightOffset;float lightDistanceSquared;float lightDistance;float attenuation;vec3 L;vec3 H;float NdotV;float NdotLUnclamped;float NdotL;float VdotH;float LdotV;float roughness;float diffuseRoughness;vec3 surfaceAlbedo;\n#ifdef IRIDESCENCE … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 14. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L182-L186` → after: `L133-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L133-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L133-L143) · [Before (L182-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L182-L186)

```diff
-     };
-     var ip = gx(57941);
-     const rp = "pbrBlockFinalLitComponents",
-       mp = "aggShadow=aggShadow/numLights;\n#if defined(ENVIRONMENTBRDF)\n#ifdef MS_BRDF_ENERGY_CONSERVATION\nvar baseSpecularEnergyConservationFactor: vec3f=getEnergyConservationFactor(vec3f(reflectanceF0),environmentBrdf);var coloredEnergyConservationFactor: vec3f=getEnergyCons … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[rp] || (Zx.e.IncludesShadersStoreWGSL[rp] = mp);
+     }
+   },
+   68524: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     RP(57983);
+     const fP = "pbrFragmentExtraDeclaration",
+       sP = "varying vec3 vPositionW;\n#if DEBUGMODE>0\nvarying vec4 vClipSpacePosition;\n#endif\n#include<mainUVVaryingDeclaration>[1..7]\n#ifdef NORMAL\nvarying vec3 vNormalW;\n#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)\nvarying vec3 vEnvironment … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 15. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L188-L193` → after: `L145-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L145-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L145-L156) · [Before (L188-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L188-L193)

```diff
-         name: rp,
-         shader: mp
-       },
-       jp = "pbrBlockFinalUnlitComponents",
-       Rp = "var finalDiffuse: vec3f=diffuseBase;finalDiffuse*=surfaceAlbedo;\n#if defined(SS_REFRACTION) && !defined(UNLIT) && !defined(LEGACY_SPECULAR_ENERGY_CONSERVATION)\nfinalDiffuse*=subSurfaceOut.refractionOpacity;\n#endif\n#if defined(SS_TRANSLUCENCY) && !defined(UNLIT)\nf … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[jp] || (Zx.e.IncludesShadersStoreWGSL[jp] = Rp);
+       name: fP,
+       shader: sP
+     }
+   },
+   68532: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrFragmentReflectionDeclaration",
+       sP = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 16. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L195-L200` → after: `L158-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L158-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L158-L169) · [Before (L195-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L195-L200)

```diff
-         name: jp,
-         shader: Rp
-       },
-       xg = "pbrBlockFinalColorComposition",
-       pg = "var finalColor: vec4f= vec4f(\n#ifndef UNLIT\n#ifdef REFLECTION\nfinalIrradiance +\n#endif\n#ifdef SPECULARTERM\nfinalSpecularScaled +\n#endif\n#ifdef SHEEN\nfinalSheenScaled +\n#endif\n#ifdef CLEARCOAT\nfinalClearCoatScaled +\n#endif\n#ifdef REFLECTION\nfinalRadiance … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[xg] || (Zx.e.IncludesShadersStoreWGSL[xg] = pg);
+       name: fP,
+       shader: sP
+     }
+   },
+   68550: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrHelperFunctions",
+       sP = "#define MINIMUMVARIANCE 0.0005\n#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\nfloat convertRoughnessToAverageSlope(float roughness)\n{return square(roughness)+MINIMUMVARIANCE;}\nfloat fresnelGrazingReflectance(float reflect … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 17. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L204-L211` → after: `L173-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L173-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L173-L182) · [Before (L204-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L204-L211)

```diff
-     };
-     var Zg = gx(57944),
-       Pg = gx(57949),
-       Ug = gx(68078),
-       bg = gx(57955);
-     const Fg = "pbrBlockPrePass",
-       fg = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Fg] || (Zx.e.IncludesShadersStoreWGSL[Fg] = fg);
+     }
+   },
+   68574: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrIBLFunctions",
+       sP = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 18. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L215-L222` → after: `L186-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/742.js#L186-L195) · [Before (L215-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/742.js#L215-L222)

```diff
-     };
-     var kg = gx(57960),
-       sg = gx(68082);
-     const ag = "pbrPixelShader",
-       wg = "#define PBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<pbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n#include< … [truncated]
-     Zx.e.ShadersStoreWGSL[ag] || (Zx.e.ShadersStoreWGSL[ag] = wg);
-     const Ng = [Px.b, Ux.c, bx.d, Fx.b, fx.b, zx.e, kx.d, sx.d, ax.c, wx.d, Ix, cx.b, Yx, qx.b, hx.c, nx.c, ox.e, Lx.b, Tx.c, Cx.d, Hx.e, Bx.b, ex.b, Xx.e, yx.b, Dx.d, Jx.d, Qx.e, Kx.b, Wx.b, tx.c, Ox.d, Vx.e, Mx.c, Gx.e, Sx.d, ux.b, ix.d, rx.c, jx, xp, Zp, bp, zp, ap, lp, vp, qp … [truncated]
-     for (const Ig of Ng) Zx.e.IncludesShadersStoreWGSL[Ig.name] || (Zx.e.IncludesShadersStoreWGSL[Ig.name] = Ig.shader);
+     }
+   },
+   68538: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "subSurfaceScatteringFunctions",
+       sP = "bool testLightingForSSS(float diffusionProfile)\n{return diffusionProfile<1.;}";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/743.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/743.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac)

#### 1. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L4-L69` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/743.js#L4) · [Before (L4-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/743.js#L4-L69)

```diff
-   67989: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "harmonicsFunctions",
-       Ux = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   68047: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
- ... (50 more removed lines; see GitHub link above)
+   68516: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L73-L116` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/743.js#L8-L11) · [Before (L73-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/743.js#L73-L116)

```diff
-     var Zx = gx(43975);
-     const Px = "pbrBlockReflectance0",
-       Ux = "var reflectanceF0: f32=reflectivityOut.reflectanceF0;var specularEnvironmentR0: vec3f=reflectivityOut.colorReflectanceF0;var specularEnvironmentR90: vec3f= reflectivityOut.reflectanceF90;\n#ifdef ALPHAFRESNEL\nvar reflectance90: f32=fresnelGrazingReflectance(reflectan … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   68064: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx
-     });
-     var Zx = gx(43975);
-     gx(68056);
-     const Px = "pbrClusteredLightingFunctions",
- ... (28 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "harmonicsFunctions",
+       sP = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 3. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L122` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/743.js#L17) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/743.js#L122)

```diff
-   68067: (xx, px, gx) => {
+   68721: (PP, JP, RP) => {
```

#### 4. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L126-L184` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/743.js#L21-L25) · [Before (L126-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/743.js#L126-L184)

```diff
-     var Zx = gx(43975);
-     gx(57864), gx(68064);
-     const Px = "pbrDirectLightingFunctions",
-       Ux = "#define CLEARCOATREFLECTANCE90 1.0\nstruct lightingInfo\n{diffuse: vec3f,\n#ifdef SS_TRANSLUCENCY\ndiffuseTransmission: vec3f,\n#endif\n#ifdef SPECULARTERM\nspecular: vec3f,\n#endif\n#ifdef CLEARCOAT\nclearCoat: vec4f,\n#endif\n#ifdef SHEEN\nsheen: vec3f\n#endif\n};fn … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   68033: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx
-     });
-     var Zx = gx(43975);
-     gx(57856);
- ... (43 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     RP(57942), RP(57945);
+     const fP = "openpbrUboDeclaration",
+       sP = "layout(std140,column_major) uniform;uniform Material {vec2 vTangentSpaceParams;vec4 vLightingIntensity;float pointSize;vec2 vDebugMode;vec2 renderTargetSize;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;mat4 backgroundRefractionMatrix;vec3 vBackgroundRefracti … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 5. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L190` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/743.js#L31) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/743.js#L190)

```diff
-   68069: (xx, px, gx) => {
+   68509: (PP, JP, RP) => {
```

#### 6. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L194-L197` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/743.js#L35-L38) · [Before (L194-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/743.js#L194-L197)

```diff
-     var Zx = gx(43975);
-     const Px = "pbrIBLFunctions",
-       Ux = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfn getLodFromAlphaG(cubeMapDimensionPixels: f32,microsurfaceAverageSlope: f32)->f32 {var microsurfaceAverageSlopeTexels: f32=cubeMapDimensionPixels*microsurfaceAverageSlope;var lod: f32=log2(microsurfaceAverageSlopeTe … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "pbrBRDFFunctions",
+       sP = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
```

#### 7. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L203-L210` → after: `L44-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L44-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/743.js#L44-L115) · [Before (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/743.js#L203-L210)

```diff
-   68015: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "subSurfaceScatteringFunctions",
-       Ux = "fn testLightingForSSS(diffusionProfile: f32)->bool\n{return diffusionProfile<1.;}";
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
+   68714: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       openpbrVertexShader: () => JJ
+     });
+     var AP = RP(44399);
+     const fP = "sceneVertexDeclaration",
+       sP = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;\n";
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     };
+     var GP = RP(57935);
+     const lP = "openpbrVertexDeclaration",
+       wP = "#include<sceneVertexDeclaration>\n#ifdef BASE_COLOR\nuniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;\n#endif\nuniform float vBaseDiffuseRoughness;\n#ifdef BASE_DIFFUSE … [truncated]
+     AP.c.IncludesShadersStore[lP] || (AP.c.IncludesShadersStore[lP] = wP);
+ ... (56 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/744.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/744.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412)

#### 1. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/744.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/744.js#L4)

```diff
-   67989: (xx, px, gx) => {
+   68609: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/744.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/744.js#L6)

```diff
-       b: () => bx
+       e: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/744.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/744.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "harmonicsFunctions",
-       Ux = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     RP(58291), RP(58295);
+     const fP = "pbrUboDeclaration",
+       sP = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 4. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L17-L19` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/744.js#L18-L20) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/744.js#L17-L19)

```diff
-   68144: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx
+   68623: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       pbrPixelShaderWGSL: () => yR
```

#### 5. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L21-L25` → after: `L22-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L22-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/744.js#L22-L35) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/744.js#L21-L25)

```diff
-     var Zx = gx(43975);
-     gx(57633), gx(57638);
-     const Px = "openpbrUboDeclaration",
-       Ux = "uniform vTangentSpaceParams: vec2f;uniform vLightingIntensity: vec4f;uniform pointSize: f32;uniform vDebugMode: vec2f;uniform renderTargetSize: vec2f;uniform cameraInfo: vec4f;uniform vTextureRepetitionHexTilingParams: vec4f;uniform backgroundRefractionMatrix: mat4x4f … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399),
+       fP = RP(58456),
+       sP = RP(58463),
+       SP = RP(58469),
+       GP = RP(58291),
+       lP = RP(58295),
+       wP = RP(68609),
+       IP = RP(58333),
+       gP = RP(68630),
+       jP = RP(58476),
+       vP = RP(58498);
+     const yP = "samplerFragmentAlternateDeclaration",
+       zP = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     AP.c.IncludesShadersStoreWGSL[yP] || (AP.c.IncludesShadersStoreWGSL[yP] = zP);
```

#### 6. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L29-L51` → after: `L39-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L39-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/744.js#L39-L200) · [Before (L29-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/744.js#L29-L51)

```diff
-     }
-   },
-   68141: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       openpbrVertexShaderWGSL: () => mx
-     });
-     var Zx = gx(43975),
-       Px = gx(57633),
-       Ux = gx(57638),
-       bx = gx(68144),
-       Fx = gx(57651),
-       fx = gx(57686),
-       zx = gx(57656),
-       kx = gx(67984),
-       sx = gx(57665),
-       ax = gx(57673),
- ... (7 more removed lines; see GitHub link above)
+     };
+     var xP = RP(68632);
+     const LP = "pbrFragmentSamplersDeclaration",
+       HP = "#include<samplerFragmentDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_SAMPLERNAME_,albedo)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BAS … [truncated]
+     AP.c.IncludesShadersStoreWGSL[LP] || (AP.c.IncludesShadersStoreWGSL[LP] = HP);
+     const ZP = {
+       name: LP,
+       shader: HP
+     };
+     var nP = RP(58508),
+       DP = RP(58525),
+       TP = RP(58373),
+       hP = RP(58528),
+       aP = RP(58515),
+       YP = RP(58304),
+       iP = RP(68637),
+ ... (146 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L56-L74` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/744.js#L205-L211) · [Before (L56-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/744.js#L56-L74)

```diff
-     var Yx = gx(57700),
-       qx = gx(57709),
-       hx = gx(57715),
-       nx = gx(57719),
-       ox = gx(57721),
-       Lx = gx(57729),
-       Tx = gx(57735),
-       Cx = gx(57740),
-       Hx = gx(57747),
-       Bx = gx(57749),
-       ex = gx(57756),
-       Xx = gx(57762),
-       yx = gx(57771),
-       Dx = gx(57776),
-       Jx = gx(57782),
-       Qx = gx(57788);
- ... (3 more removed lines; see GitHub link above)
+     var RR = RP(58563),
+       AR = RP(58567),
+       fR = RP(68701),
+       sR = RP(58573);
+     const SR = "pbrBlockPrePass",
+       GR = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
+     AP.c.IncludesShadersStoreWGSL[SR] || (AP.c.IncludesShadersStoreWGSL[SR] = GR);
```

#### 8. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L79-L88` → after: `L216-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/744.js#L216-L222) · [Before (L79-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/744.js#L79-L88)

```diff
-     var Ox = gx(57797),
-       Vx = gx(57802),
-       Mx = gx(57807),
-       Gx = gx(57811),
-       Sx = gx(57819);
-     const ux = "openpbrVertexShader",
-       ix = "#define OPENPBR_VERTEX_SHADER\n#include<openpbrUboDeclaration>\n#define CUSTOM_VERTEX_BEGIN\n#ifndef USE_VERTEX_PULLING\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef TANGENT\nattribute tangent: vec4f;\n#endif\n#ifdef UV1\nattribu … [truncated]
-     Zx.e.ShadersStoreWGSL[ux] || (Zx.e.ShadersStoreWGSL[ux] = ix);
-     const rx = [Px.b, Ux.b, bx.e, Fx.b, fx.d, zx.c, kx.b, sx.b, ax.e, wx.c, Nx.b, lx.d, Ix.b, dx, Yx.c, qx.b, hx.c, nx.d, ox.e, Lx.c, Tx.c, Cx.c, Hx.c, Bx.c, ex.e, Xx.b, yx.e, Dx.d, Jx.b, Qx.d, tx, Ox.b, Vx.e, Mx.d, Gx.c, Sx.b];
-     for (const Ex of rx) Zx.e.IncludesShadersStoreWGSL[Ex.name] || (Zx.e.IncludesShadersStoreWGSL[Ex.name] = Ex.shader);
+     var wR = RP(58576),
+       IR = RP(68709);
+     const gR = "pbrPixelShader",
+       jR = "#define PBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<pbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n#include< … [truncated]
+     AP.c.ShadersStoreWGSL[gR] || (AP.c.ShadersStoreWGSL[gR] = jR);
+     const vR = [fP.e, sP.d, SP.b, GP.b, lP.b, wP.e, IP.b, gP.c, jP.e, vP.d, pP, xP.c, ZP, nP.c, DP.b, TP.b, hP.d, aP.d, YP.e, iP.d, WP.c, mP.b, OP.c, rP.c, XP.c, oP.b, NP.b, cP.d, FP.e, kP.e, qP.c, eP.d, dP.c, KP.d, BP.c, QP.b, CP.e, MP.b, UP.c, VP, PJ, AJ, SJ, wJ, jJ, zJ, LJ, nJ … [truncated]
+     for (const zR of vR) AP.c.IncludesShadersStoreWGSL[zR.name] || (AP.c.IncludesShadersStoreWGSL[zR.name] = zR.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/745.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/745.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990)

#### 1. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L4)

```diff
-   68113: (xx, px, gx) => {
+   68619: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L6)

```diff
-       e: () => bx
+       c: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrDielectricReflectance",
-       Ux = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "harmonicsFunctions",
+       sP = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 4. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L17)

```diff
-   68119: (xx, px, gx) => {
+   68667: (PP, JP, RP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L21-L24` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L21-L24) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L21-L24)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrGeometryInfo",
-       Ux = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "hdrFilteringFunctions",
+       sP = "#ifdef NUM_SAMPLES\n#if NUM_SAMPLES>0\nfn radicalInverse_VdC(value: u32)->f32 \n{var bits=(value<<16u) | (value>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x33333333u)<<2u) | ((bits & 0xCCCCCCCCu)>>2u);bits=((bits & 0x0F0F0F0Fu)<< … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 6. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L30)

```diff
-   68124: (xx, px, gx) => {
+   68643: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L34-L37` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L34-L37) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L34-L37)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrIblFunctions",
-       Ux = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "importanceSampling",
+       sP = "fn hemisphereCosSample(u: vec2f)->vec3f {var phi: f32=2.*PI*u.x;var cosTheta2: f32=1.-u.y;var cosTheta: f32=sqrt(cosTheta2);var sinTheta: f32=sqrt(1.-cosTheta2);return vec3f(sinTheta*cos(phi),sinTheta*sin(phi),cosTheta);}\nfn hemisphereImportanceSampleDggx(u: vec2f,a: … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 8. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L43)

```diff
-   68139: (xx, px, gx) => {
+   68701: (PP, JP, RP) => {
```

#### 9. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L45)

```diff
-       c: () => bx
+       e: () => SP
```

#### 10. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L47-L50` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L47-L50) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L47-L50)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrSubsurfaceLayerData",
-       Ux = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "pbrBlockImageProcessing",
+       sP = "#if defined(IMAGEPROCESSINGPOSTPROCESS) || defined(SS_SCATTERING)\n#if !defined(SKIPFINALCOLORCLAMP)\nfinalColor=vec4f(clamp(finalColor.rgb,vec3f(0.),vec3f(30.0)),finalColor.a);\n#endif\n#else\nfinalColor=applyImageProcessing(finalColor);\n#endif\nfinalColor=vec4f(fin … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 11. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L56)

```diff
-   68132: (xx, px, gx) => {
+   68693: (PP, JP, RP) => {
```

#### 12. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L58)

```diff
-       e: () => bx
+       b: () => SP
```

#### 13. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L60-L63` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L60-L63) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L60-L63)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrTransmissionLayerData",
-       Ux = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "pbrBlockNormalGeometric",
+       sP = "var viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-input.vPositionW);\n#ifdef NORMAL\nvar normalW: vec3f=normalize(input.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(input.vPositionW),dpdy(input.vPositionW)))*scene.vEyePosition.w;\n#endif\nvar ge … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 14. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L69)

```diff
-   68095: (xx, px, gx) => {
+   68676: (PP, JP, RP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L73-L77` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L73-L76) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L73-L77)

```diff
-     var Zx = gx(43975);
-     gx(57312), gx(57320);
-     const Px = "openpbrUboDeclaration",
-       Ux = "layout(std140,column_major) uniform;uniform Material {vec2 vTangentSpaceParams;vec4 vLightingIntensity;float pointSize;vec2 vDebugMode;vec2 renderTargetSize;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;mat4 backgroundRefractionMatrix;vec3 vBackgroundRefracti … [truncated]
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "pbrBlockReflectance0",
+       sP = "var reflectanceF0: f32=reflectivityOut.reflectanceF0;var specularEnvironmentR0: vec3f=reflectivityOut.colorReflectanceF0;var specularEnvironmentR90: vec3f= reflectivityOut.reflectanceF90;\n#ifdef ALPHAFRESNEL\nvar reflectance90: f32=fresnelGrazingReflectance(reflectan … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 16. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L83` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L82) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L83)

```diff
-   68109: (xx, px, gx) => {
+   68678: (PP, JP, RP) => {
```

#### 17. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L87-L90` → after: `L86-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L86-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L86-L90) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L87-L90)

```diff
-     var Zx = gx(43975);
-     const Px = "sceneFragmentDeclaration",
-       Ux = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     Zx.e.IncludesShadersStore[Px] || (Zx.e.IncludesShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     RP(68676);
+     const fP = "pbrClusteredLightingFunctions",
+       sP = "#if defined(CLUSTLIGHT{X}) && defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\nfn computeClusteredLighting{X}(\nlightDataTexture: texture_2d<f32>,\nlightData: vec4f,\nsliceRange: vec2u,\nV: vec3f,\nN: vec3f,\nposW: vec3f,\nsurfaceAlbedo: vec3f,\nreflectivityOut: refle … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 18. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L96-L98` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L96-L98) · [Before (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L96-L98)

```diff
-   68100: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       openpbrPixelShader: () => fg
+   68709: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
```

#### 19. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L100-L108` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L100-L103) · [Before (L100-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L100-L108)

```diff
-     var Zx = gx(43975),
-       Px = gx(57484),
-       Ux = gx(57487),
-       bx = gx(57496),
-       Fx = gx(68109),
-       fx = gx(57480);
-     const zx = "openpbrFragmentDeclaration",
-       kx = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
-     Zx.e.IncludesShadersStore[zx] || (Zx.e.IncludesShadersStore[zx] = kx);
+     var AP = RP(44399);
+     const fP = "pbrDebug",
+       sP = "#if DEBUGMODE>0\nif (input.vClipSpacePosition.x/input.vClipSpacePosition.w>=uniforms.vDebugMode.x) {var color: vec3f;\n#if DEBUGMODE==1\ncolor=fragmentInputs.vPositionW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif DEBUGMODE==2 && defined(NORMAL)\ncolor=fragmentInputs.vNor … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 20. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L112-L157` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L107-L116) · [Before (L112-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L112-L157)

```diff
-     };
-     var ax = gx(57312),
-       wx = gx(57320),
-       Nx = gx(68095),
-       lx = gx(57358),
-       Ix = gx(67901),
-       cx = gx(57499),
-       vx = gx(57505),
-       dx = gx(57525),
-       Yx = gx(67907);
-     const qx = "openpbrFragmentSamplersDeclaration",
-       hx = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     Zx.e.IncludesShadersStore[qx] || (Zx.e.IncludesShadersStore[qx] = hx);
-     const nx = {
-       name: qx,
-       shader: hx
- ... (30 more removed lines; see GitHub link above)
+     }
+   },
+   68661: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrDirectLightingFalloffFunctions",
+       sP = "fn computeDistanceLightFalloff_Standard(lightOffset: vec3f,range: f32)->f32\n{return max(0.,1.0-length(lightOffset)/range);}\nfn computeDistanceLightFalloff_Physical(lightDistanceSquared: f32)->f32\n{return 1.0/maxEps(lightDistanceSquared);}\nfn computeDistanceLightFa … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 21. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L161-L173` → after: `L120-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L120-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L120-L130) · [Before (L161-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L161-L173)

```diff
-     };
-     var jx = gx(57534),
-       Rx = gx(68113);
-     const Ax = "openpbrConductorReflectance",
-       xp = "#define pbr_inline\nReflectanceParams conductorReflectance(in vec3 baseColor,in vec3 specularColor,in float specularWeight)\n{ReflectanceParams outParams;\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\noutParams.coloredF0=baseColor*specularWeight;o … [truncated]
-     Zx.e.IncludesShadersStore[Ax] || (Zx.e.IncludesShadersStore[Ax] = xp);
-     const pp = {
-         name: Ax,
-         shader: xp
-       },
-       gp = "openpbrAmbientOcclusionFunctions",
-       Zp = "float compute_specular_occlusion(const float n_dot_v,const float metallic,const float ambient_occlusion,const float roughness)\n{float specular_occlusion=saturate(pow(n_dot_v+ambient_occlusion,exp2(-16.0*roughness-1.0))-1.0+ambient_occlusion);return mix(specular_occlu … [truncated]
-     Zx.e.IncludesShadersStore[gp] || (Zx.e.IncludesShadersStore[gp] = Zp);
+     }
+   },
+   68682: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     RP(58489), RP(68678);
+     const fP = "pbrDirectLightingFunctions",
+       sP = "#define CLEARCOATREFLECTANCE90 1.0\nstruct lightingInfo\n{diffuse: vec3f,\n#ifdef SS_TRANSLUCENCY\ndiffuseTransmission: vec3f,\n#endif\n#ifdef SPECULARTERM\nspecular: vec3f,\n#endif\n#ifdef CLEARCOAT\nclearCoat: vec4f,\n#endif\n#ifdef SHEEN\nsheen: vec3f\n#endif\n};fn … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 22. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L177-L182` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L134-L144) · [Before (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L177-L182)

```diff
-     };
-     var Up = gx(68119),
-       bp = gx(68124);
-     const Fp = "openpbrVolumeFunctions",
-       fp = "struct OpenPBRHomogeneousVolume {vec3 extinction_coeff; \nvec3 ss_albedo; \nvec3 multi_scatter_color; \nvec3 absorption_coeff; \nvec3 scatter_coeff; \nfloat anisotropy; };OpenPBRHomogeneousVolume computeOpenPBRTransmissionVolume(\nin vec3 transmission_color,\nin float … [truncated]
-     Zx.e.IncludesShadersStore[Fp] || (Zx.e.IncludesShadersStore[Fp] = fp);
+     }
+   },
+   68653: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     RP(58483);
+     const fP = "pbrDirectLightingSetupFunctions",
+       sP = "struct preLightingInfo\n{lightOffset: vec3f,\nlightDistanceSquared: f32,\nlightDistance: f32,\nattenuation: f32,\nL: vec3f,\nH: vec3f,\nNdotV: f32,\nNdotLUnclamped: f32,\nNdotL: f32,\nVdotH: f32,\nLdotV: f32,\nroughness: f32,\ndiffuseRoughness: f32,\nsurfaceAlbedo: ve … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 23. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L186-L205` → after: `L148-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L148-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L148-L158) · [Before (L186-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L186-L205)

```diff
-     };
-     var kp = gx(57580),
-       sp = gx(67957);
-     const ap = "openpbrNormalMapFragment",
-       wp = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(GEOMETRY_NORMAL)\nfloat normalScale=vGeometryNormalInfos.y;\n#else\nfloat n … [truncated]
-     Zx.e.IncludesShadersStore[ap] || (Zx.e.IncludesShadersStore[ap] = wp);
-     const Np = {
-         name: ap,
-         shader: wp
-       },
-       lp = "openpbrBlockNormalFinal",
-       Ip = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvec3 faceNormal=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=gl_FrontFacing ? faceNormal : -faceNormal;\n#endif\nnormalW*=sign(dot(normalW,faceNormal) … [truncated]
-     Zx.e.IncludesShadersStore[lp] || (Zx.e.IncludesShadersStore[lp] = Ip);
-     const cp = {
-         name: lp,
-         shader: Ip
- ... (4 more removed lines; see GitHub link above)
+     }
+   },
+   68630: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     RP(58333);
+     const fP = "pbrFragmentExtraDeclaration",
+       sP = "varying vPositionW: vec3f;\n#if DEBUGMODE>0\nvarying vClipSpacePosition: vec4f;\n#endif\n#include<mainUVVaryingDeclaration>[1..7]\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)\nvarying vEnvironmen … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 24. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L209-L235` → after: `L162-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L162-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L162-L171) · [Before (L209-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L209-L235)

```diff
-     };
-     var qp = gx(68132),
-       hp = gx(68139);
-     const np = "openpbrCoatLayerData",
-       op = "float coat_weight=0.0;vec3 coat_color=vec3(1.0);float coat_roughness=0.0;float coat_roughness_anisotropy=0.0;float coat_ior=1.6;float coat_darkening=1.0;vec2 geometry_coat_tangent=vec2(1.0,0.0);\n#ifdef COAT_WEIGHT\nvec4 coatWeightFromTexture=TEXRD(coatWeightSampler,v … [truncated]
-     Zx.e.IncludesShadersStore[np] || (Zx.e.IncludesShadersStore[np] = op);
-     const Lp = {
-         name: np,
-         shader: op
-       },
-       Tp = "openpbrThinFilmLayerData",
-       Cp = "#ifdef THIN_FILM\nfloat thin_film_weight=vThinFilmWeight;float thin_film_thickness=vThinFilmThickness.r*1000.0; \nfloat thin_film_ior=vThinFilmIor;\n#ifdef THIN_FILM_WEIGHT\nfloat thinFilmWeightFromTexture=TEXRD(thinFilmWeightSampler,vThinFilmWeightUV+uvOffset).r*vThi … [truncated]
-     Zx.e.IncludesShadersStore[Tp] || (Zx.e.IncludesShadersStore[Tp] = Cp);
-     const Hp = {
-         name: Tp,
-         shader: Cp
- ... (11 more removed lines; see GitHub link above)
+     }
+   },
+   68632: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrFragmentReflectionDeclaration",
+       sP = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\nvar reflectionSamplerSampler: sampler;var reflectionSampler: texture_cube<f32>;\n#ifdef LODBASEDMICROSFURACE\n#else\nvar reflectionLowSamplerSampler: sampler;var reflectionLowSampler: texture_cube<f32>;var reflectionHighSamp … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 25. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L239-L264` → after: `L175-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L175-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L175-L184) · [Before (L239-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L239-L264)

```diff
-     };
-     var Qp = gx(57595);
-     const Kp = "openpbrBackgroundTransmission",
-       Wp = "vec4 slab_translucent_background=vec4(0.,0.,0.,1.);\n#ifdef REFRACTED_BACKGROUND\n{float refractionLOD=min(transmission_roughness,0.8)*vBackgroundRefractionInfos.x;float lodTexelSize=pow(2.0,refractionLOD-vBackgroundRefractionInfos.x);\n#ifdef DISPERSION\n{\n#ifdef RE … [truncated]
-     Zx.e.IncludesShadersStore[Kp] || (Zx.e.IncludesShadersStore[Kp] = Wp);
-     const tp = {
-         name: Kp,
-         shader: Wp
-       },
-       Op = "openpbrEnvironmentLighting",
-       Vp = "#if defined(REFLECTION) || defined(REFRACTED_BACKGROUND)\nvec3 coatAbsorption=vec3(1.0);float coatIblFresnel=0.0;if (coat_weight>0.0) {coatIblFresnel=computeDielectricIblFresnel(coatReflectance,coatGeoInfo.environmentBrdf);float hemisphere_avg_fresnel=coatReflectance. … [truncated]
-     Zx.e.IncludesShadersStore[Op] || (Zx.e.IncludesShadersStore[Op] = Vp);
-     const Mp = {
-         name: Op,
-         shader: Vp
-       },
- ... (10 more removed lines; see GitHub link above)
+     }
+   },
+   68649: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrHelperFunctions",
+       sP = "#define MINIMUMVARIANCE 0.0005\n#ifndef TEXRD_DEFINED\nfn TEXRD(t: texture_2d<f32>,ts: sampler,uv: vec2f)->vec4f {return textureSample(t,ts,uv);}\n#define TEXRD_DEFINED\n#endif\nfn convertRoughnessToAverageSlope(roughness: f32)->f32\n{return roughness*roughness+MINIMU … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 26. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L268-L274` → after: `L188-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L188-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L188-L197) · [Before (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L268-L274)

```diff
-     };
-     var jp = gx(57612),
-       Rp = gx(57619),
-       Ap = gx(67963);
-     const xg = "openpbrBlockPrePass",
-       pg = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nfloat writeGeometryInfo=1.0;\n#else\nfloat writeGeometryInfo=finalColor.a>ALPHATESTVALUE ? 1.0 : 0.0;\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_INDEX,vec4(vPositionW,writeGeometryInfo));\ … [truncated]
-     Zx.e.IncludesShadersStore[xg] || (Zx.e.IncludesShadersStore[xg] = pg);
+     }
+   },
+   68685: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "pbrIBLFunctions",
+       sP = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfn getLodFromAlphaG(cubeMapDimensionPixels: f32,microsurfaceAverageSlope: f32)->f32 {var microsurfaceAverageSlopeTexels: f32=cubeMapDimensionPixels*microsurfaceAverageSlope;var lod: f32=log2(microsurfaceAverageSlopeTe … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 27. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L278-L285` → after: `L201-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/745.js#L201-L210) · [Before (L278-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/745.js#L278-L285)

```diff
-     };
-     var Zg = gx(57622),
-       Pg = gx(67967);
-     const Ug = "openpbrPixelShader",
-       bg = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_EXTENSION\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#ifdef … [truncated]
-     Zx.e.ShadersStore[Ug] || (Zx.e.ShadersStore[Ug] = bg);
-     const Fg = [Px.e, Ux.b, bx.c, Fx.c, fx.b, sx, ax.b, wx.b, Nx.d, lx.b, Ix.d, cx.b, vx.b, dx.b, Yx.e, nx, ox.d, Lx.d, Tx.e, Cx.e, Hx.b, Bx.e, ex.d, Xx.b, yx.d, Dx.b, Jx.d, Qx.b, Kx.d, Wx.e, tx.e, Ox.c, Vx.b, Mx.d, Gx.c, ix, Ex, jx.c, Rx.e, pp, Pp, Up.e, bp.c, zp, kp.e, sp.c, Np … [truncated]
-     for (const zg of Fg) Zx.e.IncludesShadersStore[zg.name] || (Zx.e.IncludesShadersStore[zg.name] = zg.shader);
+     }
+   },
+   68637: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "subSurfaceScatteringFunctions",
+       sP = "fn testLightingForSSS(diffusionProfile: f32)->bool\n{return diffusionProfile<1.;}";
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/746.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/746.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79)

#### 1. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L4-L56` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L4) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L4-L56)

```diff
-   68157: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => bx
-     });
-     var Zx = gx(43975);
-     const Px = "openpbrDielectricReflectance",
-       Ux = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
-     const bx = {
-       name: Px,
-       shader: Ux
-     }
-   },
-   68161: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => bx
- ... (37 more removed lines; see GitHub link above)
+   68619: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L60-L63` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L8-L11) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L60-L63)

```diff
-     var Zx = gx(43975);
-     const Px = "openpbrTransmissionLayerData",
-       Ux = "var transmission_weight: f32=uniforms.vTransmissionWeight;var transmission_color: vec3f=uniforms.vTransmissionColor.rgb;var transmission_depth: f32=uniforms.vTransmissionDepth;var transmission_scatter: vec3f=uniforms.vTransmissionScatter.rgb;var transmission_scatter_a … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "harmonicsFunctions",
+       sP = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 3. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L69` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L17) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L69)

```diff
-   68144: (xx, px, gx) => {
+   68769: (PP, JP, RP) => {
```

#### 4. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L73-L74` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L21-L22) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L73-L74)

```diff
-     var Zx = gx(43975);
-     gx(57633), gx(57638);
+     var AP = RP(44399);
+     RP(58291), RP(58295);
```

#### 5. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L77` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L25) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L77)

```diff
-     Zx.e.IncludesShadersStoreWGSL[Px] || (Zx.e.IncludesShadersStoreWGSL[Px] = Ux);
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
```

#### 6. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L83` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L31) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L83)

```diff
-   68153: (xx, px, gx) => {
+   68762: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L85` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L33) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L85)

```diff
-       openpbrPixelShaderWGSL: () => bg
+       openpbrVertexShaderWGSL: () => tP
```

#### 8. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L87-L244` → after: `L35-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L35-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L35-L51) · [Before (L87-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L87-L244)

```diff
-     var Zx = gx(43975),
-       Px = gx(57831),
-       Ux = gx(57838),
-       bx = gx(57844),
-       Fx = gx(57633),
-       fx = gx(57638),
-       zx = gx(68144),
-       kx = gx(57686),
-       sx = gx(68004),
-       ax = gx(57848),
-       wx = gx(57873),
-       Nx = gx(68006);
-     const lx = "openpbrFragmentSamplersDeclaration",
-       Ix = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[lx] || (Zx.e.IncludesShadersStoreWGSL[lx] = Ix);
-     const cx = {
- ... (142 more removed lines; see GitHub link above)
+     var AP = RP(44399),
+       fP = RP(58291),
+       sP = RP(58295),
+       SP = RP(68769),
+       GP = RP(58299),
+       lP = RP(58333),
+       wP = RP(58304),
+       IP = RP(68611),
+       gP = RP(58311),
+       jP = RP(58315),
+       vP = RP(58323),
+       yP = RP(58328),
+       zP = RP(58335),
+       pP = RP(68619);
+     const xP = "openpbrNormalMapVertexDeclaration",
+       LP = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L249-L255` → after: `L56-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L56-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L56-L74) · [Before (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L249-L255)

```diff
-     var rp = gx(57944),
-       mp = gx(57949),
-       Ep = gx(68078),
-       jp = gx(57955);
-     const Rp = "openpbrBlockPrePass",
-       Ap = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
-     Zx.e.IncludesShadersStoreWGSL[Rp] || (Zx.e.IncludesShadersStoreWGSL[Rp] = Ap);
+     var ZP = RP(58347),
+       nP = RP(58350),
+       DP = RP(58353),
+       TP = RP(58362),
+       hP = RP(58365),
+       aP = RP(58373),
+       YP = RP(58377),
+       iP = RP(58379),
+       WP = RP(58382),
+       mP = RP(58390),
+       OP = RP(58394),
+       rP = RP(58400),
+       XP = RP(58404),
+       oP = RP(58408),
+       NP = RP(58410),
+       cP = RP(58416);
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/746.js` (Changed code · before: `L260-L266` → after: `L79-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c62e42a1214e332e8e33fe3da9846710cedc07af11fdba7a30cd9dfb40fb9e79) · [After (L79-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/746.js#L79-L88) · [Before (L260-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/746.js#L260-L266)

```diff
-     var pg = gx(57960),
-       gg = gx(68082);
-     const Zg = "openpbrPixelShader",
-       Pg = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<openpbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n# … [truncated]
-     Zx.e.ShadersStoreWGSL[Zg] || (Zx.e.ShadersStoreWGSL[Zg] = Pg);
-     const Ug = [Px.b, Ux.c, bx.d, Fx.b, fx.b, zx.e, kx.d, sx.d, ax.c, wx.d, Nx.b, cx, vx.b, dx.c, Yx.c, qx.e, hx.b, nx.c, ox.d, Lx.e, Tx.b, Cx.b, Hx.e, Bx.b, ex.d, Xx.d, yx.e, Dx.b, Jx.b, Qx.c, Kx.d, Wx.e, tx.c, Ox.e, Gx, ix, rx.d, mx.b, Rx, pp, gp.d, Zp.d, bp, Fp.e, fp.c, sp, Np … [truncated]
-     for (const Fg of Ug) Zx.e.IncludesShadersStoreWGSL[Fg.name] || (Zx.e.IncludesShadersStoreWGSL[Fg.name] = Fg.shader);
+     var eP = RP(58420),
+       dP = RP(58423),
+       KP = RP(58432),
+       BP = RP(58440),
+       QP = RP(58446);
+     const CP = "openpbrVertexShader",
+       MP = "#define OPENPBR_VERTEX_SHADER\n#include<openpbrUboDeclaration>\n#define CUSTOM_VERTEX_BEGIN\n#ifndef USE_VERTEX_PULLING\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef TANGENT\nattribute tangent: vec4f;\n#endif\n#ifdef UV1\nattribu … [truncated]
+     AP.c.ShadersStoreWGSL[CP] || (AP.c.ShadersStoreWGSL[CP] = MP);
+     const UP = [fP.b, sP.b, SP.e, GP.d, lP.b, wP.e, IP.e, gP.e, jP.b, vP.c, yP.e, zP.e, pP.c, HP, ZP.b, nP.b, DP.e, TP.b, hP.d, aP.b, YP.b, iP.e, WP.c, mP.c, OP.e, rP.e, XP.d, oP.e, NP.d, cP.e, qP, eP.b, dP.b, KP.c, BP.d, QP.d];
+     for (const bP of UP) AP.c.IncludesShadersStoreWGSL[bP.name] || (AP.c.IncludesShadersStoreWGSL[bP.name] = bP.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/747.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/747.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59cc2a2c1662018cf72b3d4cbe3bd40745ba018db5ad2b156b3a4e2f38c9c34d)

#### 1. `bundles/bloxd.io/chunks/js/747.js` (Changed code · before: `L4` → after: `L4-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59cc2a2c1662018cf72b3d4cbe3bd40745ba018db5ad2b156b3a4e2f38c9c34dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59cc2a2c1662018cf72b3d4cbe3bd40745ba018db5ad2b156b3a4e2f38c9c34d) · [After (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/747.js#L4-L96) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/747.js#L4)

```diff
-   68209: (xx, px, gx) => {
+   68734: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "openpbrDielectricReflectance",
+       sP = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     AP.c.IncludesShadersStore[fP] || (AP.c.IncludesShadersStore[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   68738: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+ ... (77 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/747.js` (Changed code · before: `L6` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59cc2a2c1662018cf72b3d4cbe3bd40745ba018db5ad2b156b3a4e2f38c9c34dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59cc2a2c1662018cf72b3d4cbe3bd40745ba018db5ad2b156b3a4e2f38c9c34d) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/747.js#L98) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/747.js#L6)

```diff
-       textureMergerPixelShaderWGSL: () => bx
+       openpbrPixelShader: () => GR
```

#### 3. `bundles/bloxd.io/chunks/js/747.js` (Changed code · before: `L8-L11` → after: `L100-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59cc2a2c1662018cf72b3d4cbe3bd40745ba018db5ad2b156b3a4e2f38c9c34dR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-59cc2a2c1662018cf72b3d4cbe3bd40745ba018db5ad2b156b3a4e2f38c9c34d) · [After (L100-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/747.js#L100-L285) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/747.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "textureMergerPixelShader",
-       Ux = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399),
+       fP = RP(58148),
+       sP = RP(58156),
+       SP = RP(58159),
+       GP = RP(68729),
+       lP = RP(58143);
+     const wP = "openpbrFragmentDeclaration",
+       IP = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
+     AP.c.IncludesShadersStore[wP] || (AP.c.IncludesShadersStore[wP] = IP);
+     const gP = {
+       name: wP,
+       shader: IP
+     };
+     var jP = RP(57942),
+       vP = RP(57945),
+       yP = RP(68721),
+ ... (170 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/748.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/748.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-08c8e6b8041f01bdab157e1a695c87a726f8c34bc329b499a093a570dd31bbf5)

#### 1. `bundles/bloxd.io/chunks/js/748.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-08c8e6b8041f01bdab157e1a695c87a726f8c34bc329b499a093a570dd31bbf5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-08c8e6b8041f01bdab157e1a695c87a726f8c34bc329b499a093a570dd31bbf5) · [After (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/748.js#L4-L83) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/748.js#L4)

```diff
-   68212: (xx, px, gx) => {
+   68775: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => SP
+     });
+     var AP = RP(44399);
+     const fP = "openpbrDielectricReflectance",
+       sP = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
+     AP.c.IncludesShadersStoreWGSL[fP] || (AP.c.IncludesShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
+     }
+   },
+   68784: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => SP
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/748.js` (Changed code · before: `L6` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-08c8e6b8041f01bdab157e1a695c87a726f8c34bc329b499a093a570dd31bbf5R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-08c8e6b8041f01bdab157e1a695c87a726f8c34bc329b499a093a570dd31bbf5) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/748.js#L85) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/748.js#L6)

```diff
-       textureMergerPixelShader: () => bx
+       openpbrPixelShaderWGSL: () => sR
```

#### 3. `bundles/bloxd.io/chunks/js/748.js` (Changed code · before: `L8-L11` → after: `L87-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-08c8e6b8041f01bdab157e1a695c87a726f8c34bc329b499a093a570dd31bbf5R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-08c8e6b8041f01bdab157e1a695c87a726f8c34bc329b499a093a570dd31bbf5) · [After (L87-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/748.js#L87-L266) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/748.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "textureMergerPixelShader",
-       Ux = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
+     var AP = RP(44399),
+       fP = RP(58456),
+       sP = RP(58463),
+       SP = RP(58469),
+       GP = RP(58291),
+       lP = RP(58295),
+       wP = RP(68769),
+       IP = RP(58333),
+       gP = RP(68630),
+       jP = RP(58476),
+       vP = RP(58498),
+       yP = RP(68632);
+     const zP = "openpbrFragmentSamplersDeclaration",
+       pP = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
+     AP.c.IncludesShadersStoreWGSL[zP] || (AP.c.IncludesShadersStoreWGSL[zP] = pP);
+     const xP = {
+ ... (164 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/749.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/749.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f6d98a2aa14992a04ce5243a714ac8ebc2d6dee120ac79a70554d01d4574753)

#### 1. `bundles/bloxd.io/chunks/js/749.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f6d98a2aa14992a04ce5243a714ac8ebc2d6dee120ac79a70554d01d4574753R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f6d98a2aa14992a04ce5243a714ac8ebc2d6dee120ac79a70554d01d4574753) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/749.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/749.js#L4)

```diff
-   68217: (xx, px, gx) => {
+   68821: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/749.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f6d98a2aa14992a04ce5243a714ac8ebc2d6dee120ac79a70554d01d4574753R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f6d98a2aa14992a04ce5243a714ac8ebc2d6dee120ac79a70554d01d4574753) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/749.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/749.js#L6)

```diff
-       proceduralVertexShaderWGSL: () => bx
+       textureMergerPixelShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/749.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f6d98a2aa14992a04ce5243a714ac8ebc2d6dee120ac79a70554d01d4574753R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-8f6d98a2aa14992a04ce5243a714ac8ebc2d6dee120ac79a70554d01d4574753) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/749.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/749.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "proceduralVertexShader",
-       Ux = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "textureMergerPixelShader",
+       sP = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/750.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/750.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-60ceeab5d81f9e78336883b0ec06e2284da0f1f10b8ce41478102916b6e2706a)

#### 1. `bundles/bloxd.io/chunks/js/750.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-60ceeab5d81f9e78336883b0ec06e2284da0f1f10b8ce41478102916b6e2706aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-60ceeab5d81f9e78336883b0ec06e2284da0f1f10b8ce41478102916b6e2706a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/750.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/750.js#L4)

```diff
-   68222: (xx, px, gx) => {
+   68827: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/750.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-60ceeab5d81f9e78336883b0ec06e2284da0f1f10b8ce41478102916b6e2706aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-60ceeab5d81f9e78336883b0ec06e2284da0f1f10b8ce41478102916b6e2706a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/750.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/750.js#L6)

```diff
-       proceduralVertexShader: () => bx
+       textureMergerPixelShader: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/750.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-60ceeab5d81f9e78336883b0ec06e2284da0f1f10b8ce41478102916b6e2706aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-60ceeab5d81f9e78336883b0ec06e2284da0f1f10b8ce41478102916b6e2706a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/750.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/750.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "proceduralVertexShader",
-       Ux = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "textureMergerPixelShader",
+       sP = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/751.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/751.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6147fb974cbf2e83531612d3a44e64b3c33bf961a722d5d1aa08fdd8887c4ae2)

#### 1. `bundles/bloxd.io/chunks/js/751.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6147fb974cbf2e83531612d3a44e64b3c33bf961a722d5d1aa08fdd8887c4ae2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6147fb974cbf2e83531612d3a44e64b3c33bf961a722d5d1aa08fdd8887c4ae2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/751.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/751.js#L4)

```diff
-   68235: (xx, px, gx) => {
+   68835: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/751.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6147fb974cbf2e83531612d3a44e64b3c33bf961a722d5d1aa08fdd8887c4ae2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6147fb974cbf2e83531612d3a44e64b3c33bf961a722d5d1aa08fdd8887c4ae2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/751.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/751.js#L6)

```diff
-       greasedLinePixelShaderWGSL: () => bx
+       proceduralVertexShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/751.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6147fb974cbf2e83531612d3a44e64b3c33bf961a722d5d1aa08fdd8887c4ae2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-6147fb974cbf2e83531612d3a44e64b3c33bf961a722d5d1aa08fdd8887c4ae2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/751.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/751.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "greasedLinePixelShader",
-       Ux = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
-     Zx.e.ShadersStoreWGSL[Px] || (Zx.e.ShadersStoreWGSL[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "proceduralVertexShader",
+       sP = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/752.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/752.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-924beae21fbe5d2f15d478d612711a2a84772bb9b28adc11f0632b2bdd3e517c)

#### 1. `bundles/bloxd.io/chunks/js/752.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-924beae21fbe5d2f15d478d612711a2a84772bb9b28adc11f0632b2bdd3e517cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-924beae21fbe5d2f15d478d612711a2a84772bb9b28adc11f0632b2bdd3e517c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/752.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/752.js#L4)

```diff
-   68250: (xx, px, gx) => {
+   68838: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/752.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-924beae21fbe5d2f15d478d612711a2a84772bb9b28adc11f0632b2bdd3e517cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-924beae21fbe5d2f15d478d612711a2a84772bb9b28adc11f0632b2bdd3e517c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/752.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/752.js#L6)

```diff
-       greasedLinePixelShader: () => bx
+       proceduralVertexShader: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/752.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-924beae21fbe5d2f15d478d612711a2a84772bb9b28adc11f0632b2bdd3e517cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-924beae21fbe5d2f15d478d612711a2a84772bb9b28adc11f0632b2bdd3e517c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/752.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/752.js#L8-L11)

```diff
-     var Zx = gx(43975);
-     const Px = "greasedLinePixelShader",
-       Ux = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
-     Zx.e.ShadersStore[Px] || (Zx.e.ShadersStore[Px] = Ux);
+     var AP = RP(44399);
+     const fP = "proceduralVertexShader",
+       sP = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
+     AP.c.ShadersStore[fP] || (AP.c.ShadersStore[fP] = sP);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/753.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/753.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9bff0c374b12c880eceb5114f53957d4ad9b3a20a7909be433507dcb6d0a15a5)

#### 1. `bundles/bloxd.io/chunks/js/753.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9bff0c374b12c880eceb5114f53957d4ad9b3a20a7909be433507dcb6d0a15a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9bff0c374b12c880eceb5114f53957d4ad9b3a20a7909be433507dcb6d0a15a5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/753.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/753.js#L4)

```diff
-   68253: (xx, px, gx) => {
+   68849: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/753.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9bff0c374b12c880eceb5114f53957d4ad9b3a20a7909be433507dcb6d0a15a5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9bff0c374b12c880eceb5114f53957d4ad9b3a20a7909be433507dcb6d0a15a5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/753.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/753.js#L6-L7)

```diff
-       rebuildScenePbrPipelines: () => Fx,
-       rebuildSceneRenderables: () => fx
+       greasedLinePixelShaderWGSL: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/753.js` (Changed code · before: `L9-L192` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9bff0c374b12c880eceb5114f53957d4ad9b3a20a7909be433507dcb6d0a15a5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9bff0c374b12c880eceb5114f53957d4ad9b3a20a7909be433507dcb6d0a15a5) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/753.js#L8-L14) · [Before (L9-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/753.js#L9-L192)

```diff
-     var Zx = gx(57146),
-       Px = (xx, px) => xx.order - px.order,
-       Ux = 8,
-       bx = xx => fx(xx);
-     async function Fx(xx) {
-       let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       await zx(xx, "pbr", px)
-     }
-     async function fx(xx) {
-       await zx(xx, void 0, !1)
-     }
-     async function zx(xx, px, Fx) {
-       const fx = xx;
-       if (!fx._built && !Fx) return;
-       const zx = fx._lightListVersion ?? 0,
-         kx = fx.surface.engine,
- ... (168 more removed lines; see GitHub link above)
+     var AP = RP(44399);
+     const fP = "greasedLinePixelShader",
+       sP = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
+     AP.c.ShadersStoreWGSL[fP] || (AP.c.ShadersStoreWGSL[fP] = sP);
+     const SP = {
+       name: fP,
+       shader: sP
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/94.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/94.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030)

#### 1. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L4` → after: `L4-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L4-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L4-L234) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L4)

```diff
-   36956: (xx, px, gx) => {
+   11651: (PP, JP) => {
+     JP.b = 8, JP.h = function(PP, JP, RP, AP) {
+       if (!Array.isArray(PP)) return !!PP;
+       JP -= Math.floor(JP), RP -= Math.floor(RP), AP -= Math.floor(AP);
+       for (var fP = 0; fP < PP.length; fP += 6)
+         if (JP >= PP[fP] && JP < PP[fP + 3] && RP >= PP[fP + 1] && RP < PP[fP + 4] && AP >= PP[fP + 2] && AP < PP[fP + 5]) return !0;
+       return !1
+     }, JP.d = function(PP) {
+       for (var JP = [], RP = 0; RP < PP.length; RP++) {
+         var AP = PP[RP];
+         if (2 !== AP.length || 3 !== AP[0].length || 3 !== AP[1].length) throw new Error("Subvoxel boxes must contain two three-dimensional bounds");
+         for (var fP = 0; fP < 3; fP++) {
+           var sP = AP[0][fP],
+             SP = AP[1][fP];
+           if (!Number.isInteger(sP) || !Number.isInteger(SP) || sP < 0 || SP > 8 || sP >= SP) throw new Error("Subvoxel bounds must be integers satisfying 0 <= start < end <= 8");
+           JP[6 * RP + fP] = sP / 8, JP[6 * RP + fP + 3] = SP / 8
+ ... (215 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L6` → after: `L236-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L236-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L236-L244) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L6)

```diff
-       b: () => Zx
+       c: () => VP,
+       d: () => tP,
+       f: () => KP,
+       h: () => UP,
+       k: () => QP,
+       n: () => bP,
+       p: () => CP,
+       s: () => FP,
+       v: () => cP
```

#### 3. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L9-L35` → after: `L268-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L268-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L268-L272) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L9-L35)

```diff
-       "AK-47": {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 600,
-         cadenceMs: 75,
-         equipDelay: 24,
-         damage: 20,
-         reloadTime: 2300,
-         clipSize: 30,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 10,
-         inaccuracyFromShot: 22,
- ... (11 more removed lines; see GitHub link above)
+       ttb: 200,
+       harvestType: "cuttable",
+       soundType: {
+         break: "cloth",
+         place: "cloth"
```

#### 4. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L37-L63` → after: `L274-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L274-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L274-L281) · [Before (L37-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L37-L63)

```diff
-       M16: {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.5, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 708,
-         cadenceMs: 60 / 900 * 1e3,
-         equipDelay: 23,
-         damage: 17,
-         reloadTime: 2300,
-         clipSize: 30,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 8,
-         inaccuracyFromShot: 12,
- ... (11 more removed lines; see GitHub link above)
+       itemTexture: "slime_trail",
+       solid: !1,
+       model: "rotatable",
+       modelScale: 8,
+       customModelInfo: {
+         yOffset: -.5,
+         unlit: !0,
+         yRotOffset: -Math.PI / 2
```

#### 5. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L65-L91` → after: `L283-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L283-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L283-L662) · [Before (L65-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L65-L91)

```diff
-       MP40: {
-         gunType: "submachine",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 900,
-         cadenceMs: 40,
-         equipDelay: 22,
-         damage: 14,
-         reloadTime: 1700,
-         clipSize: 30,
-         tagSpeedMult: .85,
-         subsequentTagSpeedReductionScalar: .4,
-         inaccuracyStanding: 13,
-         inaccuracyFromShot: 15,
- ... (11 more removed lines; see GitHub link above)
+       blockModel: "slime_trail",
+       heldItemGlb: "Slime Trail",
+       unlitStandaloneMesh: !0,
+       Xy: [14, 8, 11],
+       drops: null,
+       specialToolDrop: {
+         tool: [...vP.Me],
+         drops: "Slime Trail"
+       }
+     };
+ 
+     function aP(PP, JP) {
+       let {
+         textureAnimation: RP,
+         rotatable: AP = !0
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+ ... (364 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L93-L119` → after: `L664-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L664-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L664-L902) · [Before (L93-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L93-L119)

```diff
-       "TAR-21": {
-         gunType: "rifle",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-7.5, -.5, 0],
-         muzzleFlashScale: 3,
-         autoFireWithMouse: !1,
-         fireRate: 128,
-         cadenceMs: 400,
-         equipDelay: 119,
-         damage: 50,
-         reloadTime: 2300,
-         clipSize: 20,
-         tagSpeedMult: .75,
-         subsequentTagSpeedReductionScalar: .6,
-         inaccuracyStanding: 10,
-         inaccuracyFromShot: 60,
- ... (11 more removed lines; see GitHub link above)
+       mP = {
+         Glass: {
+           displayName: {
+             translationKey: "item:glass"
+           },
+           ttb: 450,
+           textureInfo: "glass",
+           transTex: !0,
+           connectedTexture: !0,
+           harvestType: "wood",
+           soundType: {
+             break: "glass",
+             place: "stone"
+           }
+         },
+         "Black Glass": {
+ ... (223 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L121-L146` → after: `L904-L13042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L904-L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L904-L13042) · [Before (L121-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L121-L146)

```diff
-       M1911: {
-         gunType: "pistol",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         autoFireWithMouse: !1,
-         fireRate: 600,
-         cadenceMs: 75,
-         equipDelay: 24,
-         damage: 22,
-         reloadTime: 1500,
-         clipSize: 16,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 15,
-         inaccuracyFromShot: 20,
-         inaccuracyMovement: 15,
- ... (10 more removed lines; see GitHub link above)
+       OP = {
+         Unloaded: {
+           ttb: 100,
+           textureInfo: "unloaded",
+           harvestType: "granule"
+         },
+         Dirt: {
+           displayName: {
+             translationKey: "item:dirt"
+           },
+           ttb: 600,
+           textureInfo: "dirt",
+           harvestType: "granule"
+         },
+         "Messy Dirt": {
+           displayName: {
+ ... (12123 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L148-L173` → after: `L13044-L13288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R13044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L13044-L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L13044-L13288) · [Before (L148-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L148-L173)

```diff
-       "One Shot Pistol": {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         autoFireWithMouse: !1,
-         fireRate: 600,
-         cadenceMs: 75,
-         equipDelay: 24,
-         damage: 1,
-         reloadTime: 5e3,
-         clipSize: 1,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 0,
-         inaccuracyFromShot: 25,
-         inaccuracyMovement: 15,
- ... (10 more removed lines; see GitHub link above)
+       tP = PP => 0 === PP ? ZP.e : KP[PP].name;
+ 
+     function bP(PP) {
+       return null !== KP[PP].meta.open
+     }
+     const VP = KP.Unloaded.id,
+       EP = {
+         "Patterned Yellow Glass": 1007,
+         "Black Concrete Slab|meta|rot4|side": 1220,
+         Grenade: 1221,
+         "Cherry Block": 1270,
+         "Bouncy Bomb Block": 1271,
+         "Obby Rocket": 1272,
+         "Kill Spikes": 1278,
+         "Corn Plant|FreshlyGrown": 1290,
+         "Loot Chest|meta|rot4": 1294,
+ ... (229 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L175-L205` → after: `L13290-L13622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R13290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L13290-L13622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L13290-L13622) · [Before (L175-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L175-L205)

```diff
-       "Double Barrel": {
-         gunType: "shotgun",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-6.5, -1, 0],
-         muzzleFlashScale: 5,
-         autoFireWithMouse: !1,
-         fireRate: 150,
-         cadenceMs: 120,
-         equipDelay: 284,
-         damage: 12,
-         shotPelletCount: 10,
-         clipSize: 2,
-         reloadBulletsIndividually: !0,
-         bulletReloadTime: 650,
-         cockTime: 400,
-         tagSpeedMult: .65,
- ... (15 more removed lines; see GitHub link above)
+       [uP, PJ] = Object.entries(KP).at(-1);
+     if (uP !== Object.keys(EP).at(-1)) throw new Error(`You have added new blocks. Please add the following to knownMetadataIds:\n"${uP}": ${PJ.id},\nRemember that new blocks must come after existing blocks in blockInitInfo.`);
+     Object.entries(EP).forEach((PP => {
+       let [JP, RP] = PP;
+       if (KP[JP].id !== RP) throw new Error(`${JP} id is not ${RP}. This means you added a block _before_ other blocks. Blocks can only be added at the end of blockMetadata.ts`)
+     }));
+     for (const RJ of pP.s) {
+       const PP = (0, vP.tc)(RJ);
+       if (!KP[PP]) throw new Error(`Missing Mob Spawner Block for mob type ${RJ}: please add '...getMobSpawnerBlock("${RJ}"),' to the end of blockInitInfo.ts`)
+     }
+     for (const RJ of xP.e) {
+       var JJ;
+       if (null === (JJ = xP.c[RJ]) || void 0 === JJ || !JJ.supportsFriendship) continue;
+       const PP = (0, vP.mc)(RJ);
+       if (!KP[PP]) throw new Error(`Missing Mob Painting Block for mob type ${RJ}: please add '...getMobPaintingBlock("${RJ}"),' to the end of blockInitInfo`)
+     }
+ ... (317 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L207-L234` → after: `L13624-L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R13624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L13624-L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L13624-L15195) · [Before (L207-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L207-L234)

```diff
-       AWP: {
-         gunType: "rifle",
-         scopeType: "sniper",
-         muzzleFlashOffsetFromGun: [-8, -2, 0],
-         muzzleFlashScale: 2,
-         autoFireWithMouse: !1,
-         fireRate: 42.8,
-         cadenceMs: 60 / 43 * 1e3,
-         equipDelay: 156,
-         damage: 70,
-         reloadTime: 2500,
-         clipSize: 5,
-         tagSpeedMult: .75,
-         subsequentTagSpeedReductionScalar: .6,
-         inaccuracyStanding: 150,
-         inaccuracyFromShot: 200,
- ... (12 more removed lines; see GitHub link above)
+       LP = [(0, AP.d)([
+         [
+           [0, 0, 7],
+           [8, 8, 8]
+         ]
+       ]), (0, AP.d)([
+         [
+           [7, 0, 0],
+           [8, 8, 8]
+         ]
+       ]), (0, AP.d)([
+         [
+           [0, 0, 0],
+           [8, 8, 1]
+         ]
+       ]), (0, AP.d)([
+ ... (1556 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L236-L262` → after: `L15197-L15198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15197-L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15197-L15198) · [Before (L236-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L236-L262)

```diff
-       Deagle: {
-         gunType: "rifle",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         muzzleFlashScale: 1.3,
-         autoFireWithMouse: !1,
-         fireRate: 200,
-         cadenceMs: 60 / 220 * 1e3,
-         equipDelay: 44,
-         damage: 36,
-         reloadTime: 2e3,
-         clipSize: 7,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 9,
-         inaccuracyFromShot: 22,
- ... (11 more removed lines; see GitHub link above)
+       IP = {
+         underside: "electric_drill_bottom"
```

#### 12. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L264-L292` → after: `L15200-L15201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15200-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15200-L15201) · [Before (L264-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L264-L292)

```diff
-       "Striker-12": {
-         gunType: "shotgun",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-6.5, -1, 0],
-         muzzleFlashScale: 3.5,
-         autoFireWithMouse: !0,
-         fireRate: 185,
-         cadenceMs: 250,
-         equipDelay: 92,
-         damage: 5,
-         shotPelletCount: 12,
-         clipSize: 12,
-         reloadTime: 2600,
-         tagSpeedMult: .68,
-         subsequentTagSpeedReductionScalar: .58,
-         inaccuracyStanding: 144,
- ... (13 more removed lines; see GitHub link above)
+       gP = {
+         underside: "deep_drill_bottom"
```

#### 13. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L294-L322` → after: `L15203-L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15203-L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15203-L15204) · [Before (L294-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L294-L322)

```diff
-       VSR: {
-         gunType: "submachine",
-         scopeType: "sniper",
-         keepScopeOnShot: !0,
-         muzzleFlashOffsetFromGun: [-6.5, -.5, 0],
-         muzzleFlashScale: 2,
-         autoFireWithMouse: !0,
-         fireRate: 450,
-         cadenceMs: 60 / 620 * 1e3,
-         equipDelay: 45,
-         damage: 15,
-         reloadTime: 1700,
-         clipSize: 20,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .58,
-         inaccuracyStanding: 44,
- ... (13 more removed lines; see GitHub link above)
+       jP = {
+         backRuns: !0
```

#### 14. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L324-L351` → after: `L15206-L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15206-L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15206-L15207) · [Before (L324-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L324-L351)

```diff
-       Minigun: {
-         gunType: "submachine",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-8, -2, 0],
-         muzzleFlashScale: 5,
-         autoFireWithMouse: !0,
-         fireRate: 1800,
-         cadenceMs: 15,
-         equipDelay: 19,
-         damage: 20,
-         reloadTime: 2400,
-         clipSize: 100,
-         tagSpeedMult: .75,
-         subsequentTagSpeedReductionScalar: .6,
-         inaccuracyStanding: 25,
-         inaccuracyFromShot: 15,
- ... (12 more removed lines; see GitHub link above)
+       vP = {
+         backRuns: !0
```

#### 15. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L353-L379` → after: `L15209-L15210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15209-L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15209-L15210) · [Before (L353-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L353-L379)

```diff
-       SKAR: {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.5, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !0,
-         fireRate: 450,
-         cadenceMs: 60 / 550 * 1e3,
-         equipDelay: 27,
-         damage: 33,
-         reloadTime: 2800,
-         clipSize: 20,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 8,
-         inaccuracyFromShot: 22,
- ... (11 more removed lines; see GitHub link above)
+       yP = {
+         underside: "sky_tap_bottom"
```

#### 16. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L381-L409` → after: `L15212-L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15212-L15213) · [Before (L381-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L381-L409)

```diff
-       FMR: {
-         gunType: "semi_automatic",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -.5, 0],
-         muzzleFlashScale: 1.5,
-         autoFireWithMouse: !1,
-         fireRate: 450,
-         cadenceMs: 150,
-         equipDelay: 16,
-         burstCount: 3,
-         burstDelay: 200 / 3,
-         damage: 17,
-         reloadTime: 2200,
-         clipSize: 21,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
- ... (13 more removed lines; see GitHub link above)
+       zP = {
+         uniform: !0
```

#### 17. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L411-L438` → after: `L15215-L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15215-L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15215-L15486) · [Before (L411-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L411-L438)

```diff
-       "Block-19": {
-         gunType: "pistol",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-3.5, -1, 0],
-         autoFireWithMouse: !1,
-         fireRate: 200,
-         cadenceMs: 60 / 210 * 1e3,
-         equipDelay: 45,
-         burstCount: 4,
-         burstDelay: 38,
-         damage: 20,
-         reloadTime: 1350,
-         clipSize: 24,
-         tagSpeedMult: .8,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 12,
- ... (12 more removed lines; see GitHub link above)
+       pP = {
+         burner_drill_side: {
+           animationInterval: 200
+         },
+         crusher_side: {
+           animationInterval: 400,
+           interpolateFrames: !1
+         },
+         smelter_side: {
+           animationInterval: 650
+         },
+         press_side: {
+           animationInterval: 400,
+           interpolateFrames: !1
+         },
+         wire_mill_side: {
+ ... (256 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L440-L465` → after: `L15488-L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15488-L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15488-L15534) · [Before (L440-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L440-L465)

```diff
-       "Mini Izu": {
-         gunType: "pistol",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-5.5, -1, 0],
-         autoFireWithMouse: !0,
-         fireRate: 923,
-         cadenceMs: 60 / 1615 * 1e3,
-         equipDelay: 21,
-         damage: 13,
-         reloadTime: 1400,
-         clipSize: 22,
-         tagSpeedMult: .85,
-         subsequentTagSpeedReductionScalar: .4,
-         inaccuracyStanding: 15,
-         inaccuracyFromShot: 20,
-         inaccuracyMovement: 8,
- ... (10 more removed lines; see GitHub link above)
+       OP = "reactor_frame",
+       rP = 4,
+       XP = 4,
+       oP = 400;
+ 
+     function NP(PP) {
+       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 4,
+         RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "_running",
+         AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 250;
+       return {
+         animTextures: Array.from({
+           length: JP
+         }, ((JP, AP) => `${PP}${RP}${AP}`)),
+         animationInterval: AP
+       }
+     }
+ ... (31 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L467-L494` → after: `L15536-L15538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15536-L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15536-L15538) · [Before (L467-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L467-L494)

```diff
-       GPMG: {
-         gunType: "rifle",
-         scopeType: "none",
-         muzzleFlashOffsetFromGun: [-12.5, -.5, 0],
-         muzzleFlashScale: 2,
-         autoFireWithMouse: !0,
-         fireRate: 600,
-         cadenceMs: 60 / 700 * 1e3,
-         equipDelay: 25,
-         damage: 24,
-         reloadTime: 4500,
-         clipSize: 75,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 10,
-         inaccuracyFromShot: 24,
- ... (12 more removed lines; see GitHub link above)
+       eP = {
+         ...qP,
+         altActionable: !0
```

#### 20. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L496-L524` → after: `L15540-L15642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R15540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L15540-L15642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L15540-L15642) · [Before (L496-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L496-L524)

```diff
-       DMR: {
-         gunType: "semi_automatic",
-         scopeType: "sniper",
-         keepScopeOnShot: !0,
-         muzzleFlashOffsetFromGun: [-6, -.5, 0],
-         muzzleFlashScale: 1.6,
-         autoFireWithMouse: !1,
-         fireRate: 270,
-         cadenceMs: 200,
-         equipDelay: 37,
-         damage: 34,
-         reloadTime: 2200,
-         clipSize: 8,
-         tagSpeedMult: .78,
-         subsequentTagSpeedReductionScalar: .55,
-         inaccuracyStanding: 8,
- ... (13 more removed lines; see GitHub link above)
+       dP = {
+         ttb: 5e11,
+         drops: null
+       };
+ 
+     function KP(PP, JP, RP, AP) {
+       return {
+         [PP]: JP,
+         [`${PP}|meta|rot1|${RP}`]: {
+           ...JP,
+           ...AP
+         }
+       }
+     }
+ 
+     function BP(PP, JP, RP) {
+ ... (87 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L527` → after: `L16155-L16575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R16155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L16155-L16575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/94.js#L16155-L16575) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/94.js#L527)

```diff
-     for (const Px of Object.values(Zx)) Px.msPerRound = 60 / Px.fireRate * 1e3, Px.msPerRoundTouchScreen = void 0 !== Px.fireRateWithHeldTouch ? 60 / Px.fireRateWithHeldTouch * 1e3 : Px.msPerRound, Px.cadenceMs ??= Px.msPerRound, Px.altYVelocityInaccuracy ??= Px.yVelocityInaccura … [truncated]
+ 
+     function wP(PP, JP) {
+       const [RP, fP] = AP.e[PP];
+       return "left" === JP ? [-RP, -fP] : [RP, fP]
+     }
+   },
+   11703: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => yP,
+       e: () => fP,
+       h: () => jP,
+       k: () => vP,
+       o: () => zP,
+       p: () => wP,
+       q: () => lP,
+       u: () => gP,
+ ... (405 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/95.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/95.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557)

#### 1. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/95.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/95.js#L4)

```diff
-   40640: (xx, px, gx) => {
+   37130: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/95.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/95.js#L6)

```diff
-       c: () => Px
+       e: () => AP
```

#### 3. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L64-L9140` → after: `L9-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L9-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/95.js#L9-L524) · [Before (L64-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/95.js#L64-L9140)

```diff
-       name: "diamondVariants",
-       materials: Ux.k,
-       kinds: Ux.h.map((xx => xx.trimStart())),
-       inheritsFrom: xx => ({
-         material: "Diamond",
-         kind: xx
-       }),
-       hiddenKinds: ["Crossbow Charged"],
-       creativeKinds: ["", "Fragment", "Pickaxe", "Axe", "Spade", "Hoe", "Sword", "Bow", "Crossbow", "Spear", "Dagger", "Club", "Mace", "Whip", "Boomerang", "Helmet", "Chestplate", "Gauntlets", "Leggings", "Boots"],
-       description: (xx, px) => {
-         if ("Fragment" === px) return {
-           translationKey: "Magmasteel" === xx ? "item:forgeFragmentDescription" : "item:elementalShardDescription"
-         }
-       }
-     };
- 
- ... (9061 more removed lines; see GitHub link above)
+       "AK-47": {
+         gunType: "semi_automatic",
+         scopeType: "none",
+         muzzleFlashOffsetFromGun: [-5.5, -.25, 0],
+         muzzleFlashScale: 1.5,
+         autoFireWithMouse: !0,
+         fireRate: 600,
+         cadenceMs: 75,
+         equipDelay: 24,
+         damage: 20,
+         reloadTime: 2300,
+         clipSize: 30,
+         tagSpeedMult: .8,
+         subsequentTagSpeedReductionScalar: .55,
+         inaccuracyStanding: 10,
+         inaccuracyFromShot: 22,
+ ... (500 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L9210-L9666` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/95.js#L527) · [Before (L9210-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/95.js#L9210-L9666)

```diff
-     for (const Bx of ["Arc Caster", "Power Coupler", "Advanced Coupler", "Nova Coupler"]) lx[Bx].firstPersonHeldRotationOffset = lx.Flashlight.firstPersonHeldRotationOffset, lx[Bx].thirdPersonHeldRotationOffset = lx.Flashlight.thirdPersonHeldRotationOffset;
-     for (const Bx of [11, 12, 13, 14, 15]) lx[`Core Tier ${Bx}`] = {
-       displayName: {
-         translationKey: `item:coreTier${Bx}`
-       },
-       description: {
-         translationKey: `item:coreTier${Bx}Description`
-       },
-       type: "Item",
-       textureInfo: "core_tier_5",
-       weight: 1,
-       heldItemScale: 1,
-       stackable: !0,
-       showInCreativeInven: !1
-     };
-     for (const [Bx, ex, Xx, yx] of [
- ... (441 more removed lines; see GitHub link above)
+     for (const fP of Object.values(AP)) fP.msPerRound = 60 / fP.fireRate * 1e3, fP.msPerRoundTouchScreen = void 0 !== fP.fireRateWithHeldTouch ? 60 / fP.fireRateWithHeldTouch * 1e3 : fP.msPerRound, fP.cadenceMs ??= fP.msPerRound, fP.altYVelocityInaccuracy ??= fP.yVelocityInaccura … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/96.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/96.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926)

#### 1. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/96.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/96.js#L4)

```diff
-   40621: (xx, px, gx) => {
+   40942: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/96.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/96.js#L6-L7)

```diff
-       c: () => Zx,
-       f: () => Px
+       d: () => fP
```

#### 3. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L9-L10` → after: `L8-L9666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L8-L9666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/96.js#L8-L9666) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/96.js#L9-L10)

```diff
-     const Zx = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
-       Px = 51 == gx.j ? ["canAutoStep", "speedMultiplier"] : null
+     var AP = RP(40946);
+ 
+     function fP() {
+       const PP = {},
+         JP = (JP, RP) => {
+           PP[JP] = {
+             type: "Item",
+             textureInfo: "off_roader",
+             heldItemGlb: RP,
+             weight: 1,
+             heldItemScale: 1,
+             stackable: !1
+           }
+         };
+       for (const RP of AP.e) JP((0, AP.u)(RP), (0, AP.t)(RP));
+       for (let RP = 0; RP < AP.d; RP++) JP((0, AP.p)(RP), (0, AP.m)(RP));
+ ... (9643 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/97.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/97.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8)

#### 1. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L4-L340` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/97.js#L4-L10) · [Before (L4-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/97.js#L4-L340)

```diff
-   40626: (xx, px, gx) => {
-     if (gx.d(px, {
-         b: () => fx,
-         e: () => Px,
-         i: () => bx,
-         l: () => Ux,
-         m: () => qx,
-         q: () => cx
-       }), 51 == gx.j) var Zx = gx(40633);
-     const Px = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
-       Ux = ["Blade", "Guard", "Handle"],
-       bx = {
-         Wood: {
-           material: "Wood",
-           baseSword: "Wood Sword",
-           value: 1,
- ... (321 more removed lines; see GitHub link above)
+   40925: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP,
+       f: () => fP
+     });
+     const AP = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+       fP = 51 == RP.j ? ["canAutoStep", "speedMultiplier"] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 1. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4-L35` → after: `L4-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/98.js#L4-L339) · [Before (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/98.js#L4-L35)

```diff
-   40642: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => fx,
-       g: () => Px,
-       i: () => Zx,
-       k: () => zx,
-       m: () => kx,
-       n: () => Ux,
-       q: () => bx
-     });
-     const Zx = 51 == gx.j ? [0, -.55, .15] : null,
-       Px = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
- 
-     function Ux(xx) {
-       return `Car Dash ${xx} Silhouette`
-     }
- ... (16 more removed lines; see GitHub link above)
+   40930: (PP, JP, RP) => {
+     if (RP.d(JP, {
+         c: () => lP,
+         g: () => fP,
+         h: () => SP,
+         i: () => sP,
+         j: () => nP,
+         n: () => xP
+       }), 51 == RP.j) var AP = RP(40934);
+     const fP = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       sP = ["Blade", "Guard", "Handle"],
+       SP = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (320 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/99.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/99.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae)

#### 1. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L4-L40987` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/99.js#L4) · [Before (L4-L40987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/99.js#L4-L40987)

```diff
-   41901: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       default: () => Ux
-     });
-     var Zx = gx(41908),
-       Px = gx.n(Zx);
- 
-     function Ux(xx) {
-       var px = [],
-         gx = [],
-         Zx = null;
- 
-       function Ux(gx, Px) {
-         var Ux = Zx[gx],
-           Fx = Zx[Px];
-         Ux && Fx && (function(xx, px, gx, Zx) {
- ... (40968 more removed lines; see GitHub link above)
+   40946: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L41211-L41356` → after: `L10-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/99.js#L10-L12) · [Before (L41211-L41356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/99.js#L41211-L41356)

```diff
-       p: () => Px
-     });
-     var Zx = gx(3612);
- 
-     function Px(xx) {
-       const px = new Zx.j(`blockBreakDrop|${xx}`);
-       return () => px.next()
-     }
- 
-     function Ux(xx) {
-       xx.gravityMultiplier = 2, xx.friction = 4, xx.Qb = .02, xx.pw = 0, xx.fluidDrag = .2
-     }
- 
-     function bx(xx, px) {
-       return [xx[0] + .2 * px() + .4, xx[1] + .5, xx[2] + .2 * px() + .4]
-     }
- ... (130 more removed lines; see GitHub link above)
+       p: () => IP,
+       t: () => sP,
+       u: () => SP
```

#### 3. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L41358-L41370` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/99.js#L14-L15) · [Before (L41358-L41370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/99.js#L41358-L41370)

```diff
-     var Zx = gx(41345),
-       Px = gx(4968),
-       Ux = gx.n(Px);
- 
-     function bx(xx, px, gx) {
-       return `${xx}|${px}|${gx}`
-     }
- 
-     function Fx(xx) {
-       const [px, gx, Zx] = xx.split("|");
-       return [Number(px), Number(gx), Number(Zx)]
-     }
-     const fx = gx(909).f.Is;
+     const AP = 51 == RP.j ? [0, -.55, .15] : null,
+       fP = ["Off Roader", "Hovercraft", "Armored Car", "Motorcycle", "Muscle Car", "Truck", "Monster Truck", "F1 Racer", "Police Interceptor", "Amphibious Buggy", "City Mini"];
```

#### 4. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L41373-L41898` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/99.js#L18) · [Before (L41373-L41898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/99.js#L41373-L41898)

```diff
-       return Ux()(xx, [fx, fx, fx])
-     }
-     const kx = Ux()(new Uint16Array(fx * fx * fx), [fx, fx, fx]);
-     Zx.encode(kx.data)
-   },
-   41290: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => bx
-     });
-     var Zx = gx(11659),
-       Px = gx(488);
-     const Ux = {
-         Vines: {
-           upForceScalar: 1.05
-         },
-         "Maple Ladder": {
- ... (510 more removed lines; see GitHub link above)
+       return `Car Dash ${PP} Silhouette`
```

#### 5. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L41902` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/99.js#L22) · [Before (L41902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/99.js#L41902)

```diff
-       return xx.f4 && xx.Qb > 0 && xx.depenetrate && null === xx.o4
+       return GP(sP(PP))
```

#### 6. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L42513-L42514` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/99.js#L26) · [Before (L42513-L42514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/99.js#L42513-L42514)

```diff
-       var px = Ux(xx);
-       return gx(px)
+       return `INTERNAL_MESH_Dash ${PP.replace(/^Car Dash /,"")}`
```

#### 7. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L42518-L42595` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/99.js#L31) · [Before (L42518-L42595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/99.js#L42518-L42595)

```diff
-       if (!gx.o(Zx, xx)) {
-         var px = new Error("Cannot find module '" + xx + "'");
-         throw px.code = "MODULE_NOT_FOUND", px
-       }
-       return Zx[xx]
-     }
-     Px.keys = function() {
-       return Object.keys(Zx)
-     }, Px.resolve = Ux, xx.exports = Px, Px.id = 40760
-   },
-   41694: xx => {
-     xx.exports = "data:font/ttf;base64,AAEAAAAPAIAAAwBwR0RFRvJw+uoAA0KIAAACPE9TLzITxQuEAAABeAAAAGBjbWFwwhPxPQAAGngAAEKmY3Z0ICkQEMoAAGwEAAAAqGZwZ21iLwN/AABdIAAADgxnYXNwAAAAEAADQoAAAAAIZ2x5ZnEZfskAAIWYAAJ5xmhlYWQdrwaIAAAA/AAAADZoaGVhAnQGnQAAATQAAAAkaG10eK3Lsr4AAAHYAAAYnmxvY2EG+iY0A … [truncated]
-   },
-   41606: xx => {
-     xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
- ... (62 more removed lines; see GitHub link above)
+       return `Car Dash Driver ${PP}`
```

#### 8. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L42599` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/99.js#L35) · [Before (L42599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/99.js#L42599)

```diff
-       return (Math.round(xx / (Math.PI / 2)) % 4 + 4) % 4
+       return GP(wP(PP))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/babylon-backend.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/babylon-backend.js` (230 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d)

#### 1. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L4)

```diff
-   45194: (xx, px, gx) => {
+   45644: (PP, JP, RP) => {
```

#### 2. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L11-L21` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L21) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L21)

```diff
-     var Zx = gx(45202),
-       Px = gx(41641);
-     class Ux extends((0, Zx.c)(Px.c)) {}(0, Zx.e)(Px.c, Ux);
-     var bx = gx(40900);
-     class Fx extends((0, Zx.c)(bx.f)) {}(0, Zx.e)(bx.f, Fx);
-     var fx = gx(41465);
-     class zx extends((0, Zx.c)(fx.f)) {}(0, Zx.e)(fx.f, zx);
-     var kx = gx(40926),
-       sx = gx(44367),
-       ax = gx(40919);
-     class wx extends((0, Zx.c)(ax.f)) {
+     var AP = RP(45647),
+       fP = RP(41950);
+     class sP extends((0, AP.d)(fP.c)) {}(0, AP.e)(fP.c, sP);
+     var SP = RP(41207);
+     class GP extends((0, AP.d)(SP.f)) {}(0, AP.e)(SP.f, GP);
+     var lP = RP(41785);
+     class wP extends((0, AP.d)(lP.e)) {}(0, AP.e)(lP.e, wP);
+     var IP = RP(41237),
+       gP = RP(44819),
+       jP = RP(41229);
+     class vP extends((0, AP.d)(jP.e)) {
```

#### 3. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L26)

```diff
-         (0, kx.n)(this._material), super.dispose(xx)
+         (0, IP.l)(this._material), super.dispose(PP)
```

#### 4. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L28)

```diff
-     }(0, Zx.e)(ax.f, wx), (0, ax.g)({
+     }(0, AP.e)(jP.e, vP), (0, jP.f)({
```

#### 5. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L32-L41` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L41) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L41)

```diff
-     var Nx = gx(42416);
-     class lx extends((0, Zx.c)(Nx.d)) {}(0, Zx.e)(Nx.d, lx);
-     var Ix = gx(42529),
-       cx = gx(40785),
-       vx = gx(41759),
-       dx = gx(40911);
-     class Yx extends((0, Zx.c)(Ix.e)) {}(0, Zx.e)(Ix.e, Yx);
-     class qx extends((0, Zx.c)(cx.b)) {}(0, Zx.e)(cx.b, qx);
-     class hx extends((0, Zx.c)(vx.l)) {}(0, Zx.e)(vx.l, hx);
-     class nx extends((0, Zx.c)(dx.b)) {}(0, Zx.e)(dx.b, nx)
+     var yP = RP(42717);
+     class zP extends((0, AP.d)(yP.i)) {}(0, AP.e)(yP.i, zP);
+     var pP = RP(42845),
+       xP = RP(41095),
+       LP = RP(42070),
+       HP = RP(41224);
+     class ZP extends((0, AP.d)(pP.b)) {}(0, AP.e)(pP.b, ZP);
+     class nP extends((0, AP.d)(xP.d)) {}(0, AP.e)(xP.d, nP);
+     class DP extends((0, AP.d)(LP.n)) {}(0, AP.e)(LP.n, DP);
+     class TP extends((0, AP.d)(HP.e)) {}(0, AP.e)(HP.e, TP)
```

#### 6. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L43)

```diff
-   56978: (xx, px, gx) => {
+   57595: (PP, JP, RP) => {
```

#### 7. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L61` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61)

```diff
-     var Zx = gx(56983),
-       Px = (gx(44092), gx(45191), gx(44574), gx(56995)),
-       Ux = gx(40777),
-       bx = gx(40660),
-       Fx = gx(57008),
-       fx = gx(57014),
-       zx = gx(40835),
-       kx = (gx(45202), gx(57021)),
-       sx = gx(57018),
-       ax = gx(42454),
-       wx = gx(57027),
-       Nx = gx(43975),
-       lx = gx(42435);
+     var AP = RP(57602),
+       fP = (RP(44529), RP(45641), RP(45029), RP(57617)),
+       sP = RP(41084),
+       SP = RP(40965),
+       GP = RP(57628),
+       lP = RP(57635),
+       wP = RP(41139),
+       IP = (RP(45647), RP(57651)),
+       gP = RP(57642),
+       jP = RP(42759),
+       vP = RP(57654),
+       yP = RP(44399),
+       zP = RP(42735);
```

#### 8. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       vx = lx.t,
+       LP = zP.v,
```

#### 9. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L73` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L73) · [Before (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L73)

```diff
-       }, ((Px, Ux) => `(${((xx,px,gx)=>0===px?`${xx} < 1`:px===gx-1?`${xx} >= ${px}`:`${xx} == ${px}`)(xx,Ux,px)} ? ${gx(Ux)} : ${Zx})`)).join("\n\t\t+ "),
-       qx = (xx, px, gx) => `vec4 ${xx}(int i) {\n\treturn ${Yx("i",gx,(xx=>`gpuParticleSystem[${px+xx}]`),"vec4(0.0)")};\n}\n`,
-       hx = `\n${qx("colorPositionsAt",dx(vx.colorPositions),lx.c/4)}\n${qx("color1At",dx(vx.color1),lx.c)}\n${qx("color2At",dx(vx.color2),lx.c)}\n${qx("velocityAt",dx(vx.TI),lx.c)}\n${qx("remapStopAt",dx(vx.remap),lx.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Yx("j",4,(x … [truncated]
-       nx = (xx, px, gx, Zx) => xx ? `${gx}(${Zx})` : `gpuParticleSystem[${px} + ${Zx}]`,
-       ox = xx => `gpuParticleSystem[${xx>>2}].${"xyzw"[3&xx]}`,
-       Lx = xx => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${lx.c}\n#define COLOR_POSITIONS ${dx(vx.colorPositions)}\n#define COLOR1 ${dx(vx.color1)}\n#define COLOR2 ${dx(vx.color2)}\n#define VELOCITY ${dx(vx.TI)}\n#define R … [truncated]
+       }, ((fP, sP) => `(${((PP,JP,RP)=>0===JP?`${PP} < 1`:JP===RP-1?`${PP} >= ${JP}`:`${PP} == ${JP}`)(PP,sP,JP)} ? ${RP(sP)} : ${AP})`)).join("\n\t\t+ "),
+       nP = (PP, JP, RP) => `vec4 ${PP}(int i) {\n\treturn ${ZP("i",RP,(PP=>`gpuParticleSystem[${JP+PP}]`),"vec4(0.0)")};\n}\n`,
+       DP = `\n${nP("colorPositionsAt",HP(LP.colorPositions),zP.e/4)}\n${nP("color1At",HP(LP.color1),zP.e)}\n${nP("color2At",HP(LP.color2),zP.e)}\n${nP("velocityAt",HP(LP.Yp),zP.e)}\n${nP("remapStopAt",HP(LP.remap),zP.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${ZP("j",4,(P … [truncated]
+       TP = (PP, JP, RP, AP) => PP ? `${RP}(${AP})` : `gpuParticleSystem[${JP} + ${AP}]`,
+       hP = PP => `gpuParticleSystem[${PP>>2}].${"xyzw"[3&PP]}`,
+       aP = PP => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${zP.e}\n#define COLOR_POSITIONS ${HP(LP.colorPositions)}\n#define COLOR1 ${HP(LP.color1)}\n#define COLOR2 ${HP(LP.color2)}\n#define VELOCITY ${HP(LP.Yp)}\n#define R … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     Nx.e.ShadersStore[`${Ix}VertexShader`] = Lx(!1), Nx.e.ShadersStore[`${Ix}PixelShader`] = Tx, Nx.e.ShadersStore[`${cx}VertexShader`] = Lx(!0), Nx.e.ShadersStore[`${cx}PixelShader`] = Tx;
+     yP.c.ShadersStore[`${pP}VertexShader`] = aP(!1), yP.c.ShadersStore[`${pP}PixelShader`] = YP, yP.c.ShadersStore[`${xP}VertexShader`] = aP(!0), yP.c.ShadersStore[`${xP}PixelShader`] = YP;
```

#### 11. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L78-L79) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L78-L79)

```diff
-     var Bx = gx(42432),
-       ex = gx(57036);
+     var mP = RP(42727),
+       OP = RP(57659);
```

#### 12. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L82)

```diff
-         super(xx, px, gx), this.renderer = gx, this.Rl = Zx, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(lx.n), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
+         super(PP, JP, RP), this.renderer = RP, this.Rp = AP, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(zP.s), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L89-L91` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L89-L91) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L89-L91)

```diff
-             const xx = Math.floor(Ux / lx.l),
-               gx = Math.min(px, (xx + 1) * lx.l);
-             Zx.texSubImage2D(Zx.TEXTURE_2D, 0, Ux % lx.l * 4, xx, 4 * (gx - Ux), 1, Zx.RGBA_INTEGER, Zx.UNSIGNED_INT, Px, Ux * lx.g), Ux = gx
+             const PP = Math.floor(sP / zP.p),
+               RP = Math.min(JP, (PP + 1) * zP.p);
+             AP.texSubImage2D(AP.TEXTURE_2D, 0, sP % zP.p * 4, PP, 4 * (RP - sP), 1, AP.RGBA_INTEGER, AP.UNSIGNED_INT, fP, sP * zP.i), sP = RP
```

#### 14. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L95)

```diff
-         const Px = Zx.uN();
+         const fP = AP.Ky();
```

#### 15. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L98-L99` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L98-L99) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L98-L99)

```diff
-           bx = Math.min(Ux, lx.l);
-         this.records = Px.createRawTexture(null, 4 * bx, Math.ceil(Ux / bx), kx.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, kx.e.TEXTURE_NEAREST_SAMPLINGMODE, null, kx.e.TEXTURETYPE_UNSIGNED_INTEGER)
+           SP = Math.min(sP, zP.p);
+         this.records = fP.createRawTexture(null, 4 * SP, Math.ceil(sP / SP), IP.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, IP.c.TEXTURE_NEAREST_SAMPLINGMODE, null, IP.c.TEXTURETYPE_UNSIGNED_INTEGER)
```

#### 16. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103)

```diff
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Rl.getAnimationRatio() || 1;
-         const px = this.Rl.getFrameId();
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.Rp.getAnimationRatio() || 1;
+         const JP = this.Rp.getFrameId();
```

#### 17. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L116-L117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L116-L117) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L116-L117)

```diff
-         (0, ex.h)(this, this.uniforms, this.uniformBits, xx);
-         for (const gx of lx.p) this.uniforms[gx] = this.uniformBits[gx];
+         (0, OP.i)(this, this.uniforms, this.uniformBits, PP);
+         for (const RP of zP.t) this.uniforms[RP] = this.uniformBits[RP];
```

#### 18. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L119)

```diff
-         (0, ex.i)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (px = this.ramp) || void 0 === px || px.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = sx.e.CreateRGBATexture(this.rampTexels.texels, lx.k, … [truncated]
+         (0, OP.j)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (JP = this.ramp) || void 0 === JP || JP.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = gP.b.CreateRGBATexture(this.rampTexels.texels, zP.n, … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L129)

```diff
-         this.Rl = xx, this.reportFailure = px, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Ix, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
+         this.Rp = PP, this.reportFailure = JP, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = pP, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L132)

```diff
-         null === Zx && null !== gx ? (console.warn(`GPU particles link their fallback here: ${gx}`), this.reportFailure(gx, !0)) : null !== Zx && this.fail(Zx === yx ? yx : null !== gx && void 0 !== gx ? gx : Zx)
+         null === AP && null !== RP ? (console.warn(`GPU particles link their fallback here: ${RP}`), this.reportFailure(RP, !0)) : null !== AP && this.fail(AP === XP ? XP : null !== RP && void 0 !== RP ? RP : AP)
```

#### 21. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L135-L138` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L135-L138) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L135-L138)

```diff
-         const gx = lx.l * this.engine.getCaps().maxTextureSize;
-         px > gx && this.warnOnce(`capacity:${xx}`, `particle system ${xx} holds ${gx} particles, not ${px}: its records texture's limit`);
-         const Zx = new Xx(xx, Math.min(px, gx), this, this.Rl);
-         return this.Rl.addParticleSystem(Zx), Zx
+         const RP = zP.p * this.engine.getCaps().maxTextureSize;
+         JP > RP && this.warnOnce(`capacity:${PP}`, `particle system ${PP} holds ${RP} particles, not ${JP}: its records texture's limit`);
+         const AP = new rP(PP, Math.min(JP, RP), this, this.Rp);
+         return this.Rp.addParticleSystem(AP), AP
```

#### 22. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L143)

```diff
-         for (const Zx of (0, ax.j)(xx.blendMode))
+         for (const AP of (0, jP.o)(PP.blendMode))
```

#### 23. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L148)

```diff
-         this.Rl._toBeDisposed.push(xx)
+         this.Rp._toBeDisposed.push(PP)
```

#### 24. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L151)

```diff
-         this.Rl.removeParticleSystem(xx), xx.releaseGl()
+         this.Rp.removeParticleSystem(PP), PP.releaseGl()
```

#### 25. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L158)

```diff
-           Rl: Zx,
+           Rp: AP,
```

#### 26. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L164)

```diff
-           Fx = null !== (px = xx.ramp) && void 0 !== px ? px : this.whiteRamp;
+           GP = null !== (JP = PP.ramp) && void 0 !== JP ? JP : this.whiteRamp;
```

#### 27. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L166)

```diff
-         for (const fx of (0, ax.j)(xx.blendMode)) {
+         for (const lP of (0, jP.o)(PP.blendMode)) {
```

#### 28. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L168)

```diff
-           gx.enableEffect(px), px.setTexture("gpuParticleTexture", xx.texture.mirror), px.setTexture("gpuParticleRampTexture", Fx), px._bindTexture("gpuParticleRecords", xx.records), px.setMatrix("gpuParticleView", Zx.getViewMatrix()), px.setMatrix("gpuParticleProjection", Zx.get … [truncated]
+           RP.enableEffect(JP), JP.setTexture("gpuParticleTexture", PP.texture.mirror), JP.setTexture("gpuParticleRampTexture", GP), JP._bindTexture("gpuParticleRecords", PP.records), JP.setMatrix("gpuParticleView", AP.getViewMatrix()), JP.setMatrix("gpuParticleProjection", AP.get … [truncated]
```

#### 29. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L170)

```diff
-         return gx.setAlphaMode(kx.e.ALPHA_DISABLE), bx
+         return RP.setAlphaMode(IP.c.ALPHA_DISABLE), SP
```

#### 30. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L190)

```diff
-             if (px) return `${Zx} ${px}`
+             if (JP) return `${AP} ${JP}`
```

#### 31. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L199)

```diff
-         return xx === ax.c ? this.multiplyEffect : this.effect
+         return PP === jP.e ? this.multiplyEffect : this.effect
```

#### 32. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L204)

```diff
-           xx === this.shader && this.programFailed(null !== (Zx = this.gl()) && void 0 !== Zx && Zx.isContextLost() ? yx : function(xx) {
+           PP === this.shader && this.programFailed(null !== (AP = this.gl()) && void 0 !== AP && AP.isContextLost() ? XP : function(PP) {
```

#### 33. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L211)

```diff
-         this.linkingPair ? this.pairFailure ??= xx : this.fail(xx)
+         this.linkingPair ? this.pairFailure ??= PP : this.fail(PP)
```

#### 34. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L215-L216` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L215-L216) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L215-L216)

```diff
-           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${xx}`), this.reportFailure(xx, !1);
-           for (const xx of this.Rl.jH.slice()) xx instanceof Xx && xx.disposeOnStop && xx.dispose()
+           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${PP}`), this.reportFailure(PP, !1);
+           for (const PP of this.Rp.jW.slice()) PP instanceof rP && PP.disposeOnStop && PP.dispose()
```

#### 35. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L220)

```diff
-     var Jx = gx(43953);
+     var NP = RP(44379);
```

#### 36. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L234-L250` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250) · [Before (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250)

```diff
-     var tx = gx(44310),
-       Ox = gx(45179),
-       Vx = gx(44065),
-       Mx = gx(44275),
-       Gx = gx(44271),
-       Sx = gx(44206),
-       ux = gx(45256),
-       ix = gx(41127),
-       rx = gx(57045),
-       mx = gx(57051),
-       Ex = gx(57054),
-       jx = gx(44223),
-       Rx = gx(4980),
-       Ax = gx(41002),
-       xp = gx(44408),
-       pp = gx(41083),
- ... (1 more removed lines; see GitHub link above)
+     var qP = RP(44754),
+       eP = RP(45623),
+       dP = RP(44498),
+       KP = RP(44706),
+       BP = RP(44697),
+       QP = RP(44638),
+       CP = RP(45689),
+       MP = RP(41418),
+       UP = RP(57662),
+       tP = RP(57666),
+       bP = RP(57673),
+       VP = RP(44662),
+       EP = RP(5093),
+       uP = RP(41297),
+       PJ = RP(44861),
+       JJ = RP(41378),
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L253-L254)

```diff
-       if (xx.visibility < 1 || !xx.isVisible || !xx.isEnabled() || xx.metadata[gp.e] || !xx.isReady()) return !0;
-       const px = xx.iH;
+       if (PP.visibility < 1 || !PP.isVisible || !PP.isEnabled() || PP.metadata[RJ.f] || !PP.isReady()) return !0;
+       const JP = PP.wW;
```

#### 38. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L258)

```diff
-           Px = Zx.jN();
+           fP = AP.ty();
```

#### 39. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L265)

```diff
-         this.Va = xx, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, px.onBeforeActiveMeshesEvaluationObservable.add((() => {
+         this.mj = PP, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, JP.onBeforeActiveMeshesEvaluationObservable.add((() => {
```

#### 40. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L275-L278` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278)

```diff
-           Va: Zx
-         } = this, Px = null === (px = Zx.YH) || void 0 === px ? void 0 : px.visibility;
-         if (!Px || !xx || Zx.Ts.al) return !1;
-         if (!(Zx.ys.gzx[0] >= pp.e)) return !1;
+           mj: AP
+         } = this, fP = null === (JP = AP.FY) || void 0 === JP ? void 0 : JP.visibility;
+         if (!fP || !PP || AP.og.jz) return !1;
+         if (!(AP.dg.fIP[0] >= JJ.f)) return !1;
```

#### 41. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L281)

```diff
-         const bx = Zx.Pw,
+         const SP = AP.tj,
```

#### 42. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L284)

```diff
-         return fx[0] = Fx.x + bx[0], fx[1] = Fx.y + bx[1], fx[2] = Fx.z + bx[2], !!Px.eyeClear(fx[0], fx[1], fx[2], xx.minZ, Ux, Zx.ys) && (this.vis = Px, this.passable.clear(), this.count = 0, !0)
+         return lP[0] = GP.x + SP[0], lP[1] = GP.y + SP[1], lP[2] = GP.z + SP[2], !!fP.eyeClear(lP[0], lP[1], lP[2], PP.minZ, sP, AP.dg) && (this.vis = fP, this.passable.clear(), this.count = 0, !0)
```

#### 43. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306)

```diff
-           ys: Fx
-         } = this.Va, [fx, zx] = Fx.gzx, kx = null !== gx && gx.update(Zx[0], Zx[1], Zx[2], Fx.cs, fx, zx, this.passable);
+           dg: GP
+         } = this.mj, [lP, wP] = GP.fIP, IP = null !== RP && RP.update(AP[0], AP[1], AP[2], GP.ag, lP, wP, this.passable);
```

#### 44. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L322-L327` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327)

```diff
-     var Up = gx(41069),
-       bp = gx(41019),
-       Fp = gx(44391),
-       fp = gx(57060),
-       zp = gx(44397),
-       kp = gx(44328);
+     var sJ = RP(41353),
+       SJ = RP(41306),
+       GJ = RP(44842),
+       lJ = RP(57682),
+       wJ = RP(44846),
+       IJ = RP(44769);
```

#### 45. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342)

```diff
-       if (!px || !0 !== px[Ax.j]) return;
-       const gx = px[Ax.o],
+       if (!JP || !0 !== JP[uP.s]) return;
+       const RP = JP[uP.z],
```

#### 46. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L350)

```diff
-       const px = xx.iH;
+       const JP = PP.wW;
```

#### 47. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L352)

```diff
-         const xx = px[gx].jN();
+         const PP = JP[RP].ty();
```

#### 48. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L356)

```diff
-         const xx = px[gx].jN();
+         const PP = JP[RP].ty();
```

#### 49. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L366)

```diff
-       if ("function" !== typeof gx) throw new Error(`terrainDrawState: Babylon has no ${px} to hook`);
+       if ("function" !== typeof RP) throw new Error(`terrainDrawState: Babylon has no ${JP} to hook`);
```

#### 50. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L371)

```diff
-       const Ux = gx.ys.cs,
+       const sP = RP.dg.ag,
```

#### 51. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L375)

```diff
-         zx = new Up.b(Ux, xx.uN());
+         wP = new sJ.c(sP, PP.Ky());
```

#### 52. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L377)

```diff
-         if (vp.has(xx) || (vp.add(xx), xx.onContextLostObservable.add(Np), xx.SN.add(Np)), cp) return;
+         if (LJ.has(PP) || (LJ.add(PP), PP.onContextLostObservable.add(yJ), PP.ey.add(yJ)), xJ) return;
```

#### 53. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L386-L387` → after: `L386-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L386-L387) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L386-L387)

```diff
-         const Zx = dp(kp.b.prototype, "_syncParentEnabledState");
-         Object.assign(kp.b.prototype, {
+         const AP = HJ(IJ.e.prototype, "_syncParentEnabledState");
+         Object.assign(IJ.e.prototype, {
```

#### 54. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L392-L393` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L392-L393) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L392-L393)

```diff
-         const Px = dp(zp.e.prototype, "resetDrawCache");
-         zp.e.prototype.resetDrawCache = function(xx, px) {
+         const fP = HJ(wJ.d.prototype, "resetDrawCache");
+         wJ.d.prototype.resetDrawCache = function(PP, JP) {
```

#### 55. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L396)

```diff
-         const Ux = Fp.b.prototype,
+         const sP = GJ.c.prototype,
```

#### 56. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L407)

```diff
-       }(xx.uN());
+       }(PP.Ky());
```

#### 57. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L422-L423` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423)

```diff
-             gx = xx.zzx[0],
-             Zx = xx.zzx[1];
+             RP = PP.yIP[0],
+             AP = PP.yIP[1];
```

#### 58. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L439)

```diff
-             Ux = fx.vs(xx.activeCamera),
+             sP = lP.Yg(PP.activeCamera),
```

#### 59. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L442)

```diff
-             const px = xx.uN().currentRenderPassId;
+             const JP = PP.Ky().currentRenderPassId;
```

#### 60. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L459)

```diff
-             if (!xp.b.IsInFrustum(px.zzx, Zx)) continue;
+             if (!PJ.d.IsInFrustum(JP.yIP, AP)) continue;
```

#### 61. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L469)

```diff
-                 if (bx && Zx[px] === zx) wx && 1 === Px[px] && Zp(ax) && 0, fx.see(ax, 1 === Px[px] ? sx : -1);
+                 if (SP && AP[JP] === wP) vP && 1 === fP[JP] && AJ(jP) && 0, lP.see(jP, 1 === fP[JP] ? gP : -1);
```

#### 62. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L472)

```diff
-                   const xx = !0 === ax.metadata[bp.l];
+                   const PP = !0 === jP.metadata[SJ.m];
```

#### 63. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L476)

```diff
-                 } else Ux ? Yx(ax, sx, !0 === ax.metadata[bp.l]) : jx.i.prototype.push.call(gx, ax)
+                 } else sP ? ZP(jP, gP, !0 === jP.metadata[SJ.m]) : VP.i.prototype.push.call(RP, jP)
```

#### 64. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L483)

```diff
-         const Ux = px.fzx;
+         const sP = JP.gIP;
```

#### 65. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L491) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L491)

```diff
-         kzx: () => fx.culled,
-         Ibx: (xx, px) => {
+         zIP: () => lP.culled,
+         JGP: (PP, JP) => {
```

#### 66. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L495)

```diff
-             zx = `${Px}|${Fx}|${fx}`;
+             wP = `${fP}|${GP}|${lP}`;
```

#### 67. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L499-L501` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L499-L501) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L499-L501)

```diff
-             gx.aPx([Px * Ux - 1, Fx * Ux - 1, fx * Ux - 1], null, xx), kx = Object.assign(Zx(xx, Ux + 2), {
-               szx: zx,
-               azx: 0,
+             RP.MfP([fP * sP - 1, GP * sP - 1, lP * sP - 1], null, PP), IP = Object.assign(AP(PP, sP + 2), {
+               pIP: wP,
+               xIP: 0,
```

#### 68. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L505)

```diff
-             }), dx(kx), wx[kx._noaSlot] = (0, Rx.m)(Px, Fx, fx), Nx[3 * kx._noaSlot] = Px, Nx[3 * kx._noaSlot + 1] = Fx, Nx[3 * kx._noaSlot + 2] = fx, bx.set(zx, kx)
+             }), HP(IP), vP[IP._noaSlot] = (0, EP.i)(fP, GP, lP), yP[3 * IP._noaSlot] = fP, yP[3 * IP._noaSlot + 1] = GP, yP[3 * IP._noaSlot + 2] = lP, SP.set(wP, IP)
```

#### 69. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L507)

```diff
-           kx.azx++, xx.metadata[Ax.s] = kx
+           IP.xIP++, PP.metadata[uP.A] = IP
```

#### 70. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L509-L511` → after: `L509-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L509-L511) · [Before (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L509-L511)

```diff
-         nG: xx => {
-           const px = xx.metadata[Ax.s];
-           px && (px.azx--, px.azx <= 0 && (bx.delete(px.szx), Ix.push(px._noaSlot)), xx.metadata[Ax.s] = null)
+         GV: PP => {
+           const JP = PP.metadata[uP.A];
+           JP && (JP.xIP--, JP.xIP <= 0 && (SP.delete(JP.pIP), pP.push(JP._noaSlot)), PP.metadata[uP.A] = null)
```

#### 71. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L513)

```diff
-         Fzx: (xx, px) => {
+         IIP: (PP, JP) => {
```

#### 72. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/babylon-backend.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/babylon-backend.js#L515)

```diff
-             Zx = px.metadata[Ax.s];
+             AP = JP.metadata[uP.A];
```
